"""笔记 596–602。用精确运算复核双侧扩张、关联雅可比和两次投影构造。"""

from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check


def subsets(n):
    return [[i for i in range(n) if mask >> i & 1] for mask in range(1, 1 << n)]


def verify_density():
    """枚举三乘四的关联表。约去分数次幂后，直接检验两个方向的密度及连通传播。"""
    n, m = 3, 4
    left, right = subsets(n), subsets(m)
    checked = good = rounds = 0
    for mask in range(1, 1 << (n * m)):
        graph = {(i, j) for i in range(n) for j in range(m) if mask >> (m*i+j) & 1}
        total = len(graph)
        ok = True
        for a, b in product(left, right):
            part = sum((i, j) in graph for i in a for j in b)
            if part**5 * (n*m)**3 > total**5 * (len(a)*len(b))**3:
                ok = False
                break
        checked += 1
        if not ok:
            continue
        good += 1
        for i in range(n):
            check(5*n*sum(u == i for u, j in graph) >= 3*total, "标号最小度数")
        for j in range(m):
            check(5*m*sum(v == j for u, v in graph) >= 3*total, "行最小度数")
        for start in right:
            b = set(start)
            for _ in range(m):
                a = {i for i, j in graph if j in b}
                after = {j for i, j in graph if i in a}
                check(b <= after, "传播丢失当前标记")
                if len(b) == m:
                    break
                check(len(b) < len(after), "双侧密度表的传播停止过早")
                b = after
                rounds += 1
            check(len(b) == m, "未覆盖全体行")
    check(good > 0, "没有可用的双侧密度表")
    return checked, good, rounds


def ranks():
    """对整数格点的全部三点以上直线做剪切，逐行有理消元并比较四点固定前后。"""
    results = []
    for m in (4, 5, 6, 7):
        grid = list(product(range(m), repeat=2))
        pts = [(m*x+y, y) for x, y in grid]
        lines = {}
        for u, v in combinations(range(len(pts)), 2):
            x, y = pts[u]
            z, w = pts[v]
            s = F(w-y, z-x)
            lines.setdefault((s, y-s*x), set()).update([u, v])
        lines = [(s, sorted(ids)) for (s, _), ids in lines.items() if len(ids) >= 3]
        size = 2*(m*m+len(lines))
        basis = {}
        steps = 0

        def add(row):
            while row:
                j = min(row)
                if j not in basis:
                    basis[j] = {a: F(b, row[j]) for a, b in row.items()}
                    return
                c = row[j]
                for t, coef in basis[j].items():
                    row[t] = row.get(t, 0)-c*coef
                    if not row[t]:
                        del row[t]

        for i, (s, ids) in enumerate(lines, m*m):
            for u in ids:
                x, y = pts[u]
                a = {2*u+1: 1, 2*i+1: -1, 2*u: -s, 2*i: -x}
                add({j: v for j, v in a.items() if v})
                steps += 1
        before = len(basis)
        for u in (0, m-1, m*(m-1), m*m-1):
            add({2*u: 1})
            add({2*u+1: 1})
        check(len(basis)-before == 8, "四角固定的秩增量")
        results.append((m, size, steps, before, len(basis)))
    return results


def lin(*terms):
    out = {}
    for scale, values in terms:
        for a, b in values.items():
            out[a] = out.get(a, 0) + scale*b
    return {a: v for a, v in out.items() if v}


def projection_example(k):
    """每个未知量用各右端的线性组合表示。先后核对原关联、微分和完整逆的行和。"""
    points, lines = [], []
    dp, dl = [], []
    rows = []
    idx = 0

    def unit():
        nonlocal idx
        idx += 1
        return {idx: F(1)}

    def pin(x, y):
        x, y = F(x), F(y)
        points.append((x+y/4, y/8))
        dp.append((unit(), unit()))
        return len(points)-1

    def span(a, b):
        x, y = points[a]
        z, w = points[b]
        s = (w-y)/(z-x)
        lines.append((s, y-s*x))
        i = len(lines)-1
        h, g = unit(), unit()
        la = lin((1, dp[a][1]), (-s, dp[a][0]), (-1, h))
        lb = lin((1, dp[b][1]), (-s, dp[b][0]), (-1, g))
        ds = lin((1/(z-x), lb), (-1/(z-x), la))
        db = lin((1, la), (-x, ds))
        dl.append((ds, db))
        rows.extend(((a, i, h), (b, i, g)))
        return i

    def meet(i, j):
        s, b = lines[i]
        t, c = lines[j]
        x = (c-b)/(s-t)
        points.append((x, s*x+b))
        a = len(points)-1
        h, g = unit(), unit()
        li = lin((1, h), (x, dl[i][0]), (1, dl[i][1]))
        lj = lin((1, g), (x, dl[j][0]), (1, dl[j][1]))
        dx = lin((1/(t-s), li), (-1/(t-s), lj))
        dy = lin((1, li), (s, dx))
        dp.append((dx, dy))
        rows.extend(((a, i, h), (a, j, g)))
        return a

    centers = [pin(1, 0), pin(-F(1, 6), 0), pin(1, 1), pin(1, -F(1, 6))]
    carriers = [span(pin(z, 2), pin(z, 3)) for z in (0, F(1, 2))]
    carriers += [span(pin(2, z), pin(3, z)) for z in (0, F(1, 2))]
    u, v = pin(0, F(1, 8)), pin(F(9, 8), 0)
    labels = []
    for i in range(1, k+1):
        z = meet(span(u, centers[0]), carriers[1])
        w = meet(span(v, centers[2]), carriers[3])
        labels.append((u, z, v))
        a = F(1, 8**i)
        check(points[u] == (a/4, a/8), "第一列还原")
        check(points[z] == (F(1, 2)+a/8, a/16), "第二列还原")
        check(points[v] == (1+a, 0), "第三列还原")
        check(points[w] == (F(9, 8)+a/2, F(1, 16)), "第四列还原")
        if i < k:
            u = meet(span(z, centers[1]), carriers[0])
            v = meet(span(w, centers[3]), carriers[2])
    check(idx == 2*(len(points)+len(lines)), "非方阵")
    for a, i, rhs in rows:
        x, y = points[a]
        s, b = lines[i]
        check(y == s*x+b, "真实关联方程")
        d = lin((1, dp[a][1]), (-s, dp[a][0]), (-x, dl[i][0]), (-1, dl[i][1]))
        check(d == rhs, "雅可比乘右逆")
    norm = max(sum(abs(v) for v in row.values()) for pair in dp+dl for row in pair)
    used = {}
    for (i, (u, z, _)), (j, (_, _, v)) in product(enumerate(labels, 1), repeat=2):
        x, y = points[u]
        a, b = points[z]
        c, d = points[v]
        check(min(a-x, c-a) >= F(1, 4), "三点横距")
        check(max(abs((y-b)/(x-a)), abs((b-d)/(a-c))) < 1, "割线斜率")
        error = abs(b-y-(d-y)*(a-x)/(c-x))
        scale = F(1, 8**(i+j))
        check(error == scale/(16*(1+F(1, 8**j)-F(1, 4*8**i))), "误差公式")
        check(scale/24+scale/100 <= error <= scale/12-scale/100, "区间余量")
        group = used.setdefault(i+j, set())
        check(not group.intersection((u, z, v)), "同档标号复用")
        group.update((u, z, v))
    return idx, len(rows), k*k, norm


def verify_lists():
    """复核截断上水平集与最大若干项的积分公式，包含抽样数超过期望的取整。"""
    rng = Random(601)
    count = 0
    for _ in range(2000):
        n = rng.randrange(3, 80)
        z = rng.randrange(2, 24)
        rate = F(rng.randrange(1, z+1), z)
        cap = rng.randrange(1, 30)
        raw = [rng.randrange(40) for _ in range(n)]
        indices = [i for i in range(n) if rng.randrange(rate.denominator) < rate.numerator]
        if not indices:
            continue
        k = rng.randrange(1, len(indices)+1)
        first = sum(sorted((min(cap, raw[i]) for i in indices), reverse=True)[:k])
        limit = (k*rate.denominator+rate.numerator-1)//rate.numerator
        second = sum(sorted((min(cap, v) for v in raw), reverse=True)[:limit])
        left = right = slack = 0
        for t in range(1, cap+1):
            total = sum(v >= t for v in raw)
            selected = sum(raw[i] >= t for i in indices)
            left += min(k, selected)
            right += min(limit, total)
            slack = max(slack, min(k, selected)-min(k, rate*total))
        check(left == first and right == second, "分层积分取整")
        check(first <= rate*second+cap*slack, "短表同时估计")
        count += 1
    return count


def verify_readouts():
    """按标号、行分色，给各份直线加独立有理扰动，交叉读取同一三点组。"""
    rng = Random(602)
    eta = F(1, 2**34)
    total = 0
    for _ in range(120):
        x = [F(i, 7) for i in range(8)]
        y = [F(rng.randrange(10, 120), 128) for _ in x]
        data = []
        for a, b in zip(x, y):
            pts = []
            for j in range(4):
                slopes = [F(j, 8), F(j+4, 8)]
                rows = [(s+rng.choice((-eta, eta)), b-s*a+rng.choice((-eta, eta))) for s in slopes]
                (s, c), (t, d) = rows
                u = (d-c)/(s-t)
                v = s*u+c
                check(max(abs(a-u), abs(b-v)) <= 12*eta, "分色后恢复交点")
                pts.append((u, v))
            data.append(pts)
        for i, j, k in combinations(range(8), 3):
            slope = (y[k]-y[i])/(x[k]-x[i])
            true_error = y[j]-y[i]-slope*(x[j]-x[i])
            a, b = rng.choice(data[i])
            c, d = rng.choice(data[j])
            e, f = rng.choice(data[k])
            check(a < c < e, "独立读取后保持顺序")
            error = d-b-(f-b)*(c-a)/(e-a)
            check(abs(error-true_error) <= 24*eta*(1+abs(slope)), "邻域内的弦偏移")
            total += 1
    check(F(50, 32)**3*F(40, 64) > 2, "间隔三块后的分离倍数")
    return total


def main():
    checked, good, steps = verify_density()
    print(f"关联表 {checked} 张，满足指定双侧密度 {good} 张，传播增长 {steps} 轮")
    for m, n, count, before, after in ranks():
        print(f"格长 {m}，变量 {n}，关联 {count}，四角固定前后秩 {before}、{after}")
    total, triples = 0, 0
    for k in (2, 3, 5, 8, 13, 21, 34):
        n, size, tests, norm = projection_example(k)
        total += size
        triples += tests
        print(f"投影深度 {k}，方阵阶数 {n}，全逆最大行和位于 [{int(norm)}, {int(norm)+1})")
    print(f"已核对 {total} 条关联及其雅可比右逆，{triples} 个匹配三元组")
    print(f"短清单积分 {verify_lists()} 组，独立选取恢复交点 {verify_readouts()} 组三点组")
    print("有限复算通过，统一上界使用正文推导。")


if __name__ == "__main__":
    main()
