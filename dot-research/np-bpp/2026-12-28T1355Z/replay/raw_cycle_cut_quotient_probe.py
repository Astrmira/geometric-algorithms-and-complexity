import json,hashlib,sys,time,collections,math
import numpy as np
from scipy.sparse import csr_matrix,diags
from scipy.sparse.linalg import eigsh
from scipy.optimize import linprog
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.array(json.loads(raw)['rows']);N=len(R);mp=json.load(open(sys.argv[2]));vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']);Q=np.asarray(mp['quotient_rows']);n=len(Q);assert np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1)); assert np.all(np.bincount(vt)==24) and np.all(np.bincount(rt)==24)
assert n%3==0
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
records=[]
cyc=json.load(open(sys.argv[3]));assert cyc['raw_sha256']==hashlib.sha256(raw).hexdigest()
A=csr_matrix((np.ones(3*n),(np.repeat(np.arange(n),3),Q.ravel())),shape=(n,n));b=np.ones(n)
for r in cyc['records']:
 seed=r['seed'];I=[];J=[]; V=[]
 for k,cc in enumerate(r['cycles']):
  rows=cc['row_ids'];third=cc['third'];assert len(rows)==len(third) and len(rows)%2==1;deg=collections.Counter()
  for ri,z in zip(rows,third):assert z in R[ri];deg.update(v for v in R[ri] if v!=z)
  assert all(v==2 for v in deg.values());counts=collections.Counter(int(vt[z]) for z in third)
  for j,v in counts.items():I.append(k);J.append(j);V.append(-v)
 C=csr_matrix((V,(I,J)),shape=(len(r['cycles']),n)); rhs=-np.ones(len(r['cycles']));assert np.all(C@np.full(n,1/3)<=rhs+1e-10)
 c=np.random.default_rng(seed).standard_normal(N);cq=np.bincount(vt,weights=c,minlength=n);ans=linprog(-cq,A_eq=A,b_eq=b,A_ub=C,b_ub=rhs,bounds=(0,1),method='highs',options={'time_limit':15.0});out={'seed':seed,'cuts':len(r['cycles']),'status':int(ans.status),'E_before':r['E_before']}
 if ans.success:
  x=[F(float(t)).limit_denominator(1000000) for t in ans.x];good=all(0<=v<=1 for v in x) and all(sum(x[v] for v in row)==1 for row in Q) and all(sum(x[vt[z]] for z in cc['third'])>=1 for cc in r['cycles']);out['exact']=good
  if good:
   assert all(sum(x[vt[v]] for v in row)==1 for row in R);E=24*sum(v*(1-v) for v in x);y,blocks=rnd(x,list(range(n)));D=int(np.count_nonzero(y[vt[R]].sum(axis=1)!=1));assert y[vt].sum()==N//3 and D<=F(18,7)*E
   out.update({'E_after':str(E),'maxden':max(v.denominator for v in x),'raw_D_after_CE':D,'raw_W':int(y[vt].sum()),'blocks':blocks})
 records.append(out);print(json.dumps(out),flush=True)
open(sys.argv[4],'w').write(json.dumps({'scope':'one round of actual raw half-graph odd-cycle cuts, valid for all exact words, collapsed into previously verified repeated quotient and reoptimize same16 support directions; exact rational feasibility+rounding, no fixedgap claim','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records},indent=2)+'\n')
