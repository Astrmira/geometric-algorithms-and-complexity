"""核验重叠编号的熵率切分、三类观测矩阵及次模链的权重。"""
from fractions import Fraction as Q
from itertools import product
from optimal_gaussian_and_gram_shells import Box, parameters
from hermite_gap_and_commuting_gaussian_channels import pivots


def comparisons():
    beta = Box("1.94007", "1.94008")
    l, r, _, c, _, _, _, rho, alpha, z = parameters(beta, Box("0.5414", "0.5415"))
    a = (1 + 2*rho) / 3
    d = 3*alpha
    first = (1 - 2*r*a / (1 - r*(1-a)/(2*c))) / (1 - 2*r)
    bounds = [first]
    for x, y, wt in [(1-d, 1-a, l), (d, Box(0), 2*r)]:
        p = a*x.square()
        den = p+y+z-wt*(y/c+z/beta)
        bounds.append((1 - wt*p/den)/(1-wt))
    for value, lower in zip(bounds, ("1.46", "2.64", "2.50")):
        assert value.l > Q(lower)
    # 按原位、移后、平移排列。用端点识别等号并避免区间相关误差。
    cases = set()
    for be in map(Q, ("1.94007", "1.94008")):
        r0 = 1-be/3
        w = [r0]*3+[1-r0]*3+[2*r0]
        for flag in product([0, 1], repeat=7):
            total = sum(v*z for v, z in zip(w, flag))
            if 2-5*be/6 <= total < 1:
                assert all(flag[j] or w[j] >= 1-total for j in range(7))
                cases.add(tuple(flag))
    assert len(cases) == 7
    print("七个可能的删项集合均满足剩余权条件，三类矩阵倍率分别超过 1.46、2.64、2.50。")


def det(matrix):
    """精确消元，所有输入均为有理正定矩阵。"""
    value = Q(1)
    a = matrix
    while a:
        v = a[0][0]
        assert v > 0
        value *= v
        a = [[a[i][j]-a[i][0]*a[0][j]/v for j in range(1, len(a))]
             for i in range(1, len(a))]
    return value


def log_bounds(q):
    """对一到三之间的正数用反双曲正切级数给出严格外包。"""
    assert 1 <= q <= 3
    t = (q-1)/(q+1)
    t2 = t*t
    u = t
    s = Q(0)
    for j in range(15):
        s += 2*u/(2*j+1)
        u *= t2
    return Box(s, s+2*u/(31*(1-t2)))


def add(a, b):
    return [[x+y for x, y in zip(v, w)] for v, w in zip(a, b)]


def radix_test():
    """核对同一整数编码在十个读数中均保留原有的等价类。"""
    values = [(-2, 1, 0, 1), (3, -3, 2, 1), (-2, 3, 0, -2), (1, 3, -2, 0)]
    def view(x):
        a, b, c, u = x
        return (x, a+b+c, x[:3], a, b, c, a-u, b-u, c-u, u)
    direct = [dict() for _ in range(10)]
    reverse = [dict() for _ in range(10)]
    for word in product(values, repeat=4):
        encoded = tuple(sum(20**i*t[j] for i, t in enumerate(word)) for j in range(4))
        raw = list(zip(*(view(row) for row in word)))
        for j, out in enumerate(view(encoded)):
            assert direct[j].setdefault(raw[j], out) == out
            assert reverse[j].setdefault(out, raw[j]) == raw[j]
    print("四字词的同一整数编码在全部十个读数上均双向保留等价类。")


def word_test():
    # 在原始坐标中取接近最优值的有理协方差。三个增量方向两两不正交。
    rho, alpha, z = Q(".54089"), Q(".24538"), Q(".98869")
    t = 1+2*rho
    base = [[Q(1) if i == j else rho for j in range(3)]+[alpha*t] for i in range(3)]
    base.append([alpha*t]*3+[3*alpha**2*t+z])
    vecs = [[1, 0, -1, 1], [1, 1, 0, 0], [1, 0, 0, 1]]
    sig = [[[Q(x*y, 60) for x in v] for y in v] for v in vecs]
    for v, w in zip(vecs, vecs[1:]+vecs[:1]):
        assert sum(x*y for x, y in zip(v, w)) != 0
        assert any(x != y for x, y in zip(v, w))
    def covariance(mask):
        ans = base
        for j, x in enumerate(sig):
            if (mask >> j) & 1:
                ans = add(ans, x)
        return ans
    # 在原坐标核验 D=0.99 的两侧合同界，甚至包含最后一级。
    b = Box("1.94007", "1.94008")
    _, _, _, _, _, _, _, rh, al, zz = parameters(b, Box("0.5414", "0.5415"))
    t = 1+2*rh
    opt = [[Box(1) if i == j else rh for j in range(3)]+[al*t] for i in range(3)]
    opt.append([al*t]*3+[3*al.square()*t+zz])
    for mask, scale, sign in [(0, Q(".99"), 1), (7, Q(".99")*Q("1.46"), -1)]:
        a = covariance(mask)
        pivots([[sign*(a[i][j]-opt[i][j]*scale) for j in range(4)] for i in range(4)])
    def values(matrix):
        res = [det(matrix), sum(sum(row[:3]) for row in matrix[:3]),
               det([row[:3] for row in matrix[:3]])]
        res += [matrix[i][i] for i in range(3)]
        res += [matrix[i][i]-2*matrix[i][3]+matrix[3][3] for i in range(3)]
        return res+[matrix[3][3]]
    raw = [values(covariance(mask)) for mask in range(8)]
    gains = [[log_bounds(x/y)/2 for x, y in zip(row, raw[0])] for row in raw]
    beta = Q("1.94007526274943")
    c, r = 2-5*beta/6, 1-beta/3
    neg = [beta-c]+[r]*3+[1-r]*3+[2*r]
    def objective(v):
        return beta*v[0]+(1-c)*v[1]-sum(x*w for x, w in zip(v[2:], neg))
    ref = max(objective(row).h for row in gains)
    assert ref == 0
    # 三个数组分别使用编号对 01、12、02。直接枚举揭开的编号和分量补集。
    pairs = [3, 6, 5]
    options = list(product(map(Q, (".0005", ".002", ".007", ".025", ".07")), repeat=3))
    orders = set()
    partial = 0
    middle = 0
    for rates in options:
        def rate(mask):
            return sum(r for j, r in enumerate(rates) if mask & (1 << j))
        def cost(mask):
            cover = 0
            for j, p in enumerate(pairs):
                if mask & (1 << j):
                    cover |= p
            return rate(cover)
        fees = [cost(m) for m in range(8)]
        assert all(fees[a]+fees[b] >= fees[a|b]+fees[a&b] for a in range(8) for b in range(8))
        def read(i):
            table = [gains[mask][i]+fees[7-mask] for mask in range(8)]
            m = min(range(8), key=lambda j: table[j].h)
            alt = []
            for d in range(8):
                residual = sum(1 << j for j, p in enumerate(pairs) if (d & p) != p)
                alt.append(gains[residual][i]+rate(d))
            assert min(x.l for x in table) == min(x.l for x in alt)
            assert min(x.h for x in table) == min(x.h for x in alt)
            return Box(min(x.l for x in table), table[m].h), m
        sel = [read(i) for i in range(10)]
        assert objective([v for v, _ in sel]).h <= ref+Q(1, 10**29)
        masks = [m for _, m in sel[2:]]
        partial += any(0 < m < 7 for m in masks)
        levels = [sum(w for w, m in zip(neg, masks) if not m & (1 << j)) for j in range(3)]
        middle += any(beta <= x < beta+1-c for x in levels)
        order = sorted(range(3), key=lambda j: levels[j])
        orders.add(tuple(order))
        previous = Q(0)
        integral = Q(0)
        for j in order:
            d = sum(1 << i for i in range(3) if levels[i] >= levels[j])
            integral += (levels[j]-previous)*fees[d]
            previous = levels[j]
        assert integral <= sum(w*fees[7-m] for w, m in zip(neg, masks))
    assert partial == 79 and len(orders) == 6 and middle == 14
    print("三组非交换协方差增量的", len(options), "种编号速率均通过，部分选择",
          partial, "次，链次序", len(orders), "种，中段", middle, "次。")


if __name__ == "__main__":
    radix_test()
    comparisons()
    word_test()
