"""An exact lower witness for H_N, 11 <= N <= 15. Standard library only.

A ball (d, x, y, z, m) has center (x, y, z)/d and squared radius m/d^2.
All final tests are strict integer comparisons on the entire sample.
"""

from itertools import combinations

POINTS = (
    (22, -7, -19), (-19, 5, 2), (-8, -26, 31), (21, 6, 15), (15, -11, -16),
    (4, -16, 5), (36, 4, 27), (2, 7, 4), (-9, 10, 1), (5, 7, 7),
    (-35, 25, -16), (15, 6, 12), (7, -14, -4), (23, -9, -35), (8, -5, 5),
)
MATCHING = ((0, 2, 4), (1, 3, 6), (5, 7, 14), (8, 9, 11), (10, 12, 13))

# A separate example showing that a single missed four-set can be forced.
TIGHT = (
    (18, 11, -14), (1, -4, -3), (-8, -5, -9), (5, 17, 14), (15, 15, -7),
    (-18, -16, -17), (13, 9, -11), (-11, -11, -9), (5, -14, 11),
    (-16, -14, -15), (3, 0, 9),
)
FOUR = (3, 6, 8, 9)
# In the same order as combinations(FOUR, 3). The positive support is
# contained in that triple, the negative support lies outside FOUR.
OBSTRUCTIONS = (
    {0: -2334, 3: 956, 6: 3052, 8: 1289, 10: -2963},
    {0: -27, 2: -47, 3: 5, 6: 41, 9: 28},
    {1: -11, 5: -265, 7: -140, 8: 17, 9: 399},
    {0: -2330, 1: -3099, 6: 3880, 8: 923, 9: 626},
)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def dot(a, b):
    return sum(u*v for u, v in zip(a, b))


def sub(a, b):
    return tuple(u-v for u, v in zip(a, b))


def cross(a, b):
    x, y, z = a
    u, v, w = b
    return y*w-z*v, z*u-x*w, x*v-y*u


def trace(ball, points):
    d, x, y, z, m = ball
    require(d > 0 and m > 0, "invalid ball")
    power = [(d*u-x)**2 + (d*v-y)**2 + (d*w-z)**2 - m for u, v, w in points]
    require(0 not in power, "a point is on the sphere")
    return tuple(i for i, t in enumerate(power) if t < 0)


def witnesses(points, size):
    """Generate strict rational balls. Completeness is unnecessary for lower bounds."""
    norm = [dot(p, p) for p in points]
    balls = {}
    for indices in combinations(range(len(points)), 4):
        origin = points[indices[0]]
        u, v, w = (sub(points[i], origin) for i in indices[1:])
        columns = cross(v, w), cross(w, u), cross(u, v)
        det = dot(u, columns[0])
        if not det:
            continue
        den = abs(det)

        def interpolate(values):
            # The returned affine form has value den*values[j] on vertex j.
            coeff = tuple(sum((values[j+1] - values[0])*col[k]
                              for j, col in enumerate(columns)) for k in range(3))
            if det < 0:
                coeff = tuple(-x for x in coeff)
            return coeff, den*values[0] - dot(coeff, origin)

        b, c = interpolate([norm[i] for i in indices])
        power = [den*q - dot(b, p) - c for p, q in zip(points, norm)]
        if power.count(0) != 4:
            continue
        inside = tuple(i for i, t in enumerate(power) if t < 0)
        if not 0 <= size - len(inside) <= 4:
            continue
        for part in combinations(indices, size - len(inside)):
            target = tuple(sorted(inside + part))
            if target in balls:
                continue
            # K * power - L keeps every nonzero sign and breaks the four ties.
            l, h = interpolate([1 if i in part else -1 for i in indices])
            k = 1 + max(abs(dot(l, p) + h) for p in points)
            center = tuple(k*x + t for x, t in zip(b, l))
            d = 2*k*den
            m = dot(center, center) + 2*d*(k*c + h)
            ball = (d, *center, m)
            require(trace(ball, points) == target, f"incorrect trace {target}")
            balls[target] = ball
    return balls


def verify_unique_net():
    require(len(set(TIGHT)) == len(TIGHT) == 11, "expected 11 distinct points")
    balls = witnesses(TIGHT, 3)
    free = [q for q in combinations(range(11), 4)
            if not any(t in balls for t in combinations(q, 3))]
    require(free == [FOUR], "unexpected uncovered four-sets")
    for t, weights in zip(combinations(FOUR, 3), OBSTRUCTIONS, strict=True):
        require(all(i in t if w > 0 else i not in FOUR for i, w in weights.items()),
                "obstruction has incorrect signs")
        require(sum(weights.values()) == 0, "nonzero coefficient sum")
        for j in range(3):
            require(sum(w*TIGHT[i][j] for i, w in weights.items()) == 0,
                    "nonzero coordinate sum")
        require(sum(w*dot(TIGHT[i], TIGHT[i]) for i, w in weights.items()) > 0,
                "nonpositive quadratic sum")
    print(f"11-point example: {len(balls)} triples, unique free four-set {FOUR}")


def main():
    require(len(set(POINTS)) == len(POINTS) == 15, "expected 15 distinct points")
    balls = witnesses(POINTS, 3)
    for n in range(11, 16):
        # Restrict the same 15-point certificate, without adding new traces.
        sample = POINTS[:n]
        triples = {trace(b, sample) for b in balls.values()}
        triples = {t for t in triples if len(t) == 3}
        count = 0
        for five in combinations(range(n), 5):
            require(any(t in triples for t in combinations(five, 3)), f"uncovered: {five}")
            count += 1
        print(f"N={n}: {len(triples)} certified triples cover all {count} five-sets; H_{n} >= {n-4}")
    require(sorted(i for t in MATCHING for i in t) == list(range(15)), "not a partition")
    require(all(t in balls for t in MATCHING), "missing matching triple")
    print("Five disjoint triples and uniform weights 1/3 give fractional optimum 5.")
    verify_unique_net()


if __name__ == "__main__":
    main()
