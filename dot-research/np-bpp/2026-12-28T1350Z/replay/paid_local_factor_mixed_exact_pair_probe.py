import json,hashlib,sys,time,collections,math
import numpy as np
from scipy.sparse import csr_matrix,diags
from scipy.sparse.linalg import eigsh
from scipy.optimize import linprog
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.array(json.loads(raw)['rows']);N=len(R);mp=json.load(open(sys.argv[2]));vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']);Q=np.asarray(mp['quotient_rows']);n=len(Q);assert np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1)); assert np.all(np.bincount(vt)==24) and np.all(np.bincount(rt)==24)
assert n%3==0
# Reproducible diagnostic partitions, no source labels or target values.
def split(V,rr,cap,parts,paid):
 if len(V)<=cap:parts.append((V,rr));return
 k=len(V);ix={v:i for i,v in enumerate(V)};a=[];b=[]
 for r in rr:
  u=[ix[v] for v in Q[r]]
  for i in range(3):
   for j in range(3):
    if i!=j:a.append(u[i]);b.append(u[j])
 A=csr_matrix((np.ones(len(a)),(a,b)),shape=(k,k));L=diags(np.asarray(A.sum(axis=1)).ravel())-A
 try:ev,vec=eigsh(L,k=2,which='SM',v0=np.arange(k,dtype=float)+1,tol=1e-6,maxiter=1000);order=np.argsort(vec[:,np.argsort(ev)[1]],kind='stable')
 except Exception:order=np.arange(k)
 rank=np.empty(k,dtype=int);rank[order]=np.arange(k);delta=np.zeros(k+1,dtype=int)
 for r in rr:
  p=[rank[ix[v]] for v in Q[r]];delta[min(p)+1]+=1;delta[max(p)+1]-=1
 cut=np.cumsum(delta);lo=(k+2)//3;hi=(2*k)//3
 t=min(range(lo,hi+1),key=lambda z:(cut[z]/min(z,k-z),abs(2*z-k),z));Lset={V[i] for i in order[:t]};Rset=set(V)-Lset;lr=[];rr2=[]
 for r in rr:
  sides=sum(v in Lset for v in Q[r])
  if sides==3:lr.append(r)
  elif sides==0:rr2.append(r)
  else:paid.append(r)
 split(sorted(Lset),lr,cap,parts,paid);split(sorted(Rset),rr2,cap,parts,paid)
def local_tables(V,rr,cap,bi):
 k=len(V);ix={v:i for i,v in enumerate(V)};I=[];J=[]
 for i,r in enumerate(rr):
  for v in Q[r]:I.append(i);J.append(ix[v])
 I+= [len(rr)]*k;J+=list(range(k));A=csr_matrix((np.ones(len(I)),(I,J)),shape=(len(rr)+1,k));b=np.ones(len(rr)+1);out={};trials=0
 for w in range(k+1):
  b[-1]=w; best=None
  for rep in range(2):
   rng=np.random.default_rng(19871+1000000*cap+100000*bi+100*w+rep);c=rng.standard_normal(k);ans=linprog(-c,A_eq=A,b_eq=b,bounds=(0,1),method='highs',options={'time_limit':2.0});trials+=1
   if not ans.success:continue
   x=[F(float(t)).limit_denominator(1000000) for t in ans.x]
   if sum(x)!=w or not all(0<=z<=1 for z in x) or not all(sum(x[ix[v]] for v in Q[r])==1 for r in rr):continue
   E=sum(z*(1-z) for z in x)
   if best is None or E<best[0]:best=(E,x)
  if best is not None:out[w]=best
 return out,trials
# CE+pipage with exact fractions on quotient; physically lift and verify.
adjac=[collections.Counter() for _ in range(n)]
for r in Q:
 for i,j in [(r[0],r[1]),(r[0],r[2]),(r[1],r[2])]:adjac[i][j]+=1;adjac[j][i]+=1

def rnd(x,good):
 x=x[:];colors={};inc=collections.defaultdict(set)
 for r in good:
  used=set().union(*(inc[v] for v in Q[r]));c=0
  while c in used:c+=1
  assert c<7;colors[r]=c
  for v in Q[r]:inc[v].add(c)
 def row_u(r):a,b,c=Q[r];return x[a]*x[b]+x[a]*x[c]+x[b]*x[c]
 def U():return sum(row_u(r) for r in range(n))
 U0=U();cw=[F(0)]*7
 for r,c in colors.items():cw[c]+=row_u(r)
 C=max(range(7),key=lambda c:cw[c]);selected=[r for r in good if colors[r]==C]
 # Independent block owner mapping. Conditional expectation is locally affine in chosen onehot coordinate; all within-block products zero.
 owner={v:i for i,r in enumerate(selected) for v in Q[r]};assert len(owner)==3*len(selected)
 for j,r in enumerate(selected):
  vs=list(Q[r]);old=x[:];best=None;bestval=None
  for a in vs:
   if old[a]==0:continue
   val=sum(w*x[b] for b,w in adjac[a].items() if owner.get(b,-1)!=j)
   if bestval is None or val<bestval:bestval=val;best=a
  assert best is not None
  for v in vs:x[v]=F(int(v==best))
 assert U()<=U0-cw[C]
 for i in range(n):
  if not 0<x[i]<1:continue
  while 0<x[i]<1:
   j=next(j for j in range(i+1,n) if 0<x[j]<1)
   a=x[i];b=x[j];lo=max(-a,b-1);hi=min(1-a,b);gi=sum(w*x[v] for v,w in adjac[i].items() if v!=j);gj=sum(w*x[v] for v,w in adjac[j].items() if v!=i);m=adjac[i].get(j,0)
   def diff(t):return t*(gi-gj)+m*(t*(b-a)-t*t)
   t=lo if diff(lo)<=diff(hi) else hi;assert diff(t)<=0;x[i]+=t;x[j]-=t
 assert all(v in (0,1) for v in x) and sum(x)==n//3
 return np.asarray([int(v) for v in x]),len(selected)
def rnd_mixed(x):
 x=x[:];colors={};inc=collections.defaultdict(set)
 for r in range(n):
  used=set().union(*(inc[v] for v in Q[r]));c=0
  while c in used:c+=1
  assert c<7;colors[r]=c
  for v in Q[r]:inc[v].add(c)
 def row_u(r):a,b,c=Q[r];return x[a]*x[b]+x[a]*x[c]+x[b]*x[c]
 def U():return sum(row_u(r) for r in range(n))
 def qmin(s):
  k=s.numerator//s.denominator;return F(k*(k-1),2)+k*(s-k)
 U0=U();cw=[F(0)]*7;qm=sum(qmin(sum(x[v] for v in r)) for r in Q)
 for r,c in colors.items():cw[c]+=row_u(r)-qmin(sum(x[v] for v in Q[r]))
 C=max(range(7),key=lambda c:cw[c]);selected=[r for r in range(n) if colors[r]==C]
 owner={v:i for i,r in enumerate(selected) for v in Q[r]};assert len(owner)==3*len(selected)
 import itertools
 for j,r in enumerate(selected):
  vs=list(Q[r]);s=sum(x[v] for v in vs);k=s.numerator//s.denominator;th=s-k;vals=[F(1)]*k+([th] if k<3 else [])+[F(0)]*max(0,2-k);assert len(vals)==3 and sum(vals)==s
  gains=[sum(w*x[b] for b,w in adjac[a].items() if owner.get(b,-1)!=j) for a in vs]
  def local_cost(pp):return sum(a*b for a,b in zip(pp,gains))+sum(adjac[vs[i]].get(vs[k],0)*pp[i]*pp[k] for i in range(3) for k in range(i+1,3))
  old=tuple(x[v] for v in vs);p=min(set(itertools.permutations(vals)),key=lambda pp:(local_cost(pp),pp));assert local_cost(p)<=local_cost(old)-(row_u(r)-qmin(s))
  for v,z in zip(vs,p):x[v]=z
 assert U()<=U0-cw[C]
 for i in range(n):
  if not 0<x[i]<1:continue
  while 0<x[i]<1:
   j=next(j for j in range(i+1,n) if 0<x[j]<1);a=x[i];b=x[j];lo=max(-a,b-1);hi=min(1-a,b);gi=sum(w*x[v] for v,w in adjac[i].items() if v!=j);gj=sum(w*x[v] for v,w in adjac[j].items() if v!=i);m=adjac[i].get(j,0)
   def diff(t):return t*(gi-gj)+m*(t*(b-a)-t*t)
   t=lo if diff(lo)<=diff(hi) else hi;assert diff(t)<=0;x[i]+=t;x[j]-=t
 assert all(v in (0,1) for v in x) and sum(x)==n//3
 return np.asarray([int(v) for v in x]),len(selected),qm
records=[]
for cap in [128,256,512]:
 start=time.monotonic();parts=[];paid=[];split(list(range(n)),list(range(n)),cap,parts,paid);good=sorted(r for V,rr in parts for r in rr);assert set(good).isdisjoint(paid) and len(good)+len(paid)==n and len(set(paid))==len(paid)
 tables=[];trials=0
 for bi,(V,rr) in enumerate(parts):
  t,z=local_tables(V,rr,cap,bi);tables.append(t);trials+=z
  if not t:break
 if len(tables)!=len(parts) or any(not t for t in tables):records.append({'cap':cap,'status':'no_verified_profile','paid':len(paid),'trials':trials});continue
 dp={0:(F(0),[])}
 for t in tables:
  nxt={}
  for s,(E,path) in dp.items():
   for w,(e,x) in t.items():
    if s+w>n//3:continue
    if s+w not in nxt or E+e<nxt[s+w][0]:nxt[s+w]=(E+e,path+[w])
  dp=nxt
 if n//3 not in dp:records.append({'cap':cap,'status':'no_verified_profile','paid':len(paid),'trials':trials});continue
 E,W=dp[n//3];x=[None]*n
 for (V,rr),t,w in zip(parts,tables,W):
  for v,z in zip(V,t[w][1]):x[v]=z
 assert sum(x)==n//3 and all(sum(x[v] for v in Q[r])==1 for r in good)
 res=[sum(x[v] for v in Q[r])-1 for r in paid];assert sum(res)==0 and sum(v*v for v in res)<=2*len(paid)
 s2=sum(v*v for v in res);up=sum(sum(x[a]*x[b] for a,b in [(Q[r][0],Q[r][1]),(Q[r][0],Q[r][2]),(Q[r][1],Q[r][2])]) for r in paid)
 y,bcount=rnd(x,good);D=int(np.count_nonzero(y[Q].sum(axis=1)!=1));assert F(D)<=F(18,7)*E+F(6,7)*s2+F(2,7)*up
 ym,mbc,qm=rnd_mixed(x);Dm=int(np.count_nonzero(ym[Q].sum(axis=1)!=1));assert F(Dm)<=F(18,7)*E+F(6,7)*s2+F(2,7)*qm
 assert int(np.count_nonzero(ym[vt[R]].sum(axis=1)!=1))==24*Dm and ym[vt].sum()==N//3
 rawD=int(np.count_nonzero(y[vt[R]].sum(axis=1)!=1));assert rawD==24*D and y[vt].sum()==N//3
 out={'cap':cap,'status':'verified','blocks':len(parts),'block_sizes':[len(V) for V,rr in parts],'paid_quotient':len(paid),'paid_raw':24*len(paid),'trials':trials,'local_weight_states':sum(map(len,tables)),'chosen_weights':W,'E_raw':str(24*E),'bound_raw':str(24*(F(18,7)*E+2*len(paid))),'raw_D':rawD,'raw_weight':int(y[vt].sum()),'ce_blocks':bcount,'S2_raw':str(24*s2),'U_paid_raw':str(24*up),'q_min_raw':str(24*qm),'measured_good_bound_raw':str(24*(F(18,7)*E+F(6,7)*s2+F(2,7)*up)),'measured_allrow_bound_raw':str(24*(F(18,7)*E+F(6,7)*s2+F(2,7)*qm)),'allrow_raw_D':24*Dm,'allrow_ce_blocks':mbc,'seconds':time.monotonic()-start};records.append(out);print(json.dumps(out),flush=True);open(sys.argv[3],'w').write(json.dumps({'scope':'heuristic spectral partition of verified actual repeat quotient, integer local weight DP, exact retained feasibility and original legal rounding; not generic low paid mass','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records},indent=2)+'\n')
