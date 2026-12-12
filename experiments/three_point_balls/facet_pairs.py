"""Exact lower-support checks for notes 87/88 and 95, on a two-digit subtable.

The alphabet sizes model the limiting separations. Only the listed
letters and leaves are instantiated. The Lean lemma applies from the
lower-support step onward.
"""

from fractions import Fraction as Q
from itertools import product
from math import lcm

from lower import require

E = Q(1, 16)
ZERO = {(): (Q(0), Q(0), Q(0))}


def alphabet(bits):
    """Retain immediate neighbors of requested positions and both extremes."""
    k, h = 2**bits, 2**(bits-1)
    a, b = h-5*(k//256), h-7*(k//256)
    keep = (1, b-1, b, b+1, a-1, a, a+1, h-1, h, h+1, k)
    return k, h, a, b, keep, Q(1, 2**(3*bits//4))


def key(level, own, other, target, x, err):
    k, h, _, _, _, omega = level
    D = (h-target-E*x+err)/(1-omega*(own+other)/2)
    # Round onto the equal-cell midpoint grid in [k/64,k/32].
    D = (int(2**72*D)+Q(1, 2))/2**72
    require(k//64 < D < k//32, "key outside the allowed interval")
    return D


def leaf(level, log_ratio, branch, child):
    k, h, _, _, keep, omega = level
    origin = base = child[keep[0]][0]
    out = {}
    for rank, g in enumerate(keep, 1):
        T = 2**(rank*log_ratio)
        old_base, sites = child[g]
        require(old_base == origin, "leaf parameter depends on word")
        sign, u, w, D = branch if g == h else (1, Q(0), Q(0), Q(3*k, 128))
        base -= sign*T*(Q(1, 2)+omega*u)
        C = D + 2*E/omega - 2*E*(u+w)
        B = -2*D + 2*E*(u+w) - C
        for word, (x, lin, const) in sites.items():
            X = g+E*x
            L = sign*T*(-D**2-D/4+E*x*B) + E**2*lin
            A = T**2*(D/4+E*x*C) + E**2*const
            out[(g,)+word] = X/(k+1), L/(k+1)**2, A/(k+1)**2
    return base, out


def check(site, other, pairs):
    base, data = site
    t = other[0] - base
    points = {word: (x, (x*x*t+L)*t+A) for word, (x, L, A) in data.items()}
    # Scale both axes to integers once and test the signed area.
    dx = lcm(*(x.denominator for x, _ in points.values()))
    dy = lcm(*(y.denominator for _, y in points.values()))
    P = {w: (int(x*dx), int(y*dy)) for w, (x, y) in points.items()}
    for a, b in pairs:
        x, y = P[a]
        u, v = P[b]
        require(x < u, "edge order")
        for w, (X, Y) in P.items():
            area = (u-x)*(Y-y)-(v-y)*(X-x)
            require(area == 0 if w == a or w == b else area > 0, (a, b, w))
    return len(P)*len(pairs)


def verify(shifted):
    top, bottom = alphabet(176), alphabet(24)
    _, h, a, b, prefixes, _ = top
    _, g, c, d, tails, _ = bottom
    roots = dict.fromkeys(tails, (Q(0), ZERO))
    inner = []
    targets = {}
    for side, sign in enumerate((1, -1)):
        u, v = (Q(1, 4), Q(3, 4)) if shifted else (Q(0), Q(0))
        if side:
            u, v = v, u
        row = {}
        for index, p in enumerate(prefixes):
            target = (c, d)[(side + index*shifted) % 2]
            targets[side, p] = target
            D = key(bottom, u, v, target, Q(0), Q(sign, 2**14))
            row[p] = leaf(bottom, 80, (sign, u, v, D), roots)
        inner.append(row)
    _, example = inner[0][prefixes[0]]
    xpos = {j: example[(j,)][0] for j in tails}
    sigma = Q(1, 2**38)
    require(100*sigma < E*min(xpos[j]-xpos[i] for i, j in zip(tails, tails[1:])),
            "suffix spacing")
    total, edges = 0, 0
    # An odd number of cells lets the zero suffix use its central position.
    shift = Q(2**189, 2**190+1)*sigma
    for r, sign in product(range(len(tails)), (-1, 1)):
        left, right = tails[r], tails[-1-r]
        low, high = tails[(r+3) % len(tails)], tails[(2*r+1) % len(tails)]
        # 'own' is the position used for the opposite endpoint.
        if shifted:
            u, v = Q(17+r, 64), Q(49-r, 64)
            w_l, w_r = v-xpos[left]+sign*shift, u-xpos[right]-sign*shift
        else:
            u, v = xpos[right]+sign*shift, xpos[left]-sign*shift
            w_l = w_r = Q(0)
        L = key(top, u, v, a, xpos[low], sign*sigma)
        R = key(top, v, u, b, xpos[high], -sign*sigma)
        group_l = [leaf(top, 1300, (1, u, w_l, L), f) for f in inner]
        group_r = [leaf(top, 1300, (-1, v, w_r, R), f) for f in inner]
        for group in (group_l, group_r):
            for f, f2 in ((0, 1), (1, 0)):
                pairs = [((p, targets[f, p]), (p, g)) for p in prefixes]
                total += check(group[f], group[f2], pairs)
                edges += len(pairs)
        for i, j in product(group_l, group_r):
            total += check(i, j, [((a, low), (h, left))])
            total += check(j, i, [((b, high), (h, right))])
            edges += 2
    print(f"shifted={shifted}: lower edges: {edges}, exact signed areas: {total}")


if __name__ == "__main__":
    verify(False)
    verify(True)
