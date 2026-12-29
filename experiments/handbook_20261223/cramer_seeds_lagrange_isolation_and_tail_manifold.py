"""核验交点与四圈等式、插值、重复粘合、传播、后续列、局部权重与正则方阵的有限实例。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd


def rank_rational(rows):
    """用精确有理高斯消元计算稀疏行字典列表的秩。"""
    pivots = {}
    for raw in rows:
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


def nullspace_rational(rows, n_vars):
    """求精确有理矩阵的右零空间基向量列表。"""
    pivots = {}
    for raw in rows:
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
    # 向后回代化为行最简形 RREF
    piv_cols = sorted(pivots, reverse=True)
    for pc in piv_cols:
        prow = pivots[pc]
        for up_c in piv_cols:
            if up_c >= pc:
                continue
            urow = pivots[up_c]
            if pc in urow:
                fac = urow.pop(pc)
                for c, val in prow.items():
                    if c == pc:
                        continue
                    nv = urow.get(c, Q(0)) - fac * val
                    if nv == 0:
                        urow.pop(c, None)
                    else:
                        urow[c] = nv
    free_cols = [c for c in range(n_vars) if c not in pivots]
    basis = []
    for fc in free_cols:
        v = [Q(0)] * n_vars
        v[fc] = Q(1)
        for pc, prow in pivots.items():
            if fc in prow:
                v[pc] = -prow[fc]
        basis.append(v)
    return basis


def cramer_anchor_sidon_and_gap_grid():
    """核对单锚点双线性斜率差分解、Cramer 两线交点重构、Sidon 二次种子分离与多生成元网格 GxG 整线性基。"""
    # 1) 单锚点双线性分解：det_3(p1, p2, p*) === (x1 - x*)(x2 - x*)(mu_*(p2) - mu_*(p1))。
    xs, ys = Q(3, 5), Q(-7, 4)
    checked = 0
    for x1, y1, x2, y2 in ((Q(2), Q(5), Q(-3), Q(11, 3)), (Q(9, 2), Q(-1, 3), Q(7, 4), Q(13, 5))):
        det3 = (x1 - xs) * (y2 - ys) - (y1 - ys) * (x2 - xs)
        mu1, mu2 = (y1 - ys) / (x1 - xs), (y2 - ys) / (x2 - xs)
        assert det3 == (x1 - xs) * (x2 - xs) * (mu2 - mu1)
        checked += 1

    # 2) Cramer 两超深割线交点重构精度核验：
    p_true = (Q(7, 3), Q(11, 5))
    # 两条夹角良展的辅助直线以残差 eps1, eps2 逼近 p_true：y - s_k x = (y_true - s_k x_true) + eps_k
    s1, s2 = Q(1, 2), Q(-4, 3)
    eps1, eps2 = Q(1, 2**200), Q(-3, 2**205)
    b1 = p_true[1] - s1 * p_true[0] + eps1
    b2 = p_true[1] - s2 * p_true[0] + eps2
    x_hat = (b2 - b1) / (s1 - s2)
    y_hat = s1 * x_hat + b1
    assert abs(x_hat - p_true[0]) < Q(1, 2**198) and abs(y_hat - p_true[1]) < Q(1, 2**198)

    # 3) Sidon B_2 序列二次种子单项式爆炸护栏：12 个 Sidon 种子在同一双对数窗 [2 W0, 2.01 W0] 生成 C(13,2)=78 个两两差 >= E 的指数！
    sidon = []
    sums_seen = set()
    cand = 1
    while len(sidon) < 12:
        new_sums = {cand + x for x in sidon} | {2 * cand}
        if len(new_sums) == len(sidon) + 1 and not (new_sums & sums_seen):
            sidon.append(cand)
            sums_seen |= new_sums
        cand += 1
    w0 = 500000
    e_step = 10
    quad_levels = sorted(2 * w0 + (a + b) * e_step for i, a in enumerate(sidon) for b in sidon[i:])
    assert len(quad_levels) == 12 * 13 // 2 == 78
    assert quad_levels[0] >= 2 * w0 and quad_levels[-1] <= int(2.01 * w0)
    assert all(quad_levels[i + 1] - quad_levels[i] >= e_step for i in range(len(quad_levels) - 1))

    # 4) 多生成元广义网格 G x G (d=3) 上任意自由首点 p1 与网格割线 det_3 精确表为 2d + d(d+1)/2 = 12 维整系数线性形式。
    thetas = (Q(1), Q(355, 113), Q(2718, 1001))  # 任意三个生成元代表，验证系数纯整数且不依赖 p1 或 theta 值！
    p1 = (Q(17, 13), Q(-23, 11))
    # 12 维基向量：(theta_i * x1)_{i=0..2}, (theta_i * y1)_{i=0..2}, (theta_i * theta_j)_{0<=i<=j<=2}
    basis12 = (
        [thetas[i] * p1[0] for i in range(3)]
        + [thetas[i] * p1[1] for i in range(3)]
        + [thetas[i] * thetas[j] for i in range(3) for j in range(i, 3)]
    )
    assert len(basis12) == 12
    for c2x, c2y, c3x, c3y in (((1, -2, 1), (0, 3, -1), (2, 1, -2), (-1, 1, 2)), ((-2, 1, 3), (2, -1, 0), (1, 2, -1), (3, 0, -2))):
        x2 = sum(c2x[i] * thetas[i] for i in range(3))
        y2 = sum(c2y[i] * thetas[i] for i in range(3))
        x3 = sum(c3x[i] * thetas[i] for i in range(3))
        y3 = sum(c3y[i] * thetas[i] for i in range(3))
        det_val = (x2 - p1[0]) * (y3 - p1[1]) - (y2 - p1[1]) * (x3 - p1[0])
        # 显式整数坐标向量（长度 12）：
        int_coeffs = []
        # theta_i * x1 的系数为 -(c3y[i] - c2y[i])
        for i in range(3):
            int_coeffs.append(-(c3y[i] - c2y[i]))
        # theta_i * y1 的系数为 (c3x[i] - c2x[i])
        for i in range(3):
            int_coeffs.append(c3x[i] - c2x[i])
        # theta_i * theta_j 的系数为 (c2x[i]*c3y[j] - c2y[i]*c3x[j]) (+ 对称项 i != j)
        for i in range(3):
            for j in range(i, 3):
                if i == j:
                    int_coeffs.append(c2x[i] * c3y[i] - c2y[i] * c3x[i])
                else:
                    int_coeffs.append((c2x[i] * c3y[j] - c2y[i] * c3x[j]) + (c2x[j] * c3y[i] - c2y[j] * c3x[i]))
        assert all(isinstance(k, int) for k in int_coeffs)
        assert sum(int_coeffs[m] * basis12[m] for m in range(12)) == det_val
    return len(quad_levels), len(basis12)


def four_cycle_and_sparse_four_web():
    """核对四圈斜率-残差零误差恒等式、PGL_3 二阶残差湮灭以及极稀疏 O(sqrt(N)) 四方向网的八维射影刚性。"""
    # 1) 四圈斜率-残差恒等式 (4-Cycle-Slope-Residual-Law)：
    x1 = [Q(1, 3), Q(7, 5)]
    y1 = [Q(2, 7), Q(9, 4)]
    x2 = [Q(11, 3), Q(23, 5)]
    y2 = [Q(-3, 5), Q(13, 6)]
    slopes = [[Q(3, 4), Q(-2, 5)], [Q(7, 6), Q(1, 8)]]
    inter = [[Q(1, 9), Q(5, 7)], [Q(-4, 3), Q(2, 11)]]
    r1 = [[y1[i] - (slopes[i][j] * x1[i] + inter[i][j]) for j in range(2)] for i in range(2)]
    r2 = [[y2[j] - (slopes[i][j] * x2[j] + inter[i][j]) for j in range(2)] for i in range(2)]
    lhs = (
        (x2[0] - x1[0]) * slopes[0][0]
        - (x2[1] - x1[0]) * slopes[0][1]
        + (x2[1] - x1[1]) * slopes[1][1]
        - (x2[0] - x1[1]) * slopes[1][0]
    )
    rhs = (r1[0][0] - r1[0][1] + r1[1][1] - r1[1][0]) - (r2[0][0] - r2[0][1] + r2[1][1] - r2[1][0])
    assert lhs == rhs

    # 2) PGL_3 一阶微扰在精确共线三元组上使 det_3 严格二阶坍缩 O(eps^2)：
    eps = Q(1, 2**100)
    col_pts = [(Q(1), Q(3)), (Q(2), Q(5)), (Q(4), Q(9))]  # y = 2x + 1
    # 无穷小射影位移 delta(x,y) = eps * (x^2 + 2x, x*y + 2x*0 + y) -> 取生成元 (x^2, x y)
    pert = [(x + eps * x * x, y + eps * x * y) for x, y in col_pts]
    det_pert = abs((pert[1][0] - pert[0][0]) * (pert[2][1] - pert[0][1]) - (pert[1][1] - pert[0][1]) * (pert[2][0] - pert[0][0]))
    assert 0 < det_pert < Q(100) * eps * eps  # 严格二阶 2^{-200}！

    # 3) 在 [m]^2 (m=8, N=64) 上仅保留 (1,0), (0,1), (1,1), (1,-1) 四个方向的 >=4 点直线（极稀疏 O(m)=O(sqrt(N)) 条线），验证 3-Core 零化度 === 8！
    m = 8
    dirs = [(1, 0), (0, 1), (1, 1), (1, -1)]
    web_lines = []
    for x0, y0 in product(range(m), repeat=2):
        for dx, dy in dirs:
            if 0 <= x0 - dx < m and 0 <= y0 - dy < m:
                continue
            ln = []
            cx, cy = x0, y0
            while 0 <= cx < m and 0 <= cy < m:
                ln.append((cx, cy))
                cx += dx
                cy += dy
            if len(ln) >= 4:
                web_lines.append(ln)
    while True:
        deg = {}
        for ln in web_lines:
            for p in ln:
                deg[p] = deg.get(p, 0) + 1
        bad = {p for p, c in deg.items() if c < 3}
        if not bad:
            break
        web_lines = [[p for p in ln if p not in bad] for ln in web_lines]
        web_lines = [ln for ln in web_lines if len(ln) >= 3]
    pts = sorted({p for ln in web_lines for p in ln})
    p_id = {p: i for i, p in enumerate(pts)}
    jac = []
    for ln in web_lines:
        p0, p1 = ln[0], ln[1]
        i0, i1 = p_id[p0], p_id[p1]
        for pj in ln[2:]:
            ij = p_id[pj]
            jac.append(
                {
                    2 * i0: Q(p1[1] - pj[1]),
                    2 * i0 + 1: Q(pj[0] - p1[0]),
                    2 * i1: Q(pj[1] - p0[1]),
                    2 * i1 + 1: Q(p0[0] - pj[0]),
                    2 * ij: Q(p0[1] - p1[1]),
                    2 * ij + 1: Q(p1[0] - p0[0]),
                }
            )
    nul = 2 * len(pts) - rank_rational(jac)
    assert nul == 8
    return len(web_lines), len(pts), nul


def lagrange_hilbert_heisenberg():
    """核对三次分式实例、无等差三元组条件、海森堡群点对唯一性和两条粘合恒等式。"""
    # 1) 任意实/有理系数 D=3 次有理分式在良展斜率集上至多有 D+1=4 个两两相距 >= 2^40 倍的值。
    slopes = [Q(j, 7) - Q(1) for j in range(15)]
    roots = [Q(1, 7) + Q(1, 2**90), Q(-3, 7) + Q(1, 2**150), Q(5, 7) + Q(1, 2**220)]
    vals = sorted([abs((s - roots[0]) * (s - roots[1]) * (s - roots[2])) / (1 + s * s) for s in slopes], reverse=True)
    chain = [vals[0]]
    for v in vals[1:]:
        if chain[-1] >= (2**40) * v:
            chain.append(v)
    assert len(chain) <= 4  # D + 1 = 4

    # 仅核验八个数中没有非平凡三项等差数列。
    s_cube = [0, 1, 4, 5, 16, 17, 20, 21]
    for a, b, c in combinations(s_cube, 3):
        assert a + c != 2 * b  # 严格 3-AP-free！

    # 在五元素域上的海森堡群中核验全部列对。
    q = 5
    elems = list(product(range(q), repeat=3))

    def mul_h(g, h):
        return ((g[0] + h[0]) % q, (g[1] + h[1]) % q, (g[2] + h[2] + g[0] * h[1]) % q)

    def pow_h(h, r):
        cur = (0, 0, 0)
        for _ in range(r):
            cur = mul_h(cur, h)
        return cur

    k_len = 4  # < q = 5
    heis_edges = [tuple(mul_h(g, pow_h(h, r)) for r in range(k_len)) for g in elems for h in elems]
    assert len(heis_edges) == len(elems) ** 2
    for u, w in combinations(range(k_len), 2):
        assert len({(e[u], e[w]) for e in heis_edges}) == len(heis_edges)  # 全对 codeg_2 === 1！
    # 验证非交换性：g=(0,0,0), h1=(1,0,0), h2=(0,1,0) => h1*h2 = (1,1,1) != (1,1,0) = h2*h1！
    assert mul_h((1, 0, 0), (0, 1, 0)) != mul_h((0, 1, 0), (1, 0, 0))

    # 先核对一般标号识别，形式指数允许取负值。
    degs = [1] * 5  # 初始 5 个度 1 顶点，e_0 = 1
    e_k = 1
    alpha_k = Q(19, 10)  # 2 - delta
    c1_weighted = Q(0)
    for glue_indices in ([0, 1], [0, 2, 3], [1, 4, 5]):
        c_size = len(glue_indices)
        c1_cnt = sum(1 for idx in glue_indices if degs[idx] == 1)
        c1_weighted += Q(c1_cnt, e_k)
        new_degs = []
        glued_set = set(glue_indices)
        for idx, d in enumerate(degs):
            if idx in glued_set:
                new_degs.append(2 * d)
            else:
                new_degs.append(d)
                new_degs.append(d)
        degs = new_degs
        e_k *= 2
        alpha_k = 2 * alpha_k - c_size
        psi_k = sum(d - 2 for d in degs if d >= 2) - 2 * e_k
        assert psi_k + alpha_k + sum(d >= 2 for d in degs) == -Q(1, 10) * e_k
        assert Q(psi_k + 2 * alpha_k, e_k) == 2 * Q(19, 10) - 2 - c1_weighted
    # 每个位置连续两次识别全部同名点，每条边始终恰有一点参与本步。
    families = [[1] for _ in range(5)]
    alpha = Q(19, 10)
    for step in range(8):
        slot = step // 2
        alpha = 2 * alpha - len(families[slot])
        families = [[2 * d for d in old] if j == slot else old + old for j, old in enumerate(families)]
        degs = sum(families, [])
        edges = 2 ** (step + 1)
        excess = sum(d - 2 for d in degs if d >= 2) - 2 * edges
        assert excess + alpha + sum(d >= 2 for d in degs) == -Q(1, 10) * edges
        assert alpha < 0 or excess <= -2
    assert excess == 0 and alpha < 0
    return len(heis_edges), excess


def layering_central_projection_and_pure_tail():
    """对照原分层数值，核验一个固定网格的秩和最后两条线的交点误差。"""
    # 1) T=200, K0=100, beta=2/3 时 AM-GM 弱耦合上界 (99/(199*90))^0.90 < (1/400)^0.75（精确整数幂检验：(99/(199*90))^18 < (1/400)^15）！
    lhs_pow = Q(99, 199 * 90) ** 18
    rhs_pow = Q(1, 400) ** 15
    assert lhs_pow < rhs_pow

    # 2) 固定小网格实例的中心射影 Psi: RP^4 -> RP^2 对任意长算术级数 100% 精确保持二维共线！
    m_proj = [
        [Q(2), Q(-1), Q(3), Q(1), Q(4)],
        [Q(-1), Q(3), Q(2), Q(-2), Q(1)],
        [Q(1, 5), Q(-1, 7), Q(1, 11), Q(1, 13), Q(3)],
    ]
    a_vec = [Q(1), Q(-2), Q(3), Q(1)]
    u_vec = [Q(2), Q(1), Q(-1), Q(3)]
    proj_pts = []
    for r in range(8):
        v5 = [a_vec[i] + r * u_vec[i] for i in range(4)] + [Q(1)]
        hom = [sum(m_proj[row][c] * v5[c] for c in range(5)) for row in range(3)]
        proj_pts.append((hom[0] / hom[2], hom[1] / hom[2]))
    for j in range(2, 8):
        det_col = (proj_pts[1][0] - proj_pts[0][0]) * (proj_pts[j][1] - proj_pts[0][1]) - (
            proj_pts[1][1] - proj_pts[0][1]
        ) * (proj_pts[j][0] - proj_pts[0][0])
        assert det_col == 0

    # 3) 列完全拆分 (V_1..V_5 互不共享顶点) 的秩 d=1 网格 G x G (H=12, K'=5) 尾 3-Core 精确秩三元组 (9d+2, 9d-1, 2d) == (11, 8, 2)！
    h_box = 12
    k_cols = 5
    edges = []
    for ax, ay in product(range(h_box), repeat=2):
        for ux, uy in product(range(-h_box, h_box + 1), repeat=2):
            if ux == 0 and uy == 0:
                continue
            if gcd(abs(ux), abs(uy)) != 1:
                continue
            if not (0 <= ax + (k_cols - 1) * ux < h_box and 0 <= ay + (k_cols - 1) * uy < h_box):
                continue
            edges.append([(r, ax + r * ux, ay + r * uy) for r in range(k_cols)])
    # 尾列 1..4 剥离至 3-Core（同时保留首点关联）。
    act = list(edges)
    while True:
        deg_t = {}
        for e in act:
            for v in e[1:]:
                deg_t[v] = deg_t.get(v, 0) + 1
        bad = {v for v, c in deg_t.items() if c < 3}
        if not bad:
            break
        act = [e for e in act if not any(v in bad for v in e[1:])]

    # 施加有理正交旋转 (3/5, -4/5; 4/5, 3/5) 消除竖直简并，使所有边横差 dx_12 != 0。
    def rot_xy(v):
        return (Q(3, 5) * v[1] - Q(4, 5) * v[2], Q(4, 5) * v[1] + Q(3, 5) * v[2])

    tail_v = sorted({v for e in act for v in e[1:]})
    vid = {v: i for i, v in enumerate(tail_v)}
    t_xy = [rot_xy(v) for v in tail_v]
    n_tv = 2 * len(tail_v)
    j_tail = []
    for e in act:
        i1, i2 = vid[e[1]], vid[e[2]]
        x1, y1 = t_xy[i1]
        x2, y2 = t_xy[i2]
        for pj in (e[3], e[4]):
            ij = vid[pj]
            xj, yj = t_xy[ij]
            j_tail.append(
                {
                    2 * i1: y2 - yj,
                    2 * i1 + 1: xj - x2,
                    2 * i2: yj - y1,
                    2 * i2 + 1: x1 - xj,
                    2 * ij: y1 - y2,
                    2 * ij + 1: x2 - x1,
                }
            )
    ker_basis = nullspace_rational(j_tail, n_tv)
    dim_ker = len(ker_basis)
    assert dim_ker == 11  # 9*1 + 2 === 11！

    # 计算首列归一化截距残差 F_1(xi) = d(det_3(p0, p1, p2) / (x2 - x1)) 在 ker(J_tail) 上的秩 === 8 及中心首点投影秩 === 2！
    f1_on_ker = []
    center_p0 = (0, h_box // 2, h_box // 2)
    f1_center = []
    for e in act:
        x0, y0 = rot_xy(e[0])
        i1, i2 = vid[e[1]], vid[e[2]]
        x1, y1 = t_xy[i1]
        x2, y2 = t_xy[i2]
        dx12 = x2 - x1
        assert dx12 != 0
        row_e = {}
        for b_idx, b_vec in enumerate(ker_basis):
            val = (
                (y2 - y0) * b_vec[2 * i1]
                - (x2 - x0) * b_vec[2 * i1 + 1]
                - (y1 - y0) * b_vec[2 * i2]
                + (x1 - x0) * b_vec[2 * i2 + 1]
            ) / dx12
            if val != 0:
                row_e[b_idx] = val
        f1_on_ker.append(row_e)
        if e[0] == center_p0:
            f1_center.append(row_e)
    rk_f1 = rank_rational(f1_on_ker)
    rk_center = rank_rational(f1_center)
    assert (dim_ker, rk_f1, rk_center) == (11, 8, 2)

    # 4) 纯尾最深两条割线交点 q_* = L_{m-1} \cap L_m 零首列坐标恢复前级残差核验：
    p1_star = (Q(5, 3), Q(9, 4))
    sl_list = [Q(-3, 2), Q(-1, 2), Q(1, 3), Q(5, 4), Q(2, 1)]
    res_list = [Q(1, 2**30), Q(1, 2**60), Q(1, 2**90), Q(1, 2**130), Q(1, 2**170)]
    b_list = [p1_star[1] - sl_list[a] * p1_star[0] - res_list[a] for a in range(5)]
    # 仅用最深两条尾直线 a=3, 4 求交点 q_* = (qx, qy)（完全不读 p1_star）：
    qx = (b_list[4] - b_list[3]) / (sl_list[3] - sl_list[4])
    qy = sl_list[3] * qx + b_list[3]
    for a in range(3):
        # 比较 |qy - sl_a * qx - b_a| 与真实首点竖直残差 res_list[a]（二者正比于同一直线法向距离）：
        rec = abs(qy - sl_list[a] * qx - b_list[a])
        assert abs(rec / res_list[a] - 1) < Q(1, 2**35)
    return dim_ker, rk_f1, rk_center


def ordered_triples():
    """逐项检查三列同档例子的竖差和位置分离，检查共同后续列选择中允许的常数。"""
    size, unit = 5, 16
    start = 1000 * size**2 * unit
    seen = [dict() for _ in range(3)]
    checked = 0
    for i, j in product(range(1, size + 1), repeat=2):
        number = (i - 1) * size + j
        # 扣去过三个整点的直线，再乘二的起始深度次方。此变换精确保留竖差比。
        offsets = [Q(0), Q(1, 2 ** (5 * j * unit)), Q(0)]
        r2 = Q(1, 2 ** ((20 * size + 5 * number + 200) * unit))
        r3 = Q(1, 2 ** ((20 * size + 5 * number + 400) * unit))
        slope = -r3 - (offsets[1] - r2)
        intercept = offsets[1] - r2 - slope
        last = None
        for x, label in enumerate((i, j, 2 * j - i)):
            residual = abs(offsets[x] - slope * x - intercept)
            assert Q(1, 2**start) < residual <= 1
            if last is not None:
                assert residual * 2 ** (98 * unit) <= last
            last = residual
            for other in seen[x].setdefault(label, []):
                assert min(other, residual) * 2**unit <= max(other, residual)
            seen[x][label].append(residual)
            checked += 1
    from math import comb
    rho = Q(1, 2**8000)
    assert (comb(99, 76) * 4) ** 75 * (150 * rho) ** 76 < rho**75
    return checked


def closure_and_trace():
    """使用三列加法表核验传播、插值误差、局部杠杆平方和及非对角块恒等式。"""
    size = 7
    cells = [(i, size + j, 2 * size + (i + j) % size) for i, j in product(range(size), repeat=2)]
    count = 3 * size
    xs = [Q(i * i + i + 1) for i in range(count)]
    ys = [Q(2 * x - 7, 3) + Q((i * i) % 11, 2**25) for i, x in enumerate(xs)]

    def fit(values, a, b, c):
        return ((xs[b] - xs[c]) * values[a] + (xs[c] - xs[a]) * values[b]) / (xs[b] - xs[a])

    maximum = max(abs(ys[z] - fit(ys, x, y, z)) for cell in cells for z in cell
                  for x, y in [tuple(i for i in cell if i != z)])
    known = {i: ys[i] for i in (0, 1, size)}
    error_bound = Q(0)
    rounds = 0
    while len(known) < count:
        updates = {}
        for cell in cells:
            saved = [i for i in cell if i in known]
            if len(saved) == 2:
                c = next(i for i in cell if i not in known)
                updates[c] = fit(known, saved[0], saved[1], c)
        assert updates
        known.update(updates)
        error_bound = maximum + 2 * (xs[-1] - xs[0]) * error_bound
        assert max(abs(ys[i] - value) for i, value in known.items()) <= error_bound
        rounds += 1

    # 每点的七个系数取 (1,t)，其中 t 遍历 -3 至 3。
    # 局部 Gram 阵是 diag(7,28)，故杠杆和与复合矩阵的迹可全部用有理数计算。
    totals = [Q(0) for _ in range(count)]
    rows = []
    leverage = []
    for cell in cells:
        i, j, k = [v % size for v in cell]
        row = {}
        lengths = []
        for vertex, t in zip(cell, (j - 3, i - 3, i - 3)):
            row[2 * vertex], row[2 * vertex + 1] = 1, t
            val = Q(1, 7) + Q(t * t, 28)
            totals[vertex] += val
            lengths.append(val)
        rows.append(row)
        leverage.append(lengths)
    assert totals == [2] * count
    gram = {}
    for row in rows:
        for a, b in product(row, repeat=2):
            gram[a, b] = gram.get((a, b), 0) + row[a] * row[b]
    diag = [7, 28] * count
    for a in range(2 * count):
        assert gram[a, a] == diag[a] and gram[a, a ^ 1] == 0
    squared = sum(Q(v * v, diag[a] * diag[b]) for (a, b), v in gram.items() if a // 2 != b // 2)
    assert squared == sum(sum(cur)**2 - sum(t*t for t in cur) for cur in leverage)
    assert squared <= 2 * count * max(sum(cur) for cur in leverage)
    assert 2 * count - rank_rational(rows) <= squared
    return rounds, count, len(cells)


def regular_square_check():
    """有理矩阵上穷举二阶子式，核验逆矩阵的界与未选方程残差。"""
    mat = [(1, 2, 0), (3, -1, 1), (4, 1, 1), (2, 4, 0)]
    assert rank_rational([dict(enumerate(row)) for row in mat]) == 2
    minors = []
    for i, j in combinations(range(len(mat)), 2):
        for k, l in combinations(range(3), 2):
            a, b, c, d = mat[i][k], mat[i][l], mat[j][k], mat[j][l]
            minors.append((abs(a * d - b * c), a * a + b * b + c * c + d * d))
    det, norm_squared = max(minors)
    assert Q(norm_squared, det**2) * sum(sum(x*x for x in row) for row in mat) <= 15
    # 首式为 w+z=0，第二式为 w+z+误差=0，解首式后第二式不自动消失。
    z, gap = Q(1, 17), Q(1, 2**100)
    w = -z
    assert w + z == 0 and w + z + gap != 0
    return len(minors)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    print("三列同档读数数目", ordered_triples(), "传播轮数、标号数和行数", closure_and_trace(), "二阶子式数", regular_square_check())
    n_sid, n_b12 = cramer_anchor_sidon_and_gap_grid()
    print("单锚点面积分解、分离的二次水平数", n_sid, "及三生成元网格形式单项式数", n_b12)
    n_wl, n_wp, nul_w = four_cycle_and_sparse_four_web()
    print("四圈恒等式及固定四方向网的线数", n_wl, "点数", n_wp, "精确零化度", nul_w)
    n_heis, psi_end = lagrange_hilbert_heisenberg()
    print("拉格朗日零点隔离、海森堡群全对唯一边数", n_heis, "及八步粘合反例的剩余量", psi_end)
    dk, rf, rc = layering_central_projection_and_pure_tail()
    print("固定分列网格的精确秩三元组", (dk, rf, rc), "及纯尾交点无首点恢复核验")
    print("几何恒等式、传播和局部线性代数的有限核验通过。")


if __name__ == "__main__":
    main()
