"""第 1593、1597、1598、1600 至 1601 篇中的多项式和投影核验。"""

from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement, product
from math import comb


def reduced(rows, cols):
    mat = [list(map(Q, row)) for row in rows]
    at = 0
    for j in range(cols):
        k = next((i for i in range(at, len(mat)) if mat[i][j]), None)
        if k is None:
            continue
        mat[at], mat[k] = mat[k], mat[at]
        pivot = mat[at][j]
        mat[at] = [x/pivot for x in mat[at]]
        for i, row in enumerate(mat):
            if i == at or not row[j]:
                continue
            mat[i] = [x-row[j]*y for x, y in zip(row, mat[at])]
        at += 1
    return mat, at


def exponents():
    """核对单项式编码与小型矩阵余子式的次数上限。"""
    count = 0
    for n, d, k in ((2, 2, 1), (3, 2, 1), (4, 3, 1), (3, 3, 2)):
        length = k*(d+1)+1
        base = length+1
        values = {sum(base**j for j in pick)
                  for s in range(length+1)
                  for pick in combinations_with_replacement(range(d*n), s)}
        assert len(values) == comb(d*n+length, length)
        count += len(values)
    assert 4*(5+1)+2 == 26
    return count


def lines():
    """枚举四直线的方程，一般原点下的额外共点必须来自原平面共点。"""
    source = [(a, b) for a in range(-2, 4) for b in (-2, 0, 2)]
    # 方程为 y-ax=b，法向量是 (-a,1)。
    origin = (Q(1, 127), Q(1, 127**2))
    rhs = {(a, b): b+a*origin[0]-origin[1] for a, b in source}
    assert all(rhs.values())
    assert all(a != c or rhs[a, b]**2 != rhs[c, d]**2
               for (a, b), (c, d) in combinations(source, 2))
    count = hits = 0
    for group in combinations(source, 4):
        if len({a for a, b in group}) < 4:
            continue
        normal = [[a*a, -2*a, 1, rhs[a, b]**2] for a, b in group]
        sol, size = reduced(normal, 3)
        assert size == 3
        (a, b), (c, d) = group[:2]
        x = Q(d-b, a-c)
        y = a*x+b
        joined = all(y == a*x+b for a, b in group)
        assert joined == (sol[-1][-1] == 0)
        if joined:
            u, v = x-origin[0], y-origin[1]
            assert [row[-1] for row in sol[:3]] == [u*u, u*v, v*v]
            hits += 1
        count += 1
    assert 0 < hits < count
    return count, hits


def lift(x, y):
    s = x*x+y*y
    return (1, x, y, x*x, x*y, y*y, x*s, y*s, s*s)


def circles():
    """用有理圆参数逐项展开四条消失关系、平方暴露式及求值秩。"""
    count = 0
    for a, b, r in product(range(-2, 3), range(-2, 3), (Q(1, 2), 1, 3)):
        rows = []
        aa, bb, c = -2*a, -2*b, a*a+b*b-r*r
        for t in range(-5, 6):
            x = a+r*Q(1-t*t, 1+t*t)
            y = b+r*Q(2*t, 1+t*t)
            for offset in (0, 1, 2):
                f = lift(x+offset, y)
                if not offset:
                    rows.append(f)
                _, u, v, xx, xy, yy, xs, ys, ss = f
                s = xx+yy
                pol = s+aa*u+bb*v+c
                assert (pol, u*pol, v*pol, s*pol) == (
                    s+aa*u+bb*v+c, xs+aa*xx+bb*xy+c*u,
                    ys+aa*xy+bb*yy+c*v, ss+aa*xs+bb*ys+c*s,
                )
                coef = (c*c, 2*aa*c, 2*bb*c, aa*aa+2*c, 2*aa*bb,
                        bb*bb+2*c, 2*aa, 2*bb, 1)
                assert sum(h*j for h, j in zip(coef, f)) == pol**2
                count += 1
        assert reduced(rows, 9)[1] == 5
    assert reduced([lift(x, y) for x, y in product(range(5), repeat=2)], 9)[1] == 9
    return count


def unit_tables():
    """用中心与输入点任意交叠的两色点集核对两个方向的单位距离换算。"""
    points = list(product(range(3), repeat=2))
    undirected = [(1 << i, 1 << j) for i, j in combinations(range(len(points)), 2)
                  if sum((x-y)**2 for x, y in zip(points[i], points[j])) == 1]
    sizes = range(1 << len(points))
    pairs = {s: sum(bool(s & i and s & j) for i, j in undirected) for s in sizes}
    for p, c in product(sizes, repeat=2):
        inc = sum(int(bool(p & i and c & j))+int(bool(p & j and c & i))
                  for i, j in undirected)
        assert 2*pairs[p & c] <= inc <= 2*pairs[p | c]
        if p == c:
            assert inc == 2*pairs[p]
    return len(sizes)**2


if __name__ == "__main__":
    print("显式投影的不同指数数目", exponents())
    print("四直线方程组与公共原像", *lines())
    print("圆的消失关系、平方暴露式和行秩", circles())
    print("平面单位距离与点圆关联两向核验", unit_tables())
