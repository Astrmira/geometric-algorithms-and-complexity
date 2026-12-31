from fractions import Fraction as F
from itertools import combinations
import random
rng=random.Random(775123)
def slopes(points):
 X={}
 for i,j in combinations(range(len(points)),2):
  if i==0 and j==1:continue
  u,v=points[i];w,z=points[j];assert u!=w;X[i,j]=(v-z)/(w-u)
 return X
def chart(X,n):
 a={i:X[0,i] for i in range(2,n)};d={i:X[1,i]-a[i] for i in a}
 P=[(F(0),F(0)),(F(0),F(1))]+[(1/d[i],-a[i]/d[i]) for i in a]
 C={(j,l):d[j]*(X[j,l]-a[l])-d[l]*(X[j,l]-a[j]) for j,l in combinations(a,2)}
 return P,C
def verify(X,Y,Z,n):
 p,t=chart(X,n);h,u=(0,2),(1,2);c=(Y[u]-Y[h])/(X[u]-X[h]);b=c*X[h]-Y[h];assert c>0;a=(1+b*b)/c
 r={('X',e):t[e] for e in t}
 r.update({('Y',e):Y[e]-(c*X[e]-b) for e in Y if e not in (h,u)})
 r.update({('Z',e):Z[e]-(a*X[e]+b) for e in Z})
 return (a,b,c),r
banks=quad=single=traces=0
for n in range(4,11):
 for _ in range(4):
  while True:
   U=[(F(0),F(0)),(F(0),F(1))]+[(F(x),F(rng.randint(-25,25),rng.randint(1,11))) for x in rng.sample([j for j in range(-5*n,5*n) if j],n-2)]
   X=slopes(U)
   if len(set(X.values()))==len(X):break
  matrices=[(F(1),F(0)),(F(3,7),F(-4,3)),(F(7,3),F(5,8)),(F(1201,1200),F(1,3001))]
  for c,b in matrices:
   a=(1+b*b)/c;Y=slopes([(x,b*x+c*y) for x,y in U]);Z=slopes([(x,-b*x+a*y) for x,y in U])
   K,res=verify(X,Y,Z,n);assert K==(a,b,c) and not any(res.values())
   assert len(res)==3*len(X)-2*n+2 and (a+c==2)==(c==1 and b==0)
   for (axis,e) in res:
    D=F(1,10**12);xx=X.copy();yy=Y.copy();zz=Z.copy()
    if axis=='X':xx[e]+=D;yy[e]+=c*D;zz[e]+=a*D
    elif axis=='Y':yy[e]+=D
    else:zz[e]+=D
    W,v=verify(xx,yy,zz,n);assert W==K and {s for s,u in v.items() if u}=={(axis,e)}
    single+=1
   banks+=1;quad+=len(X);traces+=1
print('actual physical three-frame banks',banks,'base chord observations',quad,'exact individual independent residual controls',single,'traces recovered from one plus triangle alone',traces)
