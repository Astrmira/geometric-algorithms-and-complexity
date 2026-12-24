"""用有理截段和离散有序表核验侧面收费、凸区短路与双路记录。"""

from collections import Counter, defaultdict, deque
from fractions import Fraction as Q
from itertools import combinations
from random import Random


def side_prices():
    rng = Random(11251127)
    visits = Counter()
    total = 0
    for h in (3, 6, 11, 18):
        def z(x):
            return x*(h-x)

        for _ in range(48):
            cuts = [0]+[i for i in range(1, h) if rng.randrange(2)]+[h]
            for _ in range(70):
                a = Q(rng.randrange(-50, 20*h), 20)
                b = a+Q(rng.randrange(1, 40*h), 20)
                m = Q(rng.randrange(-13*h, 13*h), 13)
                if m == 0:
                    m = Q(1, 17)
                c = Q(rng.randrange(-13*h*h, 13*h*h), 13)
                f = lambda x: m*x+c
                bottom = rim = 0
                for i, j in zip(cuts, cuts[1:]):
                    g = lambda x: (h-i-j)*x+i*j
                    # 直接由底弦和截线参数区间求交，再核查边界见证。
                    lo, hi = max(a, i), min(b, j)
                    if m > 0:
                        lo = max(lo, -c/m)
                    else:
                        hi = min(hi, -c/m)
                    if lo > hi or min(f(lo)-g(lo), f(hi)-g(hi)) > 0:
                        continue
                    total += 1
                    hit_bottom = a <= -c/m <= b and i <= -c/m <= j
                    hit_rim = any(i <= x <= j and 0 <= f(x) <= g(x) for x in (a, b))
                    hit_end = any(a <= x <= b and 0 <= f(x) <= z(x) for x in (i, j))
                    assert hit_bottom or hit_rim or hit_end
                    visits[hit_bottom, hit_rim, hit_end] += 1
                    bottom += hit_bottom
                    rim += hit_rim
                assert bottom <= 2 and rim <= 4
            for period in range(1, 2*h+1):
                marked = Counter()
                for offset in range(period):
                    chosen = [i for i in range(1, h) if i % period == offset]
                    marked.update(chosen)
                    blocks = [0]+chosen+[h]
                    assert max(v-u for u, v in zip(blocks, blocks[1:])) <= period
                assert marked == Counter(range(1, h))
    assert all(any(k[j] and sum(k) == 1 for k in visits) for j in range(3))
    print(f"梯形实际命中 {total} 次，只有底弦、只有原端、只有竖边的记录均出现。")


def short_routes():
    # 截线取抛物线切线的平移。下边界是抛物线各整数点的折线。
    n = 12
    stats = Counter()
    skipped = overlap = reached = 0
    for c in (Q(3, 4), Q(8, 5), Q(13, 4), Q(23, 3), Q(22)):
        loc = {}
        by_line = defaultdict(list)
        for i, j in combinations(range(n), 2):
            x = Q(i+j, 2)
            y = 2*i*x-i*i+c
            u = int(x)
            if y >= (2*u+1)*x-u*(u+1):
                loc[i, j] = (x, y)
                by_line[i].append((i, j))
                by_line[j].append((i, j))
        for line in by_line.values():
            line.sort(key=lambda pair: loc[pair])
        for mask in (0, 3, 5, 14, 37, 84, 171, 549, 2333):
            selected = [i for i in range(n) if mask >> i & 1]
            # 逐个初始直线的符号向量列闭凸室，零值允许归入相邻两室。
            cells = defaultdict(set)
            for v, (x, y) in loc.items():
                names = [()]
                for i in selected:
                    d = y-2*i*x+i*i-c
                    signs = (-1, 1) if d == 0 else (1 if d > 0 else -1,)
                    names = [a+(s,) for a in names for s in signs]
                for name in names:
                    cells[name].add(v)
            for cell in cells.values():
                for start in cell:
                    pred = {start: None}
                    pending = deque([start])
                    while pending:
                        a = pending.popleft()
                        for i in a:
                            for b in by_line[i]:
                                if b in cell and b not in pred:
                                    pred[b] = (a, i)
                                    pending.append(b)
                    for target in pred:
                        if start == target:
                            continue
                        reached += 1
                        seen = defaultdict(list)
                        passed = []
                        v = target
                        t = 0
                        while v != start:
                            w, i = pred[v]
                            line = by_line[i]
                            a, b = sorted((line.index(v), line.index(w)))
                            touch = {i}
                            for idx in range(a, b+1):
                                j = next(iter(set(line[idx])-{i}))
                                touch.add(j)
                                if a < idx < b:
                                    assert j not in selected
                                    passed.append(j)
                            for j in touch:
                                seen[j].append(t)
                            t += 1
                            v = w
                        assert all(s[-1]-s[0] <= 2 for s in seen.values())
                        assert len(passed) <= 3*len(set(passed))
                        skipped += len(passed)
                        overlap += int(len(passed) > len(set(passed)))
                        stats[t] += 1
    assert max(stats) >= 8 and skipped > 0 and overlap > 0
    print(f"凸室最短路 {reached} 条，最长 {max(stats)} 步，跳过 {skipped} 处，含重复跳过的路径 {overlap} 条。")


def runs(items):
    groups = defaultdict(list)
    for i, item in enumerate(items):
        groups[item].append(i)
    blocks = sorted((min(xs), max(xs)) for xs in groups.values())
    assert all(x[1] < y[0] for x, y in zip(blocks, blocks[1:]))
    return len(groups)


def partial_maps(rng):
    # 打乱有序块的像并允许反向，删去部分对应，只在实际接点上作映射。
    n, w = 576, 24
    perm = list(range(n//w))
    rng.shuffle(perm)
    transition = {}
    for i, j in enumerate(perm):
        flip = rng.randrange(2)
        halt = rng.randrange(7) == 0
        for x in range(w):
            if rng.randrange(16):
                y = w-1-x if flip else x
                transition[w*i+x] = (i, None if halt else w*j+y)
    for x in range(n):
        current = x
        word = []
        for _ in range(24):
            if current not in transition:
                break
            letter, current = transition[current]
            word.append(letter)
            if current is None:
                yield x, tuple(word)
                break


def paired_records():
    rng = Random(11321135)
    tries = longest = pairs = 0
    for _ in range(64):
        u, v = dict(partial_maps(rng)), dict(partial_maps(rng))
        for bound in (1, 2, 4, 6, 12, 24):
            tries += 1
            uu, vv = [{x: z for x, z in table.items() if len(z) <= bound}
                      for table in (u, v)]
            a, b = runs(uu.values()), runs(vv.values())
            assert max(a, b) <= 24*bound
            shared = sorted(uu.keys() & vv.keys())
            size = runs((uu[x], vv[x]) for x in shared)
            pairs += len(shared)
            assert size <= a+b
            for x in shared:
                longest = max(longest, len(uu[x]), len(vv[x]))
    assert longest >= 8 and pairs
    print(f"部分单射和双表核对 {tries} 组，共同点 {pairs} 个，最长的完整记录 {longest} 步。")


if __name__ == "__main__":
    side_prices()
    short_routes()
    paired_records()
    print("通过。只核验有限构型，不据此判断手册原问。")
