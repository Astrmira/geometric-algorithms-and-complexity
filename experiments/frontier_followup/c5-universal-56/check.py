from itertools import product,combinations
from math import comb
def add(A,x,y):A[x]|=1<<y;A[y]|=1<<x
P=list(combinations(range(4),2))
types=((1,2,3,4),(2,3,4,5)) # C4 and paw
pair=[sum(1<<j for j in z) for z in P]
joins=[sum(z<<(4*i) for i,z in enumerate(row)) for row in product(pair,repeat=4) if all(sum(z>>j&1 for z in row)==2 for j in range(4))]
counts=[]
for i,j in ((0,0),(0,1),(1,1)):
 B=[0]*8
 for p in types[i]:add(B,*P[p])
 for p in types[j]:add(B,*(q+4 for q in P[p]))
 masks=[]
 for M in joins:
  A=B.copy()
  for x,y in product(range(4),repeat=2):
   if M>>(4*x+y)&1:add(A,x,4+y)
  if any((A[x]>>y&1) and (A[x]&A[y]).bit_count()>1 for x,y in combinations(range(8),2)):continue
  masks.append(M)
  S=A[0];T=255^S
  assert S.bit_count()==T.bit_count()==4 and all(A[x]==(T if S>>x&1 else S) for x in range(8))
  for k in (0,4):
   for x,y in [(k,k+1),(k+2,k+3)]:
    assert (A[x]&A[y]& (15 if k==4 else 240)).bit_count()==2
 counts.append(sorted(masks))
assert counts==[[13260,52275],[],[]],counts
assert min(sum(comb(r,2) for r in R) for R in product(range(5),repeat=8) if sum(R)==16)==8>comb(4,2)
F=[max(i*j+(i==2)+(j==2) for i,j in product(range(4),repeat=2) if i+j==g) for g in range(7)]
assert F==[0,0,1,3,6,7,9]
gmax=[max(sum(F[g] for g in sizes) for sizes in product(range(7),repeat=3) if sum(sizes)==G) for G in range(12,7,-1)]
assert gmax==[18,16,15,13,12]
assert {tuple(sorted(s)) for s in product(range(7),repeat=3) if sum(s)==8 and sum(F[h] for h in s)>=11}=={(0,4,4)}
assert [6+24-u+gmax[u]+(u*(12-u) if u<=1 else u*(17-u)//2)+comb(u,2) for u in range(4)]==[48,56,59,64]
u4=[]
for e,lower in enumerate([0,0,0,2,4,8,12]):
 for D in product(range(4),repeat=4):
  if sum(D)==2*e:assert sum(comb(d,2) for d in D)>=lower
 ds=[sum(q*r for r,q in enumerate(p)) for p in product(range(9),repeat=5) if sum(p)==8 and sum(q*comb(r,2) for r,q in enumerate(p))<=30-lower]
 u4.append(max(ds));assert ds and max(ds)+e<=28
assert u4==[26,26,26,25,24,23,21]
print('Exact 56-edge floor checks: full-join masks [2,0,0], complete bipartite overlap, good-category maxima, mixed-degree cap')
