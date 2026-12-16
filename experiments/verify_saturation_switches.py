"""复核附录 A 的改接法、指定缺陷码字和奇路径饱和区间。"""
from collections import Counter, deque
from itertools import combinations, product
from random import Random


def ball(graph, roots, radius):
    seen = set(roots)
    front = seen
    for _ in range(radius):
        front = {v for u in front for v in graph[u] if v not in seen}
        seen.update(front)
    return seen


def on_cycle(graph, start, length):
    # 删除首条边后查找相应长度的替代路径，二部图中从变量出发。
    mark = {start: -1}
    queue = deque([(start, 0)])
    while queue:
        u, depth = queue.popleft()
        if depth * 2 + 2 > length:
            continue
        for v in graph[u]:
            if v == mark[u]:
                continue
            if v not in mark:
                queue.append((v, depth + 1))
                mark[v] = u
            else:
                if depth * 2 + 2 < length:
                    raise AssertionError("上一层存在更短的圈")
                x = u
                while mark[x] != start:
                    x = mark[x]
                return x
    return None


def build_base(g, t):
    random = Random(368861 + g)
    s = 3 * t + 1
    n = 3 * s
    graph = [set() for _ in range(2 * n)]
    groups = {}
    marked = {x for x in range(n) if x % s > t}
    for c in range(3):
        for val in range(2):
            groups[c, val] = [i for i in range(c * s, (c + 1) * s) if int(i in marked) == val]
    for part in range(3):
        values = {k: v.copy() for k, v in groups.items()}
        for v in values.values():
            random.shuffle(v)
        for j in range(s):
            e = n + part * s + j
            for color in range(3):
                bit = int(j > 0 and (j - 1) // t != color)
                x = values[color, bit].pop()
                graph[x].add(e)
                graph[e].add(x)
    counts = {}
    for length in range(4, 2 * g, 2):
        count = 0
        for x in range(n):
            # 本长度内不会新增圈，对每个变量只需消去经过它的现有圈。
            while (e := on_cycle(graph, x, length)) is not None:
                far = ball(graph, (x, e), 2 * g)
                part = (e - n) // s
                other = next((y, f) for y in groups[x // s, int(x in marked)] if y not in far
                             for f in graph[y] if f not in far and (f - n) // s == part)
                y, f = other
                for a, b in ((x, e), (y, f)):
                    graph[a].remove(b)
                    graph[b].remove(a)
                for a, b in ((x, f), (y, e)):
                    graph[a].add(b)
                    graph[b].add(a)
                count += 1
        counts[length] = count
    assert all(len(a) == 3 for a in graph)
    assert all({(v - n) // s for v in graph[x]} == {0, 1, 2} for x in range(n))
    rows = [tuple(sorted(e)) for e in graph[n:]]
    assert len(set(rows)) == n and all({x // s for x in e} == {0, 1, 2} for e in rows)
    assert Counter(len(marked.intersection(e)) for e in rows) == {2: n - 3, 0: 3}
    assert len(marked) == 2 * s - 2 and not marked.intersection(rows[0])
    # 独立检查所有起点的短偶圈。
    for x in range(n):
        seen = {x}
        front = {x}
        for depth in range(1, g):
            next_front = [v for u in front for v in graph[u] if v not in seen]
            assert len(set(next_front)) == len(next_front)
            front = set(next_front)
            seen.update(front)
    return s, rows, marked, counts


def device(s, rows, marked):
    n = 3 * s
    first = rows[0]
    site = first[0]
    tails = list(rows[1:])
    ports = []
    for i, w in enumerate(first):
        offset = n + i * (n + 1)
        p = offset + n
        ports.append(p)
        for j, edge in enumerate(rows):
            tails.append(tuple(p if j == 0 and x == site else x + offset for x in edge))
        tails.append((p, offset + site, w))
    assert len(tails) == 12 * s + 2
    degrees = Counter(i for e in tails for i in e)
    assert len(degrees) == 12 * s + 3
    assert all(degrees[i] == 3 - int(i in ports) for i in degrees)
    for bits, more in product(product(range(2), repeat=3), range(2)):
        chosen = set(marked) if not more else set(range(2 * s))
        for i, p in enumerate(ports):
            exclude = int(bits[i])
            chosen.update(p - n + x for x in range(n) if x // s != exclude)
            if bits[i]:
                chosen.add(p)
        residual = sum(sum(v in chosen for v in e) % 2 for e in tails)
        assert residual == 2 * more
        assert len(chosen) - residual == 8 * s - 2 + sum(bits)


def exact_paths():
    # 从三元行的真值表计算最优路径的外部残差，以及零端口的潜在附加量。
    types = {}
    for internal, inputs in ((False, product(range(2), repeat=2)), (True, [(0,), (1,)])):
        for xs in inputs:
            states = []
            for ps in product(range(2), repeat=3 - len(xs)):
                err = (sum(xs) + sum(ps)) % 2
                score = sum(ps) + int(internal) * sum(xs) - err
                states.append((score, err, err + ps.count(0)))
            best = max(x[0] for x in states)
            types[xs] = (best, {x[1] for x in states if x[0] == best},
                         max(x[2] for x in states if x[0] == best))
    def path(a, b, u):
        options = []
        for body in product(range(2), repeat=2 * u):
            line = (a, *body, b)
            factors = [types[i, j] for i, j in zip(line, line[1:])] + [types[i,] for i in body]
            score = sum(x[0] for x in factors)
            inc = {0}
            for x in factors:
                inc = {i + j for i in inc for j in x[1]}
            options.append((score, inc, sum(x[2] for x in factors)))
        p = max(x[0] for x in options)
        best = [x for x in options if x[0] == p]
        assert p == 6 * u + (a ^ b)
        assert set(range(u + int(a == b) + 1)) <= set.union(*(x[1] for x in best))
        return p, max(x[2] for x in best)
    sources = [(4, list(combinations(range(4), 2))),
               (6, list(product(range(3), range(3, 6)))),
               (8, [(i, (i + 1) % 8) for i in range(8)] + [(i, i + 4) for i in range(4)])]
    for u in range(6):
        table = {(a, b): path(a, b, u) for a, b in product(range(2), repeat=2)}
        for n, edges in sources:
            k = n // 2
            alpha = max(sum(bits) for bits in product(range(2), repeat=n)
                        if not any(bits[i] and bits[j] for i, j in edges))
            states = []
            for x in product(range(2), repeat=n):
                local = [table[x[i], x[j]] for i, j in edges]
                states.append((sum(x) + sum(v[0] for v in local), sum(v[1] for v in local)))
            score = 18 * u * k + 2 * k + 2 * alpha
            assert max(states)[0] == score
            assert max(states)[1] == 3 * u * k + 3 * k - 3 * alpha
    print("三种源图、六档路径长度的端点、净重与饱和区间通过。")


if __name__ == "__main__":
    exact_paths()
    for g, size in ((4, 10 * 4 ** 4), (5, 768)):
        s, rows, marked, counts = build_base(g, size)
        device(s, rows, marked)
        print(f"围长至少 {g}，基底 {3 * s} 点，分长度交换次数 {counts}，十六种端口见证已逐行比对。")
