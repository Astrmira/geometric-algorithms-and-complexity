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
for e in (33,34,35,36):
    for a in range(13):
        for b in range(a+1):
            for c in range(b+1):
                for d in range(c+1):
                    if a+b+c+d==50-e:
                        assert all((4-i)*x>=50-e-sum((a,b,c,d)[:i]) for i,x in enumerate((a,b,c,d)))
    print('degree ordering verified',e)
small=[line.split() for line in Path("SMALL.txt").read_text().splitlines()]
assert [(int(r[0]),int(r[1]),int(r[3])) for r in small]==[(u,z,26+u+z) for u in range(2,7) for z in range(u+1) if u+z<=6]
assert all(r[-1]=='0' for r in small)
for a in range(4):
    for b in range(4):
        assert 2*(a*b+(a==2)+(b==2))<=3*(a+b)
print('thirteen small profiles and complementary-label capacities verified')
from itertools import product
g = [max(a*b+(a==2)+(b==2) for a,b in product(range(4),repeat=2) if a+b==n) for n in range(7)]
assert g==[0,0,1,3,6,7,9]
assert {tuple(sorted(v)) for v in product(range(7),repeat=3) if sum(v)==11 and sum(g[n] for n in v)>=16}=={(0,5,6)}
print('u=1 saturation sizes 0,5,6 only')
