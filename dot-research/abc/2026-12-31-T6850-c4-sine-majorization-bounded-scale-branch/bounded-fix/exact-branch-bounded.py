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
