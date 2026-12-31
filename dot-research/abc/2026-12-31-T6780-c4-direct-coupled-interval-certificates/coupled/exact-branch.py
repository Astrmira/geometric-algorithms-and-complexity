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
def direct_metric_args(kind,arg):
 if kind=='direct_metric_scale_bound':
  e,sg,B=arg;assert type(e)==type(sg)==int and 0<=e<28 and sg in (-1,1)
  V=direct_scale(B);assert V[0]>r0+1/r0
  pairs=[(e,sg,B)];R=[]
 else:
  assert kind in ('direct_metric_scale_gap','direct_metric_axis_gap')
  e,f,sg,tg,B,E,*G=arg;assert all(type(i)==int for i in (e,f,sg,tg))
  assert 0<=e<28 and 0<=f<28 and e!=f and sg in (-1,1) and tg in (-1,1)
  pairs=[(e,sg,B),(f,tg,E)];R=[]
  if kind=='direct_metric_scale_gap':
   assert not G
   P,Q=direct_scale(B),direct_scale(E)
   assert P[1]<Q[0] or Q[1]<P[0]
  else:
   assert len(G)==1
   D,P=direct_axis(B,E,sg,tg,G[0]);assert D[0]>0 or D[1]<0 or P[1]<=0
   l,h=map(F,G[0]);R=[form(diff(f,e),times(one0,-l)),form(times(diff(f,e)),times(one0,h))]
 rows=[]
 for e,sg,B in pairs:
  a,b,c,d=direct_box(B)
  u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
  X=times(u,-sg);Y=times(v,sg)
  rows.extend([form(X,times(one0,-a)),form(times(X),times(one0,b)),form(Y,times(one0,-c)),form(times(Y),times(one0,d))])
 rows+=R;out=[];pre=[]
 for u in rows:
  out.append(pre+[u]);pre=pre+[tuple(-x for x in u)]
 return tuple(out)

