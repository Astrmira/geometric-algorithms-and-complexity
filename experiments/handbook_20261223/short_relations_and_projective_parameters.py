"""手册第二问 1896 至 1898。精确核验参数消元、重根读数、射影换元。"""
from fractions import Fraction as Q
from itertools import permutations, product
from sympy import Matrix, Poly, expand, symbols


def integer_relation():
    """从三个有理函数的降幂矩阵核恢复不含两个参数的关系。"""
    a, b, x, y, z = symbols("a b x y z")
    numerators = (a+b, a-b, a*a-b*b)
    denominators = (1+a, 1+b, (1+a)*(1+b))
    powers = list(product(range(3), repeat=3))
    columns = []
    for indices in powers:
        p = 1
        for u, v, j in zip(numerators, denominators, indices):
            p *= u**j * v**(2-j)
        columns.append(Poly(expand(p), a, b).as_dict())
    keys = sorted(set().union(*(set(c) for c in columns)))
    mat = Matrix([[c.get(key, 0) for c in columns] for key in keys])
    kernel = mat.nullspace()
    assert kernel
    for vector in kernel:
        # 将每一列关系直接代回为整数恒等式。
        scale = 1
        for coefficient in vector:
            scale *= int(coefficient.q)
        integer = scale*vector
        expression = sum(c*x**i*y**j*z**k for c, (i, j, k) in zip(integer, powers))
        assert expression != 0 and all(v.q == 1 for v in integer)
        assert expression.subs(z, x*y).expand() == 0
        assert mat*integer == Matrix.zeros(len(keys), 1)
    return len(keys), len(columns), len(kernel)


def root_readout():
    """首系数可以趋零，指定根可为非实根，逐个核对归一化乘积估计。"""
    x = symbols("x")
    count = 0
    for n, r, degree, t in product((4, 18, 65), (-3, 0, 2), (1, 2, 4), (-2, 1)):
        h = 10**n
        # 一对非实根的实部是 r，另有远根和有重数的实根。
        f = Poly(((h*x-h*r)**2+1)*(x-h)*(x-t)**degree, x)
        target = Q(r*h+1, h)
        norm = max(abs(int(c)) for c in f.all_coeffs())
        residual = abs(Q(f.eval(target)))/norm
        # 用 1+|根| 的有理上界，核对最小归一化距离的 D 次方。
        ratios_sq = (Q(2, h*h) / (1+abs(r)+Q(1, h))**2,
                     ((target-h)/(1+h))**2, ((target-t)/(1+abs(t)))**2)
        assert min(ratios_sq)**f.degree() <= residual*residual
        assert abs(target-r) == Q(1, h)
        count += 1
    return count


def cross_ratio(a, b, c, x):
    return (x-b)*(c-a)/((x-a)*(c-b))


def inverse(a, b, c, z):
    return (a*(c-b)*z-b*(c-a))/((c-b)*z-(c-a))


def charts():
    """用极小行列式和跨越极点的坐标，检查交比及逆分式。"""
    count = 0
    for a, b, c, t in permutations(map(Q, range(-3, 4)), 4):
        z = cross_ratio(a, b, c, t)
        assert inverse(a, b, c, z) == t
        for e in (Q(1), Q(1, 10**60)):
            def project(x):
                return (2*x+1+e)/(2*x+1)
            assert cross_ratio(*map(project, (a, b, c, t))) == z
            u = z+Q(1, 10**12)
            d = (c-b)*u-(c-a)
            assert (inverse(a, b, c, u)-t)*d == (a-t)*(c-b)*(u-z)
            count += 1
    return count


def dimension_bound():
    """不等式使用整数幂，覆盖零参数和多参数。"""
    count = 0
    for r, degree in product(range(1, 17), (2, 5, 9, 37, 500)):
        width = (2*r*degree)**(3*r)
        assert degree**r * (r*width*degree+1)**(r-1) < (width+1)**r
        count += 1
    return count


if __name__ == "__main__":
    rows, cols, rank = integer_relation()
    print("参数矩阵", rows, "行", cols, "列，核维数", rank, "维数界", dimension_bound(), "组。")
    print("重根与非实根", root_readout(), "组，射影坐标与逆分式", charts(), "组。")
