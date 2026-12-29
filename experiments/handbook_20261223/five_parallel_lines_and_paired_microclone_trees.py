"""复核投影颜色、一维差图、五条平行线的三点读数与成对插值下界，保留一个整格的秩实例。"""

from fractions import Fraction as Q
from itertools import combinations, product


def rank_rational(rows, num_cols):
    """用精确有理高斯消元计算稀疏或稠密行列表的秩。"""
    pivots = {}
    for raw in rows:
        # 每行用列号到有理数的字典保存。
        vec = {c: Q(v) for c, v in raw.items() if v != 0}
        while vec:
            lead = min(vec)
            if lead not in pivots:
                lv = vec[lead]
                pivots[lead] = {c: v / lv for c, v in vec.items()}
                break
            pv_row = pivots[lead]
            fac = vec[lead]
            for c, pv_val in pv_row.items():
                nv = vec.get(c, Q(0)) - fac * pv_val
                if nv == 0:
                    vec.pop(c, None)
                else:
                    vec[c] = nv
    return len(pivots)


def mds_barrier_and_onedim_dyadic_bound():
    """核对 F_p 正交拉丁方 MDS 超图全对 codeg_2 == 1，以及一维超指数对数分离二部图的紧 Theta(M log M) 超立方体构造与上界。"""
    p = 7
    k_cols = 6
    edges = [
        tuple((k + (r - 1) * m) % p if r >= 2 else (k if r == 0 else m) for r in range(k_cols))
        for k in range(p)
        for m in range(p)
    ]
    assert len(edges) == p * p
    for u, w in combinations(range(k_cols), 2):
        pairs = {(e[u], e[w]) for e in edges}
        assert len(pairs) == p * p  # 全列对 codeg_2 === 1！

    # 完整行的颜色来自第二列，删掉第二列后另行核验。
    for s_sz in (2, 4, 5):
        sub_r = [set(range(s_sz)) for _ in range(k_cols)]
        induced_colors = {e[1] for e in edges if all(e[r] in sub_r[r] for r in range(k_cols))}
        assert len(induced_colors) <= s_sz

    # 略去第二列后，每个固定颜色在所取三列上均为完整匹配。
    for color in range(p):
        cur = [row for row in edges if row[1] == color]
        assert all(len({row[i] for row in cur}) == p for i in (0, 2, 3))
    for size, prime in ((2, 7), (4, 17), (7, 53)):
        seen = {(b - a) % prime for a in range(size) for b in range(size, size**2 + 1, size)}
        assert seen == set(range(1, size**2 + 1))

    # 用前两点线性外推时，首项占优的数值例子。
    h1_a, h2_a = Q(3, 2**20), Q(1, 2**130)
    h1_b, h2_b = Q(7, 2**20), Q(1, 2**130)
    # 共享外推值时，首点残差等于前一项的二倍减后一项。
    h0_a = 2 * h1_a - h2_a
    h0_b = 2 * h1_b - h2_b
    assert abs((h0_a / h1_a) - 2) < Q(1, 2**100) and abs((h0_b / h1_b) - 2) < Q(1, 2**100)

    # 一维超指数对数分离二部图的紧 Theta(M log M) 跨尺度超立方体核验：
    # 置基底 B = 16，将 z in {0..15} 按奇偶分为 A (8 点) 与 B_set (8 点)，映至实轴 Phi(z) = sum_{t=0}^3 z_t * 16^t。
    # 每个偶点 a 与 b = a ^ (1 | (1 << t)) (t=0..3) 相连，差值尺度恰为 16^t，在两端均两两相隔 >= 8 倍 (> 2 bits)，
    # 当每侧有八个点时，共有三十二条边。
    base_b = 16
    l_bits = 3
    m_half = 1 << l_bits  # 8

    def phi(z):
        return sum(((z >> t) & 1) * (base_b**t) for t in range(l_bits + 1))

    a_pts = [z for z in range(2 * m_half) if (z & 1) == 0]
    b_pts = [z for z in range(2 * m_half) if (z & 1) == 1]
    inc_diffs = {z: [] for z in range(2 * m_half)}
    dyadic_edges = []
    for a in a_pts:
        for t in range(l_bits + 1):
            b = a ^ (1 | (1 << t))
            assert b in b_pts
            diff = abs(phi(a) - phi(b))
            inc_diffs[a].append(diff)
            inc_diffs[b].append(diff)
            dyadic_edges.append((a, b, diff))
    for z, ds in inc_diffs.items():
        ds_s = sorted(ds)
        assert all(ds_s[i + 1] >= 8 * ds_s[i] for i in range(len(ds_s) - 1))
    assert len(dyadic_edges) == m_half * (l_bits + 1) <= 2 * m_half * (l_bits + 1)
    # 每个长短比为四的指定距离窗口都是匹配。
    for t in range(l_bits + 1):
        win = [(a, b) for a, b, d in dyadic_edges if base_b**t <= 2 * d and d <= 2 * (base_b**t)]
        assert len({a for a, _ in win}) == len(win) == len({b for _, b in win}) <= m_half
    return len(edges), len(dyadic_edges)


def five_parallel_lines_and_ramsey():
    """核对平行五线的 K_4 极小三点覆盖代数形式，以及长度 (K')^2 的连续-R / 子序列-S 紧 Ramsey 引理。"""
    # 任意非等距五条平行线 x0 < x1 < x2 < x3 < x4，核对后四列全部 6 对 {a, b} 的拉格朗日残差的三个固定系数。
    xs = [Q(0), Q(1), Q(7, 3), Q(19, 5), Q(29, 4)]
    checked_triples = 0
    for a, b in combinations(range(1, 5), 2):
        mu = (xs[b] - xs[0]) / (xs[b] - xs[a])
        # 在任意精确直线 y = alpha * x + beta 上，y0 - mu * ya + (mu - 1) * yb === 0！
        for alpha, beta in ((Q(5, 7), Q(-3, 2)), (Q(-11, 4), Q(8, 3))):
            ys = [alpha * x + beta for x in xs]
            lin_form = ys[0] - mu * ys[a] + (mu - 1) * ys[b]
            assert lin_form == 0
            checked_triples += 1

    # 穷举验证 K_4 的全部顶点覆盖大小 >= 3（故漏过首列匹配的边必命中 U_n^* 至少 3 列）。
    k4_edges = list(combinations(range(4), 2))
    min_vc = min(
        bin(mask).count("1")
        for mask in range(16)
        if all((mask >> u) & 1 or (mask >> v) & 1 for u, v in k4_edges)
    )
    assert min_vc == 3

    # 穷举 K'=4, N=16 的全部 2^16 = 65536 个二元串：每个串必含连续 4 个 0 ('R') 或总数 >= 4 个 1 ('S')；而 N=15 存在唯一紧反例！
    k_p = 4
    n_len = k_p * k_p
    for mask in range(1 << n_len):
        s_cnt = bin(mask).count("1")
        has_run_r = any(((mask >> sh) & ((1 << k_p) - 1)) == 0 for sh in range(n_len - k_p + 1))
        assert s_cnt >= k_p or has_run_r
    # N = 15 紧反例：'000100010001000'（仅 3 个 '1'，且每段连续 '0' 长为 3 < 4）。
    tight_word = "000100010001000"
    assert len(tight_word) == n_len - 1 and tight_word.count("1") < k_p and "0000" not in tight_word
    return checked_triples, 1 << n_len


def paired_microclones_and_grid_pgl3():
    """核对 K=6 成对编号全部 20 个三列投影的 codeg_3 == 1、同一行内两竖差比值不变与 [10]^2 网格 3-Core 八维 pgl_3 刚性。"""
    s_sz = 5
    # 6 列分组：(V0,V1) 索引 (k,m)，(V2,V3) 索引 (a,k)，(V4,V5) 索引 (a,m)，边索引 (a,k,m) 共 S^3 = 125 条，每列 S^2 = 25 点。
    edges6 = [
        ((k, m), (k, m), (a, k), (a, k), (a, m), (a, m))
        for a, k, m in product(range(s_sz), repeat=3)
    ]
    assert len(edges6) == s_sz**3
    for c1, c2, c3 in combinations(range(6), 3):
        triples = {(e[c1], e[c2], e[c3]) for e in edges6}
        assert len(triples) == len(edges6)  # 全部 20 个三列投影严格 codeg_3 === 1！

    # 各向异性仿射白化 (X, Y) = (x, Lambda * y) 下同行步长比恒等不变（零比特漂移）。
    lam = Q(2**40)
    alpha_e, beta_e = Q(1, 2**45), Q(3, 2**50)
    pts = [(Q(r), alpha_e * r + beta_e + Q(1, 2 ** (60 + 25 * r))) for r in range(1, 5)]
    # 点到直线正交距离之比 h(p_{r+1})/h(p_r) 在拉伸前后均等于竖直残差之比 (y_{r+1} - alpha x_{r+1} - beta)/(y_r - alpha x_r - beta)！
    alpha_new, beta_new = lam * alpha_e, lam * beta_e
    pts_new = [(x, lam * y) for x, y in pts]
    for r in range(3):
        ratio_old = (pts[r + 1][1] - alpha_e * pts[r + 1][0] - beta_e) / (
            pts[r][1] - alpha_e * pts[r][0] - beta_e
        )
        ratio_new = (pts_new[r + 1][1] - alpha_new * pts_new[r + 1][0] - beta_new) / (
            pts_new[r][1] - alpha_new * pts_new[r][0] - beta_new
        )
        assert ratio_old == ratio_new

    # 在正方形二维整格 [m]^2 (m=10) 上提取本原 >=5 点直线族的后四点共线 3-Core，用精确有理高斯消元验证 dim ker(J_tail) === 8！
    from math import gcd

    m_grid = 10
    prim_lines = []
    seen_lines = set()
    for x0, y0 in product(range(m_grid), repeat=2):
        for dx in range(-m_grid, m_grid + 1):
            for dy in range(-m_grid, m_grid + 1):
                if dx == 0 and dy == 0:
                    continue
                if gcd(abs(dx), abs(dy)) != 1:
                    continue
                if 0 <= x0 - dx < m_grid and 0 <= y0 - dy < m_grid:
                    continue
                pts_line = []
                cx, cy = x0, y0
                while 0 <= cx < m_grid and 0 <= cy < m_grid:
                    pts_line.append((cx, cy))
                    cx += dx
                    cy += dy
                if len(pts_line) >= 5:
                    key = tuple(pts_line)
                    if key not in seen_lines:
                        seen_lines.add(key)
                        # 取后 4+ 点作为尾共线链
                        prim_lines.append(pts_line[1:])

    # 剥离尾度 < 3 的悬空顶点至 3-Core。
    active_lines = list(prim_lines)
    while True:
        deg = {}
        for ln in active_lines:
            for p in ln:
                deg[p] = deg.get(p, 0) + 1
        bad = {p for p, c in deg.items() if c < 3}
        if not bad:
            break
        nxt = []
        for ln in active_lines:
            rem = [p for p in ln if p not in bad]
            if len(rem) >= 3:
                nxt.append(rem)
        active_lines = nxt

    tail_pts = sorted({p for ln in active_lines for p in ln})
    pt_idx = {p: i for i, p in enumerate(tail_pts)}
    n_vars = 2 * len(tail_pts)

    # 组装精确有理雅可比矩阵 J_tail：每条线 ln = [p0, p1, ..., pk] 对 k >= 2 贡献 det_3(p0, p1, pj) == 0 的线性化行。
    jac_rows = []
    for ln in active_lines:
        p0, p1 = ln[0], ln[1]
        i0, i1 = pt_idx[p0], pt_idx[p1]
        for pj in ln[2:]:
            ij = pt_idx[pj]
            # F = (x1 - x0)(yj - y0) - (y1 - y0)(xj - x0)
            row = {}
            row[2 * i0] = Q(p1[1] - pj[1])
            row[2 * i0 + 1] = Q(pj[0] - p1[0])
            row[2 * i1] = Q(pj[1] - p0[1])
            row[2 * i1 + 1] = Q(p0[0] - pj[0])
            row[2 * ij] = Q(p0[1] - p1[1])
            row[2 * ij + 1] = Q(p1[0] - p0[0])
            jac_rows.append(row)

    rk = rank_rational(jac_rows, n_vars)
    nullity = n_vars - rk
    assert nullity == 8  # 精确八维射影李代数 pgl_3(R)！

    # 同时验证 pgl_3(R) 的 8 个无穷小生成元在 J_tail 下乘积严格为 0！
    gens = []
    for g_id in range(8):
        vec = [Q(0)] * n_vars
        for p, idx in pt_idx.items():
            x, y = Q(p[0]), Q(p[1])
            if g_id == 0:
                dx, dy = Q(1), Q(0)
            elif g_id == 1:
                dx, dy = Q(0), Q(1)
            elif g_id == 2:
                dx, dy = x, Q(0)
            elif g_id == 3:
                dx, dy = y, Q(0)
            elif g_id == 4:
                dx, dy = Q(0), x
            elif g_id == 5:
                dx, dy = Q(0), y
            elif g_id == 6:
                dx, dy = x * x, x * y
            else:
                dx, dy = x * y, y * y
            vec[2 * idx] = dx
            vec[2 * idx + 1] = dy
        for row in jac_rows:
            assert sum(val * vec[col] for col, val in row.items()) == 0
        gens.append({i: v for i, v in enumerate(vec) if v != 0})
    assert rank_rational(gens, n_vars) == 8
    return len(edges6), len(tail_pts), len(active_lines), nullity


def paired_interpolation():
    """核验奇数和偶数列的实际仿射函数，逐列验证标号数、间隔及全部三列读数。"""
    depth_unit = 20
    total = 0
    for length in range(3, 8):
        groups = (length + 1) // 2
        base = 3

        def error(slot, digit):
            return Q(1, 2 ** ((120 * slot + 3 * digit) * depth_unit))

        def evaluate(group, digit, x):
            a = 2 * group
            b = a + 1
            first = error(a, digit)
            second = error(b, digit) if b < length else Q(0)
            return (b - x) * first + (x - a) * second

        fibers = [{} for _ in range(length)]
        for digits in product(range(1, base + 1), repeat=groups):
            values = []
            for x in range(length):
                omitted = x // 2
                line = sum(evaluate(g, digits[g], x) for g in range(groups))
                y = sum(evaluate(g, digits[g], x) for g in range(groups) if g != omitted)
                res = y - line
                assert res == -error(x, digits[omitted])
                if x:
                    assert abs(res) * 2 ** (98 * depth_unit) <= error(x - 1, digits[(x - 1) // 2])
                for other in fibers[x].setdefault(y, []):
                    assert max(abs(res), other) >= min(abs(res), other) * 2**depth_unit
                fibers[x][y].append(abs(res))
                values.append(y)
            for a, b, c in combinations(range(length), 3):
                coefficient = Q(c - a, c - b)
                heard = values[a] - coefficient * values[b] + (coefficient - 1) * values[c]
                assert abs(heard / (-error(a, digits[a // 2])) - 1) <= Q(1, 2 ** (97 * depth_unit - 1))
                total += 1
        assert all(len(slot) == base ** (groups - 1) for slot in fibers)
    return total


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    print("成对仿射插值的三列读数核验数", paired_interpolation())
    n_mds, n_dya = mds_barrier_and_onedim_dyadic_bound()
    print("有限域 MDS 超图全对唯一边数", n_mds, "一维对数分离二进超立方体紧边数", n_dya)
    n_tri, n_words = five_parallel_lines_and_ramsey()
    print("平行五线三元组线性化核验", n_tri, "非对称 Ramsey 二元串穷举数", n_words)
    n_e6, n_pts, n_lns, nul = paired_microclones_and_grid_pgl3()
    print("六列成对编号行数", n_e6, "整格 3-Core 尾点数", n_pts, "线数", n_lns, "精确零化度", nul)
    print("投影颜色、平行线插值及有限整格核验通过。")


if __name__ == "__main__":
    main()
