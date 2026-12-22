"""复核路径上严格降行列式的可达窗口及定价导航的有限证书。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations
from math import factorial, isqrt, lcm


def check(ok, reason):
    if not ok:
        raise ValueError(reason)


def diff(u, v):
    return tuple(x - y for x, y in zip(u, v, strict=True))


def norm2(u):
    return sum(x * x for x in u)


def reached(loads, high, theta):
    """不使用消元判据，每条候选移动都重新比较清分母后的行列式。"""
    start = (F(2, 3), *loads, 4, F(1, 10), 3, high)
    end = (F(2, 3), *loads, F(1, 10), high, 3, 4)
    bonds = (0, *([1] * len(loads)), F(3, 5), 1, 1, theta, 0)
    scale = lcm(*(a.denominator for a in start + bonds))
    b = tuple(int(a * scale) for a in bonds)
    start, end = (tuple(int(a * scale) for a in row) for row in (start, end))

    def determinant(row):
        prev, cur = 0, 1
        for i, x in enumerate(row):
            prev, cur = cur, (x + b[i] + b[i + 1]) * cur - b[i]**2 * prev
        return cur

    visited = {start}
    stack = [start]
    while stack:
        row = stack.pop()
        value = determinant(row)
        for i in range(len(row) - 1):
            nxt = row[:i] + (row[i + 1], row[i]) + row[i + 2:]
            if nxt not in visited and determinant(nxt) < value:
                visited.add(nxt)
                stack.append(nxt)
    return end in visited


def bond_windows(m):
    loads = tuple(F(4, 15) + F(i, 10**8) for i in range(m, 0, -1))
    check(max(loads) < F(4, 15) + F(1, 6**m * 1000 * m), "负载超出扰动区间")
    high = 4 + F(1, 10**10)
    rows = []
    for word in permutations(loads):
        r = F(2, 5)
        for i, x in enumerate(word):
            c = F(3, 5) if i == m - 1 else 1
            r = c * (x + r) / (c + x + r)
        f = (F(1, 10) + r) / (F(11, 10) + r)
        rows.append((high * f / (high - f), 4 * f / (4 - f)))
    bounds = [F(3, 10), *(x for pair in sorted(rows) for x in pair), F(1, 3)]
    check(len(rows) == factorial(m) and bounds == sorted(set(bounds)), "窗口未严格分离")
    samples = 0
    # 每个窗口、每个间隙的内点以及全部端点都另作可达性穷举。
    for theta in bounds + [(a + b) / 2 for a, b in zip(bounds, bounds[1:])]:
        answer = reached(loads, high, theta)
        check(answer == any(a < theta < b for a, b in rows),
              "行列式直接搜索与开区间判据不符")
        samples += 1
    print(f"负载数 {m}：{len(rows)} 个分离窗口，另做 {samples} 次整图可达性复核。")


def separated_windows(m):
    """按负载出现位置的字典序解码，全排列作独立的严格判定对照。"""
    eps = F(1, 6**m * 2000*m)
    loads = tuple(F(4, 15)+eps**i for i in range(1, m+1))
    high = 4+eps**(m+1)
    count = factorial(m)

    def value(word):
        v = F(2, 5)
        for x in word[:-1]:
            v = (v+x)/(1+v+x)
        v = 3*(v+word[-1])/(3+5*(v+word[-1]))
        return (1+10*v)/(11+10*v)

    def by_rank(rank):
        free, word = list(range(m)), [None]*m
        for load in loads:
            digit, rank = divmod(rank, factorial(len(free)-1))
            word[free.pop(digit)] = load
        return value(word)

    def successor(theta):
        left, right = 4*theta/(4+theta), high*theta/(high+theta)
        lo, hi = 0, count
        while lo < hi:
            mid = (lo+hi)//2
            if by_rank(mid) > left:
                hi = mid
            else:
                lo = mid+1
        return lo if lo < count and by_rank(lo) < right else None

    # 另一侧只用逐项全排列，不重复依赖解码程序。
    distinct = sorted(value(word) for word in permutations(loads))
    check(distinct == [by_rank(i) for i in range(count)], "字典序与实际值次序不一致")
    check(all(b-a > F(1, 12*6**m)*eps**m for a, b in zip(distinct, distinct[1:])),
          "最小间隙不符")
    last = F(3, 10)
    sample = 0
    for i, f in enumerate(distinct):
        start, stop = high*f/(high-f), 4*f/(4-f)
        check(last < start < stop < F(1, 3), "显式有理构造未严格分离")
        if m <= 4 or i in (0, 1, count//2, count-1):
            for t, expected in ((start, None), (stop, None), ((start+stop)/2, i),
                                ((last+start)/2, None)):
                check(successor(t) == expected, "按秩二分判定错误")
                if m <= 3:
                    check(reached(loads, high, t) == (expected is not None), "显式构造直接搜索错误")
                sample += 1
        last = stop
    print(f"显式有理构造的 {count} 个值次序严格，已核对 {sample} 次按秩判定。")


def one_source(m):
    x = [(-1)**i * (F(49, 100) + F(i, 100 * m)) for i in range(m)]
    zeta = F(1, 10**6 * m * m)
    targets = [(1 + t*t, 5*t) for t in x]
    cands = []
    for t in x:
        w = 1 - t*t + zeta
        v = (1 / w, -2*t / (5*w))
        cands.append(tuple(2 * z / norm2(v) for z in v))
    paid = (F(-1, 10), 0)
    for p in targets + cands:
        check(norm2(paid) < norm2(p), "预付点到原点未改善")
    for t in targets:
        check(norm2(diff(t, paid)) >= norm2(t), "预付点提前覆盖了指定行")
    for i, q in enumerate(cands):
        for j, t in enumerate(targets):
            check((norm2(diff(q, t)) < norm2(t)) == (i != j), "漏一行模式不符")
        for p in cands:
            check(norm2(diff(q, p)) < norm2(p), "公共候选行不符")
    for t in targets:
        check(any(norm2(diff(t, u)) >= norm2(u) for u in targets),
              "目标自身成了万能候选")


def squared_price(m):
    def unit(x):
        return (1 - x*x) / (1 + x*x), 2*x / (1 + x*x)

    def mult(u, v):
        return (u[0]*v[0] - u[1]*v[1], u[0]*v[1] + u[1]*v[0])

    a, b = unit(F(1, 100 * (m + 1)))
    sites = [unit(F(i, 20*m)) for i in range(1, m + 1)]
    candidates = [tuple(a*t for t in u) + tuple(b*t for t in mult(u, u)) for u in sites]
    check(all(norm2(q) == 1 for q in candidates), "候选价格有误")
    check(all(norm2(diff(p, q)) < 1 for p, q in combinations(candidates, 2)), "候选互达有误")
    gamma = F(1, 3 * (20*m)**4)
    targets = set()
    for i, j in combinations(range(m), 2):
        u, v = sites[i], sites[j]
        c = 1 + (u[0]*v[0] + u[1]*v[1]) / 2 - F(1, 2 * (20*m)**4)
        t = tuple((x + y) / (2*a*c) for x, y in zip(u, v, strict=True))
        t += tuple(-x / (4*b*c) for x in mult(u, v))
        check(t not in targets and norm2(t) > (m+1)**2, "边目标重合或过近")
        targets.add(t)
        for k, q in enumerate(candidates):
            gain = norm2(t) - norm2(diff(t, q))
            check(abs(gain) >= gamma and (gain > 0) == (k in (i, j)), "平方价格关联错误")


def annular_grid(n, marked):
    """借助整数开方给出一般位置的有理薄环，严格比较使用清分母坐标。"""
    scale = 10**17

    def root(x):
        return F(isqrt(int(x * scale**2)), scale)

    cosine = {6: F(1, 2), 8: root(2) / 2, 10: (1 + root(5)) / 4, 12: root(3) / 2}[n]
    sine = root(1 - cosine**2)
    x, y = F(1), F(0)
    p = []
    for i in range(n):
        r = 1 + (1 - cosine) / 3 * (-1 if i in marked else 1)
        p.append((round(scale * r * x) + (i + 1)**2, round(scale * r * y) + (i + 1)**3))
        x, y = x*cosine - y*sine, x*sine + y*cosine

    def turn(i, j, k):
        u, v = diff(p[i], p[k]), diff(p[j], p[k])
        return u[0]*v[1] - u[1]*v[0]

    def d(i, j):
        return norm2(diff(p[i], p[j]))

    def edge(i, j):
        return min(i, j), max(i, j)

    def cross(e, f):
        i, j = e
        k, l = f
        return (turn(i, j, k)*turn(i, j, l) < 0 and turn(k, l, i)*turn(k, l, j) < 0)

    ids = range(n)
    check(all(turn(*t) > 0 for t in combinations(ids, 3)), "扰动后失去严格凸性")
    check(len({d(i, j) for i, j in combinations(ids, 2)}) == n*(n-1)//2, "有等长边")
    for i, j, k, l in combinations(ids, 4):
        check(d(i, l)*turn(j, k, l) - d(j, l)*turn(i, k, l) + d(k, l)*turn(i, j, l),
              "有四点共圆")
    sides = {edge(i, (i + 1) % n) for i in ids}
    rows = {(i, j): {edge(i, k) for k in ids if d(k, j) < d(i, j)}
            for i in ids for j in ids if i != j}
    missed = {(i, j) for (i, j), r in rows.items() if not sides & r}
    check(missed == {(i, (i + n//2) % n) for i in marked}, "漏行与标记不符")
    loads = Counter()
    for e in sides:
        i, j = e
        check(all(cross(x, y) for x in rows[i, j] - {e} for y in rows[j, i] - {e}),
              "成对行不能强制边界")
        for u, v in (e, e[::-1]):
            for x in rows[u, v]:
                loads[x] += (2 if v in marked else 0 if u in marked else 1)
    for key in missed:
        i, j = key
        check(rows[key] == {edge(i, k) for k in ids if k != i} - sides, "漏行支撑不符")
        loads.update(rows[key])
    check(max(loads.values()) == 2, "薄环对偶价格不可行")
    b = len(marked)
    if b % 2 == 0:
        order = [0, *range(2*b, 0, -2), 2*b+2]
        path = [edge(i, j) for i, j in zip(order, order[1:])]
        check([(i, j) for i, j in combinations(range(b+1), 2) if cross(path[i], path[j])]
              == [(0, b)], "路径交叉对不唯一")
    print(f"薄环：{n} 点、{b} 个标记，强制边、漏行和对偶价格通过。")


if __name__ == "__main__":
    for size in range(1, 5):
        bond_windows(size)
    for size in range(1, 8):
        separated_windows(size)
    for size in range(2, 11):
        one_source(size)
        squared_price(size)
    print("单源残余价格与四维平方价格：规模 2 至 10 通过。")
    for count, chosen in ((6, {0, 2, 4}), (8, {2, 4}), (10, {0, 2, 4, 6, 8}),
                          (12, {2, 4, 6, 8})):
        annular_grid(count, chosen)
