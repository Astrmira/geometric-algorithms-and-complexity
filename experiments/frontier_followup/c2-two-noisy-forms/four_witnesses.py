"""Exact finite controls for four-witnesses.md (stdlib; no asymptotic proof)."""
from fractions import Fraction as Q
from itertools import product, combinations


def quantiles():
    # Touching ordered intervals are the hardest case for fixed widths.
    # Blocks here are the interior list only; arms at its two endpoints.
    count = 0
    for widths in product((1, 2, 8, 128), repeat=8):
        u = max(widths)
        j = widths.index(u)
        direction = 1 if len(widths)-j-1 >= j else -1
        seq = widths[j::direction]
        assert len(seq) >= 5
        for k in range(1, len(seq)-1):
            # M=2; sufficient test with the widest and the next block.
            w = seq[k]
            if w*w <= 4*u*seq[k+1]:
                i = j + direction*k
                assert w == widths[i]
                assert w*w <= 4*sum(widths[:i])*sum(widths[i+1:])
                break
            assert seq[k+1] * 2**(2*(2**k-1)) < u
        else:
            raise AssertionError("no block")
        count += 1
    # Arbitrarily long short lists can fail if the width range grows
    # doubly exponentially. The end blocks have zero gap to one arm.
    failed = []
    for n in range(3, 13):
        widths = [Q(1)]
        for _ in range(n-1):
            widths.append(widths[-1]**2/64)
        assert all(w*w > 4*sum(widths[:j])*sum(widths[j+1:])
                   for j, w in enumerate(widths))
        failed.append(n)
    print(f"quantile walks: {count} PASS; too-short controls fail: {len(failed)}")


def sq(a, b):
    return (a[0]-b[0])**2 + (a[1]-b[1])**2


def tree(pts):
    # Build the actual separated hierarchy. All distances rescaled by delta.
    root_pair = max(combinations(pts, 2), key=lambda pair: sq(*pair))
    diam2 = sq(*root_pair)
    active = {p: [p] for p in pts}
    r = 1
    total = paired = tail = charged = checks = 0
    ratio2 = 1
    while len(active) > 1:
        nxt, children = {}, {}
        for p in active:
            q = next((q for q in nxt if sq(p, q) < 4*r*r), p)
            nxt.setdefault(q, []).extend(active[p])
            children.setdefault(q, []).append(p)
        for parent, kids in children.items():
            leaves = nxt[parent]
            assert all(sq(parent, a) <= 16*r*r for a in leaves)
            assert len(kids) <= 25
            if len(kids) < 2:
                continue
            cost = len(kids)-1
            total += cost
            if len(leaves) == 2:
                paired += cost
                continue
            if diam2 <= (2**20*r)**2:
                tail += cost
                continue
            charged += cost
            pair = kids[:2]
            assert sq(*pair) >= r*r
            third = next(p for p in leaves if p not in pair)
            a, x, b = sorted(pair+[third], key=lambda p: p[1])
            y, z = sorted([a, b], key=lambda p: sq(x, p))
            t = 1 << ((sq(x, z).bit_length()-1)//2)
            o = max(root_pair, key=lambda p: sq(x, p))
            assert t*t <= sq(x, z) < 4*t*t
            assert 4*t >= r and t <= 8*r
            assert (y[1]-x[1])*(z[1]-x[1]) <= 0
            assert sq(x, o) > (8192*t)**2
            ratio2 = max(ratio2, sq(x, z)//sq(x, y))
            checks += 1
        active = nxt
        r *= 2
    assert total == len(pts)-1
    assert 2*paired <= len(pts) and charged+paired+tail == total
    return checks, charged, ratio2


def branching():
    # A binary hierarchy with no scale-comparability of the median chords.
    checks = 0
    for jump in (24, 40, 80):
        pts = [(0, sum(bit << (jump*j) for j, bit in enumerate(bits)))
               for bits in product((0, 1), repeat=7)]
        n, cost, ratio2 = tree(pts)
        assert n == cost == 62 and ratio2 >= 2**(2*jump-4)
        checks += n
    # Two-dimensional children and tied second coordinates.
    pts = list(product(range(9), range(7))) + [(2**32, 1), (-2**32, 0)]
    n, _, _ = tree(pts)
    assert n > 0
    checks += n
    print(f"branch charges: {checks} PASS; longer/shorter chord exceeds 2^77")


def scales():
    # Base-two logarithms; J=2^(2n), M=2^m; use c2=2^-8.
    deep = shallow = 0
    for m, n in ((16, 4096), (20, 65536), (40, 2**20)):
        d, l = -32*m, 32*m-n
        assert m*256 < 2*n and 2*n+1 <= 2**m and l < d
        for h in (2*n, 3*n, 10*n):
            # H comparable to 2^h; g represented by 2^-h.
            g = -h
            assert m+g <= 2*l  # bound for the varying-radius term f
            for i, j, k in product(range(13), repeat=3):
                u = l+(d+m-l)*i//12
                v = l+(u-l)*j//12
                w = l+(min(d, m+(u+v)//2)-l)*k//12
                assert 2*w <= 2*m+u+v
                delta = -8-n-m-w
                top = 2*d+g-2*max(w, u-m)
                assert g <= top <= 2*delta+2*d+2*m+16
                for V in {top, (g+top)//2, g}:
                    for T in {delta, (delta+d)//2, d}:
                        if V >= v+delta-8*m:
                            assert u <= delta
                            assert -2*T-v-delta+8*m <= 2*n+12*m+16
                            deep += 1
                        else:
                            # Exponents of the two summands of F.
                            a, b = T-delta+u-v+V, 2*u+2*T
                            assert max(a, b)+2*m < u+T-5*m
                            # Squared cost after multiplying by cut count.
                            assert a-V-2*u-2*T == -u-v-T-delta
                            assert -u-v-T-delta <= 2*n+4*m+16
                            assert b-V-2*u-2*T == -V <= h
                            shallow += 1
    assert deep and shallow
    print(f"dyadic cancellations: deep={deep}, shallow={shallow} PASS")


def asymmetric():
    # Test (9)-(12) on an affine chart: the loss factor (T/delta)(u/v)
    # can be necessary in these inequalities. Not a geometric lower bound.
    def dot(a, b):
        return sum(x*y for x, y in zip(a, b))
    count = 0
    for a, b, c in product((1, 8, 32), (1, 7, 48), (16, 38, 71)):
        u, v = Q(1, 2**25), Q(1, 2**(25+a))
        T, delta = Q(1, 2**(c+40)), Q(1, 2**(b+c+40))
        R = T * 2**c
        slope = Q(1, 2**20)
        V = v*delta*slope
        long, short = (u, 0), (-v, -v*slope)
        y, z, o = (0, -delta), (-slope*T, T), (-slope*R, R)
        assert all(dot(arm, point) <= V for arm, point in
                   product((long, short), (y, z, o)))
        assert dot(short, y) == V and dot(short, z) == 0
        loss = V*(u/v)*(T/delta)
        assert -dot(long, z) == loss > V
        # Both of the balanced replacements underestimate the loss.
        assert loss > V*(u/v) and loss > V*(T/delta)
        remote = -dot(long, o) + u*u*R*R
        F = loss + u*u*T*T
        assert remote > F and (T/R)**2 * remote <= F
        assert F/(V*u*u*T*T) == 1/(u*v*T*delta) + 1/V
        count += 1
    print(f"two-ratio traps: {count} PASS; unweighted remote and balanced replacements fail")


if __name__ == "__main__":
    quantiles()
    branching()
    scales()
    asymmetric()
