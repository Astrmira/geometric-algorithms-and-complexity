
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
# exact homogeneous LP necessary constraints for positive definite metrics.
Dset=set()
for v in it.product(range(-2,3),repeat=3):
 if any(v):
  a=features(v);g=math.gcd(*a);Dset.add(tuple(x//g for x in a))
Dset=sorted(Dset);Dmat=np.array(Dset,float);Dmat/=np.linalg.norm(Dmat,axis=1)[:,None]
total=Counter();start=time.time();records=[];seen=set();bestN=13
def add_dir(v):
 global Dmat
 w=np.round(v*100000).astype(int)
 if not np.any(w):return False
 q=tuple(map(int,features(w)));gg=math.gcd(*q);q=tuple(x//gg for x in q)
 if q in Dset:return False
 Dset.append(q);x=np.array(q,float);Dmat=np.vstack([Dmat,x/np.linalg.norm(x)]);return True
def cert(Q,R):
 # any positive dependence of oriented stress/direction rows excludes strict feasibility.
 global total
 m=len(R);B=np.concatenate([R.T,np.ones((1,m))],axis=0);b=np.array([0]*6+[1.])
 ids=[("D",i,1) for i in range(len(Dset))]+[("S",j,s) for j,s in sorted(Q.items())]
 for repeat in range(4):
  obj=np.zeros(m) if repeat==0 else np.random.default_rng(repeat).normal(size=m)
  res=linprog(obj,A_eq=B,b_eq=b,bounds=[(0,None)]*m,method="highs")
  if not res.success:continue
  sup=np.flatnonzero(res.x>1e-9);sup=list(map(int,sup))
  if len(sup)>12:continue
  for k in range(2,min(7,len(sup))+1):
   for J in it.combinations(sup,k):
    vec=[Dset[ids[j][1]] if ids[j][0]=="D" else tuple(ids[j][2]*x for x in raw[ids[j][1]]) for j in J]
    ker=sy.Matrix.hstack(*(sy.Matrix(v) for v in vec)).nullspace()
    if len(ker)!=1:continue
    a=list(ker[0])
    if all(x<0 for x in a):a=[-x for x in a]
    if not all(x>0 for x in a):continue
    den=math.lcm(*(int(x.q) for x in a));a=[int(x*den) for x in a]
    assert all(sum(x*v[i] for x,v in zip(a,vec))==0 for i in range(6))
    return [(ids[j],str(x), None if ids[j][0]=="S" else Dset[ids[j][1]]) for j,x in zip(J,a)]
 return None
def exactmetric(q,Q):
 for DE in (10**8,10**10,10**12,10**14):
  a=tuple(int(round(x*DE)) for x in q);m=[[2*a[0],a[3],a[4]],[a[3],2*a[1],a[5]],[a[4],a[5],2*a[2]]]
  if m[0][0]<=0 or det([r[:2] for r in m[:2]])<=0 or det(m)<=0:continue
  s=exact_sign(a)
  if all(s) and all(s[j]==v for j,v in Q.items()):return a,s
 return None,None
def solve(Q):
 for rep in range(40):
  R=np.vstack([Dmat]+[M[j:j+1]*s for j,s in sorted(Q.items())])
  AA=np.concatenate((-R,np.ones((len(R),1))),axis=1);obj=np.eye(7)[-1]*-1
  r=linprog(obj,A_ub=AA,b_ub=np.zeros(len(R)),A_eq=[[1,1,1,0,0,0,0]],b_eq=[3],bounds=[(-3,3)]*6+[(None,None)],method="highs")
  if not r.success or r.x[-1]<=1e-10:
   x=cert(Q,R)
   if x:return None,None,x
   return None,None,False
  q=r.x[:6];ev,V=np.linalg.eigh(mat(q))
  if ev[0]>1e-10:
   a,s=exactmetric(q,Q)
   if a is not None:return a,s,None
  if not add_dir(V[:,0]):return None,None,False
  total["direction_cuts"]+=1
 return None,None,False

tree=[]
def search(Q,chosen,depth):
 global bestN
 idx=len(tree);tree.append(None)
 key=tuple(sorted(Q.items()))
 if key in seen:raise AssertionError("unexpected repeat")
 seen.add(key);total["nodes"]+=1
 if total["nodes"]%50==0:print("progress",dict(total),"depth",depth,flush=True)
 a,s,c=solve(Q)
 if c:
  total["exact_prunes"]+=1
  # cert was exact positive dependence on signed stresses / rank-one PSD directional rows.
  coeff=[int(x[1]) for x in c];g=math.gcd(*coeff);leaf=[]
  for ((typ,j,sign),_,D),w in zip(c,coeff):
   leaf.append(["S",j,sign,str(w//g)] if typ=="S" else ["D",list(D),str(w//g)])
  tree[idx]={"kind":"stress","certificate":leaf};return idx
 if c is False:raise AssertionError(("unresolved",len(Q),depth))
 v=evaluate_sign(s,True);T={tuple(i for i in range(n) if int(m)>>i&1) for m in v[-1]}
 assert T=={T for T in allT if all(s[j]==d for j,d in req[T].items())}
 if v[0]<bestN:bestN=v[0];print("IMPROVED",v[0],flush=True)
 if not v[3]:raise AssertionError(("PHYSICAL H16",a))
 todo=[]
 for F in v[3]:
  opts=[]
  for T in it.combinations(F,3):
   if all(Q.get(j,d)==d for j,d in req[T].items()):
    flips=sum(s[j]!=d for j,d in req[T].items());assert flips
    opts.append((flips,T))
  if not opts:
   total["sign_prunes"]+=1;tree[idx]={"kind":"conflict","F":list(F)};return idx
  todo.append((len(opts),-min(z[0] for z in opts),F,sorted(opts)))
 _,_,F,O=min(todo)
 children=[]
 for _,T in O:children.append({"T":list(T),"node":search(Q|req[T],chosen+[(F,T)],depth+1)})
 tree[idx]={"kind":"branch","F":list(F),"children":children}
 return idx
root=search({},[],0);assert root==0 and all(tree)
print("summary",dict(total),bestN,"nodes",len(tree),"dirs",len(Dset),flush=True)
print(json.dumps({"nodes":tree,"counts":dict(total),"root":root,"best_sample":bestN},sort_keys=True),flush=True)
