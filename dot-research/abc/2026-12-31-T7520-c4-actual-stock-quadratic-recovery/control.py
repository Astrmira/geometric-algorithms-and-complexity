from fractions import Fraction as F
from itertools import combinations
import random,collections
rng=random.Random(806211)
def edge(i,j):return (min(i,j),max(i,j))
def slopes(P):
 a,b=P[0],P[1];assert a==(0,0) and b==(0,1)
 X={}
 for j,l in combinations(range(len(P)),2):
  if (j,l)==(0,1):continue
  r,s=P[j];u,v=P[l];assert r!=u;X[j,l]=F(s-v,u-r)
 return X
def recover(X,n):
 a={j:X[0,j] for j in range(2,n)};d={j:X[1,j]-a[j] for j in a}
 P=[(F(0),F(0)),(F(0),F(1))]+[(1/d[j],-a[j]/d[j]) for j in a]
 C={(j,l):d[j]*(X[j,l]-a[l])-d[l]*(X[j,l]-a[j]) for j,l in combinations(a,2)}
 return P,C,a,d
def transform(P,b,c):return [(x,b*x+c*y) for x,y in P]
def normalize(P):return [(x/P[1][1],y/P[1][1]) for x,y in P]
def sgn(z):return int(z>0)-int(z<0)
def orient(P,j,l,h):
 a,b=P[j];x,y=P[l];u,v=P[h];return sgn((x-a)*(v-b)-(y-b)*(u-a))
banks=isolated=repairs=orientations=metricchecks=0
for n in range(4,13):
 for it in range(8):
  while True:
   xx=rng.sample(list(range(-4*n,0))+list(range(1,4*n)),n-2)
   P=[(F(0),F(0)),(F(0),F(1))]+[(F(x),F(rng.randint(-41,41),rng.randint(1,11))) for x in xx]
   X=slopes(P)
   if len(set(X.values()))==len(X):break
  pp,C,la,ld=recover(X,n);assert pp==P and not any(C.values())
  for chord in C:
   Z=X.copy();Z[chord]+=F(1,11**10);p1,C1,la1,ld1=recover(Z,n)
   assert p1==P and set(k for k,c in C1.items() if c)=={chord};isolated+=1
  for r in (F(1),F(5,4),F(3)):
   q=(r+1/r)/2;k=(r-1/r)/2
   for h,v in [(F(1),F(0)),(F(3,5),F(4,5)),(F(-5,13),F(12,13))]:
    c=q+k*h;b=k*v;a=2*q-c;assert a*c-b*b==1
    for sign,g,sh in [(1,c,b),(-1,a,-b)]:
     U=normalize(transform(P,sh,g));Y=slopes(U)
     assert all(Y[e]==g*x-sh for e,x in X.items())
     U0,C0,_,_=recover(Y,n);assert U0==U and not any(C0.values());metricchecks+=len(Y)
     for tri in combinations(range(n),3):assert orient(P,*tri)==orient(U,*tri);orientations+=1
  Z=X.copy();s=min([abs(j) for j in ld.values()]+[abs(la[j]-la[l]) for j,l in C]);
  for j,l in C:Z[j,l]+=F(rng.randint(-8,8),10**12)*s*s/(1+abs(ld[j]-ld[l]))
  pz,cz,_,_=recover(Z,n);eta=max(map(abs,cz.values()));M=max(map(abs,Z.values()))
  assert eta<s*s and pz==P
  for j,l in C:
   assert abs(ld[j]-ld[l])>=(s*s-eta)/(2*M)
   assert abs(Z[j,l]-X[j,l])<=2*M*eta/(s*s-eta);repairs+=1
  banks+=1
print('actual generic point stocks',banks,'one-equation independent perturbations',isolated,'rational three-frame physical chord matches',metricchecks,'orientation determinant controls',orientations,'explicit repair bounds',repairs)
