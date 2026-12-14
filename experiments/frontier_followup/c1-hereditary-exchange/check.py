"""Finite controls for the hereditary-exchange proof; Python standard library."""
from itertools import product, permutations, combinations
from fractions import Fraction
from math import factorial, comb
from collections import Counter


def split_exposure():
    checks = 0
    for n in range(1, 8):
        for marks in range(n+1):
            for keep in range(n-marks+1):
                # Compare direct permutation with successive uniform assignments.
                actual = Counter((frozenset(p[:marks]), frozenset(p[marks:marks+keep]))
                                 for p in permutations(range(n)))
                expected = Fraction(1, comb(n, marks)*comb(n-marks, keep))
                assert len(actual) * expected == 1
                for count in actual.values():
                    assert Fraction(count, factorial(n)) == expected
                    checks += 1
    return checks


def edges(H):
    for r in range(H+1):
        for c in combinations(range(H), r):
            for a in permutations(range(H), r):
                yield list(zip(a,c))


def trace(x, y):
    return [y[:i]+(v,)+x[i+1:] for i in range(len(x))
            for v in range(x[i]+1, y[i]+1)]


def endpoints():
    checks = 0
    H = 2
    V = list(product(range(H), range(3), range(H)))
    boundary = [x for x in V if x[1]!=1]
    for E in edges(H):
        interior = {(a,1,c) for a,c in E}
        for mask in product([False,True], repeat=len(boundary)):
            S = {p for p,b in zip(boundary,mask) if b}
            if any((a,z,c) in S for a,c in E for z in (0,2)):
                continue
            row = {(a,z) for a,z,c in S}
            col = {(c,z) for a,z,c in S}
            P = {x:x for x in V}
            n = 0
            for ap,c in E:
                if (c,0) in col or (ap,2) in row:
                    continue
                A = [a for a in range(H) if (a,0) not in row]
                C = [cp for cp in range(H) if (cp,2) not in col]
                for a,cp in zip(A,C):
                    x,y = (a,0,c),(ap,2,cp)
                    assert P[x]==x and P[y]==y
                    P[x],P[y] = y,x
                    assert (ap,1,c) in trace(x,y)
                    n += 1
            assert n >= len(E)*H - 2*len(S)*H
            assert set(P.values()) == set(V)
            for x,y in P.items():
                T = trace(x,y)
                assert len(T)==len(set(T)) and S.isdisjoint(T)
            assert sum(len(interior.intersection(trace(x,y))) for x,y in P.items())>=n
            checks += 1
    return checks


def concatenate():
    # Permutation switches include the unretained positions. Reported labels
    # are the original words, not their current positions.
    V = list(product(range(2), repeat=8))
    labels = {x:x for x in V}
    paths = {x:x for x in V}
    hits = {x:set() for x in V}
    retained = set(V[1::2])
    for i in (0,4):
        def switch(x):
            y=list(x)
            y[i] ^= sum(x[:i]+x[i+1:]) % 2
            return tuple(y)
        paths = {a:switch(x) for a,x in paths.items()}
        labels = {switch(x):h for x,h in labels.items()}
        for start,x in paths.items():
            y=x[:i+1]+tuple(1-v for v in x[i+1:i+4])+x[i+4:]
            for pos in trace(x,y):
                h=labels[pos]
                idx=max(j for j in range(8) if start[j]!=h[j])
                assert i<idx<i+4 and h not in hits[start]
                hits[start].add(h)
            paths[start]=y
        assert set(paths.values())==set(V)
    assert sum(len(retained&T) for T in hits.values())>0
    return sum(map(len,hits.values()))


def calendar():
    checks = 0
    for inv in (1,2,4,8):
        R=256*inv
        for Z in (R*R*4096-1,R*R*4096,R*R*4096+1,10**10):
            lost=0
            for A in range(R,2*R):
                D=A
                while D*2<=Z+A:
                    D*=2
                assert D-A<=Z<2*D-A
                lost+=128*inv*min(Z+A-D,2*D-A-Z)<Z
            assert lost*4*inv<=R
            checks+=R
    for D in range(4,8):
        C=2**D
        for m in (4,8,16):
            for h in range(1,m,2):
                for a in range(C):
                    for v in range(1,(C-1)//h+1):
                        visits=[(a+h*i)%C for i in range(v)]
                        assert len(set(visits))==v
                        split=next((i for i in range(1,v) if visits[i]<visits[i-1]),v)
                        good=set()
                        for run in (visits[:split],visits[split:]):
                            if not run:
                                continue
                            for b in range((run[0]+m-1)//m,(run[-1]+1)//m):
                                assert b not in good
                                good.add(b)
                                got={x-b*m for x in run if x//m==b}
                                assert got==set(range((run[0]-b*m)%h,m,h))
                        assert sum(x//m not in good for x in visits)<=4*m
                        checks+=1
    return checks


if __name__=="__main__":
    print("split permutation outcomes", split_exposure())
    print("endpoint and matching masks", endpoints())
    print("distinct path reports", concatenate())
    print("calendar and cyclic residues", calendar())
