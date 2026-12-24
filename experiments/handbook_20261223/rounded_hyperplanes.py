"""取整图弱网和整数行模型的有限复核。所有判定只使用整数运算。"""
from itertools import combinations, product
from math import gcd


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def minor(a, i, j):
    return [r[:j]+r[j+1:] for k, r in enumerate(a) if k != i]


def det(a):
    if not a:
        return 1
    if len(a) == 1:
        return a[0][0]
    return sum((-1)**j*v*det(minor(a, 0, j)) for j, v in enumerate(a[0]) if v)


def rank(rows):
    """清分母消元，结果是有理数域上的秩。"""
    basis = {}
    for row in rows:
        z = list(row)
        for i, b in basis.items():
            if z[i]:
                z = [u*b[i]-v*z[i] for u, v in zip(z, b)]
                g = gcd(*z)
                if g > 1:
                    z = [v//g for v in z]
        if any(z):
            basis[next(i for i, v in enumerate(z) if v)] = z
    return len(basis)


def check_covers():
    total = 0
    for masks in product(range(16), repeat=3):
        nu = sum(v.bit_count() for v in masks)
        r = rank([[v >> i & 1 for i in range(4)] for v in masks])
        best = 4
        for cut in range(8):
            union = 0
            for i, v in enumerate(masks):
                if not (cut >> i & 1):
                    union |= v
            best = min(best, (1+cut.bit_count())*(1+union.bit_count()))
        assert best**(r+1) <= (2*(r+1))**(r+1)*(1+nu)**r
        total += 1
    print(f"三行四列二元矩阵的最小行列覆盖乘积核验 {total} 份。")


def check_floors():
    num = 0
    for r, q in [(1, 8), (2, 4), (3, 2), (3, 3), (4, 2), (5, 2)]:
        m = q**r
        f = [[sum((a//q**i)*(x//q**(r-i-1)) for i in range(r))
              for x in range(m)] for a in range(m)]
        assert max(map(max, f)) < r*q**(r+1)
        d = [[f[i][j]-f[i-1][j]-f[i][j-1]+f[i-1][j-1]
              for j in range(1, m)] for i in range(1, m)]
        assert rank(d) == r
        for i, line in enumerate(d, 1):
            for j, entry in enumerate(line, 1):
                assert entry == sum(i % q**k == j % q**(r-k-1) == 0 for k in range(r))
        assert sum(map(sum, d)) <= r*q**(r+1)
        for a in range(m):
            for b in range(a, m):
                for x in range(m):
                    for y in range(x, m):
                        if f[b][y]+f[a][x] == f[a][y]+f[b][x]:
                            assert (b-a)*(y-x) < m
                            assert (b-a+1)*(y-x+1) <= 4*m
                        num += 1
    print(f"五种秩的取整乘积、前缀和与可加矩形核验 {num} 个矩形。")


def check_staircase():
    num = 0
    for q in range(2, 9):
        g = 4*q
        pairs = [(g*j+i, j) for j in range(q) for i in range(q)]
        vals = [a*x+c*j for a in range(q) for c in range(q) for x, j in pairs]
        assert max(vals)+q**3-1 < 6*q**3
        for (x, j), (v, k) in combinations(pairs, 2):
            assert 0 <= (k-j)*(g-q+1) <= v-x
            assert (k-j)*(v-x) > 0 or j == k
            for a, c in product(range(q), repeat=2):
                assert ((a*(v-x)+c*(k-j))//(v-x)) == a
                num += 1
        for h in range(2, q+1):
            assert h*(2+(q-1)//(h-1)) <= 4*q
    print(f"带间隔整点块核验 {num} 组割线和斜率。")


def check_exact_rank():
    for s in range(1, 6):
        m = 3
        # 零点、单位向量、二倍单位向量和两单位向量之和，足以插值二次式。
        points = [v for v in product(range(m), repeat=s+1) if sum(v) <= 2]
        n = (s+2)*(s+3)//2
        assert len(points) == n
        loss = [[(m*(y[-1]-a[-1])-dot(a[:-1], y[:-1]))**2
                 for y in points] for a in points]
        assert rank(loss) == n
    print("一至五个横变量的精确平方损失矩阵均达到维数下界。")


def selected(n):
    sizes = range(1, n+1) if n <= 9 else (1, 2, 3, 4, n)
    for k in sizes:
        for ids in combinations(range(n), k):
            yield ids, (1,)*k
            if 1 < k <= 3:
                yield ids, tuple(range(1, k+1))


def moments(x, y):
    return (1, *x, y, *(u*v for u in x for v in x), *(v*y for v in x))


def representations(xs, rows, m):
    groups = {}
    total = 0
    tests = list(selected(len(xs)))
    for a, b in rows:
        ys = [dot(x, a)//m+b for x in xs]
        assert min(ys) >= 0 and max(ys) < (len(a)+1)*m
        lifted = [moments(x, y) for x, y in zip(xs, ys)]
        for ids, weights in tests:
            sums = [sum(lifted[i][j]*w for i, w in zip(ids, weights))
                    for j in range(len(lifted[0]))]
            common = gcd(*sums)
            key = tuple(v//common for v in sums)
            marker = sum(1 << i for i in ids)
            yy = dot(weights, [ys[i]**2 for i in ids])
            groups.setdefault(key, []).append((a, b, marker, yy, common))
            total += 1
    return groups, total


def check_moment(key, reps, xs, m, s):
    den = key[0]
    sx, sy = key[1:s+1], key[s+1]
    sxx, sxy = key[s+2:-s], key[-s:]
    xx = [sxx[k*s:(k+1)*s] for k in range(s)]
    cov = [[den*xx[i][j]-sx[i]*sx[j] for j in range(s)] for i in range(s)]
    xy = [den*u-sy*v for u, v in zip(sxy, sx)]
    active = sorted(set((a, b) for a, b, *_ in reps))
    assert len(set(a for a, _ in active)) == len(active)
    # 使用 I+V 代替可能奇异的 V，比较二次型时乘行列式清分母。
    h = [[t+den**2*(i == j) for j, t in enumerate(r)] for i, r in enumerate(cov)]
    determinant = det(h)
    assert determinant > 0
    adj = [[(-1)**(i+j)*det(minor(h, j, i)) for j in range(s)] for i in range(s)]
    marks = 0
    for i, x in enumerate(xs):
        v = [den*r-t for r, t in zip(x, sx)]
        if dot(v, [dot(r, v) for r in adj]) <= s*determinant:
            marks |= 1 << i
    assert all(mark & marks for _, _, mark, _, _ in reps)
    assert marks.bit_count()*len(active) <= (6*m)**s
    readings = []
    for a, b in active:
        delta = m*sy-dot(sx, a)-m*b*den
        assert -m*den < delta <= 0
        res = [m*v-dot(r, a) for v, r in zip(xy, cov)]
        # 所有方向的协方差不等式等价于半正定，用所有主子式检验。
        mat = [[(den*m)**2*cov[i][j]-4*res[i]*res[j] for j in range(s)] for i in range(s)]
        for size in range(1, s+1):
            for ids in combinations(range(s), size):
                assert det([[mat[i][j] for j in ids] for i in ids]) >= 0
        readings.append(2*m*(dot(a, sxy)+b*m*sy)
                        -dot(a, [dot(r, a) for r in xx])-2*b*m*dot(a, sx)-(m*b)**2*den)
    assert max(readings)-min(readings) <= den*m*m
    for a, b, mask, yy, common in reps:
        for value in readings:
            assert 0 <= m*m*yy-common*value <= 2*den*common*m*m
        assert any(mask >> j & 1 and
                   sum((m*(dot(a, x)//m+b-t)-dot(c, x))**2 for c, t in active)
                   <= 2*len(active)*m*m for j, x in enumerate(xs))
    return len(active)


def check_grid(s, m):
    xs = list(product(range(m), repeat=s))
    rows = [(a, b) for a in xs for b in range(m)]
    # 等比求和的消项条件，在斜率列表中单独核对。
    for a, c in combinations(xs, 2):
        assert any((x-y) % (16*m) for x, y in zip(a, c))
    groups, total = representations(xs, rows, m)
    counts = [check_moment(k, v, xs, m, s) for k, v in groups.items()]
    assert max(counts) == m**s
    print(f"横变量 {s}，网格宽 {m}，有理凸组合 {total} 份，"
          f"不同矩向量 {len(groups)} 个，跨行共用 {sum(v > 1 for v in counts)} 个。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    check_covers()
    check_floors()
    check_staircase()
    check_exact_rank()
    for pair in [(1, 8), (2, 3), (2, 4), (3, 2)]:
        check_grid(*pair)
    print("取整图与低秩混合差分的有限核验通过。")
