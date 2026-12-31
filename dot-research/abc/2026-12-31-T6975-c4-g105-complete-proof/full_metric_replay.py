from fractions import Fraction as F
from itertools import product
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def det(x,y):return x[0]*y[1]-x[1]*y[0]
def sc(s,x):return tuple(s*a for a in x)
def C(d,l,h):
 x,y=d;a,b=l;c,f=h
 return 2*(x*x*b*f-y*y*a*c),2*x*y*(a*c+b*f)-(x*x+y*y)*(a*f+b*c)
def rot(v,k,s):return (k*v[0]-s*v[1],s*v[0]+k*v[1])
def xy(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def data(d,l,h):
 assert all(any(v) for v in (d,l,h))
 a,b=dot(d,l),dot(d,h)
 if not a or not b:return 'right-angle',None
 if a<0:l=sc(-1,l);a=-a
 if b<0:h=sc(-1,h);b=-b
 p,q=F(det(d,l),a),F(det(d,h),b)
 if not p and not q:return 'zero',d
 if not p or not q:return 'only-one-zero',None
 if p*q>=0:return 'same-sign',None
 P,Q=abs(p),abs(q)
 if P*Q>=1:return 'sum-too-large',None
 E=sc(1 if q>0 else -1,C(d,l,h));assert any(E)
 V=(P*P+Q*Q+2*P*P*Q*Q)/(P*Q*(1-P*Q))
 assert V>2
 return 'nonzero',(E,V)
def check(S):
 try:
  Z=[];R=[]
  for row in S:
   typ,r=data(*row)
   if typ=='zero':Z.append(r)
   elif typ=='nonzero':R.append(r)
   else:return typ,None
  if not R:
   a=Z[0];return ('ok-zero',None) if all(det(a,v)==0 or dot(a,v)==0 for v in Z) else ('zero-no-axes',None)
  E,V=R[0]
  if any(det(E,e)!=0 for e,v in R):return 'axis-rank',None
  if any(dot(E,e)<=0 for e,v in R):return 'axis-orientation',None
  if any(v!=V for e,v in R):return 'scale',None
  if any(dot(E,(x*x-y*y,2*x*y))!=0 for x,y in Z):return 'zero-wrong-axis',None
  return 'ok',V
 except ZeroDivisionError:raise AssertionError(S)
def row(t,r,k):
 c,s=xy(k)
 return tuple(rot(v,c,s) for v in ((F(1),t),(F(1),t/r),(F(1),r*t)))
T=list(map(F,['-100','-4','-2','-1','-1/3','0','1/8','1/2','1','2','5','100']))
K=list(map(F,['0','1/9','1/3','1/2','1','5/3','-1/7']))
R=list(map(F,['101/100','7/5','2','3','32404/10000','4','7']))
N=fail=0
for r,k in product(R,K):
 S=[row(t,r,k) for t in T]
 c,s=xy(k);v=rot((0,1),c,s);S.append((v,v,v))
 assert check(S)==('ok',r+1/r)
 # Every independent sign triple on each physical nonaxis direction.
 for d,l,h in S:
  typ,z=data(d,l,h)
  for sig in product((-1,1),repeat=3):
   ty,w=data(*[sc(a,v) for a,v in zip(sig,(d,l,h))]);assert ty==typ
   if typ=='nonzero':assert det(z[0],w[0])==0 and dot(z[0],w[0])>0 and z[1]==w[1]
   N+=1
 X=row(F(1),r+F(1,13),k)
 assert check(S+[X])[0]=='scale'
 X=row(F(1),r,k+F(1,101))
 assert check(S+[X])[0]=='axis-rank'
 d,l,h=row(F(1),r,k)
 assert check(S+[(d,h,l)])[0]=='axis-orientation'
 w=rot((1,F(1,7)),c,s)
 assert check(S+[(w,w,w)])[0]=='zero-wrong-axis';fail+=4
print('FULL METRIC exact sign-scaled actual directions',N,'common stocks',len(R)*len(K),'distinct physical failure controls',fail)
# Independent exact classification over arbitrary homogeneous direction triples.
V=[(a,b) for a,b in product(range(-3,4),repeat=2) if (a,b)!=(0,0)]
counts={}
for d,l,h in product(V,repeat=3):
 typ,z=data(d,l,h);counts[typ]=counts.get(typ,0)+1
 if typ=='nonzero':
  E,rplus=z
  a,b=abs(F(det(d,l),dot(d,l))),abs(F(det(d,h),dot(d,h)))
  # rplus strictly>2 also follows by positive exact factor.
  assert (rplus-2)*a*b*(1-a*b)==(a-b)**2+4*a*a*b*b
  # The swapped metrics have negative directed row and same scale.
  typ1,z1=data(d,h,l);assert typ1=='nonzero' and z1[1]==rplus and det(E,z1[0])==0 and dot(E,z1[0])<0
print('FULL METRIC arbitrary rational classifications',dict(sorted(counts.items())),'total',sum(counts.values()))
assert check([((1,0),(1,0),(1,0)),((0,1),(0,1),(0,1))])==('ok-zero',None)
assert check([((1,0),(1,0),(1,0)),((1,1),(1,1),(1,1))])[0]=='zero-no-axes'
