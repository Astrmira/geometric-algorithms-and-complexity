"""精确核验对数微分、物理方向偏导、替换行的放大率及配对链。"""

from fractions import Fraction as Q
from itertools import combinations, product, permutations
from math import comb, factorial, prod
from random import Random


def solve_left(matrix, row):
    """解行向量乘方阵的方程，另用原矩阵回代。"""
    n = len(row)
    augmented = [list(map(Q, col))+[Q(v)] for col, v in zip(zip(*matrix), row)]
    for i in range(n):
        k = next(t for t in range(i, n) if augmented[t][i])
        augmented[i], augmented[k] = augmented[k], augmented[i]
        v = augmented[i][i]
        augmented[i] = [a/v for a in augmented[i]]
        for t in range(n):
            if t != i:
                multiple = augmented[t][i]
                augmented[t] = [a-multiple*b for a, b in zip(augmented[t], augmented[i])]
    answer = [eq[-1] for eq in augmented]
    assert [sum(a*b for a, b in zip(answer, col)) for col in zip(*matrix)] == list(row)
    return answer


def log_derivatives():
    """单变量根距离估计，另在没有公共零点的两变量系统中检查微分系数。"""
    univariate = systems = 0
    for roots in product(range(-2, 3), repeat=3):
        for s in (-7, -3, 1, 5, 9):
            x = Q(s, 2)
            factors = [x-r for r in roots]
            value = prod(factors)
            derivative = sum(prod(factors[:i]+factors[i+1:]) for i in range(3))
            if derivative:
                assert min(map(abs, factors)) <= 3*abs(value/derivative)
                univariate += 1
    for a, b, c in product((-3, -1, 1, 2), range(1, 6), (1, 10, 10000)):
        x, y, u = Q(a, 5), Q(b, 7), Q(c)
        res = [x*x+1, y-u*x]
        jac = [[2*x, 0], [-u, 1]]
        coeff = solve_left(jac, [0, 1])
        assert abs(y) <= 2*sum(abs(p*q) for p, q in zip(res, coeff))
        systems += 1
    return univariate, systems


def physical_gradient():
    """先在两坐标多项式中逐项求导，允许基的条件数很大。"""
    count = 0
    rng = Random(1986)
    for n, a, scale, sign in product(range(1, 9), (1, 7, 10**12), (1, 5, 10**14), (-1, 1)):
        g, h = Q(a), Q(a*scale)
        alpha = Q(sign*a*scale)
        beta = alpha*h/(g*10**12)
        table = {}
        for i in range(n+1):
            table[i, n-i] = Q((-1)**i*comb(n, i), g**i*h**(n-i))
        for i in range(n):
            table[i, n-1-i] = Q(rng.randrange(-10, 11), 20*g**i*h**(n-1-i))
        b = abs(alpha/g)**(n-1)
        v = sum(table[i, n-1-i]*alpha**i*beta**(n-1-i) for i in range(n))
        dp = sum(i*table[i, n-i]*alpha**(i-1)*beta**(n-i) for i in range(1, n+1))
        dq = sum((n-i)*table[i, n-i]*alpha**i*beta**(n-i-1) for i in range(n))
        de = dp*alpha+dq*beta
        assert abs(v) <= b
        assert n*b/2 < abs(dp*g) < 2*n*b
        assert n*b/2 < abs(dq*h) < 2*n*b
        assert n*b/2 < abs(de*g/alpha) < 2*n*b
        count += 1
    return count


def minors():
    """所有常数列位置都试算，用独立的全排列计算替换后的相对误差。"""
    count = shapes = 0
    rng = Random(1985)
    for s in range(1, 7):
        base = 100*factorial(s)
        for k in range(s+1):
            grid = [[Q(base)**(i*(j-k)) for j in range(s+1)] for i in range(s+1)]
            diagonal = prod(grid[i][i] for i in range(s+1))
            for perm in permutations(range(s+1)):
                if perm[k] != k:
                    assert prod(grid[i][v] for i, v in enumerate(perm))*base <= diagonal
                    count += 1
            for _ in range(7):
                arr = [[rng.choice((-1, 1))*v for j, v in enumerate(row) if j != k]
                       for row in grid]
                v = arr.pop(k)
                coeff = solve_left(arr, v)
                assert sum(map(abs, coeff)) <= Q(2*s*factorial(s), base)
                shapes += 1
    return count, shapes


def chains():
    """整幂模型中配对要求指数差相同，检查所有可用配对及分量数。"""
    cases = inside = cost = 0
    for m in range(2, 8):
        for values in combinations(range(10), m):
            for gap in range(1, 5):
                pairs = [(i, j) for i, x in enumerate(values) for j, y in enumerate(values)
                         if y-x == gap]
                sources = set(i for i, _ in pairs)
                targets = set(j for _, j in pairs)
                assert len(sources) == len(targets) == len(pairs)
                nxt = dict(pairs)
                blocks = []
                for j in sorted(set(range(m))-targets):
                    part = [j]
                    while part[-1] in nxt:
                        part.append(nxt[part[-1]])
                    blocks.append(part)
                assert sorted(i for part in blocks for i in part) == list(range(m))
                columns = set(values) | {v-gap for v in values}
                assert len(columns) == m+len(blocks)
                if len(blocks) >= 3:
                    assert 2+m-len(blocks) <= m-1
                    cost += 1
                if len(blocks) <= 2:
                    for t in range(m-1):
                        if values[t+1]-values[t] > gap:
                            assert blocks == [list(range(t+1)), list(range(t+1, m))]
                            inside += 1
                cases += 1
    return cases, inside, cost


if __name__ == "__main__":
    a, b = log_derivatives()
    print(f"一元根与对数导数 {a} 组，无公共实根系统的微分系数 {b} 组。")
    print(f"物理方向偏导比较 {physical_gradient()} 组。")
    a, b = minors()
    print(f"改变常数列归属的排列 {a} 个，替换行系数回代 {b} 组。")
    a, b, c = chains()
    print(f"配对链 {a} 组，内部双链 {b} 个切口，足够省出参数 {c} 组。")
