#!/usr/bin/env python3
"""Finite actual balanced exact5 majority barrier control (no asymptotic graph claim).
Independent local gadget minimum and original rows; random 3-permutation quotient.
"""
from itertools import product,combinations
from random import Random
from collections import Counter
rng=Random(20261227);r=30
roots=list(range(1,r+1));trials=0
while True:
    trials+=1;P=[rng.sample(roots,r) for _ in range(3)]
    if all(len({p[i-1] for p in P for i in t}-set(t))>len(t) for k in (1,2,3) for t in combinations(roots,k)):break
N=3*r;M=list(range(r+1,3*r+1));F=[tuple(roots[i:i+3]) for i in range(0,r,3)];paths=[];pads=[];Cs=[]
for v in roots:
    incoming=[p.index(v)+1 for p in P];m1,m2=M[2*(v-1):2*v]
    edges=[(incoming[0],m1),(incoming[1],m1),(m1,m2),(incoming[2],m2),(m2,v)]
    paths.append(edges)
    for u,w in edges:
        p,a,b,c=range(N+1,N+5);N+=4;pads.append(p);Cs.append(c)
        F.extend([(-u,w,p),(-p,a,b),(-p,a,-b),(-p,-a,b),(-a,-b,c),(-a,-b,-c)])
for i,p in enumerate(pads):F.append((p,Cs[i],-Cs[(i+1)%len(Cs)]))
for i,v in enumerate(M):F.append((-v,-M[(i+1)%len(M)],-Cs[i]))
for i in range(len(M),len(Cs),3):F.append(tuple(-c for c in Cs[i:i+3]))
assert N==23*r and len(F)==115*r//3
assert all(len(set(map(abs,c)))==3 for c in F) and len({tuple(sorted(c)) for c in F})==len(F)
O=Counter(l for c in F for l in c);assert all((O[v],O[-v])==(2,3) for v in range(1,N+1))

def defect(w):return sum(not any(w[abs(l)-1]==(l>0) for l in c) for c in F)
assert defect((0,)*N)==r//3 and defect((1,)*(3*r)+(0,)*(N-3*r))==0
# Exact local cost of pad subgadget given p (eliminate A/B/C by enumeration).
force=lambda p,a,b,c:sum(not v for v in ((not p or a or b),(not p or a or not b),(not p or not a or b),(not a or not b or c),(not a or not b or not c)))
mins=[min(force(p,*abc) for abc in product((0,1),repeat=3)) for p in (0,1)];assert mins==[0,1]
check=0;minextra=10**9
for k in (1,2,3):
 for tt in combinations(roots,k):
    T=set(tt);ext={p[i-1] for p in P for i in T}-T;total=0
    for v,edges in enumerate(paths,1):
        m1,m2=M[2*(v-1):2*v];local=[]
        for x,y in product((0,1),repeat=2):
            def bit(u):return x if u==m1 else y if u==m2 else int(u in T)
            local.append(sum(bit(a) and not bit(b) for a,b in edges))
        q=min(local);assert q>=int(v in ext);total+=q
    oldbad=sum(not T.intersection(F[i]) for i in range(r//3));assert oldbad+total>=r//3-k+len(ext)>r//3
    minextra=min(minextra,oldbad+total-r//3);check+=1
print('r',r,'actual n',N,'rows',len(F),'trial',trials,'tested target-root sets',check,'minimum strict extra physical lower',minextra)
