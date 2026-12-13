"""Finite integer witnesses for normalized hitting numbers. See note 43."""

from itertools import combinations

from lower import cross, dot, require, sub, trace, witnesses


SAMPLE_17 = (
    (438, 376, 379), (334, -239, 284), (456, 392, -561), (150, 223, -157),
    (627, 497, 582), (267, 269, -330), (-121, -329, 173), (136, -35, 241),
    (-712, 103, 528), (335, -216, 261), (87, 15, 232), (-341, 57, -385),
    (-653, 310, 601), (-36, 147, 242), (285, 292, -367), (543, -488, 474),
    (-624, -7, -589),
)

SAMPLE_19 = (
    (210, -121, 141), (-410, 162, 242), (53, 25, 140), (-334, -29, 84),
    (230, 215, 477), (159, 173, -209), (202, 153, 500), (-70, -147, 32),
    (60, 18, 184), (273, 269, -310), (124, 155, -183), (-403, -238, -73),
    (-363, -212, -70), (224, -139, 163), (142, 158, -200), (322, -365, 380),
    (170, 197, -242), (-46, 83, -200), (-15, 132, 186),
)
EXCEPTION = (3, 4, 13, 14, 17)
CAP_4 = (9, 11, 12, 15)
CAP_7 = (5, 7, 9, 11, 12, 15, 16)
ROTATION = ((219, -528, -484), (528, 461, -264), (484, -264, 507))


HIT_17 = (0, 2, 7, 8, 11, 15)
HIT_19 = (1, 8, 9, 11, 14, 15)

# Each pair is (integer multiplicity, local trace encoded by a bit mask).
DUAL_17 = (
    (4, 34502), (2, 86293), (1, 33683), (1, 9877), (1, 116834),
    (1, 22809), (1, 35554), (2, 92456), (1, 96296), (1, 80200), (2, 13369),
)
DUAL_19 = (
    (9, 138379), (9, 263541), (23, 263006), (7, 369233), (2, 217761),
    (14, 260224), (6, 126496), (2, 329330), (2, 146569), (7, 154666),
    (7, 295386), (3, 61829), (7, 222245), (2, 129153), (1, 192673), (6, 156965),
)
T = 2**20


def rotate(p):
    return tuple(sum(a*b for a, b in zip(row, p)) for row in ROTATION)


def small_nets(n, size, balls):
    """All hitting sets of the indicated size, over the supplied traces."""
    masks = [sum(1 << i for i in t) for t in balls]
    out = []
    for subset in combinations(range(n), size):
        mask = sum(1 << i for i in subset)
        if all(mask & t for t in masks):
            out.append(subset)
    return out


def check_dual(balls, weights, n, denominator, extra=()):
    load = [0]*n
    for amount, bits in weights:
        edge = tuple(i for i in range(n) if bits & (1 << i))
        require(amount > 0 and edge in balls, "dual uses an unavailable ball")
        for i in edge:
            load[i] += amount
    # For each 19-point group, use its singleton bridge at weight 8/48.
    for i in extra:
        load[i] += 8
    require(load == [denominator]*n, "dual is not a fractional partition")


def check_local_upper(base, balls, hit, cap):
    """General position, completeness of local traces, and halfspace bound."""
    require(len(set(hit)) == 6 and all(0 <= i < len(base) for i in hit), "net")
    require(all(set(hit).intersection(t) for t in balls), "unhit local ball")
    for p, q, r in combinations(base, 3):
        normal = cross(sub(q, p), sub(r, p))
        heights = [dot(normal, sub(y, p)) for y in base]
        require(heights.count(0) == 3, "coplanar quadruple")
        # Give the selected boundary points to the outside and the unselected
        # ones to the inside. Both choices occur by an affine perturbation.
        for sign in (-1, 1):
            if any(sign*heights[i] > 0 for i in hit):
                continue
            free = sum(i not in hit and sign*h >= 0 for i, h in enumerate(heights))
            require(free <= cap, "large missed halfspace")
    for p, q, r, s in combinations(base, 4):
        a, b, c = sub(q, p), sub(r, p), sub(s, p)
        cols = cross(b, c), cross(c, a), cross(a, b)
        den = dot(a, cols[0])
        num = tuple(sum(dot(v, v)*w[j] for v, w in zip((a, b, c), cols))
                    for j in range(3))
        require(sum(den*dot(v, v) == dot(num, v) for v in
                    (sub(y, p) for y in base)) == 4, "cospherical quintuple")
    print(f"Local {len(base)}-point net {hit}, empty halfspace size <= {cap}")


def center(i, t):
    return i*i*t**4, i*t**5, i**3*t**3


def multiply(a, b):
    out = [0] * (len(a)+len(b)-1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            out[i+j] += x*y
    return out


def pair_ball(a, b, t, threshold):
    # Power at a cluster center is t^6 times this polynomial, plus threshold*t^6.
    s, p = a+b, a*b
    factor = (p, -s, 1)
    q = multiply(multiply(factor, factor), (t*t+3*s*s-2*p, 2*s, 1))
    require(q[4:] == [t*t, 0, 1], "high coefficients")
    twice = t**6-t*t*q[2], -t*q[1], -t**3*q[3]
    return (2, *twice, sum(c*c for c in twice)-4*t**6*(q[0]+threshold))


def verify_union(base, balls, groups, bridges):
    t = T
    origins = [center(i, t) for i in range(groups)]
    points = [(x+a, y+b, z+c) for a, b, c in origins for x, y, z in base]
    n = len(base)
    if bridges:
        x, y, z = center(groups, t)
        points.append((x+60000, y, z))
    require(len(set(points)) == n*groups+int(bridges), "repeated point")
    for i, (a, b, c) in enumerate(origins):
        for edge, (d, x, y, z, m) in balls.items():
            moved = d, x+d*a, y+d*b, z+d*c, m
            expected = tuple(i*n+j for j in edge)
            require(trace(moved, points) == expected, "unexpected inter-group contact")
    pairs = 0
    if bridges:
        for i, j in combinations(range(groups), 2):
            ball = pair_ball(i, j, t, 58000)
            expected = tuple(k*n+a for k in (i,j) for a in CAP_4)
            require(trace(ball, points) == expected, "incorrect bridge")
            pairs += 1
        for i in range(groups):
            ball = pair_ball(i, groups, t, 44553)
            expected = tuple(i*n+a for a in CAP_7) + (n*groups,)
            require(trace(ball, points) == expected, "incorrect singleton bridge")
            pairs += 1
    print(f"{len(points)} points, {len(balls)*groups} local balls, {pairs} pair balls")


def main():
    a = witnesses(SAMPLE_17, 7)
    require(not small_nets(17, 5, a), "five points hit the 17-point family")
    print(f"N=17, r=7: {len(a)} traces, no five-point net")
    check_local_upper(SAMPLE_17, a, HIT_17, 2)
    check_dual(a, DUAL_17, 17, 7)
    verify_union(SAMPLE_17, a, 3, False)
    base = tuple(map(rotate, SAMPLE_19))
    b = witnesses(base, 8)
    require(not small_nets(19, 4, b), "four points hit the 19-point family")
    require(small_nets(19, 5, b) == [EXCEPTION], "incorrect exceptional net")
    for cut, cap in ((58000, CAP_4), (44553, CAP_7)):
        require(tuple(i for i, p in enumerate(base) if p[0] > cut) == cap, "cap")
    require(not set(CAP_7).intersection(EXCEPTION), "exception hits cap")
    print(f"N=19, r=8: {len(b)} traces, unique five-point net {EXCEPTION}")
    check_local_upper(base, b, HIT_19, 3)
    check_dual(b, DUAL_19, 19, 48, CAP_7)
    require(6*8 == 48 and {11, 15}.issubset(HIT_19), "singleton and endpoints")
    for i, (x, y, z) in enumerate(base):
        if i not in HIT_19:
            require(x+6000 < min(base[11][0], base[15][0]), "horizontal margin")
            require(base[11][2]+14000 < z < base[15][2]-14000, "vertical margin")
    require(all(abs(c) <= 500000 for p in base+SAMPLE_17 for c in p), "size")
    verify_union(base, b, 6, True)
    require(2*8*36 > 5*115, "threshold")


if __name__ == "__main__":
    main()
