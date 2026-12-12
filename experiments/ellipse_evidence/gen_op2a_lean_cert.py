# -*- coding: utf-8 -*-
"""
为开放问题 2a 的二维圣杯突破定理 (N=29, r=4, τ=15, τ_LP=29/4, τ·ε = 60/29 > 2)
生成 100% 零浮点整数缩放椭圆证书、极简平衡 TraceBST、HittingTree 反驳证明树与满载整数 LP 对偶匹配！
"""

import sys
import argparse
from pathlib import Path
import math
from fractions import Fraction
from itertools import combinations
import numpy as np
from scipy.optimize import linprog

PTS_Z2_N29_R4 = [
    (50, 28766), (77, 1200), (120, 689942), (186, 245), (289, 140948),
    (447, 5872), (694, 3378010), (1076, 111), (1667, 63593), (2583, 2653),
    (4006, 1526078), (6201, 541), (9609, 311564), (14892, 12990), (23094, 7474330),
    (35801, 74), (55488, 42770), (86049, 1784), (133456, 1025132), (206800, 364),
    (320313, 209603), (496561, 8741), (769233, 5028632), (1193266, 164), (1847243, 94725),
    (2868339, 3944), (4445732, 2269978), (6890344, 806), (10682674, 463794),
]


def exact_det4_int(m):
    """纯整数 4x4 行列式。"""
    from itertools import permutations
    tot = 0
    for p in permutations(range(4)):
        inv = sum(1 for i in range(4) for j in range(i + 1, 4) if p[i] > p[j])
        prod = -1 if (inv % 2) else 1
        for r in range(4):
            prod *= m[r][p[r]]
        tot += prod
    return tot


def extract_integer_ellipse_witnesses(int_pts, r: int = 4):
    """提取每个 4-元迹对应的精简整数 5 元组 (A2, A1, B2, B1, C0) 使得 A2 x^2 + A1 x + B2 y^2 + B1 y + C0 < 0 精确切出该迹。"""
    n = len(int_pts)
    V = [[x * x, x, y * y, y, 1] for x, y in int_pts]
    witness_by_mask = {}

    for q4 in combinations(range(n), 4):
        Q = [V[i] for i in q4]
        c = []
        for j in range(5):
            sub = [[Q[row][col] for col in range(5) if col != j] for row in range(4)]
            val = (-1 if (j % 2) else 1) * exact_det4_int(sub)
            c.append(val)
        if c[0] < 0:
            c = [-v for v in c]
        if c[0] <= 0 or c[2] <= 0:
            continue
        g0 = math.gcd(math.gcd(abs(c[0]), abs(c[1])), math.gcd(math.gcd(abs(c[2]), abs(c[3])), abs(c[4])))
        if g0 > 1:
            c = [v // g0 for v in c]

        q_set = set(q4)
        strict_in = []
        degen = False
        for p in range(n):
            if p in q_set:
                continue
            vp = c[0] * V[p][0] + c[1] * V[p][1] + c[2] * V[p][2] + c[3] * V[p][3] + c[4]
            if vp == 0:
                degen = True
                break
            if vp < 0:
                strict_in.append(p)
        if degen:
            continue

        base_cnt = len(strict_in)
        if not (base_cnt <= r <= base_cnt + 4):
            continue

        cols_choice = (1, 2, 3, 4)
        det_m4 = exact_det4_int([[Q[row][col] for col in cols_choice] for row in range(4)])
        if det_m4 == 0:
            cols_choice = (0, 1, 3, 4)
            det_m4 = exact_det4_int([[Q[row][col] for col in cols_choice] for row in range(4)])
            if det_m4 == 0:
                continue

        A_mat = [[Fraction(Q[row][col]) for col in cols_choice] for row in range(4)]

        def solve_4x4_rat(rhs):
            aug = [A_mat[i][:] + [Fraction(rhs[i])] for i in range(4)]
            for col in range(4):
                piv = next(r_i for r_i in range(col, 4) if aug[r_i][col] != 0)
                aug[col], aug[piv] = aug[piv], aug[col]
                pv = aug[col][col]
                for j in range(col, 5):
                    aug[col][j] /= pv
                for r_i in range(4):
                    if r_i != col and aug[r_i][col] != 0:
                        fac = aug[r_i][col]
                        for j in range(col, 5):
                            aug[r_i][j] -= fac * aug[col][j]
            return [aug[i][4] for i in range(4)]

        base_mk = 0
        for p in strict_in:
            base_mk |= (1 << p)

        for sub in combinations(range(4), r - base_cnt):
            mk = base_mk
            for idx_s in sub:
                mk |= (1 << q4[idx_s])
            rhs = [-1 if (idx_s in sub) else 1 for idx_s in range(4)]
            delta4 = solve_4x4_rat(rhs)
            d_full = [Fraction(0)] * 5
            for idx_c, col_idx in enumerate(cols_choice):
                d_full[col_idx] = delta4[idx_c]

            max_bound = Fraction(2)
            if d_full[0] < 0:
                max_bound = max(max_bound, (-2 * d_full[0]) / Fraction(c[0]) + 1)
            if d_full[2] < 0:
                max_bound = max(max_bound, (-2 * d_full[2]) / Fraction(c[2]) + 1)
            for p in range(n):
                if p in q_set:
                    continue
                vp = Fraction(c[0] * V[p][0] + c[1] * V[p][1] + c[2] * V[p][2] + c[3] * V[p][3] + c[4])
                dp = sum(d_full[j] * V[p][j] for j in range(5))
                if dp != 0:
                    max_bound = max(max_bound, (2 * abs(dp)) / abs(vp) + 1)
            eta = Fraction(1, int(max_bound) + 2)
            cf = [Fraction(c[j]) + eta * d_full[j] for j in range(5)]
            if not (cf[0] > 0 and cf[2] > 0):
                continue
            r_sq_num = (cf[1] * cf[1]) / (4 * cf[0]) + (cf[3] * cf[3]) / (4 * cf[2]) - cf[4]
            if r_sq_num <= 0:
                continue

            # 通分为最小正整数系数 5 元组！
            lcm_d = 1
            for fv in cf:
                lcm_d = (lcm_d * fv.denominator) // math.gcd(lcm_d, fv.denominator)
            ic = [int(fv * lcm_d) for fv in cf]
            g_ic = abs(ic[0])
            for iv in ic[1:]:
                g_ic = math.gcd(g_ic, abs(iv))
            if g_ic > 1:
                ic = [iv // g_ic for iv in ic]

            actual_mk = 0
            ok_all = True
            for p in range(n):
                val_p = ic[0] * V[p][0] + ic[1] * V[p][1] + ic[2] * V[p][2] + ic[3] * V[p][3] + ic[4]
                if val_p == 0:
                    ok_all = False
                    break
                if val_p < 0:
                    actual_mk |= (1 << p)
            if ok_all and actual_mk == mk:
                # 保留包围盒和位宽更小的见证椭圆
                A2, A1, B2, B1, C0 = ic
                # 椭圆水平半径 a + |cx| 上界估计
                disc = B2 * A1 * A1 + A2 * B1 * B1 - 4 * A2 * B2 * C0
                assert A2 > 0 and B2 > 0 and disc > 0
                x_extent = (abs(A1) + math.isqrt(disc // B2 + 1) + 1) / (2.0 * A2)
                bit_cost = max(abs(iv).bit_length() for iv in ic)
                if mk not in witness_by_mask or (x_extent, bit_cost) < witness_by_mask[mk][0]:
                    witness_by_mask[mk] = ((x_extent, bit_cost), tuple(ic))

    return {mk: val[1] for mk, val in witness_by_mask.items()}


def build_lean_hitting_tree(n: int, all_masks, rem_init: int = 14):
    """构造兼容 VerifierSoundness.checkHittingTree 的极简反驳树，并记录实际引用的掩码集合！"""
    used_masks = set()
    mask_to_list = {mk: [i for i in range(n) if (mk >> i) & 1] for mk in all_masks}

    def solve(banned_mk: int, avail_list: list, rem: int):
        avail_mk = sum(1 << v for v in avail_list)
        # 1. 检查是否已有某条边全部落在 banned 中
        for mk in all_masks:
            if (mk & ~banned_mk) == 0:
                used_masks.add(mk)
                return ("leaf", mk)
        # 2. 若 rem == 0，任取一条全部落在 banned ∪ avail 的边（所有边均满足，因为 chosen 不在 banned∪avail，找未命中边！）
        active = [mk for mk in all_masks if (mk & ~(banned_mk | avail_mk)) == 0]
        if rem == 0 and active:
            used_masks.add(active[0])
            return ("leaf", active[0])
        if not active:
            return None

        # 3. 单位传播：若某条 active 边在 avail 中仅剩 1 个顶点 v，则 branch v (solve) (leaf mk)！
        for mk in active:
            rem_e = mk & avail_mk
            if rem_e != 0 and (rem_e & (rem_e - 1)) == 0:
                v = rem_e.bit_length() - 1
                if rem == 0:
                    used_masks.add(mk)
                    return ("leaf", mk)
                nxt_avail = [u for u in avail_list if u != v]
                sub_take = solve(banned_mk, nxt_avail, rem - 1)
                assert sub_take is not None
                used_masks.add(mk)
                return ("branch", v, sub_take, ("leaf", mk))

        # 4. 不交活跃边打包剪枝 (pack)
        active_sorted = sorted(active, key=lambda m: (m & avail_mk).bit_count())
        pack_mks = []
        used_av = 0
        for mk in active_sorted:
            rm = mk & avail_mk
            if (rm & used_av) == 0:
                used_av |= rm
                pack_mks.append(mk)
                if len(pack_mks) > rem:
                    for pm in pack_mks:
                        used_masks.add(pm)
                    return ("pack", pack_mks)

        if rem == 0:
            return None

        # 5. 按加权度数选分支顶点 v
        scores = {u: 0 for u in avail_list}
        for mk in active_sorted:
            rm = mk & avail_mk
            sz = rm.bit_count()
            w = 8 if sz == 2 else (3 if sz == 3 else 1)
            tmp = rm
            while tmp:
                b = tmp & -tmp
                scores[b.bit_length() - 1] += w
                tmp ^= b
        v_star = max(avail_list, key=lambda u: scores[u])
        nxt_avail = [u for u in avail_list if u != v_star]
        t_take = solve(banned_mk, nxt_avail, rem - 1)
        assert t_take is not None
        t_skip = solve(banned_mk | (1 << v_star), nxt_avail, rem)
        assert t_skip is not None
        return ("branch", v_star, t_take, t_skip)

    tree = solve(0, list(range(n)), rem_init)
    assert tree is not None
    return tree, used_masks, mask_to_list


def extract_exact_integer_dual_lp(n: int, r: int, all_masks):
    """提取满载正整数缩放 LP 对偶分数匹配 A y == wScale * 1 (基大小 <= 29，纯 Fraction 精确高斯消元)！"""
    edge_list = sorted(all_masks)
    m = len(edge_list)
    A = np.zeros((n, m), dtype=np.float64)
    for j, mk in enumerate(edge_list):
        for i in range(n):
            if (mk >> i) & 1:
                A[i, j] = 1.0
    # HiGHS 顶点单纯形法求精确基解！
    res = linprog(np.zeros(m), A_eq=A, b_eq=np.ones(n), bounds=(0, None), method="highs-ds")
    assert res.success
    # 取正支撑列（若有退化用列选主元从 >0 或候选列补齐满秩基，直接用 Fraction RREF 求解非负有理特解！）
    pos_cols = [j for j in range(m) if res.x[j] > 1e-11]
    # 在 pos_cols 上用精确有理消元：先把多出的自由变量赋简单正有理近似，再由独立基列精确消掉残差！
    u_m, s_v, _ = np.linalg.svd(A[:, pos_cols], full_matrices=False)
    rk = int(np.sum(s_v > 1e-9))
    work = [[Fraction(int(A[r_i, pos_cols[c_i]])) for c_i in range(len(pos_cols))] for r_i in range(n)]
    indep_rows = []
    basis_cols = []
    used_c = [False] * len(pos_cols)
    for r_i in range(n):
        piv = -1
        for c_i in range(len(pos_cols)):
            if not used_c[c_i] and work[r_i][c_i] != 0:
                if piv == -1 or abs(work[r_i][c_i]) > abs(work[r_i][piv]):
                    piv = c_i
        if piv == -1:
            continue
        used_c[piv] = True
        indep_rows.append(r_i)
        basis_cols.append(piv)
        pv = work[r_i][piv]
        for c_i in range(len(pos_cols)):
            work[r_i][c_i] /= pv
        for r2 in range(n):
            if r2 != r_i and work[r2][piv] != 0:
                fac = work[r2][piv]
                for c_i in range(len(pos_cols)):
                    work[r2][c_i] -= fac * work[r_i][c_i]

    for denom_try in [10**6, 10**9, 10**12]:
        y_loc = [Fraction(max(1, int(round(res.x[pos_cols[c_i]] * denom_try))), denom_try) for c_i in range(len(pos_cols))]
        for bc in basis_cols:
            y_loc[bc] = Fraction(0)
        rhs_corr = [
            Fraction(1) - sum(Fraction(int(A[r_i, pos_cols[c_i]])) * y_loc[c_i] for c_i in range(len(pos_cols)))
            for r_i in indep_rows
        ]
        k_rk = len(basis_cols)
        aug = [
            [Fraction(int(A[indep_rows[ri], pos_cols[basis_cols[ci]]])) for ci in range(k_rk)] + [rhs_corr[ri]]
            for ri in range(k_rk)
        ]
        for col in range(k_rk):
            piv = next(ri for ri in range(col, k_rk) if aug[ri][col] != 0)
            aug[col], aug[piv] = aug[piv], aug[col]
            pv = aug[col][col]
            for j in range(col, k_rk + 1):
                aug[col][j] /= pv
            for ri in range(k_rk):
                if ri != col and aug[ri][col] != 0:
                    fac = aug[ri][col]
                    for j in range(col, k_rk + 1):
                        aug[ri][j] -= fac * aug[col][j]
        for idx_b, bc in enumerate(basis_cols):
            y_loc[bc] = aug[idx_b][k_rk]
        if all(v >= 0 for v in y_loc):
            # 验证全 n 行精确恒等于 1！
            ok_rows = all(
                sum(Fraction(int(A[ri, pos_cols[ci]])) * y_loc[ci] for ci in range(len(pos_cols))) == Fraction(1)
                for ri in range(n)
            )
            if ok_rows:
                lcm_w = 1
                for v in y_loc:
                    if v > 0:
                        lcm_w = (lcm_w * v.denominator) // math.gcd(lcm_w, v.denominator)
                weights = []
                for ci, v in enumerate(y_loc):
                    if v > 0:
                        weights.append((edge_list[pos_cols[ci]], int(v * lcm_w)))
                g_all = lcm_w
                for _, w in weights:
                    g_all = math.gcd(g_all, w)
                w_scale = lcm_w // g_all
                weights = [(mk, w // g_all) for mk, w in weights]
                # 终极整数断言
                for vi in range(n):
                    assert sum(w for mk, w in weights if (mk >> vi) & 1) == w_scale
                assert r * sum(w for _, w in weights) == n * w_scale
                return w_scale, weights
    raise RuntimeError("未能构造精确有理对偶匹配！")


def count_tree_nodes(t):
    if t[0] in ("leaf", "pack"):
        return 1
    return 1 + count_tree_nodes(t[2]) + count_tree_nodes(t[3])


def shrink_minimal_tau15_core(n: int, all_masks):
    """贪心删边：将 596 条 4-椭圆压缩为保持 τ >= 15 的极小不可约核心子族！"""
    sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "src"))
    from holy_grail_3d_ball_breaking_2 import exact_integer_hitting_set_bnb

    core = sorted(all_masks)
    # 按顶点覆盖冗余度高的边优先尝试删除
    freq = [0] * n
    for mk in core:
        for i in range(n):
            if (mk >> i) & 1:
                freq[i] += 1
    order_try = sorted(core, key=lambda mk: -sum(freq[i] for i in range(n) if (mk >> i) & 1))
    core_set = set(core)
    for mk in order_try:
        cand = core_set - {mk}
        tuples_c = [tuple(i for i in range(n) if (m >> i) & 1) for m in cand]
        tau_c, _, _ = exact_integer_hitting_set_bnb(n, tuples_c)
        if tau_c >= 15:
            core_set = cand
    return sorted(core_set)


def main(output):
    n, r = 29, 4
    wits = extract_integer_ellipse_witnesses(PTS_Z2_N29_R4, r)
    print(f"提取精确整数缩放 4-椭圆总数: {len(wits)}")
    core_masks = shrink_minimal_tau15_core(n, sorted(wits.keys()))
    print(f"贪心收缩后的极小 τ=15 核心椭圆数: {len(core_masks)}")
    tree, used_tree_mks, _ = build_lean_hitting_tree(n, core_masks, 14)
    mk_to_list = {mk: [i for i in range(n) if (mk >> i) & 1] for mk in wits}
    w_scale, dual_weights = extract_exact_integer_dual_lp(n, r, sorted(wits.keys()))
    dual_mks = {mk for mk, _ in dual_weights}
    needed_mks = sorted(used_tree_mks | dual_mks, key=lambda m: mk_to_list[m])

    # 计算 needed_mks 中所有见证椭圆的最大水平跨度 M_box！
    max_x_bound = max(abs(x) for x, _ in PTS_Z2_N29_R4)
    max_bit_len = 0
    for mk in needed_mks:
        A2, A1, B2, B1, C0 = wits[mk]
        max_bit_len = max(max_bit_len, max(abs(v).bit_length() for v in (A2, A1, B2, B1, C0)))
        disc = B2 * A1 * A1 + A2 * B1 * B1 - 4 * A2 * B2 * C0
        # 严格水平边界 x_max: (|A1| + sqrt(disc / B2)) / (2 * A2)
        num_bound = abs(A1) * B2 + math.isqrt(disc * B2) + B2
        den_bound = 2 * A2 * B2
        xb = num_bound // den_bound + 2
        if xb > max_x_bound:
            max_x_bound = xb

    # 取整洁的 10 的幂作为隔离板条 M_box
    m_box = 10 ** (len(str(max_x_bound)) + 1)
    # 逐条用纯整数不等式检验所有 needed_mks 椭圆严格限制在 |x| < m_box 内！
    for mk in needed_mks:
        A2, A1, B2, B1, C0 = wits[mk]
        disc = B2 * A1 * A1 + A2 * B1 * B1 - 4 * A2 * B2 * C0
        assert abs(A1) < 2 * A2 * m_box
        assert B2 * (2 * A2 * m_box - abs(A1)) ** 2 > disc

    print(
        f"HittingTree 节点总数 = {count_tree_nodes(tree)}, 引用椭圆数 = {len(used_tree_mks)}, "
        f"LP对偶支撑椭圆数 = {len(dual_weights)}, 合并极简 TraceBST 大小 = {len(needed_mks)}"
    )
    print(f"椭圆系数最大位宽 = {max_bit_len} bits, wScale 位宽 = {w_scale.bit_length()} bits, 严格水平隔离盒 M_box = {m_box}")

    # 生成平衡 BST 与 HittingTree 的 Lean 4 代码片段保存备查
    def render_bst(items):
        if not items:
            return ".empty"
        mid = len(items) // 2
        mk = items[mid]
        tr_str = "[" + ", ".join(str(v) for v in mk_to_list[mk]) + "]"
        A2, A1, B2, B1, C0 = wits[mk]
        b_str = f"({A2}, {A1}, {B2}, {B1}, {C0})"
        return f"(.node {tr_str} {b_str} {render_bst(items[:mid])} {render_bst(items[mid+1:])})"

    def render_tree(t):
        if t[0] == "leaf":
            tr_str = "[" + ", ".join(str(v) for v in mk_to_list[t[1]]) + "]"
            return f"(.leaf {tr_str})"
        if t[0] == "pack":
            trs_str = "[" + ", ".join("[" + ", ".join(str(v) for v in mk_to_list[m]) + "]" for m in t[1]) + "]"
            return f"(.pack {trs_str})"
        return f"(.branch {t[1]} {render_tree(t[2])} {render_tree(t[3])})"

    pts_str = "[" + ", ".join(f"({x}, {y})" for x, y in PTS_Z2_N29_R4) + "]"
    dual_str = "[" + ", ".join(
        f"([{', '.join(str(v) for v in mk_to_list[mk])}], {w})" for mk, w in dual_weights
    ) + "]"

    snippet = (
        f"def n29r4_elli_mbox : Int := {m_box}\n"
        f"def n29r4_elli_pts : List IntPt2 := {pts_str}\n"
        f"def n29r4_elli_wScale : Nat := {w_scale}\n"
        f"def n29r4_elli_dualWeights : List (List Nat × Nat) := {dual_str}\n"
        f"def n29r4_elli_bst : TraceBST := {render_bst(needed_mks)}\n"
        f"def n29r4_elli_tree : HittingTree := {render_tree(tree)}\n"
    )
    out_path = output
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(snippet)
    print(f"已导出 Lean 证书代码片段至 {out_path} (总字符数 = {len(snippet)})")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="生成独立的 Lean 证书文件")
    parser.add_argument("--output", type=Path, required=True, help="新输出文件的路径")
    args = parser.parse_args()
    if args.output.exists():
        parser.error("输出文件已存在，请指定一个新路径")
    main(args.output)
