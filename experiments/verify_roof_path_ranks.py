"""笔记 332–333。用短路径的模二仿射包独立核验逐层剩余回路数。"""

from collections import Counter, defaultdict
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check
from verify_topological_roofs import ears, edge, groups, planar_map


def insert(basis, vector):
    while vector:
        j = vector.bit_length()-1
        if j not in basis:
            basis[j] = vector
            return
        vector ^= basis[j]


def image(basis, vector):
    # 对所有主元约化，保留的坐标给出线性商映射。
    for j in sorted(basis, reverse=True):
        if (vector >> j) & 1:
            vector ^= basis[j]
    return vector


def field(faces):
    """不使用剥离距离。直接把同面跳步编码为沿周界行走的模二链。"""
    boundary = Counter(edge(a, b) for f in faces for a, b in zip(f, f[1:]+f[:1]))
    check(set(boundary.values()) <= {1, 2}, "同一条边粘合超过两次")
    code = {e: 1 << j for j, e in enumerate(sorted(boundary))}
    outside = {a for e in boundary if boundary[e] == 1 for a in e}
    mat = {}
    for e, v in code.items():
        if boundary[e] == 1:
            insert(mat, v)
    jumps = defaultdict(set)
    for f in faces:
        prefix = [0]
        for a, b in zip(f, f[1:]+f[:1]):
            prefix.append(prefix[-1] ^ code[edge(a, b)])
        insert(mat, prefix[-1])
        for a, b in combinations(range(len(f)), 2):
            key = prefix[a] ^ prefix[b]
            jumps[f[a]].add((f[b], key))
            jumps[f[b]].add((f[a], key))
    result = {a: {(b, image(mat, z)) for b, z in entries} for a, entries in jumps.items()}
    return code, outside, result, len(mat)


def walk(jumps, front):
    """每个终点单独维护从任一原标记出发的路径之仿射包。"""
    side = {v: (z, basis.copy()) for v, (z, basis) in front.items()}
    for v, (z, basis) in front.items():
        for w, step in jumps[v]:
            y = z ^ step
            if w not in side:
                side[w] = y, basis.copy()
            else:
                root, span = side[w]
                insert(span, root ^ y)
                for q in basis.values():
                    insert(span, q)
    return side


def compare(faces, data, marks, counts):
    code, outside, jumps, trivial = data
    check(outside <= marks and outside, "边界没有全标记")
    # 普通点上的链端点约束相互独立，因为每个分支都碰边界。
    w = len(code)-trivial-(len(jumps)-len(marks))
    vertices = set(jumps)-marks
    active = [f for f in faces if set(f) <= vertices]
    front = {v: (0, {}) for v in marks}
    previous = w
    rounds = 0
    while True:
        # 三角形和方格都允许同面任意跳步。两端必为原标记。
        front = walk(jumps, front)
        span = {}
        for v in marks:
            z, basis = front[v]
            insert(span, z)
            for q in basis.values():
                insert(span, q)
        rest = w-len(span)
        adj = {a: set() for a in vertices}
        for a, b in code:
            if a in vertices and b in vertices:
                adj[a].add(b)
                adj[b].add(a)
        c = sum(1 for _ in groups(vertices, adj.__getitem__))
        expected = c-len(vertices)+sum(map(len, adj.values()))//2-len(active)
        check(0 <= rest == expected <= previous, "短路径剩余秩与剥离回路数不符")
        counts["偶数长度等式"] += 1
        counts["正剩余秩"] += rest > 0
        counts["非初层下降"] += int(rounds > 0 and rest < previous)
        previous = rest
        if not vertices:
            break
        front = walk(jumps, front)
        # 直接对原面集合求差，独立确定下一批删除的点。
        exposed = {v for f in faces if any(a not in vertices for a in f) for v in f}
        check(exposed & vertices, "非空复形的外层为空")
        vertices -= exposed
        active = [f for f in active if set(f) <= vertices]
        rounds += 1
    counts["最大剥离轮数"] = max(counts["最大剥离轮数"], rounds)
    counts["标记实例"] += 1


def periodic(n, cylinder):
    """有边界的柱面或去掉一面的环面，只用于检验拓扑等式。"""
    def vertex(x, y):
        return (x % n)*n+(y % n)
    return [(vertex(i, j), vertex(i+1, j), vertex(i+1, j+1), vertex(i, j+1))
            for i, j in product(range(n), range(n-int(cylinder)))
            if cylinder or (i, j) != (0, 0)]


def main():
    rng = Random(332)
    counts = Counter()
    for n in range(4, 13):
        for faces, kind in [(periodic(n, True), "柱面"), (periodic(n, False), "穿孔环面"),
                            (planar_map(n+6, ears(range(n+6), rng), ears(range(n+6), rng))[2],
                             "平面剖分")]:
            data = field(faces)
            candidates = sorted(set(data[2])-data[1])
            for r in range(10):
                add = min(len(candidates), r)
                compare(faces, data, data[1] | set(rng.sample(candidates, add)), counts)
                counts[kind] += 1
    print("模二路径与逐层回路数核验通过")
    for k, v in counts.items():
        print(k, v)


if __name__ == "__main__":
    main()
