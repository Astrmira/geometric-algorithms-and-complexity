#!/usr/bin/env python3
"""Finite combinatorial subchecks for the gap>=6 proof (no physical claim by search)."""
import itertools as it,collections,json,hashlib,sys
from pathlib import Path
def pc(x):return x.bit_count()
def bits(x):return [i for i in range(10) if x>>i&1]
def mask(x):return sum(1<<i for i in x)
# Enumerate cycles with first facet fixed and new labels introduced in
# canonical order. Closing step adds no label. Exclude nonconsecutive chords.
count=collections.Counter();nonorientable=0;representatives={}
def check(fs):
    global nonorientable
    common=fs[0];union=0
    for f in fs:common&=f;union|=f
    key=(pc(common),pc(union));count[key]+=1;representatives.setdefault(key,fs)
    if key==(2,7):return
    assert key==(1,6)
    ts=[bits(f^common) for f in fs];edges=collections.defaultdict(list)
    for j,T in enumerate(ts):
        for a,b in zip(T,T[1:]+T[:1]):edges[tuple(sorted((a,b)))].append((j,1 if a<b else -1))
    assert len(edges)==10 and len(set().union(*(set(T) for T in ts)))==5
    bd=collections.Counter(v for e,o in edges.items() if len(o)==1 for v in e)
    assert len(bd)==5 and set(bd.values())=={2}
    assert all(len(v) in (1,2) for v in edges.values())
    # Exhaust every orientation. Internal shared edges must induce opposite signs.
    assert not any(all(len(v)==1 or v[0][1]*sg[v[0][0]]==-v[1][1]*sg[v[1][0]] for v in edges.values()) for sg in it.product((-1,1),repeat=5))
    nonorientable+=1
def rec(fs,n):
    F=fs[-1]
    if len(fs)==5:
        if pc(F&15)==3:check(fs)
        return
    for a in bits(F):
        for b in range(n+1):
            if F>>b&1:continue
            G=F^(1<<a)^(1<<b)
            if G in fs:continue
            if any(pc(z&G)==3 and not(len(fs)==4 and i==0) for i,z in enumerate(fs[:-1])):continue
            rec(fs+[G],max(n,b+1))
rec([15],4)
assert count=={(1,6):24,(2,7):12} and nonorientable==24
# All small bad-dual graphs after prime and Johnson intersection restrictions.
# Canonical graph class invariants via graph degrees and triangle count.
graphs={}
for n in (3,4,5):
    E=list(it.combinations(range(n),2));cats=collections.Counter()
    for m in range(1<<len(E)):
        A=[0]*n
        for j,(u,v) in enumerate(E):
            if m>>j&1:A[u]|=1<<v;A[v]|=1<<u
        deg=[pc(a) for a in A]
        if min(deg)<2:continue
        # Adjacent vertices cannot have 2 common neighbors: otherwise K4.
        # Nonadjacent cannot have 3: any 3 common Johnson neighbors contain adjacency.
        if any(pc(A[u]&A[v]) >= (2 if A[u]>>v&1 else 3) for u,v in E):continue
        tri=sum(all(A[u]>>v&1 for u,v in it.combinations(T,2)) for T in it.combinations(range(n),3))
        cats[(tuple(sorted(deg)),tri)]+=1
    graphs[n]=[[list(d),t,c] for (d,t),c in sorted(cats.items())]
assert graphs[3]==[[[2,2,2],1,1]]
assert graphs[4]==[[[2,2,2,2],0,3]]
assert graphs[5]==[[[2,2,2,2,2],0,12],[[2,2,2,2,4],2,15],[[2,2,2,3,3],1,60]]
# Use stable order, including the degree sequence and triangle counts.
out={"cycles":[[list(k),count[k],representatives[k]] for k in sorted(count)],"nonorientable":nonorientable,"graphs":graphs}
s=(json.dumps(out,separators=(",",":"),sort_keys=True)+"\n").encode()
if len(sys.argv)>1:
    M=json.loads(Path(sys.argv[1]).read_text());assert len(s)==M["replay_bytes"] and hashlib.sha256(s).hexdigest()==M["replay_sha256"]
print(s.decode(),end="")
