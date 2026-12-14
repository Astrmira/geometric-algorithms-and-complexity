from pathlib import Path
from itertools import combinations,permutations
E=list(combinations(range(4),2))
def canon(m):
    return min(sum(1<<E.index(tuple(sorted((p[a],p[b])))) for j,(a,b) in enumerate(E) if m>>j&1) for p in permutations(range(4)))
T={3:(7,11,19),4:(30,39)}
for e,M in T.items():
    C={canon(m) for m in M}
    assert len(C)==len(M) and C=={canon(v) for v in range(64) if v.bit_count()==e}
rows=0;sum0=[0]*7
for l in (16,17,18):
    for r in (3,4):
        if l+r<20:continue
        for shape in T[r]:
            line=Path(f'n-{l}-{shape}.txt').read_text().splitlines()
            assert len(line)==1
            L,R,local,c,*Q=line[0].split()
            assert L==f'L={l}' and R==f'R={shape}' and all(x.isdigit() for x in Q)
            Z=list(map(int,Q));assert len(Z)==7 and Z[-2:]==[0,0]
            for j,v in enumerate(Z):sum0[j]+=v
            rows+=1
assert rows==12
print('PASS exact canonical residual shapes; all twelve strata complete;',sum0)
