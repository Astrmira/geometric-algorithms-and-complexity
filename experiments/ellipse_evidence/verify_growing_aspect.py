"""Exact small checks for the marked traces and geometric constructions in notes 129 and 130."""

from itertools import combinations, product
from fractions import Fraction as F


def alternating(a, b):
    """Number of runs of genuine exclusive witnesses, ignoring common rows."""
    changes = last = 0
    while a | b:
        pos = (a | b) & -(a | b)
        label = 1 if a & pos else 2
        changes += (label != last)
        a &= ~pos
        b &= ~pos
        last = label
    return changes


def check_truncation(n=8):
    """Arbitrary full sets on a window, with a possibly spurious first witness.

    Only the window matters, so it may itself be a sparse subset of the
    original row order, as when restricting to a reference column. A missing
    mark from the other column need not mean nonmembership.
    """
    m = 1 << n
    suffixes = [m-(1 << j) for j in range(n+1)]
    checked = bad_first = 0
    for a, b in product(range(m), repeat=2):
        if (a | b).bit_count() < 4:
            continue
        if alternating(a & ~b, b & ~a) >= 4:
            # With left anchors there is no truncation. For either order,
            # prepending the opposite true exclusive row yields five.
            left_a, left_b = (a & ~b) << 1, (b & ~a) << 1
            assert max(alternating(left_a | 1, left_b),
                       alternating(left_a, left_b | 1)) >= 5
        for j, k in product(range(n+1), repeat=2):
            c, d = a & suffixes[j], b & suffixes[k]
            if min(c.bit_count(), d.bit_count()) < 2:
                continue
            p, q = c & ~d, d & ~c
            if alternating(p, q) < 4:
                continue
            # Relabel to put the trace of the first witness first.
            if (p & -p) < (q & -q):
                x, y, r, s = a, b, c, d
            else:
                x, y, r, s = b, a, d, c
            checked += 1
            if alternating(r & ~y, s & ~x) < 4:
                bad_first += 1
            # Only two *outside* real witnesses in the first column are used.
            first = ((r & ~y) << 1) | 1 | (1 << (n+1))
            other = (s & ~x) << 1
            assert alternating(first, other) >= 5
    assert bad_first
    print(f"{n} rows: {checked} clipped alternations, {bad_first} need a replacement")


def check_direction(n=9):
    """Verify the two-sided trimming in the local repair on compressed orders.

    Check the contrapositive used after the reference-column guards.
    When the second trace does not extend beyond the first trace,
    two interior exclusive reserves would force an alternation of five.
    """
    cases = 0
    for a in range(1 << n):
        if a.bit_count() < 3:
            continue
        lo, hi = a & -a, 1 << (a.bit_length()-1)
        for b in range(1 << n):
            if b.bit_count() < 3 or b & (lo | hi):
                continue
            if b & (lo-1) or b >= hi:
                continue
            if alternating(a & ~b, b & ~a) >= 5:
                continue
            both = a & b
            if both.bit_count() < 2:
                continue
            u, w = both & -both, 1 << (both.bit_length()-1)
            between = w - 2*u
            if not between & a & ~b:
                continue
            cases += 1
            # If a fixed reference misses the other column, two true
            # exclusive reserves on opposite sides would force ABABA.
            assert not ((b & ~a & (u-1)) and (b & ~a & ~(2*w-1)))
    assert cases
    print(f"{n} rows: {cases} local repair configurations without extension")


def check_draws():
    """Enumerate all subsets in a small chord model with a shared endpoint pair."""
    cols = [{0, 1, 2}, {0, 1, 3}, {1, 3, 4, 5}, {2, 6, 7}, {5, 6, 7}]
    n, k = 8, 3
    p = F(1, k)
    duplicates = F(0)
    endpoint_prob = {(i, x): F(0) for i, col in enumerate(cols) for x in col}
    for bits in product((False, True), repeat=n):
        sampled = {i for i in range(n) if bits[i]}
        mass = p**len(sampled) * (1-p)**(n-len(sampled))
        pairs = []
        for i, col in enumerate(cols):
            ends = sampled & col
            if len(ends) == 2:
                pairs.append(frozenset(ends))
                for x in ends:
                    endpoint_prob[i, x] += mass
        duplicates += mass*(len(pairs)-len(set(pairs)))
    bound = sum(len(a & b)*(len(a & b)-1)*p*p/2 for a, b in combinations(cols, 2))
    assert 0 < duplicates <= bound
    for (i, _), mass in endpoint_prob.items():
        size = len(cols[i])
        assert mass == (size-1)*p*p*(1-p)**(size-2)
        assert mass >= p/32
    print(f"{2**n} subsets: mean deleted duplicates {duplicates}, upper bound {bound}")



def check_close_crossings():
    """Force four distinct crossings into an arbitrarily small arc of the circle.

    f(x,y) = lam*(x-b)^2 + y^2 - level. On the unit circle its restriction
    factors as (lam-1)*(x-r1)*(x-r2). Test a disk strictly in both interiors
    using the actual crossing at (r1, sqrt(1-r1^2)) without floating point.
    """
    for j in (1, 4, 16, 32, 128):
        lam = F(1, 2**j)
        r1, r2 = (1 - lam**2 / 2**t for t in (18, 17))
        b = (lam-1)*(r1+r2)/(2*lam)
        level = lam*b*b + 1 - (lam-1)*r1*r2
        assert 0 < r2 < r1 < 1 and level >= lam and abs(lam*b) <= 1
        for x in (r1, r2):
            assert lam*(x-b)**2 + 1-x*x == level
        # All four points lie near (1,0), with pairwise distances < lam/64.
        assert 8*(1-r2) < (lam/64)**2
        t, rad = 1-lam/2, lam**3/2**18
        assert t*t - 1 + 6*rad < 0
        assert lam*(t*r1-b)**2 + t*t*(1-r1*r1) - level + 6*rad < 0
    print("5 four-crossing examples: interior disk inequalities verified")


def octal(t):
    return int(f"{t:b}", 8)


def check_grid(d):
    """Recover path incidence from integer quadratic comparisons, not block masks."""
    n = 1 << d
    blocks = [(i, a, b) for i in range(d+1)
              for a in range(0, n >> i, 2) for b in range(0, 1 << i, 2)]
    index = {key: j for j, key in enumerate(blocks)}
    total = len(blocks)
    assert total*4 == (d+3)*n
    traces = {}
    for x, y in product(range(n), repeat=2):
        mask = 0
        for j, (i, a, b) in enumerate(blocks):
            dx = octal(x) - octal(a << i)
            dy = octal(y) - octal(b << (d-i))
            u, v = 8**i, 8**(d-i)
            power = 4*((v*dx)**2+(u*dy)**2)-(u*v)**2
            assert power != 0 and max(u, v) <= n**3*min(u, v)
            assert (power < 0) == (x >> i == a and y >> (d-i) == b)
            if power < 0:
                mask |= 1 << j
        traces[x, y] = mask

    for chosen in range(1 << total):
        def marked(i, a, b):
            purchase = chosen >> index[i, a & ~1, b & ~1] & 1
            return (a ^ b) & 1 == purchase

        seen = best = count = 0
        for x in range(n):
            if not marked(0, x, 0):
                continue
            count += 1
            a, b = x, 0
            for i in range(1, d+1):
                a //= 2
                outputs = [v for v in (2*b, 2*b+1) if marked(i, a, v)]
                assert len(outputs) == 1
                b = outputs[0]
            query = traces[x, b]
            assert not query & (seen | chosen)
            seen |= query
            best = max(best, query.bit_count())
        assert count == n//2 and seen ^ chosen == (1 << total)-1
        if 2*chosen.bit_count() < total:
            assert n*best > total
    print(f"n={n}: {total*n*n} strict ellipse signs, {1 << total} choices")


if __name__ == "__main__":
    check_truncation()
    check_direction()
    check_draws()
    check_close_crossings()
    for depth in (1, 2, 3):
        check_grid(depth)
