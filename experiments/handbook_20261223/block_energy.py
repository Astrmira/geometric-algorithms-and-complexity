"""用有理数核对单点锚、射影插值及带重数的加法能量计数。"""
from collections import Counter
from fractions import Fraction as F
from itertools import permutations, product, combinations
from random import Random


def check_anchors():
    # 逐一抽取锚，对所有点对直接计数，包含对角项。
    trials = 0
    for n in range(3, 8):
        sites = list(product(range(n), repeat=2))
        lines = set()
        for a, b in combinations(sites, 2):
            row = tuple(v for v in sites if (b[1]-a[1])*(v[0]-a[0])
                        == (v[1]-a[1])*(b[0]-a[0]))
            if len(row) >= 3:
                lines.add(row)
        actual = Counter()
        for z in sites:
            used = set()
            for line in lines:
                if z not in line:
                    continue
                rest = set(line)-{z}
                assert used.isdisjoint(rest)
                used.update(rest)
                actual.update(product(rest, repeat=2))
        for x in sites:
            rows = [line for line in lines if x in line]
            assert sum(actual[x, y] for y in sites) == sum((len(r)-1)**2 for r in rows)
            for y in sites:
                predicted = sum(len(r)-len({x, y}) for r in rows if y in r)
                assert actual[x, y] == predicted
                trials += 1
    return trials


def dot(u, v):
    return sum(x*y for x, y in zip(u, v))


def cross(u, v):
    return tuple(u[j]*v[k]-u[k]*v[j] for j, k in ((1, 2), (2, 0), (0, 1)))


def check_lifts():
    # 在每行独立选择原点与单位，核对去齐次、任意锚顺序和沿路的线性。
    counted = 0
    rng = Random(1345)
    for _ in range(128):
        s = F(rng.randint(-7, 7), 7)
        q = F(rng.randint(-5, 5), 3)
        line = (-s, F(1), -q)
        c, d = (tuple(F(rng.randint(-6, 6)) for _ in range(3)) for _ in range(2))
        det = dot(cross(c, d), line)
        if not det:
            continue
        points = [(x, s*x+q, F(1)) for x in (F(i, 5) for i in range(6))]
        points = [x for x in points if dot(d, x)]
        pre = [tuple(u/dot(d, x) for u in x) for x in points]
        scale = rng.choice([F(-1, 13), F(17), F(-4), F(1, 37)])
        shift = F(rng.randint(-7, 7), 9)
        values = [scale*dot(c, p)+shift for p in pre]
        for i, j, k in permutations(range(len(points)), 3):
            x, y = points[i], points[j]
            assert abs((values[i]-values[j])*dot(d, x)*dot(d, y)) == abs(scale*det*(x[0]-y[0]))
            r = (values[k]-values[j])/(values[i]-values[j])
            p = tuple(r*t+(1-r)*u for t, u in zip(pre[i], pre[j]))
            assert p == pre[k] and tuple(v/p[2] for v in p) == points[k]
            counted += 1
    # 共用的齐次变量在前一步已经有分母时仍然只线性出现。
    nodes = {(i, j): tuple(map(F, (i, j, 1))) for i, j in product(range(5), repeat=2)}
    origin = (0, 0)
    path = [((4, 0), (1, 0)), ((1, 4), (1, 1)), ((4, 4), (3, 3)),
            ((0, 3), (2, 3)), ((2, 0), (2, 1))]
    d = (F(2), F(1), F(3))
    lift = {v: tuple(a/dot(d, p) for a in p) for v, p in nodes.items()}
    weights = {origin: F(1)}
    prev = origin
    for z, target in path:
        j = next(j for j in (0, 1) if lift[prev][j] != lift[z][j])
        r = (lift[target][j]-lift[z][j])/(lift[prev][j]-lift[z][j])
        weights = {v: r*w for v, w in weights.items()}
        weights[z] = weights.get(z, 0)+1-r
        assert sum(weights.values()) == 1
        assert tuple(sum(w*lift[v][i] for v, w in weights.items()) for i in range(3)) == lift[target]
        prev = target
    return counted, len(path)


def check_inverse():
    count = 0
    for a, b, c, d in product(range(-2, 3), repeat=4):
        h = max(map(abs, (a, b, c, d)))
        if a*d == b*c:
            continue
        det = F(abs(a*d-b*c), h*h)
        eta = F(1, 37)
        tol = det*eta/16
        for t in (F(i, 17) for i in range(18)):
            if not c*t+d:
                continue
            val = (a*t+b)/(c*t+d)
            rounded = tol*round(val/tol)
            assert abs(a-c*rounded) >= det*h/4
            assert abs((d*rounded-b)/(a-c*rounded)-t) <= eta/4
            count += 1
    for a, b, c, x in permutations([F(i, 8) for i in range(9)], 4):
        z = (x-b)*(c-a)/((x-a)*(c-b))
        den = z*(c-b)-(c-a)
        assert abs(den) >= F(1, 64)
        assert (a*z*(c-b)-b*(c-a))/den == x
    return count


def correlation(f, g, sign=1):
    w = Counter()
    for x, a in f.items():
        for y, b in g.items():
            w[x+sign*y] += a*b
    return w


def norm_sq(f):
    return sum(t*t for t in f.values())


def check_energy():
    counted = 0
    for counts in product(range(4), repeat=6):
        values = {i: n for i, n in enumerate(counts) if n}
        if not values:
            continue
        total = sum(counts)
        f = Counter()
        for i, n in values.items():
            f[round(F(i, 2))] += n
        def near(g):
            h = correlation(g, g, -1)
            return sum(h[t] for t in range(-2, 3))
        assert norm_sq(f) <= near(values)
        w = correlation(f, f)
        assert near(correlation(values, values)) <= 7*norm_sq(w)
        assert norm_sq(w) <= total**2*norm_sq(f)
        layers = [{x: n for x, n in f.items() if n.bit_length() == k}
                  for k in {v.bit_length() for v in f.values()}]
        for i, j in product(layers, repeat=2):
            g, h = correlation(i, i, -1), correlation(j, j, -1)
            assert norm_sq(correlation(i, j)) == sum(n*h[x] for x, n in g.items())
            assert norm_sq(correlation(i, j))**2 <= norm_sq(g)*norm_sq(h)
        assert norm_sq(w) <= len(layers)**4 * max(norm_sq(correlation(i, i)) for i in layers)
        counted += 1
    return counted


def main():
    print(f"单点锚矩阵核验 {check_anchors()} 个有序点对，包含对角线。")
    triples, steps = check_lifts()
    print(f"射影插值核验 {triples} 个有序三元组，带权展开路径 {steps} 步。")
    print(f"反变换取整核验 {check_inverse()} 个取值，另核验 3024 个有序交比。")
    print(f"重数、取整及和差卷积核验 {check_energy()} 组。")
    print("有限计算只核对恒等式与估计中的局部步骤，不代替一般渐近证明。")


if __name__ == "__main__":
    main()
