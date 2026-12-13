"""Integer checks for the all-threshold construction of note 41."""

from itertools import product


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def stretch(i):
    return int(f"{i:b}", 4)


def norm2(v):
    return sum(a*a for a in v)


def count(k):
    return (k+3) * (1 << k) // 4


def geometry(k):
    n, d = 1 << k, 4**k
    inv_delta = 1024*d**5
    unit = inv_delta*d*d  # common denominator for coordinates
    base = 16*d
    points = {}
    for i in range(k+1):
        h, j = 16**(k-i), 16**i
        for a in range(0, n >> i, 2):
            for b in range(0, 1 << i, 2):
                x, y = stretch(a << i), stretch(b << (k-i))
                num = (3*d*d-9*h*x*x-9*j*y*y, 18*h*x, 18*j*y, -9*j)
                points[i, a, b] = tuple((d*d//h)*c for c in num)
    check(len(set(points.values())) == len(points) == count(k), "labels")
    checks = 0
    for length in range(15*k+1):
        g = base**(15*k-length)
        last = (g-1)//(base-1)  # largest same-prefix suffix
        outside = g-last
        scale, rem = divmod(unit*inv_delta*g*g, 64*d*d)
        check(not rem, "center not integral")
        for s, t in product(range(n), repeat=2):
            x, y = stretch(s), stretch(t)
            center = (scale, scale*x, scale*y, scale*y*y)
            radius2 = norm2(center) - 9*x*x*unit*unit*g*g//(32*d*d)
            check(radius2 > 0, "nonpositive radius")
            for (i, a, b), p in points.items():
                expected = (s >> i, t >> (k-i)) == (a, b)
                dist = sum((u-v)**2 for u, v in zip(center, p, strict=True))
                # Compare extremal distances in the fifth axis, after
                # translating the center in that axis to zero.
                check((dist < radius2) == expected, "minimum inside distance")
                if expected:
                    check(dist+(unit*last)**2 < radius2, "largest allowed distance")
                else:
                    check(dist > radius2, "rejected label")
                if length:
                    check(dist+(unit*outside)**2 > radius2, "wrong prefix accepted")
                checks += 1
    print(f"k={k}: {len(points)} labels, {checks} label/cell/prefix-length checks")


def sampling():
    # Exercise the midpoint rule with small branching, including endpoints
    # on a partition boundary. Empty bins are allowed.
    total = 0
    for n in (1, 2, 3, 7, 10, 27, 101, 971):
        for parents, labels, bits in product((1, 2, 5), (2, 5, 12), (0, 2, 5)):
            bins = parents * labels * (1 << bits)
            leaf = [(2*i+1)*bins//(2*n) for i in range(n)]
            if bins >= n:
                check(len(set(leaf)) == n, "identical leaves")
            for length in range(bits+1):
                groups = bins >> (bits-length)
                a = [0]*groups
                for i in leaf:
                    a[i >> (bits-length)] += 1
                q, r = divmod(n, groups)
                check(a.count(q+1) == r and a.count(q) == groups-r, "rounding")
                total += 1
    print(f"{total} balanced prefix partitions")


def schedules():
    # The endpoints in log space are checked before taking logarithms.
    nodes = {2: 1, 3: 1}
    previous_end = 4
    for i in range(13):
        for tree in (2, 3):
            k = tree << i
            start = nodes[tree] << k
            end = start << (15*k)
            check(start <= previous_end < end, "uncovered scale")
            check((1 << (16*(k-tree))) <= nodes[tree] <= (1 << (17*(k-tree))),
                  "node count")
            previous_end = end
            nodes[tree] *= count(k) << (15*k)
    print("26 consecutive levels cover all intermediate scales")


if __name__ == "__main__":
    for depth in (2, 3, 4):
        geometry(depth)
    sampling()
    schedules()
