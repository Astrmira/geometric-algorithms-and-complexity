"""Small exact switch networks for notes 99 and 101, including Euclidean traces."""

from collections import Counter
from fractions import Fraction as Q
from itertools import accumulate, product
from operator import mul
from random import Random

from grid_corners import check_ball, circle, clear
from lower import dot, require


def switch(state, sizes, p, permutation):
    step, end = sizes[p:p+2]
    out, lines = state.copy(), []
    for base, low in product(range(0, sizes[-1], end), range(step)):
        indices = range(base+low, base+end, step)
        line = [state[i] for i in indices]
        require(line == sorted(line), "input order")
        lines.append(line)
        for i, v in zip(indices, permutation(line), strict=True):
            out[i] = v
    return out, lines


def check_law():
    sizes = [1, 2, 4, 8]
    counts = [Counter() for _ in range(4)]
    for mask in range(256):
        bits = iter((mask >> i) & 1 for i in range(8))
        state = list(range(8))
        for p in range(2):
            state, _ = switch(state, sizes, p, lambda a: a[::-1] if next(bits) else a)
        for j, c in enumerate(counts):
            c[state[j], state[j+4]] += 1
    for c in counts:
        require(c == Counter({(a, b): 16 for a in range(4) for b in range(4, 8)}),
                "two incoming positions are not independent uniform samples")


def depth(lines, mask):
    score = {v: 0 for v in range(mask.bit_length()) if mask >> v & 1}
    for line in lines:
        best = -1
        last = -1
        for v in line:
            if v in score:
                old = score[v]
                score[v] = max(old, best+1)
                best = max(best, old)
                require(score[v] >= last, "unsorted scores")
                last = score[v]
    return 1+max(score.values(), default=-1)


def free_depth(lines, mask):
    score = [0] * (1 + max(max(line) for line in lines))
    for x, y in lines:
        u, v = score[x], score[y]
        score[x] = max(u, v)
        if mask >> y & 1:
            score[y] = max(v, u+1)
    return max(score)


def verify(bases, omit_start=False):
    sizes = list(accumulate(bases, mul, initial=1))
    radii = list(accumulate((2*m-1 for m in bases), mul, initial=1))
    D, n = 64*max(bases), sizes[-1]
    rnd = Random(n+sum(bases))
    lines, states = [], [list(range(n))]
    for p in range(len(bases)):
        row, batch = switch(states[-1], sizes, p, lambda a: rnd.sample(a, len(a)))
        states.append(row)
        lines += batch
    w, angle, sites, positions, par = {}, {}, {}, {}, {}
    tau, lam = Q(1, 4), Q(1, D**(16*radii[-1]))
    for h, v in enumerate(states[-1]):
        A = sum((v//s % m)*r for s, m, r in zip(sizes, bases, radii))
        w[v] = Q(1, D**(4*(1+A)))
        angle[h] = sum(Q(h//s % m, D**r) for s, m, r in zip(sizes, bases, radii))
        x, y = circle(w[v])[1], 1+angle[h]
        positions[v] = x, y
        sites[v] = clear((x, *circle(angle[h])))
        par[v] = clear((2*tau**2*lam*x, 2*tau*lam*y, 2*tau**2*lam**2*y*y))

    paths, monotone = set(), set()
    for a, t in product(range(n), repeat=2):
        route = [row[a-a%s+t%s] for row, s in zip(states, sizes, strict=True)]
        expected = {v for v in route if v >= a+int(omit_start)}
        trace = sum(1 << v for v in expected)
        paths.add(trace)
        if all(i <= j for i, j in zip(route, route[1:])):
            monotone.add(trace)

        u = w[a]/8 if omit_start else w[a]
        A, B = circle(u)[1], 1+angle[t]
        for i, (x, y) in positions.items():
            power = (x/A-1)**2+(y/B-1)**2-1
            require(power < 0 if i in expected else power > 0, "ellipse sign")

        rho = 2*u**2/(1+u**2)
        C = A, *(rho*u for u in circle(angle[t]))
        require(dot(C, C) < 1, "common point")
        check_ball(sites, C, Q(1), expected)

        C = 2*tau**2*lam*A, 2*tau**3*lam*A*A/B, 1-(tau*A/B)**2
        r2 = dot(C[1:], C[1:])
        require((1-tau*tau)**2 < r2 < 1 and C[0]**2+1 < 2*C[2], "radius")
        check_ball(par, C, r2, expected)

    masks = range(1 << n) if n <= 16 else [rnd.randrange(1 << n) for _ in range(2000)]
    for mask in masks:
        options = paths if omit_start else monotone
        wanted = max((p.bit_count() for p in options if p & mask == p), default=0)
        got = free_depth(lines, mask) if omit_start else depth(lines, mask)
        require(got == wanted, "dynamic path length")
    print(f"{bases}, omit start={omit_start}: {len(paths)} traces, {len(monotone)} increasing, "
          f"{3*n**3} signs, {len(masks)} subset checks")


if __name__ == "__main__":
    check_law()
    for radices in ((2, 2, 2), (3, 2, 2), (2, 2, 2, 2), (3, 3, 2)):
        verify(radices)
