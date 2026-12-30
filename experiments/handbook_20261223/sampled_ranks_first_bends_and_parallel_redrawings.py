"""2142 至 2147 的秩、有限投影、前缀斜率和方向恢复核验。"""

from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import comb
import sympy as sp


def subsets(n):
    for size in range(n + 1):
        yield from combinations(range(n), size)


def bits_rank(items):
    """在二元域中做逐位消元。"""
    pivots = {}
    for value in items:
        while value:
            top = value.bit_length()
            if top in pivots:
                value ^= pivots[top]
            else:
                pivots[top] = value
                break
    return len(pivots)


def check_sampling():
    """展开所有抽样子集，直接将积分写成对数和再比较整数乘积。"""
    n = 8
    labels = [(u, v, d) for u, v, d in product(range(2), repeat=3)]
    x = [1 + 2*u for u, v, d in labels]
    w = [1 + 2*u + 4*v + 8*u*v for u, v, d in labels]
    y = [a + 16*d*b for a, b, (_, _, d) in zip(w, x, labels)]
    for j in range(0, n, 2):
        assert w[j] == w[j+1] and (y[j] ^ y[j+1]) >> 4 == x[j]
    all_ranks, all_free = [], []
    for values in (x, w, y):
        ranks = {s: bits_rank(values[j] for j in s) for s in subsets(n)}
        all_ranks.append(ranks)
        all_free.append({
            s: {j for j in range(n)
                if j not in s and ranks[tuple(sorted(s+(j,)))] > ranks[s]}
            for s in ranks
        })

    def polynomial(func):
        coeff = Counter()
        # 变量为 exp(-t)，每个标号入样的概率为一减该变量。
        for s in subsets(n):
            for j in range(len(s)+1):
                coeff[n-len(s)+j] += func(s) * comb(len(s), j) * (-1)**j
        return coeff

    def exp_integral(coeff):
        # 各项和为零、无常数项时，除以 t 积分后取指数为有理数。
        assert sum(coeff.values()) == coeff[0] == 0
        value = Fraction(1)
        for j in range(1, n+1):
            value *= Fraction(j)**(-coeff[j])
        return value

    rank_diff = polynomial(lambda s: all_ranks[2][s]-all_ranks[1][s])
    deriv = polynomial(lambda s: len(all_free[2][s]-all_free[1][s]))
    assert all(-j*rank_diff[j] == deriv[j] for j in range(n+1))
    b = exp_integral(deriv)
    count = 0
    for choices in product(range(2), repeat=n//2):
        m = {i for i in range(n) if choices[i//2]}
        coeff = polynomial(lambda s: len((all_free[1][s]-all_free[0][s]) & m))
        cost = exp_integral(coeff)
        assert cost >= 1 and b**4 * cost >= 2**len(m)
        if len(m) == n:
            assert cost > 1
        count += 1
    print(f"抽样秩的整数比较通过，子集 {2**n} 个，匹配 {count} 个。")


def check_parameters():
    """在每个端点处改变代入值，逐子集核对代入以前的秩差。"""
    t = sp.Symbol("t")
    funcs = [
        [t, 0, t+1, 1, 2*t, t+1],
        [0, t+1, t, 0, 0, 2],
        [1, t, t, -1, 3*t, 1],
    ]
    n = 6
    special = [[1, 1, 2, 2, 0, 0], [0, 0, 0, 0, 1, 1], [1, 0, 3, 1, 2, 4]]
    # 第三轮标号零、三在参数一处前两项都相等，第三项不同。
    for i, a, b, theta in [(0, 0, 1, 1), (0, 2, 3, 2),
                            (1, 0, 1, 0), (1, 4, 5, 1), (2, 0, 3, 1)]:
        assert special[i][a] == special[i][b] == theta
        for j in range(i+1):
            diff = sp.sympify(funcs[j][a]-funcs[j][b]).subs(t, theta)
            assert (diff == 0) == (j < i)
    count = 0
    for deg in (1, 2):
        cols = [sp.ones(n, 1)]
        for index, row in enumerate(funcs):
            new = [sp.Matrix(row)]
            if deg == 2:
                new += [sp.Matrix(row).multiply_elementwise(sp.Matrix(other))
                        for other in funcs[:index+1]]
            vals = sp.Matrix.hstack(*cols, *new).applyfunc(sp.expand)
            full = sp.Matrix.vstack(*(vals.applyfunc(lambda z: z.coeff(t, d))
                                      for d in range(deg+1)))
            subbed = sp.Matrix.vstack(*(vals[j, :].subs(t, v)
                                        for j, v in enumerate(special[index])))
            for s in subsets(n):
                sel = [j+d*n for d in range(deg+1) for j in s]
                small = subbed[list(s), :]
                large = full[sel, :]
                assert small.rank()-small[:, :len(cols)].rank() <= (
                    large.rank()-large[:, :len(cols)].rank())
                count += 1
            cols += new
    print(f"不同标号分别代入，逐项秩差核验 {count} 次。")


def check_columns():
    """取有稠密直纤维及孤立纤维的表，另查分母变化时的二阶外推。"""
    previous = [0, 1, 2, 3]
    pts = [(u, v) for u in previous for v in (range(4) if u < 3 else [5])]
    # H 是原变量上次数至多三的空间，新增变量也用到三次。
    mat = sp.Matrix([[u**j * v**k for k in range(4) for j in range(4)] for u, v in pts])
    diff = sp.Matrix([[u**j * k * v**(k-1) if k else 0
                       for k in range(4) for j in range(4)] for u, v in pts])
    tangent = diff * sp.Matrix.hstack(*mat.nullspace())
    good = [i for i in range(len(pts)) if any(tangent[i, :])]
    assert good == [12]
    r = mat[:, :4].rank()
    h = mat[good, :4].rank()
    assert mat.rank() == r+3*(r-h) == 13
    t, d = sp.symbols("t d")
    for den in (1+t+t**2, 5-t, 1+t**2):
        for num in (3+t, t**2-t+4, sp.Integer(1)):
            x = num/den
            current = x
            for l in (1, 2):
                weight = sum(sp.diff(den, t, k)*d**(l+k)/sp.factorial(k)
                             for k in range(3-l)) / den.subs(t, t+d)
                current += weight * sp.diff(x, t, l) / sp.factorial(l)
            assert sp.cancel(current-x.subs(t, t+d)) == 0
    print("前缀直和维数为 13，九组有理外推恒等式通过。")


def check_sparse():
    """核对分段时的副本饱和，保留两种互相重叠的行。"""
    # 每行在每个层级使用当前还存在的一半即可。
    rows = [
        (i, set(range(start, start+32)), wt)
        for i, start, wt in [(0, 0, 2), (0, 12, 3), (1, 9, 4),
                             (2, 6, 3), (3, 3, 2), (3, 7, 7)]
    ]
    n = 48
    caps = [max(sum(w for j, e, w in rows if j == i and p in e)
                for i in range(4)) for p in range(n)]
    def descend(block, u, depth):
        assert all(2**depth * len(e & u) >= len(e) for i, e, w in block)
        if depth == 2:
            final = sum(w*len(e) for i, e, w in block)
            assert final <= 4*sum(caps[p] for p in u)
            return final
        result = 0
        for bit in range(2):
            group = [row for row in block if row[0] >> (1-depth) & 1 == bit]
            left = {p: caps[p] for p in u}
            spent = 0
            for i, e, w in group:
                while True:
                    keep = [p for p in e & u if left[p]]
                    if len(keep)*2 < len(e & u):
                        break
                    for p in keep:
                        left[p] -= 1
                    spent += len(keep)
            child = {p for p in u if left[p] == 0}
            assert sum(caps[p] for p in child) <= spent <= sum(caps[p] for p in u)
            result += descend(group, child, depth+1)
        return result
    assert descend(rows, set(range(n)), 0) == 672
    print("四个层号分两次处理，重叠行的加权关联共 672 项。")


def check_slopes():
    """用三个平行类确定格子中的第四个方向及其微分。"""
    a, b, c, h = sp.symbols("a b c h")
    # 相邻横步斜率为 a，纵步斜率为 b，正向对角线为 c。
    # 对角线还连通相邻步长。先对九点线性系统验算同斜率时的秩。
    pts = list(product(range(3), repeat=2))
    rows = []
    for i, j in combinations(range(9), 2):
        dx, dy = [pts[j][k]-pts[i][k] for k in range(2)]
        if dx and dy and dx != dy:
            continue
        slope = 2 if not dy else 8 if not dx else 4
        item = [0]*18
        item[2*i:2*i+2] = [-slope, 1]
        item[2*j:2*j+2] = [slope, -1]
        rows.append(item)
    assert sp.Matrix(rows).rank() == 15
    # 横向步长取一，纵向步长由正向对角线确定，恢复反向斜率。
    v = sp.solve(a+b*h-c*(1+h), h)[0]
    f = sp.cancel((a-b*v)/(1-v))
    assert sp.cancel(f.subs({a: 2, b: 8, c: 4})+4) == 0
    deriv = [sp.diff(f, xi) for xi in (a, b, c)]
    assert sp.cancel(sum(deriv)-1) == 0
    assert sp.cancel(a*deriv[0]+b*deriv[1]+c*deriv[2]-f) == 0
    assert sp.cancel(deriv[0]+deriv[2]/(1+v)-1/(1-v)) == 0
    assert sp.cancel(deriv[1]+v*deriv[2]/(1+v)+v/(1-v)) == 0
    print("九点平行系统的秩为 15，反向斜率及两个方向分量的恢复通过。")


if __name__ == "__main__":
    check_sampling()
    check_parameters()
    check_columns()
    check_sparse()
    check_slopes()
    print("首次分开、前缀及平行方向的有限核验通过。")
