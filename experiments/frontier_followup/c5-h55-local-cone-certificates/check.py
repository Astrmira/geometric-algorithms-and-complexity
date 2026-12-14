"""Short 6-vertex parity contradictions with at most one extra cone point."""
from itertools import combinations
from pathlib import Path

def bits(mask):
    while mask:
        yield (mask & -mask).bit_length()-1
        mask &= mask-1

def triples(mask):
    for i,j,k in combinations(bits(mask),3):
        yield (1<<i)|(1<<j)|(1<<k)

def check(H,six,cone):
    assert six.bit_count()==6 and not six & cone and cone.bit_count()<=1
    assert len(H)==16 and sum(h.bit_count() for h in H)==110
    assert all(not h>>i&1 and all((h>>j&1)==(H[j]>>i&1) for j in range(16))
               for i,h in enumerate(H))
    T=set()
    ext={}
    for t in triples(65535):
        i,j,k=bits(t)
        if (H[i]&H[j]&H[k]).bit_count()<2:
            continue
        T.add(t)
        for v in (i,j,k):
            e=t^(1<<v)
            ext[e]=ext.get(e,0)|(1<<v)
    def via(t,u):
        assert t.bit_count()==u.bit_count()==3 and not t&u
        return t in T and all(not H[i]>>j&1 or ext.get((1<<i)|(1<<j),0)&~t
                              for i,j in combinations(bits(u),2))
    def direct(t,u):
        return via(t,u) or via(u,t)
    def fill(t,u):
        return cone and all(direct(t,(u^(1<<i))|cone) for i in bits(u))
    counts=[0,0]
    for t in triples(six):
        if not t & -six: continue
        u=six^t
        if direct(t,u):
            counts[0]+=1
        else:
            assert fill(t,u) or fill(u,t)
            counts[1]+=1
    assert sum(counts)==10
    return counts

if __name__=='__main__':
    certs=[(1449,1<<4),(45069,1<<8)]+[(m,0) for m in [28683]*2+[28679]*2+[28685]*2]
    for n,(line,(six,cone)) in enumerate(zip(Path('o61').read_text().splitlines(),certs,strict=True),1):
        tag,*vals=line.split()
        assert tag=='SURVIVOR'
        print(n,list(bits(six)),list(bits(cone)),check(list(map(int,vals)),six,cone))
