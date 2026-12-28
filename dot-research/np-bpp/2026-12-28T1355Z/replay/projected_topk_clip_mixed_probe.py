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
from scipy.linalg import eigh
A=csr_matrix((np.ones(3*n),(np.repeat(np.arange(n),3),Q.ravel())),shape=(n,n));ev,V=eigh((A.T@A).toarray(),driver='evd');K=V[:,np.abs(ev)<1e-8];assert np.max(np.abs(A@K))<1e-7
records=[];den=65536
for seed in [103,211,307,401,503,601,701,809,907,1009,1103,1201,1301,1409,1511,1601]:
 g=np.random.default_rng(seed).standard_normal(n);z=K@(K.T@g);ids=np.argsort(-z,kind='stable')[:n//3];y=np.zeros(n,dtype=int);y[ids]=1;rawD=int(np.count_nonzero(y[vt[R]].sum(axis=1)%2==0));h=y-1/3;xp=1/3+K@(K.T@h);p=np.clip(xp,0,1);overflow=float(np.abs(p-xp).sum())*24;d2=float(np.dot(p-xp,p-xp))*24
 # Quantize to dyadic box and adjust exact total by deterministic actual capacity;
 # all subsequent energy/residual checks done exactly, not inferred from floating projection.
 u=np.rint(p*den).astype(int);rem=n//3*den-int(u.sum());initial=rem
 if rem>0:
  for i in np.argsort(-p,kind='stable'):
   a=min(rem,den-u[i]);u[i]+=a;rem-=a
   if rem==0:break
 else:
  for i in np.argsort(p,kind='stable'):
   a=min(-rem,u[i]);u[i]-=a;rem+=a
   if rem==0:break
 assert rem==0 and u.sum()==n//3*den and np.all((0<=u)&(u<=den));x=[F(int(v),den) for v in u];E=sum(t*(1-t) for t in x);res=[sum(x[v] for v in r)-1 for r in Q];assert sum(res)==0;S2=sum(e*e for e in res);L1=sum(abs(e) for e in res)
 yy,m,qm=rnd_mixed(x);D=int(np.count_nonzero(yy[Q].sum(axis=1)!=1));assert 24*D==int(np.count_nonzero(yy[vt[R]].sum(axis=1)!=1));assert yy[vt].sum()==N//3 and F(D)<=F(18,7)*E+F(6,7)*S2+F(2,7)*qm
 out={'seed':seed,'raw_topk_D':rawD,'approx_raw_overflow_L1':overflow,'approx_raw_overflow_L2sq':d2,'quantized_mass_adjustment_raw':str(F(24*abs(initial),den)),'exact_E_raw':str(24*E),'exact_residual_L1_raw':str(24*L1),'exact_residual_S2_raw':str(24*S2),'exact_bound_raw':str(24*(F(18,7)*E+F(6,7)*S2+F(2,7)*qm)),'raw_D_after_mixed':24*D,'raw_W':int(yy[vt].sum())};records.append(out);print(json.dumps(out),flush=True)
open(sys.argv[3],'w').write(json.dumps({'scope':'verified repeat quotient numerical projection and top-k, projected word clipped and dyadic exact-mass adjustment, actual rational residual-aware mixed-rounding verification; no exact projector or universal width claim','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records},indent=2)+'\n')
