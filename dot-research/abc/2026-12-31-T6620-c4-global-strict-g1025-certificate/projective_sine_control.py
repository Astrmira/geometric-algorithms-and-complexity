
from fractions import Fraction as F
from itertools import combinations as C, permutations
import random
rng=random.Random(6732)
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def dot(u,v):return u[0]*v[0]+u[1]*v[1]
def norm(u):return dot(u,u)
def cmp(a,b):return (a>b)-(a<b)
def cosine_compare(a,b):
 # compare cosines of oriented projective angle gaps on [0,pi]
 x,y=a;u,v=b;X=dot(x,y);Y=dot(u,v)
 s,t=cmp(X,0),cmp(Y,0)
 if s!=t:return cmp(s,t)
 if not s:return 0
 return s*cmp(F(X*X,norm(x)*norm(y)),F(Y*Y,norm(u)*norm(v)))
def sine2(a):
 u,v=a
 return F(det(u,v)**2,norm(u)*norm(v))
def aa_beta_complement(a,b):
 u,v=b;return (u,(-v[0],-v[1]))
# Independent actual stocks with noncollinear and parallel lines.
banks=[
 [(0,0),(1,2),(2,-1),(4,5),(7,-3),(9,8),(12,2),(20,1)],
 [(0,0),(1,0),(2,1),(3,1),(4,3),(5,3),(6,-1),(7,-1)],
 [(i,i*i) for i in range(8)],
]
assert all(len(set(p[0] for p in P))==8 for P in banks)
frames=[(1,1),(2,7),(15,3)]
eq=branch=weak=0
for P in banks:
 V=[(P[j][0]-P[i][0],P[j][1]-P[i][1]) for i,j in C(range(8),2)]
 VV=[[(a*x,b*y) for x,y in V] for a,b in frames]
 for Q in C(range(len(V)),4):
  a,b,c,d=Q;part=[((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]
  for p,q in C(range(3),2):
   def pair(A,i,j):
    u,v=VV[A][i],VV[A][j]
    if det(u,v)<0:u,v=v,u
    return u,v
   for A,B in C(range(3),2):
    z=part[p]+part[q]
    v=[pair(A,*ij) for ij in z];w=[pair(B,*ij) for ij in z]
    L=v[:2]+w[2:];R=v[2:]+w[:2]
    u=sine2(L[0])*sine2(L[1])*sine2(L[2])*sine2(L[3])
    t=sine2(R[0])*sine2(R[1])*sine2(R[2])*sine2(R[3])
    assert u==t
    eq+=1
    if u==0:weak+=1
    if (eq%619)==0:
      for perm in permutations(range(4)):
       S=[rng.randrange(2) for _ in range(4)]
       assert any(
         cosine_compare(a,aa_beta_complement(a,R[perm[i]]) if S[i] else R[perm[i]])>=0
         or cosine_compare(a,R[perm[i]] if S[i] else aa_beta_complement(a,R[perm[i]]))<=0
         for i,a in enumerate(L))
       branch+=1
print("exact literal projective sine squared identities",eq,"zero product",weak,"permutation/reflection branch controls",branch)
