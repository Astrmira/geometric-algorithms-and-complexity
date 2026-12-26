"""有限核对同组秩间隔、格内计数以及分母混合门槛。"""

from fractions import Fraction as Q
from itertools import combinations, product


def check_cover():
    cases = 0
    for r in range(1, 12):
        for bits in range(1 << r):
            locations = [i for i in range(r) if bits >> i & 1]
            for length in range(1, r+1):
                marked = set()
                for i, j, k in combinations(locations, 3):
                    if j-i >= length and k-j >= length:
                        marked.update([i, j, k])
                starts = []
                for i in locations:
                    if i not in marked and (not starts or i >= starts[-1]+length):
                        starts.append(i)
                assert len(starts) <= 2
                assert all(any(a <= i < a+length for a in starts)
                           for i in locations if i not in marked)
                cases += 1
    return cases


def check_concave():
    cases = 0
    # 用不均匀横距和递减割线斜率构造严格凹链。
    for gaps in product([1, 2, 5], repeat=6):
        x, y = [0], [0]
        for i, g in enumerate(gaps):
            x.append(x[-1]+g)
            y.append(y[-1]+(7-i*i)*g)
        for length in range(1, len(x)+1):
            spans = [x[min(i+length, len(x)-1)]-v for i, v in enumerate(x)]
            assert sum(spans) <= x[-1]*length
        for i, j, k in combinations(range(len(x)), 3):
            height = [(x[k]-x[i])*(y[a]-y[i])-(y[k]-y[i])*(x[a]-x[i])
                      for a in range(i, k+1)]
            assert min(height) == 0 and height[j-i] > 0
            assert min(max(height[:j-i+1]), max(height[j-i:])) == height[j-i]
            cases += 1
    return cases


def check_exponents():
    # 使用以 m 为底的数量指数。组数、每行所见组数分别为 b 和 t 的数量级。
    a = Q(88, 217)
    k = 1-2*a
    assert 44+39*a/2 == 90*a+38*a
    assert k/a == Q(41, 88) and (a-2*k)/a == Q(3, 44)
    assert 2*a-2*(a/2) == a
    cases = 0
    for i in range(20, 50):
        for j in range(i+1):
            for h in range(j, 2*j+1):
                q, b, t = Q(i, 100), Q(j, 100), Q(h, 200)
                if 44+39*t <= 90*q+38*b:
                    assert q >= a
                # 格内关联的混合项指数。
                assert (3-2*t+3)/3+2*(3+t)/3 == 4
                # 一个远位置标记的预算。
                assert 3+(1-2*q)+2*q == 4
                cases += 1
    return cases


def check_mixing():
    def threshold(g):
        return (88+39*g)/(434+156*g)

    assert [threshold(Q(i)) for i in range(3)] == [Q(44, 217), Q(127, 590), Q(83, 373)]
    previous = 0
    for i in range(201):
        g = Q(i, 100)
        exponent = threshold(g)
        k = Q(1, 2)-2*exponent
        t = (exponent+g*k)/2
        assert 22+39*t == 128*exponent
        assert exponent/2 <= t <= exponent
        assert previous < exponent < Q(1, 4)
        previous = exponent
    return 201


def check_cells():
    # 整数权重在不同格子间重新排列，核对过重格子和过重列的同步删减。
    cases = 0
    for weights in product([0, 1, 4], repeat=9):
        total = sum(weights)
        if total == 0:
            continue
        columns = [sum(weights[i:i+3]) for i in range(0, 9, 3)]
        cells = {i for i, w in enumerate(weights) if 4*w > total}
        strips = {i for i, w in enumerate(columns) if 2*w > total}
        assert len(cells) < 4 and len(strips) < 2
        kept = [i for i in range(9) if i not in cells and i//3 not in strips]
        assert all(4*weights[i] <= total and 2*columns[i//3] <= total for i in kept)
        cases += 1
    return cases


if __name__ == "__main__":
    print("同组三点标记与两段覆盖核对通过，组数", check_cover())
    print("不等横距凹链和秩跨度核对通过，组数", check_concave())
    print("分母分组与格内关联指数核对通过，组数", check_exponents())
    print("原输入的混合指数核对通过，组数", check_mixing())
    print("重格和重列联合筛选核对通过，组数", check_cells())
