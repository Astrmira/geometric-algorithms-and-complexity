from itertools import combinations,product
from collections import Counter
def adj(n,E):
 A=[0]*n
 for a,b in E:A[a]|=1<<b;A[b]|=1<<a
 return A
def subsets(n):
 return [(sum(1<<i for i in S),S) for S in combinations(range(n),5)]
def valid_sets(A,Q):
 return [(m,S) for m,S in Q if all((A[i]&m).bit_count()<=1 for i in S)]
B=list(product(range(4),range(4,8)))
Q=subsets(8)
def bit(E):return sum(1<<j for j in E)
bases=[]
F=[]
for j in (8,9,10):
 R=[]
 for A0 in combinations(range(16),j):
  E=[B[i] for i in A0]
  A=adj(8,E)
  if min(a.bit_count() for a in A)<2 or valid_sets(A,Q):continue
  R.append(bit(A0))
 if j==8:
  for a in R:
   X=[(a>>(4*i))&15 for i in range(4)]
   assert X.count(X[0])==2 and X.count(X[0]^15)==2 and X[0].bit_count()==2
  bases=R
 for a in R:assert any(a&b==b for b in bases)
 F.append(len(R))
assert F==[18,144,504]
print('Admissible 4x4 bicolor masks at 8, 9, 10 edges:',F)
classes=[(1,1),(1,2)]
slots=list(combinations(range(3),2))
Q=subsets(12);checks=0;bad=0;min_initial=999
for forms in product(classes,repeat=3):
 for parity in range(8):
  aligned=all(x==(1,1) for x in forms) and parity.bit_count()%2==0
  if aligned:continue
  bad+=1; E=[]; X=[]
  for p,(i,j) in enumerate(slots):
   for x,y in product(range(4),repeat=2):
    z=((x&forms[i][j-1]).bit_count()+(y&forms[j][i]).bit_count()+((parity>>p)&1))%2
    (X if z else E).append((4*i+x,4*j+y))
  A=adj(12,E); assert len(X)==24
  S=valid_sets(A,Q)
  min_initial=min(min_initial,len(S))
  # A previous dissociation set can only disappear when edges are added.
  # For each candidate precompute masks of the extra-edge slots it sees, per site.
  M=[]
  for _,F0 in S:
   R=[(A[i]&sum(1<<j for j in F0)).bit_count() for i in F0]
   parts=[]
   for i,r in zip(F0,R):
    m=sum(1<<k for k,(a,b) in enumerate(X) if a in F0 and b in F0 and i in (a,b))
    if m:parts.append((m,1-r))
   M.append(parts)
  for I in combinations(range(24),3):
   m=bit(I)
   assert any(all((m&x).bit_count()<=b for x,b in h) for h in M)
   checks+=1
assert (bad,checks)==(60,121440)
print('Bad split-triangle charts rejected after every triple of added edges:',bad,checks,'minimum original witness count',min_initial)
