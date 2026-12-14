from itertools import permutations,combinations,combinations_with_replacement
from pathlib import Path

pairs=list(combinations(range(4),2))
def representative(m):
    return min(sum(1<<pairs.index(tuple(sorted((p[a],p[b]))))
                  for i,(a,b) in enumerate(pairs) if m>>i&1)
               for p in permutations(range(4)))
low={(l,representative(m)) for l in range(14,18) for m in range(64)
     if m.bit_count()<=4 and m.bit_count()+l>=18}
high={(sum(j),*reversed(j)) for j in combinations_with_replacement(range(8),3) if sum(j)>=18}
N=S=0
for line in Path("LOW.txt").read_text().splitlines():
    a,b,c,d,*counts=line.split()
    low.remove((int(a[2:]),representative(int(b[2:]))))
    n=list(map(int,counts));assert len(n)==7 and n[-1]==0
    N+=n[0]; S+=n[-2]
assert not low
print("Low: rosters",N,"local leaves",S,"max-three candidates",0)
N=S=0
for line in Path("HIGH.txt").read_text().splitlines():
    cols=line.split(" | ")
    L,j,_,_,_,K=cols[0].split()
    high.remove((int(L),*map(int,j.split(","))))
    N+=int(K)
    assert len(cols)==6
    for r,cell in enumerate(cols[1:]):
        i,counts=cell.split(":")
        visits,hits,left=map(int,counts.split(","))
        assert int(i)==r and left==0
        S+=hits
assert not high
print("High: triple-safe",N,"local leaves",S,"max-three candidates",0)
