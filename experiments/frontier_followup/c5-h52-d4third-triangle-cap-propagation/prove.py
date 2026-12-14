"""Two-sided cap-family lemma, applied to the second linked D4 shape."""
import runpy
import sys

split = runpy.run_path(sys.argv[1])
parity = runpy.run_path(sys.argv[2])
with open(sys.argv[3], encoding="ascii") as f:
    _,*words=f.read().split()
H=list(map(int,words))
G={e for i,j,e in split["pairs"](65535) if not H[i]>>j&1}
with open(sys.argv[4], encoding="ascii") as f:
    T=set(map(int,f.read().split()))
with open(sys.argv[5], encoding="ascii") as f:
    masks=list(map(int,f.read().split()))
T|={t for t in split["triples"] if sum((h&t)==t for h in H)>=2}
f=split["init"](T,G)
tau=8232
assert T and len(T)==133 and f is not None
assert [t for t in sorted(T) if t&10==10]==[42,8202]
for t in (tau,10248,10272):
    assert t not in T and all(e in G for i,j,e in split["pairs"](t))
    assert split["adm"](t,T,G) and not f(t)

def components(m):
    ans=[]
    while m:
        v=m&-m
        while True:
            z=v
            for i,j,e in split["pairs"](m):
                if e in G and e&v:
                    z|=e
            if z==v:
                break
            v=z
        ans.append(v)
        m^=v
    return sorted(ans)

raw=[m for m in masks if m&tau==tau]
split_masks={m:components(m^tau) for m in raw}
keep={m:v for m,v in split_masks.items() if len(v)==2}
assert len(raw)==44 and list(sorted(keep))==[44074,44328,44330,46376,48424,62760,62888]
print("raw",len(raw),"two-sides",len(keep))
assert 280 in T
for m,v in sorted(keep.items()):
    if 2048 in v:
        assert 10248 & ~tau == 2048 and 10272 & ~tau == 2048
        print(m,*v,"singleton-side","10248","10272")
    else:
        assert (m&280).bit_count()==2 and m&280 not in G
        print(m,*v,"missing-pair-intersection",280,m&280)
for t in (10248,10272):
    w=parity["contradiction"](G,T|{t})
    print("parity",t,len(w)," ".join(f"{a}:{b}" for a,b in w))
