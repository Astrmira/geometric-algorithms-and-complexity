"""核验母表单端点抽样、分层删除、精确交点与指数余量。"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import comb


def recurrence():
    total = 0
    for t in range(2, 161):
        delta = F(1, 10000*t*t)
        for j in range(t):
            n = 1-F(j, t)
            cells = 4-2*delta-2*n
            labels = cells+n+2*delta
            assert cells == 2-2*delta+F(2*j, t)
            assert labels == 4-n
            assert labels+n-delta == 4-delta
            if j < t-1:
                assert labels+F(1, t) <= 4-F(1, t)
            total += 1
        # 417 的同侧重数费用，第三项直接代入乘幂。
        v = 5+delta
        loss = max(4, v-4*delta, (2*v+3+2-4*delta)/3)
        assert loss == 5-2*delta/3 < 5-delta/2
        assert 2-2*delta-(2-7*delta) < 6*delta
        assert F(1, t)+(16*t+7)*delta < F(2, t)
        deficit = delta/2
        steps = 0
        while deficit <= 3:
            # 由两项中的较大者给出下一次未知对象数上界。
            old = 3-deficit
            raw = max(2*old-3, old-1)
            deficit = min(2*deficit, deficit+1)
            assert raw == 3-deficit
            steps += 1
        assert steps <= (20000*t*t-1).bit_length()+3
    assert F(50, 32)**7 > 10 and F(200, 8*2) > 11
    return total


def support_check():
    # 四个互异首端点，四张含任意两个首端点的表，允许支撑重复。
    choices = [k for k in range(16) if k.bit_count() == 2]
    seen = heavy = 0
    for tables in product(choices, repeat=4):
        counts = [sum(bool(t & (1 << i)) for t in tables) for i in range(4)]
        if min(counts) == 0:
            continue
        for query in range(1, 16):
            L = query.bit_count()
            av = [(t & query).bit_count() for t in tables]
            low = min(counts[i] for i in range(4) if query & (1 << i))
            assert sum(av) >= L*low
            rich = [r for r in av if 2*len(tables)*r >= L*low]
            assert len(rich)*2*min(L, 2) >= L*low
            seen += 1
            heavy += len(rich)
    return seen, heavy


def greedy(lists):
    # 构造一个确定的覆盖，有限实例没有用随机成功概率作断言。
    pending = dict(lists)
    chosen = {}
    while pending:
        size = Counter(value for values in pending.values() for value in values)
        assert size
        best = min(size, key=lambda x: (-size[x], x))
        now = [u for u, values in pending.items() if best in values]
        for u in now:
            chosen[u] = best
            del pending[u]
    return chosen


def intersect(a, b, c, d):
    def line(u, v):
        slope = F(v[1]-u[1], v[0]-u[0])
        return slope, u[1]-slope*u[0]
    s, b1 = line(a, b)
    t, b2 = line(c, d)
    assert s != t
    x = (b2-b1)/(s-t)
    return x, s*x+b1


def real_tables(radix, depth):
    # 每个坐标位独立变动给一条真实直线，不同位对应不同斜率。
    labels = tuple(product(range(radix), repeat=depth))
    points = {u: (sum(v*radix**j for j, v in enumerate(u)),
                  sum((j+1)*v*radix**j for j, v in enumerate(u))) for u in labels}
    assert len({x for x, y in points.values()}) == len(points)
    events = Counter()

    def solve(active, indices):
        if len(indices) == 2:
            a, b = indices
            seeds = {u for u in active if (u[b]-u[a]) % radix < 2}
            lines = defaultdict(list)
            for u in sorted(seeds):
                lines[a, u[a]].append(points[u])
                lines[b, u[b]].append(points[u])
            result = {}
            for u in active:
                got = intersect(*lines[a, u[a]], *lines[b, u[b]])
                assert points[u] == got
                result[u] = got, 4
                events["底层交点"] += 1
            return result, seeds
        cells = defaultdict(set)
        by_target = {}
        for u in active:
            for j in indices:
                cells[j, u[j]].add(u)
            for side, pencil in enumerate((indices[:len(indices)//2], indices[len(indices)//2:])):
                pairs = {}
                for j in pencil:
                    def alt(offset):
                        return u[:j]+((u[j]+offset) % radix,)+u[j+1:]
                    w, v = sorted(alt(o) for o in range(1, radix))[:2]
                    assert w != v and u not in (w, v)
                    assert (points[v][1]-points[w][1]) == (j+1)*(points[v][0]-points[w][0])
                    pairs[v] = w
                assert len(pairs) == len(set(pairs.values())) == len(pencil)
                by_target[u, side] = pairs
        qualified = {}
        for tag, pairs in by_target.items():
            count = {key: len(values.intersection(pairs)) for key, values in cells.items()}
            assert sum(count.values()) == len(pairs)*len(indices)
            qualified[tag] = {key for key, a in count.items() if 2*len(count)*a >= sum(count.values())}
        first = greedy(qualified)
        choices = {tag: {w: v for v, w in pairs.items() if v in cells[first[tag]]}
                   for tag, pairs in by_target.items()}
        second = greedy(choices)
        seeds = set(second.values())
        sub = {}
        for key in sorted(set(first.values())):
            flags, used = solve(sorted(cells[key]), tuple(i for i in indices if i != key[0]))
            sub[key] = flags
            seeds.update(used)
        answer = {}
        for u in active:
            args = []
            leaves = 0
            for side in (0, 1):
                tag = u, side
                w = second[tag]
                v = choices[tag][w]
                got, old = sub[first[tag]][v]
                assert w in seeds and v in cells[first[tag]]
                args.extend([got, points[w]])
                leaves += old+1
                events["无需母行在子表"] += int(w not in cells[first[tag]])
            value = intersect(*args)
            assert value == points[u]
            assert leaves == 3*2**(len(indices)-1)-2
            answer[u] = value, leaves
            events["精确求交"] += 1
        return answer, seeds

    recovered, seeds = solve(labels, tuple(range(depth)))
    assert set(recovered) == set(labels) and seeds.issubset(points)
    # 三进制最小例会读尽全部点，专门保留这种不节省的情况。
    if radix >= 4:
        assert seeds < set(points)
    return len(points), len(seeds), events


def prune():
    # 一个行段只有一条子表路径。逐个删点与批量删除必须得到同一最大余表。
    rows = []
    for i, j in product(range(5), repeat=2):
        rows.append((j % 2, tuple(5*i+k for k in range(5) if (i+2*j+k) % 5 != 0)))
    full = {(i, u) for i, (_, row) in enumerate(rows) for u in row}

    def run(flags, batch):
        flags = set(flags)
        used = set()
        while flags:
            nodes = defaultdict(set)
            for i, u in flags:
                for tag in ((0, i), (1, u), (2, rows[i][0], u)):
                    nodes[tag].add((i, u))
            bad = [tag for tag in nodes if len(nodes[tag]) < (3, 3, 2)[tag[0]]]
            if not bad:
                break
            tags = bad if batch else [min(bad)]
            assert used.isdisjoint(tags)
            used.update(tags)
            flags.difference_update(*[nodes[tag] for tag in tags])
        return flags

    outcomes = Counter()
    for mask in range(1 << 10):
        flags = {(i, u) for i, u in full if not (1 << (u % 10)) & mask}
        rest = run(flags, True)
        assert rest == run(flags, False)
        outcomes['部分删除' if 0 < len(rest) < len(flags) else '其余'] += 1
    assert outcomes['部分删除']
    return outcomes


def windows():
    # 不放回抽样后，在各组独立均匀选一点的条件均匀性。
    total = 0
    for a, b, c in product(range(1, 5), repeat=3):
        for n in range(3, a+b+c+1):
            hit = 0
            target = F(0)
            for i, j, k in product(range(1, a+1), range(1, b+1), range(1, c+1)):
                if i+j+k == n:
                    hit += comb(a, i)*comb(b, j)*comb(c, k)
                    target += F(comb(a-1, i-1)*comb(b-1, j-1)*comb(c-1, k-1), i*j*k)
            assert hit and target*a*b*c == hit
            total += 1
    return total


if __name__ == "__main__":
    print("分层规模、删边与回补指数核算", recurrence(), "项。")
    print("小表重叠的清单数与达标表总数", support_check())
    print("同步修剪和逐项修剪的比较", dict(prune()))
    for radix, depth in ((3, 4), (4, 4), (5, 4), (6, 4), (7, 4), (3, 5), (4, 5), (5, 5)):
        n, nseed, record = real_tables(radix, depth)
        print(f"进位数 {radix}，位数 {depth}，{n} 个点，直接读取 {nseed} 个，核对", dict(record))
    print("条件抽样分组核验", windows(), "项。")
    print("这里的有限直线例只核对抽样和连线求交，未用于确定渐近指数。")
