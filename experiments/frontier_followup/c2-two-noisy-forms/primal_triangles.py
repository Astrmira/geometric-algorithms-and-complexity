"""Finite controls for primal-triangles.md. Python 3, no external packages."""
from fractions import Fraction as Q
from itertools import combinations, product


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def sq(a):
    return dot(a, a)


def add(a, b):
    return tuple(x+y for x, y in zip(a, b))


def sub(a, b):
    return tuple(x-y for x, y in zip(a, b))


def mul(c, a):
    return tuple(c*x for x in a)


def mean(rows):
    return tuple(sum(xs)/len(rows) for xs in zip(*rows))


def wedge2(a, b):
    return sq(a)*sq(b)-dot(a, b)**2


def saturation():
    # First 3b hits have arbitrary depths and locations. Append 9b unit
    # hits at the origin to complete our weights. Rivals get any <=b
    # shared hits, then enough unit misses to fill the remaining mass.
    count = 0
    for b, h, offset in product((1, 2, 3), (1, 2**90), range(4)):
        scores = [h**(i+1) for i in range(3*b)]+[1]*(9*b)
        s = [(0, 1, 2**20, 2**160)[(i+offset) % 4] for i in range(3*b)]
        s += [0]*(9*b)
        cap = [Q(1, 8*b*(1+z*z)) for z in s]
        frozen = sorted(range(len(scores)), key=lambda i: cap[i]*scores[i],
                        reverse=True)[:b]
        # The last 8b identical fillers stay available after saturation.
        assert max(frozen) < 4*b
        w = [cap[i] if i in frozen else Q(0) for i in range(4*b)]
        w += [(1-sum(w))/(8*b)]*(8*b)
        assert sum(w) == 1 and all(x <= y for x, y in zip(w, cap))
        assert sum((1+z*z)*x for z, x in zip(s, w)) <= Q(9, 8)
        # Unit fillers are interchangeable. For unit misses the optimum
        # saturates every shared hit, regardless of the competitor's query.
        for k in range(b+1):
            for shared in combinations(range(4*b), k):
                rival = -1+sum(cap[i]*(scores[i]+1) for i in shared)
                assert dot(scores, w)-rival >= Q(7, 4)
                count += 1
    # A single distant, deeper hit wins raw-score ranking but not
    # cap-times-score ranking. The unsaturated common hit then dominates.
    h, tiny = 2**100, Q(1, 8*(1+2**200))
    raw_by_depth = 2*h*tiny + (1-tiny)
    rival = Q(h, 8)-Q(7, 8)
    assert raw_by_depth < rival
    print(f"weighted saturation: {count} rival supports PASS; depth-only fails")


def sphere(t):
    # A rational point on the graph of the upper unit cap.
    s = sq(t)
    x = mul(2/(1+s), t)
    z = (1-s)/(1+s)
    assert z > 0 and sq(x)+z*z == 1
    return x, z


def lift(t0, r, d, loc):
    xi, S0 = sphere(t0)
    x, S = sphere(sub(t0, mul(d/(2*r), loc)))
    u = mul(r, sub(xi, x))
    p0, p = mul(-1/S0, xi), mul(-1/S, x)
    P = mul(r/d, sub(p, p0))
    L = (S-S0+dot(p, u)/r)/d**2
    # Direct derivative of sqrt(r^2-|r xi-u|^2)-r S0 at fixed xi.
    assert L == ((1-dot(xi, x))/S-S0)/d**2
    assert (d*d*L-dot(xi, p)+S0)**2 == 1+sq(p)
    s2 = sq(u)/d**2
    assert s2 <= sq(P) <= 2*s2 and s2/10 <= L <= s2
    return P+(L,), 1/(1+s2)


def triangles():
    count = 0
    zero = Q(0), Q(0)
    x, y = (Q(1), Q(0)), (Q(0), Q(1))
    diagonal = Q(3, 5), Q(4, 5)
    for k, t0, r, axis, sign in product(
            (1, 4, 32, 100, 240), (zero, mul(Q(1, 8192), diagonal)),
            (Q(1), Q(5, 4), Q(2)), (x, diagonal, y), (-1, 1)):
        d = Q(1, 2**(16+k))
        def group(c, direction):
            return [lift(t0, r, d, mul(c+v, direction))
                    for v in (Q(-1, 128), Q(0), Q(1, 128))]
        g1, g2, g3 = group(0, x), group(1, x), group(sign*2**k, axis)
        A, B = [mean([T for T, _ in g]) for g in (g1, g2)]
        # Differences of the three normalized completions in (5).
        ab = sub(B, A)
        ac = mean([mul(a, sub(T, A)) for T, a in g3])
        assert sq(ab[:2]) >= Q(1, 2)
        assert Q(1, 512) <= wedge2(ab, ac) <= 4
        # Check the moment and cap for all three probability choices.
        alpha = [a for _, a in g1+g2+g3]
        th = [Q(1, 3)]*3
        z = [Q(0)]*3
        far = [a/3 for _, a in g3]
        mixed = [(1-sum(far))/3]*3+z+far
        for w in (th+z+z, z+th+z, mixed):
            assert sum(w) == 1 and sum(v/a for v, a in zip(w, alpha)) <= 4
            assert all(v <= a/(8*Q(1, 10)) for v, a in zip(w, alpha))
        assert sub(tuple(dot(mixed, col) for col in zip(
            *(T for T, _ in g1+g2+g3))), A) == ac
        if k >= 32:
            assert sq(ac[:2]) < Q(1, 2**(2*k-3)) and ac[2] >= Q(1, 10)
            assert sum(far) <= Q(2, 2**(2*k))
            # Uniform mass on the third group would violate localization.
            assert sum(v/a for v, a in zip(z+z+th, alpha)) > 2**(2*k-1)
        count += 1
    print(f"rational cap triangles: {count} PASS; offsets through 2^240")


def scales():
    # Exact tails for the summable cost using log2(2j) <= j.
    charge = Q(0)
    increments = Q(1, 16)
    for j in range(1, 257):
        increments += Q(1, 16*j*j)
        assert increments < Q(1, 4) and 2*j <= 2**j
        charge += Q(j**3, 2**j)
        assert charge + Q(j**3+6*j*j+18*j+26, 2**j) == 26
    checks = 0
    for h, u, q in product(range(0, 61, 3), repeat=3):
        if u > h+1:
            continue
        H, U, Q0 = Q(2**h), Q(2**u), Q(2**q)
        delta2 = min(1, max(1/U, H/Q0**2))
        assert U*delta2 <= max(1, U*H/Q0**2)
        if delta2 < 1:
            assert H/delta2 <= Q0**2 and H*delta2 >= Q(1, 2)
        checks += 1
    print(f"scale budgets: {checks} PASS; cubic repair sum = 26")
    h, j, w = Q(22-9, 10), Q(22-18, 10), Q(22-15, 10)
    assert (h+max(j, w))/2 == 1
    print(f"endpoint powers H,J,W = {h},{j},{w}; E power 1")


if __name__ == "__main__":
    saturation()
    triangles()
    scales()
