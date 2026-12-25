"""逐项复算三次矩分组与复射影画法证明用到的有限恒等式。

全部使用整数或有理数。复向量由整数对表示。
有限样本不验证极小分布的存在、谱计数渐近式或所有画法的比较定理。
"""
from fractions import Fraction as F
from itertools import combinations, product
from math import prod


def dot(u, v):
    return sum(a * b for a, b in zip(u, v))


def matmul(a, b):
    return [[dot(row, col) for col in zip(*b)] for row in a]


def average(rows, weights):
    return [dot(col, weights) for col in zip(*rows)]


def rational_models():
    for d in range(1, 5):
        # 先做有理正交反射，再缩放坐标。允许协方差有重根和零根。
        v = list(range(1, d + 1))
        q = [[int(i == j) - F(2 * x * y, dot(v, v))
              for j, y in enumerate(v)] for i, x in enumerate(v)]
        for tail in (0, 1, 2):
            s = [F(i + 1, 3) for i in range(d)]
            s[-1] = F(tail, 3)
            p, rows = [], []
            for bits in product(range(2), repeat=d):
                a = [F(j + 2, 3) for j in range(d)]
                z = [x if b else -1 / x for b, x in zip(bits, a)]
                p.append(prod((1 if b else x*x) / (1+x*x)
                              for b, x in zip(bits, a)))
                rows.append([t * dot(row, z) + F(j+1, 13)
                             for j, (t, row) in enumerate(zip(s, q))])
            yield p, rows, s


def variation(p, rows, s):
    assert sum(p) == 1
    mu = average(rows, p)
    z = [[x-y for x, y in zip(row, mu)] for row in rows]
    active = [j for j, t in enumerate(s) if t]
    for j, k in product(range(len(s)), repeat=2):
        assert sum(w * u[j] * u[k] for w, u in zip(p, z)) == (s[j]**2 if j == k else 0)
    if not active:
        assert all(not any(row) for row in z)
        return 0

    # 分别用坐标和单标签中心化指示函数作扰动，直接平方矩阵级数。
    tests = [[u[i] for u in z] for i in active]
    tests += [[int(i == j) - w for j in range(len(p))] for i, w in enumerate(p)]
    total = F(0)
    for h, f in enumerate(tests):
        assert dot(p, f) == 0
        fp = [v*w for v, w in zip(f, p)]
        a = average(z, fp)
        c = [[sum(v*u[j]*u[k] for v, u in zip(fp, z)) for k in active] for j in active]
        d1 = [[x/(s[j]+s[k]) for x, k in zip(row, active)] for row, j in zip(c, active)]
        sq = matmul(d1, d1)
        d2 = [[-2*(a[j]*a[k]+x)/(s[j]+s[k]) for x, k in zip(row, active)]
              for row, j in zip(sq, active)]
        diag = [[s[j] if j == k else 0 for k in active] for j in active]
        l1, r1 = matmul(diag, d1), matmul(d1, diag)
        l2, r2 = matmul(diag, d2), matmul(d2, diag)
        for i, j in enumerate(active):
            for b, k in enumerate(active):
                assert l1[i][b] + r1[i][b] == c[i][b]
                assert l2[i][b] + r2[i][b] + 2*sq[i][b] == -2*a[j]*a[k]
        curvature = -sum(row[i] for i, row in enumerate(d2))
        pair = sum(x*x/(s[j]*s[k]*(s[j]+s[k]))
                   for row, j in zip(c, active) for x, k in zip(row, active))
        assert curvature == sum(a[j]**2/s[j] for j in active) + pair/2
        if h < len(active):
            total += curvature

    term = F(0)
    for i, j, k in product(active, repeat=3):
        m = sum(w*u[i]*u[j]*u[k] for u, w in zip(z, p))
        raw = sum(w*(u[i]*u[j]*u[k] - u[i]*u[j]*mu[k] -
                     u[j]*u[k]*mu[i] - u[k]*u[i]*mu[j]) for u, w in zip(rows, p))
        assert m == raw + 2*mu[i]*mu[j]*mu[k]
        x, y, t = s[i], s[j], s[k]
        assert x/(y+t)+y/(t+x)+t/(x+y) >= F(3, 2)
        term += m*m/(x*y*t)
    assert 4*total >= term + 4*sum(x**3 for x in s)
    return len(tests)


class Gaussian:
    """高斯整数只需共轭、加减和乘法。"""
    def __init__(self, x, y=0):
        self.x, self.y = x, y

    def conjugate(self):
        return Gaussian(self.x, -self.y)

    def __add__(self, other):
        if isinstance(other, int):
            return Gaussian(self.x + other, self.y)
        return Gaussian(self.x + other.x, self.y + other.y)

    __radd__ = __add__

    def __sub__(self, other):
        return Gaussian(self.x - other.x, self.y - other.y)

    def __mul__(self, other):
        return Gaussian(self.x*other.x - self.y*other.y, self.x*other.y + self.y*other.x)


def flags():
    def inner(a, b):
        return dot([x.conjugate() for x in a], b)

    def norm2(a):
        return inner(a, a).x

    def triple(a, b, c):
        num = inner(a, b)*inner(b, c)*inner(c, a)
        return F(num.x, norm2(a)*norm2(b)*norm2(c))

    def volume(a, b, c):
        det = sum(a[i]*(b[(i+1) % 3]*c[(i+2) % 3] -
                        b[(i+2) % 3]*c[(i+1) % 3]) for i in range(3))
        return F(norm2([det]), norm2(a)*norm2(b)*norm2(c))

    def row(*entries):
        return tuple(Gaussian(*z) if isinstance(z, tuple) else Gaussian(z) for z in entries)

    x = [row(1,0,0), row(0,1,0), row(0,0,1), row(1,(0,1),-1),
         row(1,1,(0,1)), row((0,2),-1,2), row((1,-1),2,(0,3))]
    y = [row(0,1,0), row(0,0,1), row(1,0,0), row(1,(0,-1),0),
         row(1,-1,0), row(1,(0,-2),0), row(2,(-1,-1),0)]
    assert all(norm2([inner(a, b)]) == 0 for a, b in zip(x, y))
    for a, b in zip(x, y):
        assert (F(1, 3)-triple(a, a, b))*2 == F(2, 3)
        assert (triple(a, a, a)-F(1, 3)) + (triple(b, b, b)-F(1, 3)) == F(4, 3)
    count = 0
    for side in (x, y):
        for n in range(1, len(side)+1):
            for group in combinations(side, n):
                weights = [F(2*i, n*(n+1)) for i in range(1, n+1)]
                pairs = list(zip(group, weights))
                det = sum(u*v*w*volume(a, b, c)
                          for (a, u), (b, v), (c, w) in combinations(pairs, 3))
                # 交换迹的循环次序后，将一、二、三份独立观测的项分开求和。
                first = sum(u*triple(a, a, a) for a, u in pairs)
                second = sum(u*v*triple(a, a, b) for (a, u), (b, v) in product(pairs, repeat=2))
                third = sum(u*v*w*triple(a, b, c)
                            for (a, u), (b, v), (c, w) in product(pairs, repeat=3))
                assert first - 3*second + 2*third == 6*det
                count += 1
    return count


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    counts = [variation(*case) for case in rational_models()]
    print("有理协方差模型、非退化支撑上的扰动次数", len(counts), sum(counts))
    print("复射影点与法向量的加权子表数", flags())
    print("平方根二阶导数、循环求和、中心化展开、旗标配对及行列式恒等式通过。")


if __name__ == "__main__":
    main()
