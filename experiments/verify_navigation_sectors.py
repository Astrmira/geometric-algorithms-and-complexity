"""Exact arithmetic for the eight directions and the coordinate map in note 56.

All geometric checks use the integer sites with the common scale applied.
Only small tables are expanded. The large dimension bounds use rational powers.
"""

from collections import Counter
from fractions import Fraction as F
from itertools import product


def require(property_, description):
    if not property_:
        raise ArithmeticError(description)


def dot(x, y):
    return sum(a*b for a, b in zip(x, y, strict=True))


def rot(r):
    return -r[1], r[0]


def directions():
    r = [(29, 0), (20, 21)]
    for _ in range(3):
        r.extend((rot(r[-2]), rot(r[-1])))
    return tuple(r)


DIR = directions()


def moment_ratio():
    law = Counter({-29: 1, -21: 1, -20: 1, 0: 2, 20: 1, 21: 1, 29: 1})
    for v in DIR:
        require(dot(v, v) == 29**2, "unit vector")
        require(all(dot(v, w) % 29 == 0 for w in DIR), "rational dot")
        require(Counter(dot(v, w)//29 for w in DIR) == law, "wrong cap law")
    base = F(101, 99)
    D = sum(c*base**(2*j) for j, c in law.items()) / 8
    C = base**29/D
    require(base**58 < 4, "Chernoff prefactor")
    require(C > F(130769, 100000), "ratio lower bound")
    require(130769**50000 > (100000**50000 << 19351), "log2(C) > 0.38702")
    distribution = Counter({0: 1})
    for b in range(1, 13):
        nxt = Counter()
        for z, c in distribution.items():
            for i, m in law.items():
                nxt[z+i] += c*m
        distribution = nxt
        total = sum(c for z, c in distribution.items() if 8*z > 116*b-29)
        require(total*C**b < 2*8**b, "exact convolution tail")
    return C


def octal(x):
    return int(format(x, "b"), 8)


def angular(g, t, b, D):
    a, c = DIR[g]
    y = F(octal(t), b*D*D)
    z = 1-y*y/2
    return (a*z-c*y)/29, (c*z+a*y)/29


def rectangles(k):
    n = 1 << k
    return [(i, u, w) for i in range(1, k+1)
            for u in range(0, n, 2 << i)
            for w in range(0, n, 2 << (k-i))]


def match(rect, s, t, k):
    i, u, w = rect
    return u <= s < u+(1 << i) and w <= t < w+(1 << (k-i))


def scaled(point, b, D):
    multiplier = 116*b*b*D**5
    x = [F(z)*multiplier for z in point]
    require(all(z.denominator == 1 for z in x), "common scale")
    return tuple(int(z) for z in x)


def label(slot, g, rect, b, D):
    rho = F(1, b*D)
    i, u, w = rect
    h = rho/(8**i)
    U = F(8**i, D)
    z = (h/U)**2
    X = F(octal(u), D)
    data = [(-1+h*h/4-z*X*X)/rho, 2*z*X/rho, -z/rho]+[0]*(2*b)
    data[3+2*slot:5+2*slot] = angular(g, w, b, D)
    return scaled(data, b, D)


def query(s, word, b, D):
    rho = F(1, b*D)
    B = 16*b**4*D**6
    X = F(octal(s), D)
    data = [rho, rho*X, rho*X*X]
    for g, t in word:
        data.extend(angular(g, t, b, D))
    return scaled([B*z for z in data], b, D)


def geometry(b, k):
    D, n = 8**k, 1 << k
    P = {(j, g, r): label(j, g, r, b, D)
         for j in range(b) for g in range(8) for r in rectangles(k)}
    Q = {(s, w): query(s, w, b, D) for s in range(0, n, 2)
         for w in product(product(range(8), range(n)), repeat=b)}
    require(len(P) == 2*b*(k+1)*n, "label count")
    require(len(set(P.values()) | set(Q.values())) == len(P)+len(Q), "duplicate")
    checks = 0
    for (j, g, r), u in P.items():
        uu = dot(u, u)
        for v in P.values():
            require(2*dot(u, v) > uu, "labels must form a clique")
            checks += 1
        for (s, word), v in Q.items():
            val = 2*dot(u, v)
            g1, t = word[j]
            require((val > uu) == (g == g1 and match(r, s, t, k)), "grid mismatch")
            require(val != uu and val < dot(v, v), "strictness or reverse coverage")
            checks += 2
    # Evaluate all target directions against representatives of every sector word.
    for sect in product(range(8), repeat=b):
        u = Q[0, tuple((a, n-1) for a in sect)]
        uu = dot(u, u)
        for (_, word), v in Q.items():
            corr = sum(dot(DIR[a], DIR[z[0]]) for a, z in zip(sect, word, strict=True))
            if 2*dot(u, v) >= uu:
                require(2*D*corr > (D*b-2)*29**2, "cap containment")
            checks += 1
    print(f"b={b} k={k}: {len(P)} labels, {len(Q)} query sites, {checks} checks")


def routes(k):
    n = 1 << k
    cells = rectangles(k)
    require(len(cells) == (k+1)*n//4, "one sector")
    rows = [[sum((1 << z) for z, r in enumerate(cells) if match(r, s, t, k))
             for t in range(n)] for s in range(0, n, 2)]
    for skip in range(1 << len(cells)):
        score = sum(max(x.bit_count() for x in row if not (skip & x)) for row in rows)
        require(score >= len(cells)-skip.bit_count(), "path lower bound")
    print(f"k={k}: checked all {1 << len(cells)} selections in one sector")


if __name__ == "__main__":
    C = moment_ratio()
    for b, k in ((24, 1), (48, 7), (64, 12), (80, 17), (100, 24), (128, 34), (240, 75)):
        require(C**b >= (8 << k)*b*k, "finite cap budget")
        print(f"d={2*b+3}, k={k}, gap at least {F(b*(k+1), 8)}")
    for depth in range(1, 4):
        routes(depth)
    for slots, depth in ((1, 3), (2, 2)):
        geometry(slots, depth)
