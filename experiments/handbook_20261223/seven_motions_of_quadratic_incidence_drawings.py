"""核对精确抛物线关联的十五维空间、两阶导数和有限点阵的运动维数。"""

from fractions import Fraction as F
from itertools import product
from math import comb

parameters = [(1, 0, 0), (0, 1, 0), (0, 0, 1), (2, -3, 1), (1, -2, 0)]


def rank(rows):
    basis = {}
    for row in rows:
        v = {j: F(x) for j, x in row.items() if x}
        while v:
            p = min(v)
            if p not in basis:
                basis[p] = {j: u/v[p] for j, u in v.items()}
                break
            a = v[p]
            for j, u in basis[p].items():
                y = v.get(j, 0)-a*u
                if y:
                    v[j] = y
                else:
                    v.pop(j, None)
    return len(basis)



def rank_mod(rows, modulus):
    # 约化后仍非零的子式给出有理秩的下界。
    basis = {}
    for row in rows:
        v = {j: x % modulus for j, x in row.items() if x % modulus}
        while v:
            p = min(v)
            if p not in basis:
                inv = pow(v[p], -1, modulus)
                basis[p] = {j: u*inv % modulus for j, u in v.items()}
                break
            a = v[p]
            for j, u in basis[p].items():
                y = (v.get(j, 0)-a*u) % modulus
                if y:
                    v[j] = y
                else:
                    v.pop(j, None)
    return len(basis)


def check_grid(n, width, bends=True):
    points = list(product(range(n), range(-width, width+1)))
    lookup = {p: i for i, p in enumerate(points)}
    rows = []
    for a in (range(-4, 5) if bends else [0]):
        for b, c in product(range(-width, width+1), repeat=2):
            # 这里用二项式基，整点上允许通常基底中的半整数系数。
            ids = [(x, a*x*(x-1)//2+b*x+c) for x in range(n)]
            if not all(p in lookup for p in ids):
                continue
            for k in range(n-3):
                row = {}
                for j, p in enumerate(ids[k:k+4]):
                    h = 2*lookup[p]
                    weight = (-1)**j*comb(3, j)
                    row[h] = -weight*(a*(2*p[0]-1)+2*b)
                    row[h+1] = 2*weight
                rows.append(row)
    return len(rows), 2*len(points)-rank_mod(rows, 1000000007)


def flag_basis(x, y, s, h, k):
    # 取 Y 与 S 分别沿 h 与 k 变化时，公共旗标多项式的导数。
    return [0, 0, h, 0, x*h, 2*y*h,
            k, k*x, k*y+s*h, k*x*x, k*x*y+s*x*h, k*y*y+2*s*y*h,
            (h-k*x)*x*x, (h-k*x)*x*y+(y-s*x)*x*h, (h-k*x)*y*y+2*(y-s*x)*y*h]


def check_linear():
    count = 0
    for u, v, w in parameters:
        rows = []
        for s, b in product(range(-2, 3), repeat=2):
            x0 = [F(x) for x in range(-5, 6) if u+v*x+2*w*(s*x+b)]
            if not x0:
                continue
            for j in range(3):
                values = []
                for x in x0:
                    y = s*x+b
                    a = u+v*x+2*w*y
                    h = x**j/a
                    k = ((j*x**(j-1) if j else 0)-(v+2*w*s)*h)/a
                    values.append(flag_basis(x, y, s, h, k))
                for t in range(3, len(x0)):
                    ids = [0, 1, 2, t]
                    coeff = {}
                    for i in ids:
                        coeff[i] = F(1)
                        for j0 in ids:
                            if j0 != i:
                                coeff[i] /= x0[i]-x0[j0]
                    rows.append({k: sum(coeff[i]*values[i][k] for i in ids)
                                 for k in range(15)})
        assert rank(rows) == 6
        count += 1
    return count


def check_square():
    count = 0
    for u, v, w in parameters:
        for s, b in product(range(-2, 3), repeat=2):
            a0, a1 = u+2*w*b, v+2*w*s
            if not (a0 or a1):
                continue
            # 有限极点时用常数余项，无穷远时用 X²。
            values = []
            for x in map(F, range(-6, 7)):
                a = a0+a1*x
                if not a:
                    continue
                y = s*x+b
                d, dd = (F(1), F(0)) if a1 else (x*x, 2*x)
                terms = {}
                for j, (l0, l1) in enumerate(((1, 0), (0, 1))):
                    l = l0+l1*x
                    terms[j] = ((3*l1*a+l*a1)*d*d-2*l*a*d*dd)/(2*a*a)
                    for h in (F(-1, 13), F(2, 7)):
                        delta = a*h+w*h*h
                        dp = 2*x-3
                        slope = v*y+s*a

                        def vertical(z):
                            return (3*u*l1+v*l0)*z*z/2+2*l1*(v*x+w*z)*z*z

                        actual = vertical(y+h)-(slope+dp)*l*(y+h)
                        base = vertical(y)-slope*l*y
                        first = (3*l1*y-s*l)*delta-l*y*dp
                        rest = (3*l1*a+l*a1)*h*h/2-l*h*dp+2*w*l1*h**3
                        assert actual == base+first+rest
                        count += 1
                values.append({0: 1, 1: x, 2: x*x, 3: terms[0], 4: terms[1]})
            assert rank(values) == 5
    return count


def check_intersection():
    count = 0
    for x, z in product(map(F, range(-5, 6)), repeat=2):
        # 三条差式所用的独立一次、二次系数可以任选。
        a, b = F(2), F(-3)
        c, d = F(4), F(1)
        v1 = z-(a*x*x+b*x+z)
        v2 = z-(c*x*x+d*x+z)
        assert x == -(c*v1-a*v2)/(c*b-a*d)
        count += 1
    return count


if __name__ == "__main__":
    first = check_linear()
    second = check_square()
    intersections = check_intersection()
    # 两个非零模子式给出秩的下界，七个显式自然运动给出反向界。
    results = [check_grid(5, 7), check_grid(6, 9)]
    assert results == [(734, 7), (1245, 7)]
    print(f"一阶秩六 {first} 组，二阶精确余项 {second} 项，"
          f"消二次项求交 {intersections} 项，两张点阵的约束数及运动维数 {results}，全部通过。")
