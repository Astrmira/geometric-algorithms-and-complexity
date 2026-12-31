# Common-axis exact interval primitive. Source shared with independently replayed tangent bank.
@functools.lru_cache(None)
def axis_support_bank(R):
 def small(x):
  assert 0<=x<=F(1,2)
  a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
  return a,a+x**65/65
 a,b=small(F(1,5));c,d=small(F(1,239));pl,ph=16*a-4*d,16*b-4*c
 assert F(314159,100000)<pl<ph<F(355,113)
 def atan(t):
  if t>1:
   a,b=atan(1/t);return pl/2-b,ph/2-a
  if t>F(1,2):
   a,b=small((1-t)/(1+t));return pl/4-b,ph/4-a
  return small(t)
 def ang(t):
  a,b=atan(t);return a/ph,b/pl
 out=[(R-1,F(0)),(1/R-1,(1-1/R)/2)]
 for t in map(F,('1/32','1/16','1/8','1/6','1/4','1/3','2/5','1/2','3/5','2/3','3/4','1','5/4','3/2','2','3','4','6','8','16','32')):
  m=R*(1+t*t)/(1+R*R*t*t)-1
  if abs(m)<F(1,50):continue
  h=ang(R*t)[1]-(1+m)*ang(t)[0]
  assert h>=0 and 1+m>0
  h=F(math.ceil(10**7*h),10**7);out.append((m,h))
 return tuple(out)

def axis_motion_forms(e,sg):
 assert type(e)==int and 0<=e<28 and sg in (-1,1)
 x=unit(e);u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
 L=times(x+u,sg);H=times(x+v,sg);a=times(u,-sg);b=times(v,sg)
 low=[];up=[]
 for m,h in axis_support_bank(r0):
  X=L+times(times(one0,h)+times(a),1/m)
  Y=H+times(one0,-F(1,2))+times(b+times(one0,-h),1/m)
  q,p=(Y,X) if m>0 else (X,Y)
  if sg<0:q,p=times(p),times(q)
  low.append(q);up.append(p)
 return low,up,times(v+times(u),sg)

def axis_interval_forms(code,D):
 assert type(D)==list and len(D)>=4 and all(type(v)==int for v in D)
 if D[0]==0:
  assert len(D)==5
  _,e,sg,l,h=D;L,U,Z=axis_motion_forms(e,sg)
  assert 0<=l<len(L) and 0<=h<len(U)
  return L[l],U[h],Z
 assert D[0]==1 and len(D)==4
 _,j,s,off=D;C=crossing_slope_pairs(code)
 assert 0<=j<len(C) and s in (0,1) and off in (0,28,56)
 e,f=C[j];a,b=(f,e) if s else (e,f);adj=direction_rank(code)
 assert not(adj[b]>>a&1)
 def frm(i):
  return unit(i+off)+(diff(87,84) if off==28 else diff(87,85) if off==56 else ())
 L=times(frm(e)+frm(f)+times(one0,-s),F(1,2));U=L+times(one0,F(1,2))
 Z=None if adj[a]>>b&1 else diff(b,a)
 return L,U,Z

def axis_interval_args(code,arg):
 D,K=arg;assert len(D)==len(K) and len(D) in (1,2,3)
 assert len({tuple(q[:2]) for q in D})==len(D)
 assert all(type(j)==int and -4<=j<=4 for j in K) and K[0]==0
 A=[];rows=[]
 for d,k in zip(D,K):
  L,U,Z=axis_interval_forms(code,d)
  if Z is not None:rows.append(form(Z))
  A.append((L+times(one0,k),U+times(one0,k)))
 a,b=A[0]
 if len(D)==1:rows.append(form(a,times(b)))
 elif len(D)==2:
  c,d=A[1]
  rows.extend((form(c,times(b)),form(a,one0,times(d))))
 else:
  c,d=A[1];e,f=A[2]
  rows.extend((form(e,times(b)),form(a,one0,times(d)),form(c,one0,times(f))))
 out=[];pre=[]
 for u in rows:
  out.append(pre+[u]);pre=pre+[tuple(-x for x in u)]
 return tuple(out)

