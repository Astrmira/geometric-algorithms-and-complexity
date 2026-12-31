from fractions import Fraction as F
from itertools import combinations_with_replacement
import math,functools
@functools.lru_cache(None)
def direct_pi():
 def small(x):
  assert 0<=x<=F(1,2)
  a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
  return a,a+x**65/65
 a,b=small(F(1,5));c,d=small(F(1,239));p,q=16*a-4*d,16*b-4*c
 lo=F(3141592653589793,10**15);hi=F(3141592653589794,10**15)
 assert lo<p<q<hi
 return lo,hi
def iadd(a,b):return a[0]+b[0],a[1]+b[1]
def iscale(a,c):return min(a[0]*c,a[1]*c),max(a[0]*c,a[1]*c)
def isub(a,b):return iadd(a,iscale(b,-1))
def imul(a,b):
 v=[p*q for p in a for q in b];return min(v),max(v)
@functools.lru_cache(maxsize=8192)
def direct_sincos(t):
 assert isinstance(t,F) and abs(t)<=2
 p,q=direct_pi();x=(p+q)*t/2;xx=x*x
 # Taylor through sin degree 47 and cos 46, plus Lagrange remainder.
 y=F(0);z=F(0)
 for j in reversed(range(24)):
  y=y*xx+F((-1)**j,math.factorial(2*j+1));z=z*xx+F((-1)**j,math.factorial(2*j))
 y*=x
 e=abs(t)*(q-p)/2
 es=abs(x)**48/math.factorial(48)+e;ec=abs(x)**47/math.factorial(47)+e
 n=10**12
 def rounded(c,e):return max(F(-1),F(math.floor(n*(c-e)),n)),min(F(1),F(math.ceil(n*(c+e)),n))
 return rounded(y,es),rounded(z,ec)
def direct_sin(a,b):
 assert -2<=a<=b<=2
 if -F(1,2)<=a<=b<=F(1,2):
  return direct_sincos(a)[0][0],direct_sincos(b)[0][1]
 c=(a+b)/2;x=direct_sincos(c)[0];er=direct_pi()[1]*(b-a)/2
 return max(F(-1),x[0]-er),min(F(1),x[1]+er)
def direct_cos(a,b):
 assert -2<=a<=b<=2
 c=(a+b)/2;x=direct_sincos(c)[1];er=direct_pi()[1]*(b-a)/2
 return max(F(-1),x[0]-er),min(F(1),x[1]+er)
@functools.lru_cache(maxsize=8192)
def direct_tan(t):
 assert 0<t<F(1,2)
 S,C=direct_sincos(t);assert 0<S[0]<=S[1] and 0<C[0]<=C[1]
 return S[0]/C[1],S[1]/C[0]

T=[F(i,20) for i in range(1,11)]
for k in (3,4):
 bank=[]
 for A in combinations_with_replacement(T,k):
  S=[];v=F(0);P=(F(1),F(1))
  for x in A:
   v+=x;S.append(v);P=imul(P,direct_sincos(x)[0])
  bank.append((A,tuple(S),P))
 n=m=0;example=None
 for A,S,P in bank:
  for B,U,Q in bank:
   if S==U or any(a<b for a,b in zip(S,U)):continue
   assert P[0]>Q[1],(A,B,S,U,P,Q)
   n+=1
   if any(a<b for a,b in zip(A,B)):
    m+=1
    if example is None:example=(A,B)
 print('SINE_MAJORIZE',k,'bank',len(bank),'dominances',n,'strictly nontermwise',m,'example',example)
A=tuple(map(F,['1/5','1/4','7/20']));B=tuple(map(F,['1/10','3/10','3/10']))
assert any(a<b for a,b in zip(A,B)) and all(sum(A[:i])>sum(B[:i]) for i in range(1,4))
