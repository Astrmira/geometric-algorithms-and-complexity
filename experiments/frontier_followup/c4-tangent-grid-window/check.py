"""Arithmetic controls for the tangent grid window. Python 3.10+, no -O."""
from fractions import Fraction as F
from itertools import product
from random import Random

def valuation(i):
    return (i & -i).bit_length() - 1

def drawing(d):
    n = 1 << d
    G = [192 * 3**j for j in range(d+1)]
    W = G[d]  # horizontal denominator 2**W
    x, B = [0], [0]
    for i in range(1, n):
        h = valuation(i)
        x.append(x[-1] + (1 << (W - G[d-h]//3)))
        B.append(B[-1] + G[h])
    assert B[-1] == 192 * (3**d - 2**d)
    pairs = inside = leaks = misses = 0
    labels = set()
    even = 0
    for j in range(d+1):
        m = 1 << j
        k = n//m
        H = 3*G[j]//4
        for u,w in product(range(0,n,k), range(0,n,m)):
            z = w+m-1
            C = B[z]-B[w]
            assert C == 192*(3**j - 2**j)
            Y = B[w]-H
            e = (H+C)//2 + 3
            X = x[u] - (1 << (W-e))
            assert (X,Y) not in labels
            labels.add((X,Y))
            even += u//k % 2 == w//m % 2 == 0
            sq = [(v-X)**2 for v in x]
            # Compare (x-X)^2 to a^2 * (y/b)*(2-y/b) exactly.
            # a=1,2 bracket EVERY allowed choice in the window.
            # The extra test a=b^(1/4) is intentionally outside it.
            for t in range(n):
                h = B[t]-Y
                if h < 0:
                    assert not w <= t <= z
                    assert h < -1
                    pairs += n
                    continue
                shift = 2*(W-h)
                top = (1 << (h+1))-1
                rhs = top << max(0,shift)
                trial = rhs << (B[t]//2)
                for s,dx2 in enumerate(sq):
                    lhs = dx2 << max(0,-shift)
                    hit = u <= s < u+k and w <= t <= z
                    assert (lhs < rhs if hit else lhs > 4*rhs)
                    pairs += 1
                    inside += hit
                    leaks += not hit and lhs < trial
                    misses += hit and lhs >= trial
    assert pairs == (d+1)*n**3 and inside == (d+1)*n*n
    assert even == (d+3)*n//4 and (leaks or d == 1) and not misses
    print(f'd={d} all_labels={len(labels)} even={even} cell_tests={pairs} '
          f'inside={inside} outside_window_extra_hits={leaks}')

def shuffled_rows(d, rnd):
    def visit(w,j):
        if j == 0:
            return [w]
        halves = [visit(w,j-1),visit(w+(1 << (j-1)),j-1)]
        if rnd.randrange(2):
            halves.reverse()
        return halves[0]+halves[1]
    return visit(0,d)

def blocks(roworder, j):
    m = 1 << j
    pos = {v:i for i,v in enumerate(roworder)}
    ans = []
    for w in range(0,len(roworder),2*m):
        L = min(pos[k] for k in range(w,w+m))
        U = max(pos[k] for k in range(w,w+m))
        assert U-L+1 == m
        ans.append((L,U))
    return sorted(ans)

def ranks():
    # Scale down m ONLY for the tree bookkeeping; the numerical
    # chord comparison below always uses the actual m=10.
    rnd = Random(4391)
    chains = cuts = choices = 0
    m,j,d = 2,8,11
    for _ in range(100):
        order = shuffled_rows(d,rnd)
        fine = blocks(order,m)
        coarse = blocks(order,j)
        parents = blocks(order,j-m)
        p = blocks(order,0)
        assert p[0][0]+1 <= fine[1][0]-1
        assert p[-1][0] > fine[-2][1]
        for w,z in coarse[1:3]:
            inner = [(q,r) for q,r in parents if w<=q<=r<=z]
            assert len(inner) == 1 << (m-1)
            for q,r in inner:
                ff = [(i,k) for i,k in fine if q<=i<=k<=r]
                assert len(ff) == 1 << (j-2*m-1)
                assert ff[0][0] > fine[1][1]
                assert ff[-1][1] < fine[-1][0]
                chains += 1
            choices += 1
        for _ in range(30):
            a,b = sorted(rnd.sample(range(1,len(order)),2))
            assert sum(not (w<a<=z or w<b<=z) for w,z in coarse) >= 2
            cuts += 1
    print(f'order_controls chains={chains} child_choices={choices} two_cuts={cuts}')

def constants():
    M = (1 << (10-3))-2
    assert F(M*M,64) > 2**7
    assert F(M*M,64)*F(1,3) > 2**6
    assert min(2-2/F(9,8),2-F(3,2)*F(9,8)) > F(1,8)
    checks = 0
    for k in range(2,33):
        eta = F(1,2**k)
        T = 1+8//eta
        assert F(6,7)*(1+(T-1)*eta) >= 4
        assert 1+F(2,3)*eta*T >= 6
        for delta in [F(1,2**(k+2)), F(1,3),1-2*eta]:
            for X in (7/delta,19/delta,512/delta):
                # Replace log2(1+1/delta) by 1+(1-delta)/delta.
                rho_upper = 1+(1-delta)/delta
                growth = X+7-rho_upper
                assert growth >= F(6,7)*X
                assert growth-delta*X >= eta*X
                assert rho_upper <= F(2,7)*X
                checks += 1
    print(f'chord_ratio={F(M*M,64)} regular_ratio={F(M*M,192)} '
          f'growth_checks={checks}')

if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('run without -O')
    for depth in range(1,6):
        drawing(depth)
    ranks()
    constants()
