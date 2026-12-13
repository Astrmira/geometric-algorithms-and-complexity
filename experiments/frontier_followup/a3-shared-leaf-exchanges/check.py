from fractions import Fraction as F
from itertools import combinations
from functools import lru_cache
P=[(0,0),(93,0),(30,1001),(33,1001),(-860,507),(-855,507),(-857,-505),(-857,-512),(26,-992),(40,-998),(-1863,-525),(-1858,-618),(-857,-508),(-1397,363),(-1397,358),(-2412,309),(-2419,309),(-2856,-601),(-2861,-615)]
n=len(P);E=list(combinations(range(n),2))
D=[[sum((a-b)**2 for a,b in zip(x,y)) for y in P] for x in P]
md=[min(D[i][j] for j in range(n) if j!=i) for i in range(n)]
M={(i,j) for i,j in E if D[i][j] in (md[i],md[j])}
C=[[sum(1<<t for t in range(n) if D[j][t]<D[i][t]) for j in range(n)] for i in range(n)]
U=[((1<<n)-1)^(1<<i) for i in range(n)]
for i,j in M:U[i]&=~C[i][j];U[j]&=~C[j][i]
@lru_cache(None)
def feasible(i,force,k):
 if len(force)>k:return False
 u=U[i]
 for j in force:u&=~C[i][j]
 def union(vals):
  r=0
  for a in vals:r|=a
  return r
 return any(u&~union(C[i][j] for j in J)==0 for J in combinations(range(n),k-len(force)))
r=[next(k for k in range(5) if feasible(i,(),k)) for i in range(n)]
assert r==[4,0,1,1,1,1,1,2,2,0,4,1,0,1,2,1,1,1,0]
A={}
for i in (0,10):
 V=[j for j in range(n) if j not in (0,10) and tuple(sorted((i,j))) not in M and feasible(j,(i,),r[j])]
 A[i]=[S for S in combinations(V,5) if feasible(i,S,5)]
assert [len(A[i]) for i in (0,10)]==[8,3]
assert not any(set(S).isdisjoint(T) for S in A[0] for T in A[10])
S,T=(2,3,5,7,8),(7,8,14,15,17)
assert S in A[0] and T in A[10] and set(S)&set(T)=={7,8}
assert all(feasible(j,tuple(i for i,A in ((0,S),(10,T)) if j in A),r[j]) for j in set(S+T))
print('M',len(M),'legal star candidates',len(A[0]),len(A[10]),'forced shared leaves',sorted(set(S)&set(T)))
def rat(a,H):
 z=(H+1)/(5*H+a);return 6*(2-z)/(7-z)
assert rat(F(17,4),F(25,8))==F(19,12)
assert rat(F(17,4),F(577,192))==F(19899,12569)
assert rat(F(4),F(577,192))==F(19611,12401)
assert rat(F(4),F(3))==F(68,43)
for t in range(3,64):
 j=(t-3)//2;q=12+F(1,2*(j+1));l=F(23)/(2*q-1)
 assert 0<l<=1
 assert F(25,2)-l/2==F(26,3)+(q-2)*l/3==12+F(1,2*(23*(j+1)+1))
print('exact finite and limiting ratios verified')
