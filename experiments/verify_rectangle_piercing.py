"""Exact finite checks for the rectangle estimates in research note 53.

No floating-point arithmetic or external packages. Intervals are closed,
with all endpoints distinct in each coordinate. Signs +1 and -1 refer
to vertical and horizontal spanning, respectively.
"""

from fractions import Fraction as Q
from itertools import combinations
from math import factorial


def require(ok, msg):
    if not ok:
        raise ArithmeticError(msg)


def meet(r, t):
    return not (r[1] < t[0] or t[1] < r[0] or r[3] < t[2] or t[3] < r[2])


def relation(r, t):
    """Return the span direction, and whether this is a proper crossing."""
    if not meet(r, t):
        return 0, False
    if r[2] < t[2] and t[3] < r[3]:
        require(not (r[0] < t[0] and t[1] < r[1]), "containment")
        return 1, t[0] < r[0] and r[1] < t[1]
    if r[0] < t[0] and t[1] < r[1]:
        return -1, t[2] < r[2] and r[3] < t[3]
    return 0, False


def maxmask(rows):
    """All maximal overlaps occur at some pair of lower endpoint coordinates."""
    xs = [sum(1 << i for i, r in enumerate(rows) if r[0] <= p[0] <= r[1]) for p in rows]
    ys = [sum(1 << i for i, r in enumerate(rows) if r[2] <= p[2] <= r[3]) for p in rows]
    return set(x & y for x in xs for y in ys)


def mark(s, group, need):
    if len(group) < need:
        return None
    for x in sorted({max(s[0], q[0]) for q in group if meet(s, q)}):
        active = [q for q in group if q[0] <= x <= q[1]]
        top = sorted(q[2] for q in active if q[3] >= s[3])
        bottom = sorted(q[3] for q in active if q[2] <= s[2])
        if min(len(top), len(bottom)) >= need:
            y = max(top[need-1], s[2])
            if y <= min(bottom[-need], s[3]):
                return y
    return None


def verify(rows):
    n = len(rows)
    require(len(set(rows)) == n, "copies")
    for k in (0, 2):
        require(len({x for r in rows for x in r[k:k+2]}) == 2*n, "tied endpoints")
        require(all(r[k] < r[k+1] for r in rows), "degenerate interval")
    masks = maxmask(rows)
    D = max(map(int.bit_count, masks))
    require(D >= 4, "small depth")
    scales = [1 << i for i in range((D-1).bit_length(), -1, -1)]
    N = scales[0]
    rel = {(s, t): relation(s, t) for s in rows for t in rows}

    # Binary labels and a maximizing horizontal witness at each rectangle.
    label, witness = {}, {}
    for t in sorted(rows, key=lambda z: z[2]-z[3]):
        span = [s for s in rows if rel[s, t][0] == 1]
        def search(x):
            here = [label[s] for s in span if s[0] <= x <= s[1]]
            a, b = 0, N
            while b > a+1:
                mid = (a+b)//2
                if sum(h < mid for h in here) >= mid:
                    a = mid
                else:
                    b = mid
            return a
        label[t], witness[t] = max((search(x), x) for x in
                                   [t[0]]+[max(t[0], r[0]) for r in span])
        require(label[t] < D, "label range")
    for (s, t), (d, cross) in rel.items():
        if cross:
            require(d*(label[t]-label[s]) > 0, "crossing direction")
        if cross and d == 1:
            x = witness[s]
            for w in scales:
                if label[t]//w <= label[s]//w+1:
                    total = sum(rel[r, t][0] == 1 and r[0] <= x <= r[1] and
                                label[r]//w == label[s]//w for r in rows)
                    require(total < 2*w, "witness count")

    live, end, marks = {}, {}, {}
    for w in scales:
        active = live[w] = [s for s in rows if s not in end]
        for v in {label[s] for s in active}:
            for band, limit in ((lambda a: a//w == v//w, 16*w),
                                (lambda a: v <= a <= v+2*w, 32*w)):
                subset = sum(1 << i for i, r in enumerate(rows) if r in active and band(label[r]))
                require(all((p & subset).bit_count() <= limit for p in masks), "local depth")
        for s in active:
            if w == 1:
                end[s] = w
                continue
            group = [t for t in active if label[t]//w == label[s]//w]
            y = mark(s, group, 4*w)
            if y is not None:
                end[s], marks[s] = w, y

    # A portion is (rectangle, scale, sign, mass, marked height or None).
    portions, narrow, remaining = [], {}, {s: Q(1) for s in rows}
    new = {1: 0, -1: 0}
    for w in scales:
        current = []
        for t in live[w]:
            rho = remaining[t]
            for d in (1, -1):
                a = rho*narrow.get((8*w, t, d), 0)/(192*8*w)
                if a:
                    current.append((t, w, d, a, None))
                    remaining[t] -= a
                    new[d] += 1
            require(remaining[t] >= 0, "overspend")
            if end[t] == w and remaining[t]:
                current.append((t, w, 1, remaining[t], marks.get(t)))
                remaining[t] = Q(0)
        for t in live[w]:
            L = crossing = Q(0)
            for d in (1, -1):
                narrow[w, t, d] = Q(0)
            for s, _, e, a, y in current:
                diff = e*(label[t]-label[s])
                d, cross = rel[s, t]
                if not d or not 0 < diff < w:
                    continue
                if d == 1 and y is not None and t[2] <= y <= t[3]:
                    continue
                L += a
                if cross:
                    crossing += a
                if 3*w <= 16*diff <= 9*w:
                    narrow[w, t, d] += a
            require(L <= 192*w and crossing <= 128*w, "directional sums")
        portions.extend(current)
    require(not any(remaining.values()) and sum(p[3] for p in portions) == n, "mass")

    # Integrate over the full t interval, with a cut at every eligibility endpoint.
    windows = []
    for s, w, e, a, y in portions:
        l, r = sorted((label[s]+e*Q(w, 4), label[s]+e*Q(w, 2)))
        require(-Q(D, 8) <= l < r <= Q(9*D, 8), "window")
        windows.append((l, r, s, a/w))
    endpoints = sorted({x for v in windows for x in v[:2]})
    Z = J = Q(0)
    for l, r in zip(endpoints, endpoints[1:]):
        prob = {}
        for low, high, s, p in windows:
            if low <= l and r <= high:
                prob[s] = prob.get(s, 0)+p
        require(all(0 < p <= 1 for p in prob.values()), "probability")
        weight = (r-l)*4/(5*D)
        Z += weight*sum(prob.values())
        J += weight*sum(prob[s]*prob[t] for s, t in combinations(prob, 2) if meet(s, t))
    require(Z == Q(n, 5*D) and J <= 896*Z, "sampling")
    print(f"n={n}, depth={D}, marked={len(marks)}, "
          f"new (+,-)=({new[1]},{new[-1]}), E[Z]={Z}, E[J]={J}")
    return new


def family():
    # A large translated clique, two vertical spanners, and a short end piece.
    # The four leftmost members occur in the middle of the vertical ordering.
    ranks = list(range(38, 42))+list(range(38))+list(range(42, 80))
    return [(10*i, 5000+10*i, 10*j, 4000+10*j) for i, j in enumerate(ranks)] + [
        (1501, 2501, -200, 5200), (1601, 2601, -100, 5300), (-7, 34, 3001, 3003),
        (3101, 3501, 4201, 4901)] + [
        (3201+10*i, 3301+10*i, 4101+10*i, 5001+10*i) for i in range(4)]


if __name__ == "__main__":
    rows = family()
    active = verify(rows)
    require(min(active.values()) > 0, "both sign transfers should occur")
    verify([(y, Y, x, X) for x, X, y, Y in rows])
    verify([(x, X, -Y, -y) for x, X, y, Y in rows])
    require(5*(1+2*(6*32+128+2*192+192)) == 8965, "packing factor")
    x = Q(70*15, 64)-1
    bound = sum(x**i/factorial(i) for i in range(37))
    require(bound**4 > 24*(8965*240)**4, "exponential tail")
    require(70+Q(1, 20)+Q(74, 20) <= 74, "rounding")
    print("verified constants for the fractional bound and weak net")
