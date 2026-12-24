"""第 1462–1467 篇的密度指数、射影换参、割线次序、端点选择与和集。"""
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


rng = Random(1465)


def verify_exponents():
    count = 0
    p = F(5, 4)
    for j in range(6, 76):
        a = F(1, 2)-F(1, j)
        assert p*(1+a)/a <= 5
        lower = F(1, 4)/(2-a-p)
        assert lower == F(j, j+4)
        for v, u in product(range(19), range(20)):
            # 令相对大小为二的负 v 次幂、门槛为二的负 u 次幂。
            if (1+a)*u <= a*v:
                assert v*p-u*(1+p) >= v*p-5*u
            else:
                assert 5*u >= v*p
            count += 1
    for j in range(5, 505):
        loss = F(1, j)
        assert F(1, 2)-2*loss/5 < F(1, 2)-3*loss/10
        assert F(1, 2)-loss/2 < F(1, 2)-3*loss/10
        assert 3*loss/20 > loss/8
    print("密度指数与裁剪门槛、角度误差余量", count, 500)


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def dual(u, v, a, b):
    # 反求在二维像空间上分别读取两个指定系数的向量。
    x, y, z = dot(u, u), dot(u, v), dot(v, v)
    d = x*z-y*y
    assert d > 0
    return [F((z*a-y*b)*c+(x*b-y*a)*e, d) for c, e in zip(u, v)]


def verify_charts():
    count = roots = 0
    for _ in range(300):
        a, b, c, k = [rng.randrange(-30, 31) for _ in range(4)]
        for u, v in [((1, a, 0), (0, b, 1)), ((-1, 0, c), (0, 1, -k))]:
            # 施加同一可逆线性变换，允许两个方向的伸缩比非常大。
            r = rng.randrange(1, 200)
            u, v = [(z[0]+3*z[1], 2**r*z[1]-z[2], z[2]) for z in (u, v)]
            w = dual(u, v, 0, 1)
            for boundary in (-5000, F(-1, 3), F(1, 7), 10000):
                h = dual(u, v, 1, -boundary)
                for t in (-333, F(1, 2), 5):
                    point = [s*t+z for s, z in zip(u, v)]
                    assert dot(w, point) == 1
                    assert dot(h, point)/dot(w, point) == t-boundary
                    count += 1
    for left, right in combinations(range(1, 16), 2):
        m, n = 3*left+right, left+3*right
        for x, y in product((-128, 4*left, 4*right, 512), (0, 5, 10**7)):
            assert 9*((m-x)**2+y*y) >= (n-x)**2+y*y
            assert 9*((n-x)**2+y*y) >= (m-x)**2+y*y
            roots += 1
    print("齐次参数的对偶读取、复根距离比较", count, roots)


def verify_secant_order():
    tests = comparisons = 0
    for _ in range(36):
        xs = [F(x, 100) for x in sorted(rng.sample(range(101), 12))]
        slopes = sorted(rng.sample(range(1, 4000), len(xs)-1), reverse=True)
        ys = [F(0)]
        for i, s in enumerate(slopes):
            ys.append(ys[-1]+s*(xs[i+1]-xs[i]))
        for i, j, k in combinations(range(len(xs)), 3):
            e = ys[j]-ys[i]-(ys[k]-ys[i])*(xs[j]-xs[i])/(xs[k]-xs[i])
            assert e > 0
            a = (ys[j]-ys[i])/(xs[j]-xs[i])
            b = (ys[k]-ys[j])/(xs[k]-xs[j])
            c = (ys[k]-ys[i])/(xs[k]-xs[i])
            assert a-b == e*(1/(xs[j]-xs[i])+1/(xs[k]-xs[j]))
            assert a-c == e/(xs[j]-xs[i])
            test = range(i, j+1) if 2*xs[j] <= xs[i]+xs[k] else range(j, k+1)
            for l in test:
                assert 0 <= ys[l]-ys[i]-c*(xs[l]-xs[i]) <= 2*e
            for other in (b, c):
                # 分式线性变换的导数两端给出全段的差商范围。
                y = F(a+1, a+80000)-F(other+1, other+80000)
                assert F(79999, (a+80000)**2) <= y/(a-other) <= F(79999, (other+80000)**2)
                comparisons += 1
            tests += 1
    print("凹链内外两种割线差、换参差商", tests, comparisons)


def append_row(basis, row):
    # 整数消元，每步约去公因子。
    from math import gcd
    for j, r in sorted(basis.items()):
        if row[j]:
            row = [r[j]*x-row[j]*y for x, y in zip(row, r)]
    if not any(row):
        return False
    j = next(i for i, x in enumerate(row) if x)
    g = gcd(*row)
    basis[j] = tuple(x//g for x in row)
    return True


def all_short_relations(y, k):
    # 按中点对折，枚举左右内积相反的全部短整数行。
    rows = {}
    n = len(y)//2
    for r in product(range(-k, k+1), repeat=n):
        rows.setdefault(dot(y[:n], r), []).append(r)
    for r in product(range(-k, k+1), repeat=n):
        for u in rows.get(-dot(y[n:], r), ()):
            yield u+r


def verify_endpoints():
    tables = checked = lost = 0
    for n, cap in [(3, 3), (4, 2), (5, 1)]:
        units = [tuple(int(i == j) for i in range(2*n)) for j in range(2*n)]
        for width, k, t in product((1, 2, 4, 8, 19, 64), range(1, cap+1), range(4)):
            gaps = [2**(i*width) for i in range(n)]
            y = []
            for i, g in enumerate(gaps):
                a = [0, sum(gaps[:i]), -rng.choice(gaps), rng.randrange(-8, 9)][t]
                y.extend((a, a+g))
            basis = {}
            for row in all_short_relations(y, k):
                assert dot(y, row) == 0
                append_row(basis, row)
            b = basis.copy()
            chosen = []
            for i in range(n):
                diff = [x-z for x, z in zip(units[2*i], units[2*i+1])]
                if append_row(b, diff):
                    chosen.append(i)
            h = len(chosen)
            assert h > 0 and 2**(2*width*(n-h)) <= (72*n*n*k**4)**n
            lost += int(h < n)
            for bits in product(range(2), repeat=h):
                pos = [2*i+u for i, u in zip(chosen, bits)]
                b = basis.copy()
                if all(append_row(b, units[j]) for j in pos):
                    vals = [y[j] for j in pos]
                    assert all(
                        not any(r) or dot(vals, r) != 0 for r in product(range(-k, k+1), repeat=h))
                    break
            else:
                raise AssertionError("缺少独立端点选择")
            a = set(y)
            for other in ({0}, set(range(-6, 7)), {-v for v in a}, set(vals)):
                size = len(other)
                assert 2*len({x+z for x in a for z in other})*(2*size-1).bit_length() >= h*size
                checked += 1
            tables += 1
    assert lost > 0
    print("整数关系商空间、发生秩损失的表、和集比较", tables, lost, checked)


def exponents(k, degree):
    # 按字典序从大到小列出齐次指数向量。
    if k == 1:
        yield (degree,)
        return
    for a in range(degree, -1, -1):
        for v in exponents(k-1, degree-a):
            yield (a,) + v


def verify_growth():
    from itertools import islice
    from math import comb
    exact = local = layers = 0
    for k in range(2, 6):
        for t in range(1, 4):
            step = list(exponents(k, t))
            for m in range(1, 11):
                # 以大进制保证每个有界整系数读数唯一。
                a = tuple((m*t+2)**i for i in range(k))
                shifts = {dot(a, v) for v in step}
                family = list(islice(exponents(k, m), m))
                shadow = {tuple(x+y for x, y in zip(u, v)) for u in family for v in step}
                b = {dot(a, u) for u in family}
                assert len(b) == m and len({x+y for x in b for y in shifts}) == len(shadow)
                # 混合重复表示、分离分量及短路。
                pool = sorted({dot(a, v) for v in exponents(k, min(m+2, 8))} | set(range(12)))
                for _ in range(12):
                    sample = rng.sample(pool, m)
                    assert len({x+y for x in sample for y in shifts}) >= len(shadow)
                    exact += 1
                h = next(r for r in range(m+1) if comb(k+r-1, r) >= m)
                if m == comb(k+h-1, h):
                    assert len(shadow) == comb(k+h+t-1, h+t)
                    layers += 1
    for k, t, r in product(range(2, 6), (1, 2), (1, 2, 3)):
        a = tuple((2*r*t+1)**i for i in range(k))
        shifts = {dot(a, v) for v in exponents(k, t)}
        for m in (11, 26, 70, 250):
            h = next(j for j in range(m+1) if comb(k+j-1, j) >= m)
            size = len({i+x for i in range(m) for x in shifts})
            assert (size*comb(k+h-1, h))**r*m >= (m*comb(k+h+t-1, h+t))**r
            local += 1
    print("上影下界抽查、齐次整层等号、局部提升", exact, layers, local)


def verify_inversion():
    count = 0
    for h in range(2, 17):
        grouped = [[2**(10*h*i)+u for u in [F(0)]+[F(1, 2**(3*j)) for j in range(1, h+1)]]
                   for i in range(1, h+1)]
        vals = [x for row in grouped for x in row]

        def octave(x):
            assert x > 0
            e = x.numerator.bit_length()-x.denominator.bit_length()
            return e-int(x < F(2)**e)

        raw = {octave(1/row[0]-1/x) for row in grouped for x in row[1:]}
        inv = {octave(abs(x-y)) for x, y in combinations(vals, 2)}
        assert len(raw) == h*h
        assert len(inv) <= 4*h
        count += 1
    print("反演前后差值尺度比较", count)


if __name__ == "__main__":
    verify_exponents()
    verify_charts()
    verify_secant_order()
    verify_endpoints()
    verify_growth()
    verify_inversion()
