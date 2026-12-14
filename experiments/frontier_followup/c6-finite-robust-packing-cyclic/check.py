from itertools import combinations,product
from collections import Counter,defaultdict
from fractions import Fraction as F
facets=faces=0
for n in range(6,12):
 V=set(range(n))
 for d in range(2,min(7,n-1)+1):
  for A in combinations(range(n),d):
   C=V-set(A)
   if any(sum(i<x<j for x in A)%2 for i,j in combinations(sorted(C),2)):continue
   facets+=1
   for q in range(d//2+1,d+1):
    for S in combinations(A,q):
     assert 0 in S or n-1 in S or any(b-a==1 for a,b in zip(S,S[1:]));faces+=1
curves=vertices=pairs=0
for s,R in [(1,5),(2,4),(3,3)]:
 X=range(1,2*s+2);PA=list(product(range(-R,R+1),repeat=s+1));curves+=len(PA)
 row=Counter();pc=Counter()
 for p in PA:
  Y=tuple((x,sum(a*x**i for i,a in enumerate(p)))for x in X)
  row.update(Y);pc.update(combinations(Y,2))
 vertices+=len(row);pairs+=len(pc)
 assert max(row.values())<=(2*R+1)**s
 assert max(pc.values())<=(2*R+1)**(s-1)
proj=0
for D in (2,3,4):
 V=list(product((-2,0,1),repeat=D))
 # Deterministic non-box-like strict convex hull subset.
 V=[x for x in V if sum((1+j)*p*p+(j+1)*p for j,p in enumerate(x))<=D*3]
 groups=defaultdict(list)
 for n in product((-2,-1,0,1,2),repeat=D):
  if not any(n):continue
  i=max(range(D),key=lambda j:abs(n[j]));sign=1 if n[i]>0 else -1
  q=max(V,key=lambda v:sum(x*y for x,y in zip(v,n)));groups[i,sign].append(q)
 for (i,sign),points in groups.items():
  for x,y in combinations(points,2):
   z=[(a-b)**2 for a,b in zip(x,y)]
   assert D*(sum(z)-z[i])>=sum(z);proj+=1
print("exact Gale facet / endpoint-or-adjacent face controls:",facets,faces)
print("exact finite curve/site/pair incidence controls:",curves,vertices,pairs)
print("exact dominant-normal projection controls:",proj)
