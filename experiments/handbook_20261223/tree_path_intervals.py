"""逐位置检查反向读叶序的匹配数，并用整数份额重放树上的重复构造。"""

from collections import defaultdict
from itertools import product
from random import Random


def match(edges):
    links = defaultdict(list)
    for u, v in edges:
        links[u].append(v)
    right = {}

    def augment(u, seen):
        for v in links[u]:
            if v in seen:
                continue
            seen.add(v)
            if v not in right or augment(right[v], seen):
                right[v] = u
                return True
        return False
    return sum(augment(u, set()) for u in links)


def order_test(d, h, c):
    leaves = list(product(range(d), repeat=h))
    rows = {u: 3*i for i, u in enumerate(sorted(leaves, key=lambda u: u[::-1]))}
    cover = defaultdict(lambda: defaultdict(list))
    total, targets = 0, set()
    for u in leaves:
        for r in range(h):
            suffix = u[r+1:]
            v = (u[:r], suffix)
            y = max(rows[z] for z in leaves if z[r+1:] == suffix)+1
            targets.add(v)
            for j in range(r, h+1):
                cover[u[:j]][rows[u]].append((u, v, 1))
                cover[u[:j]][y].append((u, v, -1))
            total += 1
    assert (len(targets), total) == (h*d**(h-1), h*d**h)
    peak = checks = 0
    for node, events in cover.items():
        active = set()
        for y in sorted(events):
            for u, v, sign in events[y]:
                if sign > 0:
                    active.add((u, v))
            # 终点坐标也在闭区间内，先检查，再移除。
            incoming = {v for u, v in active if v[0] == node}
            outer = {u for u, v in active if v[0] != node}
            assert len(incoming) <= 1 and len(outer) <= 1
            expanded = [((u, i), (v, j)) for u, v in active
                        for i in range(c) for j in range(c)]
            peak = max(peak, match(expanded))
            checks += 1
            for u, v, sign in events[y]:
                if sign < 0:
                    active.remove((u, v))
        assert not active
    assert peak <= 2*c and (h < 2 or peak == 2*c)
    return checks


def repeat_test(k, size, rng):
    # 每单位四个等重起点和三个等重终点。再按轮数细分以确保每次能整分。
    q = 4 * 2**k
    p = [(rng.randrange(3), rng.randrange(6)) for _ in range(4)]
    z = [(rng.randrange(4), rng.randrange(6)) for _ in range(3)]
    pair = {(i, j): rng.randrange(1, 4) if px <= zx else 0
            for i, (px, _) in enumerate(p) for j, (zx, _) in enumerate(z)}
    order = sorted([(y, 0, i) for i, (_, y) in enumerate(p)] +
                   [(y, 1, j) for j, (_, y) in enumerate(z)])
    # 权重统一乘以 9q，单个碎片和一个终点之间的上限是三。
    base = 0
    for x in range(4):
        for y in range(6):
            depth = sum(q//4*w for (i, j), w in pair.items()
                        if p[i][0] <= x <= z[j][0] and
                        min(p[i][1], z[j][1]) <= y <= max(p[i][1], z[j][1]))
            base = max(base, depth)
    parents = {}
    tip = [None] * (size*q)
    bits = [()] * len(tip)
    branches = {(): list(range(len(tip)))}
    live = defaultdict(list)
    groups, count = 0, 0
    for step in range(k):
        next_branches = defaultdict(list)
        for branch, ids in branches.items():
            assert ids == sorted(ids)
            whole = len(ids)//q
            if not whole:
                continue
            for x in range(4):
                parents[branch, x] = ((branch, x+1) if x < 3 else
                                      (branch[:-1], branch[-1][0]) if branch else None)
            for b in range(whole):
                group = ids[b*q:(b+1)*q]
                start = 0
                sites = {}
                sink = {}
                for _, kind, i in order:
                    if kind:
                        sink[i] = 16*group[0]-7+len(sink) if not start else 16*group[start-1]+1+len(sink)
                        continue
                    block = group[start:start+q//4]
                    sites[i] = block
                    start += q//4
                    prev = 0
                    while prev < len(block):
                        end = prev+1
                        while end < len(block) and bits[block[end]] == bits[block[prev]]:
                            end += 1
                        assert (end-prev) % 2 == 0
                        for offset in range(prev, end):
                            a = block[offset]
                            v = int(2*offset >= prev+end)
                            bits[a] += ((branch, b, i, v),)
                            next_branches[branch+((p[i][0], v),)].append(a)
                            tip[a] = branch, p[i][0]
                        prev = end
                for (i, j), w in pair.items():
                    if not w:
                        continue
                    for a in sites[i]:
                        live[a].append(((branch, z[j][0]), sink[j], w, step))
                        count += w
                groups += 1
        branches = next_branches
    assert count == groups*(q//4)*sum(pair.values())
    events = defaultdict(lambda: defaultdict(int))
    def add(key, a, b, weight):
        x, y = sorted((a, b))
        events[key][x] += weight
        events[key][y+1] -= weight
    for a, edges in live.items():
        for target, y, w, old in edges:
            u = tip[a]
            while True:
                add((u, old), 16*a, y, w)
                add((u, -1), 16*a, y, w)
                if u == target:
                    break
                u = parents[u]
                assert u is not None
    for (u, old), sweep in events.items():
        weight = peak = 0
        for y in sorted(sweep):
            weight += sweep[y]
            peak = max(weight, peak)
        assert weight == 0
        if old == -1:
            assert peak <= 2*base
        else:
            assert peak * 2**(len(u[0])-old) <= base, (k, peak, u, old, base)
    return groups, len(events)


def main():
    pos = sum(order_test(d, h, c) for d in range(2, 6) for h in range(1, 6)
              if d**h <= 260 for c in (1, 2, 3))
    print("反向叶序及标号复制的闭区间匹配核验通过，逐结点与端点共", pos, "个位置。")
    rng = Random(1504)
    tests = [repeat_test(k, 8*k+3, rng) for k in (1, 2, 3, 4) for _ in range(9)]
    print("36 张带重坐标和不等边权的重复表通过，总计", sum(t[0] for t in tests),
          "个单位组，逐层与总深度扫描", sum(t[1] for t in tests), "次。")


if __name__ == "__main__":
    main()
