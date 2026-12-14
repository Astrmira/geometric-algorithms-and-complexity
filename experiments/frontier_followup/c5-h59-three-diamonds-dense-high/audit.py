from pathlib import Path
from itertools import combinations,permutations
V=list(combinations(range(4),2))
def canon(m):
 E=[(a,b) for i,(a,b) in enumerate(V) if m>>i&1]
 return min(sum(1<<V.index(tuple(sorted((p[a],p[b])))) for a,b in E) for p in permutations(range(4)))
T=[30,39,7,11,19,3,12,1,0]
assert len({canon(t) for t in T})==9
assert {canon(t) for t in T}=={canon(m) for m in range(64) if m.bit_count()<=4}
rows=0
for l in (19,20,21):
 S={(a,b,l-a-b) for a in range(2,9) for b in range(2,a+1) if 2<=l-a-b<=b}
 F=set()
 for ln in Path(f'D{l}.txt').read_text().splitlines():
  a,x,y=ln.split(' | ')
  L,T,*_ = a.split()
  a,b,c=map(int,T.split(','));assert l==int(L);assert (a,b,c) not in F
  F.add((a,b,c));rows+=1
  for r,f in [(3,x),(4,y)]:
   j,s=f.split(':');q=tuple(map(int,s.split(',')))
   assert int(j)==r and len(q)==5 and min(q)>=0 and q[-2:]==(0,0)
 assert F==S,(l,F,S)
print('PASS representative_four_vertex_types=9 complete_dense_join_profiles=',rows,sep='')
