from fractions import Fraction as F
import math,functools,numpy as np
r0=F(32404,10000)
def unit(c):return ((c,F(1)),)
def times(r,fac=-1):return tuple((e,w*fac) for e,w in r)
def diff(i,j):return unit(i)+times(unit(j))
def form(*args):
 v=[0]*88;D=math.lcm(*(c.denominator for row in args for j,c in row))
 for row in args:
  for j,c in row:v[j]+=c.numerator*(D//c.denominator)
 g=math.gcd(*v)
 return tuple(w//g if g else w for w in v)
one0=unit(87)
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
 y=sum((-1)**j*x*xx**j/math.factorial(2*j+1) for j in range(24))
 z=sum((-1)**j*xx**j/math.factorial(2*j) for j in range(24))
 e=abs(t)*(q-p)/2
 es=abs(x)**48/math.factorial(48)+e;ec=abs(x)**47/math.factorial(47)+e
 return (max(F(-1),y-es),min(F(1),y+es)),(max(F(-1),z-ec),min(F(1),z+ec))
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
@functools.lru_cache(None)
def motion_convex_tangents(r):
    assert r>1
    def small(x):
        assert 0<=x<=F(1,2)
        lo=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(24))
        return lo,lo+x**49/49
    p,q=small(F(1,5));u,v=small(F(1,239))
    pl,ph=16*p-4*v,16*q-4*u
    assert F(314159,100000)<pl<ph<F(355,113)
    def atan(x):
        assert x>=0
        if x>1:
            lo,hi=atan(1/x);return pl/2-hi,ph/2-lo
        if x>F(1,2):
            lo,hi=small((1-x)/(1+x));return pl/4-hi,ph/4-lo
        return small(x)
    E=r+1/r;rows=[((r-1)/(r+1),F(0))]
    for t in (F(17,16),F(9,8),F(5,4),F(3,2),F(2),F(5,2),F(3),F(4),F(6),F(8),F(12),F(20),F(40)):
       A=(r-1)*t/(r+t*t);B=(r-1)*t/(1+r*t*t)
       assert 0<B<A and A*B<1
       m=(A+B)/(A-B)*(E-2*(1+A*A)*(1+B*B)/(1-A*B)**2)/(E+2)
       a,b=atan(A);c,d=atan(B)
       hi=max((1-m)*a,(1-m)*b)+max((-1-m)*c,(-1-m)*d)
       assert hi>0
       bound=F(math.ceil(10**7*hi/pl),10**7)
       rows.append((m,bound))
    Smax=F(math.ceil(10**7*2*atan((r-1)/(r+1))[1]/pl),10**7)
    return tuple(rows),Smax
# A shared lower scale from one direction forces a lower motion secant in another.
@functools.lru_cache(None)
def scale_lower_segments(k):
 assert k>1
 def small(x):
  assert 0<=x<=F(1,2)
  a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
  return a,a+x**65/65
 p,q=direct_pi()
 def atan(t):
  if t>1:
   a,b=atan(1/t);return p/2-b,q/2-a
  if t>F(1,2):
   a,b=small((1-t)/(1+t));return p/4-b,q/4-a
  return small(t)
 def ang(t):
  a,b=atan(t);return a/q,b/p
 T=list(map(F,['1','5/4','3/2','2','3','4','6','8','12','20','40','100']))
 B=[((F(0),F(0)),(F(0),F(0)))]
 for t in reversed(T):
  a,b=ang((k-1)*t/(k+t*t)),ang((k-1)*t/(1+k*t*t))
  S=iadd(a,b);D=(F(0),F(0)) if t==1 else isub(a,b)
  assert S[0]>0 and D[0]>=0
  B.append((S,D))
 out=[]
 for (s0,d0),(s1,d1) in zip(B,B[1:]):
  assert s0[1]<s1[0]
  m=((d1[0]+d1[1])/2-(d0[0]+d0[1])/2)/((s1[0]+s1[1])/2-(s0[0]+s0[1])/2)
  m=F(round(m*10**6),10**6)
  h=min(d0[0]-max(m*s0[0],m*s0[1]),d1[0]-max(m*s1[0],m*s1[1]))
  h=F(math.floor(h*10**7),10**7)
  lo=F(math.ceil(10**7*s0[1]),10**7);hi=F(math.floor(10**7*s1[0]),10**7)
  if lo<hi:out.append((lo,hi,m,h))
 for s,d in B[1:-1]:
  m=F(math.floor(d[0]/s[1]*10**6),10**6)
  hi=F(math.floor(10**7*s[0]),10**7)
  if hi>0:out.append((F(0),hi,m,F(0)))
 return tuple(out)
def common_scale_args(arg):
 e,f,sg,tg,k0,W,J=arg;k=F(k0)
 assert all(type(i)==int for i in (e,f,sg,tg,J)) and 0<=e<28 and 0<=f<28 and e!=f
 assert sg in (-1,1) and tg in (-1,1) and 1<k<=r0
 U=motion_convex_tangents(k);V=scale_lower_segments(k)
 assert 0<=J<len(V)
 def uv(i):
  return diff(28+i,i)+diff(87,84), diff(56+i,i)+diff(87,85)
 u,v=uv(e);x,y=uv(f)
 S=times(v+times(u),sg);D=u+v
 T=times(y+times(x),tg);E=x+y
 l,h,m,b=V[J]
 assert 0<=l<h
 if W==['sum']:
  R=[form(S,times(one0,-U[1]))]
 elif W[0]=='ratio':
  assert len(W)==2 and W[1] in (0,1)
  a,b0=times(u,-sg),times(v,sg)
  if W[1]:a,b0=b0,a
  R=[form(S),form(a,times(b0,-k))]
 else:
  assert W[0]=='tangent' and len(W)==3
  _,i,s=W;assert type(i)==type(s)==int and 0<=i<len(U[0]) and s in (-1,1)
  mm,hh=U[0][i]
  R=[form(S),form(times(D,s),times(S,-mm),times(one0,-hh))]
 R.extend([form(T,times(one0,-l)),form(times(T),times(one0,h)),form(times(T,m),times(one0,b),E),form(times(T,m),times(one0,b),times(E))])
 out=[];pre=[]
 for q in R:out.append(pre+[q]);pre=pre+[tuple(-x for x in q)]
 return tuple(out)
SCALEK=[k for k in map(F,['6/5','7/5','3/2','9/5','2','11/5','12/5','5/2','13/5','14/5','3','31/10','16/5']) if k<=r0]
def choose_common_scale(x):
 u=x[28:56]-x[:28]+1-x[84];v=x[56:84]-x[:28]+1-x[85]
 sg=np.where(v-u>=0,1,-1);S=np.abs(v-u);D=np.abs(u+v)
 A=-sg*u;B=sg*v
 best=None
 for k in SCALEK:
  U,H=motion_convex_tangents(k);V=scale_lower_segments(k)
  witnesses=[(S-float(H),['sum'],None)]
  for i,(m,b) in enumerate(U):
   vals=np.minimum(S,(D-float(m)*S-float(b))/(1+abs(float(m))))
   witnesses.append((vals,['tangent',i],np.where(u+v>=0,1,-1)))
  for side in (0,1):
   val=(A-float(k)*B if side==0 else B-float(k)*A)/float(k)
   witnesses.append((np.minimum(S,val),['ratio',side],None))
  for j,(l,h,m,b) in enumerate(V):
   G=np.minimum.reduce((S-float(l),float(h)-S,(float(m)*S+float(b)-D)/(1+abs(float(m)))))
   ids=np.argsort(G)[-2:]
   for W,typ,signs in witnesses:
    ei=np.argsort(W)[-2:]
    for e in ei:
     for f in ids:
      if e==f:continue
      gap=min(float(W[e]),float(G[f]))
      if gap<=1e-7:continue
      WW=typ if signs is None else typ+[int(signs[e])]
      score=gap/(5 if WW[0]=='sum' else 6)**.7
      if best is None or score>best[0]:
       branch=['common_scale_lower_gap',int(e),int(f),int(sg[e]),int(sg[f]),str(k),WW,j]
       C0=common_scale_args(branch[1:])
       if all(sum(float(a)*b for a,b in zip(rr[-1],x))>1e-10 for rr in C0):best=score,branch,gap
 return best
# Preview budgets: with acceptance threshold n-1, two nonclosed children
# already make acceptance impossible. Stop there rather than solving discarded
# children. Retain any exact leaf in the literal-row reuse cache only.

rng=np.random.default_rng(123)
M=0
for i in range(100):
 x=np.zeros(88);x[:28]=rng.uniform(.15,.85,size=28);A=rng.uniform(.001,.16,size=28);B=rng.uniform(.001,.16,size=28);S=rng.choice([-1,1],size=28)
 x[28:56]=x[:28]-S*A;x[56:84]=x[:28]+S*B;x[84:86]=1;x[87]=1
 ch=choose_common_scale(x);assert ch is not None
 R=common_scale_args(ch[1][1:])
 M=max(M,max(abs(v).bit_length() for child in R for row in child for v in row))
 if i<3:print(ch,flush=True)
print('scale candidate OK 100 exact synthetic proposals max integer bits',M,flush=True)
