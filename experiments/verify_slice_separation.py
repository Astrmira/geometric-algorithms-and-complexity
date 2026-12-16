"""笔记 168–169 的有限核验。精确检查局部相邻面、隔断费用、区间对偶与面板缝隙。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def check(ok, reason):
    if not ok:
        raise ArithmeticError(reason)


def subsets(seq):
    for n in range(len(seq)+1):
        yield from combinations(seq, n)


def crossing(a, b):
    if a[2] == b[2]:
        return None
    x = F(b[3]-a[3], a[2]-b[2])
    return x if max(a[0], b[0]) < x < min(a[1], b[1]) else None


def height(s, x):
    return s[2]*x+s[3]


def events(lines, labels):
    return {(i, j): x for i, j in combinations(labels, 2)
            if (x := crossing(lines[i], lines[j])) is not None}


def zone(lines, sample, left, right, stats):
    # 用各临界横坐标间的竖直空隙恢复开面的连通分支，不能只查垂直可见性。
    if left >= lines[0][1] or right <= lines[0][0]:
        return set()
    labels = (0,)+sample
    xs = {left, right}
    xs.update(t for i in labels for t in lines[i][:2] if left < t < right)
    hits = {(i, j): x for (i, j), x in events(lines, labels).items() if left < x < right}
    xs.update(hits.values())
    xs = sorted(xs)
    frame = {**lines, -1: (left, right, 0, -64), -2: (left, right, 0, 64)}
    nodes = []
    adjacency = []
    contact = set()
    previous = []
    for a, b in zip(xs, xs[1:]):
        mid = F(a+b, 2)
        active = [i for i in labels if lines[i][0] < mid < lines[i][1]]+[-1, -2]
        order = sorted(active, key=lambda i: height(frame[i], mid))
        check(order[0] == -1 and order[-1] == -2, "截线超出固定外框")
        current = []
        for i, j in zip(order, order[1:]):
            now = len(nodes)
            current.append(now)
            low = height(frame[i], a)
            high = height(frame[j], a)
            nodes.append((a, b, i, j))
            adjacency.append(set())
            if 0 in (i, j):
                contact.add(now)
            for old in previous:
                _, _, u, v = nodes[old]
                # 开区间相交才允许穿过临界竖线，不能穿过单独的交点。
                if max(low, height(frame[u], a)) < min(high, height(frame[v], a)):
                    adjacency[now].add(old)
                    adjacency[old].add(now)
        previous = current
    todo = list(contact)
    while todo:
        i = todo.pop()
        for j in adjacency[i]-contact:
            contact.add(j)
            todo.append(j)
    ans = set()
    for (a, b), x in hits.items():
        if a == 0:
            continue
        y = height(frame[a], x)
        for s in contact:
            u, v, i, j = nodes[s]
            if x in (u, v) and height(frame[i], x) <= y <= height(frame[j], x):
                ans.add((a, b))
                break
    stats["相邻面重建"] += 1
    return ans


def split_groups(lines, planes):
    xs = [-5, *sorted(planes), 5]
    return [{i for i in lines if lines[i][0] < b and lines[i][1] > a}
            for a, b in zip(xs, xs[1:])]


def interval_dual(ranges, profits, costs, stats):
    # 最早结束的区间先取可行权。数值是否最优另由逐一枚举原问题核对。
    residual = list(costs)
    weights = []
    for interval, reward in sorted(zip(ranges, profits), key=lambda x: max(x[0], default=-1)):
        y = min([reward]+[residual[j] for j in interval])
        weights.append(y)
        for j in interval:
            residual[j] -= y
    check(min(residual) >= 0, "对偶权超过切面容量")
    primal = min(sum(costs[i] for i in sel)
                 + sum(w for I, w in zip(ranges, profits) if not I.intersection(sel))
                 for sel in subsets(tuple(range(len(costs)))))
    check(sum(weights) == primal, "区间原问题与对偶最优值不一致")
    stats["区间对偶"] += 1


def planar_case(stats):
    lines = {
        0: (F(-11, 10), F(13, 10), 0, 0),
        1: (-6, 6, 0, 1),
        2: (-4, F(41, 10), 1, 3),
        3: (F(-37, 10), F(36, 10), -1, F(13, 5)),
        4: (-6, 6, 2, F(-19, 5)),
        5: (-6, F(22, 5), -2, F(-21, 4)),
        6: (F(-19, 5), F(21, 5), F(3, 2), F(-131, 50)),
    }
    cuts = tuple(F(v, 8) for v in [-24, -10, -5, 4, 12, 25])
    labels = tuple(i for i in lines if i)
    all_events = events(lines, (0,)+labels)
    check(len(set(all_events.values())) == len(all_events), "临界交点横坐标重复")
    check(not set(all_events.values()).intersection(set(cuts) |
          {x for s in lines.values() for x in s[:2]}), "切面或端点穿过交点")
    contacts = events(lines, labels)
    theta = {p: Counter() for p in (F(1), F(1, 2))}
    for chosen in subsets(labels):
        root = zone(lines, chosen, -5, 5, stats)
        for p in theta:
            q = p/2
            if len(chosen) >= 2:
                weight = q**(len(chosen)-2)*(1-q)**(len(labels)-len(chosen))
                for pair in root:
                    theta[p][pair] += weight
        local = {}
        for x, y in combinations((-5, *cuts, 5), 2):
            local[x, y] = zone(lines, chosen, x, y, stats)
        for planes in subsets(cuts):
            xs = (-5, *planes, 5)
            paid = set()
            for x, y in zip(xs, xs[1:]):
                here = local[x, y]
                check(not here.intersection(paid) and here <= root, "局部相邻面重复计费或越过原始域")
                for pair in here:
                    z = contacts[pair]
                    check(not any(z < t < lines[0][0] or lines[0][1] < t < z for t in planes),
                          "已被隔开的记录仍在收费")
                paid.update(here)
            stats["分区存留"] += 1
    for p, prob in theta.items():
        check(any(0 < prob[pair] < 1 for pair in contacts), "未覆盖随机遮挡")
        check(all(0 <= v <= 1 for v in prob.values()), "条件概率不合法")
        intervals = [{i for i, t in enumerate(cuts)
                      if z < t < lines[0][0] or lines[0][1] < t < z} for z in contacts.values()]
        rewards = [p*prob[pair] for pair in contacts]
        for scale in (1, 2, 7):
            interval_dual(intervals, rewards, [F(i+1, scale) for i in range(len(cuts))], stats)
    for planes in subsets(cuts):
        applied = []
        extra = lost = 0
        for t in reversed(planes):
            xs = [-5, *sorted(applied), 5]
            a, b = next((x, y) for x, y in zip(xs, xs[1:]) if x < t < y)
            for s in labels:
                old, l, r = [all(lines[i][0] < y and x < lines[i][1] for i in (0, s))
                             for x, y in ((a, b), (a, t), (t, b))]
                if old:
                    extra += l and r
                    lost += not l and not r
            applied.append(t)
        expected = len(labels)+extra-lost
        actual = sum(len(group)-1 for group in split_groups(lines, planes) if 0 in group)
        check(expected == actual, "共同出现次数不守恒")
        stats["共同截断"] += 1

def dual_trials(stats):
    rng = Random(168)
    for n in range(1, 9):
        for _ in range(60):
            cuts = [F(rng.randrange(0, 15), rng.randrange(1, 6)) for _ in range(n)]
            intervals = []
            profits = []
            for _ in range(rng.randrange(2, 18)):
                left, right = sorted((rng.randrange(n+1), rng.randrange(n+1)))
                intervals.append(set(range(left, right)))
                profits.append(F(rng.randrange(0, 12), rng.randrange(1, 6)))
            interval_dual(intervals, profits, cuts, stats)
            x = [F(rng.randrange(0, 25), 12) for _ in range(n)]
            offsets = [sum(x[:j]) for j in range(n+1)]
            unhit = [0]*len(intervals)
            for h in range(12):
                u = F(2*h+1, 24)
                chosen = {j for j in range(n)
                          if any(offsets[j] <= u+k < offsets[j+1] for k in range(int(offsets[-1])+1))}
                for j, interval in enumerate(intervals):
                    unhit[j] += not chosen.intersection(interval)
            for j, interval in enumerate(intervals):
                check(F(unhit[j], 12) == max(0, 1-sum(x[i] for i in interval)),
                      "公共随机平移的精确缺口概率不符")
                stats["区间取整"] += 1


def panel_case(stats):
    # 取一组有理数严格换线，核对角缝、对角线与截面伸出的界。它不用于证明渐近下界。
    delta = F(1, 20000)
    width = 1-5*delta
    b = 10
    for i in range(1, 8):
        a = delta*F(i, 20)
        u = delta*F(i*i, 150)
        markers = []
        for j in range(b-1):
            x = j+F(1, 2)
            z = [1+delta/2+delta*F(g*g-2*g*x, 4*b*b) for g in range(b)]
            check(1 < z[j] == z[j+1] < 1+delta and
                  all(z[j] < z[g] for g in range(b) if g not in (j, j+1)),
                  "严格换线失效")
            diagonal = width*(2*x/b-1)
            markers.append((diagonal-u)/(z[j]-a))
            for t in (F(0), F(1, 2), 1-100*delta, -1+100*delta):
                check(abs(u+t*(z[j]-a)) < width, "射线穿出面板角缝")
                stats["面板射线"] += 1
        check(len(set(markers)) == len(markers), "同一方向重复击中不同横坐标的对角缝")
        gap = min(abs(x-y) for x, y in combinations(markers, 2))/4
        for t in [*markers, *(x+gap for x in markers)]:
            check(sum(abs(t-x) <= gap for x in markers) <= 1, "对角缝不能统一取宽")
            stats["对角缝"] += 1
    # 线性函数在长边小段两端都为正时，检查到达目标的位移小于余量。
    for size in (7, 17, 31):
        gamma = F(1, 5*size)
        eta = F(1, size)
        rho = gamma*eta/20
        for normal in product(range(-2, 3), repeat=3):
            if not normal[0]:
                continue
            check(sum(v*v for v in normal)*eta**2 <= normal[0]**2, "法向量没有达到横截界")
            for s in (F(1, 1)/eta, -F(1, 1)/eta):
                for y, z in ((F(3, 5), F(4, 5)), (-F(5, 13), F(12, 13))):
                    margin = abs(normal[0])*gamma
                    for v in ((-2*rho*s, 0, 0), (0, 2*rho*y, 2*rho*z)):
                        check(abs(sum(u*w for u, w in zip(normal, v))) < margin, "射线越过侧壁")
                    stats["侧壁余量"] += 1


def main():
    stats = Counter()
    planar_case(stats)
    dual_trials(stats)
    panel_case(stats)
    print("切片存留、隔断对偶与面板横截核验通过")
    for name, value in sorted(stats.items()):
        print(name, value)


if __name__ == "__main__":
    main()
