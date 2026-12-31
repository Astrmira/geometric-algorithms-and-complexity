
# Reciprocal-angle pair cotangent identity: G11 only uses prior exact G10.5.
L=F(32403,10000);U=F(33167,10000)
assert L*L<F(21,2)<F(11)<U*U
TRACE=(L+1/L,U+1/U)
@functools.lru_cache(maxsize=8192)
def cot_endpoint(t):
 assert isinstance(t,F) and 0<t<1
 S,C=direct_sincos(t)
 assert S[0]>0
 return imul(C,(1/S[1],1/S[0]))
def cot_box(a,b):
 assert 0<a<b<1
 return cot_endpoint(b)[0],cot_endpoint(a)[1]
def cot_residual(B):
 assert len(B)==6
 a,b,c,d,e,f=map(F,B)
 return isub(iadd(cot_box(c,d),cot_box(e,f)),imul(TRACE,cot_box(a,b)))
def cot_excluded(B):
 lo,hi=cot_residual(B)
 return lo>0 or hi<0


@functools.lru_cache(maxsize=None)
def atan_box(x):
 assert x>=0
 p,h=direct_pi()
 if x>1:
  a,b=atan_box(1/x);return p/2-b,h/2-a
 if x>F(1,2):
  a,b=atan_box((1-x)/(1+x));return p/4-b,h/4-a
 a=sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(32))
 return a,a+x**65/65
@functools.lru_cache(None)
def sum_tangent_bank(q):
 p,_=direct_pi();B=[(q,F(0))]
 for t in map(F,['1/32','1/16','1/8','1/4','1/2','3/4','1','3/2','2','4','8','16','32']):
  m=q*(1+t*t)/(1+q*q*t*t)
  h=2*(atan_box(q*t)[1]-m*atan_box(t)[0])/p
  assert h>=0
  b=F(math.ceil(10**8*h),10**8)
  B.append((m,b))
 B.append((1/q,1-1/q))
 return tuple(B)

def pair_cot_args(code,arg):
 e,f,B=arg
 assert type(e)==type(f)==int and 0<=e<28 and 0<=f<28 and e!=f
 assert direction_rank(code)[e]>>f&1
 assert G0==F(11) and L*L<F(21,2)<G0<U*U
 assert type(B)==list and len(B)==6 and all(type(t)==str for t in B)
 assert cot_excluded(B)
 V=list(map(F,B));rows=[]
 for j,off in enumerate((0,28,56)):
  a,b=V[2*j:2*j+2];d=diff(off+f,off+e)
  rows.extend([form(d,times(one0,-a)),form(times(d),times(one0,b))])
 out=[];pre=[]
 for u in rows:
  out.append(pre+[u]);pre=pre+[tuple(-z for z in u)]
 return tuple(out)
def pair_sum_args(code,arg):
 e,f,sg,j,which=arg
 assert all(type(x)==int for x in arg)
 assert 0<=e<28 and 0<=f<28 and e!=f and direction_rank(code)[e]>>f&1
 assert sg in (0,1) and which in (0,1)
 bank=sum_tangent_bank(q0);assert 0<=j<len(bank);m,h=bank[j]
 A=times(diff(f,e),2);B=diff(28+f,28+e)+diff(56+f,56+e)
 side=form(one0,times(A)) if sg==0 else form(A,times(one0))
 if sg:A=times(one0,2)+times(A);B=times(one0,2)+times(B)
 if which:A,B=B,A
 row=form(B,times(A,-m),times(one0,-h))
 return ([side],[tuple(-z for z in side),row])
