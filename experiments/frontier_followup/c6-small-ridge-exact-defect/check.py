from collections import Counter
from itertools import combinations
from math import comb

def dual(n,F):
    E=set()
    for f in F:
        E.update(frozenset((a,b)) for a,b in zip(f,f[1:]+f[:1]))
    graph=set()
    for e in E:
        hit=[i for i,f in enumerate(F) if any(e==frozenset((a,b)) for a,b in zip(f,f[1:]+f[:1]))]
        assert len(hit)==2
        graph.add(tuple(hit))
    # For counting b a cyclic order is not needed. Reconstruct each
    # dual face's boundary edges by its corresponding primal vertex.
    return len(F), [tuple(i for i,f in enumerate(F) if v in f) for v in range(n)], graph

def edges(F):
    return {tuple(sorted((a,b))) for f in F for a,b in zip(f,f[1:]+f[:1])}

def certify(n,F,E):
    V=set(range(n))
    for r in range(3):
        for removed in combinations(V,r):
            active=V-set(removed)
            seen=set()
            todo=[min(active)]
            while todo:
                v=todo.pop()
                if v not in seen:
                    seen.add(v)
                    todo.extend(b if a==v else a for a,b in E
                                if v in (a,b) and a in active and b in active)
            assert seen==active
    assert n-len(E)+len(F)==2 and sum(map(len,F))==2*len(E)
    assert set(map(len,F)) <= {3,4}
    Q=sum(len(f)==4 for f in F)
    assert Q==min(n-2,(3*n)//2-6)-(n==9)
    cofacial={tuple(sorted(e)) for f in F for e in combinations(f,2)}
    b=comb(n,2)-len(cofacial)
    assert b==comb(n,2)-3*n+6-Q
    print("vertices, quadrilaterals, missing pairs:",n,Q,b)

F=[tuple(f) for f in combinations(range(4),3)]
certify(4,F,edges(F))
F=[(0,1,2,3)]+[(a,(a+1)%4,4) for a in range(4)]
certify(5,F,edges(F))
F=[(0,1,2),(3,4,5)]+[(a,(a+1)%3,(a+1)%3+3,a+3) for a in range(3)]
certify(6,F,edges(F))
# Octahedron ±e_i, vertices 0/3,1/4,2/5 antipodal. Merge two
# triangles sharing (0,1), thereby deleting that edge.
F=[(a,b,c) for a in (0,3) for b in (1,4) for c in (2,5)
   if (a,b)!=(0,1)]+[(0,2,1,5)]
certify(*dual(6,F))
F=[(0,1,2,3),(4,5,6,7)]+[(a,(a+1)%4,(a+1)%4+4,a+4) for a in range(4)]
certify(8,F,edges(F))
F=F[1:]+[(0,1,8),(1,2,8),(2,3,0,8)]
certify(9,F,edges(F))

for s in range(4,9):
    for d in (0,1):
        face=[(a,(a+1)%s,s) for a in range(s)]
        face += [tuple(range(s))] if not d else [(0,1,2),tuple([0]+list(range(2,s)))]
        n=s+1+len(face)
        rfaces=[]
        for a,b in edges(face):
            f,g=[i+s+1 for i,f in enumerate(face) if a in f and b in f and
                 any({a,b}=={c,z} for c,z in zip(f,f[1:]+f[:1]))]
            rfaces.append((a,f,b,g))
        certify(n,rfaces,edges(rfaces))
