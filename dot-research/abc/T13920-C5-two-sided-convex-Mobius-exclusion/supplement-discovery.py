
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

old=[{"F":[1,3,4,9,15],"children":[{"T":[1,3,9],"node":1},{"T":[1,4,9],"node":9},{"T":[3,4,9],"node":23},{"T":[3,4,15],"node":44},{"T":[3,9,15],"node":48},{"T":[1,4,15],"node":228},{"T":[4,9,15],"node":242},{"T":[1,3,4],"node":247},{"T":[1,9,15],"node":250},{"T":[1,3,15],"node":252}],"kind":"branch"},{"F":[2,6,8,11,12],"children":[{"T":[2,6,12],"node":2},{"T":[2,11,12],"node":6}],"kind":"branch"},{"F":[5,6,7,8,11],"children":[{"T":[6,7,8],"node":3}],"kind":"branch"},{"F":[5,8,10,11,14],"children":[{"T":[8,10,14],"node":4}],"kind":"branch"},{"F":[4,5,9,10,11],"children":[{"T":[4,9,11],"node":5}],"kind":"branch"},{"kind":"height","certificate":[[1764,-1],[1779,-1],[1816,-1],[1968,1],[3132,-1],[3182,-1],[4116,-1]]},{"F":[1,3,4,5,14],"children":[{"T":[3,4,5],"node":7}],"kind":"branch"},{"F":[0,6,8,11,12],"children":[{"T":[0,6,8],"node":8}],"kind":"branch"},{"F":[3,5,7,10,13],"kind":"conflict"},{"F":[2,7,8,12,14],"children":[{"T":[2,12,14],"node":10}],"kind":"branch"},{"F":[2,7,8,13,14],"children":[{"T":[7,8,13],"node":11},{"T":[2,13,14],"node":21}],"kind":"branch"},{"F":[6,7,8,12,14],"children":[{"T":[6,7,8],"node":12},{"T":[6,12,14],"node":16}],"kind":"branch"},{"F":[5,9,10,11,15],"children":[{"T":[9,11,15],"node":13}],"kind":"branch"},{"F":[0,1,5,9,10],"children":[{"T":[0,1,9],"node":14}],"kind":"branch"},{"F":[2,4,7,8,14],"children":[{"T":[2,4,14],"node":15}],"kind":"branch"},{"F":[0,3,5,7,12],"kind":"conflict"},{"F":[5,7,8,11,12],"children":[{"T":[7,8,11],"node":17},{"T":[5,11,12],"node":18}],"kind":"branch"},{"F":[0,3,5,9,10],"kind":"conflict"},{"F":[2,7,8,14,15],"children":[{"T":[7,8,15],"node":19}],"kind":"branch"},{"F":[0,2,7,10,14],"children":[{"T":[0,7,10],"node":20}],"kind":"branch"},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[4,5,6,7,12],"children":[{"T":[4,6,7],"node":22}],"kind":"branch"},{"F":[0,3,5,8,12],"kind":"conflict"},{"F":[0,10,11,12,14],"children":[{"T":[11,12,14],"node":24},{"T":[10,12,14],"node":39}],"kind":"branch"},{"F":[0,6,7,11,14],"children":[{"T":[6,11,14],"node":25},{"T":[0,6,7],"node":33}],"kind":"branch"},{"F":[0,2,7,11,13],"children":[{"T":[0,7,13],"node":26},{"T":[0,2,13],"node":32}],"kind":"branch"},{"F":[0,10,11,14,15],"children":[{"T":[0,10,15],"node":27}],"kind":"branch"},{"F":[1,6,7,11,13],"children":[{"T":[1,6,11],"node":28}],"kind":"branch"},{"F":[5,7,8,11,13],"children":[{"T":[5,8,11],"node":29},{"T":[5,7,8],"node":30}],"kind":"branch"},{"F":[0,1,2,7,14],"kind":"conflict"},{"F":[0,1,11,14,15],"children":[{"T":[0,1,15],"node":31}],"kind":"branch"},{"kind":"height","certificate":[[168,1],[327,-1],[688,-1],[709,1],[712,-1],[1089,1],[1893,-1],[3192,-1],[3577,-1],[3799,-1],[3960,-1]]},{"F":[1,3,4,5,15],"kind":"conflict"},{"F":[3,5,9,13,15],"children":[{"T":[5,13,15],"node":34}],"kind":"branch"},{"F":[3,8,11,13,15],"children":[{"T":[3,8,11],"node":35},{"T":[8,13,15],"node":38}],"kind":"branch"},{"F":[0,2,7,11,12],"children":[{"T":[2,7,12],"node":36},{"T":[2,11,12],"node":37}],"kind":"branch"},{"F":[1,6,9,13,14],"kind":"conflict"},{"F":[3,5,9,10,13],"kind":"conflict"},{"F":[0,2,7,10,11],"kind":"conflict"},{"F":[0,1,7,11,13],"children":[{"T":[0,7,13],"node":40}],"kind":"branch"},{"F":[0,1,11,14,15],"children":[{"T":[1,11,14],"node":41}],"kind":"branch"},{"F":[0,1,7,11,15],"children":[{"T":[0,7,15],"node":42}],"kind":"branch"},{"F":[2,5,8,9,13],"children":[{"T":[2,5,13],"node":43}],"kind":"branch"},{"kind":"height","certificate":[[688,-1],[812,1],[1623,-1],[2357,1],[2626,-1],[2748,-1],[3170,-1],[3179,-1],[3495,-1],[3620,-1],[3803,-1]]},{"F":[0,6,10,13,14],"children":[{"T":[10,13,14],"node":45},{"T":[6,10,14],"node":47}],"kind":"branch"},{"F":[0,1,7,11,12],"children":[{"T":[1,7,11],"node":46}],"kind":"branch"},{"F":[0,2,8,9,13],"kind":"conflict"},{"F":[0,7,8,12,13],"kind":"conflict"},{"F":[0,6,7,10,11],"children":[{"T":[6,7,10],"node":49},{"T":[0,7,10],"node":217}],"kind":"branch"},{"F":[0,6,10,11,13],"children":[{"T":[0,11,13],"node":50},{"T":[0,6,13],"node":99},{"T":[0,10,13],"node":158}],"kind":"branch"},{"F":[0,6,7,8,11],"children":[{"T":[6,8,11],"node":51},{"T":[6,7,8],"node":62},{"T":[0,7,8],"node":77}],"kind":"branch"},{"F":[1,3,4,8,15],"children":[{"T":[1,8,15],"node":52},{"T":[1,3,8],"node":55},{"T":[1,4,8],"node":56},{"T":[1,3,4],"node":61}],"kind":"branch"},{"F":[2,7,10,11,13],"children":[{"T":[2,7,13],"node":53},{"T":[2,11,13],"node":54}],"kind":"branch"},{"F":[0,6,10,11,12],"kind":"conflict"},{"F":[0,1,4,9,10],"kind":"conflict"},{"kind":"height","certificate":[[1761,-1],[1816,1],[2234,-1],[3372,1],[3413,1],[3479,1]]},{"F":[6,7,11,13,14],"children":[{"T":[6,11,14],"node":57}],"kind":"branch"},{"F":[7,10,11,13,14],"children":[{"T":[7,10,13],"node":58}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[6,12,13],"node":59},{"T":[6,11,12],"node":60}],"kind":"branch"},{"F":[0,2,3,8,15],"kind":"conflict"},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[0,2,7,11,14],"kind":"conflict"},{"F":[3,4,9,10,12],"children":[{"T":[4,9,12],"node":63},{"T":[3,4,12],"node":70},{"T":[4,10,12],"node":73}],"kind":"branch"},{"F":[6,7,11,13,14],"children":[{"T":[6,11,14],"node":64}],"kind":"branch"},{"F":[1,3,4,9,10],"children":[{"T":[1,4,9],"node":65},{"T":[1,4,10],"node":67}],"kind":"branch"},{"F":[5,7,8,11,12],"children":[{"T":[5,11,12],"node":66}],"kind":"branch"},{"F":[0,2,3,8,14],"kind":"conflict"},{"F":[6,7,11,12,13],"children":[{"T":[6,12,13],"node":68},{"T":[6,11,12],"node":69}],"kind":"branch"},{"kind":"height","certificate":[[666,1],[779,-1],[1236,1],[1862,1],[1995,1],[3150,-1],[3820,1],[3855,1],[4116,-1],[4217,1],[4351,-1]]},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[0,5,7,10,11],"children":[{"T":[5,7,10],"node":71},{"T":[0,7,10],"node":72}],"kind":"branch"},{"kind":"height","certificate":[[709,1],[1177,1],[3337,1],[3993,1],[4000,-1],[4019,-1],[4030,-1],[4040,1],[4116,-1]]},{"kind":"height","certificate":[[775,-1],[1167,-1],[1249,-1],[3372,1],[4116,-1]]},{"F":[1,6,7,11,13],"children":[{"T":[1,6,11],"node":74}],"kind":"branch"},{"F":[2,3,8,13,14],"children":[{"T":[2,8,14],"node":75},{"T":[2,3,14],"node":76}],"kind":"branch"},{"F":[1,5,7,11,13],"kind":"conflict"},{"kind":"height","certificate":[[1405,1],[1988,-1],[2020,-1],[2492,-1],[2783,-1],[3181,1],[3372,1],[3809,-1],[3885,1],[4019,-1],[4116,-1]]},{"F":[1,6,7,11,13],"children":[{"T":[1,6,11],"node":78},{"T":[1,7,13],"node":93}],"kind":"branch"},{"F":[6,7,11,13,14],"children":[{"T":[6,11,14],"node":79},{"T":[7,13,14],"node":85}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[7,12,13],"node":80},{"T":[6,12,13],"node":83},{"T":[6,11,12],"node":84}],"kind":"branch"},{"F":[1,3,4,8,15],"children":[{"T":[1,8,15],"node":81}],"kind":"branch"},{"F":[2,7,10,11,13],"children":[{"T":[2,7,13],"node":82}],"kind":"branch"},{"kind":"height","certificate":[[884,1],[982,-1],[1405,1],[1411,1],[1592,-1],[1974,-1],[2494,1],[2833,-1],[3001,-1],[3421,1],[3885,1],[4019,-1]]},{"F":[0,3,5,8,15],"kind":"conflict"},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[0,1,4,10,11],"children":[{"T":[0,4,11],"node":86}],"kind":"branch"},{"F":[0,2,4,8,10],"children":[{"T":[0,2,4],"node":87}],"kind":"branch"},{"F":[0,8,10,11,12],"children":[{"T":[8,10,12],"node":88},{"T":[0,11,12],"node":92}],"kind":"branch"},{"F":[1,4,7,11,15],"children":[{"T":[7,11,15],"node":89}],"kind":"branch"},{"F":[1,3,4,9,13],"children":[{"T":[1,3,9],"node":90}],"kind":"branch"},{"F":[5,6,8,11,13],"children":[{"T":[5,8,13],"node":91}],"kind":"branch"},{"kind":"height","certificate":[[493,-1],[884,1],[1503,-1],[1546,-1],[1710,-1],[1893,-1],[1913,-1],[2315,-1],[3170,1],[3544,-1],[4019,-1],[4071,-1],[4351,-1]]},{"kind":"height","certificate":[[479,-1],[490,-1],[493,-1],[1304,-1],[1346,1],[2592,1],[3372,1],[3421,1],[3827,-1],[4019,-1],[4342,-1]]},{"F":[4,8,10,11,12],"children":[{"T":[4,11,12],"node":94}],"kind":"branch"},{"F":[0,5,8,10,14],"children":[{"T":[0,5,14],"node":95}],"kind":"branch"},{"F":[3,4,8,10,12],"children":[{"T":[3,8,10],"node":96}],"kind":"branch"},{"F":[0,4,8,10,14],"children":[{"T":[0,4,14],"node":97}],"kind":"branch"},{"F":[0,8,10,11,12],"children":[{"T":[0,11,12],"node":98}],"kind":"branch"},{"F":[3,4,8,14,15],"kind":"conflict"},{"F":[0,6,7,8,11],"children":[{"T":[6,8,11],"node":100},{"T":[0,7,8],"node":132},{"T":[6,7,8],"node":151}],"kind":"branch"},{"F":[0,1,6,7,11],"children":[{"T":[1,6,11],"node":101},{"T":[0,1,11],"node":124},{"T":[0,1,7],"node":126},{"T":[0,1,6],"node":131}],"kind":"branch"},{"F":[3,4,8,11,15],"children":[{"T":[3,11,15],"node":102},{"T":[3,4,11],"node":115},{"T":[3,8,11],"node":123}],"kind":"branch"},{"F":[3,4,8,14,15],"children":[{"T":[4,8,14],"node":103},{"T":[3,4,14],"node":104},{"T":[4,14,15],"node":111}],"kind":"branch"},{"F":[0,1,7,11,12],"kind":"conflict"},{"F":[0,2,7,10,11],"children":[{"T":[0,7,10],"node":105}],"kind":"branch"},{"F":[0,6,7,11,12],"children":[{"T":[0,6,12],"node":106}],"kind":"branch"},{"F":[2,4,7,10,11],"children":[{"T":[4,7,10],"node":107}],"kind":"branch"},{"F":[2,3,4,8,15],"children":[{"T":[2,4,15],"node":108}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[7,12,13],"node":109}],"kind":"branch"},{"F":[0,2,4,8,10],"children":[{"T":[0,2,4],"node":110}],"kind":"branch"},{"kind":"height","certificate":[[490,-1],[562,1],[695,-1],[1405,1],[1540,-1],[1816,1],[3372,1],[3544,-1],[3788,-1],[3795,-1],[4019,-1],[4351,-1]]},{"F":[0,6,7,11,12],"children":[{"T":[0,6,12],"node":112}],"kind":"branch"},{"F":[2,4,7,10,11],"children":[{"T":[4,7,10],"node":113}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[7,12,13],"node":114}],"kind":"branch"},{"kind":"height","certificate":[[666,1],[778,1],[1293,-1],[1364,1],[3722,-1],[3878,-1],[4218,-1],[4289,1],[4305,1]]},{"F":[0,6,7,11,12],"children":[{"T":[0,6,12],"node":116},{"T":[0,11,12],"node":121},{"T":[6,11,12],"node":122}],"kind":"branch"},{"F":[2,4,7,10,11],"children":[{"T":[4,7,10],"node":117}],"kind":"branch"},{"F":[2,3,4,8,15],"children":[{"T":[2,4,15],"node":118}],"kind":"branch"},{"F":[0,5,8,13,14],"children":[{"T":[5,8,14],"node":119}],"kind":"branch"},{"F":[0,1,7,11,12],"children":[{"T":[0,11,12],"node":120}],"kind":"branch"},{"F":[3,4,8,14,15],"kind":"conflict"},{"F":[3,4,8,14,15],"kind":"conflict"},{"F":[1,3,4,14,15],"kind":"conflict"},{"kind":"height","certificate":[[3372,1],[3395,-1],[3460,1],[3479,1],[3544,-1]]},{"F":[8,9,12,14,15],"children":[{"T":[12,14,15],"node":125}],"kind":"branch"},{"F":[2,4,8,9,13],"kind":"conflict"},{"F":[8,10,11,12,14],"children":[{"T":[11,12,14],"node":127}],"kind":"branch"},{"F":[4,8,10,11,14],"children":[{"T":[4,11,14],"node":128}],"kind":"branch"},{"F":[6,10,11,13,14],"children":[{"T":[6,11,14],"node":129}],"kind":"branch"},{"F":[4,5,8,10,11],"children":[{"T":[4,5,11],"node":130}],"kind":"branch"},{"F":[0,2,3,8,12],"kind":"conflict"},{"F":[2,4,7,8,11],"kind":"conflict"},{"F":[6,7,11,13,14],"children":[{"T":[6,11,14],"node":133},{"T":[7,13,14],"node":143}],"kind":"branch"},{"F":[1,6,7,11,13],"children":[{"T":[1,6,11],"node":134},{"T":[1,7,13],"node":140}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[7,12,13],"node":135},{"T":[6,12,13],"node":138},{"T":[6,11,12],"node":139}],"kind":"branch"},{"F":[1,3,4,8,15],"children":[{"T":[1,8,15],"node":136}],"kind":"branch"},{"F":[5,7,10,11,13],"children":[{"T":[5,7,13],"node":137}],"kind":"branch"},{"F":[0,6,10,11,12],"kind":"conflict"},{"F":[0,3,5,8,15],"kind":"conflict"},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[4,8,10,11,12],"children":[{"T":[4,11,12],"node":141}],"kind":"branch"},{"F":[0,5,8,10,14],"children":[{"T":[0,5,14],"node":142}],"kind":"branch"},{"kind":"height","certificate":[[311,-1],[779,-1],[971,-1],[1066,-1],[1230,-1],[1341,-1],[2258,-1],[3274,-1],[3421,1],[3722,-1],[3993,1]]},{"F":[0,8,10,11,12],"children":[{"T":[8,10,12],"node":144},{"T":[0,11,12],"node":150}],"kind":"branch"},{"F":[0,1,6,7,11],"children":[{"T":[1,6,11],"node":145}],"kind":"branch"},{"F":[1,4,7,11,15],"children":[{"T":[7,11,15],"node":146}],"kind":"branch"},{"F":[0,2,4,8,10],"children":[{"T":[0,2,4],"node":147}],"kind":"branch"},{"F":[1,3,4,9,13],"children":[{"T":[1,3,9],"node":148}],"kind":"branch"},{"F":[5,6,8,11,13],"children":[{"T":[5,8,13],"node":149}],"kind":"branch"},{"kind":"height","certificate":[[493,-1],[884,1],[1503,-1],[1546,-1],[1710,-1],[1893,-1],[1913,-1],[2315,-1],[3170,1],[3544,-1],[4019,-1],[4071,-1],[4351,-1]]},{"kind":"height","certificate":[[778,1],[945,1],[982,-1],[996,-1],[1346,1],[3372,1],[3770,1],[3827,-1],[4289,1]]},{"F":[0,6,10,11,12],"children":[{"T":[0,11,12],"node":152},{"T":[0,6,12],"node":153},{"T":[6,11,12],"node":156},{"T":[0,10,12],"node":157}],"kind":"branch"},{"F":[3,4,5,9,10],"kind":"conflict"},{"F":[4,5,7,10,11],"children":[{"T":[5,7,10],"node":154},{"T":[4,7,10],"node":155}],"kind":"branch"},{"kind":"height","certificate":[[3932,-1],[3960,-1],[3993,1],[4000,-1],[4019,-1],[4030,-1],[4116,-1]]},{"kind":"height","certificate":[[666,1],[775,-1],[952,-1],[1167,-1],[3372,1],[3722,-1],[4116,-1]]},{"F":[1,3,4,14,15],"kind":"conflict"},{"kind":"height","certificate":[[757,-1],[1021,-1],[1167,-1],[1208,1],[1314,1],[3405,1],[3722,-1],[3809,-1],[4116,-1]]},{"F":[1,6,7,14,15],"children":[{"T":[6,7,15],"node":159},{"T":[1,7,14],"node":177},{"T":[1,6,14],"node":216}],"kind":"branch"},{"F":[3,4,8,10,11],"children":[{"T":[4,8,10],"node":160},{"T":[3,8,11],"node":164},{"T":[3,4,11],"node":165}],"kind":"branch"},{"F":[0,1,6,7,11],"children":[{"T":[1,6,11],"node":161}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[6,12,13],"node":162},{"T":[6,11,12],"node":163}],"kind":"branch"},{"kind":"height","certificate":[[776,1],[968,1],[1236,1],[3207,-1],[3383,1],[3438,1],[3735,1],[3820,1]]},{"F":[1,3,4,14,15],"kind":"conflict"},{"kind":"height","certificate":[[3383,1],[3395,-1],[3460,1],[3479,1],[3544,-1]]},{"F":[0,6,7,11,14],"children":[{"T":[6,11,14],"node":166},{"T":[0,11,14],"node":171}],"kind":"branch"},{"F":[1,3,4,8,15],"children":[{"T":[1,4,8],"node":167}],"kind":"branch"},{"F":[0,9,10,12,14],"children":[{"T":[9,12,14],"node":168}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[6,11,12],"node":169},{"T":[6,12,13],"node":170}],"kind":"branch"},{"F":[0,2,3,10,14],"kind":"conflict"},{"kind":"height","certificate":[[318,1],[686,-1],[1779,1],[1974,1],[3150,-1],[3438,1],[3517,1],[3750,1],[3777,1],[3795,1],[4153,-1]]},{"F":[0,6,7,11,12],"children":[{"T":[0,6,12],"node":172},{"T":[0,11,12],"node":174},{"T":[6,11,12],"node":176}],"kind":"branch"},{"F":[3,4,5,9,10],"children":[{"T":[5,9,10],"node":173}],"kind":"branch"},{"F":[0,1,2,7,14],"kind":"conflict"},{"F":[3,4,8,14,15],"children":[{"T":[3,8,14],"node":175}],"kind":"branch"},{"kind":"height","certificate":[[686,-1],[840,1],[1250,-1],[1316,1],[3383,1],[3398,-1],[3407,-1],[3827,-1],[4289,1]]},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[5,8,9,12,15],"children":[{"T":[5,12,15],"node":178},{"T":[5,8,12],"node":207}],"kind":"branch"},{"F":[2,7,8,11,13],"children":[{"T":[2,7,8],"node":179},{"T":[7,8,13],"node":184},{"T":[2,8,11],"node":200}],"kind":"branch"},{"F":[0,1,6,7,11],"children":[{"T":[1,6,11],"node":180},{"T":[0,1,7],"node":181}],"kind":"branch"},{"kind":"height","certificate":[[1021,-1],[1109,1],[1405,1],[1411,1],[1567,1],[1578,1],[2094,-1],[2131,1],[2319,-1],[2629,1],[3544,-1],[4019,-1]]},{"F":[8,10,11,12,14],"children":[{"T":[11,12,14],"node":182}],"kind":"branch"},{"F":[4,5,8,10,11],"children":[{"T":[4,5,11],"node":183}],"kind":"branch"},{"kind":"height","certificate":[[73,1],[163,1],[505,-1],[971,-1],[1073,1],[1109,1],[1505,1],[2131,1],[2597,1],[4019,-1]]},{"F":[0,6,10,11,12],"children":[{"T":[0,6,12],"node":185},{"T":[0,11,12],"node":197},{"T":[6,11,12],"node":199}],"kind":"branch"},{"F":[2,4,7,10,11],"children":[{"T":[4,7,10],"node":186},{"T":[2,7,10],"node":196}],"kind":"branch"},{"F":[0,1,8,14,15],"children":[{"T":[1,8,14],"node":187}],"kind":"branch"},{"F":[2,6,7,11,13],"children":[{"T":[2,6,11],"node":188}],"kind":"branch"},{"F":[0,1,3,8,13],"children":[{"T":[0,3,13],"node":189}],"kind":"branch"},{"F":[1,3,4,8,15],"children":[{"T":[1,4,8],"node":190}],"kind":"branch"},{"F":[6,7,11,13,14],"children":[{"T":[6,11,14],"node":191}],"kind":"branch"},{"F":[0,1,3,5,10],"children":[{"T":[1,5,10],"node":192}],"kind":"branch"},{"F":[2,3,5,8,13],"children":[{"T":[2,5,13],"node":193}],"kind":"branch"},{"F":[0,2,3,5,8],"children":[{"T":[0,2,5],"node":194}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[6,11,12],"node":195}],"kind":"branch"},{"kind":"height","certificate":[[448,-1],[709,1],[952,-1],[1966,-1],[1988,-1],[2748,-1],[2822,-1],[3441,1],[3444,1],[3544,-1],[4006,1],[4215,-1],[4252,1]]},{"F":[1,3,4,5,8],"kind":"conflict"},{"F":[3,4,8,14,15],"children":[{"T":[3,8,14],"node":198}],"kind":"branch"},{"kind":"height","certificate":[[778,1],[1011,-1],[1237,-1],[1819,1],[2242,1],[3203,-1],[3372,1],[3827,-1],[4289,1]]},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[1,3,4,8,15],"children":[{"T":[1,3,8],"node":201},{"T":[1,4,8],"node":202}],"kind":"branch"},{"kind":"height","certificate":[[318,1],[909,1],[1403,-1],[1761,-1],[1816,1],[2319,-1],[2868,1],[3372,1],[3479,1],[3544,-1],[3809,-1],[3974,-1]]},{"F":[2,7,10,11,13],"children":[{"T":[7,10,13],"node":203}],"kind":"branch"},{"F":[6,7,11,13,14],"children":[{"T":[6,11,14],"node":204}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[6,12,13],"node":205},{"T":[6,11,12],"node":206}],"kind":"branch"},{"kind":"height","certificate":[[520,-1],[709,1],[994,-1],[1109,1],[1378,1],[1974,1],[2401,-1],[2661,1],[3073,-1],[3544,-1],[3993,1],[4019,-1]]},{"kind":"height","certificate":[[709,1],[994,-1],[1316,1],[1539,-1],[2185,1],[2242,1],[2629,1],[2868,1],[3272,-1],[3544,-1],[3809,-1],[4265,1]]},{"F":[1,4,7,11,15],"children":[{"T":[7,11,15],"node":208}],"kind":"branch"},{"F":[0,1,6,7,11],"children":[{"T":[1,6,11],"node":209}],"kind":"branch"},{"F":[1,4,6,7,15],"children":[{"T":[6,7,15],"node":210},{"T":[4,6,15],"node":212}],"kind":"branch"},{"F":[2,3,4,9,10],"children":[{"T":[2,3,4],"node":211}],"kind":"branch"},{"kind":"height","certificate":[[318,1],[658,1],[709,1],[1405,1],[1880,1],[1893,-1],[2366,1],[3170,1],[3709,-1],[3784,-1],[4019,-1]]},{"F":[0,3,5,8,9],"children":[{"T":[3,8,9],"node":213}],"kind":"branch"},{"F":[0,2,7,10,11],"children":[{"T":[0,7,10],"node":214}],"kind":"branch"},{"F":[6,10,11,13,14],"children":[{"T":[6,11,14],"node":215}],"kind":"branch"},{"kind":"height","certificate":[[874,1],[1109,1],[1281,1],[1893,-1],[2072,-1],[3170,1],[3274,-1],[3368,1],[3400,-1],[3856,1],[4019,-1]]},{"F":[2,5,7,8,11],"kind":"conflict"},{"F":[6,7,11,13,14],"children":[{"T":[6,11,14],"node":218},{"T":[7,13,14],"node":224}],"kind":"branch"},{"F":[1,3,4,8,15],"children":[{"T":[1,4,15],"node":219},{"T":[1,4,8],"node":220}],"kind":"branch"},{"F":[0,6,7,11,13],"kind":"conflict"},{"F":[7,10,11,13,14],"children":[{"T":[7,10,13],"node":221}],"kind":"branch"},{"F":[6,7,11,12,13],"children":[{"T":[6,12,13],"node":222},{"T":[6,11,12],"node":223}],"kind":"branch"},{"kind":"height","certificate":[[676,-1],[1236,1],[1297,1],[1862,1],[1974,1],[2298,-1],[3203,-1],[3390,1],[3802,1],[4218,-1],[4351,-1]]},{"F":[1,3,4,14,15],"kind":"conflict"},{"F":[1,3,4,8,15],"children":[{"T":[1,3,8],"node":225}],"kind":"branch"},{"F":[4,6,9,10,12],"children":[{"T":[4,6,12],"node":226}],"kind":"branch"},{"F":[2,6,7,11,13],"children":[{"T":[2,6,13],"node":227}],"kind":"branch"},{"kind":"height","certificate":[[520,-1],[561,1],[564,-1],[871,1],[1122,1],[1459,1],[1977,1],[2401,-1],[3134,-1],[3544,-1],[3993,1],[4019,-1],[4215,-1]]},{"F":[0,6,10,12,13],"children":[{"T":[0,6,10],"node":229},{"T":[0,6,12],"node":231}],"kind":"branch"},{"F":[3,8,11,13,15],"children":[{"T":[3,8,11],"node":230}],"kind":"branch"},{"F":[5,6,9,10,13],"kind":"conflict"},{"F":[5,8,10,13,14],"children":[{"T":[5,8,14],"node":232},{"T":[8,10,14],"node":239}],"kind":"branch"},{"F":[0,2,7,10,13],"children":[{"T":[0,7,10],"node":233}],"kind":"branch"},{"F":[6,9,10,12,13],"children":[{"T":[6,9,10],"node":234},{"T":[6,9,12],"node":238}],"kind":"branch"},{"F":[3,5,8,10,13],"children":[{"T":[3,8,10],"node":235}],"kind":"branch"},{"F":[0,6,7,11,13],"children":[{"T":[0,7,11],"node":236}],"kind":"branch"},{"F":[3,4,5,9,13],"children":[{"T":[4,5,13],"node":237}],"kind":"branch"},{"kind":"height","certificate":[[996,-1],[1109,1],[1127,1],[1880,1],[2024,1],[3128,1],[3150,-1],[3190,1],[3203,-1],[3607,1],[3987,-1],[3993,1]]},{"F":[0,2,3,11,13],"kind":"conflict"},{"F":[0,5,9,10,13],"children":[{"T":[0,9,10],"node":240}],"kind":"branch"},{"F":[3,7,11,12,13],"children":[{"T":[3,11,12],"node":241}],"kind":"branch"},{"kind":"height","certificate":[[996,-1],[1250,-1],[1352,-1],[1980,1],[2281,1],[2353,-1],[3827,-1],[4249,1]]},{"F":[0,1,3,7,13],"children":[{"T":[1,7,13],"node":243}],"kind":"branch"},{"F":[0,8,10,12,14],"children":[{"T":[0,12,14],"node":244}],"kind":"branch"},{"F":[4,5,8,10,11],"children":[{"T":[8,10,11],"node":245}],"kind":"branch"},{"F":[3,4,5,8,9],"children":[{"T":[3,8,9],"node":246}],"kind":"branch"},{"F":[0,6,7,11,13],"kind":"conflict"},{"F":[2,7,8,12,14],"children":[{"T":[2,12,14],"node":248}],"kind":"branch"},{"F":[0,2,8,11,14],"children":[{"T":[0,8,11],"node":249}],"kind":"branch"},{"F":[1,3,5,7,13],"kind":"conflict"},{"F":[0,7,8,12,13],"children":[{"T":[0,12,13],"node":251}],"kind":"branch"},{"F":[2,4,7,8,14],"kind":"conflict"},{"F":[0,7,8,12,14],"children":[{"T":[0,12,14],"node":253}],"kind":"branch"},{"F":[2,7,8,13,14],"children":[{"T":[2,13,14],"node":254}],"kind":"branch"},{"F":[0,4,5,7,8],"kind":"conflict"}];extra={(1,2,15),(2,8,10)};Qextra=[]
def walk(i,Q,path):
 x=old[i]
 if x["kind"]=="height":return
 F=x["F"]
 for T in sorted(extra):
  if set(T)<=set(F) and all(Q.get(j,-s)==-s for j,s in req[T].items()):
   Qextra.append((i,T,Q|{j:-s for j,s in req[T].items()}))
 if x["kind"]=="branch":
  for ch in x["children"]:walk(ch["node"],Q|req[tuple(ch["T"])],path+[i])
walk(0,fixed,[]);print("extra branches",[(i,T,len(Q)) for i,T,Q in Qextra],flush=True)
counts=Counter();tree=[];start=time.time();minsf=99999
def go(Q,depth):
 global minsf
 idx=len(tree);tree.append(None);counts["nodes"]+=1
 if counts["nodes"]>500:raise EOFError
 h,s=sample(Q)
 if h is None:
  cert=certificate(Q)
  if cert is None:raise AssertionError(("unresolved",depth))
  J,a=cert;g=math.gcd(*a);counts["exact_prunes"]+=1
  tree[idx]={"kind":"height","certificate":[[j,Q[j],str(x//g)] for j,x in zip(J,a)]};return idx
 low={T for T in allT if all(s[j]==d for j,d in req[T].items())}
 up={T for T in allT if all(s[j]==-d for j,d in req[T].items())}
 T=low|up;sf=[F for F in five if all(t not in T for t in it.combinations(F,3))]
 if len(sf)<minsf:minsf=len(sf);print("best both-side residual",minsf,"depth",depth,flush=True)
 if not sf:raise AssertionError(("abstract both-side solution",h))
 todo=[]
 for F in sf:
  opts=[]
  for t in it.combinations(F,3):
   for side in ([1,-1] if t in extra else [1]):
    if all(Q.get(j,side*d)==side*d for j,d in req[t].items()):
     flips=sum(s[j]!=side*d for j,d in req[t].items());assert flips;opts.append((flips,t,side))
  if not opts:
   counts["sign_prunes"]+=1;tree[idx]={"kind":"conflict","F":list(F)};return idx
  todo.append((len(opts),-min(x[0] for x in opts),F,sorted(opts)))
 _,_,F,opts=min(todo);ch=[]
 for _,t,side in opts:ch.append({"T":list(t),"side":side,"node":go(Q|{j:side*s for j,s in req[t].items()},depth+1)})
 tree[idx]={"kind":"branch","F":list(F),"children":ch};return idx
R=[]
for i,T,Q in Qextra:R.append({"old_node":i,"T":T,"root":go(Q,0)})
print(json.dumps({"supplement_roots":R,"nodes":tree,"counts":dict(counts),"time":time.time()-start,"minsf":minsf},sort_keys=True))
