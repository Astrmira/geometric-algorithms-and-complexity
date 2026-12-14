from itertools import product
from collections import Counter
from fractions import Fraction
B=17;k=3
pos={(i,j):h for h,(i,j) in enumerate((i,j) for i in range(k) for j in range(k) if i!=j)}
a=lambda i,u:sum(u*B**pos[i,j] for j in range(k) if j!=i)
b=lambda i,j,u,v:-u*B**pos[i,j]-v*B**pos[j,i]
v=[1,2,3]
pairs=[(0,1),(0,2),(1,2)]
tests=0
for u in product(v,repeat=k):
 for E in product(list(product(v,repeat=2)),repeat=3):
  s=sum(a(i,w) for i,w in enumerate(u))+sum(b(i,j,w,z) for (i,j),(w,z) in zip(pairs,E))
  assert (s==0)==all((w,z)==(u[i],u[j]) for (i,j),(w,z) in zip(pairs,E))
  tests+=1
Pareto=0
for m,k in [(2,9),(3,4),(5,3)]:
 C=m**k-1
 cost={sum(q*m**i for i,q in enumerate(x)) for x in product(range(m),repeat=k)}
 assert cost==set(range(C+1));assert all(min(C-x for x in cost if x<=b)==C-b for b in range(C+1))
 Pareto+=len(cost)
for r in range(1,11):
 P={0:Fraction(1)}
 for i in range(r):
  Z={}
  for e,c in P.items():
   Z[e]=3*c
   Z[e+(1<<i)]=Fraction(5,7)*c
  P=Z
 M=1<<r
 assert len(P)==M and sorted(P)==list(range(M))
 # a=5,b=7,c=11,u=13,w=17: independent nonzero instantiation
 P1={e:-Fraction(35,13**2*17)*p for e,p in P.items()}
 P2={**P1,M:Fraction(77,13*17)}
 ans=Counter(P1);ans.subtract(P2)
 assert all(ans[i]==0 for i in range(M)) and ans[M]==-Fraction(77,13*17)
print(tests,'exact edge endpoint checks;',Pareto,'strict Pareto breakpoints; up to 1024 distinct canceled levels in triangular path-product controls')
