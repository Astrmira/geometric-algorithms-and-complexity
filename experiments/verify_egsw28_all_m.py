"""An all-m certificate for the X_28 Euclidean three-dimensional gap (note 47).

Only the 28 integer sites are read from the existing project data. No optimizer
or floating-point geometry is needed. Indices are zero-based throughout.
"""

from ast import AnnAssign, literal_eval, parse
from fractions import Fraction as Q
from itertools import combinations
from pathlib import Path

# Normals to the short lines replacing the 28 sites of EGSW.
NORMAL = (
    (5, 1), (338, -99), (47, -14), (239, -70), (5, 7), (703, 1023),
    (235, 342), (629, -177), (2349, -661), (48178449, -13558976),
    (6969, 5831), (9045, 7568), (1433, 1199), (2053, 1743), (32, 27),
    (2755, 2339), (491, 32), (307, 20), (399, 26), (861, 103),
    (209, 25), (1187, 142), (3056, 981), (595, 191), (1003, 322),
    (1235, 987), (2221, 1775), (4, 3),
)

# Entry i lists the clusters j to be included in full in the disk
# tangent at i. There is a disk per copy of i for each such j.
HEADS = (
    (21,), (4, 12), (0, 12), (4, 12), (2, 14), (9, 14), (7, 14),
    (5, 12), (5, 12), (4, 12), (17, 27), (17, 27), (17, 26),
    (17, 27), (0, 17), (17, 27), (7, 22), (7, 22), (7, 23),
    (7, 23), (7, 23), (7, 23), (2, 18), (2,), (2, 17),
    (11, 21), (11, 21), (14, 21),
)
# In the order above, a disk gets multiplicity A + B*(m-1).
A = (0, 2, 0, 0, 0, 0, 2, 2, 3, 2, 3, 2, 1, 0, 0, 0, 2, 0,
     0, 0, 0, 0, 0, 0, 3, 1, 0, 2, 1, 1, 0, 2, 0, 0, 2, 2,
     0, 2, 0, 0, 2, 1, 1, 1, 0, 1, 3, 0, 1, 2, 2, 1, 0, 6)
B = (1, 3, 0, 1, 0, 2, 1, 1, 5, 1, 5, 1, 3, 1, 0, 1, 2, 1,
     0, 0, 1, 0, 1, 4, 0, 0, 2, 2, 2, 0, 2, 1, 2, 2, 1, 2,
     1, 3, 0, 3, 0, 0, 3, 1, 1, 2, 3, 1, 0, 4, 2, 2, 2, 5)


def require(ok, msg):
    if not ok:
        raise ArithmeticError(msg)


def base_sites():
    src = Path(__file__).with_name("exp09b_3d_egsw28_shatter.py")
    node, = (v for v in parse(src.read_text(encoding="utf-8-sig")).body
             if isinstance(v, AnnAssign) and getattr(v.target, "id", "") == "X28_RAW_INT")
    # The shared probing axis in the original coordinates is x = -42*10^12.
    return [(x+42*10**12, y) for x, y in literal_eval(node.value)]


def add(p, v):
    return tuple(a+b for a, b in zip(p, v))


def sub(p, v):
    return tuple(a-b for a, b in zip(p, v))


def mul(c, p):
    return tuple(c*a for a in p)


def dot(p, q):
    return sum(a*b for a, b in zip(p, q))


def sq(p):
    return dot(p, p)


def intervals(events):
    xs = sorted(set(events))
    if not xs:
        yield Q(0)
        return
    yield xs[0]-1
    for u, v in zip(xs, xs[1:]):
        yield (u+v)/2
    yield xs[-1]+1


def small_disk(pts, i, j=None):
    """Search a line of centers. The order relative to site i changes at
    rational events. For a pair use its bisector, otherwise the probing axis.
    """
    p = pts[i]
    if j is None:
        o, v, cap = (0, 0), (0, 1), 4
    else:
        x, y = sub(pts[j], p)
        o, v, cap = add(p, (Q(x, 2), Q(y, 2))), (-y, x), 6
    # ||q-o-tv||^2 - ||p-o-tv||^2 = a - b*t.
    diff = [(sq(sub(q, o))-sq(sub(p, o)), 2*dot(v, sub(q, p))) for q in pts]
    for t in intervals(Q(a, b) for a, b in diff if b):
        offsets = [a*t.denominator-b*t.numerator for a, b in diff]
        inside = frozenset(k for k, z in enumerate(offsets) if z <= 0)
        if len(inside) > cap:
            continue
        require(i in inside and (j is None or j in inside), "missing endpoint")
        c = add(o, mul(t, v))
        r2 = sq(sub(p, c))+Q(min(z for z in offsets if z > 0), 2*t.denominator)
        return c, r2, inside
    raise ArithmeticError(f"no small disk at {(i, j)}")


def tangent_disk(pts, i, j):
    p, v = pts[i], NORMAL[i]
    d = sub(pts[j], p)
    a = Q(sq(d), 2*dot(v, d))
    c = add(p, mul(a, v))
    r2 = sq(sub(p, c))
    values = [sq(sub(p0, c))-r2 for p0 in pts]
    require({h for h, z in enumerate(values) if z == 0} == {i, j}, "boundary")
    inside = frozenset(h for h, z in enumerate(values) if z < 0) | {j}
    require(len(inside) == 6 and c[0], "critical disk")
    # Move the center a little farther from i along the same normal.
    # Squared-distance differences change linearly in the displacement.
    limits = [Q(abs(z), 2*abs(dot(v, sub(q, p)))) for z, q in zip(values, pts)
              if z and dot(v, sub(q, p))]
    step = min(limits+[abs(c[0]/v[0]), Q(1)])/2
    c1 = add(c, mul(step if a > 0 else -step, v))
    require(c1[0]*c[0] > 0, "axis crossing")
    return c1, sq(sub(p, c1)), inside


def move_off_axis(pts, disk, sign):
    c, r2, inside = disk
    if c[0]:
        return disk
    slack = min(abs(sq(sub(p, c))-r2) for p in pts)
    step = min(Q(1), slack/(4*max(abs(p[0]) for p in pts)+2))
    return (sign*step, c[1]), r2, inside


def certificate():
    pts = base_sites()
    require(len(pts) == len(set(pts)) == len(NORMAL) == len(HEADS) == 28, "sites")
    arcs = [(i, j) for i, row in enumerate(HEADS) for j in row]
    critical = {tuple(sorted(e)) for e in arcs}
    require(len(arcs) == len(critical) == len(A) == len(B) == 54, "arcs")
    require(min(A+B) >= 0, "negative dual weight")
    basic, special = [], []
    for i, j in combinations(range(28), 2):
        if (i, j) not in critical:
            basic.append(move_off_axis(pts, small_disk(pts, i, j), 1))
    for i in range(28):
        probe = small_disk(pts, i)
        for sign in (-1, 1):
            disk = move_off_axis(pts, probe, sign)
            require(sign*disk[0][0] > 0 and i in disk[2] and len(disk[2]) <= 4, "probe")
            basic.append(disk)
    for (i, j), a, b in zip(arcs, A, B):
        c, r2, inside = tangent_disk(pts, i, j)
        special.append((c, r2, inside, i, a, b))

    # Check all base signs and compute a common perturbation radius.
    gap, height = Q(1), Q(1)
    masks = []
    for c, r2, inside, *extra in basic+special:
        single = extra[0] if extra else None
        require(r2 > 0 and c[0] and len(inside) <= 6, "invalid disk")
        gap = min(gap, abs(c[0]))
        masks.append(inside if single is None else inside | {single})
        for k, p in enumerate(pts):
            height = max(height, sum(map(abs, sub(p, c))))
            z = sq(sub(p, c))-r2
            if k == single:
                require(z == 0 and dot(sub(c, p), (-NORMAL[k][1], NORMAL[k][0])) == 0,
                        "not tangent")
            else:
                require(z != 0 and (z < 0) == (k in inside), "disk incidence")
                gap = min(gap, abs(z))
    require(gap > 0, "no perturbation margin")
    eta = gap/(32*height)
    triple = next(s for s in combinations(range(28), 3)
                  if all(not set(s) <= mask for mask in masks))

    # Polynomials in y=m-1. Each fixed label in J misses m*(a+by)
    # units. Each point of cluster i misses one further a+by.
    missed = [[0, 0, 0] for _ in pts]
    plus = [0, 0]
    for c, _, inside, i, a, b in special:
        for k in inside:
            missed[k][0] += a
            missed[k][1] += a+b
            missed[k][2] += b
        missed[i][0] += a
        missed[i][1] += b
        if c[0] > 0:
            plus[0] += a
            plus[1] += b
    require(len(set(map(tuple, missed))) == 1, "nonuniform dual loads")
    for u, total in zip(plus, (sum(A), sum(B))):
        require(total > 0 and total <= 4*u <= 3*total, "unbalanced signs")
    require([28*z for z in missed[0]] == [7*sum(A), 6*sum(A)+7*sum(B), 6*sum(B)],
            "wrong total missed weight")
    print(f"base disks={len(basic)}, tangent families={len(special)}, covering triple={triple}")
    print(f"total coefficients={(sum(A),sum(B))}, positive side={plus}, missed={missed[0]}")
    return pts, basic, special, eta, triple


def instance(cert, m):
    """Produce rational sites in R^3. A list records the misses of each target."""
    require(isinstance(m, int) and m >= 1, "positive cluster size required")
    pts, basic, special, eta, triple = cert
    step = eta/m
    shifts = []
    for x, y in NORMAL:
        unit = mul(Q(1, max(abs(x), abs(y))), (-y, x))
        shifts.append([mul(a*step, unit) for a in range(m)])
    copies = [add(p, v) for p, row in zip(pts, shifts) for v in row]
    require(len(set(copies)) == 28*m, "coincident copies")

    disks = []
    for c, r2, inside, *extra in basic+special:
        full = frozenset(k*m+j for k in inside for j in range(m))
        if not extra:
            disks.append((c, r2, full, 0))
            continue
        i, a, b = extra
        for j, v in enumerate(shifts[i]):
            disks.append((add(c, v), r2+step*step/2, full | {i*m+j}, a+b*(m-1)))

    min_x = min(abs(c[0]) for c, *_ in disks)
    max_y = max(abs(c[1]) for c, *_ in disks)
    stretch = 8*(1+max_y)/min_x+1
    delta = 1/(32*(1+max([sq(p) for p in copies]+[abs(r2-sq(c)) for c, r2, *_ in disks])))
    sites = []
    for x, y in copies:
        v = (1+delta*(x*x+y*y), delta*x/stretch, delta*y)
        sites.append(mul(1/sq(v), v))
    targets = []
    for c, r2, _, _ in disks:
        v = (1, -2*stretch*c[0], -2*c[1])
        targets.append(mul(1/(2*(1+delta*(r2-sq(c)))), v))
    return sites, targets, disks, tuple(i*m for i in triple)


def integer_row(v):
    """A vector is (x,y,z)/d. Avoid reducing fractions in the inner loops."""
    from math import lcm
    d = lcm(*(u.denominator for u in v))
    x, y, z = (int(u*d) for u in v)
    return x, y, z, d, x*x+y*y+z*z


def covers(u, v):
    x, y, z, d, norm = u
    a, b, c, e, _ = v
    return 2*d*(x*a+y*b+z*c) > norm*e


def check_realization(cert, m):
    us, ts, disks, winners = instance(cert, m)
    urows, trows = [list(map(integer_row, group)) for group in (us, ts)]
    require(len(set(us+ts)) == len(us)+len(ts), "repeated site")
    total = sum(w for _, _, _, w in disks)
    require(total == m*(56+84*(m-1)), "total dual multiplicity")
    expected = Q(22*m-1, 28*m)*total
    for i, row in enumerate(urows):
        require(all(covers(row, u) for u in urows), "row to row")
        require(not any(covers(t, row) for t in trows), "target backfire")
        load = 0
        for t, (_, _, missed, w) in zip(trows, disks):
            hit = covers(row, t)
            require(hit == (i not in missed), "lifted comparison")
            load += w*hit
        require(load == expected, "primal-dual mismatch")
    for t, (c, _, misses, _) in zip(trows, disks):
        require(len(misses) <= 6*m+1 and not set(winners) <= misses, "primal cover")
        load = 0
        for t1, (c1, _, _, w) in zip(trows, disks):
            hit = covers(t, t1)
            require(not hit or c[0]*c1[0] > 0, "opposite targets")
            load += w*hit
        require(load <= expected, "dual infeasible")
    print(f"m={m}, rows={len(us)}, targets={len(ts)}, OPT=3, LP={Q(total, expected)}")


if __name__ == "__main__":
    proof = certificate()
    for size in (1, 2, 7):
        check_realization(proof, size)
