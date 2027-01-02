import itertools as it
import json
from collections import deque
R={"grids":0,"inputs":0,"boundary_vertices":0,"boundary_arcs":0,"middle_parents":0,"strong_reachability_pairs":0,"single_double_single_hole":0,"max_augmentation_path":0}
def words(n,k):
    for I in it.combinations(range(n),k):
        I=set(I)
        yield ''.join('H' if j in I else 'V' for j in range(n))
def deck(x):
    return {''.join(c for k,c in enumerate(x) if k!=i and k!=j) for i,j in it.combinations(range(len(x)),2)}
def bfs(B,r):
    Q=deque([r]); parent={r:None}
    while Q:
        u=Q.popleft()
        for v in sorted(B[u]):
            if v not in parent:
                parent[v]=u;Q.append(v)
    return parent
def path(parent,v):
    a=[]
    while v is not None:
        a.append(v);v=parent[v]
    return a[::-1]
for p in range(2,7):
  for q in range(2,7):
    L=p+q-2;W=list(words(L+2,p))
    U={w for k in (p-2,p-1,p) for w in words(L,k)}
    primary={u:[] for u in U}
    decks={w:deck(w) for w in W}
    for w in W:primary[w[1:-1]].append(w)
    B={u for u in U if u.count("H")!=p-1};M=U-B
    assert all(len(primary[u])==(1 if u in B else 2) for u in U)
    G={u:decks[primary[u][0]]&B for u in B}
    reaches={u:bfs(G,u) for u in sorted(B)}
    assert all(set(P)==B for P in reaches.values())
    parents={u:sorted(v for v in B if u in decks[primary[v][0]]) for u in M}
    assert all(parents.values())
    R["grids"]+=1;R["inputs"]+=len(W);R["boundary_vertices"]+=len(B)
    R["boundary_arcs"]+=sum(map(len,G.values()));R["middle_parents"]+=sum(map(len,parents.values()))
    R["strong_reachability_pairs"]+=len(B)**2
    # Exhaust all single-double/single-hole censuses in moderate rectangle sizes.
    if p+q>9:continue
    for d in sorted(M):
      for hole in sorted(U-{d}):
        for extra in primary[d]:
          A={u:primary[u][0] for u in U-{hole}}
          A[d]=next(w for w in primary[d] if w!=extra)
          r=min(v for v in decks[extra] if v.count("H")==p)
          tail=hole if hole in B else parents[hole][0]
          P=path(reaches[r],tail)+([] if hole in B else [hole])
          assert len(set(P))==len(P)
          x=extra
          for j,v in enumerate(P):
            assert v in decks[x]
            x,A[v]=A.get(v),x
            if x is None:break
          assert x is None
          assert set(A)==U and len(set(A.values()))==len(U)
          assert all(u in decks[w] for u,w in A.items())
          R["single_double_single_hole"]+=1;R["max_augmentation_path"]=max(R["max_augmentation_path"],j+1)
print(json.dumps(R,sort_keys=True,separators=(',',':')))
