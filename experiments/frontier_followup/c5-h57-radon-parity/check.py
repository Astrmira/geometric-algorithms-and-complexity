from pathlib import Path
from math import prod
from itertools import combinations
import sys
fn=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parent.parent/'c5-h57-four-packing-generic-obstruction'/'CHECK.txt'
graphs=[[int(v) for v in row.split()[1:]] for row in fn.read_text().splitlines() if row.startswith('SURVIVOR ')]
assert len(graphs)==5
Q=[(0,6,10,14),(0,1,6,14),(0,1,6,11),(0,1,11,12),(0,4,11,12),(0,4,10,12),(0,4,10,14)]
for h,H in enumerate(graphs):
    assert len(H)==16 and sum(m.bit_count() for m in H)==114
    assert all((H[i]>>j&1)==(H[j]>>i&1) for i in range(16) for j in range(16))
    def forced(a,b):
        w=H[a]&H[b]
        return {i for i in range(16) if i not in (a,b) and (H[i]&w).bit_count()>=2}
    def step(U,V):
        S=sorted(set(U)|set(V));assert len(S)==5
        a,=set(V)-set(U);b,=set(U)-set(V)
        assert H[a]>>b&1 and forced(a,b)==set(U)&set(V)
        return (-1)**(S.index(a)+S.index(b))
    if h==0:
        signs=[step(U,V) for U,V in zip(Q,Q[1:]+Q[:1])]
        print('explicit transfer signs',signs)
        assert prod(signs)==-1
    # Independent sign propagation using only shared-triple swaps, on every labeled survivor.
    graph={}
    for a,b in combinations(range(16),2):
        if not H[a]>>b&1:continue
        t=forced(a,b)
        if len(t)!=3:continue
        U,V=[tuple(sorted(t|{i})) for i in (a,b)]
        s=step(U,V)
        graph.setdefault(U,[]).append((V,s))
        graph.setdefault(V,[]).append((U,s))
    sign={};conflict=False
    for U in graph:
        if U in sign:continue
        queue=[U];sign[U]=1
        for v in queue:
            for w,s in graph[v]:
                if w not in sign:
                    sign[w]=s*sign[v];queue.append(w)
                elif sign[w]!=s*sign[v]:
                    conflict=True
    assert conflict
    print('chart',h+1,'forced swaps',sum(map(len,graph.values()))//2,'orientation conflict')
