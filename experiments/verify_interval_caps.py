"""以有理数、有限集合覆盖和树的枚举核对 216–221 的关键步骤。"""

from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations

from verify_local_cuttings import check
from verify_satisfied_roofs import minimum, violation


def intervals(s):
    for a in range(1, s+1):
        for b in range(a, s+1):
            yield a, b


def test_sections(s, counts):
    # 对截面全部折点、帐篷交点及其间样本精确核对半平面条件。
    B, Y = 64, 64**(2*s+2)
    M = 1000*Y
    keys = range(1, s+1)
    peak = [0]+[B**i for i in keys]+[0]
    axis = [0]+[B**(2*i) for i in keys]+[Y]

    def left(j, y):
        return F(y, peak[j])

    def right(j, y):
        return F(peak[j]*(Y-y), Y-axis[j])

    def g(j, y):
        return min(left(j, y), right(j, y))

    def f(y):
        k = next(i for i in range(s+1) if y <= axis[i+1])
        return peak[k]+F((peak[k+1]-peak[k])*(y-axis[k]), axis[k+1]-axis[k])

    samples = set(axis)
    for a, b in intervals(s):
        y, z = B**(a+b), F(B**a, 2)
        check(z < f(y) and z > F(B**a, 8)+F(y, 8*B**b), "顶点所需区间不符")
        for t in keys:
            if a <= t <= b:
                check(g(t, y) >= (1-F(1, B**2))*B**a, "帐篷未阻挡指定区间")
                check(g(t, y)-z > 1+F(8*Y, M), "跨带转移余量不够")
            else:
                check(g(t, y) <= B**(a-1) < z, "测试点不在区域内")
        for x in axis:
            if x <= B**(2*a-1) or x >= B**(2*b+1):
                check(f(x) <= F(B**a, 8)+F(x, 8*B**b), "端点违反分离直线")
        samples.add(y)
        samples.add(F(peak[a]*peak[b]*Y, Y-axis[a]+peak[a]*peak[b]))
        counts["测试区间"] += 1
    ordered = sorted(samples)
    samples.update(F(a+b, 2) for a, b in zip(ordered, ordered[1:]))
    for y in samples:
        heights = [0]+[g(t, y) for t in keys]
        roof = f(y)
        check(roof >= max(heights) and roof*roof <= y, "上界未支配帐篷或超过平方根")
        levels = sorted(set(heights+[roof]))
        for z in levels+[F(x+x2, 2) for x, x2 in zip(levels, levels[1:])]:
            k = [j for j in keys if heights[j] > z]
            if not k:
                continue
            check(k[-1]-k[0]+1 == len(k), "截面内被阻挡的标签不连续")
            for a, b in intervals(s):
                inside = (a == 1 or z >= right(a-1, y)) and (b == s or z >= left(b+1, y))
                for p in k:
                    if a <= p <= b:
                        check(inside == (a <= k[0] and k[-1] <= b), "连续柱体与离散选择不符")
                        counts["截面判据"] += 1


def objects(t):
    # 仅使用一开始标号的坐标，元组依次表示时刻、左键和右键。
    return [(i, a, b) for i, v in enumerate(t, 1) for a, b in intervals(len(t))
            if not a <= v <= b]


def records(t, full):
    # 交叠版本可把纵向区间极大化。无歧义版本不能删窄矩形。
    s = len(t)
    for i, j in intervals(s):
        blocked = set(t[i-1:j])
        for a, b in intervals(s):
            if any(a <= k <= b for k in blocked):
                continue
            if not full and (a-1 not in blocked | {0} or b+1 not in blocked | {s+1}):
                continue
            for p in range(a, b+1):
                yield i, j, a, b, p


def supports(o, r):
    i, a, b = o
    l, h, u, v, p = r
    return l <= i <= h and u <= a <= p <= b <= v


def bits(mask):
    while mask:
        b = mask & -mask
        yield b
        mask ^= b


def optimum(t, exact=False):
    # 普通覆盖对尚未覆盖的最少候选对象分支，精确分割另要求不重复。
    queries = objects(t)
    by_object = {1 << k: [] for k in range(len(queries))}
    table = {}
    for r in records(t, exact):
        mask = sum(1 << k for k, o in enumerate(queries) if supports(o, r))
        table[mask] = r
    for mask in sorted(table, key=int.bit_count, reverse=True):
        if not exact and any(mask & ~m == 0 for m in by_object[mask & -mask]):
            continue
        for b in bits(mask):
            by_object[b].append(mask)

    @lru_cache(None)
    def solve(left):
        if not left:
            return ()
        best = None
        for b in bits(left):
            pool = by_object[b] if not exact else [m for m in by_object[b] if m & ~left == 0]
            if not pool:
                return None
            if best is None or len(pool) < len(best):
                best = pool
            if len(best) == 1:
                break
        solutions = []
        seen = []
        for m in best:
            rem = left & ~m
            if not exact and any(prev & ~rem == 0 for prev in seen):
                continue
            seen.append(rem)
            suffix = solve(rem)
            if suffix is not None:
                solutions.append((m,)+suffix)
        return min(solutions, key=len, default=None)

    sol = solve((1 << len(queries))-1)
    check(sol is not None, "找不到完整的矩形方案")
    chosen = [table[m] for m in sol]
    for o in queries:
        n = sum(supports(o, r) for r in chosen)
        check(n == 1 if exact else n > 0, "输出丢失对象或重复覆盖")
    return chosen


def alternation(t):
    # 每个区间在全部切分位置上比较换段次数，并保留相应的见证对象。
    @lru_cache(None)
    def solve(a, b):
        if a == b:
            return ()
        options = []
        for m in range(a, b):
            prev = None
            witness = []
            for i, x in enumerate(t, 1):
                if a <= x <= b and (x <= m) != prev:
                    prev = x <= m
                    witness.append((i, m+1, b) if prev else (i, a, m))
            options.append(tuple(witness)+solve(a, m)+solve(m+1, b))
        return max(options, key=len)
    return solve(1, len(t))


@lru_cache(None)
def trees(a, b):
    # 一棵树是每个键与其子树的连续区间的集合，空树只有一种。
    if a > b:
        return (frozenset(),)
    return tuple(left | right | {(p, a, b)} for p in range(a, b+1)
                 for left in trees(a, p-1) for right in trees(p+1, b))


def tree_cost(t, trace=None):
    s = len(t)
    costs = {frozenset(): 0}
    for v in t:
        nxt = {}
        for shape in trees(1, s):
            if (v, 1, s) in shape:
                nxt[shape] = min(c+len(shape-old) for old, c in costs.items())
        costs = nxt
        if trace is not None:
            trace.append(min(costs.values())-s)
    return min(costs.values())-s


def separated(objs, t):
    # 同一项能同时支付两者，当且仅当键区间相遇且时刻之间避开其并。
    for (i, a, b), (j, u, v) in combinations(objs, 2):
        if max(a, u) <= min(b, v):
            lo, hi = sorted((i, j))
            if not any(min(a, u) <= k <= max(b, v) for k in t[lo-1:hi]):
                return False
    return True


def empty_pairs(t):
    for i, j in combinations(range(1, len(t)+1), 2):
        a, b = sorted((t[i-1], t[j-1]))
        if not any(a <= v <= b for v in t[i:j-1]):
            yield i, j, a, b


def corner(r, q):
    i, j, a, b = r
    h, k, u, v = q
    return (i < h < j or i < k < j) and (a < u < b or a < v < b)


def independent(t, counts):
    # 逐一取同向的独立子族。组选好后为每个时间跨度非平凡的矩形选一个空隙。
    rs = [r for r in empty_pairs(t) if r[0]+1 < r[1] and t[r[0]-1] < t[r[1]-1]]
    best = 0
    for mask in range(1, 1 << len(rs)):
        chosen = [r for k, r in enumerate(rs) if mask >> k & 1]
        if any(corner(r, q) or corner(q, r) for r, q in combinations(chosen, 2)):
            continue
        witnesses = []
        for r in chosen:
            i, j, a, b = r
            rivals = [(h, k) for h, k, u, v in chosen if i <= h < k <= j
                      and (i, j) != (h, k) and u <= a <= b <= v]
            time = next((x for x in range(i+1, j) if all(not h < x < k for h, k in rivals)), None)
            check(time is not None, "真子区间占满了所有可用时刻")
            witnesses.append((time, a, b))
        check(separated(witnesses, t), "两项独立矩形使用了同一选择")
        best = max(best, len(chosen))
        counts["同向独立族"] += 1
    return best


def reduce_tests(t, counts):
    # 收缩任意区间到其最近两端的阻挡键。两端只有一端存在时只取一键。
    s = len(t)
    tight = set()
    for i, a, b in objects(t):
        l = max((j for j in range(1, i) if a <= t[j-1] <= b), default=0)
        h = min((j for j in range(i+1, s+1) if a <= t[j-1] <= b), default=s+1)
        ends = [t[j-1] for j in (l, h) if 1 <= j <= s]
        u, v = min(ends), max(ends)
        check(a <= u <= v <= b and all(not a <= x <= b for x in t[l:h-1]), "收缩键区间失败")
        tight.add((i, u, v))
        counts["原始对象"] += 1
    independent_list = {(i, a, b) for l, h, a, b in empty_pairs(t) for i in range(l+1, h)}
    for j, v in enumerate(t, 1):
        independent_list.update((i, v, v) for i in range(1, s+1) if i != j)
    check(tight == independent_list, "空矩形与单点对象不匹配")
    counts["收缩对象"] += len(tight)


def direct_sum(a, b, first, second):
    # 给第一块的右上角和第二块的左下角各作两种延长，同一项不能兼有。
    n, m = len(a), len(b)
    check(a[-1] == n and b[0] == 1, "直接和的边界键不符合条件")
    joint = a+tuple(n+x for x in b)
    result = []
    for l, h, u, v, p in first:
        result.append((l, n+m if h == n else h, u, n+m if v == n else v, p))
    for l, h, u, v, p in second:
        result.append((1 if l == 1 else l+n, h+n, 1 if u == 1 else u+n, v+n, p+n))
    result.extend(((1, n, n+1, n+m, n+1), (n+1, n+m, 1, n, n)))
    check(all(not any(u <= x <= v for x in joint[l-1:h]) for l, h, u, v, p in result),
          "延长的矩形越过了真实访问")
    check(all(any(supports(q, r) for r in result) for q in objects(joint)), "直接和有遗漏")
    return joint, result


def distinct_bounds(counts):
    # 允许覆盖和恰好一次的最优值确有差别，不能把常数倍的关系换成等号。
    v = (1, 5, 2, 7, 8, 3, 6, 4, 9)
    certificate = [
        (1, 1, 2, 9, 2), (1, 1, 2, 9, 5), (1, 3, 6, 9, 7), (1, 4, 8, 9, 8),
        (1, 5, 3, 4, 3), (1, 6, 6, 6, 6), (1, 7, 4, 4, 4), (1, 8, 9, 9, 9),
        (2, 2, 1, 4, 2), (2, 9, 1, 1, 1), (3, 3, 3, 9, 5), (3, 6, 4, 6, 5),
        (3, 9, 5, 5, 5), (4, 5, 1, 6, 3), (4, 9, 1, 2, 2), (5, 5, 1, 7, 7),
        (6, 6, 4, 9, 6), (6, 8, 7, 9, 8), (6, 9, 7, 8, 7), (6, 9, 7, 8, 8),
        (7, 7, 1, 5, 4), (7, 9, 1, 3, 3), (8, 8, 5, 9, 7), (8, 9, 5, 8, 6),
        (9, 9, 1, 8, 4),
    ]
    check(len(certificate) == 25 and set(certificate) <= set(records(v, True)), "九键证书不合法")
    check(all(any(supports(q, r) for r in certificate) for q in objects(v)), "九键覆盖缺项")
    for t, expect in [((1, 4, 3, 2, 5), (11, 12, 12)), ((4, 1, 6, 7, 2, 5, 3, 8), (22, 22, 23)),
                      (v, (25, 25, 26))]:
        trace = []
        vals = len(alternation(t)), len(optimum(t)), tree_cost(t, trace)
        check(vals == expect, "有限分离的最优值错误")
        if t == v:
            check(trace == [0, 2, 5, 8, 10, 14, 18, 21, 26], "九键递推的中间费用错误")
        counts["分离实例"] += 1
    t, cert = v, certificate
    for h in range(2, 5):
        t, cert = direct_sum(t, v, cert, certificate)
        check(len(cert) == 27*h-2, "直接和覆盖项数不符")
        counts["直接和"] += 1


def main():
    counts = Counter()
    distinct_bounds(counts)
    for s in range(2, 9):
        test_sections(s, counts)
    for s in range(2, 7):
        for t in permutations(range(1, s+1)):
            reduce_tests(t, counts)
            w = alternation(t)
            check(separated(w, t), "交替下界的见证不能共用一项")
            single = independent(t, counts)+independent(t[::-1], counts)
            c = len(optimum(t))
            e = tree_cost(t)
            check(max(len(w), 2*s-2, (single+1)//2) <= c <= e, "覆盖量不在两界之间")
            counts["排列"] += 1
            counts["交替严格小于覆盖"] += len(w) < c
            counts["覆盖严格小于分割"] += c < e
            if s <= 5:
                exact = optimum(t, True)
                check(len(exact) == e, "精确分割和树变化数不符")
                sat = minimum(set(enumerate(t, 1)), s)
                check(not violation(sat), "矩形补点不满足要求")
                check(len(sat) <= e+s and e+s <= 3*len(sat), "子树代价与补点数界不符")
                counts["精确分割与补点"] += 1
    print("连续屋面、空矩形覆盖与树代价核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
