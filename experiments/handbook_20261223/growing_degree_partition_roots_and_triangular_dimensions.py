"""精确核验加权次数、两中心的齐次系数、近重根与三角数。"""
from fractions import Fraction as Q
from itertools import product
from math import comb
from random import Random


def add(a, b):
    return [x+y for x, y in zip(a, b, strict=True)]


def evaluate(a, t):
    y = Q(0)
    for x in reversed(a):
        y = y*t+x
    return y


def interpolate(grid, values):
    """逐个添入节点，同时更新插值式和各节点一次因子的乘积。"""
    f, g = [], [Q(1)]
    for t, v in zip(grid, values, strict=True):
        s = (v-evaluate(f, t))/evaluate(g, t)
        f = add(f+[0], [s*x for x in g])
        g = add([0]+g, [-t*x for x in g]+[0])
    return f


def weighted():
    cnt = 0
    for d in [1, 2, 3, 9, 25, 81, 137, 1001]:
        for j in range(1, 31):
            n = 2**j
            r = 1
            while r*r <= n and r**3 <= n*d:
                r *= 2
            budget = 4*r
            size = sum(comb(budget-d*k+2, 2) for k in range(budget//d+1))
            assert size > n//2
            cnt += 1
        for k in range(1, 31):
            t = k*d
            for i in [0, 1, t//2, t-1, t]:
                for e in [0, (t-i)//d]:
                    assert i+e*d <= t
                    cnt += 1
    return cnt


def triangle(n):
    return [(i, l-i) for l in range(n+1) for i in range(l+1)]


def recover():
    """在一个中心用斜率恢复每个齐次项，再在另一个中心交叉检查。"""
    rng = Random(75)
    count = 0
    for d in range(1, 10):
        f = {(i, j):Q(rng.randrange(-10, 11), d+1) for i, j in triangle(d)}
        for a, b in [(Q(0), Q(0)), (Q(2, 5), Q(-1, 3))]:
            slopes = [Q(2*k-3, 7) for k in range(d+1)]
            positions = [Q(3*k-7, 5) for k in range(d+1)]
            lines = []
            for s in slopes:
                v = [sum(c*(a+x)**i*(b+s*x)**j for (i, j), c in f.items()) for x in positions]
                lines.append(interpolate(positions, v))
            for l in range(d+1):
                co = interpolate(slopes[:l+1], [v[l] for v in lines[:l+1]])
                for j, c in enumerate(co):
                    i = l-j
                    assert c == sum(v*comb(u, i)*comb(w, j)*a**(u-i)*b**(w-j)
                                    for (u, w), v in f.items() if u >= i and w >= j)
                    count += 1
                assert all(evaluate(co, s) == v[l] for v, s in zip(lines, slopes, strict=True))
    return count


def roots():
    count = 0
    for power in [3, 31, 159]:
        t = Q(1, 10**power)
        for x in [Q(-1, 64), Q(0), Q(1, 40)]:
            r = [x*x, x*x+t*(1+x), x*x+3*t*(1-x), (1-2*x)/t]
            c = [0, t, 3*t, 1/t]
            h = [t*t]
            for v in r:
                h = add([0]+h, [-v*z for z in h]+[0])
            for i in range(4):
                for j in range(i):
                    ratio = abs((r[i]-r[j])/(c[i]-c[j]))
                    assert Q(1, 2) <= ratio <= 2
                    count += 1
                z = r[i]+t**8
                value = abs(evaluate(h, z))
                scale = max(map(abs, h))
                assert value*16 <= scale
                assert min(abs(z-v) for v in r)**4 * scale <= (2*(1+abs(z)))**4 * value
                count += 1
    return count


def rank(rows):
    pivot = {}
    for raw in rows:
        v = list(map(Q, raw))
        for j, c in enumerate(v):
            if c and j in pivot:
                for l in range(j+1, len(v)):
                    v[l] -= c*pivot[j][l]
                v[j] = 0
            elif c:
                pivot[j] = [x/c for x in v]
                break
    return len(pivot)


def dimensions():
    """先用横竖行限制到双次数方块，再实际堆叠斜行的高次残差。"""
    counts = []
    for d in range(1, 9):
        basis = list(product(range(d+1), repeat=2))
        rows = []
        for s, b in product(range(1, d+1), range(d+1)):
            for k in range(d+1, 2*d+1):
                rows.append([comb(j, k-i)*s**(k-i)*b**(j-k+i) if 0 <= k-i <= j else 0
                             for i, j in basis])
        remain = len(basis)-rank(rows)
        assert remain == comb(d+2, 2)
        counts.append(remain)
    return counts


if __name__ == "__main__":
    print(f"加权预算 {weighted()} 项，两中心齐次系数 {recover()} 项，"
          f"根距与残差 {roots()} 项，逐行核维数 {dimensions()}。")
