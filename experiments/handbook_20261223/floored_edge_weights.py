"""用有理数复算带下限的矩阵平衡、短方程补行和各次幂余量。"""

from fractions import Fraction as Q
from itertools import combinations, permutations, product


def determinant(rows):
    """小方阵的行列式，空方阵取一。"""
    value = 0
    for perm in permutations(range(len(rows))):
        term = 1
        for i, j in enumerate(perm):
            term *= rows[i][j]
            if sum(x > j for x in perm[:i]) % 2:
                term = -term
        value += term
    return value


def floored_frames():
    """正交对给出标量矩阵，逐边验证上下限两类一阶条件。"""
    count = interior = boundary = 0
    for m, size, power in product(range(2, 11), range(1, 13), range(1, 5)):
        delta = Q(1, 2**power)
        limit = Q(2*size+1, 2)
        # 在完全二分图的每个循环匹配上用同一行。每端各见每种行一次。
        rows = [v for i in range(1, m+1) for v in ((1, i), (-i, 1))]
        assert all(determinant(pair) for pair in combinations(rows, 2))
        weights = [min(Q(1), limit/(x*x+y*y)) for x, y in rows]
        g = delta + sum(min(limit, 1+i*i) for i in range(1, m+1))
        cap = 2*limit/g
        for i, j in product(range(2), repeat=2):
            entry = sum(w*r[i]*r[j] for w, r in zip(weights, rows))
            assert entry == (g-delta if i == j else 0)
        leverage = [w*(x*x+y*y)/g for w, (x, y) in zip(weights, rows)]
        assert sum(leverage) == 2*(1-delta/g)
        for w, u in zip(weights, leverage):
            if w < 1:
                assert 2*u == cap
                interior += 1
            else:
                assert 2*u < cap
                boundary += 1
        count += 1
    assert interior and boundary
    return count, interior, boundary


def complete_rows():
    """先按前两列选短行。补最后一行时必须用完整短行的核。"""
    family = list(product((-1, 0, 1), repeat=3))
    count = changed = 0
    for rows in combinations(family, 3):
        pair = max(combinations(rows, 2),
                   key=lambda block: abs(determinant([v[:2] for v in block])))
        det = determinant([v[:2] for v in pair])
        if not det:
            continue
        for v in rows:
            for i in range(2):
                moved = list(pair)
                moved[i] = v
                assert abs(determinant([q[:2] for q in moved])) <= abs(det)
        # 与核向量的内积等于三阶行列式。
        a, b = pair
        kernel = (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], det)
        values = [sum(x*y for x, y in zip(v, kernel)) for v in family]
        winner = max(range(len(family)), key=lambda j: abs(values[j]))
        assert values[winner] and values[winner] == determinant((*pair, family[winner]))
        assert all(sum(x*y for x, y in zip(v, kernel)) == 0 for v in pair)
        changed += abs(values[winner]) > abs(det)
        count += 1
    assert changed > 0
    return count, changed


def exponents():
    """核算度数拆分、传播和两种停止规则各自的余量。"""
    degree, thin = Q(99, 100), Q(19, 20)
    cap, loss = Q(1, 1000), Q(1, 500)
    assert cap - Q(1, 2000) > 0
    assert degree - cap - thin > Q(3, 100)
    assert loss*(2/degree+Q(100, 3)) < Q(1, 8)
    assert 4*Q(1, 8)+Q(1, 4) < Q(19, 20)
    assert degree - Q(1, 4) > Q(7, 10)
    first = Q(33, 10) - Q(7, 10) - degree*Q(299, 100)
    second = 3 - Q(24, 100) - thin*Q(299, 100)
    assert (first, second) == (-Q(3601, 10000), -Q(161, 2000))
    assert max(first, second) < -Q(11, 10)*Q(1, 20)
    start = Q(3, 10)
    for _ in range(2):
        start = start/2+Q(15, 1000)
    assert start < Q(1, 5)
    return first, second, start


if __name__ == "__main__":
    print("带下限的矩阵组数、内部边类型、边界边类型", *floored_frames())
    print("短行组数、补行时核方向改变最优值的组数", *complete_rows())
    print("两种停止处的费用指数、进入不平衡段前的指数损失", *exponents())
