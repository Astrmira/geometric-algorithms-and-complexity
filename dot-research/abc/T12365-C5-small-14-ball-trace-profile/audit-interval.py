from fractions import Fraction as F
from math import isqrt
import json
S=10**70
class I:
 def __init__(self,a,b=None,raw=False):
  if raw:self.lo,self.hi=int(a),int(b)
  else:
   a=F(a);b=F(a if b is None else b)
   self.lo=a.numerator*S//a.denominator
   self.hi=-((-b.numerator*S)//b.denominator)
 def __add__(x,y):
  if not isinstance(y,I):y=I(y)
  return I(x.lo+y.lo,x.hi+y.hi,True)
 __radd__=__add__
 def __neg__(x):return I(-x.hi,-x.lo,True)
 def __sub__(x,y):return x+-y if isinstance(y,I) else x+-I(y)
 def __rsub__(x,y):return I(y)+-x
 def __mul__(x,y):
  if not isinstance(y,I):y=I(y)
  q=[a*b for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  return I(min(q)//S,-((-max(q))//S),True)
 __rmul__=__mul__
 def __truediv__(x,y):
  if not isinstance(y,I):y=I(y)
  assert y.lo*y.hi>0
  q=[F(S*a,b) for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  a,b=min(q),max(q)
  return I(a.numerator//a.denominator,-((-b.numerator)//b.denominator),True)
 def sqrt(x):
  assert x.lo>=0
  return I(isqrt(x.lo*S),isqrt(x.hi*S)+1,True)
 def frac(x):return (F(x.lo,S),F(x.hi,S))
 def str(x):return [str(F(x.lo,S)),str(F(x.hi,S))]
 def small(x,m=12):
  p=10**m
  lo=x.lo*p//S;hi=-((-x.hi*p)//S)
  return [str(F(lo,p)),str(F(hi,p))]
def atan_small(x,K=100):
 s=F(0)
 for j in range(K):s+=(-1)**j*x**(2*j+1)/(2*j+1)
 err=x**(2*K+1)/(2*K+1)
 return I(min(s,s+(-1)**K*err),max(s,s+(-1)**K*err))
PI=16*atan_small(F(1,5))-4*atan_small(F(1,239))
assert PI.lo>3*S and PI.hi<4*S
# Taylor with Lagrange bound <= x^(2K)/(2K)!. Interval multiplication outward.
def cos(x,K=60):
 y=x*x;t=I(1);s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j-1));s=s+t
 t=-t*y/(2*K*(2*K-1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)

import sys,itertools as it
def sin(x,K=60):
 y=x*x;t=x;s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j+1));s=s+t
 t=-t*y/(2*K*(2*K+1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)
def dot(a,b):return sum((x*y for x,y in zip(a,b)),I(0))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def orth(rows):return tuple(((-1)**j)*d3(*[r[:j]+r[j+1:] for r in rows]) for j in range(4))
def sign(x):assert x.lo>0 or x.hi<0;return 1 if x.lo>0 else -1
def abslower(x):return min(abs(x.lo),abs(x.hi))
N=7;k=2;u=1;v=3
Q=[cos(2*PI*min(j,N-j)/N) for j in range(N)];Q[0]=I(1)
R=[sin(2*PI*(j if j<=N//2 else j-N)/N) for j in range(N)];R[0]=I(0)
a=F(48,73);b=F(55,73)
def ip(j):return a*a*Q[j%N]+b*b*Q[k*j%N]
G11=2*(1-ip(u));G22=2*(1-ip(v));G12=1-ip(u)-ip(v)+ip(u-v);D=G11*G22-G12*G12
s=(G11*G22-G12*G22)/(2*D);t=(G11*G22-G12*G11)/(2*D);al=[1-s-t,s,t]
rho2=al[0]+al[1]*ip(u)+al[2]*ip(v);rho=rho2.sqrt()
C=[(a*Q[j],a*R[j],b*Q[k*j%N],b*R[k*j%N]) for j in range(N)]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum((w*C[i][q] for w,i in zip(al,t)),I(0)) for q in range(4)) for t in T]
pole=[F(j,353) for j in (68,320,124,-47)];P.append(tuple(x*rho for x in pole))

# Independent interval/cofactor enumeration of all signed affine circuits.
from math import comb
Fs=[set(j for j,t in enumerate(T) if i in t) for i in range(7)]
D={};zero=[]
for J in it.combinations(range(15),5):
 if any(set(J)<=Z for Z in Fs):D[J]=0;zero.append(J);continue
 n=orth([sub(P[j],P[J[0]]) for j in J[1:4]])
 D[J]=-sign(dot(n,sub(P[J[4]],P[J[0]])))
def prod(values):
 z=I(1)
 for v in values:z=z*v
 return z
def determinant(rows):
 n=len(rows)
 return sum(((-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))*prod(rows[i][p[i]] for i in range(n)) for p in it.permutations(range(n))),I(0))
B=[]
for J in zero:
 for cols in it.combinations(range(5),4):
  rows=[tuple((I(1),*P[j])[k] for k in cols) for j in J]
  q=[((-1)**k)*determinant(rows[:k]+rows[k+1:]) for k in range(5)]
  if all(x.lo>0 or x.hi<0 for x in q):break
 else:raise AssertionError("cofactor rank")
 signs=[sign(x) for x in q]
 B.append(tuple(sum(1<<j for j,s in zip(J,signs) if s==g) for g in (-1,1)))
n6=0
for J in it.combinations(range(15),6):
 vals=[(-1)**k*D[J[:k]+J[k+1:]] for k in range(6)]
 if any(x==0 for x in vals):continue
 B.append(tuple(sum(1<<j for j,s in zip(J,vals) if s==g) for g in (-1,1)));n6+=1
ALL=(1<<14)-1
def enum(isordinary):
 forb=set()
 for a,b in B:
  if not isordinary and (a|b)>>14:continue
  for x,y in [(a,b),(b,a)]:
   if x>>14 or x.bit_count()>3:continue
   free=[i for i in range(14) if not (x|y)&(1<<i)]
   for extra in it.combinations(free,3-x.bit_count()):forb.add(x+sum(1<<j for j in extra))
 tri=set(sum(1<<j for j in J) for J in it.combinations(range(14),3))-forb
 safe={};maxsets=[]
 for k in range(3,15):
  L=[J for J in it.combinations(range(14),k) if not any(t&sum(1<<j for j in J)==t for t in tri)]
  safe[k]=len(L)
  if L:maxsets=L
  else:break
 return {"traces":[[i for i in range(14) if x&(1<<i)] for x in sorted(tri)],"safe":safe,"maxsets":maxsets}
O=enum(True);G=enum(False)
ref=json.loads(sys.stdin.read())
for name,Z in [("ordinary",O),("generalized_caps",G)]:
 assert sorted(map(tuple,Z["traces"]))==sorted(map(tuple,ref[name]["traces"]))
 assert {int(k):v for k,v in ref[name]["safe_counts"].items()}==Z["safe"]
 assert list(map(list,Z["maxsets"]))==ref[name]["max_safe_sets"]
print(json.dumps({"affine_5":len(D),"zero5":len(zero),"minimal6":n6,"circuits":len(B),"ordinary_traces":len(O["traces"]),"ordinary_safe":O["safe"],"generalized_traces":len(G["traces"]),"generalized_safe":G["safe"],"safe7":O["maxsets"],"profiles_match":True},sort_keys=True))
