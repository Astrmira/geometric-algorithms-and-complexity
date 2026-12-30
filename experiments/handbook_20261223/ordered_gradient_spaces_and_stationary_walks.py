"""用整数行消元复算三个副本的横截、二维紧例与平稳抽样。"""
from fractions import Fraction
from itertools import combinations, permutations, product
from math import gcd, comb


def rank(rows):
    basis = {}
    for row in rows:
        x = list(row)
        for j in range(len(x)):
            if not x[j]:
                continue
            if j not in basis:
                g = gcd(*x)
                basis[j] = [u//g for u in x]
                break
            y = basis[j]
            x = [y[j]*u-x[j]*v for u, v in zip(x, y)]
    return len(basis)


def independent(a, b):
    return rank(a+b) == rank(a)+rank(b)


def block(length, k, z, side):
    if not k:
        return []
    if side == 0:
        rows = [[1, 0, z, 0], [0, 1, 0, z]]
    else:
        rows = [[1, z, 0, 0], [0, 0, 1, z]]
    return [[0]*(4*(k-1))+r+[0]*(4*(length-k)) for r in rows]


def tight(t):
    # 出发空间取尚未到达的全部块。到达空间只取本块。
    scalars = (-2, 0, 3)
    row = {(h, a): [r for k in range(h+1, t)
                   for r in block(t-1, k, scalars[a], 0)]
           for h, a in product(range(t), range(3))}
    col = {(h, a): block(t-1, h, scalars[a], 1)
           for h, a in product(range(t), range(3))}
    count = 0
    for h in range(t):
        for a, b in combinations(range(3), 2):
            assert independent(row[h, a]+col[h, a], row[h, b]+col[h, b])
        for k in range(h+1, t):
            for a, b in product(range(3), repeat=2):
                x, y = row[h, a], col[k, b]
                assert rank(x+y) == len(x)+len(y)-1
                count += 1
    for h in range(1, t):
        xs = [sum((r[j:j+2] for j in range(0, len(r), 4)), [])
              for k in range(h, t) for a in range(3) for r in col[k, a][:1]]
        assert rank(xs) == 2*(t-h)
    return count


def set_pairs(r, s):
    # 将普通集合对的每一维换成一个四维块，复算两个方向的交。
    ground = set(range(1, r+s+1))
    labels = list(map(set, combinations(sorted(ground), r)))

    def side(mask, z, direction):
        return [x for h in sorted(mask) for x in block(r+s, h, z, direction)]

    for a, b in permutations((0, 1, 4), 2):
        for x, y in product(labels, repeat=2):
            u, v = side(x, a, 0), side(ground-y, b, 1)
            assert rank(u+v) == 2*(r+s)-len(x-y)
            if x == y:
                assert independent(u+side(ground-x, a, 1), side(x, b, 0)+v)
    assert len(labels) == comb(r+s, r)
    return len(labels)


def check_walk():
    edges = {(0, 0), (0, 1), (1, 2), (1, 1), (1, 0), (2, 1), (3, 2)}
    lines = {i: [p for p, h in edges if h == i] for i in range(3)}
    points = {p: [i for q, i in edges if q == p] for p in range(4)}
    total, count = 0, 0
    for p, i in edges:
        for q in lines[i]:
            for j in points[q]:
                forward = Fraction(1, len(edges)*len(lines[i])*len(points[q]))
                center = sum(Fraction(len(lines[i]), len(edges)) /
                             (len(lines[i])**2*len(points[p])*len(points[q]))
                             for _ in points[p])
                assert center == forward
                count += 1
                total += forward
    assert total == 1
    return count


def ordered():
    # 穷举四个标号的有向图。不存在递增三点组时，等权命中率不超过二分之一。
    arrows = list(permutations(range(4), 2))
    best = 0
    for mask in range(1 << len(arrows)):
        arc = {e for j, e in enumerate(arrows) if mask & (1 << j)}
        if any((a, b) in arc and (a, c) in arc and (b, c) in arc
               for a, b, c in permutations(range(4), 3)):
            continue
        best = max(best, len(arc))
    assert best == 8


if __name__ == "__main__":
    n = sum(tight(t) for t in range(2, 8))
    m = set_pairs(2, 2)
    k = check_walk()
    ordered()
    print(f"二维紧例的交 {n} 组，集合对 {m} 个位置，平稳路径 {k} 条，四点有向图 4096 份。")
