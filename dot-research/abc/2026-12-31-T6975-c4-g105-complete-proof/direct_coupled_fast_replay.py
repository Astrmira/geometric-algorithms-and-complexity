from fractions import Fraction as F
import math,itertools,functools
@functools.lru_cache(None)
def small(x):
 assert 0<=x<=F(1,2)
 a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
 return a,a+x**65/65
a,b=small(F(1,5));c,d=small(F(1,239));pl,ph=16*a-4*d,16*b-4*c
assert F(314159,100000)<pl<ph<F(355,113)
@functools.lru_cache(None)
def atan(t):
 if t<0:
  a,b=atan(-t);return -b,-a
 if t>1:
  a,b=atan(1/t);return pl/2-b,ph/2-a
 if t>F(1,2):
  a,b=small((1-t)/(1+t));return pl/4-b,ph/4-a
 return small(t)
@functools.lru_cache(None)
def ang(t):
 a,b=atan(t)
 return min(a/pl,a/ph,b/pl,b/ph),max(a/pl,a/ph,b/pl,b/ph)
def add(a,b):return a[0]+b[0],a[1]+b[1]
def scale(a,c):return min(c*a[0],c*a[1]),max(c*a[0],c*a[1])
def sub(a,b):return add(a,scale(b,-1))
def C(t):return F(t),F(t)
# Exact outward trig and directly coupled scale/directed-axis constraints.
# Rational normalized units: every angle is a rational multiple of pi.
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
def direct_box(B):
 assert type(B)==list and len(B)==4 and all(type(s)==str for s in B)
 a,b,c,d=map(F,B);assert 0<a<b<F(1,2) and 0<c<d<F(1,2) and b+d<F(1,2)
 return a,b,c,d
def direct_scale(B):
 a,b,c,d=direct_box(B)
 p=(direct_tan(a)[0],direct_tan(b)[1]);q=(direct_tan(c)[0],direct_tan(d)[1])
 z=imul(p,q);assert 0<z[0]<=z[1]<1
 K=(p[0]/q[1],p[1]/q[0]);g=lambda x:x+1/x
 m=F(2) if K[0]<=1<=K[1] else min(map(g,K))
 M=max(map(g,K))
 return (m+2*z[0])/(1-z[0]),(M+2*z[1])/(1-z[1])
def direct_row(B,sg):
 a,b,c,d=direct_box(B);assert sg in (-1,1)
 X=iscale(imul(direct_sin(a,b),direct_sin(c,d)),-2*sg)
 Y=direct_sin(a-d,b-c)
 return X,Y
def direct_axis(B,E,sg,tg,G):
 assert type(G)==list and len(G)==2 and all(type(s)==str for s in G)
 l,h=map(F,G);assert -1<=l<h<=1
 x,y=direct_row(B,sg);u,v=direct_row(E,tg)
 D=isub(imul(x,v),imul(y,u));P=iadd(imul(x,u),imul(y,v))
 S=direct_sin(2*l,2*h);C=direct_cos(2*l,2*h)
 return iadd(imul(C,D),imul(S,P)),isub(imul(C,P),imul(S,D))

# Independently computed physical angles via rational atan, not direct Taylor.
def box(t,r):
 sg=1 if t>0 else -1
 t=abs(t);P=(r-1)*t/(r+t*t);Q=(r-1)*t/(1+r*t*t)
 A,B=ang(P),ang(Q)
 def bp(v):
  s=10**8
  return F(math.floor(s*v[0])-1,s),F(math.ceil(s*v[1])+1,s)
 a,b=bp(A);c,d=bp(B)
 return [str(a),str(b),str(c),str(d)],sg
def interval(v):
 s=10**8
 return [str(F(math.floor(s*v[0])-1,s)),str(F(math.ceil(s*v[1])+1,s))]
T=list(map(F,['-16','-4','-2','-1','-1/3','-1/8','1/8','1/3','1','2','4','16']))
R=list(map(F,['7/5','2','3','32404/10000','4','7']))
N=0
for r in R:
 B={t:box(t,r) for t in T}
 for t,(P,s) in B.items():
  a,b=direct_scale(P);assert a<r+1/r<b;N+=1
 M=0
 for t,v in itertools.combinations(T,2):
  P,s=B[t];Q,sg=B[v]
  delta=sub(ang(v),ang(t))
  D,H=direct_axis(P,Q,s,sg,interval(delta))
  assert D[0]<=0<=D[1] and H[0]>0,(r,t,v,D,H);M+=1
 print('COUPLED actual',str(r),'scale boxes',len(B),'axis pairs',M)
# Real separate physical transforms: same axis unequal r; same r different
# rational rotation; undirected axis identical but low/high exchanged.
fail=[0,0,0]
P,s=box(F(1),F(2))
for t in T:
 Q,sg=box(t,F(3))
 A,B=direct_scale(P),direct_scale(Q)
 assert A[1]<B[0];fail[0]+=1
 Q,sg=box(t,F(2))
 # rotate second triple's physical frame by rational rotation tan half-angle1/7
 phi=scale(ang(F(1,7)),2)
 delta=add(sub(ang(t),ang(F(1))),phi)
 D,H=direct_axis(P,Q,s,sg,interval(delta))
 assert D[0]>0 or D[1]<0 or H[1]<=0;fail[1]+=1
 # same x, swap low/high angles and sign, swaps physical axis by pi/2
 Q=Q[2:]+Q[:2]
 delta=sub(ang(t),ang(F(1)))
 D,H=direct_axis(P,Q,s,-sg,interval(delta))
 assert D[0]<=0<=D[1] and H[1]<0;fail[2]+=1
print('COUPLED strict actual mismatch controls',fail,'total',sum(fail),'scale single checks',N)
