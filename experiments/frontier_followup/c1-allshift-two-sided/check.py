from random import Random
from itertools import product
from collections import defaultdict
from math import log2
rng=Random(46)
counts=[0]*6
for d in range(1,11):
 D=d+1
 for mask in range(1,1<<D):
  T=[i for i in range(D) if (mask>>i)&1]
  for H in range(1,D):
   G=max(1,H//2)
   fail=[a for a in T if not any(G<=a-c<=H for c in T)]
   assert len(fail)<=G*((D+H-1)//H)
   counts[0]+=1
 for mask in range(1,1<<D):
  loc=[i for i in range(D) if mask>>i&1]
  J=int(log2(D)/2)
  costs=0
  for h in range(1,J+1):
   b=D>>h
   costs+=b*(1+sum(k-j>b for j,k in zip(loc,loc[1:])))
  assert costs<=3*D
  counts[1]+=1
for M in range(8,64):
 for start in range(3*M):
  G=M//4
  for a in range(start,start+M):
   if a-start>=G:assert a-G>=start
   else:assert (1+a//(M//2))*(M//2)<=start+M
   counts[2]+=1
for d in range(5,11):
 for trial in range(100):
  H=rng.randint(1,3);G=rng.randint(1,H)
  a=rng.randint(H,d);c=rng.randint(a-H,a-G)
  full=lambda:format(rng.randrange(1<<d),'0%db'%d)
  f=rng.randint(0,d-H);e=rng.randint(f+H,d)
  l=lambda i,a:max(0,d-i-a)
  base=full()
  S={base[:l(e,a)]+full()[l(e,a):l(f,a)] for _ in range(10)}
  cells={}
  flat={}
  for i in range(f,e+1):
   words={u+full()[l(f,a):d-i] for u in S if '1' not in u[d-i:]}
   if not words:continue
   for w in words:
    seen=set()
    for b in range(G,d+1):
     cell=frozenset(x for x in words if x[:l(i,b)]==w[:l(i,b)])
     if len({x[:l(i,b-G)] for x in cell})==1:seen.add(cell)
    assert len(seen)*(G+1)<=d+1
    counts[3]+=1
   if l(f,a)<=d-i:
    cells[i]=words
  # Complete common support on nodes that can hold every S.
  for j in cells:
   for i in cells:
    if i<j+H:continue
    assert l(i,c)<=l(j,a)
    for u in S:
     x=u[:l(i,a)]
     extra=u[l(i,a):l(i,c)]
     reps=[v for v in cells[i] if v[:l(i,c)]==x+extra]
     assert reps
     counts[4]+=1
     choices=[v for v in cells[i] if v[:l(i,a)]==x]
     if len({v[:l(i,a-G)] for v in choices})>=2:
      assert any(v[:l(i,c)]!=x+extra for v in choices)
      counts[5]+=1
assert all(counts)
print("PASS predecessor menus, gap paths, availability windows, flat labels, endpoint extensions, marker alternatives:",*counts)
