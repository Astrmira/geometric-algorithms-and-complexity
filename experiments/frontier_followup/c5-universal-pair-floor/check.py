from itertools import combinations,product
from math import comb
def add(A,i,j): A[i]|=1<<j; A[j]|=1<<i
def good(A,codegree=True,no4=False):
 n=len(A)
 for i,j in combinations(range(n),2):
  W=A[i]&A[j]
  if codegree and W.bit_count()>5:return False
  for x in range(n):
   if (W>>x)&1:
    z=(W&A[x]).bit_count()
    if z>1 or (no4 and A[i]>>j&1 and z):return False
 return True
def put_block(A,i,minus=False):
 for x,y in combinations(range(4),2):
  if not (minus and (x,y)==(0,1)):add(A,4*i+x,4*i+y)
def put_cross(A,i,j,mask):
 for x,y in product(range(4),repeat=2):
  if mask>>(4*x+y)&1:add(A,4*i+x,4*j+y)

# The greedy outside degree is at most two for a maximum-edge four-set.
C=list(combinations(range(5),2))
for m in range(1<<10):
 A=[0]*5; E=[e for j,e in enumerate(C)if m>>j&1]
 for i,j in E:add(A,i,j)
 if not good(A,codegree=False):continue
 size=[sum(s not in e for e in E)for s in range(5)]
 for s in range(5):
  if size[s]==max(size):assert A[s].bit_count()<=2
print('1024 exact five-vertex greedy four-block threshold controls.')

D={}
for minus,j in ((False,7),(False,8),(True,8)):
 T=[]
 for I in combinations(range(16),j):
  m=sum(1<<n for n in I)
  if any((m>>(4*i)&15).bit_count()>2 for i in range(4)):continue
  if any(sum((m>>(4*i+t))&1 for i in range(4))>2 for t in range(4)):continue
  A=[0]*8;put_block(A,0,minus);put_block(A,1,minus);put_cross(A,0,1,m)
  if good(A,no4=minus):T.append(m)
 D[minus,j]=T
assert [len(D[k]) for k in ((False,7),(False,8),(True,8))]==[144,18,1]
assert D[True,8]==[13260]
for i in D[False,8]:
 rows=[i>>(4*x)&15 for x in range(4)]
 assert len(set(rows))==2 and rows.count(rows[0])==2 and all(x in (rows[0],rows[0]^15)for x in rows)
for m in D[False,7]:assert any((m|i)==i for i in D[False,8])

pair=[sum(1<<i for i in I) for I in combinations(range(4),2)]
for (minus,j),T in D.items():
 for m in T:
  A=[0]*9;put_block(A,0,minus);put_block(A,1,minus);put_cross(A,0,1,m)
  X=set()
  for x,y in product(pair,repeat=2):
   B=A.copy()
   for k in range(4):
    if x>>k&1:add(B,k,8)
    if y>>k&1:add(B,k+4,8)
   if good(B,no4=minus):X.add(x)
  max_allowed=0
  for x in X:
   s,t=[i for i in range(4) if x>>i&1]
   max_allowed+=5-(A[s]&A[t]).bit_count()
  assert max_allowed <= (3 if j==7 else 2)
print('Cross blocks [K4/K4 7,K4/K4 8,diamond/diamond 8]=[144,18,1]; all 36 attachments per base verified.')

for x,y in product(D[False,7],repeat=2):
 A=[0]*12
 for i in range(3):put_block(A,i)
 put_cross(A,0,1,13260);put_cross(A,0,2,x);put_cross(A,1,2,y)
 assert not good(A)
print('All 20736 K4 triple charts with cross profile (8,7,7) rejected.')

# The omitted K4 may have more than two neighbors per vertex towards diamonds.
# Impose only the genuine one-sided 2-per-diamond-vertex condition.
one=[]
for R in product(pair,repeat=4):
 A=[0]*8;put_block(A,0);put_block(A,1,True)
 m=sum(1<<(4*i+j) for i in range(4) for j,r in enumerate(R)if r>>i&1)
 put_cross(A,0,1,m)
 if good(A):one.append(m)
assert len(one)==18
for x,y in product(one,repeat=2):
 A=[0]*12;put_block(A,0);put_block(A,1,True);put_block(A,2,True)
 put_cross(A,0,1,x);put_cross(A,0,2,y);put_cross(A,1,2,13260)
 assert not good(A)
print('K4 to diamond one-sided joins: 18; all 324 triples with the fixed diamond-pair join rejected.')

# Non-wheel graphs on at most six vertices; needed for good-category slots.
hi=[]
for n in range(7):
 P=list(combinations(range(n),2));best=0
 for m in range(1<<len(P)):
  if m.bit_count()<=best:continue
  A=[0]*n
  for k,(x,y) in enumerate(P):
   if m>>k&1:add(A,x,y)
  if good(A,codegree=False):best=m.bit_count()
 hi.append(best)
assert hi==[0,0,1,3,6,8,11]
slots=[]
for u in range(4):
 g=12-u
 I=max(sum(hi[z]for z in s)for s in product(range(7),repeat=3)if sum(s)==g)
 B=u*g if u<2 else min(u*g,u*(g+5)//2)
 slots.append(6+(24-u)+I+B+comb(u,2))
assert slots==[52,59,61,65]
print('Wheel-free small maxima',hi,'and final K4-containing upper table',slots)
