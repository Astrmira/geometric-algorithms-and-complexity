"""长管换元、沿根求导、移动位置和截断系数的有限核验。"""

from fractions import Fraction
from itertools import product


def plus(*terms):
    out = {}
    for f in terms:
        for v, c in f.items():
            out[v] = out.get(v, 0)+c
    return {v: c for v, c in out.items() if c}


def scale(f, a):
    return {v: c*a for v, c in f.items() if c*a}


def mul(*terms):
    out = {(0, 0, 0): 1}
    for f in terms:
        z = {}
        for i, a in out.items():
            for j, b in f.items():
                k = tuple(x+y for x, y in zip(i, j))
                z[k] = z.get(k, 0)+a*b
        out = {v: c for v, c in z.items() if c}
    return out


one = mul()
x, y, s = [{tuple(int(i == j) for i in range(3)): 1} for j in range(3)]


def derivative(f, axis):
    out = {}
    for v, c in f.items():
        if v[axis]:
            k = list(v)
            k[axis] -= 1
            out[tuple(k)] = c*v[axis]
    return out


def evaluate(f, xyz):
    return sum(c*xyz[0]**i*xyz[1]**j*xyz[2]**k
               for (i, j, k), c in f.items())


def substitute(f, a, b, c):
    return plus(*(scale(mul(*([a]*i+[b]*j+[c]*k)), u)
                  for (i, j, k), u in f.items()))


def check_chart():
    # 新坐标依次为长坐标和两个横向坐标。
    p = (plus(scale(one, 3), x), plus(scale(one, -5), s, mul(plus(y, scale(one, 2)), x)),
         plus(scale(one, 2), y))
    q = (plus(scale(one, 3), y), plus(scale(one, -5), s), plus(scale(one, 2), x))
    n = 0
    for i, j, k in product(range(4), repeat=3):
        f = {(i, j, k): 1}
        dp = plus(derivative(f, 0), mul(s, derivative(f, 1)))
        dq = derivative(f, 2)
        for chart, target in ((p, dp), (q, dq)):
            g = substitute(f, *chart)
            assert derivative(g, 0) == substitute(target, *chart)
            assert max(a+b+c for a, b, c in g) <= 2*(i+j+k)
            n += 1
    return n


def check_flow():
    # 三变量在这里依次代表参数、函数值、导数。
    # 隐式方程沿函数值为参数三次方的分支精确成立，另有一份近根。
    total = 0
    for gap in (1, 10**7):
        u = plus(s, scale(mul(x, x), -3))
        h = plus(mul(u, plus(scale(u, gap), one)), y, scale(mul(x, x, x), -1))

        def along(f):
            return plus(derivative(f, 0), mul(s, derivative(f, 1)))

        a, c = derivative(h, 2), along(h)
        f, b = s, 0
        for order, exact in enumerate((lambda t: 3*t*t, lambda t: 6*t, lambda t: 6,
                                       lambda t: 0, lambda t: 0)):
            for t in (-2, 0, 1, 3):
                z = (t, t**3, 3*t*t)
                assert evaluate(h, z) == 0 and evaluate(a, z) != 0
                assert evaluate(f, z) == exact(t)*evaluate(a, z)**b
                total += 1
            if order == 4:
                break
            f = plus(mul(a, a, along(f)), scale(mul(a, c, derivative(f, 2)), -1),
                     scale(mul(f, a, along(a)), -b),
                     scale(mul(f, c, derivative(a, 2)), b))
            b += 2
    return total


def check_runs():
    total = 0
    for tags in product((-1, 0, 1), repeat=6):
        for lower in (1, 2, 4):
            i = runs = removed = 0
            seen = {-1: 0, 1: 0}
            while i < len(tags):
                j = i+1
                while j < len(tags) and tags[i] == tags[j]:
                    j += 1
                if tags[i]:
                    runs += 1
                    if j-i < lower:
                        removed += j-i
                    else:
                        seen[tags[i]] = 1
                i = j
            assert removed <= runs*(lower-1)
            for a, hit in seen.items():
                assert hit*lower <= tags.count(a)
            total += 1
    return total


def rank(mat):
    basis = {}
    for values in mat:
        u = list(map(Fraction, values))
        for j in range(len(u)):
            if not u[j]:
                continue
            if j not in basis:
                basis[j] = [a/u[j] for a in u]
                break
            u = [a-u[j]*b for a, b in zip(u, basis[j])]
    return len(basis)


def check_jet():
    # 直接检查把截距换成截距减横坐标乘参数后，每阶增加的横次数。
    count = 0
    for a, b, c in product(range(4), repeat=3):
        f = mul(*([x]*a+[y]*b+[s]*c))
        p = substitute(f, x, plus(scale(one, 2), y), plus(scale(one, 3), scale(mul(x, y), -1)))
        assert all(i <= a+j for i, j, k in p)
        for t in (0, 2, -3):
            assert evaluate(p, (5, t, 0)) == 5**a*(2+t)**b*(3-5*t)**c
        count += 1
    # 取点端多项式为参数乘横坐标的高次幂。每个参数次数块是幂矩阵。
    for d, k, j in ((1, 2, 3), (2, 1, 4), (3, 2, 4)):
        cols = list(product(range(d+1), range(k+1), range(j+1)))
        mat = [[int(t == l+b)*v**(a+(d+1)*b) for a, b, l in cols]
               for v in range(1, (d+1)*(k+1)+1) for t in range(4*j+1)]
        assert rank(mat) == len(cols)
        # 只读最初几阶时，最后一列还没有出现。
        assert rank(mat[::4*j+1]) < len(cols)
        count += 1
    return count


if __name__ == "__main__":
    print(f"两管换元 {check_chart()} 项，隐式分支 {check_flow()} 项，"
          f"连续符号 {check_runs()} 组，截断与幂矩阵 {check_jet()} 组，全部通过。")
