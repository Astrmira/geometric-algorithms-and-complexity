from fractions import Fraction as F
from itertools import product,combinations
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def det(x,y):return x[0]*y[1]-x[1]*y[0]
def C(d,l,h):
 x,y=d;a,b=l;c,f=h
 return 2*(x*x*b*f-y*y*a*c),2*x*y*(a*c+b*f)-(x*x+y*y)*(a*f+b*c)
def rot(v,k,s):return (k*v[0]-s*v[1],s*v[0]+k*v[1])
def xy(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
T=list(map(F,['-100','-4','-2','-1','-1/3','0','1/8','1/2','1','2','5','100']))
K=list(map(F,['0','1/9','1/3','1/2','1','5/3','-1/7']))
R=list(map(F,['101/100','7/5','2','3','32404/10000','4','7']))
n=p=0
for r,k in product(R,K):
 c,s=xy(k);D=(c*c-s*s,2*c*s)
 stock=[]
 for t in T:
  a=(F(1),t);b=(F(1),t/r);h=(F(1),r*t)
  d,l,z=(rot(v,c,s) for v in (a,b,h))
  v=C(d,l,z);assert dot(v,D)==0
  assert (v==(0,0))==(t==0)
  stock.append(v);n+=1
 assert all(det(a,b)==0 for a,b in combinations(stock,2))
 # perturb high direction of one known nonaxis chord, keeping d,l fixed.
 t=F(1);V=C(rot((1,t),c,s),rot((1,t/r),c,s),rot((1,r*t+F(1,17)),c,s))
 assert dot(V,D)!=0 and any(det(V,v)!=0 for v in stock);p+=1
print('COMMON_AXIS rational physical directions',n,'rank1 stocks',p,'rank2 perturbations',p)
V=list(product(range(-2,3),repeat=2));V.remove((0,0));n=z=0
for d,l,h in product(V,repeat=3):
 q=C(d,l,h)
 assert (q==(0,0))==(det(d,l)==det(d,h)==0)
 U,V0,W,Z=dot(d,l),det(d,l),dot(d,h),det(d,h)
 A=V0*W+U*Z;B=2*V0*Z;x,y=d;dd=dot(d,d)
 assert (dd*q[0],dd*q[1])==(2*x*y*A+(x*x-y*y)*B,-(x*x-y*y)*A+2*x*y*B)
 for k in K[:3]:
  c,s=xy(k);q1=C(*(rot(v,c,-s) for v in (d,l,h)))[0]
  assert q1==dot(q,(c*c-s*s,2*c*s));n+=1
 z+=q==(0,0)
print('COMMON_AXIS arbitrary exact directional rotation identities',n,'zero rows',z,'triples',24**3)
