"""用整数与有理数复核 1259–1264 的子式、固定截线和辅助凸组合。"""
from fractions import Fraction as Q
from itertools import combinations
from math import prod
from random import Random


def dot(a, b):
    return sum(x*y for x, y in zip(a, b, strict=True))


def linear(cols, weights):
    return [dot(row, weights) for row in zip(*cols, strict=True)]


def solve(cols, b):
    """独立用精确消元求交，回代验证每一行。"""
    n = len(b)
    mat = [list(map(Q, row))+[Q(y)] for row, y in zip(zip(*cols, strict=True), b, strict=True)]
    for i in range(n):
        j = next(j for j in range(i, n) if mat[j][i])
        mat[i], mat[j] = mat[j], mat[i]
        x = mat[i][i]
        mat[i] = [v/x for v in mat[i]]
        for j in range(i+1, n):
            r = mat[j][i]
            if r:
                mat[j] = [v-r*u for v, u in zip(mat[j], mat[i])]
    out = [Q(0)]*n
    for i in reversed(range(n)):
        out[i] = mat[i][-1]-dot(mat[i][:-1], out)
    assert linear(cols, out) == b
    return out


def det(cols):
    """整数矩阵用无分数消元，不借用交比公式。"""
    m = [list(c) for c in cols]
    den, sign = 1, 1
    for j in range(len(m)-1):
        pivot = next((i for i in range(j, len(m)) if m[i][j]), None)
        if pivot is None:
            return 0
        if pivot != j:
            sign = -sign
            m[j], m[pivot] = m[pivot], m[j]
        for i in range(j+1, len(m)):
            for k in range(j+1, len(m)):
                q, r = divmod(m[i][k]*m[j][j]-m[i][j]*m[j][k], den)
                assert r == 0
                m[i][k] = q
        den = m[j][j]
    return sign*m[-1][-1]


def anchors(rng):
    """不等间距、逐列缩放和整数剪切下，检查所有相邻比值的交比恒等式。"""
    count = 0
    for d in range(2, 11):
        for stretch in (1, 13):
            seq = sorted(rng.sample(range(2, 2*d+12), 2*d+6))
            xs = [x if stretch == 1 else 2**(stretch*x) for x in seq]
            vectors = {}
            for x in xs:
                scale = rng.randint(1, 70)
                vectors[x] = [scale*(x**j+(j+1)*x**(j-1) if j else 1) for j in range(d)]
            left, right, mid = xs[:d-1], xs[-d+1:], xs[d-1:-d+1]
            def minor(j, x):
                return det([vectors[v] for v in left[:j]+[x]+right[j:]])
            basis = [[minor(j, x) for j in range(d)] for x in [mid[0]]+left]
            assert det(basis)
            tab = {x: [minor(j, x) for j in range(d)] for x in mid}
            for x, y in combinations(mid, 2):
                for j in range(1, d):
                    a, e = left[j-1], right[j-1]
                    lhs = Q(tab[y][j]*tab[x][j-1], tab[x][j]*tab[y][j-1])
                    assert lhs == Q((y-a)*(e-x), (x-a)*(e-y)) > 1
                    if stretch > 1:
                        assert lhs > 1000
                    count += 1
    return count


def lines(rng):
    """在整组比值跨过大量二进档时，直接解仿射截线方程。"""
    count, spread = 0, 0
    for d in range(3, 11):
        t = d-1
        for case in range(6):
            intervals = []
            for j in range(t):
                col = []
                for l in range(t):
                    prev = intervals[j-1][l][1] if j else (-1000 if d <= 5 else -79)
                    low = prev + 2*rng.randint(23, 44)
                    width = 2*rng.choice((0, 8, 60, 400, 1250)) if case < 4 and d <= 5 else 2*rng.randint(1, 26)
                    spread = max(spread, width)
                    col.append((low, low+width))
                intervals.append(col)
            power = lambda e: Q(2)**e
            coords = []
            for col in intervals:
                v = [Q(1)]
                for a, b in col:
                    v.append(v[-1]*power(rng.choice((a, b, rng.randint(a, b)))))
                coords.append(v)
            for i in range(t):
                # 零起始位置 i 的窗口，未知量位于第 i+1 个比值。
                head, tail = [Q(1)], []
                for l in range(t):
                    if l == i:
                        tail.append(head[-1])
                        continue
                    j = l if l < i else l-1
                    ratio = power((intervals[j][l][1]+intervals[j+1][l][0])//2)
                    part = head if l < i else tail
                    part.append(part[-1]*ratio)
                answer = solve(coords+[[0]*len(head)+[-v for v in tail]], head+[0]*len(tail))
                q = answer[-1]
                r = coords[i][i+1]/coords[i][i]
                assert min(answer) > 0 and sum(answer[:-1]) == 1 and r/2 < q < 2*r
                count += 1
    return count, spread


def small_hulls():
    """解出全部辅助点权重，直接在原坐标中核验指定点。"""
    checks = pairs = 0
    for d in range(3, 10):
        t = d-1
        base = 2**44
        for direction in (-1, 1):
            marks = [Q(base**(2*i+1)) for i in range(t)]
            gaps = [Q(base**(2*i)) for i in range(t+1)]
            eps = Q(1, 16*base)
            near = [(x*(1-eps), x*(1+eps)) for x in marks]
            aux = gaps+[x for pair in near for x in pair]
            def y(x):
                return prod(x-a for a in marks)
            def u(x):
                return [x**i for i in range(d)]
            def affine(x):
                # 还原到一个不同的原图，末坐标含很大的线性项。
                divisor = 1+x
                return [Q(1)]+[x**i/divisor for i in range(1, d)]+[
                    (direction*(x**d+2**950*x)+7)/divisor]
            def weight(x, j):
                return prod(marks[:j])/x**j
            def blend(p, q, f, g):
                assert f*g < 0
                return [(g*a-f*b)/(g-f) for a, b in zip(p, q, strict=True)]
            # 在投影商中恰有 Z/Y = 正负 x，交替侧从多项式精确计算。
            def col(x, j):
                return [weight(x, j) if v == x else Q(0) for v in aux]
            vals_y = [y(x) for x in aux]
            vals_z = [direction*x*y(x) for x in aux]
            material = []
            for i, nearby in enumerate(near):
                by_sign = {}
                for j, b in enumerate(gaps):
                    p = next(p for p in nearby if y(p)*y(b) < 0)
                    a1, a2 = col(p, i), col(b, j)
                    mixed = blend(a1, a2, dot(vals_y, a1), dot(vals_y, a2))
                    assert not dot(vals_y, mixed)
                    z0 = dot(vals_z, mixed)
                    assert z0 != 0 and min(mixed) >= 0
                    by_sign[z0 > 0] = mixed
                    pairs += 1
                left, right = by_sign[False], by_sign[True]
                w = blend(left, right, dot(vals_z, left), dot(vals_z, right))
                assert dot(vals_y, w) == dot(vals_z, w) == 0 and min(w) >= 0
                material.append(w)
            target_weights = [weight(x, i) for i, x in enumerate(marks)]
            target = linear([u(x) for x in marks], target_weights)
            mix_cols = [linear([u(x) for x in aux], w) for w in material]
            lam = solve([v[:t] for v in mix_cols], target[:t])
            assert min(lam) > 0 and linear(mix_cols, lam) == target
            beta = linear(material, lam)
            assert min(beta) >= 0
            # 不借用辅助坐标的抵消公式，直接在原输入上重建两份凸组合。
            alpha = [(1+x)*prod(marks[:i])/x**i for i, x in enumerate(marks)]
            original_beta = [a*(1+x) for a, x in zip(beta, aux, strict=True)]
            assert sum(alpha) == sum(original_beta) > 0
            assert linear([affine(x) for x in aux], original_beta) == linear(
                [affine(x) for x in marks], alpha)
            checks += 1
    return checks, pairs


def main():
    rng = Random(1263)
    n = anchors(rng)
    print(f"二至十维的首尾子式和四点交比逐项一致，共 {n} 次。", flush=True)
    m, span = lines(rng)
    print(f"三至十维的 {m} 条固定截线均给出正重心和两倍内比值，组内允许跨度达 {span} 个二进档。", flush=True)
    q, p = small_hulls()
    print(f"三至九维的 {p} 次双点抵消与 {q} 次整组凸组合均在原图精确成立。")


if __name__ == "__main__":
    main()
