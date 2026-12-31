"""用有理数核对小盒坐标、两端微分和交换子恒等式。"""

from fractions import Fraction as Q
from itertools import product
from math import comb


def derivative(poly, axis):
    out = {}
    for powers, value in poly.items():
        mult = powers[axis]
        if mult:
            key = list(powers)
            key[axis] -= 1
            out[tuple(key)] = value*mult
    return out


def difference(a, b):
    return {p: a.get(p, 0)-b.get(p, 0) for p in a.keys() | b.keys()
            if a.get(p, 0) != b.get(p, 0)}


def along_row(f):
    g = {(i, j, k+1): -v for (i, j, k), v in derivative(f, 1).items()}
    return difference(derivative(f, 0), g)


def along_pencil(f):
    return derivative(f, 2)


def bracket(a, b):
    return lambda f: difference(a(b(f)), b(a(f)))


def evaluate(f, x, y, s):
    return sum(v*x**i*y**j*s**k for (i, j, k), v in f.items())


def verify():
    central = bracket(along_pencil, along_row)
    count = 0
    for i, j, k in product(range(6), repeat=3):
        f = {(i, j, k): 1}
        assert central(f) == derivative(f, 1)
        for operator in (along_row, along_pencil):
            assert not bracket(operator, central)(f)
        for h in (Q(1, 3), Q(1, 7)):
            x0, y0, s0 = 2, -1, 3
            x, s, b = x0+h/2, s0+h/3, y0-(s0+h/3)*x0+h*h/4
            y = b+s*x
            X, S = (x-x0)/h, (s-s0)/h
            Y, B = (y-y0-s0*(x-x0))/h**2, (b+s*x0-y0)/h**2
            assert Y == S*X+B
            g = f
            for l in range(4):
                # 在原横坐标方向展开两个因子的乘积。
                value = sum(comb(i, a)*comb(j, l-a)*X**(i-a)*Y**(j-l+a)*S**(k+l-a)
                            for a in range(l+1) if a <= i and l-a <= j)
                assert evaluate(g, X, Y, S)/h**l == value*(1, 1, 2, 6)[l]/h**l
                g = along_row(g)
            count += 1
    return count


if __name__ == "__main__":
    print(f"小盒及行内展开 {verify()} 组，中心导子与两个三重交换子核对通过。")
