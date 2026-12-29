"""复核双侧外三分之一修剪、单点仿射下界、全素数超度量壳层锁定、Smith 挠率约分与有理外推位长。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd


def det_int(mat):
    """用精确消元计算有理或整数方阵行列式。"""
    n = len(mat)
    a = [[Q(x) for x in row] for row in mat]
    sign = 1
    for col in range(n):
        piv = next((r for r in range(col, n) if a[r][col] != 0), None)
        if piv is None:
            return Q(0)
        if piv != col:
            a[col], a[piv] = a[piv], a[col]
            sign = -sign
        pv = a[col][col]
        for r in range(col + 1, n):
            if a[r][col] != 0:
                fac = a[r][col] / pv
                for c in range(col, n):
                    a[r][c] -= fac * a[col][c]
    ans = Q(sign)
    for i in range(n):
        ans *= a[i][i]
    return ans


def outer_third_affine():
    """检验区间上任意仿射函数在左右外三分之一闭区间上的单点 1/3 下界及交替修剪。"""
    checked = 0
    for a, span in product((-5, 0, Q(3, 7)), (Q(3, 1), Q(9, 4), Q(15, 2))):
        b = a + span
        left_hi = a + span / 3
        right_lo = b - span / 3
        for s_num, c_num in product(range(-9, 10, 2), range(-8, 9, 3)):
            s = Q(s_num, 5)
            c = Q(c_num, 7)

            def val(x):
                return abs(s * x + c)

            sup_all = max(val(a), val(b))
            # 零点若落在外三分之一内则该侧最小值为 0，否则端点取最小。
            def min_on(lo, hi):
                if s != 0 and lo <= -c / s <= hi:
                    return Q(0)
                return min(val(lo), val(hi))

            lhs = max(min_on(a, left_hi), min_on(right_lo, b))
            assert 3 * lhs >= sup_all
            checked += 1

    # 在几何聚簇横坐标行上执行双侧外三分之一交替修剪。
    xs = [Q(0), Q(3**9)] + [Q(3**10 - j, 1) for j in range(4000)]
    xs = sorted(set(xs))
    m0 = len(xs)
    bx = (xs[-1] - xs[0]) / min(xs[i + 1] - xs[i] for i in range(m0 - 1))
    kx = 0
    cur = Q(1)
    while cur < 2 * bx:
        cur *= Q(3, 2)
        kx += 1
    row = list(xs)
    steps = 0
    while True:
        lo, hi = row[0], row[-1]
        L_cut = lo + (hi - lo) / 3
        R_cut = hi - (hi - lo) / 3
        left_pts = [x for x in row if x <= L_cut]
        right_pts = [x for x in row if x >= R_cut]
        thresh = Q(len(row), 16 * kx)
        if len(left_pts) < thresh:
            row = [x for x in row if x > L_cut]
            steps += 1
        elif len(right_pts) < thresh:
            row = [x for x in row if x < R_cut]
            steps += 1
        else:
            break
    assert 0 < steps <= kx and len(row) >= m0 // 2
    return checked, steps, len(row)


def v_p(n, p):
    """非零整数的素数 p 进赋值。"""
    if n == 0:
        return 10**9
    n = abs(n)
    k = 0
    while n % p == 0:
        n //= p
        k += 1
    return k


def delta_p(q_val, p):
    """有理数分母的素数 p 幂次深度。"""
    q_val = Q(q_val)
    return v_p(q_val.denominator, p)


def ultrametric_shells():
    """在多素数分母核向量上核对同行至多 1 个点跌破最大壳层减横距指数。"""
    xs = [0, 1, 2, 4, 6, 9, 12, 18, 25]
    rows = [
        (0, 1, 3, 5, 7),
        (1, 2, 4, 6, 8),
        (0, 2, 3, 6, 7),
        (2, 3, 5, 7, 8),
    ]
    # 构造精确核向量 u_q = s_i x_q + t_i（在各行内部仿射，模拟单行与交叠核约束）。
    checked = 0
    for p in (2, 3, 5, 7):
        for s_val, t_val in (
            (Q(7, p**4 * 11), Q(5, p**2 * 13)),
            (Q(3, p**5), Q(-3 * 4, p**5) + Q(1, p)),
            (Q(9, p**3 * 5), Q(-9 * 6, p**3 * 5) + Q(2, 7)),
        ):
            for r in rows:
                bx_p = max(v_p(xs[a] - xs[b], p) for a, b in combinations(r, 2))
                u_vals = [s_val * xs[idx] + t_val for idx in r]
                k_max = max(delta_p(u, p) for u in u_vals)
                outliers = sum(1 for u in u_vals if delta_p(u, p) < k_max - bx_p)
                assert outliers <= 1
                checked += 1
    return checked


def smith_invariant_product(int_rows):
    """对满行秩整数矩阵求最大阶非零子式的最大公约数（等于 Smith 不变因子之积）。"""
    m = len(int_rows)
    n = len(int_rows[0])
    g = 0
    for cols in combinations(range(n), m):
        sub = [[row[c] for c in cols] for row in int_rows]
        d = int(det_int(sub))
        g = gcd(g, abs(d))
    return g


def jacobi_snf_torsion():
    """在带非平凡挠率的本原整系数三点矩阵上核验增广行列式恒等式与挠率 100% 约分。"""
    # 6 列、4 行的本原整行矩阵（每行 gcd == 1），其 4x4 满秩子式仍带非平凡 Smith 挠率因子 2。
    r_star = [
        [1, -2, 1, 0, 0, 0],
        [0, 1, -2, 1, 0, 0],
        [1, 0, -3, 0, 2, 0],
        [0, 1, 0, -4, 0, 3],
    ]
    g_torsion = smith_invariant_product(r_star)
    assert g_torsion == 2  # 本原整行下非平凡 Smith 挠率积 = 2 > 1

    # 饱和整核基 K0（6 x 2 整数矩阵，列张成 ker(R*) \cap Z^6，2x2 子式互素）。
    # 由 R* y = 0 解出自由参数 y4 = a, y5 = b:
    # 行 3: y0 = 3 y2 - 2 a; 行 1: 2 y0 - 4 y1 + 2 y2 = 0 => y1 = 2 y2 - a;
    # 行 2: 3 y1 - 6 y2 + 3 y3 = 0 => y3 = a;
    # 行 4: y1 - 4 y3 + 3 b = 0 => 2 y2 - 5 a + 3 b = 0 => 取参数 u, v:
    # a = 2 u + b_shift: 令 a = 3 u + v, b = 5 u + v => 2 y2 = 5(3u+v) - 3(5u+v) = 2 v => y2 = v.
    # 检验 (u=1,v=0) -> (y0=-6, y1=-3, y2=0, y3=3, y4=3, y5=5)，gcd=1；
    # (u=0,v=1) -> (y0=1, y1=1, y2=1, y3=1, y4=1, y5=1)，gcd=1！
    k0 = [
        [-6, 1],
        [-3, 1],
        [0, 1],
        [3, 1],
        [3, 1],
        [5, 1],
    ]
    for row in r_star:
        for col in range(2):
            assert sum(row[i] * k0[i][col] for i in range(6)) == 0
    # 验证 K0 饱和（全体 2x2 子式 gcd == 1）。
    g_k0 = 0
    for i, j in combinations(range(6), 2):
        g_k0 = gcd(g_k0, abs(k0[i][0] * k0[j][1] - k0[i][1] * k0[j][0]))
    assert g_k0 == 1

    nondeg = 0
    for seed in combinations(range(6), 2):
        e_rows = [[int(c == s) for c in range(6)] for s in seed]
        aug = r_star + e_rows
        det_aug = abs(int(det_int(aug)))
        det_sub_k = abs(k0[seed[0]][0] * k0[seed[1]][1] - k0[seed[0]][1] * k0[seed[1]][0])
        assert det_aug == g_torsion * det_sub_k
        if det_sub_k > 0:
            nondeg += 1
            # 验证 B = K0 * K0_I^{-1} 的分母整除 det_sub_k（挠率因子 2 被完全约去！）。
            inv_00, inv_01 = Q(k0[seed[1]][1], det_sub_k), Q(-k0[seed[0]][1], det_sub_k)
            inv_10, inv_11 = Q(-k0[seed[1]][0], det_sub_k), Q(k0[seed[0]][0], det_sub_k)
            if k0[seed[0]][0] * k0[seed[1]][1] - k0[seed[0]][1] * k0[seed[1]][0] < 0:
                inv_00, inv_01, inv_10, inv_11 = -inv_00, -inv_01, -inv_10, -inv_11
            for r in range(6):
                b_r0 = k0[r][0] * inv_00 + k0[r][1] * inv_10
                b_r1 = k0[r][0] * inv_01 + k0[r][1] * inv_11
                assert det_sub_k % b_r0.denominator == 0
                assert det_sub_k % b_r1.denominator == 0
    assert nondeg >= 10
    return g_torsion, nondeg


def bohr_rational_extrapolation():
    """核验多轮两点线性外推的既约分母位长界。"""
    xs = [Q(i, 7) for i in range(1, 17)]
    bx_bits = max(x.numerator.bit_length() + x.denominator.bit_length() for x in xs)
    # 初始种子有理值高度有界，经 3 轮两点外推恢复后续点。
    vals = {0: Q(3, 5), 1: Q(11, 13)}
    rounds = 3
    cur = [0, 1]
    nxt_idx = 2
    for _ in range(rounds):
        added = []
        for a, b in combinations(cur, 2):
            if nxt_idx >= len(xs):
                break
            lam = (xs[nxt_idx] - xs[a]) / (xs[b] - xs[a])
            vals[nxt_idx] = (1 - lam) * vals[a] + lam * vals[b]
            added.append(nxt_idx)
            nxt_idx += 1
        cur.extend(added)
    max_den_bits = max(v.denominator.bit_length() for v in vals.values())
    assert max_den_bits <= 3 * bx_bits * (2 ** rounds)
    return len(vals), max_den_bits


def two_point_closure():
    """逐个子集检验全门槛密度界和两点闭包递推。"""
    n, m = 10, 5
    rows = [sum(1 << j for j in r) for r in combinations(range(n), m)]
    total = len(rows)
    tests = 0
    worst = 0
    for subset in range(1 << n):
        w = Q(subset.bit_count(), n)
        hits = [(subset & row).bit_count() for row in rows]
        for k in range(1, m + 1):
            # 完全表在 p=2、b=4 下的密度界。
            high = sum(h >= k for h in hits)
            assert Q(high, total) * Q(k, m)**4 <= w**2
            tests += 1
        reachable = subset
        for h, row in zip(hits, rows):
            if h >= 2:
                reachable |= row
        wp = Q(reachable.bit_count(), n)
        assert 1 - wp**2 <= (1 - w)**2 * Q(m, m-1)**4
        if subset.bit_count() >= 2:
            assert reachable == (1 << n) - 1
        worst = max(worst, (reachable ^ subset).bit_count())
    return tests, worst


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    n_aff, steps, kept = outer_third_affine()
    print("外三分之一单点仿射下界", n_aff, "交替修剪步数", steps, "保留点数", kept)
    print("四个素数上至多一个离群点的核验", ultrametric_shells())
    torsion, seeds = jacobi_snf_torsion()
    print("Smith 挠率积", torsion, "非退化种子组完全约分核验", seeds)
    print("全门槛密度与闭包递推核验数、最大新增点数", *two_point_closure())
    n_ext, bits = bohr_rational_extrapolation()
    print("短横坐标多轮两点外推点数", n_ext, "最大既约分母位长", bits)
    print("外段修剪、分母深度、整核约分与两点传播的有限核验通过。")


if __name__ == "__main__":
    main()
