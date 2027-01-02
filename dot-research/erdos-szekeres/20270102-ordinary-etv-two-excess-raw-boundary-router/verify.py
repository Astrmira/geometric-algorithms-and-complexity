import itertools as it
import json
from collections import deque
R={"grids":0,"robust_boundary_cuts":0,"robust_reachability_pairs":0,"two_parent_middle":0,"column_reduced_cuts":0,"column_reduced_pairs":0,"small_rank_boundary_cuts":0,"hall_closure_cases":0,"small_rank_unscoped_deficits":0,"negative_inputs":0,"negative_neighbors":0}
def words(n,k):
    for I in it.combinations(range(n),k):
        I=set(I)
        yield ''.join('H' if j in I else 'V' for j in range(n))
def deck(x):
    return {''.join(c for k,c in enumerate(x) if k!=i and k!=j) for i,j in it.combinations(range(len(x)),2)}
def bfs(G,r,z):
    P={r};Q=deque([r])
    while Q:
        for w in G[Q.popleft()]:
            if w!=z and w not in P:
                P.add(w);Q.append(w)
    return P
def strong(G,z):
    U=set(G)-{z}; root=min(U)
    J={u:set() for u in G}
    for u in G:
        for v in G[u]:J[v].add(u)
    return bfs(G,root,z)==U==bfs(J,root,z)
def possible_doubles(U,P,ds,Z,h):
    R=set(U)-Z-{h}
    A={u:[x for x in P[u] if ds[x]<=R|Z] for u in R}
    while True:
        bad={u for u in R if not A[u]}
        if not bad:break
        R-=bad
        for u in R:A[u]=[x for x in A[u] if not ds[x]&bad]
    return sum(len(A[u])==2 for u in R)
for p in range(2,7):
  for q in range(2,9):
    if p>2 and q>6:continue
    L=p+q-2;U={u for k in (p-2,p-1,p) for u in words(L,k)}
    W=list(words(L+2,p));P={u:[] for u in U};ds={w:deck(w) for w in W}
    for w in W:P[w[1:-1]].append(w)
    B={u for u in U if u.count('H')!=p-1};M=U-B
    G={u:ds[P[u][0]]&B for u in B}
    R["grids"]+=1
    if p>=3 and q>=3:
        for z in B:
            assert strong(G,z)
            R["robust_boundary_cuts"]+=1;R["robust_reachability_pairs"]+=(len(B)-1)**2
        for u in M:
            assert sum(u in ds[P[v][0]] for v in B)>=2
            R["two_parent_middle"]+=1
        C={u for u in B if u.count('H')==p-2}
        T={}
        for s in C:
            A={s};hh=[i for i,c in enumerate(s) if c=='H'];vv=[i for i,c in enumerate(s) if c=='V']
            for i in hh:
                t=s[:i]+s[i+1:]
                A.update(('H'+t,t+'H'))
            for i,j in it.combinations(vv,2):
                t=s[:i]+s[i+1:j]+s[j+1:]
                A.add('V'+t+'V')
            T[s]=A
        for z in C:
            if z[0]==z[-1]=='V':
                assert strong(T,z)
                R["column_reduced_cuts"]+=1;R["column_reduced_pairs"]+=(len(C)-1)**2
    if p==2 and q>=3:
        for z in B:
            if z not in ('V'*L,'H'+'V'*(q-2)+'H'):
                assert strong(G,z);R["small_rank_boundary_cuts"]+=1
    if q==2 and p>=3:
        for z in B:
            if z not in ('H'*L,'V'+'H'*(p-2)+'V'):
                assert strong(G,z);R["small_rank_boundary_cuts"]+=1
    # Hall pruning on small/moderate grids, allowing a single excess-cut output.
    if p+q>9 or p==q==2:continue
    for z in sorted(U):
      for h in sorted(U-{z}):
        k=possible_doubles(U,P,ds,{z},h)
        if p>=3 and q>=3 or z in M or h in M:
            assert k<2,(p,q,z,h,k)
        elif k>=2:
            R["small_rank_unscoped_deficits"]+=1
        R["hall_closure_cases"]+=1
A='HHVVVVVV HVHVVVVV HVVHVVVV VVVHVVVH HVVVHVVV VVVVHVVH VVVVVHVH VVVVVVHH VHHVVVVV VHVHVVVV VHVVHVVV VHVVVHVV VVHHVVVV VVHVHVVV VVHVVHVV VVHVVVHV VVVHHVVV VVVHVHVV VVVHVVHV VVVVHHVV VVVVHVHV VVVVVHHV'.split()
assert len(A)==len(set(A))==22 and all(len(w)==8 and w.count('H')==2 for w in A)
N=set().union(*map(deck,A));P={w[1:-1] for w in A}
U={u for k in (0,1,2) for u in words(6,k)}
assert len(U)==22 and U-N=={'HVVVVH'} and U-P=={'HVVVVH','VVVVVV'}
assert len(N)==21 and all(u in P for u in words(6,1))
R["negative_inputs"]=len(A);R["negative_neighbors"]=len(N)
print(json.dumps(R,sort_keys=True,separators=(',',':')))
