"""手册第二问 1890 至 1892。逐项复算两个线类的配对、奇异值与标架。"""
from fractions import Fraction as Q
from itertools import product
import numpy as np
from sympy import I, Matrix, diag, expand


def recorded_matrices(step, gap):
    """从真实整数点和整数斜率重算矩阵内积与平方和。"""
    points = list(product(range(7), repeat=2))
    slopes = (-2, -1, 1, 2)
    flags = [(j, (x//step, y//step), (s, y - s*x))
             for j, (x, y) in enumerate(points) for s in slopes]
    # 每份用不同分格，逐线掩码不随配对的另一份变化。
    def tag(line, k):
        s, b = line
        if (s*b + k) % 7 == 0:
            return None
        return (s // (5+k) if k == 0 else (s+2)//(4+k),
                (b + s*k) // (5+k))
    keys = sorted({(cell, k, tag(line, k)) for _, cell, line in flags
                   for k in range(3) if tag(line, k) is not None})
    columns = {key: i for i, key in enumerate(keys)}
    def build(side):
        copies = sorted({(cell, line) for _, cell, line in flags if line[0]*side > 0})
        index = {r: i for i, r in enumerate(copies)}
        mat = np.zeros((len(copies), len(points)), dtype=np.int64)
        log = np.zeros((len(copies), len(keys)), dtype=np.int64)
        for j, cell, line in flags:
            if line[0]*side <= 0:
                continue
            r = index[cell, line]
            mat[r, j] = 1
            for k in range(3):
                if tag(line, k) is not None:
                    log[r, columns[cell, k, tag(line, k)]] = 1
        return mat, log, copies
    left, yl, il = build(-1)
    right, yr, ir = build(1)
    cross, record = left @ right.T, yl @ yr.T
    score = sum(1 for p, _, l in flags for q, _, h in flags
                if l[0] < 0 < h[0] and p == q
                for k in range(3) if tag(l, k) is not None and tag(l, k) == tag(h, k))
    assert int((cross*record).sum()) == score > 0
    squared = sum(sum(1 for k in range(3) if tag(l, k) is not None
                      and tag(l, k) == tag(h, k))**2
                  for cell, l in il for box, h in ir if cell == box)
    assert int((record*record).sum()) == squared
    near = np.array([[abs(x - w) <= gap for w, z in points] for x, y in points])
    def parts(mat):
        gram = mat.T @ mat
        kept = np.where(near, gram, 0)
        rest = gram - kept
        assert rest.max() <= 1
        cap = int(kept.sum(axis=1).max())
        assert cap <= 2*(2*gap+1)
        return cap, float((rest*rest).sum())
    u, t = parts(left)
    v, f = parts(right)
    singular = np.linalg.svd(cross, compute_uv=False)
    excess = np.maximum(0, singular - (u+v)/2)
    assert excess @ excess <= t + f + 1e-8
    bounds = (u+v)/2*np.linalg.svd(record, compute_uv=False).sum() + np.sqrt((t+f)*squared)
    assert score <= bounds + 1e-8
    return score, squared


def frame(columns):
    base = Matrix.hstack(*columns[:3])
    factors = base.inv()*columns[3]
    return (base*diag(*factors)).inv()


def descent():
    points = [Matrix(z) for z in ((0, 0, 1), (2, 1, 1), (1, 3, 1),
                                  (-3, 2, 1), (4, 2, 1), (5, 7, 1))]
    lines = [points[k].cross(points[(k+1) % len(points)]) for k in range(len(points))]
    count = 0
    for a, b in product(range(-2, 3), range(1, 4)):
        m = Matrix([[1, I*a, b], [0, 1, I*b], [0, 0, 1]])
        chosen = [m*p for p in points]
        back = frame(chosen)
        assert (back*m - frame(points)).applyfunc(expand).is_zero_matrix
        pair = m.conjugate()*m.inv()
        assert (back.conjugate()*pair*back.inv() - diag(1, 1, 1)).applyfunc(expand).is_zero_matrix
        for l in lines:
            # 这里用直线方程列，保持与点列的双线性配对。
            normalized = (back.inv().T*m.inv().T*l).applyfunc(expand)
            assert normalized == normalized.conjugate()
            for p, q in zip(points, chosen):
                assert expand((normalized.T*back*q - l.T*p)[0]) == 0
        count += 1
    return count


def savings():
    count = 0
    for gamma, k, l in product(range(1, 24), range(1, 18), range(1, 13)):
        a = Q(gamma, 250)
        eps = a/k
        b = a + eps/(l+2)
        delta = (b-a)/20
        c = 1-b
        assert 2*c+b == 2-b and 1+b+3+c == 5
        assert 2*a + Q(gamma, 50) >= 3*a + eps
        assert max(-b, (b-3*a-eps)/2 + delta) < -a - 4*delta
        n, j = a + 2*b, 2*a + b
        assert Q(2, 3)*(n+j) - n == a
        assert Q(2, 3)*(n+j) - j == b
        count += 1
    return count


if __name__ == "__main__":
    values = [recorded_matrices(s, g) for s, g in product((2, 3, 4, 7), (0, 1, 2))]
    print("跨组矩阵", len(values), "组，配对和", sum(x for x, _ in values),
          "，格记录平方和", sum(y for _, y in values), "。", sep="")
    print("复标架、共轭比较与对偶线列", descent(), "组。")
    print("两项严格节省及不平衡指数", savings(), "组。")
