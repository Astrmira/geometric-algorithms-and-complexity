"""复算欧氏总长度上界、四五点线性实算术判据和六点分离例。依赖 z3-solver。"""
from fractions import Fraction as F
from itertools import combinations, permutations
from math import isqrt

import z3


def factor():
    # 用有理数给出整段积分的上和，所有中间量都不向下舍入。
    b = F(5, 3)
    assert 3 * (F(2887, 2500) / 2) ** 2 > 1
    assert (F(333, 106) / 2) ** 2 > 3 * (1 - F(233, 2500)) ** 2

    def q(x):
        return min(1, F(233, 2500) + F(2887, 2500) *
                   (x - x**3 / 6 - x**5 / 40 - x**7 / 112))

    assert q(b**-4) < F(1, 4)
    log_lb = 2 * sum(F(1, 4)**j / j for j in range(1, 12, 2))
    assert log_lb > F('0.5108')
    assert F('1.0041')**128 > b
    tail = (b - 1) * b**30 * F(1, 4)**27 / (1 - b / 4)
    mesh = (b - 1) / 512
    upper = 0
    for i in range(512):
        t = 1 + i * mesh
        value, weight = 1 + tail, b - 1
        for j in range(30):
            weight *= q(1 / (t * b**j))
            value += weight
            weight *= b
        upper += value
    integral = upper * mesh
    assert integral < F('1.922316')
    assert integral / F('0.5108') < F('3.764')
    assert (10 * F('1.0041') * F('3.764') + 4 + F(1, 10000)) * F('1.001') < 42
    print("尺度积分上界 1.922316，命中尺度期望倍率小于 3.764，确定性系数小于 42")


def cross(e, f):
    a, b = e
    c, d = f
    return a < c < b < d or c < a < d < b


def small(n):
    # 同一个源点在不同目标上可走不同的第一步，平局从不算严格下降。
    vertices = range(n)
    edges = list(combinations(vertices, 2))
    d = {e: z3.Real('d%d%d' % e) for e in edges}
    keep = {e: z3.Bool('x%d%d' % e) for e in edges}
    solver = z3.SolverFor('QF_LRA')
    for x in d.values():
        solver.add(x > 0)
    for a, b, c, t in combinations(vertices, 4):
        diagonals = d[a, c] + d[b, t]
        solver.add(diagonals > d[a, b] + d[c, t], diagonals > d[a, t] + d[b, c])
    solver.add(keep[0, 2], keep[1, 3])
    price = sum(z3.If(keep[e], d[e], 0) for e in edges)
    rows = []
    for s, t in permutations(vertices, 2):
        st = tuple(sorted([s, t]))
        row = {st: z3.BoolVal(True)}
        for u in set(vertices) - {s, t}:
            row[tuple(sorted([s, u]))] = d[tuple(sorted([u, t]))] < d[st]
        solver.add(z3.Or([z3.And(keep[e], better) for e, better in row.items()]))
        rows.append((st, row))
    tested = 0
    for mask in range(2**len(edges)):
        candidate = {e for i, e in enumerate(edges) if (mask >> i) & 1}
        if any(cross(e, f) for e, f in combinations(candidate, 2)):
            continue
        if any(not any(v in e for e in candidate) for v in vertices):
            continue
        bad = [z3.Not(z3.Or([row[e] for e in row if e in candidate]))
               for st, row in rows if st not in candidate]
        solver.add(z3.Or([sum(d[e] for e in sorted(candidate)) >= price] + bad))
        tested += 1
    answer = solver.check()
    assert answer == z3.unsat, answer
    print(f"{n} 点全部有边关联的平面候选 {tested} 个，反例约束不可满足")


def six():
    p = [(-1, 12), (-23, 0), (-20, -6), (8, -11), (23, -2), (23, 0)]
    for (a, b), (c, d), (e, f) in combinations(p, 3):
        assert (c - a) * (f - b) > (d - b) * (e - a)
    v = range(6)
    ds = [[(x - u)**2 + (y - w)**2 for x, y in p] for u, w in p]
    assert all(len(set(row)) == 6 for row in ds)
    edges = list(combinations(v, 2))
    masks = [sum(1 << edges.index(tuple(sorted([s, u]))) for u in v if ds[t][u] < ds[t][s])
             for s, t in permutations(v, 2)]
    count = [0, 0]
    best = [{(0, 3), (1, 2), (3, 4), (4, 5), (0, 1), (2, 5)},
            {(0, 3), (1, 2), (3, 4), (4, 5), (0, 1), (0, 2), (3, 5)}]
    scale = 10**12
    floor = {e: isqrt(ds[e[0]][e[1]] * scale**2) for e in edges}
    cost = lambda g: sum(floor[e] for e in g)
    assert cost(best[0]) + len(best[0]) < cost(best[1])
    found = [False, False]
    for mask in range(2**len(edges)):
        if not all(mask & allowed for allowed in masks):
            continue
        graph = {e for i, e in enumerate(edges) if (mask >> i) & 1}
        for i in range(2):
            if i and any(cross(e, f) for e, f in combinations(graph, 2)):
                continue
            count[i] += 1
            if graph == best[i]:
                found[i] = True
            else:
                assert cost(graph) > cost(best[i]) + len(best[i])
    assert count == [1144, 16] and all(found)
    print("六点可导航图 1144 张，其中平面图 16 张。两种最优解均唯一且总长度严格分离")


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError("请勿关闭断言")
    factor()
    small(4)
    small(5)
    six()
