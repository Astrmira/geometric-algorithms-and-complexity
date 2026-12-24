"""复算正侧模型、截面权重的次数，以及矩曲线法向量簇中的顶点。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import comb
from random import Random

from inner_peeling import all_vertices, dot, inverse


def positive_models(rng):
    cases = duplicate = recovered = 0
    for d in range(4, 8):
        size = 100003**4
        cuts = [(tuple(rng.randrange(-6, 7)*size for _ in range(d)),
                 size*rng.randrange(1, 7)+100003**i) for i in range(4)]
        table = all_vertices(d, cuts)
        base = [p for p, (_, t, _) in table.items() if not t]
        for depth in range(1, 5):
            for selected in combinations(range(4), depth):
                mask = sum(1 << i for i in selected)
                for last in selected:
                    flag = 1 << last
                    prev = mask ^ flag
                    before = [x for x, (p, t, _) in table.items()
                              if not (t & ~prev) and (p | t) & prev == prev]
                    model = [x for x, (p, t, _) in table.items()
                             if not (t & ~mask) and (p | t) & mask == mask]
                    cap = [x for x in before if table[x][0] & flag]
                    assert len(model) <= (d+1)*len(cap)
                    assert set(cap) <= set(model)
                    cases += 1
        # 同一原顶点可进入若干模型，但按实际先后次序只出现一次。
        for x in base:
            p, _, _ = table[x]
            choices = [i for i in range(4) if p >> i & 1]
            unique = [i for i in choices if not p & ((1 << i)-1)]
            assert len(unique) == int(bool(choices))
            duplicate += len(choices) > 1
            recovered += bool(choices)
    assert duplicate and recovered
    print("逐道正侧裁剪、重复进入模型的原顶点、恢复真实归属的原顶点", cases, duplicate, recovered)


def inequalities():
    tests = graph = 0
    for a in range(3, 17):
        for i in range(1, 40):
            lam = Q(i, 40*(a-1))
            slack = 1-(a-1)*lam
            zeta = slack/(20*a)
            eta = zeta/4
            assert eta*(lam+zeta) < zeta/2
            assert 1+lam+(a-2+eta)*(lam+zeta) < 2
            for j in range(41):
                w = Q(1, 2)+(Q(1, 2)+lam)*j/40
                x = max(0, w-1)+zeta
                assert x < w
                assert w-(1-eta)*x < 1
                assert w+(a-1+eta)*x < 2*w
                tests += 1
            u = (1+lam)*a/(a-1)
            for k in range(60):
                q = Q(k, 40)
                assert min(u-q, (a-1)*q+1+lam) <= (1-Q(1, a))*u+(1+lam)/a
                if a == 3:
                    assert ((1-Q(1, a))*u+(1+lam)/a+(a-2)*lam < 2) == (lam < Q(2, 7))
                    graph += 1
    print("严格次数余量、六七维相邻面条件", tests, graph)


def polynomial(roots):
    coeff = [1]
    for r in roots:
        tmp = [0]*(len(coeff)+1)
        for j, x in enumerate(coeff):
            tmp[j] -= r*x
            tmp[j+1] += x
        coeff = tmp
    return coeff


def cyclic_clusters():
    facets = exposed = trials = 0
    for d in range(4, 9):
        a = d//2
        m = d+4
        values = list(range(1, m+1))
        points = [tuple(i**k for k in range(1, d+1)) for i in values]
        center = tuple(Q(sum(u), m) for u in zip(*points))
        faces = []
        for indices in combinations(range(m), d):
            c = polynomial([values[i] for i in indices])
            signs = [dot(p, c[1:])+c[0] for p in points]
            assert sum(x == 0 for x in signs) == d
            if min(signs) < 0 < max(signs):
                continue
            out = tuple((-x if min(signs) == 0 else x) for x in c[1:])
            faces.append((indices, out))
        assert len(faces) >= comb(m//2, a)
        facets += len(faces)
        centered = [tuple(x-y for x, y in zip(p, center)) for p in points]
        for k in (1, m//2, m):
            u = (2*k, -1)+(0,)*(d-2)
            sign = 1 if 2*sum(dot(u, w) >= 0 for _, w in faces) >= len(faces) else -1
            delta = Q(1, 10*d*m**(2*d))
            normals = [tuple(x+delta*sign*y for x, y in zip(u, z)) for z in centered]
            for n in normals:
                assert [i for i in range(m) if dot(n, points[i]) == max(dot(n, p) for p in points)] == [k-1]
            seen = set()
            for indices, w in faces:
                vec = tuple(sign*x for x in w)
                h = dot(vec, normals[indices[0]])
                if h <= 0:
                    continue
                y = tuple(b/h for b in vec)
                assert all(dot(n, y) <= 1 for n in normals)
                assert tuple(i for i, n in enumerate(normals) if dot(n, y) == 1) == indices
                # 独立求解紧约束交点，检查支撑值给出的显式顶点。
                inv = inverse([normals[i] for i in indices])
                assert tuple(map(sum, inv)) == y
                seen.add(y)
            assert 2*len(seen) >= len(faces)
            exposed += len(seen)
            trials += 1
    print("矩曲线支撑面、法向量簇、局部不等式组的不同顶点累计", facets, trials, exposed)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    positive_models(Random(11901197))
    inequalities()
    cyclic_clusters()
    print("通过。有限核对不替代一般证明。")
