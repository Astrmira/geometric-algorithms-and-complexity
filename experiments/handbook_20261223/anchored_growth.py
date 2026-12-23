"""用精确有理数检查分批读取、割线变换、增长指数和特征多项式中的零根。"""
from fractions import Fraction as F
from itertools import combinations, product
from collections import defaultdict


def interpolate(a, b, t):
    return tuple(x + t*(y-x) for x, y in zip(a, b, strict=True))


def area(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (c[0]-a[0])*(b[1]-a[1])


def recurrences():
    # 以二进对数记录 m、H、a、P 等量，保留分数指数。
    count = 0
    for ell, gap, delta in product(range(4, 14), (200, 500, 997, 65537), range(13, 40)):
        H = F(4)
        m = F(gap)*H
        a = 2*m+13*H+F(delta-13, 27)*(m-12*H)
        q = F(1, 2**ell)
        for step in range(ell+1):
            t = a-2*m-2*H-4
            assert 8*H <= t <= m
            P = 2*m+t
            u = F(0)
            for _ in range(ell):
                # 式 (6) 前的两个单步界直接迭代，同时独立计算合并下界。
                b = -3*H+min(t+u, (3*t+u)/2)
                nxt = -6*H+min(m+b, (3*m+b)/2)
                assert nxt >= -10*H+min(P, (P+u)/2)
                u = nxt
                count += 1
            assert u >= -20*H+(1-q)*P >= a-24*H-3*m*q
            assert u >= m
            if step == ell:
                assert u >= (3-7*q)*m-60*H
                break
            bound = -18*H+F(3, 2)*(1-q)*m+a/2
            new = -3*H+min(m-H+u, (3*(m-H)+u)/2)
            assert new >= bound
            a = max(a, bound)
    return count


def make_rows(r):
    # 对应真实整数格上的直线。横向间隔用归一化横坐标计算。
    rows = [tuple((j, b+s*j) for j in range(r))
            for s in range(-r//2, r//2+1)
            for b in range(0, 3*r*r, 2)]
    seen = set()
    for row in rows:
        for pair in combinations(row, 2):
            assert pair not in seen
            seen.add(pair)
    return rows


def sample(r):
    rows = make_rows(r)
    sites = set().union(*map(set, rows))
    xs = {p: F(p[0], r-1) for p in sites}
    ys = {p: F(p[1], 5*r*r) for p in sites}
    eps, w = F(1, 2**94), F(1, 3)
    Q = 8/w
    noise = {p: ys[p]+eps*F((7*p[0]**2+3*p[1]) % 19-9, 9) for p in sites}
    D = {p: 7*xs[p]+3 for p in sites}
    proj = {p: (2*xs[p]-5)/D[p] for p in sites}
    # 第 1、2 列是仿射再现，第 3 列是整数格纵坐标，第 4 列有扰动。
    val = {p: (F(1), xs[p], ys[p], noise[p]) for p in sites}
    witnessed = [0]

    def add(target, old, z, a, b):
        assert a in old and b in old and abs(xs[a]-xs[b]) >= w
        t = (xs[z]-xs[a])/(xs[b]-xs[a])
        tp = (proj[z]-proj[a])/(proj[b]-proj[a])
        assert tp == t*D[b]/D[z] and 1-tp == (1-t)*D[a]/D[z]
        u, h1, e1 = old[a]
        v, h2, e2 = old[b]
        y = interpolate(u, v, t)
        depth, ids = max(h1, h2)+1, e1 | e2
        assert y[:3] == val[z][:3]
        assert abs(y[-1]-noise[z]) <= (2*Q)**(depth+1)*eps
        assert interpolate(tuple(x/D[a] for x in u), tuple(x/D[b] for x in v), tp) == tuple(x/D[z] for x in y)
        target[z] = y, depth, ids
        witnessed[0] += 1

    def one_batch(group, start):
        old = {}
        for row in start:
            a, b = row[0], row[-1]
            for p in (a, b):
                old[p] = val[p], 0, {group}
            for p in row[1:-1]:
                if p not in old:
                    add(old, old, p, a, b)
        anchors = {i: next(p for p in row if p in old)
                   for i, row in enumerate(rows) if any(p in old for p in row)}
        far = defaultdict(list)
        for i, a in anchors.items():
            for z in rows[i]:
                if z not in old and abs(xs[z]-xs[a]) >= w:
                    far[z].append(i)
        extra = max(far, key=lambda z: len(far[z]))
        assert len(far[extra]) >= 2
        old[extra] = val[extra], 0, {group}
        initial, waves = len(old), 0
        while True:
            # 固定一次锚点，不允许利用同一轮刚读出的点再次读。
            new = dict(old)
            for z in old:
                for i in far[z]:
                    for p in rows[i]:
                        if p not in new:
                            add(new, old, p, anchors[i], z)
            if len(old) == len(new):
                break
            waves += 1
            old = new
        assert waves and len(old) > initial+1
        assert all(v[2] == {group} for v in old.values())
        return old, waves

    base = {}
    sizes = []
    for i, b in enumerate((r*r, r*r+2*r+2, r*r+6*r+2)):
        start = [row for row in rows if row[0][1] == b and row[1][1]-b in (-2, 0, 2)]
        chosen, waves = one_batch(i, start)
        base.update(chosen)
        sizes.append((len(chosen), waves))
    end = dict(base)
    mixed = 0
    triangles = 0
    for row in rows:
        pairs = [(a, b) for a, b in combinations([p for p in row if p in base], 2)
                 if abs(xs[a]-xs[b]) >= w]
        if pairs:
            a, b = max(pairs, key=lambda pair: len(base[pair[0]][2] | base[pair[1]][2]))
            for p in row:
                if p not in end:
                    add(end, base, p, a, b)
                    mixed += len(end[p][2]) == 2
    assert mixed and len(end) > len(base)
    assert all(len(z[2]) <= 2 for z in end.values())
    for i, j, k in zip(sorted(end), sorted(end)[1:], sorted(end)[2:]):
        a, b, c = [(xs[p], noise[p]) for p in (i, j, k)]
        if c[0] == a[0]:
            continue
        assert len(end[i][2] | end[j][2] | end[k][2]) <= 6
        sag = b[1]-a[1]-(b[0]-a[0])*(c[1]-a[1])/(c[0]-a[0])
        assert area(a, b, c) == -(c[0]-a[0])*sag
        triangles += 1
    assert triangles > 0
    return sizes, len(base), len(end), mixed, witnessed[0], triangles


def norm_examples():
    # 两个独立的平方根矩阵。用牛顿恒等式和显式四个共轭值的乘积公式交叉检查。
    count = zeros = 0
    for a, b, p, q in product((1, 2, 5), (1, 3, 4), range(1, 8), range(1, 8)):
        # a*x^2=p，b*y^2=q，清分母后的值是 ab*(x-y)。
        P, Q = a*b*b*p, a*a*b*q
        X = ((0, P), (1, 0))
        Y = ((0, Q), (1, 0))
        ids = list(product(range(2), repeat=2))
        mat = [[X[i][u]*(j == v) - (i == u)*Y[j][v] for u, v in ids] for i, j in ids]
        power = [[int(i == j) for j in range(4)] for i in range(4)]
        tr = [0]
        coeff = [F(1)]
        for k in range(1, 5):
            power = [[sum(power[i][s]*mat[s][j] for s in range(4)) for j in range(4)] for i in range(4)]
            tr.append(sum(power[i][i] for i in range(4)))
            coeff.append(-sum(tr[j]*coeff[k-j] for j in range(1, k+1))/k)
        assert coeff == [1, 0, -2*(P+Q), 0, (P-Q)**2]
        low = next(c for c in reversed(coeff) if c)
        assert low.denominator == 1 and abs(low) >= 1
        if P == Q:
            assert low == -4*P
            zeros += 1
        count += 1
    assert 0 < zeros < count
    return count, zeros


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print(f"两步增长及固定轮数的指数核对共 {recurrences()} 次。")
    for r in (6, 8, 10):
        sizes, before, after, mixed, checks, tri = sample(r)
        print(f"行长 {r}，独立批的规模与传播轮数 {sizes}，末轮 {before} 到 {after}，"
              f"跨批 {mixed}，有理读取与分式变换 {checks} 次，面积式 {tri} 次。")
    count, zeros = norm_examples()
    print(f"伴随矩阵的四个共轭值共 {count} 例，含 {zeros} 例有零根。")
    print("有限计算核验递推和代数恒等式，未用有限样本判断一般实点集的渐近上界。")


if __name__ == "__main__":
    main()
