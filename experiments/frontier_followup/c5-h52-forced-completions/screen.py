import sys
from itertools import combinations
sys.path.insert(0, sys.argv[1])
import join as j

def run(H,T,C):
 G={e for i,k,e in j.pairs(j.ALL) if not H[i]>>k&1}
 assert len(G)==68
 T=T|{t for t in j.triples if sum((H[i]&t)==t for i in j.V)>=2}
 assert j.init(T,G) is not None
 cells={m for m in C if j.facets(m,G)!=None}
 orig=len(T)
 sat=[]
 for i,k,e in j.pairs(j.ALL):
  if e in G:continue
  S=[t^e for t in T if t&e==e]
  for x,y in combinations(S,2):
   T.update({(1<<i)|x|y,(1<<k)|x|y})
  if len(S)==3:sat.append((i,k,sum(S)))
 def yes(t):return all(e in G for a,b,e in j.pairs(t))
 faces={t for t in T if yes(t)}
 blank=[t for t in faces if not any(m&t==t for m in cells)]
 nsat=0
 for i,k,u in sat:
  a,b=u|(1<<i),u|(1<<k)
  if not (a in cells and b in cells) and (u in T or a|b not in cells):nsat+=1
 return orig,len(T)-orig,len(sat),len(blank),nsat,int(j.init(T,G) is None)

rows=[open(x).read().splitlines() for x in sys.argv[2:]]
assert len(set(map(len,rows)))==1
for i,(g,t,c) in enumerate(zip(*rows)):
 print(i,*run(list(map(int,g.split()[1:])),set(map(int,t.split())),list(map(int,c.split()))),flush=True)
