#!/usr/bin/env python3
"""Independent finite nonbipartite zero graph monotone allowed-set exact rank1 capture."""
from collections import Counter
N=9 # z0..z3,A1..A5
F=[(0,1,4),(0,2,5),(0,3,6),(1,2,7),(1,3,7),(2,3,8),(4,5,7),(5,6,8),(6,4,8)]
assert len(set(F))==9 and set(Counter(v for r in F for v in r).values())=={3}
y=sum(1<<v for v in range(4,9));Z=(1<<4)-1
K=[h for h in range(1<<9) if all(sum(h>>v&1 for v in r)%2==0 for r in F)];assert len(K)==4
assert all(h&Z for h in K if h)
assert all(sum(y>>v&1 for v in r)%2 for r in F)
# K4 actual zero graph: independent sets are singletons (or empty).
C=[]
for v in range(4):
 sl=[h for h in K if h>>v&1]
 if not sl:continue
 S=Z
 for h in sl:S&=h
 if S.bit_count()>1:continue
 KS=[h for h in K if h&Z&~S==0];assert len(KS)==2
 for h in KS:
  x=y^h;assert all(sum(x>>v&1 for v in r)==1 for r in F[:6])
  if all(sum(x>>v&1 for v in r)==1 for r in F):C.append((v,x))
assert any(v==0 for v,x in C)
print('N',N,'initial W',y.bit_count(),'homogeneous K',len(K),'nonzero support-only',0,'exact singleton anchor solutions',[(v,x.bit_count()) for v,x in C])
