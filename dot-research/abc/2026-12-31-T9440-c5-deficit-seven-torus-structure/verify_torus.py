
from itertools import combinations as C
from collections import Counter
R=range(7)
F={frozenset((i+j)%7 for j in range(4))for i in R}
S={frozenset(t) for f in F for t in C(f,3)}
T={frozenset((i,(i+3)%7)) for i in R}
E={frozenset(t) for f in F for t in C(f,2)}
assert len(F)==7 and len(S)==21 and len(E)==21
for s in C(R,3):
 s=frozenset(s)
 if s in S:continue
 assert any(t<=s for t in T),s
 for t in T:
  if t<=s:
   i=next(i for i in R if t==frozenset((i,(i+3)%7)))
   assert s-t not in ({(i+1)%7},{(i+2)%7})
for f in C(R,4):
 f=frozenset(f)
 if f not in F:assert any(frozenset(s)not in S for s in C(f,3)),f
r=Counter(frozenset(s)for f in F for s in C(f,3));bd=[s for s,x in r.items()if x==1]
assert len(bd)==14 and all(x in (1,2)for x in r.values())
bdE=Counter(frozenset(e)for s in bd for e in C(s,2))
assert len(bdE)==21 and set(bdE.values())=={2}
# boundary vertex links simple connected 6-cycle; orientation check
for v in R:
 links=Counter(x for s in bd if v in s for x in s-{v})
 assert len(links)==6 and set(links.values())=={2}
 S0={min(links)}
 while True:
  W=S0|{x for s in bd if v in s and (s-{v})&S0 for x in s-{v}}
  if W==S0:break
  S0=W
 assert S0==set(links)
 # Link in solid: four triangles with two-manifold disk; Euler=1; edge degrees<=2
 lv=[f-{v}for f in F if v in f];ee=Counter(frozenset(e)for t in lv for e in C(t,2))
 assert len(lv)==4 and len(set().union(*lv))==6 and len(ee)==9 and max(ee.values())==2
 assert len(set().union(*lv))-len(ee)+len(lv)==1
# global orientation consistency for tetra facets and boundary induced
fs=[tuple(sorted(f))for f in sorted(F,key=lambda x:tuple(sorted(x)))];con=[]
for i,j in C(range(7),2):
 q=set(fs[i])&set(fs[j])
 if len(q)==3:
  vi=next(x for x in fs[i]if x not in q);vj=next(x for x in fs[j]if x not in q)
  con.append((i,j,1^(fs[i].index(vi)&1)^(fs[j].index(vj)&1)))
good=[]
for w in range(128):
 if all(((w>>i)^(w>>j))&1==v for i,j,v in con):good.append(w)
assert len(good)==2
print("VERIFIED torus VEF",7,21,14,"solid",7,21,21,7,"orientation",good)
