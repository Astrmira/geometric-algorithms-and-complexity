"""Independent K3,3/cap proof for a full-cell covering requirement."""
from itertools import combinations
import sys

def vertices(m):
    return [i for i in range(16) if m>>i&1]

with open(sys.argv[1],encoding="ascii") as f:
    label,*q=f.read().split()
H=list(map(int,q))
assert label=="SURVIVOR" and len(H)==16 and sum(h.bit_count() for h in H)==104
with open(sys.argv[2],encoding="ascii") as f:
    T=set(map(int,f.read().split()))
for a,b,c in combinations(range(16),3):
    t=(1<<a)|(1<<b)|(1<<c)
    if sum((x&t)==t for x in H)>=2:
        T.add(t)
assert len(T)==63
G=[65535^h^(1<<i) for i,h in enumerate(H)]
assert not (G[1]>>2&1) and not (G[9]>>10&1)
assert {t for t in T if t&1536==1536}=={1538,1540}
assert {t for t in T if t&6==6}=={518,1030}
target=518
assert target|1030==1542 and (target&1030)==6
print("mandatory",len(T),"endpoint",9,"missing-pair",1536,"completions",1538,1540)
print("target",target,"cap",1030,"missing-intersection",6,"all-four",1542)

def connected(m):
    v=m&-m
    while True:
        z=v
        u=v
        while u:
            i=(u&-u).bit_length()-1
            z|=G[i]&m
            u&=u-1
        if z==v:
            return z==m
        v=z

def exact_pair(m):
    assert m.bit_count()==2
    return bool(G[m.bit_length()-1]&m)

def cross_biclique(W,m):
    for a,b,c in combinations(W,3):
        X=m&G[a]&G[b]&G[c]
        if X.bit_count()>=3:
            return (a,b,c),vertices(X)[:3]
    return None

counts=[0]*6
witness=[]
exception=[]
for m in range(65536):
    if m&1542!=1542:
        continue
    counts[0]+=1
    W=vertices(m)
    d=[(G[v]&m).bit_count() for v in W]
    if min(d)<3:
        continue
    counts[1]+=1
    if sum(d)>6*len(W)-12:
        continue
    counts[2]+=1
    if any((u:=m&t).bit_count()==2 and not exact_pair(u) for t in T):
        continue
    counts[3]+=1
    if any(not connected(m^(1<<i)^(1<<j)) for i,j in combinations(W,2)):
        continue
    counts[4]+=1
    k=cross_biclique(W,m)
    if k is not None:
        counts[5]+=1
        L,R=k
        assert set(L).isdisjoint(R)
        assert all(G[i]>>j&1 for i in L for j in R)
        witness.append((m,L,R))
    else:
        exception.append(m)
assert counts==[4096,3247,898,30,27,23]
assert exception==[5766,18182,34566,50950]
print("counts",*counts, "cap-complements",len(exception))
for m,L,R in witness:
    print(m,"K33",",".join(map(str,L)),",".join(map(str,R)))
for m,t in zip(exception,(1030,518,518,518)):
    assert t in T and m&t==t
    assert not connected(m&~t)
    print(m,"disconnected-cap-complement",t,m&~t)
