"""Exact finite regressions for quadratic-endpoint.md (stdlib only)."""
from fractions import Fraction as Q
from itertools import combinations_with_replacement, product
from math import prod


def greedy():
    # A hereditary interval family containing all singletons is encoded
    # by the nondecreasing list of last possible indices from each start.
    families = blocks = two = 0
    for n in range(1, 11):
        for last in combinations_with_replacement(range(n), n):
            if any(i > j for i, j in enumerate(last)):
                continue
            families += 1
            tiles = []
            j = -1
            while len(tiles) < n:
                j += 1
                tiles.extend([j] * (last[len(tiles)] + 1 - len(tiles)))
            for i, end in enumerate(last):
                for t in range(i, end + 1):
                    diff = tiles[t] - tiles[i]
                    assert diff in (0, 1)
                    two += diff
                    blocks += 1
    assert families == 23713 and two > 0
    print("greedy: families, intervals, meeting two tiles:", families, blocks, two)


def full_rank(rows):
    rows = [list(map(Q, row)) for row in rows]
    assert all(len(row) == len(rows) for row in rows)
    for i in range(len(rows)):
        j = next(j for j in range(i, len(rows)) if rows[j][i])
        rows[i], rows[j] = rows[j], rows[i]
        for k in range(i+1, len(rows)):
            c = rows[k][i]/rows[i][i]
            if c:
                rows[k] = [x-c*y for x, y in zip(rows[k], rows[i])]


def frames():
    # In coordinates divided by their nonzero center values, take
    # logarithmic derivatives. For zero centers use the raw monomials
    # and evaluate at 1 (other slopes are diagonal transports).
    n = 0
    for p in sorted({Q(i, j) for i in range(-20, 21)
                     for j in range(1, 8)}):
        for q, cone in [(p+1, False), (p-1, False), (3, True), (-1, True)]:
            x = (0, 1, 2, q, p)
            if len(set(x)) != 5:
                continue
            u = [[Q(i)**a for i in x] for a in range(4)]
            v = [0, 0, 0, int(not cone), 1]
            full_rank(u + [v])
            full_rank([[r[i] for i in (0, 1, 2, 4)] for r in u[:3]+[v]])
            co = [1/prod(Q(i-j) for j in x if j != i) for i in x]
            assert all(sum(y*z for y,z in zip(co,r)) == 0 for r in u)
            assert sum(y*z for y,z in zip(co,v)) != 0
            if not cone:
                z = min(p, q)
                assert 3*z*(z-1) != 0
            n += 1
    for t in (Q(1, 3), Q(1), Q(7, 4)):
        for q in (-1, 1):
            u = [[Q(i)**a*t**i for i in (0,1,2)] + [0,0] for a in range(3)]
            v = [[0,0,0,t**q,1], [0,0,0,q*t**q,0]]
            full_rank(u + v)
    print("center frames: nonzero, zero scroll:", n, 6)


def shear():
    # Primitive cone base rows after removing the Xi*w coefficient.
    # Even when physical normals are parallel the multiplier is
    # nonconstant and avoids any prescribed ratio at a generic slope.
    n = roots = 0
    for i, coeffs, old in product((0,2), product(range(-2,3), repeat=3),
                                  (-3,-1,1,3)):
        y = list(coeffs)
        y[i] -= old*Q(y[i],old)
        if not any(y):
            continue
        for ratio in range(-4, 5):
            def numerator(t):
                return -sum(r*t**j for j,r in enumerate(y)) - ratio*t**i
            m = sum(numerator(Q(a, 8))==0 for a in range(4, 13))
            assert m <= 2
            n += 1
            roots += m
    assert roots
    print("shear: normal comparisons, isolated cancellations:", n, roots)


def projection():
    # Inverse row costs are powers of two, with the second tuple
    # bounding the non-L parts (H has none). B0=2^-k. Test every
    # surviving product after L^2 elimination, including w^2.
    n = 0
    for s, u, v, d, w, k in product(range(5), range(6), range(6),
                                    range(7), range(7), range(7)):
        if not (s <= u <= d <= u+s and s <= v <= w <= v+s):
            continue
        rows = (0,s,2*s,d,w)
        rest = (0,s,None,u,v)
        j = max(rows)
        bound = j+max(u, v-k)
        for i, r in product(range(5), repeat=2):
            if rest[i] is not None:
                net = rest[i]+rows[r]-(k if 4 in (i,r) else 0)
                assert net <= bound
                n += 1
        # Derivative map on w-bearing coefficients is diagonal.
        if v-k > u:
            assert v-s > k
            assert bound+k-v == j
        else:
            assert bound-u == j
    full_rank([[int(i==j)*(1+int(i==4)) for i in range(5)]
               for j in range(5)])
    print("projection: surviving oriented product bounds:", n)


def scales():
    # Exact log_2 coordinates: (la,a,b,e) encode lambda,a,b,e as
    # 2^(-exponent). Impose b>=max(a,e) after constant normalization.
    # An exponent gap z>0 represents a factor >=2^z in the estimates.
    tangent = other_a = other_e = shrunk = 0
    for la,a,b,e in product(range(1,13), range(19), range(19), range(1,19)):
        c = min(a,e)
        if b > c or b+c >= 2*e:
            continue
        h = Q(2*la+b+c-2*e,2)
        B = max(h,0)
        L = Q(2*e+2*B,3)
        assert h < la and 3*L >= 2*la+b+c
        assert 3*L > la+b
        if 2*L >= la+a:
            tangent += 1
            continue
        if c == a:
            assert a > la+2*b
            assert 3*L > 3*(la+b)
            other_a += 1
        else:
            assert b < e
            assert e+2*B >= 2*la+b
            assert 3*(L+B) >= 4*la+2*b
            other_e += 1
        assert b < a and b < e and B+L > la
        shrunk += B > 0 and L <= la
    assert min(tangent, other_a, other_e, shrunk)>0
    print("scales: tangent, long a, long e, need shrink:",
          tangent, other_a, other_e, shrunk)


if __name__ == "__main__":
    greedy()
    frames()
    shear()
    projection()
    scales()
