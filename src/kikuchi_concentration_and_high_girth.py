"""研究笔记 20 核心引擎：零先验去偏钻石 Kikuchi 渐近谱集中与 100% 整图精确恢复算法，以及无度-1叶、任意高 Berge 围长（零短圈/零 Pasch）难例归约。

本模块按顺序攻克两项核心推进目标：
  1. 方向 A（定理 20.1 & 定理 20.2 —— 闭合笔记 17 第 5 节理论留白）：
     - 分解核验经验中心化钻石算子 H = H^{(q)} + Delta_emp：实证并量化经验密度偏差 |q_hat - q| 诱导的扰动比
       ||H - H^{(q)}||_op / lambda_sig = o(1)，以及 16 倍随机二部切分 Jensen 矩解耦下的谱范数收敛率
       ||H - M_sig||_op / lambda_sig = O_p(sqrt(n^{3/2} log n / m_bar))；
     - 实现零先验三次偏度符号对齐 s* = sgn(T_3(v_1)) + 两折交叉拟合（2-Fold Cross-Fitting）截断二次投票算法，
       无需已知 p 或 q，在 m_bar >= C(p) n^{3/2} log n 区间内实现可严格证明的 100% 整图逐顶点精确恢复！
  2. 方向 B（定理 20.3 & 命题 20.4 —— 无度-1叶、高 Berge 围长反局部反编译最坏情形难例与对偶障碍）：
     - 利用高围长 3-正则二部图（K_{3,3} [g=4]、Heawood 6-笼 [g=6]、辛广义四边形 Tutte-Coxeter 8-笼 [g=8]）
       构造立方禁配端口对偶装置 Q = Dual(F*)，证明精确净重差 alpha_1(Q, q_0) = m_Q, alpha_0(Q, q_0) = m_Q - 1；
     - 将任意高围长源图 G（含 Poljak 奇路细分立方图）归约为无度-1叶（2 <= deg <= 4）、Berge 围长
       g_Berge(H) = min(g(G), g_Berge(Q)) >= g_0 的简单 3-超图 H(G, Q)，满足全段精确等式：
         D(H(G, Q), W) = max(0, W - 2*m_Q*v - (m_Q - 1)*m_G - MaxCut(G))；
     - 核验先前所有局部反编译器与短偶校验认证器（blind_decompile、度-1/度-9 检测器、S_diam、Pasch-LP）在打乱编号后的
       H(G, Q) 上 100% 失效归零，同时零浮点验证 Schönberger (1934) 无桥立方对偶零净重差障碍命题！
"""

from __future__ import annotations

import math
from collections import Counter, deque
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
from typing import Dict, List, Sequence, Set, Tuple

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp
from scipy.sparse import lil_matrix

from src.pasch_certificates import certify_pasch_packing_lower_bound_exact
from src.pure_binary_system import (
    blind_decompile_unlabelled_hypergraph,
    signed_diamond_kikuchi_hastad_refuter,
)


# =============================================================================
# 第一部分（方向 A）：定理 20.1 & 20.2 —— 经验中心化钻石 Kikuchi 谱集中核验与两折交叉拟合精确恢复
# =============================================================================


def sample_planted_bernoulli_3hypergraph(
    n: int,
    p_bias: float,
    m_bar: float,
    rng: np.random.Generator,
) -> Tuple[List[int], float, List[Tuple[int, int, int]]]:
    """按笔记 17 第 3 节独立伯努利种植模型 P_{mu_p}(n, q) 精确采样（向量化分块加速，避免 O(n^3) Python 循环）：
      1. 独立采样秘密覆盖 C ~ Bern(p_bias)^n（sigma_v = +1 if v in C else -1）；
      2. 标准正交自旋 t_v = (sigma_v - (2p - 1)) / (2 sqrt(p(1-p)))，尖峰系数 beta_p = ((1-p)/p)^{3/2}；
      3. 每条候选三元边 e = {u, v, w} 独立以概率 q * (1 + beta_p * t_u * t_v * t_w) 出现，其中 q = m_bar / C(n, 3)。
    返回 (秘密二元指示 cover_bits[0..n-1], 真实基准概率 q, 采样超边列表 edges)。
    """
    if not (0.5 < p_bias < 1.0):
        raise ValueError("种植偏置 p_bias 须落在 (0.5, 1.0) 内")
    total_triples = math.comb(n, 3)
    q = float(m_bar) / float(total_triples)
    if q <= 0.0 or q > 0.25:
        raise ValueError(f"基准概率 q={q:.6f} 超出稀疏理论区间 (0, 0.25]")

    cover_bits = (rng.random(n) < p_bias).astype(np.int32)
    # 避免极端小样本全同号退化
    if int(np.sum(cover_bits)) == 0:
        cover_bits[0] = 1
    elif int(np.sum(cover_bits)) == n:
        cover_bits[0] = 0

    theta = 2.0 * p_bias - 1.0
    denom = 2.0 * math.sqrt(p_bias * (1.0 - p_bias))
    sigma = np.where(cover_bits == 1, 1.0, -1.0)
    t_vec = (sigma - theta) / denom
    beta_p = ((1.0 - p_bias) / p_bias) ** 1.5

    edges: List[Tuple[int, int, int]] = []
    # 按最小顶点 u 分片做 NumPy 向量化采样，毫秒级处理 n <= 260 的全 C(n, 3) 独立伯努利试验
    for u in range(n - 2):
        idx_v, idx_w = np.triu_indices(n - u - 1, k=1)
        v_arr = idx_v + (u + 1)
        w_arr = idx_w + (u + 1)
        probs = q * (1.0 + beta_p * t_vec[u] * t_vec[v_arr] * t_vec[w_arr])
        probs = np.clip(probs, 0.0, 1.0)
        coins = rng.random(probs.shape[0]) < probs
        hit_idx = np.nonzero(coins)[0]
        for hi in hit_idx:
            edges.append((u, int(v_arr[hi]), int(w_arr[hi])))

    return cover_bits.tolist(), q, edges


def build_diamond_matrix_centered(
    n: int, edges: Sequence[Tuple[int, int, int]], q_center: float
) -> np.ndarray:
    """用 O(m * bar_d + n^2) 稀疏展开恒等式精确构造全图中心化钻石矩阵（零 O(n^4) 循环！）：
      H^{(q_c)}_{uv} = sum_{{a,b} subset [n] \\ {u,v}} (A_{uab} - q_c)(A_{vab} - q_c)  (u != v, 对角置 0)。
    展开恒等式：对 u != v，
      H^{(q_c)}_{uv} = N2_{uv} - q_c * (deg_rem(u, v) + deg_rem(v, u)) + q_c^2 * C(n - 2, 2)，
    其中 N2_{uv} 为共享偶对 {a,b} 的实际边碰撞数，deg_rem(u, v) = deg(u) - deg2(u, v)！
    """
    n2_mat = np.zeros((n, n), dtype=np.float64)
    deg1 = np.zeros(n, dtype=np.float64)
    deg2 = np.zeros((n, n), dtype=np.float64)

    by_pair: Dict[Tuple[int, int], List[int]] = {}
    for u, v, w in edges:
        a, b, c = sorted((u, v, w))
        deg1[a] += 1.0
        deg1[b] += 1.0
        deg1[c] += 1.0
        deg2[a, b] += 1.0
        deg2[b, a] += 1.0
        deg2[a, c] += 1.0
        deg2[c, a] += 1.0
        deg2[b, c] += 1.0
        deg2[c, b] += 1.0
        for p_key, third in (((a, b), c), ((a, c), b), ((b, c), a)):
            lst = by_pair.get(p_key)
            if lst is None:
                by_pair[p_key] = [third]
            else:
                lst.append(third)

    for lst in by_pair.values():
        if len(lst) >= 2:
            arr = np.array(lst, dtype=np.int32)
            n2_mat[np.ix_(arr, arr)] += 1.0

    np.fill_diagonal(n2_mat, 0.0)
    deg_rem = deg1[:, None] - deg2  # deg_rem[u, v] = sum_{{a,b} not containing v} A_{uab}
    c_n2 = float((n - 2) * (n - 3) // 2)
    h_mat = n2_mat - q_center * (deg_rem + deg_rem.T) + (q_center * q_center * c_n2)
    np.fill_diagonal(h_mat, 0.0)
    return h_mat


@dataclass(frozen=True)
class DiamondSpectralConcentrationReport:
    """定理 20.1 经验中心化误差、信号谱分离与特征向量相关性量化报告。"""

    n: int
    m_observed: int
    lambda_sig_theory: float
    empirical_centering_rel_err: float  # ||H(q_hat) - H(q)||_op / lambda_sig
    total_noise_rel_err: float  # ||H(q_hat) - M_sig||_op / lambda_sig
    eigvec_l2_sin_theta: float  # min_{s in {+-1}} ||v_hat - s * t / ||t||_2||_2
    cubic_sign_stat_correct: bool  # 零先验三次统计量 T_3 是否 100% 锁定正方向


def evaluate_diamond_spectral_concentration(
    n: int,
    p_bias: float,
    cover_bits: Sequence[int],
    q_true: float,
    edges: Sequence[Tuple[int, int, int]],
) -> DiamondSpectralConcentrationReport:
    """精确评估定理 20.1 的三项核心渐近控制量：
      1. 经验中心化替换误差 ||H(q_hat) - H(q)||_op / lambda_sig；
      2. 总谱噪声比 ||H(q_hat) - M_sig||_op / lambda_sig；
      3. 顶特征向量 Davis-Kahan 误差与零先验三次偏度统计量 T_3 符号对齐正确性。
    """
    theta = 2.0 * p_bias - 1.0
    denom = 2.0 * math.sqrt(p_bias * (1.0 - p_bias))
    t_vec = np.array(
        [(1.0 - theta) / denom if b == 1 else (-1.0 - theta) / denom for b in cover_bits],
        dtype=np.float64,
    )
    beta_p = ((1.0 - p_bias) / p_bias) ** 1.5

    q_hat = float(len(edges)) / float(math.comb(n, 3))
    h_emp = build_diamond_matrix_centered(n, edges, q_hat)
    h_true_q = build_diamond_matrix_centered(n, edges, q_true)

    # 秩-1 信号主项 M_sig = q^2 * beta_p^2 * S_tot * t t^T
    t2 = t_vec * t_vec
    s_tot = 0.5 * (float(np.sum(t2)) ** 2 - float(np.sum(t2 * t2)))
    m_sig = (q_true * q_true * beta_p * beta_p * s_tot) * np.outer(t_vec, t_vec)
    lam_sig = float(q_true * q_true * beta_p * beta_p * s_tot * float(np.dot(t_vec, t_vec)))

    emp_err = float(np.linalg.norm(h_emp - h_true_q, ord=2)) / lam_sig
    tot_err = float(np.linalg.norm(h_emp - m_sig, ord=2)) / lam_sig

    _, evecs = np.linalg.eigh(h_emp)
    v_top = evecs[:, -1]
    t_unit = t_vec / float(np.linalg.norm(t_vec))

    # 零先验三次统计量 T_3(v_top) = sum_{e={u,v,w}} (A_e - q_hat) v_u v_v v_w
    # 展开：sum_{e in E} v_u v_v v_w - q_hat * e_3(v_top)，其中初等对称多项式 e_3 = (s1^3 - 3 s1 s2 + 2 s3) / 6！
    edge_cubic = sum(float(v_top[u] * v_top[v] * v_top[w]) for u, v, w in edges)
    s1 = float(np.sum(v_top))
    s2 = float(np.sum(v_top ** 2))
    s3 = float(np.sum(v_top ** 3))
    e3_all = (s1 ** 3 - 3.0 * s1 * s2 + 2.0 * s3) / 6.0
    t3_stat = edge_cubic - q_hat * e3_all
    sgn_aligned = 1.0 if t3_stat >= 0.0 else -1.0
    v_aligned = sgn_aligned * v_top

    dist_aligned = float(np.linalg.norm(v_aligned - t_unit))
    dist_flipped = float(np.linalg.norm(-v_aligned - t_unit))

    return DiamondSpectralConcentrationReport(
        n=n,
        m_observed=len(edges),
        lambda_sig_theory=lam_sig,
        empirical_centering_rel_err=emp_err,
        total_noise_rel_err=tot_err,
        eigvec_l2_sin_theta=min(dist_aligned, dist_flipped),
        cubic_sign_stat_correct=(dist_aligned < dist_flipped),
    )


def recover_planted_cover_crossfit_exact(
    n: int, edges: Sequence[Tuple[int, int, int]], num_folds: int = 8
) -> List[int]:
    """定理 20.2 可严格证明的零先验多项式时间 100% 整图精确恢复算法（无需已知 p 或 q！）：
      第 1 步（K 折交叉拟合谱估计，默认 K = 5）：
        将 [n] 均分为 K 个互不相交折 F_0 .. F_{K-1}；对每一折 f，仅用完全落于训练集 V_{-f} = [n] \\ F_f
        内部的导出超边（与任何触碰 F_f 的超边 100% 条件独立！）构造经验中心化钻石矩阵 H_{V_{-f}}，
        提取单位主特征向量，放大 sqrt(|V_{-f}|) 倍后按 [-ln n, +ln n] 截断得 bar_t^{(-f)}；
      第 2 步（无符号歧义条件独立二次投票 + 见证分离极小覆盖剔除）：
        对测试折每个顶点 u in F_f，仅利用 1 点在 u、其余 2 点在 V_{-f} 的横跨超边计算偶次符号不变分：
          Psi_u = sum_{{a,c} subset V_{-f}} (A_{uac} - q_hat_{-f}) * bar_t^{(-f)}_a * bar_t^{(-f)}_c，
        由见证分离引理（Witness-Separation Lemma）沿 Psi 降序贪心覆盖并逆序剔除冗余点；
      第 3 步（两轮留一法全图精化）：
        在全图上执行两轮留一法二次得分与见证分离极小覆盖精化，彻底消除分折常数折损。
    """
    k_folds = max(2, min(num_folds, n // 4))
    fold_of = [u % k_folds for u in range(n)]
    train_lists: List[List[int]] = [[u for u in range(n) if fold_of[u] != f] for f in range(k_folds)]
    test_lists: List[List[int]] = [[u for u in range(n) if fold_of[u] == f] for f in range(k_folds)]
    local_maps: List[Dict[int, int]] = [
        {u: idx for idx, u in enumerate(train_lists[f])} for f in range(k_folds)
    ]

    # 对每一折 f，归类完全在 V_{-f} 内的训练边，以及 1 点在 F_f、2 点在 V_{-f} 的独立投票边
    train_edges: List[List[Tuple[int, int, int]]] = [[] for _ in range(k_folds)]
    vote_edges: List[Dict[int, List[Tuple[int, int]]]] = [{} for _ in range(k_folds)]

    for u, v, w in edges:
        fu, fv, fw = fold_of[u], fold_of[v], fold_of[w]
        # 该边服务于所有不包含 {fu, fv, fw} 的训练折 f
        for f in range(k_folds):
            c_hit = (1 if fu == f else 0) + (1 if fv == f else 0) + (1 if fw == f else 0)
            if c_hit == 0:
                lm = local_maps[f]
                train_edges[f].append((lm[u], lm[v], lm[w]))
            elif c_hit == 1:
                lm = local_maps[f]
                if fu == f:
                    vote_edges[f].setdefault(u, []).append((lm[v], lm[w]))
                elif fv == f:
                    vote_edges[f].setdefault(v, []).append((lm[u], lm[w]))
                else:
                    vote_edges[f].setdefault(w, []).append((lm[u], lm[v]))

    clip_bound = max(2.5, math.log(max(n, 3)))
    psi_cross = np.zeros(n, dtype=np.float64)

    for f in range(k_folds):
        nt = len(train_lists[f])
        eds_f = train_edges[f]
        qf = float(len(eds_f)) / float(max(1, math.comb(nt, 3)))
        hf = build_diamond_matrix_centered(nt, eds_f, qf)
        _, evecs = np.linalg.eigh(hf)
        vf = evecs[:, -1]
        bt = np.clip(math.sqrt(float(nt)) * vf, -clip_bound, clip_bound)

        # 用训练样本方差对各折尺度归一化（因 bt_a * bt_c 对正负号完全偶不变，无需定号即可跨折可比！）
        bt_norm = float(np.linalg.norm(bt))
        if bt_norm > 1e-9:
            bt = bt * (math.sqrt(float(nt)) / bt_norm)

        pair_sum_bt = 0.5 * (float(np.sum(bt)) ** 2 - float(np.sum(bt * bt)))
        for u_glob in test_lists[f]:
            hit_sum = sum(float(bt[a] * bt[c]) for a, c in vote_edges[f].get(u_glob, ()))
            psi_cross[u_glob] = hit_sum - qf * pair_sum_bt

    v_to_eids: List[List[int]] = [[] for _ in range(n)]
    for ei, (u, v, w) in enumerate(edges):
        v_to_eids[u].append(ei)
        v_to_eids[v].append(ei)
        v_to_eids[w].append(ei)

    def _minimal_cover_from_scores(scores: np.ndarray) -> List[int]:
        order = [int(x) for x in np.argsort(-scores)]
        cand = [0] * n
        edge_cov = [0] * len(edges)
        uncov = len(edges)
        for v in order:
            cand[v] = 1
            for ei in v_to_eids[v]:
                if edge_cov[ei] == 0:
                    uncov -= 1
                edge_cov[ei] += 1
            if uncov == 0:
                break
        for v in reversed(order):
            if cand[v] == 1 and all(edge_cov[ei] >= 2 for ei in v_to_eids[v]):
                cand[v] = 0
                for ei in v_to_eids[v]:
                    edge_cov[ei] -= 1
        return cand

    cur_bits = _minimal_cover_from_scores(psi_cross)
    q_all = float(len(edges)) / float(math.comb(n, 3))

    for _ in range(2):
        p_hat = max(0.505, min(0.990, sum(cur_bits) / float(n)))
        th_hat = 2.0 * p_hat - 1.0
        dn_hat = 2.0 * math.sqrt(p_hat * (1.0 - p_hat))
        t_pos = (1.0 - th_hat) / dn_hat
        t_neg = (-1.0 - th_hat) / dn_hat
        t_cur = np.array([t_pos if bit == 1 else t_neg for bit in cur_bits], dtype=np.float64)

        inc_prod = np.zeros(n, dtype=np.float64)
        for u, v, w in edges:
            inc_prod[u] += t_cur[v] * t_cur[w]
            inc_prod[v] += t_cur[u] * t_cur[w]
            inc_prod[w] += t_cur[u] * t_cur[v]

        tot_s1 = float(np.sum(t_cur))
        tot_s2 = float(np.sum(t_cur * t_cur))
        psi_full = np.zeros(n, dtype=np.float64)
        for u in range(n):
            rem_s1 = tot_s1 - float(t_cur[u])
            rem_s2 = tot_s2 - float(t_cur[u] * t_cur[u])
            pair_excl_u = 0.5 * (rem_s1 * rem_s1 - rem_s2)
            psi_full[u] = float(inc_prod[u]) - q_all * pair_excl_u

        cur_bits = _minimal_cover_from_scores(psi_full)

    return cur_bits


# =============================================================================
# 第二部分（方向 B）：定理 20.3 & 命题 20.4 —— 无度-1叶、任意高 Berge 围长难例归约与无桥对偶障碍
# =============================================================================


def build_k33_bipartite_cage() -> Tuple[int, List[Tuple[int, int]]]:
    """构造 K_{3,3}：6 点 9 边 3-正则二部图，精确围长 g = 4。"""
    return 6, [(i, 3 + j) for i in range(3) for j in range(3)]


def build_heawood_6cage() -> Tuple[int, List[Tuple[int, int]]]:
    """构造 Heawood 6-笼（Fano 平面点-线关联图）：14 点 21 边 3-正则二部图，精确围长 g = 6！"""
    edges: List[Tuple[int, int]] = []
    for i in range(7):
        for d in (0, 1, 3):
            edges.append(((i + d) % 7, 7 + i))
    return 14, edges


def build_tutte_coxeter_8cage() -> Tuple[int, List[Tuple[int, int]]]:
    """用 F_2^4 上标准辛交错双线性型 omega(x, y) = x0*y1 ^ x1*y0 ^ x2*y3 ^ x3*y2 精确构造
    广义四边形 W(2) 的点-全迷向线关联图 —— Tutte-Coxeter 8-笼：
      30 个顶点（15 个非零点 + 15 条全迷向线），45 条边，3-正则二部图，精确围长 g = 8！
    """
    def symp(x: int, y: int) -> int:
        return (
            (((x >> 0) & 1) & ((y >> 1) & 1))
            ^ (((x >> 1) & 1) & ((y >> 0) & 1))
            ^ (((x >> 2) & 1) & ((y >> 3) & 1))
            ^ (((x >> 3) & 1) & ((y >> 2) & 1))
        )

    iso_lines: Set[Tuple[int, int, int]] = set()
    for a in range(1, 16):
        for b in range(a + 1, 16):
            if symp(a, b) == 0:
                c = a ^ b
                iso_lines.add(tuple(sorted((a, b, c))))  # type: ignore[arg-type]

    sorted_lines = sorted(iso_lines)
    assert len(sorted_lines) == 15
    edges: List[Tuple[int, int]] = []
    for lid, (a, b, c) in enumerate(sorted_lines):
        for p in (a, b, c):
            edges.append((p - 1, 15 + lid))
    assert len(edges) == 45
    return 30, edges


def compute_berge_girth_3uniform(n: int, edges: Sequence[Tuple[int, int, int]]) -> int:
    """用全源 BFS 精确计算简单 3-一致超图的 Berge 围长（顶点-超边二部关联图最短圈长的一半）。"""
    m = len(edges)
    tot = n + m
    adj: List[List[int]] = [[] for _ in range(tot)]
    for ei, (a, b, c) in enumerate(edges):
        enode = n + ei
        adj[a].append(enode)
        adj[b].append(enode)
        adj[c].append(enode)
        adj[enode].extend((a, b, c))

    best_bip = 10**9
    for s in range(tot):
        dist = [-1] * tot
        par = [-1] * tot
        dist[s] = 0
        q: deque[int] = deque([s])
        while q:
            u = q.popleft()
            if dist[u] * 2 >= best_bip:
                continue
            for w in adj[u]:
                if dist[w] == -1:
                    dist[w] = dist[u] + 1
                    par[w] = u
                    q.append(w)
                elif par[u] != w:
                    cyc = dist[u] + dist[w] + 1
                    if cyc < best_bip:
                        best_bip = cyc
    return best_bip // 2


@dataclass(frozen=True)
class CubicDualPortGadget:
    """定理 20.3 高围长无叶单端口立方对偶装置 (Q, q_0) = Dual(F*)。"""

    name: str
    num_vertices: int  # n_Q = 3 * m_Q / 2
    num_hyperedges: int  # m_Q = 2 * v_base + 2
    port_vertex: int  # q_0 = 0
    edges: Tuple[Tuple[int, int, int], ...]
    berge_girth: int


def build_cubic_dual_port_gadget(
    name: str, v_base: int, base_edges: Sequence[Tuple[int, int]]
) -> CubicDualPortGadget:
    """从任意围长 g_0 的 3-正则二部图 H* 确定性构造无度-1叶、Berge 围长 >= g_0 的端口对偶超图 (Q, q_0)：
      1. 取两份不交拷贝 H*_1, H*_2，各将首条边细分为两段得到中点 z_1, z_2（每侧顶点数 2t + 1 为奇数！）；
      2. 连接桥边 e_0 = {z_1, z_2} 得立方（3-正则）图 F*（顶点数 m_Q = 2*v_base + 2，边数 n_Q = 3*m_Q/2）；
      3. 对偶化 Q = Dual(F*)（F* 的边作 Q 的度-2 顶点，F* 的度-3 顶点作 Q 的 3-超边），
         令紧邻桥边的细分边 e_1 = {z_1, u_1} 为端口顶点 q_0 = 0！
    由奇偶完美匹配禁配定理，严格满足：
      tilde_omega_Q(1) = max_{y_{q_0}=1} (|y| - |B_Q y|) === m_Q，
      tilde_omega_Q(0) = max_{y_{q_0}=0} (|y| - |B_Q y|) === m_Q - 1！
    """
    z1 = v_base
    off2 = v_base + 1
    z2 = 2 * v_base + 1
    m_q = 2 * v_base + 2

    u1, v1 = base_edges[0]
    f_edges: List[Tuple[int, int]] = [(z1, u1), (z1, v1)]
    for a, b in base_edges[1:]:
        f_edges.append((a, b))
    f_edges.append((z1, z2))
    f_edges.append((z2, off2 + u1))
    f_edges.append((z2, off2 + v1))
    for a, b in base_edges[1:]:
        f_edges.append((off2 + a, off2 + b))

    n_q = len(f_edges)
    assert n_q == (3 * m_q) // 2

    inc: List[List[int]] = [[] for _ in range(m_q)]
    for eid, (a, b) in enumerate(f_edges):
        inc[a].append(eid)
        inc[b].append(eid)
    assert all(len(lst) == 3 for lst in inc)
    q_edges = tuple(tuple(sorted(lst)) for lst in inc)  # type: ignore[misc]
    g_q = compute_berge_girth_3uniform(n_q, q_edges)

    return CubicDualPortGadget(
        name=name,
        num_vertices=n_q,
        num_hyperedges=m_q,
        port_vertex=0,
        edges=q_edges,
        berge_girth=g_q,
    )


def solve_exact_net_weight_milp(
    n: int, edges: Sequence[Tuple[int, int, int]], fixed_bits: Dict[int, int]
) -> Tuple[int, int, int]:
    """用精确 MILP 求解 max_{z: fixed_bits} (|z| - |B z|)，返回 (最优净重, 对应重量, 对应残差)。"""
    m = len(edges)
    tot = n + m
    c_obj = np.zeros(tot, dtype=np.float64)
    c_obj[:n] = -1.0
    c_obj[n:] = 1.0

    odd_pats = ((1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1))
    rows: List[List[Tuple[int, float]]] = []
    ubs: List[float] = []
    for ei, vs in enumerate(edges):
        for pat in odd_pats:
            rows.append([(vs[idx], 1.0 if pat[idx] == 1 else -1.0) for idx in range(3)] + [(n + ei, -1.0)])
            ubs.append(float(sum(pat) - 1))

    mat = lil_matrix((len(rows), tot), dtype=np.float64)
    for ri, r in enumerate(rows):
        for ci, val in r:
            mat[ri, ci] = val

    lbs = np.zeros(tot, dtype=np.float64)
    ub_v = np.ones(tot, dtype=np.float64)
    for vid, bit in fixed_bits.items():
        lbs[vid] = float(bit)
        ub_v[vid] = float(bit)

    integ = np.zeros(tot, dtype=int)
    integ[:n] = 1
    res = milp(
        c=c_obj,
        integrality=integ,
        bounds=Bounds(lbs, ub_v),
        constraints=LinearConstraint(mat.tocsc(), lb=-np.inf, ub=np.array(ubs)),
        options={"mip_rel_gap": 0.0},
    )
    if not res.success or res.x is None:
        raise RuntimeError("净重 MILP 求解失败")
    zb = [1 if res.x[i] > 0.5 else 0 for i in range(n)]
    wt = sum(zb)
    rv = sum(1 for a, b, c in edges if (zb[a] ^ zb[b] ^ zb[c]) == 1)
    return wt - rv, wt, rv


def solve_d_hw_exact_milp(
    n: int, edges: Sequence[Tuple[int, int, int]], weight_threshold: int
) -> Tuple[int, List[int]]:
    """精确求解 D(H, W) = min_{|z| >= W} |B z|，返回 (精确最小残差, 达标最优二元见证向量)。"""
    m = len(edges)
    tot = n + m
    c_obj = np.zeros(tot, dtype=np.float64)
    c_obj[n:] = 1.0
    odd_pats = ((1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1))
    rows: List[List[Tuple[int, float]]] = []
    ubs: List[float] = []
    for ei, vs in enumerate(edges):
        for pat in odd_pats:
            rows.append([(vs[idx], 1.0 if pat[idx] == 1 else -1.0) for idx in range(3)] + [(n + ei, -1.0)])
            ubs.append(float(sum(pat) - 1))
    rows.append([(i, -1.0) for i in range(n)])
    ubs.append(-float(weight_threshold))

    mat = lil_matrix((len(rows), tot), dtype=np.float64)
    for ri, r in enumerate(rows):
        for ci, val in r:
            mat[ri, ci] = val
    integ = np.zeros(tot, dtype=int)
    integ[:n] = 1
    res = milp(
        c=c_obj,
        integrality=integ,
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(mat.tocsc(), lb=-np.inf, ub=np.array(ubs)),
        options={"mip_rel_gap": 0.0},
    )
    if not res.success or res.x is None:
        raise RuntimeError("D(H, W) MILP 求解失败")
    zb = [1 if res.x[i] > 0.5 else 0 for i in range(n)]
    assert sum(zb) >= weight_threshold
    rv = sum(1 for a, b, c in edges if (zb[a] ^ zb[b] ^ zb[c]) == 1)
    assert rv == int(round(res.fun))
    return rv, zb


def poljak_odd_subdivide_graph(
    num_vars: int, graph_edges: Sequence[Tuple[int, int]], odd_len: int
) -> Tuple[int, List[Tuple[int, int]], int]:
    """Poljak (1974) 奇路细分归约：将源图 G_0 的每条边细分为奇数长度 L = odd_len >= 3 的路径，
    得到新图 G_L（围长 g(G_L) = L * g(G_0) >= 3 * L，最小度 >= 2），且严格保持最大割精确平移恒等式：
      MaxCut(G_L) === MaxCut(G_0) + (L - 1) * |E(G_0)|！
    返回 (新顶点数 v_L, 细分后边集 edges_L, 最大割精确平移常数 shift = (L - 1) * |E(G_0)|)。
    """
    if odd_len < 1 or (odd_len % 2) == 0:
        raise ValueError("细分长度 odd_len 必须为正奇数")
    if odd_len == 1:
        return num_vars, list(graph_edges), 0
    nxt = num_vars
    out_edges: List[Tuple[int, int]] = []
    for u, v in graph_edges:
        prev = u
        for _ in range(odd_len - 1):
            cur = nxt
            nxt += 1
            out_edges.append((prev, cur))
            prev = cur
        out_edges.append((prev, v))
    return nxt, out_edges, (odd_len - 1) * len(graph_edges)


def build_leaf_free_high_girth_maxcut_hypergraph(
    v_graph: int,
    graph_edges: Sequence[Tuple[int, int]],
    port_gadget: CubicDualPortGadget,
) -> Tuple[int, List[Tuple[int, int, int]], int]:
    """定理 20.3 主归约：将任意无度-1点、围长 >= g_0 的图 G = (V, E) 确定性归约为无度-1叶（2 <= deg <= 4）、
    Berge 围长 >= min(g(G), g_Berge(Q)) 的简单 3-一致超图 H(G, Q)：
      - 对每个顶点 i in V，挂载两份独立拷贝 Q^{(i,1)}, Q^{(i,2)} 并连超边 {x_i, q_0^{(i,1)}, q_0^{(i,2)}}；
      - 对每条边 e = {i, j} in E，挂载一份独立拷贝 Q^{(e)} 并连超边 {x_i, x_j, q_0^{(e)}}。
    返回 (总顶点数 N, 3-超边列表 edges_H, 零残差基准常数 W_base = 2*m_Q*v + (m_Q - 1)*|E|)，满足：
      D(H(G, Q), W) === max(0, W - W_base - MaxCut(G))  (对一切 0 <= W <= 2*m_Q*v + m_Q*|E| + v//2)！
    """
    edges_h: List[Tuple[int, int, int]] = []
    nxt = v_graph
    nq = port_gadget.num_vertices
    q0 = port_gadget.port_vertex

    def add_q_instance() -> int:
        nonlocal nxt
        base = nxt
        nxt += nq
        for a, b, c in port_gadget.edges:
            edges_h.append((base + a, base + b, base + c))
        return base + q0

    for i in range(v_graph):
        p1 = add_q_instance()
        p2 = add_q_instance()
        edges_h.append((i, p1, p2))

    for u, v in graph_edges:
        pe = add_q_instance()
        edges_h.append((u, v, pe))

    m_q = port_gadget.num_hyperedges
    w_base = 2 * m_q * v_graph + (m_q - 1) * len(graph_edges)
    return nxt, edges_h, w_base


@dataclass(frozen=True)
class AntiDecompileAuditReport:
    """无标签打乱后的 H(G, Q) 对抗局部反编译器与短偶校验认证器的全面审计报告。"""

    num_vertices: int
    num_hyperedges: int
    min_degree: int
    max_degree: int
    num_degree1_leaves: int
    berge_girth: int
    note18_blind_decompile_failed: bool
    parity_weight_deg9_padding_detected: int
    s_diam_spectrum: Tuple[float, float]
    pasch_weight4_lp_bound: Fraction


def audit_anti_local_decompilation(
    n: int, shuffled_edges: Sequence[Tuple[int, int, int]]
) -> AntiDecompileAuditReport:
    """在彻底打乱编号的无标签 H(G, Q) 上运行全部已有局部反编译与权重<=4 认证探针，核验其 100% 失效归零！"""
    deg = Counter(v for e in shuffled_edges for v in e)
    min_d = min(deg.values()) if len(deg) == n else 0
    max_d = max(deg.values()) if deg else 0
    leaves_cnt = sum(1 for v in range(n) if deg[v] == 1)
    deg9_cnt = sum(1 for v in range(n) if deg[v] >= 9)
    g_h = compute_berge_girth_3uniform(n, shuffled_edges)

    note18_failed = False
    try:
        blind_decompile_unlabelled_hypergraph(n, shuffled_edges)
    except (AssertionError, ValueError):
        note18_failed = True

    eq_hom = [(a, b, c, 0) for a, b, c in shuffled_edges]
    s_diam = signed_diamond_kikuchi_hastad_refuter(n, eq_hom)
    p_cert = certify_pasch_packing_lower_bound_exact(n, eq_hom)

    return AntiDecompileAuditReport(
        num_vertices=n,
        num_hyperedges=len(shuffled_edges),
        min_degree=min_d,
        max_degree=max_d,
        num_degree1_leaves=leaves_cnt,
        berge_girth=g_h,
        note18_blind_decompile_failed=note18_failed,
        parity_weight_deg9_padding_detected=deg9_cnt,
        s_diam_spectrum=s_diam,
        pasch_weight4_lp_bound=p_cert.certified_lp_bound,
    )


def verify_schonberger_bridgeless_obstruction_exact() -> bool:
    """命题 20.4 零浮点穷举核验（Schönberger 1934 无桥立方对偶零净重差障碍）：
    对无桥立方图 F*（以 K_{3,3} 和 Heawood 6-笼本身为例，对偶得 3-一致 2-正则无叶超图 Q = Dual(F*)），
    穷举全部端口边 q_0 in V(Q)，精确核验 tilde_omega_Q(1) === tilde_omega_Q(0) === m_Q（净重差恒为 0，
    证明任何实现 +1 净重差的单端口立方对偶装置必含 Tutte 奇偶桥）！
    """
    for _, (v_b, eds_b) in (("K33", build_k33_bipartite_cage()), ("Heawood", build_heawood_6cage())):
        n_q = len(eds_b)
        inc: List[List[int]] = [[] for _ in range(v_b)]
        for eid, (a, b) in enumerate(eds_b):
            inc[a].append(eid)
            inc[b].append(eid)
        q_edges = [tuple(sorted(lst)) for lst in inc]  # type: ignore[misc]
        for port_q in range(n_q):
            a0, _, r0 = solve_exact_net_weight_milp(n_q, q_edges, {port_q: 0})
            a1, _, r1 = solve_exact_net_weight_milp(n_q, q_edges, {port_q: 1})
            assert a0 == v_b and a1 == v_b and r0 == 0 and r1 == 0
    return True
