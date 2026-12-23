"""用有理端点链和全局分档核验 1100、1101。"""
from bisect import bisect_left
from fractions import Fraction as F
from itertools import product
from random import Random
from distance_bins import digit as dyadic_digit, dyadic
from trajectory_windows import at, digit, quantiles, slope, step


def table(flat):
    w = 2 ** 36
    a, z = (0, 0), (w, 0)

    def point(t):
        if flat:
            return (t*t, (w-t*t)*(t*t)/(t*t+F(1, 2**35)))
        return (t*t, t*(w-t*t))

    # 严格凹弧的起点距左端相差四百多万倍。
    pairs = [(point(2**j), point(F(5, 4)*2**j)) for j in range(12)]
    ordered = [a] + [u for pair in pairs for u in pair] + [z]
    index = {u: j for j, pair in enumerate(pairs) for u in pair}
    index.update({a: -1, z: len(pairs)})
    main = [(-F(3001+j, 2**16), -F(1, 8)*w-j) for j in range(1010)]
    # 这批外点落在两种基边产生的后向窗之差中。
    extra = [(-F(8, 5)*w+j, -F(56, 5)*w*w-j*j) for j in range(70)]
    high = 1 if flat else 2**18
    tail = [(w+w//4+j, -2**36*high-j*j) for j in range(1010)]
    all_points = extra + main + ordered + tail
    assert len(set(u[0] for u in all_points)) == len(all_points)
    classes = []
    for depth in (10, 20):
        p = (-2*w, -depth*w*w)
        q = (2*w, -10*w*w)
        plus, minus = {}, {}
        for u in ordered:
            lo = max(slope(u, v) for v in [q]+[v for v in ordered if index[v] > index[u]])
            hi = min(slope(v, u) for v in [p]+[v for v in ordered if index[v] < index[u]])
            assert lo < hi
            pl, qr = slope(p, u), slope(u, q)
            minus[u] = {v for v in all_points if v < u and lo <= slope(v, u) <= pl}
            plus[u] = {v for v in all_points if u < v and qr <= slope(u, v) <= hi}
        types = {(digit(len(plus[u])), digit(len(minus[u]))) for u in ordered}
        assert len(types) == 1, (depth, types, [len(minus[v]) for v in ordered])
        jp, jm = next(iter(types))
        values = {}
        for u, v in pairs:
            assert v in plus[u] and u in minus[v]
            gamma = slope(u, v)
            pos = sorted((t for t in all_points if t > u and slope(u, t) < gamma),
                         key=lambda t: -slope(u, t))[:int(step(jp+1))]
            neg = sorted((t for t in all_points if t < v and slope(t, v) > gamma),
                         key=lambda t: slope(t, v))[:int(step(jm+1))]
            pos = {t for t in pos if index.get(t) != index[u]}
            neg = {t for t in neg if index.get(t) != index[u]}
            assert plus[z] <= pos and minus[a] <= neg
            qp = quantiles(gamma - slope(u, t) for t in pos)
            qm = quantiles(slope(t, u) - gamma for t in neg)
            assert all(at(p, q, w) <= at(u, t, w) <= 0 for t in plus[z])
            assert all(at(p, q, 0) <= at(u, t, 0) <= 0 for t in minus[a])
            assert qp[0] > 0 and qm[0] > 0
            values[u] = (qp, qm)
        classes.append((p, q, values, jm))
    assert classes[0][-1] != classes[1][-1]
    return pairs, w, classes


def check(flat):
    pairs, w, classes = table(flat)
    h = {}
    for u, v in pairs:
        h[u] = sorted({t for _, _, vs, _ in classes for t in (*vs[u][0], vs[u][1][1])})
    checked = shared = changed = ends = interiors = 0
    for (_, _, values, tag), width in product(classes, (w//8, w//4, w//2)):
        t = F(width, 1000)
        top = {u: max(vs[0][1], vs[1][1]) for u, vs in values.items()}
        assert max(top.values()) > 100*min(top.values())
        y = -8*t*min(top.values())
        for u, v in pairs:
            assert 0 < u[0] < t
            med = values[u][0][0]
            diff = at(u, v, t) - y
            assert med*(t-u[0]) <= diff <= 12*t*top[u]
            d = max(med, 4*diff/width)
            assert med <= d <= top[u]
            j = bisect_left(h[u], d)
            point = h[u][j] == d
            ends += point
            interiors += not point
            for (pp, qq, second, other_tag), width2 in product(classes, (w//8, w//4, w//2)):
                if width2 < width:
                    continue
                vmin = second[u][0][0]
                vmax = max(second[u][0][1], second[u][1][1])
                checked += 1
                # 在同一开段里取另一个实数，判断整段是否仍可用。
                alt = d if point else (h[u][j-1]+h[u][j])/2
                assert (vmin <= alt <= vmax) == (vmin <= d <= vmax)
                if not vmin <= alt <= vmax:
                    continue
                shared += 1
                changed += tag != other_tag
                lo = at(u, v, t) - d*width/4
                hi = at(u, v, t) - d*(t-u[0])
                assert at(pp, qq, t) <= lo <= y <= hi <= at(u, v, t)-vmin*(t-u[0])
    assert changed and (interiors if flat else ends)
    return checked, shared, changed, ends, interiors


def split():
    rng = Random(1101)
    total = near = centers = bands = 0
    lam = F(1, 1000)
    for _ in range(250):
        length = rng.choice((3, 8, 12))
        raw = sorted({dyadic(rng.randrange(-200, 210))*rng.randint(1, 9) for _ in range(2*length)})
        ref = set()
        used = set()
        for j, (a, z) in enumerate(zip(raw[::2], raw[1::2])):
            gap = z-a
            width = min(a, gap/2)
            groups = {}
            for t in range(1, 50):
                d = gap * dyadic(-t)
                x = a+d
                if d <= lam*width:
                    assert a >= width and gap >= 2*width
                    near += 1
                    continue
                if a >= gap/2:
                    assert d >= lam*gap/2
                    centers += 1
                    continue
                base = dyadic(dyadic_digit(x))
                slot = (x-base)//(base/2000)
                assert 0 <= slot < 2000
                assert d > lam*x/(1+lam) >= base/2000
                ref.add((base, slot))
                used.add((j, base, slot))
                groups.setdefault((base, slot), []).append(x)
                bands += 1
            for xs in groups.values():
                assert max(xs)-min(xs) <= min(min(xs)-a, z-max(xs))
        assert len(used) <= len(ref)+len(raw)//2
        total += len(used)
    assert near and centers and bands
    return total, near, centers, bands


if __name__ == "__main__":
    print("陡弧的门槛比较、共用、换档、端点、开段", *check(False))
    print("平弧的门槛比较、共用、换档、端点、开段", *check(True))
    print("共用分档、左端段、固定中段、距离中段", *split())
    print("通过。这里只核对有限的几何与计费步骤。")
