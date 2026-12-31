# Optional discovery (numpy); the independent verifier uses only the written
# proof tree, actual coordinates and standard library.
import numpy as np,itertools,time,json,collections,sys
from functools import lru_cache
from pathlib import Path
from core import build,det,mask,dot
D=Path(__file__).resolve().parent;R=build();K=int(sys.argv[1])if len(sys.argv)>1 else 25
H=R['H'];E=R['E'];ED=R['edges'];C=R['C'];opts=[[t for t in E if C[t]>>i&1]for i in range(7)]
J5=R['J5'];J6=np.asarray(R['J6'],dtype=np.int64);P=R['P'];Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];base=np.array([det([Y[i]for i in I])>0 for I in J5],dtype=bool);ids=np.full(1<<17,-1,dtype=np.int16)
for i,I in enumerate(J5):ids[mask(I)]=i
gp=[];tags=[]
for K3 in itertools.combinations(range(17),3):
 z=mask(K3)
 for a,b,c,d in itertools.combinations([i for i in range(17)if not z>>i&1],4):
  gp.append([ids[z|(1<<a)|(1<<b)],ids[z|(1<<c)|(1<<d)],ids[z|(1<<a)|(1<<c)],ids[z|(1<<b)|(1<<d)],ids[z|(1<<a)|(1<<d)],ids[z|(1<<b)|(1<<c)]])
  tags.append((*K3,a,b,c,d))
gp=np.asarray(gp,dtype=np.int16);gb=base[gp];bs=np.column_stack((gb[:,0]==gb[:,1],gb[:,2]!=gb[:,3],gb[:,4]==gb[:,5]));assert not np.any((bs[:,0]==bs[:,1])&(bs[:,1]==bs[:,2]))
order=np.argsort(gp.ravel(),kind='stable');cia=order//6;sz=np.bincount(gp.ravel(),minlength=6188);ends=np.r_[0,np.cumsum(sz)];adj=[cia[ends[i]:ends[i+1]]for i in range(6188)]
circ=np.empty((len(J6),6),dtype=np.int16)
for i,J in enumerate(J6):
 m=mask(J)
 for h,j in enumerate(J):circ[i,h]=ids[m^(1<<int(j))]
cs=base[circ]^((np.arange(6)%2)==1)[None,:]
print('prepared',K,flush=True)
@lru_cache(maxsize=None)
def old_pack(fam):
 es=sorted(fam);deg=collections.Counter(j for e in es for j in ED[e]);best=[]
 for order in [es,es[::-1],sorted(es,key=lambda e:(sum(deg[j]for j in ED[e]),e)),sorted(es,key=lambda e:(max(deg[j]for j in ED[e]),sum(deg[j]for j in ED[e]),e))]:
  U=set();pk=[]
  for e in order:
   if not U.intersection(ED[e]):U.update(ED[e]);pk.append(e)
  if len(pk)>len(best):best=pk
 return tuple(best)
def tag(d):
 t,i=d
 return [0,i]if t=='c'else [1,*tags[i]]
tnodes=[];dnodes=[];nleaves=0
def dynamic(Q):
 global nleaves
 nleaves+=1;bits=np.array([((t>>J6)&1).astype(bool)for t in Q]);memo={}
 def search(D):
  if D in memo:return memo[D]
  root=len(dnodes);memo[D]=root;rec={'D':sorted(D)};dnodes.append(rec)
  rem=K-len(D);assert rem>=0
  vv=np.zeros(6188,dtype=bool);vv[list(D)]=True
  z=cs^vv[circ];m=(z[None,:,:]==bits).sum(2);badc=np.flatnonzero(np.any((m==0)|(m==6),axis=0))
  rr=np.unique(np.concatenate([adj[i]for i in D]))if D else np.empty(0,dtype=np.int32)
  f=vv[gp[rr]].reshape(-1,3,2).sum(2)%2;u=bs[rr]^(f==1);badg=rr[(u[:,0]==u[:,1])&(u[:,1]==u[:,2])]
  dd={}
  for t,bad,mat in (('c',badc,circ),('g',badg,gp)):
   for i in bad:
    U=tuple(sorted(int(j)for j in mat[i]if int(j)not in D))
    if not U:rec['permanent']=tag((t,int(i)));return root
    dd.setdefault(U,(t,int(i)))
  if not dd:raise RuntimeError(('abstract sign candidate',Q,sorted(D)))
  if rem==0:rec['pack']=[tag(next(iter(dd.values())))];return root
  es=list(dd);deg=collections.Counter(j for e in es for j in e);pk=[]
  for order in [sorted(es,key=lambda e:(len(e),sum(deg[j]for j in e),e)),sorted(es,key=lambda e:(len(e),max(deg[j]for j in e),e)),sorted(es),sorted(es,reverse=True)]:
   U=set();p=[]
   for e in order:
    if not U.intersection(e):U.update(e);p.append(e)
    if len(p)>rem:rec['pack']=[tag(dd[x])for x in p];return root
   if len(p)>len(pk):pk=p
  if len(pk)==rem:
   U=set(j for e in pk for j in e);es2=[(tuple(j for j in e if j in U),e)for e in es];rec['tight']=[tag(dd[x])for x in pk]
   for u,e in es2:
    if not u:rec['blocked']=tag(dd[e]);return root
  else:es2=[(e,e)for e in es]
  a,e=min(es2,key=lambda p:(len(p[0]),sum(deg[j]for j in p[0]),p[0]));rec['obligation']=tag(dd[e]);rec['branches']=[]
  for j in sorted(a,key=lambda j:(-deg[j],j)):rec['branches'].append([j,search(D|{j})])
  return root
 z=search(frozenset());print('leaf',nleaves,'targets',Q,'dynamic',len(memo),'total',len(dnodes),flush=True);return z
# target tree DAG allowed only for identical selected sets+coverage (discovery uses no memo here)
def targets(cov,fam,Q):
 idx=len(tnodes);n={'cover':cov,'targets':list(Q)};tnodes.append(n)
 if cov==127:n['dynamic']=dynamic(Q);return idx
 rows=[]
 for i in range(7):
  if cov>>i&1:continue
  b=[(t,old_pack(fam|E[t]))for t in opts[i]];rows.append((sum(len(p)<=K for t,p in b),i,b))
 _,i,b=min(rows);n['hole']=i;n['branches']=[]
 for t,p in b:
  if len(p)>K:n['branches'].append({'t':t,'pack':list(p[:K+1])})
  else:n['branches'].append({'t':t,'child':targets(cov|C[t],fam|E[t],Q+(t,))})
 return idx
assert targets(0,frozenset(),())==0
(D/'certificate.json').write_text(json.dumps(dict(K=K,targets=tnodes,defects=dnodes),separators=(',',':'))+'\n')
print('CERT',K,len(tnodes),nleaves,len(dnodes),flush=True)
