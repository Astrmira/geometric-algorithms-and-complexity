"""Exact rational regression for the even-degree prescribed envelope."""
from collections import Counter
from math import comb, prod
from random import Random

import sympy as S

X = S.Symbol("x")
ZERO = S.Poly(0, X, domain="QQ")


def pol(v):
    return S.Poly(v, X, domain="QQ")


def interp(xs, ys):
    return sum((y * prod(pol((X-z)/(x-z)) for z in xs if z != x)
                for x, y in zip(xs, ys)), ZERO)


def layout(deg, n, ts):
    assigned = [[] for _ in range(n)]
    intervals = [[] for _ in range(n)]
    pair = []
    switches = []
    it = iter(ts)

    def solo(j, count):
        for _ in range(count):
            lo, hi = next(it), next(it)
            assigned[j] += [lo, hi]
            intervals[j].append(((lo, lo), (hi, hi)))
            switches.extend(((lo, 0, j), (hi, j, 0)))

    if n == 2:
        solo(1, deg//2)
    else:
        solo(1, deg//2-1)
        for j in range(1, n-1):
            a, x, y, z, b = (next(it) for _ in range(5))
            pair.append((a, x, y, z, b))
            assigned[j].append(a)
            assigned[j+1].append(b)
            intervals[j].append(((a, a), (z, b)))
            intervals[j+1].append(((a, x), (b, b)))
            switches.extend(((a, 0, j), (x, j, j+1), (y, j+1, j),
                             (z, j, j+1), (b, j+1, 0)))
            solo(j+1, deg//2-(1 if j == n-2 else 2))
    assert next(it, None) is None
    return assigned, intervals, pair, switches


def recover(deg, n, assigned, pairs):
    K = [ZERO] + [prod(pol(X-t) for t in sorted(a)) for a in assigned[1:]]
    if n == 2:
        return [ZERO, -K[1]]
    K[-1] = -K[-1]  # odd number of known roots, all to the right
    pair_multipliers = []
    for j, (_, x, y, z, _) in enumerate(pairs, 1):
        xs = (x, y, z)
        ms = [K[j].eval(t)/K[j+1].eval(t) for t in xs]
        assert all(m > 0 for m in ms)
        pair_multipliers.append((xs, ms))

    def chain(initial):
        residuals = [ZERO, initial]
        for xs, ms in pair_multipliers:
            residuals.append(interp(xs, [residuals[-1].eval(t)*m
                                        for t, m in zip(xs, ms)]))
        return residuals

    # Fix p_1's leading coefficient to -1 and use the final quadratic
    # coefficient to solve exactly for its one remaining free coefficient.
    const = chain(pol(1))
    lin = chain(pol(-X))
    c = const[-1].nth(2)
    assert c > 0 and all(q.nth(2) > 0 for q in const[2:])
    offset = -lin[-1].nth(2)/c
    return [ZERO]+[K[i]*(lin[i]+offset*const[i]) for i in range(1, n)]


def has_no_root(p, lo, hi):
    # Descartes on (1+t)^d p((lo+hi*t)/(1+t)). A one-sign
    # coefficient vector certifies that p has no zero on this interval.
    # Subdivide if needed; rare uneventful boundaries fall back to Sturm.
    todo = [(lo, hi, 0)]
    d = p.degree()
    while todo:
        a, b, level = todo.pop()
        q = p.shift(a)
        u = [q.nth(j)*(b-a)**j for j in range(d+1)]
        v = [sum(comb(d-j, i-j)*u[j] for j in range(i+1)) for i in range(d+1)]
        if v[0] * v[-1] <= 0:
            return False
        if all(v[0]*vi >= 0 for vi in v[1:]):
            continue
        if level == 18:
            if p.count_roots(a, b):
                return False
            continue
        m = (a+b)/2
        todo.extend(((a,m,level+1), (m,b,level+1)))
    return True


def verify(deg, n, ts):
    assigned, intervals, pairs, switches = layout(deg, n, ts)
    P = recover(deg, n, assigned, pairs)

    # Identify every root through disjoint exact / sign-changing brackets.
    # There are d distinct real roots per label, exhausting the degree.
    for i in range(1, n):
        p = P[i]
        assert p.degree() == deg and p.LC() < 0
        last = None
        for lo_br, hi_br in intervals[i]:
            for lo, hi in (lo_br, hi_br):
                assert last is None or last < lo
                if lo == hi:
                    assert p.eval(lo) == 0 and p.diff().eval(lo) != 0
                else:
                    # Other endpoints may be shared with the boundary:
                    # in each hidden bracket neither boundary is a root of p.
                    assert p.eval(lo)*p.eval(hi) < 0
                last = hi
        assert 2*len(intervals[i]) == deg

    # Independently certify the count and direction of all pair crossings.
    for j, (a, x, y, z, b) in enumerate(pairs, 1):
        gap = P[j]-P[j+1]
        assert [gap.eval(t) for t in (x,y,z)] == [0,0,0]
        residual = gap.exquo(prod(pol(X-t) for t in (x,y,z)))
        assert has_no_root(residual, a, b)
        assert gap.diff().eval(x) < 0 < gap.diff().eval(y)
        assert gap.diff().eval(z) < 0

    # Check strict two-way ties at switches and strict winners in every
    # open-interval sample, including the two tails.
    for t, i, j in switches:
        vals = [p.eval(t) for p in P]
        assert vals[i] == vals[j] == max(vals)
        assert [k for k, v in enumerate(vals) if v == vals[i]] == sorted((i,j))
    for k, (t, i, j) in enumerate(switches):
        sample = (switches[k+1][0]+t)/2 if k+1 < len(switches) else t+100
        vals = [p.eval(sample) for p in P]
        assert vals[j] == max(vals) and vals.count(vals[j]) == 1
    assert all(p.eval(ts[0]-100) < 0 for p in P[1:])
    bits = 0
    for p in P[1:]:
        for v in p.all_coeffs():
            bits = max(bits, abs(int(v.p)).bit_length(), int(v.q).bit_length())
    return bits


def schedule(m, kind, rng):
    if kind == 0:
        return [S.Rational(j-(m//2)) for j in range(m)]
    if kind == 1:
        return sorted({S.Rational(1, 3)+S.Rational(i*i, 257)
                       for i in rng.sample(range(1, 10*m+1), m)})
    t = -S.Rational(201, 7)
    times = [t]
    for j in range(m-1):
        power = rng.randint(-12, 12) if kind == 2 else (10 if j % 9 == 0 else -8)
        t += S.Rational(rng.randint(1, 71), rng.randint(1, 9))*S.Rational(2)**power
        times.append(t)
    return times


def main():
    rng = Random(261216)
    counts = Counter()
    max_bits = 0
    pair_sum = 0
    for d, max_n in [(4, 17), (6, 12), (8, 9), (10, 7), (14, 6)]:
        for n in sorted({2, 3, 4, 5, max_n}):
            for kind in range(4):
                ts = schedule((d+1)*(n-1)-1, kind, rng)
                assert len(ts) == (d+1)*(n-1)-1
                max_bits = max(max_bits, verify(d, n, ts))
                counts[d] += 1
                pair_sum += n-2
    print("exact schedules by degree:", dict(sorted(counts.items())))
    print("total schedules:", sum(counts.values()))
    print("exact pair-block zero counts:", pair_sum)
    print("maximum numerator or denominator bits observed:", max_bits)
    print("all switches simple and strict away from prescribed ties")


if __name__ == "__main__":
    main()

