"""Verify the fixed fifteen-cell contradiction without adaptive search."""
import runpy
import sys

split = runpy.run_path(sys.argv[1])
parity = runpy.run_path(sys.argv[2])
with open(sys.argv[3], encoding="ascii") as f:
    rows = [line.split() for line in f if line.strip()]
assert len(rows) == 2 and all(v[0] == "SURVIVOR" for v in rows)
a,b = (list(map(int, row[1:])) for row in rows)
p = list(range(16))
p[8],p[9] = 9,8
assert all(sum(1<<p[j] for j in range(16) if a[i]>>j&1)==b[p[i]] for i in range(16))
print("isomorphic", 8, 9)
with open(sys.argv[4], encoding="ascii") as f:
    T=set(map(int,f.read().split()))
with open(sys.argv[5], encoding="ascii") as f:
    masks=list(map(int,f.read().split()))
G={e for i,j,e in split["pairs"](65535) if not a[i]>>j&1}
T|={t for t in split["triples"] if sum((h&t)==t for h in a)>=2}
f=split["init"](T,G)
assert len(G)==68 and len(T)==133 and f is not None
missing=10
endpoint=3
completions=sorted(t for t in T if t&missing==missing)
assert missing not in G and completions==[42,8202]
target=(1<<endpoint)|sum(t^missing for t in completions)
assert target==8232 and target not in T and split["adm"](target,T,G)
assert not f(target)
def connected(m):
    v=m&-m
    while True:
        z=v
        for i,j,e in split["pairs"](m):
            if e in G and e&v:
                z|=e
        if z==v:
            return v==m
        v=z

raw=[m for m in masks if m&target==target]
disconnected=sorted(m for m in raw if not connected(m^target))
assert len(raw)==44
assert disconnected==[44074,44328,44330,46376,48424,62760,62888]
print("raw-cells",len(raw),"disconnected-after-target-deletion",len(disconnected))
for m in disconnected:
    t=next(t for t in (280,34880) if t in T and (m&t).bit_count()==2 and (m&t) not in G)
    print(m,"separator-case-blocker",t,m&t)

C={m:s for m in masks if (s:=split["facets"](m,G)) is not None}
assert len(masks)==270 and len(C)==132
candidates={m:s for m,s in C.items() if m&target==target}
assert len(candidates)==15
print("counts",len(T),len(masks),len(C),"target",target,"candidate-cells",len(candidates))
print("pair",missing,"endpoint",endpoint,"completions",*completions)
X={44074:34880,44328:34880,46376:280,62760:280}
for m,s in sorted(candidates.items()):
    if m in X:
        t=X[m]
        assert t in T and (t&m).bit_count()==2 and (t&m) not in G
        print(m,"missing-pair-intersection",t,t&m)
    else:
        assert target in s
        print(m,"requires-impossible-triple",target)
w=parity["contradiction"](G,T|{target})
print("parity",target,len(w)," ".join(f"{t}:{e}" for t,e in w))
