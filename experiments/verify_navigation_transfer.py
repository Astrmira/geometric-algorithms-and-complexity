"""用整数距离重新求解覆盖，核对顶点覆盖到有向、无向导航预算的构造。"""

from functools import cache
from itertools import combinations
from math import isqrt


@cache
def sign_words(m):
    """用整数势函数逐位选择符号，等价于把长度为 k 的势乘以 20 的 k 次方。"""
    length = 32 * (2 * m - 1).bit_length()
    words = []
    for _ in range(m):
        weights = [1] * len(words)
        word = []
        for pos in range(length):
            s = 1 if sum(w * row[pos] for w, row in zip(weights, words)) <= 0 else -1
            word.append(s)
            weights = [w * (25 if s == row[pos] else 16)
                       for w, row in zip(weights, words)]
        words.append(tuple(word))
    assert all(4 * sum(x * y for x, y in zip(a, b)) < length
               for a, b in combinations(words, 2))
    return tuple(words)


def points(n, edges):
    """点序为原点、按 1 到 n 编号的顶点、按输入顺序编号的边。"""
    assert n >= 2 and edges and len(set(edges)) == len(edges)
    assert all(1 <= i < j <= n for i, j in edges)
    w = 256 * n**4
    c = 8 * w * n**4
    b = 2 * c
    digits = ((2 * c - 1).bit_length() + 1) // 2
    words = sign_words(len(edges))
    length = len(words[0])
    dim = 6 + 3 * digits + length
    pts = [(0,) * dim]
    for i in range(1, n + 1):
        powers = [w * i**a for a in range(1, 5)]
        r = c*c - sum(t*t for t in powers)
        h = isqrt(r)
        r -= h*h
        pad = []
        for j in range(digits):
            r, digit = divmod(r, 4)
            pad.extend([1 << j] * digit + [0] * (3 - digit))
        assert r == 0
        pts.append((b, *powers, h, *pad, *([0] * length)))
    cores = []
    for i, j in edges:
        q = b*b // w
        cores.append((b * (1 - 4 * i*i*j*j), q * 8 * i*j*(i+j),
                      -4*q*(i*i+4*i*j+j*j), 8*q*(i+j), -4*q))
    scale = 8 * (b + c + 1 + max(sum(map(abs, a)) for a in cores))
    for core, word in zip(cores, words):
        pts.append((*core, *([0] * (dim - 5 - length)), *(scale * s for s in word)))
    return pts


def distances(pts):
    """直接由坐标计算平方距离，不调用归约中的覆盖规则。"""
    d = [[0] * len(pts) for _ in pts]
    for i, j in combinations(range(len(pts)), 2):
        d[i][j] = d[j][i] = sum((x - y)**2 for x, y in zip(pts[i], pts[j], strict=True))
    return d


def remove_ties(pts):
    size = len(pts)

    def label(i):
        return (2 * size + 1) * i*i + i

    scale = label(size) + 1
    return [(*(scale*x for x in p), label(i)) for i, p in enumerate(pts)]


def local_minimum(d, source):
    """为每个目标列出所有严格改善者，再对未覆盖目标的位集做精确递推。"""
    choices = [tuple(i for i in range(len(d)) if d[i][t] < d[source][t])
               for t in range(len(d)) if t != source]
    choices.sort(key=len)
    masks = [0] * len(d)
    for j, options in enumerate(choices):
        for i in options:
            masks[i] |= 1 << j

    @cache
    def solve(left):
        if not left:
            return 0
        j = (left & -left).bit_length() - 1
        return 1 + min(solve(left & ~masks[i]) for i in choices[j])

    return solve((1 << len(choices)) - 1)


def undirected_minimum(d):
    """每个有序点对产生一个需求，两个方向共用同一无向边变量。"""
    size = len(d)
    edge_id = {e: k for k, e in enumerate(combinations(range(size), 2))}
    rows = set()
    for i in range(size):
        for j in range(size):
            if i != j:
                row = frozenset(edge_id[min(i, k), max(i, k)] for k in range(size)
                                if d[k][j] < d[i][j])
                rows.add(row)
    # 若某行包含另一行，刺中较小的行就会同时刺中较大的行。
    irredundant = []
    for row in sorted(rows, key=lambda a: (len(a), sorted(a))):
        if not any(r <= row for r in irredundant):
            irredundant.append(row)
    masks = [0] * len(edge_id)
    for j, options in enumerate(irredundant):
        for e in options:
            masks[e] |= 1 << j

    @cache
    def solve(left):
        if not left:
            return 0
        j = (left & -left).bit_length() - 1
        return 1 + min(solve(left & ~masks[e]) for e in irredundant[j])

    return solve((1 << len(irredundant)) - 1)


def vertex_cover(n, edges):
    """与导航求解器无关的顶点子集枚举。"""
    return min(mask.bit_count() for mask in range(1 << n)
               if all(mask & ((1 << (i - 1)) | (1 << (j - 1))) for i, j in edges))


def cubic_lp_certificates(d, s, shifted, directed):
    """三正则例子的原始与对偶证书。所有权重乘以六，检查全部变量与全部有序点对。"""
    def edge(i, j):
        return (i, j) if directed or i < j else (j, i)

    primal = {edge(0, i): 3 for i in range(2, s+1)}
    dual = {}

    def unit(i, j):
        primal[edge(i, j)] = 6
        dual[i, j] = 6

    unit(1, 0)
    for i in range(1, s):
        unit(i, i+1)
        if directed:
            unit(i+1, i)
    for t, (i, j) in enumerate(shifted, s+1):
        dual[0, t] = 2
        unit(j, t)
        if j > i + 1:
            unit(i, t)
        if directed:
            unit(t, 0)
    load = {}
    for i in range(len(d)):
        for t in range(len(d)):
            if i == t:
                continue
            options = [edge(i, j) for j in range(len(d)) if d[j][t] < d[i][t]]
            assert sum(primal.get(e, 0) for e in options) >= 6
            for e in options:
                load[e] = load.get(e, 0) + dual.get((i, t), 0)
    assert max(load.values()) <= 6
    assert sum(primal.values()) == sum(dual.values()) and sum(dual.values()) % 6 == 0
    return sum(primal.values()) // 6


def check(n, edges):
    pts = points(n, edges)
    size = len(pts)
    tau = vertex_cover(n, edges)
    degrees = [sum(i in e for e in edges) for i in range(1, n+1)]
    expected = [tau] + [1 + degree + (i > 1) + (i < n)
                        for i, degree in enumerate(degrees, 1)] + [1] * len(edges)
    for distinct in (False, True):
        d = distances(remove_ties(pts) if distinct else pts)
        if distinct:
            assert len({d[i][j] for i, j in combinations(range(size), 2)}) == size*(size-1)//2
        for t in range(1, size):
            cover = {i for i in range(1, size) if d[i][t] < d[0][t]}
            target = set(range(1, n + 1)) if t <= n else {t, *edges[t - n - 1]}
            assert cover == target
        actual = [local_minimum(d, i) for i in range(size)]
        if distinct:
            assert actual[0] == tau
            assert all(a <= b for a, b in zip(actual, expected))
            assert all(a == 1 for a in actual[n+1:])
        else:
            assert actual == expected, (edges, actual, expected)
            assert sum(actual) == 3*size - 5 + tau
            total = sum(actual)
    # 加入编号为 1 的孤立点，原顶点编号统一加一。所有距离互异。
    s = n + 1
    shifted = [(i + 1, j + 1) for i, j in edges]
    d = distances(remove_ties(points(s, shifted)))
    assert len({d[i][j] for i, j in combinations(range(size+1), 2)}) == size*(size+1)//2
    c = sum(j == i + 1 for i, j in edges)
    exact = [local_minimum(d, i) for i in range(size + 1)]
    for i in range(1, s+1):
        expected_i = 1 + (i < s) + sum(i in e for e in shifted) - int((i, i + 1) in shifted)
        assert exact[i] == expected_i, (edges, i, exact, expected_i)
    assert exact[0] == tau and all(value == 1 for value in exact[s+1:])
    directed = sum(exact)
    undirected = undirected_minimum(d)
    assert directed == 2*s - 1 + 3*len(edges) - c + tau, (edges, directed)
    assert undirected == s + 2*len(edges) - c + tau, (edges, undirected)
    if all(k == 3 for k in degrees):
        assert cubic_lp_certificates(d, s, shifted, True) == directed - tau + n//2
        assert cubic_lp_certificates(d, s, shifted, False) == undirected - tau + n//2
    return tau, total, directed, undirected


if __name__ == "__main__":
    assert 2 * 41**32 * 4**8 < 40**32 * 5**8
    count = 0
    for n in range(2, 6):
        all_edges = list(combinations(range(1, n+1), 2))
        for m in range(1, len(all_edges)+1):
            for edges in combinations(all_edges, m):
                check(n, edges)
                count += 1
    print(f"已逐源核对 {count} 张二至五顶点、至少有一条边的标号简单图。")
    bipartite = [(i, j) for i, j in combinations(range(1, 7), 2) if (j-i) % 2]
    prism = [(1, 2), (1, 3), (2, 3), (4, 5), (4, 6), (5, 6), (1, 6), (2, 5), (3, 4)]
    for name, edges, expected in [("完全二部图", bipartite, (3, 46, 38, 23)),
                                  ("三棱柱图", prism, (4, 47, 39, 24))]:
        result = check(6, edges)
        assert result == expected
        print(f"{name}的最小顶点覆盖数为 {result[0]}，等模版有向值为 {result[1]}，"
              f"加孤立点并去平局后的有向值为 {result[2]}，无向值为 {result[3]}。")
    print("等模版与去平局版的逐源费用、原点覆盖表、无向联合最优值及三正则例子的线性规划证书均通过核对。")
