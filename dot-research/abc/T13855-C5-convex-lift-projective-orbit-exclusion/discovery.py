
import numpy as np,math,itertools as it,random,json,sys,time
P0=[[2805634253,-1128018093,-3462403187],[-5374870008,1264950868,754467581],[-3321662461,-5055931570,6395951623],[2638747431,1428986927,3374571973],[2418507758,-1367501931,-3338096539],[-691289286,-3018403735,1481456064],[5810162260,1462660203,5313816089],[-1201172849,1758029128,1200939533],[-3387471300,2255112397,595453001],[-561996891,1719894473,1780776449],[-8610577114,5337079059,-2752155279],[1429268180,1469904632,2777048252],[-52527705,-2330406158,-584484081],[3116008506,-1517875796,-6611761595],[25799587,-978837911,1384382146],[4741347805,-1778676075,-9790951988]]
n=len(P0);P=np.array(P0,dtype=np.float64)/1e10
def det(A):
 A=[list(a) for a in A];n=len(A);sg=1;D=1
 for i in range(n-1):
  j=next((j for j in range(i,n) if A[j][i]),None)
  if j is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];sg=-sg
  a=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=A[j][k]*a-A[j][i]*A[i][k];assert v%D==0;A[j][k]=v//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def features(p):
 x,y,z=p;return (x*x,y*y,z*z,x*y,x*z,y*z)
F=[features(p) for p in P0]
allJ=list(it.combinations(range(n),5));ji={J:i for i,J in enumerate(allJ)};raw=[];lamrows=[]
for J in allJ:
 a=[[1]+P0[i] for i in J];l=tuple((-1)**k*det(a[:k]+a[k+1:]) for k in range(5));assert all(l) and sum(l)==0
 q=tuple(sum(l[k]*F[i][j] for k,i in enumerate(J)) for j in range(6));assert any(q)
 gg=math.gcd(*q);q=tuple(x//gg for x in q);raw.append(q);lamrows.append(l)
M=np.array([np.array(q,dtype=np.float64)/np.linalg.norm(np.array(q,dtype=np.float64)) for q in raw])
bases=list(it.combinations(range(n),4));Jidx=np.zeros((len(bases),n),dtype=np.int32);sg=np.zeros_like(Jidx,dtype=np.int8)
Bsubs=np.zeros((len(bases),16),dtype=np.uint16)
for b,B in enumerate(bases):
 for m in range(16):Bsubs[b,m]=sum(1<<B[j] for j in range(4) if m>>j&1)
 for i in range(n):
  if i in B:continue
  J=tuple(sorted(B+(i,)));j=ji[J];Jidx[b,i]=j;sg[b,i]=-1 if lamrows[j][J.index(i)]>0 else 1
bits=2**np.arange(n,dtype=np.uint16);pop=np.array([i.bit_count() for i in range(1<<n)],dtype=np.uint8)
five=list(it.combinations(range(n),5));ft=np.array([[sum(1<<i for i in T) for T in it.combinations(S,3)] for S in five],dtype=np.uint16)
fm=np.array([sum(1<<i for i in S) for S in five],dtype=np.uint16)
def evaluate_sign(s,detail=False):
 inner=((s[Jidx]*sg)>0).astype(np.uint16)@bits
 z=inner[:,None]|Bsubs
 T=np.unique(z[pop[z]==3])
 found=np.zeros(1<<n,dtype=bool);found[T]=True
 cov=np.sum(found[ft],axis=1);safe=np.flatnonzero(cov==0);cnt=len(safe)
 p=np.count_nonzero(cov==1)
 if detail:return cnt,p,len(T),[five[i] for i in safe],T
 # soft tie break favor more one-hit-fives? fewer one-hit means robustness.
 return cnt, p, len(T)
def objective(q,detail=False):
 v=M@q
 if np.any(abs(v)<1e-12):return None
 return evaluate_sign(np.sign(v).astype(np.int8),detail)
def exact_sign(q):return np.array([1 if sum(a*b for a,b in zip(x,q))>0 else -1 if sum(a*b for a,b in zip(x,q))<0 else 0 for x in raw],dtype=np.int8)
def mat(q):
 a,b,c,d,e,f=q;return np.array([[a,d/2,e/2],[d/2,b,f/2],[e/2,f/2,c]])
def normq(q):return q*3/sum(q[:3])
def score(v):return v[0]+.0002*v[1]-.000005*v[2] if v else 10000
q0=np.array([1.,1,1,0,0,0]);ex=exact_sign((1,1,1,0,0,0));assert all(ex)
print("seed exact",evaluate_sign(ex,True)[:4],"float",objective(q0),"minmargin",min(abs(M@q0)),flush=True)
assert np.array_equal(ex,np.sign(M@q0))
# projective SPD trace plane; stress normal projected tangent
Mt=M.copy();Mt[:,:3]-=np.mean(M[:,:3],axis=1)[:,None];ml=np.linalg.norm(Mt,axis=1);assert np.min(ml)>0
MT=Mt/ml[:,None]
def search(N,seed=41):
 rng=np.random.default_rng(seed);q=q0.copy();v=objective(q);best=v;bestq=q.copy();vals=0;tested=0;visited=set();start=time.time()
 for step in range(N):
  if step and step%3000==0:
   q=bestq.copy()
   if step%9000==0:
    Q=rng.normal(size=(3,3));Q=Q@Q.T;Q=.005*np.eye(3)+Q/max(np.linalg.eigvalsh(Q))
    q=normq(np.array([Q[0,0],Q[1,1],Q[2,2],2*Q[0,1],2*Q[0,2],2*Q[1,2]]))
   v=objective(q)
   if v is None:q=q0.copy();v=objective(q)
  # local affine stress crossing or random near SPD current.
  if rng.random()<.65:
   z=(M@q)/ml;idx=np.argpartition(abs(z),min(100,len(z)-1))[:100];j=int(rng.choice(idx[:],p=None))
   scale=1+rng.uniform(.01,.6)
   p=q-scale*z[j]*MT[j]
   if rng.random()<.15:
    h=rng.normal(size=6);h[:3]-=np.mean(h[:3]);p+=h*abs(z[j])*.2
  else:
   h=rng.normal(size=6);h[:3]-=np.mean(h[:3]);h/=np.linalg.norm(h)
   p=q+h*10**rng.uniform(-6,-.10)
  if np.min(np.linalg.eigvalsh(mat(p)))<=1e-5:continue
  w=objective(p);tested+=1
  if w is None:continue
  z=score(w);cur=score(v);temp=.08+1.4*(1-step%3000/3000)
  if z<=cur or rng.random()<math.exp(min(0,(cur-z)/temp)):q=p;v=w
  if score(v)<score(best):
   best=v;bestq=q.copy()
   if best[0]<=13:
    print(json.dumps({"step":step,"best":best,"q":bestq.tolist(),"time":time.time()-start}),flush=True)
   if best[0]==0:break
 print(json.dumps({"best":best,"q":bestq.tolist(),"tested":tested,"time":time.time()-start}),flush=True)
 return bestq

from scipy.optimize import linprog
from collections import Counter
allT=list(it.combinations(range(n),3))
def circreq(T):
 S=set(T);out={}
 for j,J in enumerate(allJ):
  inside=set(J)&S
  if not inside or len(inside)==len(J):continue
  pos={i for i,a in zip(J,lamrows[j]) if a>0}
  if inside==pos:out[j]=-1
  elif inside==set(J)-pos:out[j]=1
 return out
req={T:circreq(T) for T in allT}
def verify():
 rng=np.random.default_rng(1492);banks=[]
 for num in range(12):
  if num==0:qq=(1,1,1,0,0,0)
  else:
   A=rng.integers(-7,8,size=(3,3));Q=A.T@A+np.eye(3,dtype=np.int64);qq=tuple(map(int,[Q[0,0],Q[1,1],Q[2,2],2*Q[0,1],2*Q[0,2],2*Q[1,2]]))
  s=exact_sign(qq)
  if np.any(s==0):continue
  phys=evaluate_sign(s,True);T={tuple(i for i in range(n) if int(m)>>i&1) for m in phys[-1]}
  alt={t for t in allT if all(s[j]==sign for j,sign in req[t].items())}
  assert T==alt,(num,T-alt,alt-T)
  banks.append({"q":qq,"triples":len(T),"safe":phys[0]})
 return banks

import sympy as sy
# Height quotient mod affine functions through labels 0..3.
H=[]
for J,l in zip(allJ,lamrows):
 r=[0]*(n-4)
 for i,x in zip(J,l):
  if i>=4:r[i-4]=x
 g=math.gcd(*r);assert g
 H.append(tuple(x//g for x in r))
HM=np.array(H,float);HM/=np.linalg.norm(HM,axis=1)[:,None]
orig=exact_sign((1,1,1,0,0,0));fixed={}
for j,l in enumerate(lamrows):
 if sum(x>0 for x in l) in (1,4):fixed[j]=int(orig[j])
print("strict convexity rows",len(fixed),flush=True)
def hs(h):
 z=[sum(a*b for a,b in zip(x,h)) for x in H];return np.array([1 if q>0 else -1 if q<0 else 0 for q in z],dtype=np.int8)
def sample(Q):
 ids=sorted(Q);R=HM[ids]*np.array([Q[j] for j in ids])[:,None];m=len(R);U=np.concatenate((-R,np.ones((m,1))),axis=1)
 res=linprog([0]*12+[-1],A_ub=U,b_ub=np.zeros(m),bounds=[(-1,1)]*12+[(None,None)],method="highs")
 if not res.success or res.x[-1]<=1e-10:return None,None
 h=res.x[:12];rng=np.random.default_rng(5723+len(Q))
 for k in range(10):
  x=h if k==0 else h+rng.normal(size=12)*res.x[-1]/100
  for D in (10**8,10**10,10**12):
   a=[int(round(t*D)) for t in x];s=hs(a)
   if all(s) and all(s[j]==v for j,v in Q.items()):return a,s
 return None,None
def certificate(Q):
 ids=sorted(Q);R=HM[ids]*np.array([Q[j] for j in ids])[:,None];B=np.vstack((R.T,np.ones(len(R))))
 for r in range(3):
  obj=np.zeros(len(R)) if r==0 else np.random.default_rng(r).normal(size=len(R))
  sol=linprog(obj,A_eq=B,b_eq=[0]*12+[1],bounds=[(0,None)]*len(R),method="highs")
  if not sol.success:continue
  J=[ids[i] for i in np.flatnonzero(sol.x>1e-9)]
  V=[tuple(Q[j]*x for x in H[j]) for j in J]
  z=sy.Matrix.hstack(*(sy.Matrix(v) for v in V)).nullspace()
  if len(z)!=1:continue
  a=list(z[0]);a=[-x for x in a] if all(x<0 for x in a) else a
  if min(a)<=0:continue
  den=math.lcm(*(int(x.q) for x in a));a=[int(x*den) for x in a]
  assert all(sum(x*v[i] for x,v in zip(a,V))==0 for i in range(12))
  return J,a
 return None
counts=Counter();seen=set();best=13;start=time.time()

tree=[]
def go(Q,chosen,depth):
 global best
 idx=len(tree);tree.append(None);key=tuple(sorted(Q.items()))
 if key in seen:raise AssertionError("repeat")
 seen.add(key);counts["nodes"]+=1
 if counts["nodes"]%50==0:print("progress",dict(counts),"depth",depth,flush=True)
 if depth==0:s=orig;h=None
 else:
  h,s=sample(Q)
  if h is None:
   cert=certificate(Q)
   if cert is None:raise AssertionError(("unresolved",depth))
   J,a=cert;g=math.gcd(*a);counts["exact_prunes"]+=1
   tree[idx]={"kind":"height","certificate":[[j,Q[j],str(x//g)] for j,x in zip(J,a)]};return idx
 v=evaluate_sign(s,True)
 T={tuple(i for i in range(n) if int(m)>>i&1) for m in v[-1]};assert T=={T for T in allT if all(s[j]==d for j,d in req[T].items())}
 if v[0]<best:best=v[0];print("ABSTRACT IMPROVEMENT",best,flush=True)
 if not v[3]:raise AssertionError("abstract solution")
 todo=[]
 for F in v[3]:
  opts=[]
  for T in it.combinations(F,3):
   if all(Q.get(j,d)==d for j,d in req[T].items()):
    flips=sum(s[j]!=d for j,d in req[T].items());assert flips;opts.append((flips,T))
  if not opts:
   counts["sign_prunes"]+=1;tree[idx]={"kind":"conflict","F":list(F)};return idx
  todo.append((len(opts),-min(x[0] for x in opts),F,sorted(opts)))
 _,_,F,opts=min(todo);ch=[]
 for _,T in opts:ch.append({"T":list(T),"node":go(Q|req[T],chosen+[(F,T)],depth+1)})
 tree[idx]={"kind":"branch","F":list(F),"children":ch};return idx
assert go(fixed,[],0)==0 and all(tree)
print(json.dumps({"nodes":tree,"counts":dict(counts),"best_abstract":best,"fixed_convexity":sorted(fixed.items())},sort_keys=True),flush=True)
