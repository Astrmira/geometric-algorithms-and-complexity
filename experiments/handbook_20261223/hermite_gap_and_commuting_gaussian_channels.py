"""核验 Hermite 各阶的统一常数、观测的截断不等式及加权重排。"""
from fractions import Fraction as Q
from math import isqrt
from optimal_gaussian_and_gram_shells import Box, parameters


def root(x):
    """用整数平方根给出外包区间。"""
    scale = 10**32
    assert x.l >= 0
    return Box(Q(isqrt((x.l * scale**2).__floor__()), scale),
               Q(isqrt((x.h * scale**2).__floor__()) + 1, scale))


def power(x, n):
    ans = Box(1)
    for _ in range(n):
        ans = ans * x
    return ans


def norm(x):
    return max(abs(x.l), abs(x.h))


def pivots(matrix):
    """用不换序的对称消元验证正定性。"""
    a = [row[:] for row in matrix]
    values = []
    while a:
        v = a[0][0]
        assert v.l > 0
        values.append(v)
        a = [[a[i][j] - a[i][0] * a[0][j] / v for j in range(1, len(a))]
             for i in range(1, len(a))]
    return values


def verify(beta, t):
    l, r, k, c, _, _, _, rho, alpha, z = parameters(beta, t)
    a = (1 + 2 * rho) / 3
    b = 1 - a
    lam = 3 * alpha
    f = [Box(1)] * 3 + [1 - lam] * 3 + [lam]
    h = [1] * 6 + [0]
    u = [0] * 3 + [-1] * 3 + [1]
    w = [r] * 3 + [l] * 3 + [2 * r]
    lengths = [root(a * f[i].square() + b * h[i] + z * u[i]**2) for i in range(7)]
    rows = list(range(7))
    pairs = list((i, j) for i in rows for j in rows)
    F, X, V, W = {}, {}, {}, {}
    for i, j in pairs:
        den = lengths[i] * lengths[j]
        F[i, j] = a * f[i] * f[j] / den
        X[i, j] = F[i, j] + b * h[i] * h[j] * (1 if i % 3 == j % 3 else Q(-1, 2)) / den
        V[i, j] = X[i, j] + z * u[i] * u[j] / den
        W[i, j] = root(w[i] * w[j])
    ratio = r / c
    assert ratio.l > Q(".92") and ratio.h < Q(".923")
    assert rho.l > Q(".54") and a.l > rho.h
    assert (k * power(a, 3)).l > power(rho, 3).h
    # 二阶先剔除精确零模，三、四阶直接消元。
    for n, minimum in [(2, ".30"), (3, ".15"), (4, ".09")]:
        gram = {}
        for i, j in pairs:
            elem = (power(V[i, j], n) / beta + (1/c - 1/beta) * power(X[i, j], n)
                    - k / c * power(F[i, j], n))
            if n == 2:
                elem -= 1 / sum(w)
            gram[i, j] = W[i, j] * elem
        ps = pivots([[ratio * int(i == j) - gram[i, j] for j in rows] for i in rows])
        assert min(v.l for v in ps) > Q(minimum)
    # 从五阶开始，只对右下块舍去负半定项。左上块的误差保留符号。
    for i in rows[3:]:
        cap = sum(W[i, j].h * (norm(V[i, j])**5 / beta.l +
                  (1/c - 1/beta).h * norm(X[i, j])**5) for j in rows[3:])
        assert cap < Q(".60")
    for i in rows[:3]:
        for j in rows[3:6]:
            assert norm(V[i, j]) < Q(".423") and norm(F[i, j]) < Q(".159")
            assert (W[i, j] / c).h < Q("1.26") and (W[i, j] * k / c).h < Q(".78")
        assert norm(V[i, 6]) < Q(".438") and W[i, 6].h < Q(".501")
    assert Q("1.26") + Q(".78") * (Q(".159")/Q(".423"))**5 < Q("1.27")
    assert 9 * Q("1.27")**2 + 3 * Q(".501")**2 < 16
    assert Q(".438")**2 < Q(".192")
    assert 16 * (Q(".192") / Q(".54"))**5 < Q(".92") * Q(".32")
    # 单个观测截断的条件和两个原位观测同时截断的条件。
    for i in (0, 3, 6):
        cost = (F[i, i] + w[i] * ((X[i, i] - F[i, i]) / c
                                 + (V[i, i] - X[i, i]) / beta))
        assert cost.h < Q(".98")
    assert (a + r * b / (2*c)).h < Q(".84")
    assert (3*r).l > 1 and (2*l).l > 1
    return True


def sorting_check():
    """用分数权重对可分凸且超模的函数逐步复算分裂、排序和端点调整。"""
    mid = (Q(0), Q(1, 4), Q(3, 4), Q(1))
    high, width = Q(7, 3), Q(1, 2)
    total = Q(19, 4)
    rows = [(tuple((high + width * y) / total for y in mid), total)]
    def value(x):
        a, b, c, d = x
        return a*b + b*c*d + a*c*d + b**2 + c**3 + (a+b+c+d)**3
    def cost(data):
        return sum(w * value(x) for x, w in data)
    def split(data, j):
        out = []
        for x, w in data:
            v = x[j]
            lo, hi = (Q(0), mid[j]) if v < mid[j] else (mid[j], Q(1))
            for y, p in [(lo, (hi-v)/(hi-lo)), (hi, (v-lo)/(hi-lo))]:
                point = x[:j] + (y,) + x[j+1:]
                if p:
                    out.append((point, w*p))
        assert cost(out) >= cost(data)
        return out
    for j in range(4):
        rows = split(rows, j)
    def sorted_columns(data, num):
        breaks = {Q(0), total}
        maps = []
        for j in range(4):
            order = sorted(((x[j], w) for x, w in data), reverse=True)
            if j < num:
                order = [(Q(1), high), (mid[j], width), (Q(0), total-high-width)]
            piece = []
            pos = Q(0)
            for v, w in order:
                pos += w
                breaks.add(pos)
                piece.append((pos, v))
            assert pos == total
            maps.append(piece)
        edges = sorted(breaks)
        return [(tuple(next(v for pos, v in piece if pos > a) for piece in maps), b-a)
                for a, b in zip(edges, edges[1:])]
    costs = [cost(rows)] + [cost(sorted_columns(rows, j)) for j in range(5)]
    assert all(a <= b for a, b in zip(costs, costs[1:]))
    assert costs[-1] == high * value((1,)*4) + width * value(mid)
    print("四列有理权重的端点分裂、超模重排和逐列调整均不减。")


def main():
    sorting_check()
    assert verify(Box("1.94007", "1.94008"), Box("0.5414", "0.5415"))
    print("Hermite 二至四阶消元的主元分别大于 0.30、0.15、0.09。")
    print("五阶起交叉块范数平方小于 16 × 0.192^n，右下块最大特征值小于 0.60。")
    print("截断观测的单项代价小于 0.98，两项同向代价小于 0.84。")


if __name__ == "__main__":
    main()
