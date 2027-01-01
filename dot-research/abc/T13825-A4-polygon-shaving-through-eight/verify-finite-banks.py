
from itertools import combinations
from scipy.optimize import linprog
import numpy as np,random,math,json
from fractions import Fraction
rng=random.Random(51231)
def ar(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def meet(a,b,c,d):
 x,y=b[0]-a[0],b[1]-a[1];u,v=d[0]-c[0],d[1]-c[1];D=x*v-y*u
 assert D
 t=(c[0]-a[0])*v-(c[1]-a[1])*u
 X=a[0]*D+t*x;Y=a[1]*D+t*y
 if D<0:X,Y,D=-X,-Y,-D
 return X,Y,D
def gen(n,mode):
 if mode==0:ang=sorted([rng.random()*2*math.pi for _ in range(n)])
 elif mode==1:ang=sorted([rng.random()*1.3 for _ in range(n)])
 elif mode==2:ang=sorted([2*math.pi*(i+rng.uniform(-.45,.45))/n for i in range(n)])
 elif mode==3:
  x=sorted(rng.sample(range(-500,501),n));return [(i,i*i) for i in x]
 else:
  ang=sorted([rng.choice([0,2,4])+rng.uniform(-.2,.2) for _ in range(n)])
 return [(round(1e8*math.cos(a)),round(1e8*math.sin(a))) for a in ang]

from collections import Counter
def build(P):
 n=len(P)
 caps=[]
 for L in range(1,n-2):
  for j in range(n):
   a,b=P[(j-1)%n],P[(j+L)%n]
   caps.append((b[0]-a[0],b[1]-a[1],(b[0]-a[0])*a[1]-(b[1]-a[1])*a[0],L,j))
 lines=caps+[(b[0]-a[0],b[1]-a[1],(b[0]-a[0])*a[1]-(b[1]-a[1])*a[0],0,i) for i,(a,b) in enumerate(zip(P,P[1:]+P[:1]))]
 cand={}
 for i,j,k,l in combinations(range(n),4):
  X,Y,D=meet(P[i],P[k],P[j],P[l])
  vals=[a*Y-b*X-c*D for a,b,c,L,z in lines]
  if any(v<0 for v in vals[:n]) or min(vals[len(caps):])<0:continue
  zs=[(a,b,t) for t,((a,b,c,L,z),v) in enumerate(zip(lines,vals)) if v==0]
  for a,b,t in zs:
   MM=1+max(abs(u*a+v*b) for u,v,_ in zs)
   for s in (-1,1):
    for side in (-1,1):
     dx=MM*s*a-side*b;dy=MM*s*b+side*a
     perturb=[u*dy-v*dx for u,v,c,L,z in lines]
     signs=[(q if q else p) for q,p in zip(vals,perturb)]
     if any(q==0 for q in signs):continue
     if any(q<0 for q in signs[:n]) or min(signs[len(caps):])<0:continue
     M=tuple(h for h,v in enumerate(signs[:len(caps)]) if v<0)
     if M in cand:continue
     KK=1+max(abs(p) for p in perturb)
     cand[M]=(X*KK+dx,Y*KK+dy,D*KK)
 A=np.zeros((len(caps)+1,len(cand)),dtype=np.int64);A[-1,:]=1
 for j,M in enumerate(cand):A[list(M),j]=1
 rhs=np.array([L-1 for *_,L,j in caps]+[n-4],dtype=np.int64)
 return caps,lines,cand,A,rhs
def solve(P):
 import sympy as sp
 caps,lines,cand,A,rhs=build(P)
 res=linprog(np.zeros(len(cand)),A_eq=A,b_eq=rhs,bounds=(0,None),method='highs')
 if not res.success:return None
 inds=[i for i,p in enumerate(res.x) if p>1e-9]
 B=A[:,inds]
 ww=[Fraction(float(res.x[i])).limit_denominator(10**7) for i in inds]
 def valid():
  return all(x>=0 for x in ww) and all(sum(ww[i]*int(v) for i,v in enumerate(row))==int(b) for row,b in zip(B,rhs))
 if not valid():
  R=sp.Matrix(B.tolist());rr=sp.Matrix(rhs.tolist())
  x=R.gauss_jordan_solve(rr)[0]
  assert not any(z.free_symbols for z in x)
  ww=[Fraction(int(z.p),int(z.q)) for z in x]
 assert valid()
 M=list(cand)
 count=0
 for i,w in zip(inds,ww):
  X,Y,D=cand[M[i]]
  vals=[a*Y-b*X-c*D for a,b,c,L,z in lines]
  assert all(v!=0 for v in vals) and all(v>0 for v in vals[len(caps):])
  assert tuple(t for t,v in enumerate(vals[:len(caps)]) if v<0)==M[i]
  count+=len(vals)
 return dict(points=P,cert=[[list(cand[M[i]]),str(w)] for i,w in zip(inds,ww)],cells=len(cand),support=len(inds),checks=count,denom=max(w.denominator for w in ww))
out=[];stat=Counter()
for n in (5,6,7,8,9,10,12,14,16):
 for it in range(10):
  P=gen(n,it%5)
  if not all(ar(P[i],P[j],P[k])>0 for i,j,k in combinations(range(n),3)):continue
  z=solve(P)
  if z is None:print('FAIL',P,flush=True);raise SystemExit
  out.append(z)
  stat['stocks']+=1;stat['cells']+=z['cells'];stat['supports']+=z['support'];stat['checks']+=z['checks'];stat['denom']=max(stat['denom'],z['denom'])
 pass
print(json.dumps(stat,sort_keys=True))
