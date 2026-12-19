"""笔记 698–701。以有理直线、截段端点和实际连通行复核整墙计数。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, pairwise, product
from random import Random

from verify_local_cuttings import check
from verify_two_ended_batches_and_crossing_strings import losses, row


def test_nested(out):
    """逐个标记结果找最坏前缀，并检查证明中由档首强制的小计数。"""
    n = 14
    for flags in product(range(2), repeat=n):
        for seq in (flags, flags[::-1]):
            pref = [0]
            for b in seq:
                pref.append(pref[-1] + b)
            for a, d in ((1, 1), (2, 3)):
                # 全部量同乘分母，档比为 3/2。
                scores = [j*a-8*d*z for j, z in enumerate(pref)]
                t = max(scores)
                if t < d:
                    continue
                j = scores.index(t)
                u, v = t, 1
                while 2*v*j*a >= 3*u:
                    u, v = 3*u, 2*v
                first = (u+v*a-1)//(v*a)
                check(first <= j and 16*v*d*pref[first] < 3*u,
                      "链上自选的超额没有推出档首标记数上界")
                out["嵌套超额"] += 1


def clip(line, xs, lo, hi):
    """用屋面各片的支撑半平面和整墙底弦直接裁线段。"""
    m, c, l, r, w = line
    l, r = max(l, lo), min(r, hi)
    # 真高度在节点 x 处取 -x²。每项要求 ax+b 非负。
    limits = [(m+xs[0]+xs[-1], c-xs[0]*xs[-1])]
    limits.extend((-m-u-v, u*v-c) for u, v in pairwise(xs))
    for a, b in limits:
        if a > 0:
            l = max(l, Q(-b, a))
        elif a < 0:
            r = min(r, Q(-b, a))
        elif b < 0:
            return None
        if l > r:
            return None
    return m, c, l, r, w


def cross(x, y):
    """独立求两截段的公共横坐标，包含点和重合情形。"""
    m, b, l, r, _ = x
    n, c, u, v, _ = y
    if m == n:
        return b == c and max(l, u) <= min(r, v)
    z = Q(c-b, m-n)
    return max(l, u) <= z <= min(r, v)


def test_wall(xs, low, high, raw, k, out):
    seams = xs[low:high+1]
    a, b = xs[0], xs[-1]
    visits = [0]*(high-low)
    total = 0
    traces = []
    for line in raw:
        full = clip(line, xs, a, b)
        hit = clip(line, xs, seams[0], seams[-1])
        if hit is None:
            continue
        m, c, l, r, w = full
        edge = l == line[2] or r == line[3]
        bottom = min((m+a+b)*x+c-a*b for x in (l, r)) == 0
        near = any(l <= x <= r for x in xs[:k+1]+xs[-k-1:])
        exc = edge or bottom or near
        if exc:
            total += w
        else:
            for j, (s, t) in enumerate(pairwise(seams)):
                if hit[2] <= t and hit[3] >= s:
                    visits[j] += w
            check(m*a+c+a*a > 0 and m*b+c+b*b > 0, "无例外线在列端没有严格偏高")
            for j, (s, t) in enumerate(pairwise(xs)):
                if t < l or r < s:
                    continue
                choices = [x for x in (s, t) if l <= x <= r and m*x+c+x*x <= 0]
                check(choices, "未找到单位上的相邻负折线或等高点")
                for x in choices:
                    if m*x+c+x*x == 0:
                        out["取等"] += 1
                        continue
                    for z in (a, b):
                        u = Q(x*z-c, m+x+z)
                        check(l <= u <= r and min(x, z) < u < max(x, z),
                              "换向得到的弦交点不在实际截段上")
                        out["换弦"] += 1
        traces.append((hit, exc))
        out["点截段"] += int(hit[2] == hit[3])
    cost = mixed = 0
    for (u, first), (v, second) in combinations(traces, 2):
        if not cross(u, v):
            continue
        wt = u[-1]*v[-1]
        cost += wt
        out["真实交对"] += 1
        if first != second:
            exc, regular = (u, v) if first else (v, u)
            check(any(regular[2] <= x <= regular[3] for x in exc[2:4]),
                  "混合相交对的常规侧没有覆盖例外端点")
            mixed += wt
            out["混合交对"] += 1
            out["重合线混合交对"] += int(u[:2] == v[:2])
    check(mixed <= 2*total*max(visits), "混合项超过两端费用")
    check(2*cost <= total**2+sum(s*s for s in visits)+4*total*max(visits),
          "相交权积和超过整墙不等式")
    out["墙"] += 1


def test_walls(out):
    rng = Random(700)
    for _ in range(50):
        xs = [0]
        for _ in range(rng.randint(5, 14)):
            xs.append(xs[-1]+rng.randint(1, 4))
        b = xs[-1]
        raw = []
        for _ in range(64):
            x, y = sorted(rng.choices(range(b+1), k=2))
            m = -x-y
            c = x*y+rng.randint(-b, b)
            l, r = -1, b+1
            if rng.randrange(3) == 0:
                l, r = sorted((Q(rng.randrange(2*b+1), 2), Q(rng.randrange(2*b+1), 2)))
            raw.append((m, c, l, r, rng.randint(1, 7)))
        for x in xs[1:-1]:
            raw.extend([(-2*x, x*x, -1, b+1, 2), (-2*x, x*x, x, x, 3)])
        for l, r in [(0, len(xs)-1), (1, len(xs)-2), (2, 4)]:
            for k in (0, 1, 2):
                test_wall(xs, l, r, raw, k, out)


def test_rows(out):
    choices = [(0, 2), (1, 3), (0, 5), (1, 6), (2, 5), (3, 7)]
    for path in product(choices, repeat=5):
        if any(u == v or max(u[0], v[0]) >= min(u[1], v[1]) for u, v in pairwise(path)):
            continue
        nu = []
        for (a, b), (c, d) in pairwise(path):
            length = 1+abs(a-c)+abs(b-d)
            rate = min(Q(1), Q(length, min(b-a, d-c)))
            check(rate*max(b-a, d-c) <= 2*length, "两岸的组界权过大")
            nu.append(rate)
        spans = {(y, *row(path, i, y)) for i, (a, b) in enumerate(path) for y in range(a, b)}
        cost = Counter()
        for j, ((a, b), (c, d)) in enumerate(pairwise(path)):
            start, end = max(a, c), min(b, d)
            bills = []
            for i in (j, j+1):
                lo, hi = path[i]
                fs = [f for f in range(start, end+1) if lo < f < hi]
                bills.append((sum(min(losses(path, i, f))**2 for f in fs), i))
            _, i = min(bills)
            lo, hi = path[i]
            for y in range(start, end):
                for f in (y, y+1):
                    if lo < f < hi:
                        for v in (f-1, f):
                            cost[v, *row(path, i, v)] += nu[j]
        check(set(cost) <= spans, "计入了一条不存在的行")
        for y, l, r in spans:
            T = sum(nu[l:r-1])
            D = sum(Q(1, b-a) for a, b in path[l:r])
            check(D <= 1+T, "单行重用量没有被归一变差控制")
            check(cost[y, l, r] <= 4*(T+2), "邻行跨墙付费次数过多")
            out["连通行"] += 1
        out["短路径"] += 1
    for s in range(2, 160):
        h = [s*(8 if i%2 == 0 else 32)*2**(i//2)-i for i in range(2*s+1)]
        check(min(h) >= 2*s+1, "示例没有指定的贯穿行")
        check(all(2+abs(x-y-1) >= min(x, y) for x, y in pairwise(h)), "示例中有未选间隙")
        # 按排序后较小成员出现的次数精确求两两最小值之和。
        moment = sum((2*len(h)-1-2*i)*v for i, v in enumerate(sorted(h)))
        check(moment <= 80*h[-1], "示例的平方和没有被末端控制")
        out["无界跨组族"] += 1


def main():
    out = Counter()
    test_nested(out)
    test_walls(out)
    test_rows(out)
    check(all(out[key] for key in ("混合交对", "重合线混合交对", "取等", "换弦")), "部分情形没有覆盖")
    print("整墙例外与交对复核通过", dict(out))


if __name__ == "__main__":
    main()
