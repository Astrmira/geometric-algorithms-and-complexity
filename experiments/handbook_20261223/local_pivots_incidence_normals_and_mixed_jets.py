"""核对小主元、三步坐标与不交换的变形算子。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import factorial
from random import Random


def determinant(rows):
    if not rows:
        return F(1)
    return sum((-1)**j*x*determinant([r[:j]+r[j+1:] for r in rows[1:]])
               for j, x in enumerate(rows[0]))


def combine(c, rows):
    return [sum(x*y for x, y in zip(c, column)) for column in zip(*rows)]


def pivot():
    rng = Random(2606)
    examples = 0
    for b, exp in product(range(1, 5), (0, 18, 84)):
        # 故意让最后一个主元很小，再添一个冗余列。
        a = [[F(int(i == j), 10**(exp*(j == b-1))) for j in range(b)] for i in range(b)]
        a += [combine([rng.randint(-5, 5) for _ in range(b)], a[:b]) for _ in range(4)]
        z = [r+[sum(r)] for r in a]
        target = [[F(rng.randint(-8, 8)) for _ in range(5)] for _ in range(b)]
        noise = F(1, 10**93)
        vals = [[v+noise*rng.randint(-1, 1) for v in combine(r, target)] for r in a]
        choices = combinations(range(len(a)), b)
        keep = max(choices, key=lambda h: abs(determinant([a[i] for i in h])))
        mat = [a[i] for i in keep]
        den = determinant(mat)
        assert den
        for i, row in enumerate(a):
            c = [determinant(mat[:j]+[row]+mat[j+1:])/den for j in range(b)]
            assert max(map(abs, c)) <= 1
            assert combine(c, [z[t] for t in keep]) == z[i]
            approx = combine(c, [vals[t] for t in keep])
            assert max(abs(x-y) for x, y in zip(approx, vals[i])) <= (1+b)*noise
            examples += 1
    return examples


def splice():
    rng = Random(2608)
    count = 0
    for _ in range(200):
        ta, ua, z, up, ti, ui, tb, ub = [F(rng.randint(-30, 30), 9) for _ in range(8)]
        if tb == z:
            continue
        e1, e2, e3 = ua+up-ta*z, up+ui-z*ti, ui+ub-ti*tb
        assert ta*z-ua+e1 == up
        assert (ua+ub-ta*z+e2-e1-e3)/(tb-z) == ti
        assert ti*tb-ub+e3 == ui
        for k in range(8):
            da, dua, dz, dup, di, dui, db, dub = [F(int(k == j)) for j in range(8)]
            de1 = dua+dup-z*da-ta*dz
            de2 = dup+dui-ti*dz-z*di
            de3 = dui+dub-tb*di-ti*db
            assert z*da+ta*dz-dua+de1 == dup
            assert (dua+dub-z*da-ta*dz+de2-de1-de3-ti*(db-dz))/(tb-z) == di
            assert tb*di+ti*db-dub+de3 == dui
            count += 1
    return count


def jets(s):
    # 曲面由 z(1-xy)=1 给出。两个提升方向分别为 ∂x+yz²∂z 和 ∂y+xz²∂z。
    # 在这组方向上加入一个在曲面上为零的项，检验不交换情形的全部混合系数。
    def add(poly, key, value):
        poly[key] = poly.get(key, F(0))+value
        if not poly[key]:
            del poly[key]

    def op(poly, side):
        out = {}
        for (i, j, k), a in poly.items():
            if side == 0:
                add(out, (i-1, j, k), a*i)
                add(out, (i, j+1, k+1), a*k)
                add(out, (i, j, k), a*k)
                add(out, (i+1, j+1, k), -a*k)
                add(out, (i, j, k-1), -a*k)
            else:
                add(out, (i, j-1, k), a*j)
                add(out, (i+1, j, k+1), a*k)
        return out

    x, y = F(2, 5), F(3, 7)
    z = 1/(1-x*y)

    def value(poly):
        return sum(a*x**i*y**j*z**k for (i, j, k), a in poly.items())

    initial = {(0, 0, 1): F(1)}
    equation = {(0, 0, 1): F(1), (1, 1, 1): F(-1), (0, 0, 0): F(-1)}
    assert op(op(initial, 0), 1) != op(op(initial, 1), 0)
    coeffs = {}
    for order in range(s+1):
        for word in product(range(2), repeat=order):
            f, g = initial, equation
            for side in word:
                f, g = op(f, side), op(g, side)
            assert not value(g)
            add(coeffs, (word.count(0), word.count(1)), value(f)/factorial(order))
    check = {}
    for (i, j), a in coeffs.items():
        for u, v, b in ((0, 0, 1-x*y), (1, 0, -y), (0, 1, -x), (1, 1, -1)):
            if i+j+u+v <= s:
                add(check, (i+u, j+v), a*b)
    assert check == {(0, 0): F(1)}
    return len(coeffs)


if __name__ == "__main__":
    print(f"主元表示与扰动核对 {pivot()} 行，三步反解与微分核对 {splice()} 列。")
    print(f"六阶变形中逐项核对 {jets(6)} 个系数。")
    print("局部选基、连接处的关联残差与混合导数核验通过。")
