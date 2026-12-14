from itertools import combinations,permutations
from pathlib import Path
def edges(n,m):
    return {frozenset(e) for i,e in enumerate(combinations(range(n),2)) if m>>i&1}
def orbit(m):
    E=edges(4,m)
    return min(sum(1<<i for i,(a,b) in enumerate(combinations(p,2)) if frozenset((a,b)) in E) for p in permutations(range(4)))
types=(63,62,30,39,7,11,19,3,12,1,0)
assert len(types)==len(set(map(orbit,types))) and set(map(orbit,types))==set(map(orbit,range(64)))
print('four-site types',len(types))
cnt=0
for m in range(1024):
    E=edges(5,m)
    G=[{j for j in range(5) if frozenset((i,j)) in E} for i in range(5)]
    if any(len(G[k]&G[i]&G[j])>1 for i,j in combinations(range(5),2) for k in G[i]&G[j]):continue
    if len(G[4])==min(map(len,G)):
        assert len(G[4])<=2
        cnt+=1
print('admissible densest designated four-set extensions',cnt)
for e in (34,35,36):
    for a in range(13):
        for b in range(a+1):
            for c in range(b+1):
                for d in range(c+1):
                    if a+b+c+d==53-e:
                        assert all((4-i)*x>=53-e-sum((a,b,c,d)[:i]) for i,x in enumerate((a,b,c,d)))
    print('degree ordering verified',e)
