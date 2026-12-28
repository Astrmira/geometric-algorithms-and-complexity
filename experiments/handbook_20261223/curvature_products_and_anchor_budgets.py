"""曲率项、混合二阶变化、单侧插值、整数计数和递归指数的精确核验。"""

from fractions import Fraction as Q
from itertools import product
from random import Random


def second_variations():
    """用随机有理二次式在两方向上求值，独立计算斜率导数与混合误差。"""
    rng = Random(1995)
    total = 0
    for m in (2, 3, 5, 8):
        for _ in range(80):
            a = [rng.choice([-2, 1, 4]) for _ in range(m)]
            u, v, w = [Q(rng.randint(-7, 7), 5) for _ in range(3)]
            f1, f2 = [Q(rng.choice([-4, -2, 1, 3]), 3) for _ in range(2)]
            rho = -f1/f2
            kappa = (u+2*rho*v+rho*rho*w)/f2
            x, y, z, t = [Q(rng.randint(-12, 12), 3) for _ in range(4)]
            slope = -((u*z+v*t)*f2-f1*(v*z+w*t))/f2**2
            assert slope == -kappa*z-(v+rho*w)/f2*(t-rho*z)
            first = [Q(rng.randrange(-8, 8), 7) for _ in range(m)]
            second = [Q(rng.randrange(-8, 8), 9) for _ in range(m)]
            c = sum(i*j for i, j in zip(a, first))
            d = sum(i*j for i, j in zip(a, second))

            def field(s):
                return ((f1+s*(u*z+v*t))*(x+s*c)
                        +(f2+s*(v*z+w*t))*(y+s*d))

            derivative = (field(1)-field(-1))/2
            err = (y-rho*x)*(v*z+w*t)+(t-rho*z)*(v*x+w*y)-(y-rho*x)*(t-rho*z)*w
            assert derivative == f2*(d-rho*c+kappa*x*z)+err
            total += 1
    return total


def product_rank():
    """达到三倍计数等号的单项式空间，另给每个斜率列一个小误差。"""
    count = 0
    for p in range(1, 10):
        m, s = 3*p+1, 2*p+1
        assert 3*s == 2*m+1
        basis = list(range(m))+[i+p for i in range(s, m)]
        path = [(i, 0) for i in range(s)]+[(s-1, j) for j in range(1, s)]
        assert [i+j for i, j in path] == basis
        for x in (2, 7, 64):
            rho = x**p
            for i, j in product(range(s), repeat=2):
                f = x**(i+j)
                c, d = (0, -f) if i+j < m else (x**(i+j-p), 0)
                assert d-rho*c == -f
                if c:
                    assert s <= i+j-p < m
                # 增加同一额外列再消去，按绝对误差核对式 (3)。
                extra = Q(i+1, j+1)
                error = Q(-1 if j % 2 else 1, 10**5)
                a = x**i
                b = rho*a+error
                cc, dd = c+extra*a, d+extra*rho*a
                assert dd-rho*cc == -f
                recovered = -dd+extra*b+rho*c
                assert recovered-f == extra*error
                assert abs(recovered-f) < f/2
                count += 1
    return count


def determinant(rows):
    """在有理数上逐列消元，空积取一。"""
    data = [list(map(Q, row)) for row in rows]
    det = Q(1)
    for i in range(len(rows)):
        k = next((j for j in range(i, len(rows)) if data[j][i]), None)
        if k is None:
            return Q(0)
        if k != i:
            data[k], data[i] = data[i], data[k]
            det = -det
        pivot = data[i][i]
        det *= pivot
        for j in range(i+1, len(rows)):
            h = data[j][i]/pivot
            data[j] = [x-h*y for x, y in zip(data[j], data[i])]
    return det


def interpolation():
    """晚侧故意令部分左列增加，早侧只用分界行定权。"""
    total = 0
    base = Q(10**5)
    for m in range(2, 9):
        for left in range(m+1):
            for slope in range(max(0, left-2), left+1):
                # 右侧低项留出一个或多个，主元位置允许跳号。
                chosen = list(range(left))+list(range(left+1, m, 2))
                if not chosen:
                    continue
                slots = list(range(-left, 0))+list(range(1, len(chosen)-left+1))

                def row(j, original=False):
                    rate = left if original or j < 0 else slope
                    return [base**((i-rate)*j)*((-1)**(i*j)) for i in chosen]

                for original in (True, False):
                    rows = [row(j, original) for j in slots]
                    den = determinant(rows)
                    assert den
                    total_weight = Q(0)
                    for k, _ in enumerate(slots):
                        value = determinant(rows[:k]+[row(0, original)]+rows[k+1:])/den
                        total_weight += abs(value)
                    assert total_weight < 3
                    total += 1
                for j, i in product(slots, range(left, m, 2)):
                    if j < 0:
                        assert base**((i-left)*j) <= 1
                    else:
                        assert slope <= i
    return total


def integer_bounds():
    """在两种选择的最小余量附近，对所有容许的指标数取最差右段长度。"""
    count = 0
    both = set()
    for budget in range(1, 41):
        for m in range(9*budget-4, 9*budget+3):
            for s in range((2*m+1)//3+1):
                for ell in range(s+1):
                    first = m-s-ell
                    # 由左段计数得右段低项至少为 s+2ell+r-m-1，最差在 r=0。
                    second = max(0, s+2*ell-m-1)
                    assert max(first, second) >= budget
                    both.add(first >= budget)
                    count += 1
    assert both == {False, True}
    for d in range(106, 50001):
        k = (d+5)//37
        t, c = d-k, 2*k-2
        assert k >= 3 and t+1 >= 9*(2*c+4)-4
        assert 2*t >= d and t >= 2*k-3 and t >= k+(t+2)//2
    return count


def subtraction():
    """从输入和方程中同时减去插值，第一分量精确，第二分量接受同一误差。"""
    total = 0
    for v, l, h, sign in product(range(1, 12), range(-3, 4), (1, 9, 70), (-1, 1)):
        g = Q(3, 7)
        sigma = sign*h/g
        target = [Q(7, 11), Q(3, 13)]
        anchor = [Q(v), Q(2*v+1)]
        eps = Q(1, 10**7)
        estimated = [anchor[0], anchor[1]+eps*h]
        d2 = target[1]-sigma*target[0]+eps*h
        residual = [x-l*z for x, z in zip(target, anchor)]
        intercept = l*(estimated[1]-sigma*estimated[0])-d2
        assert target[0]+g-l*estimated[0]-residual[0] == g
        assert abs(residual[1]-sigma*residual[0]+intercept) <= 4*eps*h
        total += 1
    return total


if __name__ == "__main__":
    print(f"斜率微分与二阶混合余项 {second_variations()} 组。")
    print(f"乘积空间等号、单调路径和额外列的消去 {product_rank()} 组。")
    print(f"单侧比较和原行插值 {interpolation()} 组。")
    print(f"两种布置最差整数余量 {integer_bounds()} 组，另核对第 106 到 50000 维的指数。")
    print(f"插值后保留的第一分量及仿射方程 {subtraction()} 组。")
