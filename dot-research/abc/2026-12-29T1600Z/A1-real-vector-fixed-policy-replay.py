import os, math, json, hashlib
os.environ.setdefault("OPENBLAS_NUM_THREADS","1")
os.environ.setdefault("OMP_NUM_THREADS","1")
import numpy as np
from sklearn.datasets import load_digits, load_wine
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
import sklearn
SEED=20261229
K=16
EF=8
CAP=32
def sqdist(A,B):
 z=(A*A).sum(1)[:,None]+(B*B).sum(1)[None,:]-2*A@B.T
 return np.maximum(z,0)
def graph(D,k=K):
 z=sqdist(D,D);np.fill_diagonal(z,np.inf);return np.argsort(z,axis=1,kind="stable")[:,:k]
def action(s,ids,x):
 v=int(ids[np.lexsort((ids,s[ids]))[0]])
 return x if s[v]>=s[x] else v
def greedy(s,A,x,cap=None,review=None):
 path=[int(x)]; seen={int(x)}; visits=0; refs=0; exact_work=0
 maxit=A.shape[0] if cap is None else cap
 decisions=[]; reviewed=[]; cycle=None
 for _ in range(maxit):
  ids=np.concatenate(([x],A[x]));seen.update(map(int,ids));v=action(s,ids,x);visits+=1
  did=False
  if review is not None and review(v,ids):
   v=action(review.exact,ids,x);refs+=1;exact_work+=len(ids);did=True
  decisions.append((int(x),int(v),ids.copy()));reviewed.append(did)
  if v==x:break
  if v in path:
   cycle=(int(x),int(v));break
  x=v;path.append(x)
 else:
  if cap is None: raise RuntimeError("strict greedy exceeded n")
 if cycle is not None and (review is None or review.factor==1 or review.safe): raise RuntimeError('certified/pure policy cycle')
 return (path,x,len(seen),visits,decisions,refs,exact_work,cycle,reviewed)
def beam(s,A,start,ef=EF,cap=CAP):
 seen={int(start)};expanded=set();seq=[];states=[]
 for _ in range(cap):
  ids=np.fromiter(seen,dtype=int);top=ids[np.lexsort((ids,s[ids]))[:ef]]
  v=next((int(i) for i in top if int(i) not in expanded),None)
  if v is None:break
  expanded.add(v);seq.append(v);seen.update(map(int,A[v]))
  ids=np.fromiter(seen,dtype=int);top=ids[np.lexsort((ids,s[ids]))[:ef]]
  states.append((frozenset(expanded),frozenset(seen),tuple(sorted(map(int,top)))))
 ids=np.fromiter(seen,dtype=int);v=int(ids[np.lexsort((ids,s[ids]))[0]])
 return (seq,v,len(seen),len(seq),states)
def firstdiff(a,b):
 for k,(x,y) in enumerate(zip(a,b)):
  if x!=y:return k
 return None if len(a)==len(b) else min(len(a),len(b))
def evaluate(base,alt,truth,beamflag=False):
 count=len(base);match=[];recall=[];diff=[];rejoin=0;full=0;dterm=0;divsteps=[]
 for o,n,t in zip(base,alt,truth):
  j=firstdiff(o[0],n[0]);same=o[1]==n[1];match.append(same);recall.append(n[1]==int(t));diff.append(j is not None)
  if j is not None:
   divsteps.append(j);rejoin+=bool(set(o[0][j:])&set(n[0][j:]))
   dterm+=same
   if beamflag:full+=bool(set(o[4][j:])&set(n[4][j:]))
 q=sum(diff)
 return {"recall":float(np.mean(recall)),"terminal_same":float(np.mean(match)),"path_same":1-q/count,"div_count":int(q),"mean_first_div":float(np.mean(divsteps)) if q else None,"rejoin_given_div":rejoin/q if q else None,"state_rejoin_given_div":full/q if q and beamflag else None,"terminal_same_given_div":dterm/q if q else None,"expansions":float(np.mean([n[3] for n in alt])),"distinct_evals":float(np.mean([n[2] for n in alt]))},np.asarray(recall),np.asarray(diff)
def fit_cov(D,A,Q,starts):
 all_u=[];all_m=[];scores=sqdist(Q,D)
 for s,start in zip(scores,starts):
  path,x,_,_,decs,_,_,_,_=greedy(s,A,int(start))
  for cur,best,ids in decs:
   for v in ids:
    if int(v)==best:continue
    m=s[int(v)]-s[best]
    if m>1e-10:all_u.append(2*(D[int(v)]-D[best]));all_m.append(m)
 U=np.asarray(all_u);m=np.asarray(all_m);tau=max(np.quantile(m,.1),1e-12)
 W=U/np.maximum(m,tau)[:,None];C=W.T@W/len(W)
 return C,tau,len(m)
def fit_levels(D,Qcal,rot,C,b,allocate):
 dr=D@rot;cr=Qcal@rot
 ranges=np.maximum(np.max(np.abs(np.concatenate([dr,cr],axis=0)),axis=0)*1.05,1e-12)
 d=D.shape[1]
 bits=np.ones(d,dtype=int) if allocate else np.full(d,b,dtype=int)
 if allocate:
  sens=np.maximum(np.diag(rot.T@C@rot),np.trace(C)/d*1e-12)
  w=sens*(2*ranges)**2
  for _ in range(d*b-int(bits.sum())):
   gains=w*((2.0**bits-1)**-2-(2.0**(bits+1)-1)**-2)
   gains[bits>=12]=-1
   bits[int(np.argmax(gains))]+=1
 assert int(bits.sum())==d*b
 h=2*ranges/(2.0**bits-1)
 return ranges,bits,h
def quantize(X,r,h):
 a=(X+r)/h;levels=np.rint(a);lim=np.rint(2*r/h)
 clip=np.any((X < -r[None,:]) | (X > r[None,:]),axis=1)
 return np.clip(levels,0,lim)*h-r,clip
class Reviewer:
 def __init__(self,approx,exact,D,h,clipped,factor,safe):
  self.approx=approx;self.exact=exact;self.D=D;self.h=h;self.clipped=clipped;self.factor=factor;self.safe=safe
 def __call__(self,v,ids):
  if self.clipped:return True
  cur=int(ids[0])
  if self.safe and v!=cur and self.approx[cur]-self.approx[v] <= np.abs(self.D[cur]-self.D[v])@self.h +1e-12:return True
  ids=ids[ids!=v]
  if len(ids)==0:return False
  band=np.abs(self.D[ids]-self.D[v])@self.h
  return bool(np.any(self.approx[ids]-self.approx[v]<=self.factor*band+1e-12))
def fit_data(name,raw,nindex,ncal,dout,scaled=False):
 rng=np.random.default_rng(SEED+(1234 if name.startswith('syn_') else sum(ord(x) for x in name)));perm=rng.permutation(len(raw));a=raw[perm[:nindex]];b=raw[perm[nindex:nindex+ncal]];c=raw[perm[nindex+ncal:]]
 if scaled:
  sc=StandardScaler().fit(a);a=sc.transform(a);b=sc.transform(b);c=sc.transform(c)
 if dout is not None:
  pca=PCA(n_components=dout,svd_solver="full").fit(a);a=pca.transform(a);b=pca.transform(b);c=pca.transform(c)
 else:
  z=a.mean(0);a=a-z;b=b-z;c=c-z
 return a,b,c,hashlib.sha256(perm.tobytes()).hexdigest()
def synths():
 rng=np.random.default_rng(67122);n=1100;d=32;Z=rng.normal(size=(n,d));s=np.geomspace(1,.01,d);s=s/(s.sum()/d)
 low=np.full(d,.05**2);low[:8]=(d-low[8:].sum())/8
 cluster=Z.copy();mu=.97;cluster[:,:8]=np.sqrt(1-mu**2)*cluster[:,:8]+mu*rng.choice([-1,1],size=(n,8))
 return {"syn_iso":Z,"syn_aniso":Z*np.sqrt(s),"syn_rank8":Z*np.sqrt(low),"syn_cluster_covI":cluster}
def run(name,D,Qcal,Qtest,shash,real):
 n,d=D.shape;A=graph(D);rng=np.random.default_rng(83917+(3241 if name.startswith('syn_') else sum(map(ord,name))));calstart=rng.integers(n,size=len(Qcal));starts=rng.integers(n,size=len(Qtest))
 truth_s=sqdist(Qtest,D);truth=np.argmin(truth_s,axis=1)
 base_g=[greedy(s,A,int(x))for s,x in zip(truth_s,starts)]
 base_b=[beam(s,A,int(x))for s,x in zip(truth_s,starts)]
 C,tau,ncmp=fit_cov(D,A,Qcal,calstart)
 evals,rot=np.linalg.eigh(C);rot=rot[:,::-1];rr=np.linalg.qr(np.random.default_rng(4421).normal(size=(d,d)))[0]
 eig=np.linalg.eigvalsh(np.cov(D,rowvar=False));pr=float(eig.sum()**2/(eig@eig))
 z=sqdist(D,D);np.fill_diagonal(z,np.inf);r=np.sqrt(np.sort(z,axis=1)[:,:K]);good=(r[:,0]>0);rrat=np.log(r[good,-1,None]/r[good,:-1]).mean(1);dim=float(np.median(1/rrat[rrat>0]))
 summary={"name":name,"real":real,"index":n,"cal":len(Qcal),"test":len(Qtest),"dim":d,"split_sha256":shash,"participation_ratio":pr,"local_dim_MLE_median":dim,"cal_comparisons":ncmp,"cal_margin_floor":float(tau),"exact_g":evaluate(base_g,base_g,truth)[0],"exact_beam":evaluate(base_b,base_b,truth,True)[0]}
 results=[];bitslist=[2,4,6]
 designs=[("uniform_base",np.eye(d),False),("uniform_random",rr,False),("margin_alloc_base",np.eye(d),True),("margin_alloc_rot",rot,True)]
 for b in bitslist:
  ref_flags=None
  for method,R,allocate in designs:
   r,bits,h=fit_levels(D,Qcal,R,C,b,allocate)
   dR=D@R;qR=Qtest@R
   qhat,clip=quantize(qR,r,h);dhat,dclip=quantize(dR,r,h)
   assert not dclip.any()
   qs=sqdist(qhat,dR)
   gg=[greedy(s,A,int(x))for s,x in zip(qs,starts)]
   bb=[beam(s,A,int(x))for s,x in zip(qs,starts)]
   mg,rec,diff=evaluate(base_g,gg,truth)
   mb,brec,bdiff=evaluate(base_b,bb,truth,True)
   flips=0;nc=0;first_flags=[]
   for old,ss in zip(base_g,qs):
    has=False
    for cur,best,ids in old[4]:
     v=action(ss,ids,cur);has|=(v!=best)
     for u in ids:
      if u!=best:
       nc+=1;flips+=int((ss[int(u)]<ss[best]) or (ss[int(u)]==ss[best] and int(u)<best))
    first_flags.append(has)
   assert np.array_equal(diff,np.asarray(first_flags))
   flags={"g_path":~diff,"g_terminal":np.asarray([a[1]==b0[1] for a,b0 in zip(gg,base_g)]),"g_recall":rec,"b_path":~bdiff,"b_terminal":np.asarray([a[1]==b0[1] for a,b0 in zip(bb,base_b)]),"b_recall":brec}
   if method=="uniform_base":ref_flags=flags
   paired={k:{"better":int(np.sum(v&~ref_flags[k])),"worse":int(np.sum(~v&ref_flags[k]))} for k,v in flags.items()}
   m={"bit":b,"design":method,"paired_vs_uniform_base":paired,"surrogate_uniform_variance":float(np.diag(R.T@C@R)@(h*h)/12),"bits_min":int(bits.min()),"bits_max":int(bits.max()),"budget":int(bits.sum()),"clip_rate":float(clip.mean()),"query_rmse":float(np.sqrt(np.mean((qhat-qR)**2))),"pair_flip_on_exact_path":flips/nc,"greedy":mg,"beam":mb}
   if method in ("uniform_base","margin_alloc_rot") and b in (2,4,6):
    reviews=[]
    for factor,safe in [(0.25,False),(0.25,True),(0.5,False),(0.5,True),(1.0,True)]:
     out=[];nrev=0;nwork=0;ndec=0;ncycle=0;example=None
     for qi,(ss,es,x,c) in enumerate(zip(qs,truth_s,starts,clip)):
      rr0=Reviewer(ss,es,dR,h,bool(c),factor,safe);a=greedy(ss,A,int(x),review=rr0)
      out.append(a);nrev+=a[5];nwork+=a[6];ndec+=a[3]
      if a[7] is not None:
       ncycle+=1
       if example is None:
        i=a[0].index(a[7][1]);tail=a[0][i:]+[a[7][1]]
        example={"test_index":qi,"cycle":tail,"exact_scores":[float(es[j]) for j in tail],"approx_scores":[float(ss[j]) for j in tail],"reviewed":a[8][i:]}
     mm,_,_=evaluate(base_g,out,truth)
     if factor==1.0:assert mm["path_same"]==1 and mm["terminal_same"]==1
     if safe:assert ncycle==0
     reviews.append({"factor":factor,"progress_guard":safe,"cycle_stopped_count":ncycle,"cycle_example":example,"fraction_states_reviewed":nrev/ndec,"mean_exact_score_evals":nwork/len(out),"path_same":mm["path_same"],"recall":mm["recall"],"terminal_same":mm["terminal_same"]})
    m["reviews"]=reviews
    # Both sides rounded; separately hold topology fixed and rebuild true directed kNN.
    qq=sqdist(qhat,dhat)
    A2=graph(dhat);matches=[len(set(a)&set(b)) for a,b in zip(A,A2)]
    fixed=[greedy(s,A,int(x))for s,x in zip(qq,starts)];reb=[greedy(s,A2,int(x))for s,x in zip(qq,starts)]
    mf,_,_=evaluate(base_g,fixed,truth);mr,_,_=evaluate(base_g,reb,truth)
    m["db_both"]={"mean_replacement_fraction":1-float(np.mean(matches))/K,"adjacency_changed_fraction":float(np.mean(np.asarray(matches)<K)),"fixed_g":mf,"rebuilt_g":mr}
   results.append(m)
 summary["results"]=results
 return summary
datasets={}
digits=load_digits().data
wine=load_wine().data
datasets["digits32"]=(*fit_data("digits32",digits,1000,400,32),True)
datasets["wine13"]=(*fit_data("wine13",wine,100,39,13,True),True)
for nm,raw in synths().items():datasets[nm]=(*fit_data(nm,raw,600,250,None),False)
out={"seed":SEED,"sklearn":sklearn.__version__,"numpy":np.__version__,"k":K,"beam_ef":EF,"beam_cap":CAP,"datasets":[]}
for nm,(D,Qc,Qt,sh,real) in datasets.items():
 out["datasets"].append(run(nm,D,Qc,Qt,sh,real))
print(json.dumps(out,separators=(",",":"),allow_nan=False))
