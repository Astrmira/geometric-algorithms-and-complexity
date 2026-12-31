
from itertools import combinations as C
from collections import Counter
U=range(7);pairs=[frozenset((i,(i+3)%7))for i in U]
M={}
for r in range(4):
 for P in C(pairs,r):
  if len(set().union(*P)if P else set())!=2*r:continue
  # P pair i,j has unique shared nontight endpoint u with indices {u,u−3}.
  D={i for i in U if frozenset((i,(i-3)%7))in P};assert len(D)==r
  W={i:next((min(p)for p in P if i in p),i)for i in U};reuse={min(p)for p in P}
  for a in range(r+1):
   for A in C(sorted(D),a):
    miss=[frozenset((W[(u-1)%7],W[(u-2)%7]))for u in A]
    assert all(len(e)==2 for e in miss) and len(set(miss))==a
    md=Counter(x for p in miss for x in p)
    ok=all(md[w]<=1 for w in reuse)
    M[r,a,ok]=M.get((r,a,ok),0)+1
    if a==3:print("MAX",P,A,miss,md,ok)
print(M)

assert M=={(0,0,True):1,(1,0,True):7,(1,1,True):7,(2,0,True):14,(2,1,True):28,(2,2,True):14,(3,0,True):7,(3,1,True):21,(3,2,False):21,(3,3,False):7}
