"""核对分量端点的反复选取、带误差割线、单行分配及指数余量。"""

from collections import defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def exponent_checks():
    # 全部余量以 h 为单位，混合项通过原图关联界或代表图关联界计算。
    macro = 3 + max(Q(8, 3), 2) + 1
    assert macro + 3 <= 10
    assert Q(999, 3) - 10 > 300
    assert 1 + Q(2*(-50+1), 3) <= -31
    assert 1 + Q(-45+1+2, 3) == -13
    assert 3 + 202 + 5 == 210
    assert 2*(15+210) == 450
    assert 2*(15+50+1) == 132
    assert 2*1000 > 450+132
    assert 3 + 91 + 5 == 99 < 1000-1
    for g in (Q(1, 10000), Q(1, 10), Q(999, 1000)):
        assert 1-g < 1-g/4 < 1-g/8 < 1-g/16
        assert (3+2+1-g/8)/3 + 2 == 4-g/24


def split_components(edges):
    near = defaultdict(set)
    for p, j in edges:
        near[p].add(~j)
        near[~j].add(p)
    unseen = set(near)
    result = []
    while unseen:
        root = min(unseen)
        unseen.remove(root)
        todo = [root]
        full = {root}
        while todo:
            add = near[todo.pop()] & unseen
            todo.extend(add)
            unseen.difference_update(add)
            full.update(add)
        result.append(({p for p in full if p >= 0}, {~j for j in full if j < 0}))
    return result


def check_graph(edges, x, y, slope, intercept, ref):
    # 用整数坐标计算实际残差和方向误差，全部斜率界都交叉相乘。
    tau = max(abs(y[p]-slope[j]*x[p]-intercept[j]) for p, j in edges)
    u = max(abs(s-ref) for s in slope)
    lines = defaultdict(set)
    for p, j in sorted(edges):
        lines[p].add(j)
    owned = defaultdict(set)
    for p in lines:
        owned[min(lines[p])].add(p)
    assigned = set()
    for group in owned.values():
        for p, q in combinations(sorted(group), 2):
            assert (p, q) not in assigned
            assert lines[p] & lines[q]
            assert abs(y[q]-y[p]-ref*(x[q]-x[p])) <= u*abs(x[q]-x[p])+2*tau
            assigned.add((p, q))
    assert (2*len(assigned)+len(lines))*len(owned) >= len(lines)**2

    records = set()
    work = set(edges)
    rounds = 0
    while work:
        components = split_components(work)
        pts, rows = max(components, key=lambda item: (len(item[0]), min(item[0])))
        if len(pts) < 2:
            break
        left, right = min(pts, key=x.__getitem__), max(pts, key=x.__getitem__)
        width = x[right]-x[left]
        assert width > 0
        far = {p: [q for q in pts if 2*abs(x[p]-x[q]) >= width] for p in (left, right)}
        chosen = max(far, key=lambda p: len(far[p]))
        assert 2*len(far[chosen]) >= len(pts)
        for q in far[chosen]:
            pair = tuple(sorted((chosen, q)))
            assert pair not in records
            delta = abs(y[chosen]-y[q]-ref*(x[chosen]-x[q]))
            assert delta <= len(rows)*(u*width+2*tau)
            assert delta*width <= 2*len(rows)*(u*width+2*tau)*abs(x[chosen]-x[q])
            records.add(pair)
        rounds += 1
        work = {(p, j) for p, j in work if p != chosen}
    return len(assigned), len(records), rounds


def main():
    exponent_checks()
    rng = Random(1712)
    totals = [0, 0, 0]
    graphs = 0
    for n, d in ((4, 3), (3, 4)):
        possible = list(product(range(n), range(d)))
        for mask in range(1, 1 << len(possible)):
            edges = [edge for i, edge in enumerate(possible) if (mask >> i) & 1]
            x = rng.sample([0, 1, 3, 11, 401, 10**7], n)
            ref = rng.randint(-1000, 1000)
            y = [ref*t+rng.randint(-10, 10) for t in x]
            slope = [ref+rng.randint(-3, 3) for _ in range(d)]
            intercept = [rng.randint(-12, 12) for _ in range(d)]
            values = check_graph(edges, x, y, slope, intercept, ref)
            totals = [a+b for a, b in zip(totals, values)]
            graphs += 1
    assert graphs == 8190 and all(totals)
    print("两侧规模互换的非空小图总数", graphs)
    print("单行分配点对、端点记录、删除轮数", *totals)
    print("方向误差、记录不重复、两种人口情形的指数余量及跨段幂次核验通过。")


if __name__ == "__main__":
    main()
