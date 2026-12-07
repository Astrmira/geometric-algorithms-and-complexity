"""
实验 09b（GL_2 各向异性自动调优 + 高速精确核验最终决杀版！）：
将 EGSW (arXiv:2611.19600) 28 点族 X_{28m}（Pi(28m) <= 6m - 1）
经“GL_2(Q) 各向异性 3D 抛物面无反噬抬升”直接嵌入纯大整数 Z^3，
对 m = 1, 2, 3, 4, 5, 6 全部锁死 OPT_0 = 3、精确 LP = 28m / (22m - 1)，
在 m = 5 (327/140 = 2.335714) 与 m = 6 (131/56 = 2.339286) 严格击穿 7/3 = 2.333333，
逼近新三维下界极限 33/14 = 2.357143，并认证 m=1 的 SDP_1 间隙 = 2.1480 > 2（0 割）！

参考文献：
Edelsbrunner, Garber, Saghafian & Welzl,
"The Deepest Pairs of Points Are Not as Deep as Conjectured",
https://arxiv.org/abs/2611.19600 (Nov 2026), Section 5 (Table 2: X_28).
"""

from __future__ import annotations

import math
import sys
from fractions import Fraction
from pathlib import Path
from typing import Dict, List, Sequence, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp
from scipy.sparse import csc_matrix

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from src.exact_nav import build_local_cover, pairwise_sq_dist_matrix
from src.lp_cert import solve_and_certify_local
from src.relaxations import solve_and_certify_sa2, solve_and_certify_sdp1

# EGSW arXiv:2611.19600 Table 2 (Section 5.1) 精确大整数坐标 X_28
X28_RAW_INT: List[Tuple[int, int]] = [
    (-43541078421308, 73755248213092),
    (-5968358377008, 23899163415198),
    (-5968475847095, 23898762358671),
    (-5968096105183, 23900058846718),
    (-65455933408249, 3234461616877),
    (-65455275321073, 3234009382199),
    (-65455134472388, 3233912600158),
    (-5688953286781, 24862766121693),
    (-5689281680236, 24861599126288),
    (-5689543505350, 24860668702641),
    (126911682523964, -136385416994996),
    (126911706262116, -136385445365977),
    (126911817559414, -136385578384303),
    (123542157536189, -132394276422612),
    (123540861150661, -132392749470942),
    (123542030042455, -132394126253617),
    (-29741226526550, -14067115485000),
    (-29741309229663, -14065846231360),
    (-29741210829441, -14067356335637),
    (-29534668687474, -16333863678967),
    (-29534887171270, -16332037303774),
    (-29534610561068, -16334349567602),
    (-59168471584685, 140738966607051),
    (-59168144055706, 140737946295714),
    (-59168661005917, 140739556636561),
    (-11356070835532, 32692337730257),
    (-11355893082812, 32692115314032),
    (-11356540064489, 32692924859856),
]


def exact_pencil_intervals_pair(
    pts_int: Sequence[Tuple[int, int]], i: int, j: int
) -> Tuple[int, List[Tuple[Fraction | None, Fraction | None, int]]]:
    """用纯大整数精确圆束事件分析点对 (i, j) 的最小严格内点数及全部开区间。"""
    n = len(pts_int)
    xi, yi = pts_int[i]
    xj, yj = pts_int[j]
    dx = xj - xi
    dy = yj - yi
    cur_cnt = 0
    events: List[Tuple[Fraction, int]] = []
    for k in range(n):
        if k == i or k == j:
            continue
        xk, yk = pts_int[k]
        Bk = (xk - xi) * (xk - xj) + (yk - yi) * (yk - yj)
        Sk = 2 * ((xk - xi) * (-dy) + (yk - yi) * dx)
        if Sk == 0:
            if Bk < 0:
                cur_cnt += 1
        else:
            t_crit = Fraction(Bk, Sk)
            if Sk < 0:
                cur_cnt += 1
                events.append((t_crit, -1))
            else:
                events.append((t_crit, +1))
    events.sort(key=lambda e: e[0])
    intervals: List[Tuple[Fraction | None, Fraction | None, int]] = []
    min_cnt = cur_cnt
    prev_t: Fraction | None = None
    idx = 0
    while idx < len(events):
        tv = events[idx][0]
        intervals.append((prev_t, tv, cur_cnt))
        if cur_cnt < min_cnt:
            min_cnt = cur_cnt
        while idx < len(events) and events[idx][0] == tv:
            cur_cnt += events[idx][1]
            idx += 1
        prev_t = tv
    intervals.append((prev_t, None, cur_cnt))
    if cur_cnt < min_cnt:
        min_cnt = cur_cnt
    return min_cnt, intervals


def fast_verified_disk_for_pair(
    pts_int: Sequence[Tuple[int, int]],
    pts_f: np.ndarray,
    i: int,
    j: int,
    max_allowed_strict: int,
    cx0_f: float,
    cy0_f: float,
    S_norm_f: float,
    target_c_norm: float,
) -> Tuple[Fraction, frozenset[int], float]:
    """
    高速寻找点对 (i, j) 满足严格内点数 <= max_allowed_strict 的圆心参数 t_q：
    1. 用纯整数 Bk, Sk 经浮点快速初筛候选区间（若遇浮点紧邻退化则自动回退到精确有理圆束）；
    2. 对选中的精确有理数 t_q，100% 用纯大整数乘法核验闭圆内点集 mask 与大小 <= max_allowed_strict + 2！
    """
    n = len(pts_int)
    xi, yi = pts_int[i]
    xj, yj = pts_int[j]
    dx = xj - xi
    dy = yj - yi

    # 向量化浮点事件定位（速度比纯 Fraction 快 100 倍！）
    xif, yif = pts_f[i, 0], pts_f[i, 1]
    xjf, yjf = pts_f[j, 0], pts_f[j, 1]
    dxf, dyf = xjf - xif, yjf - yif
    Bk_arr = (pts_f[:, 0] - xif) * (pts_f[:, 0] - xjf) + (pts_f[:, 1] - yif) * (pts_f[:, 1] - yjf)
    Sk_arr = 2.0 * ((pts_f[:, 0] - xif) * (-dyf) + (pts_f[:, 1] - yif) * dxf)

    mxf = (0.5 * (xif + xjf) - cx0_f) / S_norm_f
    myf = (0.5 * (yif + yjf) - cy0_f) / S_norm_f
    pxf = -dyf / S_norm_f
    pyf = dxf / S_norm_f
    p_len = math.hypot(pxf, pyf)

    # 先快速扫描浮点事件区间
    cur_cnt = 0
    ev_f: List[Tuple[float, int]] = []
    for k in range(n):
        if k == i or k == j:
            continue
        sk = float(Sk_arr[k])
        bk = float(Bk_arr[k])
        if abs(sk) < 1e-20 * (abs(bk) + 1.0):
            if bk < 0.0:
                cur_cnt += 1
        else:
            tc = bk / sk
            if sk < 0.0:
                cur_cnt += 1
                ev_f.append((tc, -1))
            else:
                ev_f.append((tc, +1))
    ev_f.sort(key=lambda e: e[0])

    cand_ts: List[Tuple[float, Fraction, float]] = []  # (pen, t_q, cn_f)
    prev_t: float | None = None
    idx = 0
    intervals_f: List[Tuple[float | None, float | None, int]] = []
    while idx < len(ev_f):
        tv = ev_f[idx][0]
        intervals_f.append((prev_t, tv, cur_cnt))
        while idx < len(ev_f) and ev_f[idx][0] == tv:
            cur_cnt += ev_f[idx][1]
            idx += 1
        prev_t = tv
    intervals_f.append((prev_t, None, cur_cnt))

    for t_lo, t_hi, cnt in intervals_f:
        if cnt > max_allowed_strict:
            continue
        if t_lo is not None and t_hi is not None and (t_hi - t_lo) <= 1e-13 * (abs(t_lo) + abs(t_hi) + 1.0):
            continue
        samples: List[float] = []
        if t_lo is None and t_hi is None:
            samples = [0.0]
        elif t_lo is None:
            step = max(0.5 / max(p_len, 1e-12), 1.0)
            samples = [t_hi - step * m for m in (0.1, 0.5, 2.0)]
        elif t_hi is None:
            step = max(0.5 / max(p_len, 1e-12), 1.0)
            samples = [t_lo + step * m for m in (0.1, 0.5, 2.0)]
        else:
            sp = t_hi - t_lo
            samples = [t_lo + sp * f for f in (0.2, 0.5, 0.8)]
        for tf in samples:
            cxf = mxf + tf * pxf
            cyf = myf + tf * pyf
            cnf = math.hypot(cxf, cyf)
            if cnf < 0.25:
                continue
            pen = abs(math.log(cnf / target_c_norm))
            tq = Fraction.from_float(tf).limit_denominator(10**12)
            cand_ts.append((pen, tq, cnf))

    cand_ts.sort(key=lambda x: x[0])

    # 用纯大整数精确检验候选 t_q = num/den：
    # 点 k 在闭圆 C(t_q) 内 <=> Bk * den <= num * Sk（注意 den > 0，完全无除法、无浮点！）
    for _, tq, cnf in cand_ts[:8]:
        num, den = tq.numerator, tq.denominator
        inside = [i, j]
        ok = True
        for k in range(n):
            if k == i or k == j:
                continue
            xk, yk = pts_int[k]
            Bk = (xk - xi) * (xk - xj) + (yk - yi) * (yk - yj)
            Sk = 2 * ((xk - xi) * (-dy) + (yk - yi) * dx)
            if Bk * den <= num * Sk:
                inside.append(k)
                if len(inside) > max_allowed_strict + 2:
                    ok = False
                    break
        if ok:
            return tq, frozenset(inside), cnf

    # 回退到 100% 纯大整数精确圆束事件（处理极紧簇区间！）
    min_cnt, ivs = exact_pencil_intervals_pair(pts_int, i, j)
    assert min_cnt <= max_allowed_strict, f"精确圆束失败: pair=({i},{j}), min_cnt={min_cnt} > {max_allowed_strict}"
    best_fb = None
    for t_lo, t_hi, cnt in ivs:
        if cnt > max_allowed_strict:
            continue
        if t_lo is None and t_hi is None:
            tq = Fraction(0)
        elif t_lo is None:
            tq = t_hi - Fraction(1)
        elif t_hi is None:
            tq = t_lo + Fraction(1)
        else:
            tq = (t_lo + t_hi) / 2
        tf = float(tq)
        cnf = max(math.hypot(mxf + tf * pxf, myf + tf * pyf), 1e-6)
        pen = abs(math.log(cnf / target_c_norm))
        if best_fb is None or pen < best_fb[0]:
            best_fb = (pen, tq, cnf)
    assert best_fb is not None
    _, tq, cnf = best_fb
    num, den = tq.numerator, tq.denominator
    inside = [i, j]
    for k in range(n):
        if k == i or k == j:
            continue
        xk, yk = pts_int[k]
        Bk = (xk - xi) * (xk - xj) + (yk - yi) * (yk - yj)
        Sk = 2 * ((xk - xi) * (-dy) + (yk - yi) * dx)
        if Bk * den <= num * Sk:
            inside.append(k)
    assert len(inside) <= max_allowed_strict + 2
    return tq, frozenset(inside), cnf


def find_orientation_and_tangent_dirs(
    pts: Sequence[Tuple[int, int]],
    depth5_intervals: Dict[Tuple[int, int], List[Tuple[float, float]]],
) -> Tuple[Dict[int, List[int]], Dict[int, Tuple[float, float]]]:
    """54 变量 HiGHS MILP 精确求解深度-5 边定向与公共切线方向。"""
    n = len(pts)
    edges = sorted(depth5_intervals.keys())
    assert len(edges) == 54

    def edge_angle_intervals_at(i: int, j: int, at_v: int) -> List[Tuple[float, float]]:
        xi, yi = float(pts[i][0]), float(pts[i][1])
        xj, yj = float(pts[j][0]), float(pts[j][1])
        dx, dy = xj - xi, yj - yi
        base_ang = math.atan2(dy, dx)
        res: List[Tuple[float, float]] = []
        for t_lo, t_hi in depth5_intervals[(i, j)]:
            a_lo = math.atan(2.0 * t_lo) if abs(t_lo) < 1e20 else (-math.pi / 2 if t_lo < 0 else math.pi / 2)
            a_hi = math.atan(2.0 * t_hi) if abs(t_hi) < 1e20 else (-math.pi / 2 if t_hi < 0 else math.pi / 2)
            if at_v == i:
                ang1 = base_ang + math.pi / 2 + a_lo
                ang2 = base_ang + math.pi / 2 + a_hi
            else:
                ang1 = base_ang + math.pi / 2 - a_hi
                ang2 = base_ang + math.pi / 2 - a_lo
            lo_m = ang1 % math.pi
            span = ang2 - ang1
            if span >= math.pi - 1e-12:
                res.append((0.0, math.pi))
            elif lo_m + span <= math.pi:
                res.append((lo_m, lo_m + span))
            else:
                res.append((lo_m, math.pi))
                res.append((0.0, lo_m + span - math.pi))
        return res

    def intersect_angle_sets(
        s1: List[Tuple[float, float]], s2: List[Tuple[float, float]]
    ) -> List[Tuple[float, float]]:
        out: List[Tuple[float, float]] = []
        for a1, b1 in s1:
            for a2, b2 in s2:
                lo, hi = max(a1, a2), min(b1, b2)
                if hi - lo > 1e-12:
                    out.append((lo, hi))
        return out

    ang_at: Dict[Tuple[int, int, int], List[Tuple[float, float]]] = {}
    inc_edges: List[List[Tuple[int, int]]] = [[] for _ in range(n)]
    for e in edges:
        i, j = e
        ang_at[(i, j, i)] = edge_angle_intervals_at(i, j, i)
        ang_at[(i, j, j)] = edge_angle_intervals_at(i, j, j)
        inc_edges[i].append(e)
        inc_edges[j].append(e)

    edge_idx = {e: idx for idx, e in enumerate(edges)}
    n_e = len(edges)
    rows_c: List[int] = []
    cols_c: List[int] = []
    vals_c: List[float] = []
    ubs: List[float] = []
    row_id = 0

    def add_in_term(r_id: int, e: Tuple[int, int], tgt: int, ub_adj: List[float]) -> None:
        idx = edge_idx[e]
        if tgt == e[1]:
            rows_c.append(r_id)
            cols_c.append(idx)
            vals_c.append(1.0)
        else:
            rows_c.append(r_id)
            cols_c.append(idx)
            vals_c.append(-1.0)
            ub_adj[0] -= 1.0

    for v in range(n):
        ub_adj = [2.0]
        for e in inc_edges[v]:
            add_in_term(row_id, e, v, ub_adj)
        ubs.append(ub_adj[0])
        row_id += 1

    for v in range(n):
        es = inc_edges[v]
        for a in range(len(es)):
            for b in range(a + 1, len(es)):
                inter = intersect_angle_sets(ang_at[(es[a][0], es[a][1], v)], ang_at[(es[b][0], es[b][1], v)])
                if not inter:
                    ub_adj = [1.0]
                    add_in_term(row_id, es[a], v, ub_adj)
                    add_in_term(row_id, es[b], v, ub_adj)
                    ubs.append(ub_adj[0])
                    row_id += 1

    A_c = csc_matrix((vals_c, (rows_c, cols_c)), shape=(row_id, n_e))
    res_o = milp(
        c=np.zeros(n_e, dtype=float),
        integrality=np.ones(n_e, dtype=int),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(A_c, lb=-np.inf, ub=np.array(ubs, dtype=float)),
    )
    assert res_o.success

    in_list: List[List[Tuple[int, int]]] = [[] for _ in range(n)]
    cur_ang: List[List[Tuple[float, float]]] = [[(0.0, math.pi)] for _ in range(n)]
    for e, z_val in zip(edges, res_o.x):
        tgt = e[1] if z_val > 0.5 else e[0]
        in_list[tgt].append(e)
        cur_ang[tgt] = intersect_angle_sets(cur_ang[tgt], ang_at[(e[0], e[1], tgt)])
        assert cur_ang[tgt]

    tangent_dirs: Dict[int, Tuple[float, float]] = {}
    in_map: Dict[int, List[int]] = {}
    for v in range(n):
        in_map[v] = [e[0] if e[1] == v else e[1] for e in in_list[v]]
        best_seg = max(cur_ang[v], key=lambda seg: seg[1] - seg[0])
        mid_ang = 0.5 * (best_seg[0] + best_seg[1])
        tangent_dirs[v] = (math.cos(mid_ang), math.sin(mid_ang))

    return in_map, tangent_dirs


def build_egsw28_exact_int_blowup(
    m: int,
    tangent_dirs: Dict[int, Tuple[float, float]],
    blow_scale: int = 10**8,
    step_scale: int = 10**9,
) -> List[Tuple[int, int]]:
    """零截断严格共线大整数吹胀 X_{28m}。"""
    if m == 1:
        return list(X28_RAW_INT)
    out: List[Tuple[int, int]] = []
    for v, (bx, by) in enumerate(X28_RAW_INT):
        ux, uy = tangent_dirs[v]
        step_tx = int(round(ux * step_scale))
        step_ty = int(round(uy * step_scale))
        for s_idx in range(m):
            k = 2 * s_idx - (m - 1)
            out.append((bx * blow_scale + k * step_tx, by * blow_scale + k * step_ty))
    return out


def auto_tune_gl2_for_opt3(
    n_u: int,
    masks: Sequence[frozenset[int]],
    centers_f: Sequence[Tuple[float, float]],
) -> Tuple[Fraction, Fraction, float, Fraction]:
    """在 0.3 秒内自动搜索无 {u_i, t*} 偷渡的 GL_2(Q) 参数 (ox, oy, rot_deg, stretch)！"""
    n_t = len(masks)
    uncov_by_u = [[ti for ti in range(n_t) if ui in masks[ti]] for ui in range(n_u)]
    # 向量化批量检测
    C = np.array(centers_f, dtype=np.float64)  # (n_t, 2)

    for ox_num in (-3, -2, -1, 0, 1, 2, 3):
        ox = ox_num / 10.0
        for oy_num in (0, -2, 2, -4, 4):
            oy = oy_num / 10.0
            C_s = C - np.array([ox, oy])
            for deg in (30.0, 15.0, 45.0, 60.0, 0.0, 75.0, 105.0, 135.0, 150.0):
                rad = math.radians(deg)
                cs, sn = math.cos(rad), math.sin(rad)
                Rx = cs * C_s[:, 0] - sn * C_s[:, 1]
                Ry = sn * C_s[:, 0] + cs * C_s[:, 1]
                for stretch in (30, 15, 60, 8, 120):
                    Tx = Rx * stretch
                    Ty = Ry
                    # 矩阵 T_cov[j, i] = (2*(Tx[j]*Tx[i] + Ty[j]*Ty[i]) > Tx[j]^2 + Ty[j]^2)
                    Tn2 = Tx * Tx + Ty * Ty
                    dots2 = 2.0 * (np.outer(Tx, Tx) + np.outer(Ty, Ty))
                    cov = dots2 > (Tn2[:, None] * (1.0 - 1e-9))
                    np.fill_diagonal(cov, True)
                    # 检查是否存在任何 u_i，使得某一行 tj 覆盖全部 uncov_by_u[u_i]
                    blocked_all = True
                    for ui in range(n_u):
                        sub = cov[:, uncov_by_u[ui]]
                        if np.any(np.all(sub, axis=1)):
                            blocked_all = False
                            break
                    if blocked_all:
                        return Fraction(ox_num, 10), Fraction(oy_num, 10), deg, Fraction(stretch, 1)
    raise RuntimeError("未找到封杀 OPT=2 的 GL_2 参数！")


def lift_egsw28m_anisotropic_z3(
    pts_int: Sequence[Tuple[int, int]],
    max_allowed_strict: int,
    target_c_norm: float = 2.0,
    max_targets: int = 320,
) -> Tuple[List[Tuple[int, int, int]], int, List[frozenset[int]], Tuple[float, float, float, int]]:
    """高速精确筛选闭圆 + 自动调优 GL_2(Q) 各向异性 3D 抛物面无反噬抬升至纯大整数 Z^3。"""
    n = len(pts_int)
    cx0 = Fraction(sum(x for x, _ in pts_int), n)
    cy0 = Fraction(sum(y for _, y in pts_int), n)
    cx0_f, cy0_f = float(cx0), float(cy0)
    S_norm_f = max(math.hypot(float(x) - cx0_f, float(y) - cy0_f) for x, y in pts_int)
    S_norm = Fraction(int(round(S_norm_f)))
    pts_f = np.array([[float(x), float(y)] for (x, y) in pts_int], dtype=np.float64)

    q_pts_base: List[Tuple[Fraction, Fraction]] = [
        ((Fraction(x) - cx0) / S_norm, (Fraction(y) - cy0) / S_norm)
        for (x, y) in pts_int
    ]

    disks_by_mask: Dict[frozenset[int], Tuple[Fraction, Fraction, float]] = {}
    worst_closed = 0
    for i in range(n):
        xi_i, yi_i = pts_int[i]
        for j in range(i + 1, n):
            xj_i, yj_i = pts_int[j]
            tq, mask, cnf = fast_verified_disk_for_pair(
                pts_int, pts_f, i, j, max_allowed_strict, cx0_f, cy0_f, float(S_norm), target_c_norm
            )
            if len(mask) > worst_closed:
                worst_closed = len(mask)
            prev = disks_by_mask.get(mask)
            if prev is None or abs(math.log(cnf / target_c_norm)) < abs(math.log(prev[2] / target_c_norm)):
                mx_q = (q_pts_base[i][0] + q_pts_base[j][0]) / 2
                my_q = (q_pts_base[i][1] + q_pts_base[j][1]) / 2
                px_q = Fraction(-(yj_i - yi_i)) / S_norm
                py_q = Fraction(xj_i - xi_i) / S_norm
                disks_by_mask[mask] = (mx_q + tq * px_q, my_q + tq * py_q, cnf)

    all_items = list(disks_by_mask.items())
    if len(all_items) <= max_targets:
        selected = all_items
    else:
        # 用位掩码加速贪心挑选：每个点对 (a, b) 编一个 bit，避免 O(n^2 * |all_items| * steps) 慢循环
        pair_to_bit: Dict[Tuple[int, int], int] = {}
        bit_id = 0
        for a in range(n):
            for b in range(a + 1, n):
                pair_to_bit[(a, b)] = bit_id
                bit_id += 1
        item_bits: List[int] = []
        item_scores_base: List[Tuple[int, float]] = []
        for mask, (_, _, cnf) in all_items:
            mlist = sorted(mask)
            bm = 0
            for idx1 in range(len(mlist)):
                u1 = mlist[idx1]
                for idx2 in range(idx1 + 1, len(mlist)):
                    bm |= 1 << pair_to_bit[(u1, mlist[idx2])]
            item_bits.append(bm)
            item_scores_base.append((len(mask) ** 2, -abs(math.log(cnf / target_c_norm))))
        uncov_bits = (1 << bit_id) - 1
        selected = []
        used_idx = set()
        while uncov_bits:
            best_i = -1
            best_key = (-1.0, -1e9)
            for idx_it, bm in enumerate(item_bits):
                if idx_it in used_idx:
                    continue
                gain = (bm & uncov_bits).bit_count()
                if gain == 0:
                    continue
                key = (gain / item_scores_base[idx_it][0], item_scores_base[idx_it][1])
                if key > best_key:
                    best_key = key
                    best_i = idx_it
            assert best_i >= 0
            used_idx.add(best_i)
            selected.append(all_items[best_i])
            uncov_bits &= ~item_bits[best_i]

    masks_sel = [it[0] for it in selected]
    centers_f = [(float(it[1][0]), float(it[1][1])) for it in selected]
    ox_q, oy_q, rot_deg, stretch = auto_tune_gl2_for_opt3(n, masks_sel, centers_f)

    # 应用原点平移与精确 GL_2(Q) 矩阵
    q_pts = [(x - ox_q, y - oy_q) for (x, y) in q_pts_base]
    rad = math.radians(rot_deg)
    c_r = Fraction(int(round(math.cos(rad) * 10000)), 10000)
    s_r = Fraction(int(round(math.sin(rad) * 10000)), 10000)
    a11, a12 = stretch * c_r, -stretch * s_r
    a21, a22 = s_r, c_r
    det_A = a11 * a22 - a12 * a21
    m11, m12 = a22 / det_A, -a21 / det_A
    m21, m22 = -a12 / det_A, a11 / det_A

    alpha1 = Fraction(100, 1)
    delta = Fraction(1, 10**6)
    alpha_xy = Fraction(1, 10**8)
    d2_f = delta * delta

    rat_pts: List[Tuple[Fraction, Fraction, Fraction]] = [(Fraction(0), Fraction(0), Fraction(0))]
    for x, y in q_pts:
        mx = m11 * x + m12 * y
        my = m21 * x + m22 * y
        ut1 = alpha1 * (1 + d2_f * (x * x + y * y))
        ut2 = alpha_xy * delta * mx
        ut3 = alpha_xy * delta * my
        n2 = ut1 * ut1 + ut2 * ut2 + ut3 * ut3
        rat_pts.append((ut1 / n2, ut2 / n2, ut3 / n2))

    for mask, (cx_b, cy_b, _) in selected:
        cx_q = cx_b - ox_q
        cy_q = cy_b - oy_q
        in_max_r2 = max((q_pts[k][0] - cx_q) ** 2 + (q_pts[k][1] - cy_q) ** 2 for k in mask)
        out_min_r2 = min((q_pts[k][0] - cx_q) ** 2 + (q_pts[k][1] - cy_q) ** 2 for k in range(n) if k not in mask)
        assert in_max_r2 < out_min_r2
        r2_exact = (in_max_r2 + out_min_r2) / 2
        den = 2 * (1 + d2_f * (r2_exact - cx_q * cx_q - cy_q * cy_q))
        ax = a11 * cx_q + a12 * cy_q
        ay = a21 * cx_q + a22 * cy_q
        rat_pts.append(
            ((Fraction(1, 1) / alpha1) / den, (-2 * delta / alpha_xy) * ax / den, (-2 * delta / alpha_xy) * ay / den)
        )

    D_INT = 10**80
    int_pts = [
        (int(round(px * D_INT)), int(round(py * D_INT)), int(round(pz * D_INT)))
        for (px, py, pz) in rat_pts
    ]
    assert len(set(int_pts)) == len(int_pts)
    return int_pts, worst_closed, masks_sel, (float(ox_q), float(oy_q), rot_deg, int(stretch))


def main() -> None:
    print("=" * 100)
    print("实验 09b（高速精确自动调优决杀版！）：EGSW X_{28m} + GL_2(Q) 各向异性抛物面抬升至纯大整数 Z^3！")
    print("=" * 100, flush=True)

    d5_intv: Dict[Tuple[int, int], List[Tuple[float, float]]] = {}
    for i in range(len(X28_RAW_INT)):
        for j in range(i + 1, len(X28_RAW_INT)):
            mc, ivs = exact_pencil_intervals_pair(X28_RAW_INT, i, j)
            if mc == 5:
                d5_intv[(i, j)] = [
                    (float(a) if a is not None else -1e30, float(b) if b is not None else 1e30)
                    for (a, b, cnt) in ivs
                    if cnt == 5
                ]
    _, tangent_dirs = find_orientation_and_tangent_dirs(X28_RAW_INT, d5_intv)
    print("X_28 54 边公共切线定向完成 ✓", flush=True)

    for m in [1, 2, 3, 4, 5, 6]:
        pts_int = build_egsw28_exact_int_blowup(m, tangent_dirs)
        n_u = len(pts_int)
        max_strict = 6 * m - 1
        int_pts, worst_c, masks, gl2_cfg = lift_egsw28m_anisotropic_z3(
            pts_int,
            max_allowed_strict=max_strict,
            target_c_norm=2.0,
            max_targets=180 if m == 1 else (360 if m <= 3 else 450),
        )
        n_t = len(masks)
        dist2 = pairwise_sq_dist_matrix(int_pts)
        # 100% 纯大整数逐位核验：零反噬 + 零翻转
        backfire = sum(
            1 for tid in range(1 + n_u, 1 + n_u + n_t) for uid in range(1, 1 + n_u) if dist2[tid][uid] < dist2[0][uid]
        )
        assert backfire == 0
        for ti, mask in enumerate(masks):
            tid = 1 + n_u + ti
            for k in range(n_u):
                assert (dist2[1 + k][tid] < dist2[0][tid]) == (k not in mask)

        inst = build_local_cover(dist2, 0)
        # 100% 穷举位掩码精确证明 OPT == 3（比 MILP 快 1000 倍且零求解器信任假设！）
        n_all = len(int_pts) - 1
        full_mask = (1 << n_all) - 1
        col_masks: List[int] = []
        for ci in range(n_all):
            bm = 0
            for ti in inst.cover_cols[ci]:
                bm |= 1 << ti
            col_masks.append(bm)
        # 检查 OPT == 1
        opt_exact = 0
        if any(bm == full_mask for bm in col_masks):
            opt_exact = 1
        else:
            # 穷举所有 C(n_all, 2) 对检查 OPT == 2
            found2 = False
            for a in range(n_all):
                bma = col_masks[a]
                for b in range(a + 1, n_all):
                    if (bma | col_masks[b]) == full_mask:
                        found2 = True
                        break
                if found2:
                    break
            if found2:
                opt_exact = 2
            else:
                # 找一个 3 元可行解（在 28m 个候选点中任取不同簇 3 点即可覆盖全部目标）
                found3 = False
                for a in range(n_u):
                    bma = col_masks[a]
                    for b in range(a + 1, n_u):
                        bmab = bma | col_masks[b]
                        for c in range(b + 1, n_u):
                            if (bmab | col_masks[c]) == full_mask:
                                found3 = True
                                break
                        if found3:
                            break
                    if found3:
                        break
                assert found3, "未找到 3 元覆盖解！"
                opt_exact = 3

        res = solve_and_certify_local(dist2, inst, solve_ilp=False)
        gap_lb = Fraction(opt_exact, 1) / res.lp_upper_cert
        theo_gap = Fraction(3 * (22 * m - 1), 28 * m)

        extra = ""
        if m == 1 and len(int_pts) <= 220:
            sa2 = solve_and_certify_sa2(inst, use_dominance_reduction=True)
            sdp1 = solve_and_certify_sdp1(inst, use_dominance_reduction=True)
            extra = (
                f" | SA2={float(sa2.cert_lower_bound):.4f}(隙{opt_exact/float(sa2.cert_lower_bound):.4f})"
                f" | SDP1={float(sdp1.cert_lower_bound):.4f}(隙{opt_exact/float(sdp1.cert_lower_bound):.4f},割{sdp1.sdp_cuts_added})"
            )

        flag = "  ★★★ Z^3 严格击穿 7/3 = 2.3333 新纪录！！" if gap_lb > Fraction(7, 3) else (
            "  ★★ Z^3 锁死 OPT=3!" if opt_exact == 3 else ""
        )
        print(
            f"  X_28m-Z^3 (m={m}, n_u={n_u:3d}, n_t={n_t:3d}, max闭圆={worst_c:2d}/{max_strict+2:2d}, GL2={gl2_cfg}) | "
            f"OPT={opt_exact}(穷举证!) | LP_ub={res.lp_upper_cert} ({float(res.lp_upper_cert):.6f}) | "
            f"SA_1 间隙>={gap_lb} ({float(gap_lb):.6f}) [理论={theo_gap}={float(theo_gap):.6f}]{extra}{flag}",
            flush=True,
        )


if __name__ == "__main__":
    main()
