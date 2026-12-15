"""Integer log-scale tree tests. No construction of integers of size 2^B."""
from itertools import combinations

def profiles(words):
    if len(words) == 1:
        return {()}
    i = (words[0]^words[-1]).bit_length()-1
    L,R = ([w for w in words if (w>>i)&1 == b] for b in (0,1))
    A,B = profiles(L),profiles(R)
    return A | B | {(i,)+p for p in A & B}

def metric(leaves):
    assert leaves == sorted(set(leaves))
    levels = leaves.copy()
    diam = 24
    h = 0
    blocks = [(a,a) for a in levels]
    nodes = 0
    while len(blocks) > 1:
        new = []
        for (a,b),(c,d) in zip(blocks[::2],blocks[1::2]):
            assert c-b >= 8*diam
            new.append((a,d))
            nodes += 1
        diam = max(d-a for a,d in new)
        h += 1
        blocks = new
    return h, nodes

def distinct_bits(h):
    n = 1 << h
    ans = []
    for leaf in range(n):
        B,idx = 0,1
        for k in reversed(range(h)):
            right = (leaf >> k)&1
            B += right << (10*(n-idx))
            idx = 2*idx+right
        ans.append(B)
    height,nodes = metric(ans)
    pp = profiles([B//2 for B in ans])
    assert height == h and nodes == n-1 and len(pp) == n
    assert max(map(len,pp)) == 1
    print(f'leaves={n} metric_height={h} full_profile=1 largest_B_bits={ans[-1].bit_length()}')

def controls():
    neg = 0
    for a,b,c,d in combinations([1<<i for i in range(48)],4):
        assert c-b < 8*max(24,b-a,d-c)
        neg += 1
    for h in range(1,10):
        seq = [0]
        for j in range(h):
            off = seq[-1]+8*max(24,seq[-1])
            seq += [v+off for v in seq]
        assert metric(seq) == (h,(1<<h)-1)
    for M in list(range(1000))+[10**100]:
        assert 62*(M+4) >= 8*max(24,M)
    print(f'lacunary_quadruples={neg} equally_spaced_subtrees=9 extraction_checks=1001')

if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('run without -O')
    for h in range(1,11):
        distinct_bits(h)
    controls()
