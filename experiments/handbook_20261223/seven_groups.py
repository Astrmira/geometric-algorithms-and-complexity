"""核验七元组行列式、两个切口及倒序选值和急降链的抽取。"""

from fractions import Fraction
from itertools import combinations, product


def det(columns):
    a = [list(row) for row in zip(*columns)]
    prev = 1
    sign = 1
    for j in range(len(a)-1):
        k = next(row for row in range(j, len(a)) if a[row][j])
        if j != k:
            sign = -sign
            a[k], a[j] = a[j], a[k]
        p = a[j][j]
        for i in range(j+1, len(a)):
            for l in range(j+1, len(a)):
                value = a[i][l]*p - a[i][j]*a[j][l]
                a[i][l], rem = divmod(value, prev)
                assert rem == 0
        prev = p
    return sign*a[-1][-1]


def dyadic(z):
    # 两次向下取整，全部比较都在整数或有理数上进行。
    k = z.numerator.bit_length()-z.denominator.bit_length()
    if z < 2**k:
        k -= 1
    assert 1 <= k and 2**k <= z < 2**(k+1)
    return 1 << (k.bit_length()-1)


def seven_groups():
    checked = reversals = 0
    for index, reverse, pattern in product([1, 3], [False, True], range(3)):
        gaps = [[17]*8, [13+i*i for i in range(8)], [33-2*i for i in range(8)]][pattern]
        centers = [1+sum(gaps[:i+1]) for i in range(7)]
        for bits in product(range(2), repeat=7):
            es = [v+w for v, w in zip(centers, bits)]
            p, q = index, index+1
            levels = [(1+sum(gaps)-u if reverse else u) for u in es]
            u = 5-index if reverse else index
            v = u-1 if reverse else u+1
            scale = [(-1)**i*(i+1) for i in range(7)]
            columns = []
            for i, level in enumerate(levels):
                row = [scale[i] << (j*level) for j in range(6)]
                # 施加非对角可逆变换，避免依赖坐标轴及行的特殊顺序。
                columns.append([row[5]]+[row[j]+3*row[j+1] for j in range(5)])
            anchors = [columns[i] for i in range(7) if i not in (p, q)]
            a, b = det([*anchors, columns[p]]), det([*anchors, columns[q]])
            raw = Fraction(a, b)
            expected = Fraction(scale[p] << (u*levels[p]), scale[q] << (u*levels[q]))
            assert Fraction(1, 2) < raw/expected < 2
            wp = (abs(scale[p]) << (v*levels[p]))*Fraction(2 if bits[p] else 1, 1 if bits[p] else 2)
            wq = (abs(scale[q]) << (v*levels[q]))*Fraction(2 if bits[q] else 1, 1 if bits[q] else 2)
            value = abs(raw)*wq/wp
            growth = es[q]-es[p]
            assert 2**(growth-3) <= value <= 2**(growth+3)
            step = dyadic(value)
            assert 4*step >= growth and step <= 2*growth
            checked += 1
            reversals += int(reverse)
    return checked, reversals


def menus():
    checks = 0
    for L in [Fraction(1), Fraction(5, 4), Fraction(7, 3), Fraction(5)]:
        for g in range(1, 201):
            for step in [1 << i for i in range(12)]:
                if 4*L*step < g:
                    continue
                for x in [1, Fraction(g+1, 2), g]:
                    count = -((-2*x)//step)
                    assert 1 <= count <= -((-8*L)//1)
                    term = Fraction(count*step, 2)
                    assert x <= term <= x+Fraction(step, 2)
                    checks += 1
    return checks


def nested_and_rapid():
    good = bad = 0
    for L in [1, 2, 4, 9]:
        for vals in combinations(range(1, 14), 5):
            x = (0, *vals)
            triples = list(combinations(x, 3))
            if all(y-z <= L*(w-y) for z, y, w in triples):
                for z, p, q in combinations(vals[:-1], 3):
                    assert z <= L*(q-p)
                    step = 1 << ((q-p).bit_length()-1)
                    assert z <= 4*L*step and step <= 2*(vals[-1]-z)
                good += 1
    for L, h, m in product(range(2, 12), range(2, 7), range(3, 10)):
        gaps = [(L+2)**i for i in reversed(range(h*(m-1)))]
        t = [sum(gaps[:h*i]) for i in range(m)]
        for x, y, z in combinations(t, 3):
            assert y-x > (L**h-1)*(z-y)
            bad += 1
    return good, bad


if __name__ == "__main__":
    print("精确七元组、倒序、指数步长、同色非急降序列、急降子序列三元组",
          *seven_groups(), menus(), *nested_and_rapid())
