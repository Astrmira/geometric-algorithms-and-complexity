from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[3]))
from src.undirected_gadgets import build_smooth_90_bend
S=build_smooth_90_bend()
P=set(S.points)
def d(a,b): return sum((x-y)**2 for x,y in zip(a,b))
nn={s:min(d(s,t) for t in P-{s}) for s in P}
F={s:{t for t in P-{s} if d(s,t) in (nn[s],nn[t])} for s in P}
R={s:[{u for u in P-{s} if d(u,t)<d(s,t)} for t in P-{s}
      if all(d(u,t)>=d(s,t) for u in F[s])] for s in P}
assert max(nn.values())<=10000
paths=(
 [(100,100),(150,265),(200,100),(250,265),(300,100)],
 [(385,315),(500,100),(700,300),(485,415)],
 [(700,500),(535,550),(700,600),(535,650),(700,700)])
isolated={(400,100),(600,200),(700,400)}
def edges(p):return {frozenset(e) for e in zip(p,p[1:])}
E=set.union(*(edges(p) for p in paths))
A={s for s in R if R[s]}-set(S.drop_caps)
assert A=={v for p in paths for v in p}|isolated
assert {frozenset((a,b)) for a in A for b in A-{a}
        if all(b in row for row in R[a]) and all(a in row for row in R[b])}==E
assert all(not all(a in row for row in R[b])
           for a in isolated for b in isolated-{a})
parse=lambda s:tuple(tuple(map(int,p.split(','))) for p in s.split('|'))
witnesses=[
 "100,100|150,265 200,100|250,265 300,100|385,315 385,315|600,200 400,100|485,415 485,415|700,400 500,100|700,300 500,700|700,600 535,550|700,500 535,650|700,700",
 "150,265|200,100 250,265|300,100 385,315|400,100 385,315|700,400 485,415|600,200 485,415|700,500 500,100|700,300 535,550|700,600 535,650|700,700",
 "100,100|150,265 200,100|250,265 300,100|385,315 385,315|600,200 400,100|485,415 485,415|700,400 500,100|700,300 535,550|700,500 535,650|700,600",
 "150,265|200,100 250,265|300,100 300,100|385,315 385,315|600,200 400,100|485,415 485,415|700,400 500,100|700,300 535,550|700,500 535,650|700,600"]
for bits,w in enumerate(witnesses):
    paid={s for j,s in enumerate(S.ports) if bits>>j&1}
    m=sum(len([s for s in path if s not in paid])//2 for path in paths)
    n=len(A-paid)
    k0=(2*n-m+2)//3
    assert m==6 and k0==(10,9,9,8)[bits]
    if bits==3:
        assert all(len([s for s in path if s not in paid])==4 for path in paths)
        assert 2*k0-n==1
        k0+=1
    f={parse(e) for e in w.split()}
    assert len(f)==k0 and all(u in P and v in P and v not in F[u] for u,v in f)
    assert all(any((s,u) in f or (u,s) in f for u in row)
               for s in A-paid for row in R[s])
    print(f'state {bits}: active={n} mutual-match={m} exact={k0}')
