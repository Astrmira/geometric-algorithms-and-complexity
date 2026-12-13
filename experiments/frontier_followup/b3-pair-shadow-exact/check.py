from itertools import combinations
import json
n=6
E=list(combinations(range(n),3));cases=0;ok=0;ambiguous=0
for m in range(1,5):
 for h in combinations(E,m):
  h=set(h);pairs={p for x in h for p in combinations(x,2)}
  tri={x for x in E if all(p in pairs for p in combinations(x,2))}
  pr={p for p in pairs if sum(set(p)<=set(x) for x in tri)==1}
  keep={x for x in tri if any(p in pr for p in combinations(x,2))}
  assert keep<=h
  bad=any(len(set().union(*s))<=2*i-1 for i in range(1,m+1) for s in combinations(map(set,h),i))
  if not bad:
      assert keep==h
      assert all(sum(p in pr for p in combinations(x,2))>=2 for x in h)
      ok+=1
  cases+=1
print(json.dumps(dict(hypergraphs=cases,without_small_bicyclic_pattern=ok),sort_keys=True))
