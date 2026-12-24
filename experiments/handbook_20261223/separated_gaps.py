"""用整数和有理数复核两个内缺口、物理偏导及复投影值的代数步骤。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import comb, factorial
from random import Random

from double_gaps import layout


def determinant(rows):
    # 保持全程整除。投影的各个小行列式允许不同尺度。
    a = [list(row) for row in rows]
    sign, divisor = 1, 1
    for i in range(len(a)-1):
        if not a[i][i]:
            j = next((j for j in range(i+1, len(a)) if a[j][i]), None)
            if j is None:
                return 0
            sign = -sign
            a[i], a[j] = a[j], a[i]
        for j in range(i+1, len(a)):
            for k in range(i+1, len(a)):
                a[j][k], rem = divmod(a[i][i]*a[j][k] - a[j][i]*a[i][k], divisor)
                assert rem == 0
        divisor = a[i][i]
    return sign*a[-1][-1]


def interpolants(columns):
    n = len(columns)
    den = determinant(columns)
    assert den > 0
    coef = []
    for i in range(n):
        base = columns[:i]+columns[i+1:]
        coef.append([F((-1)**(i+j) * determinant([c[:j]+c[j+1:] for c in base]), den)
                     for j in range(n)])
    def evaluate(col):
        return [sum(x*y for x, y in zip(c, col)) for c in coef]
    for i, col in enumerate(columns):
        assert evaluate(col) == [int(i == j) for j in range(n)]
    return evaluate, coef


def test_gaps():
    rng = Random(1380)
    h = 2**12
    tested, terms, shifts = 0, 0, 0
    for m in range(3, 9):
        for left, last in combinations(range(m-1), 2):
            first = left+1
            for trial in range(3):
                # 每个相邻行比值的增速独立取整。另给锚组两个真标号以及不同的预选代表。
                ratios = [0]*(m+1)
                cols = []
                for step in range(4*m):
                    a = [1]
                    for j in range(m+1):
                        bump = 1 if trial == 0 else rng.randint(1, 3)
                        ratios[j] += bump
                        a.append(a[-1]*h**ratios[j])
                    cols.append(a)
                gh = first, last+2
                vis = [r for r in range(m+2) if r not in gh]
                def projected(pos):
                    return [cols[pos][r] for r in vis]
                def scale(j, pos, row):
                    return F(cols[pos][row], cols[pos][vis[j]])
                def limits(row):
                    return [max(scale(j, 4*j+t, row) for t in (0, 2))*anchors[j][j]
                            for j in range(m)]
                anchors = [projected(4*j+1) for j in range(m)]
                evaluate, coef = interpolants(anchors)
                gj, tj = map(limits, gh)
                v, w = 4*left+3, 4*last+3
                g, k = gh
                lv, lw = evaluate(projected(v)), evaluate(projected(w))
                gv, hv = cols[v][g], cols[v][k]
                gw, hw = cols[w][g], cols[w][k]
                def total(lam, weights):
                    return sum(abs(t)*c for t, c in zip(lam, weights))
                assert h*total(lv, gj) <= 3*m*gv
                assert h*total(lw, tj) <= 3*m*hw
                e = hv+total(lv, tj)
                d = gw+total(lw, gj)
                assert e*d*h <= 8*(m+1)**2*gv*hw
                ratios = [abs(t/s) for t, s in zip(lw, lv)]
                for i, j in combinations(range(m), 2):
                    assert ratios[i] <= 2*ratios[j]
                    assert tj[i]*gj[j]*h <= gj[i]*tj[j]
                    terms += 1
                for i in (left, first):
                    assert h*ratios[i]*e <= 10*(m+1)*hw
                for j in range(first, m):
                    assert abs(coef[j][first]*projected(v)[first]/lv[j]-1)*h <= 8*m
                for j in range(last+1):
                    assert abs(coef[j][last]*projected(w)[last]/lw[j]-1)*h <= 8*m
                for repeat in range(4):
                    alpha = [rng.choice((-1, 0, 1))*s for s in gj]
                    gamma = [rng.choice((-1, 0, 1))*s for s in tj]
                    b = sum(coef[j][first]*gamma[j] for j in range(first, m))
                    kap = b/coef[first][first]
                    assert abs(kap*lv[first]) <= 3*e
                    assert b-kap*coef[first][first] == 0
                    c = sum(coef[j][last]*alpha[j] for j in range(last+1))
                    for i in (left, first):
                        rho = c/coef[i][last]
                        assert abs(rho*lw[i]) <= 3*d
                        assert c-rho*coef[i][last] == 0
                        shifts += 1
                tested += 1
    return tested, terms, shifts


def test_derivatives():
    # 在 (x^a y^b-1)^r 的多重根上让 x 递减、y 递增。核对两个最高纯偏导。
    count = 0
    for a, b, power in product(range(1, 6), range(1, 6), range(1, 7)):
        for t in (2, 5, 43, 10**5):
            x, y = F(1, t**b), F(t**a)
            assert x**a*y**b == 1
            for u, v, z, w in ((a, b, x, y), (b, a, y, x)):
                order = u*power
                for r in range(power):
                    assert sum((-1)**(power-j)*comb(power, j)*comb(u*j, r)
                               * z**(u*j-r)*w**(v*j) for j in range(power+1)) == 0
                derivative = sum((-1)**(power-j)*comb(power, j)*comb(u*j, order)
                                 * z**(u*j-order)*w**(v*j)*factorial(order)
                                 for j in range(power+1))
                assert derivative == factorial(order)*w**(v*power)
                count += 1
    return count


def test_projection():
    # 曲线 (x-c)^4=(y-u)^2+v^2 的例外值为 u±iv，均非实数。
    # 用关于 y 的两个二次多项式的结式独立检查半和。平移后的两个盒子均不以原点为心。
    count = 0
    for s in range(1, 7):
        c, u, v = 5*s, 15*s*s, 20*s*s
        assert c**4 == u*u+v*v
        for n in (10**10, 10**15, 10**21):
            xa, ya, xb, yb = F(1, n), 1, n**4, n**6
            for a, b in product((-1, 1), repeat=2):
                coefa = [comb(4, j)*(-c)**(4-j)*xa**j for j in range(1, 5)]
                coefb = [-2*(-u)*yb, -yb**2]
                assert 100*5**4*max(map(abs, coefa)) < abs(2*(b-u)*ya)
                assert 100*5**4*max(map(abs, coefb)) < xb**4
                assert (abs(a)+xb)*(abs(b)+ya)*n < 4*xa*yb
                assert u*u+v*v < yb**2
                for shear in (-1000, 0, 1000):
                    # 物理投影平移伸缩后，真实共轭对的半和仍可由消元方程取到。
                    center = shear+3*u
                    for z in (center-1, center, center+1):
                        other = 2*z-center
                        x, y = center**2+9*v**2, other**2+9*v**2
                        result = determinant([[1, -2*center, x, 0], [0, 1, -2*center, x],
                                              [1, -2*other, y, 0], [0, 1, -2*other, y]])
                        assert (result == 0) == (z == center)
                        count += 1
    return count


def test_counts():
    tested = 0
    for d in range(6, 81):
        m = d-1
        bound = 1+(d+1)//2
        assert bound <= d-2 and (bound == d-2) == (d in (6, 7))
        for missing in combinations(range(m+1), 2):
            if 0 not in missing and m not in missing:
                continue
            for bits in product(*[((0,) if h in (0, m) else (0, 1)) for h in missing]):
                assert layout(m, missing, bits)[-1] <= bound
                tested += 1
    return tested


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("分离双缺口、跨列比值、两侧移心", *test_gaps())
    print("反向尺度的最高纯偏导", test_derivatives())
    print("两盒中的非实投影值及半和结式", test_projection())
    print("含端点缺口的标号计数", test_counts())
    print("有限算例不替代复分析引理、参数估计及一般弱网证明。")
