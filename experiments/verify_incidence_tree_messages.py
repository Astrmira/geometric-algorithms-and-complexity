"""以分数运算检查笔记 423–427 的指数递推与重合掩码。"""

from fractions import Fraction as Q
from itertools import product


A = Q(5, 19)
HEIGHT = 6


def drop(x):
    """一次点行转移的节省。"""
    return min(A, max(A*x/(1+A), (x+2*A-1)/2))


def step(x):
    return x-drop(x)


def twice(x):
    return step(step(x))


def profile(v):
    """叶块、全指定子树、部分指定子树的两步转移。"""
    q = twice(v)
    f = v-q
    d = max(q-twice(q), v+A-1)
    z = [q, max(Q(0), q-d)]
    for _ in range(1, HEIGHT):
        z.append(twice(z[-1]))
    return f, d, z


def split(knots, func):
    """在每个已知仿射区间内插入函数变号的零点。"""
    old = sorted(knots)
    for lo, hi in zip(old, old[1:]):
        left, right = func(lo), func(hi)
        if left*right < 0:
            knots.add((right*lo-left*hi)/(right-left))


def knots_for_step(knots, func):
    for c in ((1-2*A)*(1+A)/(1-A), Q(1)):
        split(knots, lambda v: func(v)-c)


def breakpoints():
    """只需给输入费用分段，区间内后续取最小值保持凹性。"""
    knots = {Q(0), 1+A}
    knots_for_step(knots, lambda v: v)
    knots_for_step(knots, step)
    knots_for_step(knots, twice)
    knots_for_step(knots, lambda v: step(twice(v)))
    split(knots, lambda v: twice(v)-twice(twice(v))-(v+A-1))
    split(knots, lambda v: twice(v)-(v+A-1))
    for j in range(1, HEIGHT):
        knots_for_step(knots, lambda v: profile(v)[2][j])
        knots_for_step(knots, lambda v: step(profile(v)[2][j]))
    return sorted(knots)


def minimum_cost(v, height=HEIGHT):
    """按距最近的全指定子树的层数合并状态，末项恒为空掩码。"""
    f, d, z = profile(v)
    c = [A-v+f, Q(0)]
    for h in range(1, height+1):
        nxt = [2*c[0]+f, c[0]+min(c[1:])+d]
        for j in range(1, h):
            nxt.append(c[j]+min(c[j:])+z[j]-z[j+1])
        c = nxt+[Q(0)]
    return c[:-1]


def full_scan(v, height=4):
    """逐个枚举掩码，用原始三元组递推核对压缩动态规划。"""
    g = max(Q(0), v+A-1)
    table = [(Q(0), Q(0), False), (A-v+(v-twice(v)), twice(v), True)]
    for _ in range(height):
        new = []
        for left, right in product(table, repeat=2):
            c1, x, h1 = left
            c2, y, h2 = right
            h = h1 and h2
            z = v if h else max(x, y)
            price = max(z-twice(z), g if h1 or h2 else Q(0))
            new.append((c1+c2+price, max(Q(0), z-price), h))
        table = new
    for key in range(0, height+1):
        width = 1 << (height-key)
        def kind(mask):
            return any((mask >> k) & ((1 << width)-1) == (1 << width)-1
                       for k in range(0, 1 << height, width))
        cost = min(table[mask][0] for mask in range(1, len(table)) if kind(mask))
        assert cost == min(minimum_cost(v, height)[:key+1])
    return len(table)


def direct_min(v):
    """对 64 个叶位不枚举掩码，按全部子类型对独立合并并核对计数。"""
    g = max(Q(0), v+A-1)
    table = {(False, Q(0)): (Q(0), 1),
             (True, twice(v)): (A-twice(v), 1)}
    # 空子树用额外标志区分，以免同一剩余指数下与非空子树合并。
    table = {(h, x, not h): pair for (h, x), pair in table.items()}
    for i in range(HEIGHT):
        nxt = {}
        for (h1, x, b1), (h2, y, b2) in product(table, repeat=2):
            c1, n1 = table[h1, x, b1]
            c2, n2 = table[h2, y, b2]
            s = v if h1 and h2 else max(x, y)
            payment = max(s-twice(s), g if h1 or h2 else Q(0))
            cost = c1+c2+payment
            key = (h1 and h2, max(Q(0), s-payment), b1 and b2)
            old, count = nxt.get(key, (cost, 0))
            nxt[key] = (min(cost, old), count+n1*n2)
        assert sum(n for _, n in nxt.values()) == 2**(2**(i+1))
        assert min(c for (_, _, b), (c, _) in nxt.items() if not b) == min(minimum_cost(v, i+1))
        table = nxt
    return sum(n for (_, _, b), (_, n) in table.items() if not b)


def parameters():
    knots = breakpoints()
    records = [(min(minimum_cost(v)), v) for v in knots]
    for v in knots:
        f, d, z = profile(v)
        assert f >= d >= 0 and z == sorted(z, reverse=True)
        assert direct_min(v) == (1 << (1 << HEIGHT))-1
    for l, r in zip(knots, knots[1:]):
        def flat(v):
            f, d, z = profile(v)
            return [f, d]+z
        for t in (Q(1, 3), Q(2, 3)):
            v = l+t*(r-l)
            assert flat(v) == [(1-t)*a+t*b for a, b in zip(flat(l), flat(r))]
            assert all(c >= (1-t)*a+t*b for a, b, c in
                       zip(minimum_cost(l), minimum_cost(r), minimum_cost(v)))
    best, at = min(records)
    print("分段端点数", len(knots), "最小余量", best, "对应指数", at)
    print("各状态最小余量", [str(min(minimum_cost(v)[j] for v in knots)) for j in range(HEIGHT+1)])
    assert best > Q(1, 100)
    return at


def check_table():
    """直接核对正文七个非空类型在全部端点的向下取整值。"""
    expected = {
        Q(0): (16842, 8421, 4210, 2105, 1052, 526, 263),
        Q(108, 133): (3366, 1721, 923, 539, 302, 161, 176),
        Q(423837, 447697): (5080, 2556, 1294, 639, 256, 28, 81),
        Q(1): (5758, 2934, 1509, 812, 456, 235, 175),
        Q(143, 133): (2936, 1590, 861, 511, 316, 197, 192),
        Q(24, 19): (2842, 1684, 920, 548, 369, 283, 242),
    }
    assert breakpoints() == sorted(expected)
    for v, row in expected.items():
        assert tuple(x*1000//1 for x in minimum_cost(v)) == row
    assert 4*A-1 > Q(1, 100) and 64*(4*A-1)-2*A > Q(1, 100)
    assert 4*64*Q(1, 50000) < Q(1, 100)
    print("端点表核对通过，非空掩码合并计数", (1 << 64)-1)


def check_second_moment():
    """在共享块编号的不同叶位上独立抽样，核对重合展开。"""
    weights = {(0, 0, 0): Q(1, 5), (1, 1, 1): Q(1, 4),
               (0, 1, 0): Q(1, 4), (1, 1, 0): Q(3, 10)}
    assert sum(weights.values()) == 1
    for prob in (Q(1, 7), Q(3, 5), Q(1)):
        first, second, expanded = Q(0), Q(0), Q(0)
        for selected in product((0, 1), repeat=6):
            k = sum(selected)
            mass = prob**k*(1-prob)**(6-k)
            z = sum(w for t, w in weights.items()
                    if all(selected[2*i+value] for i, value in enumerate(t)))/prob**3
            first += z*mass
            second += z*z*mass
        for mask in product((0, 1), repeat=3):
            same = sum(weights[x]*weights[y] for x, y in product(weights, repeat=2)
                       if all(not bit or x[i] == y[i] for i, bit in enumerate(mask)))
            expanded += same*(1/prob-1)**sum(mask)
        assert first == 1 and second == expanded
    print("三组抽样率的重合展开核对通过")


if __name__ == "__main__":
    check_table()
    hardest = parameters()
    assert hardest == Q(423837, 447697)
    print("四层原始掩码逐个核对数", full_scan(hardest))
    check_second_moment()
