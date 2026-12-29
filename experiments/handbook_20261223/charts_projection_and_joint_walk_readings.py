"""核对小梯度、归一化、条件返回、按列选方向和多段有向和。"""

from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb, factorial, prod


def conditioning():
    # 三行四列，每个格子可在原事件外、差集中或具有特殊性质。
    # 同一行内只用两种数量，分档枚举使得每种计数都得到覆盖。
    stats = [(a, b) for a in range(5) for b in range(a+1)]
    trials = 0
    for rows in product(stats, repeat=3):
        weight = sum(b for _, b in rows)
        if not weight:
            continue
        gamma = F(weight, 12)
        left = [(a, b) for a, b in rows if F(a, 4) >= gamma/2]
        assert sum(b for _, b in left) >= weight/2
        # 固定一列后，按其可用行与原事件的全部搭配计算概率。
        required = (sum(b for _, b in left)+3)//4
        for chosen in combinations(left, required):
            assert F(sum(a for a, _ in chosen), 12) >= gamma*gamma/4
        trials += 1
    return trials


def lagrange():
    cases = 0
    # 从极小盒子上的值反读中心之外的点，检验拉格朗日系数。
    for d in range(1, 9):
        for scale in (5, 11, 30):
            low = F(-2, 3)
            step = F(1, d*2**scale)
            nodes = [low+j*step for j in range(d+1)]
            for x in (F(-4), F(0), F(3, 7)):
                vals = [prod((x-y)/(u-y) for y in nodes if y != u) for u in nodes]
                for k in range(d+1):
                    assert sum(a*v**k for a, v in zip(vals, nodes)) == x**k
                assert max(map(abs, vals)) <= (6/step)**d
                cases += 1
    return cases


def tiny_gradient():
    # 参数曲线 (t,t²,t³)。线性投影后在 t=a 有二阶临界点。
    cases = 0
    for a in (F(0), F(1, 3), F(-1, 4)):
        def f(t):
            return t**3-3*a*t**2+3*a**2*t
        for j in range(1, 21):
            r = F(1, 2**j)
            eps = 3*r*r
            assert f(a+r)-f(a-r) == 2*r**3 <= 2*r*eps
            assert max(abs(f(a+u*r)-a**3) for u in (-1, 1)) <= eps
            cases += 1
    return cases


def determinant(rows):
    n = len(rows)
    out = 0
    for perm in permutations(range(n)):
        inv = sum(perm[i] > perm[j] for i in range(n) for j in range(i+1, n))
        out += (-1)**inv*prod(rows[i][j] for i, j in enumerate(perm))
    return out


def column_test():
    cases = 0
    for r in range(1, 7):
        # r 条矩曲线各供一个切向量，行列式是带阶乘的范德蒙矩阵行列式。
        for ts in combinations(range(-3, 5), r):
            cols = [[(i+1)*t**i for i in range(r)] for t in ts]
            expected = factorial(r)*prod(v-u for u, v in combinations(ts, 2))
            assert determinant(cols) == expected
            cases += 1
    # 两个独立位置可填满平面，只取一个位置时存在固定二次关系。
    grid = range(-4, 5)
    assert all(t*t-t**2 == 0 for t in grid)
    values = [(x+y, x*x+y*y) for x, y in combinations(grid, 2)]
    matrix = [[x**i*y**j for i in range(3) for j in range(3-i)] for x, y in values]
    assert any(determinant(matrix[k:k+6]) for k in range(len(matrix)-5))
    return cases


def walk_sum(edges):
    exponents = ((1, 0, 1), (2, 0, 1), (1, 1, 1), (1, 0, 2), (1, 2, 0))
    return tuple(sum(w*x**r*s**j*b**k for w, x, s, b in edges) for r, j, k in exponents)


def blocks():
    # 由相邻点确定有理连线。奇数步分段需要保留边的实际方向。
    points = [(F(i), F((i**3+2*i) % 17)) for i in range(18)]
    edges = []
    area = 0
    for p, q in zip(points, points[1:]+points[:1]):
        x, y = p
        z, w = q
        s = (w-y)/(z-x)
        b = y-s*x
        assert s*z+b == w
        edges.extend(((1, x, s, b), (-1, z, s, b)))
        area += x*w-z*y
    assert len(edges) == 36
    values = walk_sum(edges)
    assert values[0] == area
    assert all(v for v in values)
    count = 0
    for lengths in sorted(set(permutations([7, 7, 7, 7, 8]))):
        for start in range(len(edges)):
            arr = edges[start:]+edges[:start]
            parts = []
            u = 0
            for k in lengths:
                parts.append(walk_sum(arr[u:u+k]))
                u += k
            assert tuple(map(sum, zip(*parts))) == values
            count += 1
    assert comb(6, 3)-comb(5, 2)-(4+2)+1 == len(values)
    return count, values


if __name__ == "__main__":
    print("条件化后回到原乘积事件的非空计数组数", conditioning())
    print("小盒拉格朗日求值核验数", lagrange())
    print("小梯度临界值样本数", tiny_gradient())
    print("逐因子取列得到非零导数子式的样本数", column_test())
    n, total = blocks()
    print("三十六步闭游走分段数和五个有理读数", n, "，".join(map(str, total)))
