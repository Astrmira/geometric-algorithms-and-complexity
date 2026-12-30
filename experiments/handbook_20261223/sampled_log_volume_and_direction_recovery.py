"""2148 至 2152 的有限核验。行列式比较在取对数之前用有理数完成。"""

from itertools import product
from math import prod
import sympy as sp


def check_gram():
    """反复取样、配对方向相反、早期读数有误差三种情况一起验证。"""
    w = sp.Matrix([[40, 12, 5], [40, 12, 6], [9, 65, -6], [9, 65, -7]])
    x = w[:, :2]
    z = sp.Matrix([[29, 3], [8, -3], [4, 20], [1, 4]])
    y = w.row_join(z)
    rho = sp.Rational(1, 5)
    for p, c in enumerate((sp.Rational(1, 2), -sp.Rational(1, 2),
                            sp.Rational(1, 4), -sp.Rational(1, 4))):
        q = p ^ 1
        assert abs(c) >= rho
        assert (w[p, :] - w[q, :]).norm() <= 1
        assert (z[p, :] - z[q, :] - c*x[p, :]).norm() <= 1
    samples = list(product(range(3), repeat=4))

    def inverse_info(v, weights):
        m = sp.eye(v.cols) + v.T * sp.diag(*weights) * v
        return m.det(), m.inv()

    def factor(v, inv):
        return [1 + (v[p, :]*inv*v[p, :].T)[0] for p in range(4)]

    def determinants(v):
        return {s: (sp.eye(v.cols) + v.T*sp.diag(*s)*v).det() for s in samples}

    dx = determinants(x)
    count = 0
    for s in samples:
        dw, iw = inverse_info(w, s)
        dy, iy = inverse_info(y, s)
        b = iy[3:, 3:]
        fw, fy, fx = factor(w, iw), factor(y, iy), factor(x, b)
        ratio = dy/dw
        assert ratio*b.det() == 1
        for p in range(4):
            q = p ^ 1
            assert fy[p] >= fw[p] >= 1
            assert fx[p] <= 64/rho**2 * fy[p]*fy[q]/fw[q]
            if s[p]:
                assert fy[p] <= 2
        # 每行最多抽两次的全部第二份样本。
        for a in samples:
            assert dx[a] <= ratio * prod(v**j for v, j in zip(fx, a))
            count += 1
    return count


def check_versions():
    """不同轮取不同表项，向整表投影时保留抽样重数。"""
    all_rows = sp.Matrix([[1, t, x, t*x, y] for t in (0, 1, 2) for x, y in
                          [(t+1, 3-t), (t-2, 1+2*t)]])
    total = 0
    for s in product(range(3), repeat=3):
        full = list(v for m in s for v in (m, m))
        chosen = [[m*(j % 2 == (i+j//2) % 2) for j, m in enumerate(full)] for i in (0, 1)]

        def size(col, w):
            u = all_rows[:, :col]
            return (sp.eye(col) + u.T*sp.diag(*w)*u).det()

        f = 1
        for i in range(1, 5):
            small = chosen[i % 2]
            gain = size(i+1, small)/size(i, small)
            assert gain <= size(i+1, full)/size(i, full)
            f *= gain
        assert f <= size(5, full)/size(1, full)
        total += 1
    return total


def check_projection():
    """给五条边一致的斜率及一条极小扰动，删掉数值上多余的一行。"""
    pts = [(0, 0), (2, 1), (4, -1), (6, 0)]
    pairs = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3), (0, 3)]
    k = 8
    kap = sp.Rational(1, 10**10)

    def row(i, j, offset):
        v = sp.zeros(1, k)
        v[0, 2*i+offset], v[0, 2*j+offset] = 1, -1
        return v

    def slope(i, j):
        return sp.Rational(pts[i][1] - pts[j][1], pts[i][0] - pts[j][0])

    a = sp.Matrix.vstack(*(row(i, j, 1) - slope(i, j)*row(i, j, 0)
                           for i, j in pairs))
    a[5, :] += kap**2 * row(0, 3, 0)
    assert a.rank() == 6
    choices = []
    for mask in product(range(2), repeat=6):
        ind = [i for i in range(6) if mask[i]]
        v = a[ind, :]
        choices.append(((v*v.T).det()/kap**(2*len(ind)), ind))
    _, ind = max(choices)
    assert len(ind) == 5
    v = a[ind, :]
    dual = v.T*(v*v.T).inv()
    p = sp.eye(k) - dual*v
    assert p*p == p and p.T == p and v*p == sp.zeros(5, k)
    assert all((a[i, :]*p*a[i, :].T)[0] <= kap**2 for i in range(6))
    assert all(dual[:, i].dot(dual[:, i]) <= kap**(-2) for i in range(5))
    for i, j in pairs:
        h, g = row(i, j, 0), row(i, j, 1)
        den = (h*p*h.T)[0]
        assert den > 0
        fitted = (g*p*h.T)[0]/den
        assert abs(fitted - slope(i, j)) <= kap
    return len(ind)


def check_batches():
    """枚举每个副本是否保留，比较实际丢失旗数和上界。"""
    counts = [2, 1, 1, 3, 1]
    rows = [[0, 1, 2], [0, 2, 3, 4], [1, 2], [1, 3, 4]]
    deg = [sum(p in r for r in rows) for p in range(len(counts))]
    idx = [p for p, c in enumerate(counts) for _ in range(c)]
    n = 0
    for keep in product(range(2), repeat=len(idx)):
        live = {p for p, b in zip(idx, keep) if b}
        lost = sum(len(r) for r in rows if len(live.intersection(r)) <= 1)
        mass = sum(sp.Rational(deg[p], counts[p]) for p, b in zip(idx, keep) if not b)
        assert lost <= 2*mass
        n += 1
    return n


if __name__ == "__main__":
    print("含重复项的双样本行列式比较通过", check_gram(), "组。")
    print("逐轮换表项的增量比较通过", check_versions(), "组。")
    print("六行满秩的微扰表选取", check_projection(), "行，恢复全部六个原斜率到给定误差。")
    print("带权副本删除的关联计数通过", check_batches(), "组。")
