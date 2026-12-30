from angle_helper import *
from itertools import combinations
import random
rng=random.Random(795)
def double(v):x,y=v;return x*x-y*y,2*x*y
def cmul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def sd(u,v):return det(u,v)**2/(dot(u,u)*dot(v,v))
vecct=anglecr=matchct=zer=orth=0
for z in range(65):
 r=F(rng.randrange(100,650),100);q=(r+1/r)/2
 D=[(F(rng.randrange(-20,21)),F(rng.randrange(-20,21))) for _ in range(8)]
 D=[u if any(u) else (F(1),F(0)) for u in D]+[(F(1),F(1)),(F(-1),F(1))]
 Y=[]
 for v in D:
    B=cmul(scale(v,r),scale(v,1/r));assert B==scale(double(v),q);Y.append(B);vecct+=1
 for i,j in combinations(range(len(D)),2):
    u,v=D[i],projective(D[i],D[j]);A,P,Q=triplet(u,v,r)
    # For original forward arc >=1/2, doubled folded order wraps once.
    k=1 if dot(u,v)<0 else 0
    if dot(u,v)==0:
       # original orthogonality: doubled vectors opposite, folded angle zero,
       # exact endpoint angle sum one from the complex product identity.
       assert det(double(u),double(v))==0 and dot(double(u),double(v))<0;k=1;orth+=1
    U=scale(double(u),q);V=projective(U,scale(double(v),q));L,H=gap(U,V)
    p,q0=add(P,Q)
    assert max(p,L+k)<=min(q0,H+k), (u,v,r,k,p,q0,L,H)
    anglecr+=1
 # Literal matching products of squared sines in doubled source/image directions.
 X=[double(v) for v in D]
 for I in combinations(range(len(D)),4):
    a,b,c,d=I
    M=[((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]
    for m,n in combinations(M,2):
       A=math.prod(sd(X[i],X[j]) for i,j in m)*math.prod(sd(Y[i],Y[j]) for i,j in n)
       B=math.prod(sd(X[i],X[j]) for i,j in n)*math.prod(sd(Y[i],Y[j]) for i,j in m)
       assert A==B;matchct+=1;zer+=A==0
print('literal doubled vector products',vecct,'cut aligned angle sum intervals',anglecr,'orthogonal',orth,'exact matching products',matchct,'zero',zer)
# Independent nonreciprocal two actual linear maps: orthogonal source lines fold
# identically, but product mean directions do not.
u=(F(1),F(1));v=(F(1),F(-1));assert det(double(u),double(v))==0
A=cmul(scale(u,2),scale(u,3));B=cmul(scale(v,2),scale(v,3));assert det(A,B)!=0
print('nonreciprocal doubled-map failure',A,B,'det',det(A,B))
