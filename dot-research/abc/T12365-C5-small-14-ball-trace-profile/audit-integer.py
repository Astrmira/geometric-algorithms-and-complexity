from fractions import Fraction as F
from math import factorial
import json
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def neg(a):return(-a[1],-a[0])
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 z=[x*y for x in a for y in b];return min(z),max(z)
def div(a,b):
 assert b[0]*b[1]>0
 return mul(a,(1/b[1],1/b[0]))
def K(x):x=F(x);return (x,x)
def total(xs):
 s=K(0)
 for x in xs:s=add(s,x)
 return s
def atan(x,m=10):
 s=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(m))
 e=(-1)**m*x**(2*m+1)/(2*m+1)
 return min(s,s+e),max(s,s+e)
pi=sub(mul(K(16),atan(F(1,5))),mul(K(4),atan(F(1,239))))
def cos_point(x,m=15):
 s=sum((-1)**j*x**(2*j)/factorial(2*j) for j in range(m));err=x**(2*m)/factorial(2*m)
 return s-err,s+err
def cast(a,n=10**30):
 return (F(a[0].numerator*n//a[0].denominator,n),F(-((-a[1].numerator*n)//a[1].denominator),n))
def cos(q):
 # angle range in [0,pi); use cosine monotonicity and endpoint Taylor error
 x=mul(pi,K(q));lo=cos_point(x[1])[0];hi=cos_point(x[0])[1]
 return cast((lo,hi))

import sys,itertools as it
from math import isqrt
# Recompute higher precision (still independent exact endpoint arithmetic).
pi=sub(mul(K(16),atan(F(1,5),30)),mul(K(4),atan(F(1,239),30)))
def trig_point(x,sine,m=30):
 z=sum((-1)**j*x**(2*j+int(sine))/factorial(2*j+int(sine)) for j in range(m))
 e=abs(x)**(2*m+int(sine))/factorial(2*m+int(sine))
 return z-e,z+e
def trig(q,sine=False):
 x=mul(pi,K(q));mid=(x[0]+x[1])/2;rad=(x[1]-x[0])/2;lo,hi=trig_point(mid,sine)
 return cast((lo-rad,hi+rad),10**34)
N=7;k=2;u=1;v=3
Q=[trig(F(2*min(j,N-j),N)) for j in range(N)];Q[0]=K(1)
R=[trig(F(2*(j if j<=N//2 else j-N),N),True) for j in range(N)];R[0]=K(0)
a=F(48,73);b=F(55,73)
def ip(j):return add(mul(K(a*a),Q[j%N]),mul(K(b*b),Q[k*j%N]))
L=[mul(K(2),sub(K(1),ip(i))) for i in (u-v,v,u)]
w=[mul(L[i],sub(add(L[(i+1)%3],L[(i+2)%3]),L[i])) for i in range(3)]
al=[div(x,total(w)) for x in w]
A,B,C0=L;area16=sub(mul(K(2),add(add(mul(A,B),mul(B,C0)),mul(C0,A))),total(mul(q,q) for q in L))
rho2=sub(K(1),div(mul(mul(A,B),C0),area16))
D=10**34
def floor_sqrt(x):
 return isqrt((x.numerator*D*D)//x.denominator)
rho=(F(floor_sqrt(rho2[0]),D),F(floor_sqrt(rho2[1])+1,D))
C=[(mul(K(a),Q[j]),mul(K(a),R[j]),mul(K(b),Q[k*j%N]),mul(K(b),R[k*j%N])) for j in range(N)]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(total(mul(w,C[j][k]) for j,w in zip(t,al)) for k in range(4)) for t in T]
pole=[F(j,353) for j in (68,320,124,-47)]
P.append(tuple(mul(K(x),rho) for x in pole))
# Exact determinant signs via integer-coordinate approximation and a rigorous
# global Hadamard bound on the real determinant error.
M=10**25;eps=F(1,10**20)
def discretize(v):
 r=[]
 for lo,hi in v:
  x=(lo+hi)*M/2;z=x.numerator//x.denominator
  assert lo>=F(z,M)-eps and hi<=F(z,M)+eps
  r.append(z)
 return tuple(r)
PI=[discretize(v) for v in P];CI=[discretize(v) for v in C]
threshold=432*eps*M**4;assert threshold.denominator==1;threshold=int(threshold)
def dif(a,b):return tuple(x-y for x,y in zip(a,b))
def dot_int(a,b):return sum(x*y for x,y in zip(a,b))
def d3(a,b,c):
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def orth(rows):return tuple(((-1)**j)*d3(*[r[:j]+r[j+1:] for r in rows]) for j in range(4))

# Actual complete affine circuit set of the 15 spherical labels incl pole.
from functools import lru_cache
S=[set(j for j,t in enumerate(T) if i in t) for i in range(N)]
def sgn_det_integer(v):
 assert abs(v)>threshold
 return 1 if v>0 else -1
def det5(J):
 a=PI[J[0]];n=orth([dif(PI[j],a) for j in J[1:4]])
 return -dot_int(n,dif(PI[J[4]],a))
def det4(rows):
 return sum(((-1)**sum(p[i]>p[j] for i in range(4) for j in range(i+1,4)))*prod(rows[i][p[i]] for i in range(4)) for p in it.permutations(range(4)))
def prod(values):
 t=1
 for v in values:t*=v
 return t
D={};Z=[]
for J in it.combinations(range(15),5):
 if any(set(J)<=B for B in S):D[J]=0;Z.append(J)
 else:D[J]=sgn_det_integer(det5(J))
assert len(Z)==42
circuits=[]
for J in Z:
 # 5-circuit, every four independent; select four homogeneous columns with nonzero cofactors.
 for cols in it.combinations(range(5),4):
  rows=[tuple((M,*PI[j])[i] for i in cols) for j in J]
  q=[((-1)**l)*det4(rows[:l]+rows[l+1:]) for l in range(5)]
  if min(map(abs,q))>threshold:break
 else:raise AssertionError("rank")
 A=tuple(j for j,z in zip(J,q) if z>0);B=tuple(j for j,z in zip(J,q) if z<0)
 assert min(len(A),len(B))>=2
 circuits.append((A,B))
cnt6=0
for J in it.combinations(range(15),6):
 q=[((-1)**i)*D[J[:i]+J[i+1:]] for i in range(6)]
 if not all(q):continue
 A=tuple(j for j,z in zip(J,q) if z>0);B=tuple(j for j,z in zip(J,q) if z<0)
 assert min(len(A),len(B))>=2
 circuits.append((A,B));cnt6+=1
def audit(with_pole):
 traces=[];nontraces=[]
 for T0 in it.combinations(range(14),3):
  A=set(T0);res=None
  for x,y in circuits:
   if not with_pole and 14 in x+y:continue
   if set(x)<=A and not (set(y)&A):res=(x,y);break
   if set(y)<=A and not (set(x)&A):res=(y,x);break
  if res is None:traces.append(T0)
  else:nontraces.append((T0,*res))
 tr=set(traces);stat={};maxsafe=0;maxsets=[]
 for m in range(3,15):
  safe=[J for J in it.combinations(range(14),m) if all(t not in tr for t in it.combinations(J,3))]
  if safe:maxsafe=m;maxsets=safe
  stat[m]=len(safe)
  if not safe:break
 return {"traces":traces,"nontrace_witnesses":nontraces,"safe_counts":stat,"max_safe_size":maxsafe,"max_safe_sets":maxsets}
ordinary=audit(True);general=audit(False)
print(json.dumps({"affine_5_sets":len(D),"zero5":len(Z),"strict_5_signs":len(D)-len(Z),"minimal_6_circuits":cnt6,"circuits":len(circuits),"ordinary":ordinary,"generalized_caps":general},separators=(",",":")))
