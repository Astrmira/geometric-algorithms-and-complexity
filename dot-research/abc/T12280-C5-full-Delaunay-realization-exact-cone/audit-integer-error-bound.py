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
N=53;k=20;u=8;v=3
Q=[trig(F(2*min(j,N-j),N)) for j in range(N)];Q[0]=K(1)
R=[trig(F(2*(j if j<=N//2 else j-N),N),True) for j in range(N)];R[0]=K(0)
a=F(3,5);b=F(4,5)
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
pole=[F(j,5854142) for j in (5851561,142721,99179,2581)]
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
inp=json.loads(sys.stdin.read());tet=[tuple(z) for z in inp["tetra"]];six=[tuple(z) for z in inp["six"]];faces=tet+six
assert len(tet)==652 and len(set(tet))==652
S={tuple(j for j,t in enumerate(T) if i in t):i for i in range(N)}
assert set(six)==set(S)
ridge={};mint=None;minr=None;nt=nr=ns=0
for F0 in tet:
 n=orth([dif(PI[j],PI[F0[0]]) for j in F0[1:]])
 d=[dot_int(n,dif(PI[j],PI[F0[0]])) for j in range(len(P)) if j not in F0]
 assert min(d)>threshold or max(d)<-threshold
 z=min(map(abs,d));mint=z if mint is None else min(mint,z);nt+=len(d)
 for t in it.combinations(F0,3):ridge.setdefault(t,[]).append(F0)
for F0 in six:
 i=S[F0];r=[]
 for j in range(len(P)):
  if j in F0:continue
  gap=sub(rho2,total(mul(x,y) for x,y in zip(C[i],P[j])))
  assert gap[0]>0;ns+=1
 for t in it.combinations(F0,3):
  a,b,c=t;n=orth([dif(PI[b],PI[a]),dif(PI[c],PI[a]),CI[i]])
  d=[dot_int(n,dif(PI[j],PI[a])) for j in F0 if j not in t]
  assert all(abs(x)>threshold for x in d)
  nr+=len(d);z=min(map(abs,d));minr=z if minr is None else min(minr,z)
  if min(d)>0 or max(d)<0:r.append(t)
 assert len(r)==8
 for t in r:ridge.setdefault(t,[]).append(F0)
assert all(len(x)==2 for x in ridge.values())
# independent face adjacency coverage via union-find.
parent={f:f for f in faces}
def find(f):
 while f!=parent[f]:f=parent[f]
 return f
for a,b in ridge.values():parent[find(a)]=find(b)
assert len({find(f) for f in faces})==1
edges={tuple(e) for t in ridge for e in it.combinations(t,2)}
assert len(P)-len(edges)+len(ridge)-len(faces)==0
print(json.dumps({"f_vector":[len(P),len(edges),len(ridge),len(faces)],"tetra":len(tet),"six":len(six),"tetra_support_checks":nt,"six_outside_checks":ns,"six_ridge_sign_checks":nr,"pole_facets":sum(106 in f for f in tet),"min_tetra_det_exact_lower":str(F(mint-threshold,M**4)),"min_ridge_det_exact_lower":str(F(minr-threshold,M**4)),"coordinate_error_bound":str(eps),"det_error_bound":str(F(threshold,M**4)),"dual_connected":True},sort_keys=True))
