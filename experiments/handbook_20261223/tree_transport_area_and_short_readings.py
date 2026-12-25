"""按有理数复算射影直线、倒数迭代和树路面积。"""

from fractions import Fraction as F
from itertools import product
from random import Random


def binary_cubics():
    """以互素性与行列式互相检查两个二次式的四个三次倍数。"""
    count = 0
    forms = [q for q in product(range(-2, 3), repeat=3) if any(q)]
    for (a, b, c), (u, v, w) in product(forms, repeat=2):
        x, y, z = b*w-c*v, c*u-a*w, a*v-b*u
        common = x*z == y*y
        mat = [[a, b, c, 0], [0, a, b, c], [u, v, w, 0], [0, u, v, w]]
        for k in range(4):
            for i in range(k, 4):
                if mat[i][k]:
                    mat[k], mat[i] = mat[i], mat[k]
                    break
            else:
                assert common
                break
            for i in range(k+1, 4):
                mat[i] = [mat[k][k]*t-mat[i][k]*s for s, t in zip(mat[k], mat[i])]
        else:
            assert not common
        count += 1
    return count


def shear(x, k, l, c):
    out = list(x)
    out[k] += c*x[l]
    return out


def reciprocal():
    """用初等变换产生非对角矩阵，核对每个坐标的倒数余项。"""
    rng = Random(1554)
    count = 0
    for q in range(2, 9):
        for z in range(24):
            y = [F(rng.randint(-6, 6), 2**(z+2)) for _ in range(q)]
            ops = [(*rng.sample(range(q), 2), F(rng.randint(-4, 4), 3)) for _ in range(4)]
            for h in range(q):
                v = list(y)
                v[h] = F(1)
                f, g = list(v), list(v)
                for i, j, c in ops:
                    f = shear(f, i, j, c)
                for i, j, c in reversed(ops):
                    g = shear(g, i, j, -c)
                lam, b = f[h], g[h]
                if not lam:
                    continue
                p = 2*b-lam*b*b
                for a in f:
                    assert a/lam-p*a == (a/lam)*(1-lam*b)**2
                count += 1
    return count


def minimum_tree(n, edges):
    roots = list(range(n))

    def root(i):
        while roots[i] != i:
            i = roots[i]
        return i

    tree = [[] for _ in roots]
    for cost, i, j in sorted(edges):
        u, v = root(i), root(j)
        if u == v:
            continue
        roots[v] = u
        tree[i].append((j, cost))
        tree[j].append((i, cost))
    return tree


def wedge(x, y, a, b):
    return x[a]*y[b]-x[b]*y[a]


def area():
    """边长包括并列值及零，在树路上逐边核对闭合面积恒等式。"""
    count = 0
    rng = Random(1555)
    for m in range(2, 12):
        n = m*3
        for _ in range(3):
            edges = [(rng.randrange(8), i, j) for i in range(m) for j in range(m, n)]
            tree = minimum_tree(n, edges)
            pts = [[rng.randint(-11, 11) for _ in range(3)] for _ in tree]
            pts = [p+[p[0]*p[1], p[1]**3] for p in pts]
            pairs = [(a, b) for a in range(5) for b in range(a, 5)]
            pot = {0: [0]*len(pairs)}
            stack = [0]
            while stack:
                i = stack.pop()
                for j, _ in tree[i]:
                    if j not in pot:
                        pot[j] = [p+wedge(pts[i], pts[j], a, b)
                                  for p, (a, b) in zip(pot[i], pairs)]
                        stack.append(j)
            assert len(pot) == n
            for cost, i, j in edges:
                paths = {i: [i]}
                stack = [i]
                while j not in paths:
                    u = stack.pop()
                    for v, w in tree[u]:
                        if v not in paths and w <= cost:
                            paths[v] = paths[u]+[v]
                            stack.append(v)
                assert len(paths[j]) <= 2*m+1
                x, y = pts[i], pts[j]
                dif = [[s-t for s, t in zip(pts[k], x)] for k in paths[j]]
                for h, (a, b) in enumerate(pairs):
                    err = sum(wedge(u, v, a, b) for u, v in zip(dif, dif[1:]))
                    change = pot[j][h]-pot[i][h]
                    assert change-wedge(x, y, a, b) == err
                    estimate = x[a]*x[b]+y[a]*y[b]+change
                    assert estimate-2*x[a]*y[b] == err+(x[a]-y[a])*(x[b]-y[b])
                    count += 1
    return count


if __name__ == "__main__":
    print("二次式对、倒数迭代、树路与混合项", binary_cubics(), reciprocal(), area())
