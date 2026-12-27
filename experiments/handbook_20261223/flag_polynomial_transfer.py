"""手册第二问 1832、1833 的有限维算术核验，使用整数和有理数。"""
from fractions import Fraction
from math import comb, perm


def add_poly(target, key, value):
    target[key] = target.get(key, 0) + value
    if not target[key]:
        del target[key]


def basis(a, b):
    # 展开三元多项式，键依次是 X、Y、S 的幂。
    for n in range(a + 1):
        for u in range(n + 1):
            for k in range(b + 1):
                yield {(u, n - u, k): 1}
    for j in range(1, b + 1):
        for u in range(a + 1):
            for k in range(b - j + 1):
                yield {(u + r, a - u + j - r, k + r): (-1)**r * comb(j, r)
                       for r in range(j + 1)}


def evaluate(poly, x, y, s):
    return sum(c * x**i * y**j * s**k for (i, j, k), c in poly.items())


def derivative(poly):
    return {(i, j-1, k): c*j for (i, j, k), c in poly.items() if j}


def along_line(poly, degree):
    out = {}
    for (i, j, k), c in poly.items():
        for r in range(max(degree-i, 0), min(j, degree) + 1):
            val = c * comb(degree, r) * perm(i, degree-r) * perm(j, r)
            add_poly(out, (i-degree+r, j-r, k+r), val)
    return out


def rank(columns):
    # 稀疏有理消元，同样适用于坐标列和求值列。
    echelon = {}
    for vector in columns:
        v = dict(vector)
        while v:
            pivot = min(v)
            if pivot not in echelon:
                scale = Fraction(1, v[pivot])
                echelon[pivot] = {key: scale * c for key, c in v.items()}
                break
            factor = -v[pivot]
            for key, value in echelon[pivot].items():
                add_poly(v, key, factor * value)
    return len(echelon)


def test_spaces(a, b):
    dim = (a + 1) * (b + 1) * (a + b + 2) // 2
    polys = list(basis(a, b))
    assert len(polys) == rank(polys) == dim
    assert all(not along_line(poly, a+1) for poly in polys)
    # 独立从全部单项式上的微分方程计算核维数。
    ambient = [{(u, n-u, k): 1} for n in range(a+b+1)
               for u in range(n+1) for k in range(b+1)]
    nullity = len(ambient) - rank(along_line(mon, a+1) for mon in ambient)
    assert nullity == dim
    assert rank(map(derivative, polys)) == dim - (a+1)*(b+1)


def integrated(poly, x, y, s, gap):
    total = 0
    for (i, j, k), c in poly.items():
        for r in range(j+1):
            total += c * x**i * s**k * comb(j, r) * y**(j-r) * (-gap)**r / (r+1)
    return total


def test_ratios(b):
    polys = list(basis(1, b))
    derivs = list(map(derivative, polys))
    columns = []
    left, right = Fraction(-1, 3), Fraction(7, 8)
    for h in range(1, 81):
        x = Fraction(1 + (h * 31) % 83, 101)
        s = Fraction((h*h * 7) % 89 - 44, 53)
        q = Fraction((h**3 * 3) % 97 - 48, 103)
        gap = Fraction(1, 2**(20 + 3*h))
        y = s*x + q + gap
        data = {}
        for t, (poly, dpoly) in enumerate(zip(polys, derivs)):
            l = evaluate(poly, left, s*left+q, s)
            r = evaluate(poly, right, s*right+q, s)
            z = evaluate(poly, x, y, s) - ((right-x)*l + (x-left)*r)/(right-left)
            ratio = z / gap
            assert ratio == integrated(dpoly, x, y, s, gap)
            if ratio:
                data[t] = ratio
        columns.append(data)
    assert rank(columns) == (b+1)**2
    return len(columns) * len(polys)


def main():
    if not __debug__:
        raise RuntimeError("核验时必须保留断言")
    for a in range(6):
        for b in range(6):
            test_spaces(a, b)
    print("双次数各为零至五的 36 组基底、微分方程核维数与偏导秩一致。")
    count = sum(test_ratios(b) for b in range(5))
    print(f"核验 {count} 个有理弓高比与积分恒等式，最小弓高为二的负 260 次方。")
    print("斜率次数零至四的弓高比矩阵秩依次为 1、4、9、16、25。")


if __name__ == "__main__":
    main()
