"""Exact parity dependencies for the two surviving conditional triples."""
from itertools import combinations
import sys

def bits(m):
    return tuple(i for i in range(16) if (m >> i) & 1)

def pairs(m):
    return tuple((i, j, (1 << i) | (1 << j)) for i, j in combinations(bits(m), 2))

def contradiction(G,T):
    ids = {}
    def var(x):
        return 1 << ids.setdefault(x, len(ids)+1)

    def row(t, e):
        (i, j, _) = pairs(e)[0]
        ans = var((0,t,i)) ^ var((0,t,j))
        for a,b,f in pairs(t):
            ans ^= var((1,min(e,f),max(e,f))) ^ int(i<a<j<b)
        return ans

    piv = {}
    witness = []
    for t in sorted(T):
        E = G | {e for a in T if not a&t for _,_,e in pairs(a)}
        for e in sorted(E):
            if e&t:
                continue
            x, c = row(t,e), 1 << len(witness)
            witness.append((t,e))
            while x > 1:
                j = x.bit_length()
                if j not in piv:
                    piv[j] = (x,c)
                    break
                a,b = piv[j]
                x ^= a
                c ^= b
            if x == 1:
                support = [r for i,r in enumerate(witness) if c>>i&1]
                z = 0
                for a,b in support:
                    assert not (a&b)
                    assert b in G or any((b&s)==b and not(a&s) for s in T)
                    z ^= row(a,b)
                assert z==1
                return support
    raise AssertionError("no inconsistent parity")

if __name__ == "__main__":
    with open(sys.argv[1], encoding="ascii") as f:
        label,*q=f.read().split()
    H=list(map(int,q))
    assert label=="SURVIVOR" and len(H)==16
    G={e for i,j,e in pairs(65535) if not(H[i]>>j&1)}
    with open(sys.argv[2],encoding="ascii") as f:
        T=set(map(int,f.read().split()))
    T|={sum(1<<v for v in t) for t in combinations(range(16),3)
        if sum(all(h>>v&1 for v in t) for h in H)>=2}
    assert len(T)==125
    for t in (33028,34824):
        rows=contradiction(G,T|{t})
        print(t,len(rows)," ".join(f"{a}:{b}" for a,b in rows))
