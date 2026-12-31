from fractions import Fraction as F
from itertools import combinations
import random
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cot(a,b):
 d=det(a,b);assert d
 return dot(a,b)/d
def ray(t):return (F(1),-F(t))
V=(F(0),F(-1))
def pair(B,i,j,T):
 # B entries are true affine representatives of oriented projective rays.
 return cot(ray(B[i][1]),ray(B[j][1]))+cot(ray(B[i][2]),ray(B[j][2]))==T*cot(ray(B[i][0]),ray(B[j][0]))
def anchored(B,T):
 return all(cot(V,ray(y))+cot(V,ray(z))==T*cot(V,ray(x)) for x,y,z in B)
def line(B,i,j,T):
 x,y,z=B[i];u,v,w=B[j];assert x!=u
 c=(y-v)/(x-u);a=T-c;b=c*x-y
 assert a*x+b==z and c*u-b==v and a*u+b==w
 return a,b,c
def oncircle(a,b,c):return a*c-b*b==1
def common(B,T):
 a,b,c=line(B,0,1,T)
 return a>0 and c>0 and oncircle(a,b,c) and all(y==c*x-b and z==a*x+b for x,y,z in B)
def sparse(B,T):
 m=len(B);assert m>=4
 E=list(combinations(range(4),2))+[(i,j) for j in range(4,m) for i in range(3)]
 assert len(E)+m==4*(m+1)-10
 return anchored(B,T) and all(pair(B,*e,T) for e in E)
rng=random.Random(611073)
count=0;sparsecount=0;stocks=0;mapcount=0
for h in range(24):
 a=F(h+3,7);b=F((h%7)-3,5);c=(1+b*b)/a;T=a+c
 assert T>=2 and oncircle(a,b,c)
 for m in (4,7,27,39):
  X=sorted(rng.sample(range(-250,251),m))
  B=[(F(x,13),c*F(x,13)-b,a*F(x,13)+b) for x in X]
  assert anchored(B,T) and common(B,T) and sparse(B,T)
  for i,j in combinations(range(m),2):
   assert pair(B,i,j,T) and line(B,i,j,T)==(a,b,c);count+=1
  sparsecount+=4*(m+1)-10
  # Independent literal matrices after removing irrelevant positive scale.
  M=((F(1),F(0)),(b,c));N=((F(1),F(0)),(-b,a))
  gram=lambda M,k:tuple(tuple(sum(M[l][i]*M[l][j] for l in (0,1))/k for j in (0,1)) for i in (0,1))
  assert gram(M,c)==((a,b),(b,c)) and gram(N,a)==((c,-b),(-b,a))
  for x,y,z in B:
   assert (dot(M[0],ray(x)),dot(M[1],ray(x)))==ray(y)
   assert (dot(N[0],ray(x)),dot(N[1],ray(x)))==ray(z)
   mapcount+=1
  stocks+=1
# Sharp four-ray exception.
T=F(5,2);B=[(F(-1),F(-2),F(-1,2)),(F(0),F(0),F(0)),(F(1),F(1,2),F(2))]
assert anchored(B,T) and all(pair(B,i,j,T) for i,j in combinations(range(3),2))
assert not common(B,T)
assert all(oncircle(*line(B,i,j,T)) for i,j in combinations(range(3),2))
assert all(list(zip(*B))[i]==tuple(sorted(list(zip(*B))[i])) for i in range(3))
# The two-reference condition does not suffice, even with a whole K4 reference.
ref=[(F(x),2*F(x),F(x,2)) for x in (-1,0,5,6)]
W=ref+[(F(1),F(1,2),F(2))]
assert anchored(W,T) and all(pair(W,i,j,T) for i,j in combinations(range(4),2))
assert pair(W,0,4,T) and pair(W,1,4,T) and not pair(W,2,4,T) and not pair(W,3,4,T)
assert not common(W,T)
Wsort=sorted(W);assert all(list(zip(*Wsort))[i]==tuple(sorted(list(zip(*Wsort))[i])) for i in range(3))
# Generate a family of actual rational four-ray exceptions from three pencil
# parameters on the circle; no numerical search or missing orientation premise.
tri=0;pairtests=0
for r in map(F,['4/3','3/2','2','3','7/2','4']):
 T=r+1/r;q=T/2;k=(r-1/r)/2
 P=[]
 for t in map(F,['0','1/8','1/4','1/2','3/4','1']):
  c=q+k*(1-t*t)/(1+t*t);b=k*2*t/(1+t*t)
  assert oncircle(T-c,b,c);P.append((c,b))
 for L in combinations(P,3):
  A=[]
  for (c,b),(d,e) in combinations(L,2):
   assert c!=d
   x=(b-e)/(c-d);y=c*x-b;A.append((x,y,T*x-y))
  A.sort()
  assert len({x for x,y,z in A})==3 and anchored(A,T)
  assert all(pair(A,i,j,T) for i,j in combinations(range(3),2))
  assert all(list(zip(*A))[i]==tuple(sorted(list(zip(*A))[i])) for i in range(3))
  assert not common(A,T);tri+=1;pairtests+=3
# Arbitrary rational pair controls establish literal cot <-> parameter circle
# independently, including failures and varying signed relative ordering.
arbitrary=0;positive=0
for j in range(3000):
 T=F(rng.randrange(3,12),1);x,u=F(rng.randrange(-30,31),7),F(rng.randrange(-30,31),7);y,v=F(rng.randrange(-30,31),11),F(rng.randrange(-30,31),11)
 if x==u or y==v or T*x-y==T*u-v:continue
 A=[(x,y,T*x-y),(u,v,T*u-v)];L=line(A,0,1,T)
 ok=pair(A,0,1,T)
 assert ok==oncircle(*L);arbitrary+=1;positive+=ok
print('actual reciprocal rational stocks',stocks,'literal full pair cot checks',count,'sparse sufficient checks incl anchors',sparsecount,'real determinant-one transformed rays',mapcount,'PASS')
print('sharp four-ray counter, two-reference counter, actual triangle family',tri,'triangle pair checks',pairtests,'arbitrary rational equivalences',arbitrary,'arbitrary hits',positive,'PASS')
