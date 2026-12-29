"""手册第二问 1916 至 1920。复算细长点格、局部分类、联合猜测及信息量。"""
from collections import defaultdict
from fractions import Fraction
from itertools import product
from math import floor, log, sqrt
import numpy as np


def cells(v, side, e):
    return tuple(floor(t/side) for t in (v.real, v.imag)[:e])


def thin_cells(e):
    """斜率取实数和复数两种。纵坐标加入小的非零误差。"""
    n = 16
    m = n**e
    grid = [complex(*v)/n for v in product(range(-4, 5), repeat=e)]
    slopes = [complex(*v)/n for v in product(range(-7, 8, 2), repeat=e)]
    tested, overlaps = 0, 0
    for level in (1, 2, 3, 4):
        delta = 2**(-level)
        theta = delta**e
        for a in (1/n, 0.5, 1.0):
            if a < 1/m:
                continue
            mu = min(a, theta)
            lam = min(a, theta, 4/m)
            lt = lam * sqrt(mu/a)/(1+log(1/a))
            assert mu/m-1e-15 <= lt <= mu+1e-15
            weight = mu/(m*lt)
            r = weight**(1/e)
            assert 1/n-1e-14 <= r <= 1+1e-14
            assert delta*r >= 1/n**2-1e-15
            assert abs(weight**2/(m**3*weight)-mu/(m**4*lt)) < 1e-14
            for u, s in enumerate(slopes):
                for t in slopes[u+1:]:
                    if not delta <= abs(s-t) <= 5*delta:
                        continue
                    if e == 2 and (u*7+slopes.index(t)) % 13 != 0:
                        continue
                    center, x0 = (t+s)/2, (1+1j*(e-1))/n
                    def copies(slope):
                        hits = defaultdict(list)
                        for j, x in enumerate(grid):
                            y = slope*(x-x0)+(-1)**j/(2*n**2)
                            box = cells(x, r, e)+cells(y-center*x, delta*r, e)
                            hits[box].append(x)
                        return hits
                    left, right = copies(s), copies(t)
                    common = left.keys() & right.keys()
                    for box in common:
                        for x in left[box]+right[box]:
                            assert abs(x-x0) <= 10*r
                    overlaps = max(overlaps, len(common))
                    tested += 1
    assert overlaps > 0 and tested > 20
    return tested


def table(n):
    """精确整数点线图，每点独立分配不相邻的颜色。"""
    labels = list(product(range(-n, n+1), range(-n*n, n*n+1)))
    count = len(labels)
    edge = np.zeros((count, count), dtype=np.int64)
    colors = np.zeros((count, count), dtype=np.int64)
    for p, (x, y) in enumerate(labels):
        for i, (s, b) in enumerate(labels):
            if y == s*x+b:
                edge[i, p] = 1
                colors[i, p] = (s*(1-2*(p % 2))+p**2+i) % 3
    copies = np.zeros((count, 3*count), dtype=np.int64)
    for i, p in zip(*np.nonzero(edge)):
        copies[i, 3*p+colors[i, p]] = 1
    for a in (edge, copies):
        gram = a.T @ a
        np.fill_diagonal(gram, 0)
        assert gram.max() <= 1
    assert np.array_equal(copies.reshape(count, count, 3).sum(-1), edge)
    path = copies.T @ edge @ edge.T
    direct = np.zeros_like(path)
    for i, q in zip(*np.nonzero(edge)):
        for p in np.flatnonzero(edge[i]):
            for j in np.flatnonzero(edge[:, q]):
                direct[p*3+colors[i, p], j] += 1
    assert np.array_equal(direct, path)
    full = path.reshape(count, 3, count).sum(axis=1)
    assert np.array_equal(full, edge.T @ edge @ edge.T)
    assert int(np.sum(full*full)) == int(np.trace(np.linalg.matrix_power(edge.T @ edge, 3)))
    return labels, edge, copies, path


def projections(n):
    labels, edge, copies, path = table(n)
    size = len(labels)
    m = 2*n+1
    b, c = copies @ copies.T/m**2, edge @ edge.T/m**2
    s = path/m**3
    beta = np.linalg.eigvalsh(b)[::-1]
    gamma = np.linalg.eigvalsh(c)[::-1]
    _, sv, vh = np.linalg.svd(s, full_matrices=False)
    for d in (1, 2, 4, size//2, size):
        bins = np.eye(d)[np.arange(size) % d]
        basis = bins / np.sqrt(bins.sum(axis=0))
        for q in (basis @ basis.T, vh[:d].T @ vh[:d]):
            assert np.allclose(q @ q, q)
            mass = np.sum((s @ q)**2)
            assert abs(mass-np.trace(b @ c @ q @ c)) < 1e-10
            assert mass <= np.sum(beta[:d] * gamma[:d]**2)+1e-10
            assert mass <= np.sum(sv[:d]**2)+1e-10
    return int(path.sum())


def deletion():
    """在两个方向最小度都超过二的图上核验删边后的变量归属。"""
    for a, b in ((3, 3), (4, 5)):
        edges = list(product(range(a), range(b)))
        for p, j in edges:
            sides = []
            for x, y in edges:
                if (p, j) != (x, y):
                    sides.append((int(x == p), int(y == j)))
            assert (1, 1) not in sides
            assert sides.count((1, 0)) == b-1 and sides.count((0, 1)) == a-1
            assert sides.count((0, 0)) == (a-1)*(b-1)
    # 用有理算术复核单点预测可触及的斜率格个数。
    for j in range(-40, 41):
        u = Fraction(j, 37)
        hits = [r for r in range(-100, 100)
                if Fraction(r, 16)-Fraction(1, 256) <= u
                <= Fraction(r+1, 16)+Fraction(1, 256)]
        assert 1 <= len(hits) <= 3


def joint_channel():
    """两条路径共同发送一个随机消息。计算截断核和每一类命中概率。"""
    labels, _, _, path = table(1)
    n = len(labels)
    single = path/float(path.sum())
    both = np.kron(single, single)
    x_index = [p//3*n+q//3 for p, q in product(range(n*3), repeat=2)]
    y_marginal = both.sum(axis=0)
    w = np.array([[1+((y+3*z+z*y) % 5) for z in range(6)] for y in range(n*n)], dtype=float)
    w /= w.sum(axis=1, keepdims=True)
    pr = y_marginal @ w
    ratio = w/pr
    assert abs(np.sum(y_marginal[:, None]*w/ratio)-1) < 1e-12
    xy = np.zeros((n*n, n*n))
    for r, x in enumerate(x_index):
        xy[x] += both[r]
    def mutual(a):
        b = a.sum(axis=0)[None, :]*a.sum(axis=1)[:, None]
        nz = a > 0
        return np.sum(a[nz]*np.log(a[nz]/b[nz]))
    yz = y_marginal[:, None]*w
    xz = xy @ w
    cond = sum(row.sum()*mutual(row[:, None]*w/row.sum()) for row in xy if row.sum())
    assert abs(mutual(yz)-mutual(xz)-cond) < 1e-11
    assert mutual(xz) <= mutual(xy)+1e-12
    one_sv = np.linalg.svd(single, compute_uv=False)
    omega = 1/12
    joint = np.linalg.svd(both, compute_uv=False)
    assert np.allclose(joint, np.sort(np.outer(one_sv, one_sv).ravel())[::-1])
    for bound in (0.5, 1.0, 1.5, 4.0):
        truncated = np.where(ratio <= bound, w, 0)
        cost = truncated.max(axis=0).sum()
        assert cost <= bound+1e-12
        mass = truncated.sum(axis=0)
        root = np.sqrt(mass[mass > 0])
        z = truncated[:, mass > 0]/root
        assert np.max(np.linalg.svd(z, compute_uv=False)) <= 1+1e-10
        assert np.sum(z*z) <= cost+1e-12
        limit = (np.sum(one_sv**(2+2*omega))**2*cost**omega)**(1/(1+omega))
        assert np.sum((both @ z)**2) <= limit+1e-12
        score = both @ truncated[:, mass > 0]
        hits = np.zeros_like(score, dtype=bool)
        for x in range(n*n):
            rows = np.flatnonzero(np.array(x_index) == x)
            hits[rows[score[rows].argmax(axis=0)], np.arange(len(root))] = True
        answer = np.sum(score * hits)
        assert abs(np.sum((both @ z)*(hits*root))-answer) < 1e-11
        assert answer**2 <= limit*n*n*mass.sum()+1e-10
    return n*n


def main():
    checks = [thin_cells(e) for e in (1, 2)]
    walks = [projections(n) for n in (1, 2, 3)]
    deletion()
    messages = joint_channel()
    print("实数和复数的细长格对数", *checks)
    print("三组点线表的三步路径数", *walks)
    print("删边后的变量归属、斜率格候选、谱投影及联合编码核验通过，末端串数", messages)


if __name__ == "__main__":
    main()
