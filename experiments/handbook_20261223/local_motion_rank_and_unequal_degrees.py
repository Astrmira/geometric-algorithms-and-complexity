"""有理权下的局部微分、同边两端杠杆值与不同次数的消元核验。"""

from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, product
from math import comb


def check_regularization():
    """核对初等对称式给出的二进位及非空整除子图。"""
    for s in range(257):
        for k in range(1, 9):
            flag = 1
            for j in range(k):
                bit = comb(s, 1 << j) % 2
                assert bit == s >> j & 1
                flag *= 1-bit
            assert bool(flag) == (s % 2**k == 0)
    checked = 0
    edges = list(product(range(3), range(3, 7)))
    for e in range(8, 13):
        for sub in combinations(edges, e):
            # 用度数奇偶向量做子集递推，保留每个状态的精确计数。
            states = Counter({0: 1})
            for i, j in sub:
                flip = (1 << i) | (1 << j)
                states += Counter({mask ^ flip: v for mask, v in states.items()})
            assert states[0] > 1 and states[0] % 2 == 0
            checked += 1
    for k in range(2, 60):
        factor = Q(1)
        cost = Q(0)
        for a in range(1, k+1):
            factor *= 1-Q(1, 2**(k-a+1))
            cost += Q(1+k-a, 2**(k-a))
        assert factor > Q(1, 4) and cost < 4
    print("整除子图、对称式二进位和变门槛通过，小图数", checked)


def check_frames():
    """在不等度图上逐顶点作独立的可逆变换，再逐边检验共同权。"""
    three = ((1, 0), (0, 1), (1, 1))
    four = ((1, 0), (0, 1), (Q(3, 5), Q(4, 5)), (Q(4, 5), -Q(3, 5)))
    scores = Counter()
    for v in range(7):
        rows = {}
        for j, (a, b) in enumerate(four if v < 3 else three):
            edge = (v, j) if v < 3 else (j, v-3)
            scale = Q(3+sum(edge), 5+2*sum(edge))
            rows[edge] = (scale*((v+1)*a+b), scale*(a+(v+3)*b), scale**(-2))
        assert all(a*d != b*c for (a, b, _), (c, d, _) in combinations(rows.values(), 2))
        aa = sum(w*a*a for a, b, w in rows.values())
        ab = sum(w*a*b for a, b, w in rows.values())
        bb = sum(w*b*b for a, b, w in rows.values())
        for e, (a, b, w) in rows.items():
            leverage = w*(bb*a*a-2*ab*a*b+aa*b*b)/(aa*bb-ab*ab)
            assert leverage == Q(2, len(rows))
            scores[e] += leverage
    assert len(scores) == 12 and all(t == Q(7, 6) for t in scores.values())
    count = 0
    for i, j in product(range(8, 26), repeat=2):
        if not Q(4, 5) <= Q(i, j) <= Q(5, 4):
            continue
        total = Q(2, i)+Q(2, j)
        peak = 2*(1+Q(j, i))/(4+Q(j, i))
        for t in range(101):
            x = total*Q(t, 100)
            assert min(i*x, j*(total-x)/4) <= peak <= Q(6, 7)
            count += 1
    print("不等度图同边杠杆和通过，传播上界的有理分配数", count)


# 检验 X²=u(X+Y-3)，Y⁴=u(X²+Y³-9)，其中 u 为形变参数的倒数。
# 元组的前两个分量是单项式指数，后两个分量是参数指数及系数。
@lru_cache(None)
def reduce_power(i, j):
    if i < 2 and j < 4:
        return ((i, j, 0, 1),)
    if i >= 2:
        terms = ((i-1, j, 1), (i-2, j+1, 1), (i-2, j, -3))
    else:
        terms = ((i+2, j-4, 1), (i, j-1, 1), (i, j-4, -9))
    values = Counter()
    for x, y, k in terms:
        assert x+y < i+j
        for a, b, u, t in reduce_power(x, y):
            values[a, b, u+1] += t*k
    return tuple((*key, t) for key, t in values.items() if t)


def defining_polynomial(reading):
    """在八维单项式表上按列集递推行列式，保留参数最高次项。"""
    basis = list(product(range(2), range(4)))
    n = len(basis)
    matrix = [[Counter() for _ in basis] for _ in basis]
    for row, (x, y) in enumerate(basis):
        matrix[row][row][1, 0] = 1
        for i, j, a in reading:
            for r, s, u, c in reduce_power(x+i, y+j):
                matrix[row][basis.index((r, s))][0, u] -= a*c
    states = {0: {(0, 0): 1}}
    for row in range(n):
        nxt = {}
        for mask, poly in states.items():
            for col, part in enumerate(matrix[row]):
                if not part or mask >> col & 1:
                    continue
                target = nxt.setdefault(mask | (1 << col), Counter())
                sign = (-1)**((mask >> (col+1)).bit_count())
                for (l, a), v in poly.items():
                    for (j, b), w in part.items():
                        target[l+j, a+b] += v*w*sign
        states = nxt
    det = states[(1 << n)-1]
    largest = max(u for (j, u), coeff in det.items() if coeff)
    return {j: coeff for (j, u), coeff in det.items() if u == largest and coeff}


def check_elimination():
    """原方程在 (1,2) 处有非退化根，检验不同读数的消元结果。"""
    assert 3*2**2-2*1 == 10
    degrees = []
    for reading in (((1, 1, 1),), ((1, 0, 1), (0, 2, 2)), ((1, 0, 1), (0, 1, -1)),
                    ((3, 2, 1), (1, 0, -4))):
        value = sum(k*2**j for i, j, k in reading)
        coeffs = defining_polynomial(reading)
        assert coeffs and sum(t*value**j for j, t in coeffs.items()) == 0
        degrees.append(max(coeffs))
    print("不等次数消元通过，矩阵阶数", 2*4, "四个读数的定义式次数", degrees)
    # 分别为一次、二次、三次迭代对数的指数。
    z = (Q(1, 2), -Q(1, 2), -Q(3, 2))
    short = (0, 1, 2)
    long_reading = (0, 1, 3)
    assert tuple(2*x+y for x, y in zip(z, short, strict=True)) == (1, 0, -1)
    assert tuple(2*x+y for x, y in zip(z, long_reading, strict=True)) == (1, 0, 0)
    print("局部和整图方程的次数预算通过")


if __name__ == "__main__":
    check_regularization()
    check_frames()
    check_elimination()
