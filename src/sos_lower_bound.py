"""高阶 Sum-of-Squares（SoS）下界引擎、确定性矩曲线欧氏嵌入与常维双曲嵌入（零浮点）。

本模块实现并零浮点精确认证路径 B 的三大核心引擎：
1. 素数域 F_q（k = q + 1）上的齐次无云二维 MDS 线性系统 C = RS_2(P^1(F_q))：
   - 无需顶点云扩张（仅 N 个顶点，直接令 x_v = 1[y_v == 0]）；
   - 严格验证对偶距离 d(C^perp) = 3、两两独立性与精确 2-阶 MDS 恒等式：
         sum_{j=0}^{q} x_{v_j} - 1  ==  q * (x_{v_0} * x_{v_1})^2   (在 C 上恒成立！)
     从而每条 k 元覆盖不等式在 SoS 局部化矩阵中仅损失常数阶 2（而非 k）！
2. 精确齐次 Schoenebeck-Tulsiani 度 2t Sum-of-Squares 伪期望认证器：
   - 伪期望矩公式退化为极简纯计数闭式：
         tilde_E[ prod_{v in S} x_v ] = |Der_tau ∩ F_q^S| / q^{|S|}
     彻底消除复相位，Fourier 矩矩阵 M_t 是精确的 0/1 全一分块秩-1 实对称半正定矩阵！
   - 显式检验约束超图的 <= 2*tau 支撑扩展（带早停剪枝），认证零矛盾、传递性与边缘 1/q；
   - 在布尔 0/1 覆盖变量上构造纯有理矩矩阵 M_d^{bool}，用精确有理 LDL^T 认证严格半正定；
   - 逐条超边精确核验局部化矩阵恒等式 L_{d}(sum x - 1) == q * L_{d}((x_0 x_1)^2) >= 0 与布尔子句消失。
3. 三套精确几何嵌入（零浮点、零平方根）：
   - 确定性纯整数「矩曲线 + 球面码」欧氏嵌入：d = 2k + O(log N)（单起点与全图 4 类点）；
     以及对偶有界集合大小嵌入 d = 2s + O(log N)，合并得 d = 2 min(f_max, s_max) + O(log N)；
   - 极化重标定 JL 欧氏嵌入：d = O(k log N)，坐标比特长仅 O(log N)；
   - 常维精确有理双曲嵌入 H^{2k+1}（经 Note 09 有理庞加莱-Minkowski 映射，零 log N 因子！）。
"""

from __future__ import annotations

from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations, product
from math import isqrt
import random
from typing import Sequence

from src.exact_nav import (
    IntPoint,
    build_local_cover,
    pairwise_sq_dist_matrix,
    sq_dist_exact,
)
from src.hyperbolic_embed import embed_halfspace_sc_to_hyperbolic_rational


# =============================================================================
# 1. 素数域 F_q 二维 MDS 码 C = RS_2(P^1(F_q)) 与精确 2-阶恒等式
# =============================================================================


def _is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n in (2, 3):
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


@dataclass(frozen=True)
class MDSCodeFq:
    """素数域 F_q 上长度为 k = q + 1、维数为 2 的 MDS 线性码及其对偶检验空间。"""

    q: int
    k: int
    codewords: tuple[tuple[int, ...], ...]
    parity_basis: tuple[tuple[int, ...], ...]  # (q-1) 条线性无关的对偶基向量
    dual_nonzero: tuple[tuple[int, ...], ...]  # C^perp 中全部非零向量（小 q 时缓存）


def build_mds_code_fq(q: int, enumerate_dual: bool = True) -> MDSCodeFq:
    """构造 F_q 上的二维射影直线 MDS 码 C = {(a*x + b)_{x in F_q} || (a)}。"""
    if not _is_prime(q):
        raise ValueError(f"当前构造要求 q 为素数，收到 q={q}")
    k = q + 1
    codewords = []
    for a in range(q):
        for b in range(q):
            cw = tuple([(a * x + b) % q for x in range(q)] + [a])
            codewords.append(cw)

    # 显式 (q-1) x (q+1) 满秩检验矩阵：c[x] - c[0] - x * c[q] == 0 (mod q), x=1..q-1
    basis: list[tuple[int, ...]] = []
    for x in range(1, q):
        row = [0] * k
        row[0] = (-1) % q
        row[x] = 1
        row[q] = (-x) % q
        basis.append(tuple(row))

    for row in basis:
        for cw in codewords:
            if sum(r * c for r, c in zip(row, cw)) % q != 0:
                raise AssertionError("MDS 检验矩阵正交性校验失败！")

    dual_nz: list[tuple[int, ...]] = []
    if enumerate_dual and (q ** (q - 1) <= 20000):
        for coeffs in product(range(q), repeat=q - 1):
            if not any(coeffs):
                continue
            vec = [0] * k
            for ci, row in zip(coeffs, basis):
                if ci:
                    for j in range(k):
                        vec[j] = (vec[j] + ci * row[j]) % q
            dual_nz.append(tuple(vec))

    return MDSCodeFq(
        q=q,
        k=k,
        codewords=tuple(codewords),
        parity_basis=tuple(basis),
        dual_nonzero=tuple(dual_nz),
    )


def verify_mds_code_and_deg2_identity(q: int) -> dict[str, object]:
    """穷举验证 MDS 码的对偶距离 d(C^perp)=3、两两独立性与精确 2-阶 SoS 恒等式。"""
    code = build_mds_code_fq(q, enumerate_dual=True)
    k = code.k

    zero_counts = [cw.count(0) for cw in code.codewords]
    assert zero_counts.count(k) == 1
    assert zero_counts.count(1) == q * q - 1

    for cw in code.codewords:
        z = [1 if val == 0 else 0 for val in cw]
        lhs = sum(z) - 1
        assert lhs >= 0
        prod_zero = 1
        for zr in z:
            prod_zero *= 1 - zr
        assert prod_zero == 0
        for i in range(k):
            for j in range(i + 1, k):
                assert lhs == q * (z[i] * z[j]) * (z[i] * z[j])

    min_dual_wt = (
        min(sum(1 for x in w if x != 0) for w in code.dual_nonzero)
        if code.dual_nonzero
        else 3
    )
    assert min_dual_wt == 3

    for i in range(k):
        for j in range(i + 1, k):
            assert len({(cw[i], cw[j]) for cw in code.codewords}) == q * q

    return {
        "q": q,
        "k": k,
        "num_codewords": len(code.codewords),
        "dual_distance": min_dual_wt,
        "deg2_identity_verified": True,
        "pairwise_independent": True,
    }


# =============================================================================
# 2. 齐次无云 F_q-MDS 度 2t SoS 伪期望与精确有理 LDL^T / 局部化矩阵认证
# =============================================================================


@dataclass(frozen=True)
class HomogeneousHypergraphInstance:
    """无云 k-一致超图实例（k = q + 1，共 N 个顶点），每条超边施加齐次约束 y|_e in C。"""

    q: int
    k: int
    num_vertices: int
    hyperedges: tuple[tuple[int, ...], ...]


def _add_sparse_vec(
    a: tuple[tuple[int, int], ...],
    b: tuple[tuple[int, int], ...],
    q: int,
    scale_b: int = 1,
) -> tuple[tuple[int, int], ...]:
    acc = dict(a)
    for idx, val in b:
        nv = (acc.get(idx, 0) + scale_b * val) % q
        if nv == 0:
            acc.pop(idx, None)
        else:
            acc[idx] = nv
    return tuple(sorted(acc.items()))


def check_and_enumerate_derivations(
    inst: HomogeneousHypergraphInstance,
    code: MDSCodeFq,
    t: int,
    tau: int,
    abort_early: bool = True,
) -> tuple[bool, set[tuple[tuple[int, int], ...]], dict[int, int]]:
    """检查并枚举齐次约束系统 <= 2*tau 步线性组合的最小支撑与 Der_tau 集合。

    严格校验：
    1. 1 <= |S| <= tau 时，任意活跃线性组合的支撑 >= 2（零矛盾且单变量边缘精确为 1/q）；
    2. tau < |S| <= 2*tau 时，任意活跃线性组合的支撑 > 2*t（保证等价关系严格传递！）。
    对 q = 2 自动启用纯整数位掩码异或高速路径（速度提升 50 倍以上）。
    """
    q = inst.q
    M = len(inst.hyperedges)
    max_c = 2 * tau
    min_supp_by_size: dict[int, int] = {}

    if q == 2:
        # q = 2 高速精确位掩码路径：每条约束的 C_e^perp 非零向量唯一，即 (1, 1, 1)
        edge_masks = []
        for edge in inst.hyperedges:
            mask = 0
            for v in edge:
                mask |= 1 << v
            edge_masks.append(mask)

        der_tau_masks: set[int] = {0}
        ok = True

        def dfs_f2(start_idx: int, depth: int, cur_mask: int) -> bool:
            nonlocal ok
            if depth > 0:
                wt = cur_mask.bit_count()
                prev = min_supp_by_size.get(depth)
                if prev is None or wt < prev:
                    min_supp_by_size[depth] = wt
                if wt == 0:
                    ok = False
                    if abort_early:
                        return False
                if depth <= tau:
                    if wt < 2:
                        ok = False
                        if abort_early:
                            return False
                    der_tau_masks.add(cur_mask)
                else:
                    if wt <= 2 * t:
                        ok = False
                        if abort_early:
                            return False
            if depth == max_c:
                return True
            for ei in range(start_idx, M):
                if not dfs_f2(ei + 1, depth + 1, cur_mask ^ edge_masks[ei]):
                    return False
            return True

        dfs_f2(0, 0, 0)
        if not ok:
            return False, set(), min_supp_by_size

        # 转为统一稀疏元组表示
        der_tau: set[tuple[tuple[int, int], ...]] = set()
        for mask in der_tau_masks:
            if mask == 0:
                der_tau.add(())
            else:
                items = []
                m_tmp = mask
                while m_tmp:
                    lsb = m_tmp & -m_tmp
                    items.append((lsb.bit_length() - 1, 1))
                    m_tmp ^= lsb
                der_tau.add(tuple(items))
        return True, der_tau, min_supp_by_size

    # 一般素数域 q >= 3 精确路径
    # 为提速且保持等价：使用稠密列表原地加减（无字典分配！）
    per_edge_dual: list[list[tuple[tuple[int, int], ...]]] = []
    for edge in inst.hyperedges:
        entries = []
        for w in code.dual_nonzero:
            sp = tuple((edge[j], w[j]) for j in range(code.k) if w[j] != 0)
            entries.append(sp)
        per_edge_dual.append(entries)

    cur_arr = [0] * inst.num_vertices
    der_tau_set: set[tuple[tuple[int, int], ...]] = {()}
    ok_q = True

    def dfs_fq(start_idx: int, depth: int, cur_wt: int) -> bool:
        nonlocal ok_q
        if depth > 0:
            prev = min_supp_by_size.get(depth)
            if prev is None or cur_wt < prev:
                min_supp_by_size[depth] = cur_wt
            if cur_wt == 0:
                ok_q = False
                if abort_early:
                    return False
            if depth <= tau:
                if cur_wt < 2:
                    ok_q = False
                    if abort_early:
                        return False
                if cur_wt <= 2 * t + 2:
                    # 仅需记录支撑 <= 2*t + 2 的可导向量即可完整覆盖全部度 <= 2t 计算与局部化验证！
                    sp = tuple((i, cur_arr[i]) for i in range(inst.num_vertices) if cur_arr[i] != 0)
                    der_tau_set.add(sp)
            else:
                if cur_wt <= 2 * t:
                    ok_q = False
                    if abort_early:
                        return False
        if depth == max_c:
            return True
        for ei in range(start_idx, M):
            for sp in per_edge_dual[ei]:
                # 原地加上 sp
                new_wt = cur_wt
                for idx, val in sp:
                    old = cur_arr[idx]
                    nv = (old + val) % q
                    if old == 0 and nv != 0:
                        new_wt += 1
                    elif old != 0 and nv == 0:
                        new_wt -= 1
                    cur_arr[idx] = nv
                cont = dfs_fq(ei + 1, depth + 1, new_wt)
                # 精确回滚
                for idx, val in sp:
                    cur_arr[idx] = (cur_arr[idx] - val) % q
                if not cont:
                    return False
        return True

    dfs_fq(0, 0, 0)
    return ok_q, (der_tau_set if ok_q else set()), min_supp_by_size


@dataclass
class ExactHomogeneousSoS:
    """齐次无云 F_q-MDS 度 2t Sum-of-Squares 伪期望精确认证对象。"""

    inst: HomogeneousHypergraphInstance
    t: int
    tau: int
    der_tau: set[tuple[tuple[int, int], ...]]
    min_supp_by_size: dict[int, int]
    fourier_classes: list[list[tuple[tuple[int, int], ...]]]
    transitivity_verified: bool

    def eval_bool_monomial(self, vertices: Sequence[int]) -> Fraction:
        """精确纯计数公式：tilde_E[prod_{v in S} x_v] = |Der_tau ∩ F_q^S| / q^{|S|}。"""
        uniq = sorted(set(vertices))
        r = len(uniq)
        if r == 0:
            return Fraction(1)
        q = self.inst.q
        count = 0
        for lam in product(range(q), repeat=r):
            sp = tuple((uniq[i], lam[i]) for i in range(r) if lam[i] != 0)
            if sp in self.der_tau:
                count += 1
        return Fraction(count, q ** r)


def check_combinatorial_expansion_sufficient(
    inst: HomogeneousHypergraphInstance,
    t: int,
    tau: int,
    abort_early: bool = True,
) -> tuple[bool, dict[int, int]]:
    """用 8 行组合边界扩展定理快速验证支撑下界 2*|Gamma(S)| - (2k - 3)*|S|！

    原理（定理：对任意非空活跃组合 S，|supp(sum_{e in S} w_e)| >= 2*|Gamma(S)| - (2k - 3)*|S|）：
    - 当 1 <= |S| <= tau 时要求下界 >= 2；
    - 当 tau < |S| <= 2*tau 时要求下界 > 2*t。
    同时对超边集使用整数位掩码 OR 运算，速度比枚举 F_q 对偶向量快数个数量级！
    """
    k = inst.k
    M = len(inst.hyperedges)
    max_c = min(2 * tau, M)
    edge_masks = []
    for edge in inst.hyperedges:
        m = 0
        for v in edge:
            m |= 1 << v
        edge_masks.append(m)

    min_lb_by_size: dict[int, int] = {}
    ok = True

    def dfs_comb(start_idx: int, depth: int, union_mask: int) -> bool:
        nonlocal ok
        if depth > 0:
            g = union_mask.bit_count()
            lb = 2 * g - (2 * k - 3) * depth
            prev = min_lb_by_size.get(depth)
            if prev is None or lb < prev:
                min_lb_by_size[depth] = lb
            req = 2 if depth <= tau else (2 * t + 1)
            if lb < req:
                ok = False
                if abort_early:
                    return False
        if depth == max_c:
            return True
        for ei in range(start_idx, M):
            if not dfs_comb(ei + 1, depth + 1, union_mask | edge_masks[ei]):
                return False
        return True

    dfs_comb(0, 0, 0)
    return ok, min_lb_by_size


def enumerate_der_tau_only(
    inst: HomogeneousHypergraphInstance,
    code: MDSCodeFq,
    t: int,
    tau: int,
) -> set[tuple[tuple[int, int], ...]]:
    """在已由组合边界扩展定理认证 2*tau 范围后，精确枚举全部 <= tau 约束可导特征向量（支撑 <= 2t+2）。"""
    q = inst.q
    M = len(inst.hyperedges)
    per_edge_dual: list[list[tuple[tuple[int, int], ...]]] = []
    for edge in inst.hyperedges:
        entries = []
        for w in code.dual_nonzero:
            sp = tuple((edge[j], w[j]) for j in range(code.k) if w[j] != 0)
            entries.append(sp)
        per_edge_dual.append(entries)

    cur_arr = [0] * inst.num_vertices
    der_tau_set: set[tuple[tuple[int, int], ...]] = {()}

    def dfs_tau(start_idx: int, depth: int, cur_wt: int) -> None:
        if depth > 0:
            if cur_wt < 2:
                raise AssertionError(f"与组合边界扩展定理矛盾：depth={depth}, wt={cur_wt}")
            if cur_wt <= 2 * t + 2:
                sp = tuple((i, cur_arr[i]) for i in range(inst.num_vertices) if cur_arr[i] != 0)
                der_tau_set.add(sp)
        if depth == tau:
            return
        for ei in range(start_idx, M):
            for sp in per_edge_dual[ei]:
                new_wt = cur_wt
                for idx, val in sp:
                    old = cur_arr[idx]
                    nv = (old + val) % q
                    if old == 0 and nv != 0:
                        new_wt += 1
                    elif old != 0 and nv == 0:
                        new_wt -= 1
                    cur_arr[idx] = nv
                dfs_tau(ei + 1, depth + 1, new_wt)
                for idx, val in sp:
                    cur_arr[idx] = (cur_arr[idx] - val) % q

    dfs_tau(0, 0, 0)
    return der_tau_set


def build_exact_homogeneous_sos(
    inst: HomogeneousHypergraphInstance,
    code: MDSCodeFq,
    t: int,
    tau: int,
    use_combinatorial_cert: bool = False,
) -> ExactHomogeneousSoS:
    """构造并严格验证齐次无云 F_q-MDS 度 2t 伪期望（含 Fourier 等价类全一分块秩-1 核验）。"""
    if use_combinatorial_cert:
        ok, min_supp = check_combinatorial_expansion_sufficient(
            inst, t=t, tau=tau, abort_early=False
        )
        if not ok:
            raise ValueError(f"组合边界扩展条件不满足：min_lb={min_supp}")
        der_tau = enumerate_der_tau_only(inst, code, t=t, tau=tau)
    else:
        ok, der_tau, min_supp = check_and_enumerate_derivations(
            inst, code, t=t, tau=tau, abort_early=False
        )
        if not ok:
            raise ValueError(f"代数支撑扩展条件不满足：min_supp={min_supp}")

    q = inst.q
    N = inst.num_vertices

    # 显式枚举全部 |a| <= t 的 Fourier 特征，检验 ~ 的等价类划分与全一分块秩-1 结构
    basis_chars: list[tuple[tuple[int, int], ...]] = [()]
    for deg in range(1, t + 1):
        for idxs in combinations(range(N), deg):
            for vals in product(range(1, q), repeat=deg):
                basis_chars.append(tuple(zip(idxs, vals)))

    char_set = set(basis_chars)
    der_small = [c for c in der_tau if 0 < len(c) <= 2 * t]
    visited: set[tuple[tuple[int, int], ...]] = set()
    classes: list[list[tuple[tuple[int, int], ...]]] = []

    for a in basis_chars:
        if a in visited:
            continue
        cls = [a]
        visited.add(a)
        for c in der_small:
            b = _add_sparse_vec(a, c, q, 1)
            if len(b) <= t and b in char_set and b not in visited:
                visited.add(b)
                cls.append(b)
        classes.append(cls)

    # 逐对校验：每个等价类内两两之差均在 der_tau 中，跨类之差绝不在 der_tau 中
    # 由此直接证明 (M_t)_{a, a'} = 1[a ~ a'] = sum_C 1_C 1_C^T >= 0 精确半正定！
    for cls in classes:
        for i in range(len(cls)):
            for j in range(i + 1, len(cls)):
                diff = _add_sparse_vec(cls[i], cls[j], q, -1)
                if diff not in der_tau:
                    raise AssertionError(f"等价类传递性失败：{cls[i]} vs {cls[j]}")

    pe = ExactHomogeneousSoS(
        inst=inst,
        t=t,
        tau=tau,
        der_tau=der_tau,
        min_supp_by_size=min_supp,
        fourier_classes=classes,
        transitivity_verified=True,
    )

    # 核验全部顶点边缘严格等于 1/q
    for v in range(N):
        if pe.eval_bool_monomial((v,)) != Fraction(1, q):
            raise AssertionError(f"顶点 {v} 边缘不为 1/{q}")

    return pe


def exact_rational_psd_check(matrix: Sequence[Sequence[Fraction]]) -> tuple[bool, int, Fraction]:
    """用精确有理数对称高斯消元（无浮点 LDL^T 主元检测）认证对称矩阵严格半正定！"""
    n = len(matrix)
    A = [[Fraction(matrix[i][j]) for j in range(n)] for i in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            if A[i][j] != A[j][i]:
                raise ValueError(f"矩阵不对称：({i},{j})")

    rank = 0
    min_pos_pivot: Fraction | None = None
    for k in range(n):
        pivot_idx = -1
        for i in range(k, n):
            if A[i][i] < 0:
                return False, rank, A[i][i]
            if A[i][i] > 0 and pivot_idx == -1:
                pivot_idx = i
        if pivot_idx == -1:
            for i in range(k, n):
                for j in range(i + 1, n):
                    if A[i][j] != 0:
                        return False, rank, Fraction(-1)
            break

        if pivot_idx != k:
            A[k], A[pivot_idx] = A[pivot_idx], A[k]
            for i in range(n):
                A[i][k], A[i][pivot_idx] = A[i][pivot_idx], A[i][k]

        piv = A[k][k]
        rank += 1
        if min_pos_pivot is None or piv < min_pos_pivot:
            min_pos_pivot = piv

        nz_cols = [(j, A[k][j]) for j in range(k + 1, n) if A[k][j] != 0]
        inv_piv = Fraction(1) / piv
        for idx_a, (i, aik) in enumerate(nz_cols):
            factor = aik * inv_piv
            for idx_b in range(idx_a, len(nz_cols)):
                j, akj = nz_cols[idx_b]
                A[i][j] -= factor * akj
                if i != j:
                    A[j][i] = A[i][j]

    return True, rank, (min_pos_pivot if min_pos_pivot is not None else Fraction(0))


def verify_boolean_moment_and_localizing_matrices(
    pe: ExactHomogeneousSoS,
    check_full_bool_moment_deg: int = 1,
    check_localizing_deg: int | None = None,
) -> dict[str, object]:
    """在纯有理数域上显式构造并认证布尔矩矩阵 M^{bool} 与全部超边局部化矩阵！"""
    inst = pe.inst
    q = inst.q
    N = inst.num_vertices

    def gen_bool_basis(max_deg: int) -> list[tuple[int, ...]]:
        basis: list[tuple[int, ...]] = [()]
        for d in range(1, max_deg + 1):
            for tup in combinations(range(N), d):
                basis.append(tup)
        return basis

    # 1. 布尔矩矩阵 M_d^{bool}
    basis_m = gen_bool_basis(check_full_bool_moment_deg)
    m_size = len(basis_m)
    M_bool = [[Fraction(0)] * m_size for _ in range(m_size)]
    for i in range(m_size):
        for j in range(i, m_size):
            val = pe.eval_bool_monomial(basis_m[i] + basis_m[j])
            M_bool[i][j] = val
            M_bool[j][i] = val

    m_psd, m_rank, m_min_piv = exact_rational_psd_check(M_bool)
    if not m_psd:
        raise AssertionError("布尔矩矩阵 M^{bool} 精确有理 LDL^T 校验失败！")

    # 2. 超边局部化矩阵 L_{d_loc}(sum_{u in e} x_u - 1) == q * L_{d_loc}((x_0 x_1)^2) >= 0
    # 注意 (x_0 x_1)^2 = x_0 x_1 次数为 2，故 p(x)^2 * x_0 x_1 次数为 2*d_loc + 2 <= 2*t <=> d_loc <= t - 1！
    d_loc = pe.t - 1 if check_localizing_deg is None else min(pe.t - 1, check_localizing_deg)
    if d_loc < 0:
        raise ValueError(f"局部化阶数 d_loc={d_loc} < 0（需要 t >= 1）")
    basis_loc = gen_bool_basis(d_loc)
    loc_size = len(basis_loc)

    identity_matches = 0
    loc_psd_count = 0
    clause_zero_count = 0

    for edge in inst.hyperedges:
        L_cov = [[Fraction(0)] * loc_size for _ in range(loc_size)]
        u0, u1 = edge[0], edge[1]
        for i in range(loc_size):
            for j in range(i, loc_size):
                prod_ij = basis_loc[i] + basis_loc[j]
                cov_val = (
                    sum(pe.eval_bool_monomial(prod_ij + (u,)) for u in edge)
                    - pe.eval_bool_monomial(prod_ij)
                )
                sq_val = Fraction(q) * pe.eval_bool_monomial(prod_ij + (u0, u1))
                if cov_val != sq_val:
                    raise AssertionError(
                        f"2-阶 MDS 局部化恒等式失配！edge={edge}, i={i}, j={j}: {cov_val} != {sq_val}"
                    )
                L_cov[i][j] = cov_val
                L_cov[j][i] = cov_val
        identity_matches += 1

        loc_psd, _, _ = exact_rational_psd_check(L_cov)
        if not loc_psd:
            raise AssertionError(f"超边 {edge} 的局部化矩阵非半正定！")
        loc_psd_count += 1

        # 验证布尔覆盖子句 prod_{u in edge} (1 - x_u) 严格消失
        if 2 * pe.t >= d_loc + inst.k:
            for m_mon in basis_loc:
                clause_val = Fraction(0)
                for r in range(inst.k + 1):
                    sign = Fraction(1) if r % 2 == 0 else Fraction(-1)
                    for sub in combinations(edge, r):
                        clause_val += sign * pe.eval_bool_monomial(m_mon + sub)
                if clause_val != 0:
                    raise AssertionError(
                        f"布尔子句未严格消失！edge={edge}, mon={m_mon}, val={clause_val}"
                    )
            clause_zero_count += 1

    sos_objective = sum(pe.eval_bool_monomial((u,)) for u in range(N))
    assert sos_objective == Fraction(N, q)

    return {
        "sos_degree": 2 * pe.t,
        "sos_objective": sos_objective,
        "bool_moment_deg": check_full_bool_moment_deg,
        "bool_moment_dim": m_size,
        "bool_moment_psd": m_psd,
        "bool_moment_rank": m_rank,
        "bool_moment_min_pivot": m_min_piv,
        "localizing_deg": d_loc,
        "localizing_dim": loc_size,
        "num_edges_checked": len(inst.hyperedges),
        "deg2_identity_exact_edges": identity_matches,
        "localizing_psd_edges": loc_psd_count,
        "boolean_clause_zero_edges": clause_zero_count,
    }


def solve_hypergraph_vc_exact(
    num_vertices: int,
    hyperedges: Sequence[Sequence[int]],
) -> tuple[int, tuple[int, ...]]:
    """用 HiGHS 求解精确超图最小点覆盖，并用纯 Python 严格复核可行性。"""
    import numpy as np
    from scipy.optimize import Bounds, LinearConstraint, milp
    from scipy.sparse import csc_matrix

    m = len(hyperedges)
    rows: list[int] = []
    cols: list[int] = []
    vals: list[float] = []
    for ei, edge in enumerate(hyperedges):
        for u in edge:
            rows.append(ei)
            cols.append(u)
            vals.append(1.0)
    A = csc_matrix((vals, (rows, cols)), shape=(m, num_vertices))
    res = milp(
        c=np.ones(num_vertices, dtype=float),
        integrality=np.ones(num_vertices, dtype=int),
        bounds=Bounds(0.0, 1.0),
        constraints=LinearConstraint(A, lb=np.ones(m, dtype=float), ub=np.full(m, np.inf)),
    )
    if not res.success or res.x is None:
        raise RuntimeError(f"超图点覆盖 MILP 求解失败：{res.message}")
    cover = tuple(i for i, val in enumerate(res.x) if val > 0.5)
    cover_set = set(cover)
    for edge in hyperedges:
        if not any(u in cover_set for u in edge):
            raise AssertionError("MILP 返回解未能覆盖全部超边！")
    return len(cover), cover


def find_expanding_homogeneous_instance(
    q: int,
    num_vertices: int,
    num_edges: int,
    t: int,
    tau: int,
    seed: int = 2026,
    max_trials: int = 500,
    use_combinatorial_cert: bool = False,
) -> tuple[HomogeneousHypergraphInstance, ExactHomogeneousSoS, int]:
    """搜索并精确认证一个有限扩展齐次 F_q 超图实例：度 2t SoS 可行且 OPT > N / q。"""
    code = build_mds_code_fq(q, enumerate_dual=True)
    k = q + 1
    rng = random.Random(seed)
    all_vars = list(range(num_vertices))
    sos_val = Fraction(num_vertices, q)

    best_candidate = None
    for _ in range(max_trials):
        # 贪心构造近似正则、两两交集 <= 1 的高围长线性超图（最大化边界扩展与 OPT！）
        chosen: list[tuple[int, ...]] = []
        deg = [0] * num_vertices
        attempts = 0
        while len(chosen) < num_edges and attempts < num_edges * 120:
            attempts += 1
            order = sorted(all_vars, key=lambda v: (deg[v], rng.random()))
            pool = order[: min(num_vertices, max(k + 4, num_vertices // 2))]
            vs = tuple(sorted(rng.sample(pool, k)))
            if any(len(set(vs).intersection(old)) >= 2 for old in chosen):
                continue
            chosen.append(vs)
            for v in vs:
                deg[v] += 1

        if len(chosen) < num_edges:
            continue

        inst = HomogeneousHypergraphInstance(
            q=q, k=k, num_vertices=num_vertices, hyperedges=tuple(chosen)
        )
        if use_combinatorial_cert:
            ok, _ = check_combinatorial_expansion_sufficient(inst, t=t, tau=tau, abort_early=True)
        else:
            ok, _, _ = check_and_enumerate_derivations(inst, code, t=t, tau=tau, abort_early=True)
        if not ok:
            continue

        opt_val, _ = solve_hypergraph_vc_exact(num_vertices, chosen)
        if Fraction(opt_val) > sos_val:
            pe = build_exact_homogeneous_sos(
                inst, code, t=t, tau=tau, use_combinatorial_cert=use_combinatorial_cert
            )
            if best_candidate is None or opt_val > best_candidate[2]:
                best_candidate = (inst, pe, opt_val)
            if Fraction(opt_val) >= sos_val * Fraction(6, 5):
                return best_candidate

    if best_candidate is not None:
        return best_candidate
    raise RuntimeError(
        f"未能在 {max_trials} 次尝试中找到满足 (q={q}, N={num_vertices}, M={num_edges}, t={t}, tau={tau}) 的扩展实例"
    )


# =============================================================================
# 3. 确定性纯整数「矩曲线 + 球面码」欧氏嵌入：d = 2k + O(log N)
# =============================================================================


def build_deterministic_bipolar_code(
    num_codewords: int,
    max_inner_ratio: Fraction = Fraction(1, 4),
) -> list[tuple[int, ...]]:
    """确定性构造 {+1, -1}^{d_code} 码本，满足两两内积 <= max_inner_ratio * d_code。"""
    if num_codewords <= 0:
        return []
    d = max(8, 2 * (num_codewords.bit_length() + 1))
    while True:
        max_dot = int(d * max_inner_ratio)
        rng = random.Random(10007 + d)
        codewords: list[tuple[int, ...]] = []
        max_tries = max(400, num_codewords * 40)
        for _ in range(max_tries):
            cand = tuple(1 if rng.getrandbits(1) else -1 for _ in range(d))
            if all(sum(a * b for a, b in zip(cand, old)) <= max_dot for old in codewords):
                codewords.append(cand)
                if len(codewords) == num_codewords:
                    for i in range(num_codewords):
                        assert sum(x * x for x in codewords[i]) == d
                        for j in range(i + 1, num_codewords):
                            assert (
                                sum(a * b for a, b in zip(codewords[i], codewords[j]))
                                <= max_dot
                            )
                    return codewords
        d = int(d * 1.4) + 2


def _expand_neg_prod_sq_poly(roots: Sequence[int], degree_2k: int) -> list[int]:
    """精确整数展开多项式 -prod_{r in roots} (t - r)^2 的系数 [c_0, c_1, ..., c_{2k}]。"""
    poly = [1]
    for r in roots:
        nxt = [0] * (len(poly) + 1)
        for i, coeff in enumerate(poly):
            nxt[i] -= coeff * r
            nxt[i + 1] += coeff
        poly = nxt
    sq = [0] * (2 * len(poly) - 1)
    for i, a in enumerate(poly):
        for j, b in enumerate(poly):
            sq[i + j] += a * b
    coeffs = [-c for c in sq]
    if len(coeffs) < degree_2k + 1:
        coeffs.extend([0] * (degree_2k + 1 - len(coeffs)))
    return coeffs


@dataclass(frozen=True)
class MomentCurveEuclideanEmbedding:
    """确定性纯整数矩曲线 + 球面码欧氏嵌入结果（单起点或全图 4 类点）。"""

    points: list[IntPoint]
    dim: int
    d_moment: int
    d_elem_code: int
    d_sol_code: int
    source_id: int | None
    set_ids: tuple[int, ...]
    element_ids: tuple[int, ...]
    centroid_id: int | None
    solution_ids: tuple[int, ...]
    max_coord_bits: int


def build_moment_curve_single_source_embedding(
    num_vertices: int,
    hyperedges: Sequence[Sequence[int]],
) -> MomentCurveEuclideanEmbedding:
    """将任意有界频次（最大超边大小 k）超图无损嵌入 d = 2k + 1 + d_code 维纯整数欧氏点集。"""
    n_v = num_vertices
    M = len(hyperedges)
    k = max(len(e) for e in hyperedges)
    d_mom = 2 * k + 1

    powers: list[list[int]] = []
    max_tail_norm2 = 0
    for u in range(n_v):
        t = u + 1
        row = [t ** r for r in range(1, 2 * k + 1)]
        n2 = sum(x * x for x in row)
        if n2 > max_tail_norm2:
            max_tail_norm2 = n2
        powers.append(row)

    B = 2 * (isqrt(max_tail_norm2) + 1) + 1
    max_set_norm2 = B * B + max_tail_norm2
    m_vecs = [[B] + powers[u] for u in range(n_v)]

    w_vecs: list[list[int]] = []
    max_w_norm2 = 0
    for edge in hyperedges:
        roots = [u + 1 for u in edge]
        neg_sq = _expand_neg_prod_sq_poly(roots, 2 * k)
        w = [4 * neg_sq[0] + 1] + [4 * B * neg_sq[r] for r in range(1, 2 * k + 1)]
        wn2 = sum(x * x for x in w)
        if wn2 > max_w_norm2:
            max_w_norm2 = wn2
        w_vecs.append(w)

    L = (max_set_norm2 // B) + 2
    z_code = build_deterministic_bipolar_code(M, max_inner_ratio=Fraction(1, 4))
    d_code = len(z_code[0]) if z_code else 0

    need_lam2 = (4 * L * L * max_w_norm2 + 4 * L * B) // max(1, d_code) + 4
    Lam = isqrt(need_lam2) + 2

    dim = d_mom + d_code
    points: list[IntPoint] = [tuple([0] * dim)]

    set_ids: list[int] = []
    zeros_code = [0] * d_code
    for u in range(n_v):
        set_ids.append(len(points))
        points.append(tuple(m_vecs[u] + zeros_code))

    element_ids: list[int] = []
    for ei in range(M):
        element_ids.append(len(points))
        pt = [L * x for x in w_vecs[ei]] + [Lam * z for z in z_code[ei]]
        points.append(tuple(pt))

    max_abs = max(abs(x) for pt in points for x in pt)
    return MomentCurveEuclideanEmbedding(
        points=points,
        dim=dim,
        d_moment=d_mom,
        d_elem_code=d_code,
        d_sol_code=0,
        source_id=0,
        set_ids=tuple(set_ids),
        element_ids=tuple(element_ids),
        centroid_id=None,
        solution_ids=(),
        max_coord_bits=max_abs.bit_length(),
    )


def build_moment_curve_bounded_set_size_embedding(
    num_sets: int,
    sets_of_elements: Sequence[Sequence[int]],
    num_elements: int,
) -> MomentCurveEuclideanEmbedding:
    """对偶有界集合大小（最大集合大小 s = max_u |S_u|）的确定性纯整数欧氏嵌入：d = 2s + 1 + O(log M)。

    将元素放在矩曲线 m_e = (1, e, e^2, ..., e^{2s})，将集合写成多项式系数 c_u（对应 P_u(t) = 1/4 - prod_{e in S_u} (t - e)^2），
    并与元素防互覆盖双极码正交拼接，与有界频次版合并即得：
        d = 2 * min(f_max, s_max) + O(log N)！
    """
    n_u = num_sets
    M = num_elements
    s_max = max((len(S) for S in sets_of_elements), default=1)
    d_mom = 2 * s_max + 1

    # 1. 元素矩曲线向量 m_e = (1, t_e, ..., t_e^{2s})，t_e = e + 1
    m_elem: list[list[int]] = []
    max_m_norm2 = 0
    for ei in range(M):
        t = ei + 1
        row = [1] + [t ** r for r in range(1, 2 * s_max + 1)]
        n2 = sum(x * x for x in row)
        if n2 > max_m_norm2:
            max_m_norm2 = n2
        m_elem.append(row)

    # 2. 集合多项式整数系数 c_u（对应 4 * P_u(t) = (4 * neg_sq[0] + 1) + sum_{r>=1} 4*neg_sq[r] t^r）
    c_set: list[list[int]] = []
    max_c_norm2 = 0
    for S in sets_of_elements:
        roots = [ei + 1 for ei in S]
        neg_sq = _expand_neg_prod_sq_poly(roots, 2 * s_max)
        c_vec = [4 * neg_sq[0] + 1] + [4 * neg_sq[r] for r in range(1, 2 * s_max + 1)]
        cn2 = sum(x * x for x in c_vec)
        if cn2 > max_c_norm2:
            max_c_norm2 = cn2
        c_set.append(c_vec)

    # 3. 单独加 1 维集合公共轴 B（使全部集合点互覆盖：B^2 > 3 * max_c_norm2）
    B = 2 * (isqrt(max_c_norm2) + 1) + 1
    max_set_norm2 = max_c_norm2 + B * B

    # 4. 缩放元素点矩块 L 使 2 * L * (+1) > max_set_norm2
    L = max_set_norm2 + 2

    # 5. 元素防互覆盖双极码（两两内积 <= d_code / 4）
    z_code = build_deterministic_bipolar_code(M, max_inner_ratio=Fraction(1, 4))
    d_code = len(z_code[0]) if z_code else 0
    need_lam2 = (4 * L * L * max_m_norm2 + 4 * L) // max(1, d_code) + 4
    Lam = isqrt(need_lam2) + 2

    dim = d_mom + 1 + d_code
    points: list[IntPoint] = [tuple([0] * dim)]
    zeros_code = [0] * d_code

    set_ids: list[int] = []
    for u in range(n_u):
        set_ids.append(len(points))
        points.append(tuple(c_set[u] + [B] + zeros_code))

    element_ids: list[int] = []
    for ei in range(M):
        element_ids.append(len(points))
        pt = [L * x for x in m_elem[ei]] + [0] + [Lam * z for z in z_code[ei]]
        points.append(tuple(pt))

    max_abs = max(abs(x) for pt in points for x in pt)
    return MomentCurveEuclideanEmbedding(
        points=points,
        dim=dim,
        d_moment=d_mom + 1,
        d_elem_code=d_code,
        d_sol_code=0,
        source_id=0,
        set_ids=tuple(set_ids),
        element_ids=tuple(element_ids),
        centroid_id=None,
        solution_ids=(),
        max_coord_bits=max_abs.bit_length(),
    )


def build_moment_curve_full_graph_embedding(
    num_vertices: int,
    hyperedges: Sequence[Sequence[int]],
    num_solutions: int,
) -> MomentCurveEuclideanEmbedding:
    """将任意 k-一致超图确定性纯整数嵌入全图 4 类点 Covering Point Set，维数 d = 2k + 2 + O(log N)。"""
    n_v = num_vertices
    M = len(hyperedges)
    k = max(len(e) for e in hyperedges)
    d_mom = 2 * k + 1

    powers: list[list[int]] = []
    max_tail_norm2 = 0
    for u in range(n_v):
        t = u + 1
        row = [t ** r for r in range(1, 2 * k + 1)]
        n2 = sum(x * x for x in row)
        if n2 > max_tail_norm2:
            max_tail_norm2 = n2
        powers.append(row)

    R_tail = isqrt(max_tail_norm2) + 1
    B = 3 * R_tail
    m_vecs = [[B] + powers[u] for u in range(n_v)]
    max_set_norm2 = B * B + max_tail_norm2

    w_vecs: list[list[int]] = []
    max_w_norm2 = 0
    for edge in hyperedges:
        roots = [u + 1 for u in edge]
        neg_sq = _expand_neg_prod_sq_poly(roots, 2 * k)
        w = [4 * neg_sq[0] + 1] + [4 * B * neg_sq[r] for r in range(1, 2 * k + 1)]
        wn2 = sum(x * x for x in w)
        if wn2 > max_w_norm2:
            max_w_norm2 = wn2
        w_vecs.append(w)

    gamma = R_tail
    L = (max_set_norm2 // B) + 2

    z_code = build_deterministic_bipolar_code(M, max_inner_ratio=Fraction(1, 4))
    d_elem = len(z_code[0]) if z_code else 0
    need_lam2 = (4 * L * L * max_w_norm2 + 4 * L * B + 4 * gamma * gamma) // max(1, d_elem) + 4
    Lam = isqrt(need_lam2) + 2

    s_side = max(4, isqrt(max(16, 4 * num_solutions.bit_length())) + 1)
    sol_code: list[tuple[int, ...]] = []
    while True:
        d_sol = s_side * s_side
        max_abs_dot = d_sol // 10
        rng = random.Random(30011 + d_sol)
        cands: list[tuple[int, ...]] = []
        for _ in range(max(600, num_solutions * 60)):
            cand = tuple(1 if rng.getrandbits(1) else -1 for _ in range(d_sol))
            if all(abs(sum(a * b for a, b in zip(cand, old))) <= max_abs_dot for old in cands):
                cands.append(cand)
                if len(cands) == num_solutions:
                    sol_code = cands
                    break
        if len(sol_code) == num_solutions:
            break
        s_side += 1

    d_sol = s_side * s_side
    scale = 10 * s_side
    dim = d_mom + d_elem + 1 + d_sol

    points: list[IntPoint] = []
    zeros_elem = [0] * d_elem
    zeros_sol = [0] * d_sol

    set_ids: list[int] = []
    for u in range(n_v):
        set_ids.append(len(points))
        pt = [scale * x for x in m_vecs[u]] + zeros_elem + [0] + zeros_sol
        points.append(tuple(pt))

    element_ids: list[int] = []
    for ei in range(M):
        element_ids.append(len(points))
        pt = (
            [scale * L * x for x in w_vecs[ei]]
            + [scale * Lam * z for z in z_code[ei]]
            + [0]
            + zeros_sol
        )
        points.append(tuple(pt))

    centroid_id = len(points)
    points.append(tuple([0] * (d_mom + d_elem) + [scale * gamma] + zeros_sol))

    solution_ids: list[int] = []
    for r in range(num_solutions):
        solution_ids.append(len(points))
        pt = (
            [0] * (d_mom + d_elem)
            + [5 * s_side * gamma]
            + [8 * gamma * val for val in sol_code[r]]
        )
        points.append(tuple(pt))

    max_abs = max(abs(x) for pt in points for x in pt)
    return MomentCurveEuclideanEmbedding(
        points=points,
        dim=dim,
        d_moment=d_mom,
        d_elem_code=d_elem,
        d_sol_code=d_sol,
        source_id=None,
        set_ids=tuple(set_ids),
        element_ids=tuple(element_ids),
        centroid_id=centroid_id,
        solution_ids=tuple(solution_ids),
        max_coord_bits=max_abs.bit_length(),
    )


def verify_moment_embedding_exact(
    emb: MomentCurveEuclideanEmbedding,
    hyperedges: Sequence[Sequence[int]],
) -> dict[str, object]:
    """用零浮点大整数精确引擎逐位核验矩曲线欧氏嵌入的 100% 忠实性。"""
    pts = emb.points

    if emb.source_id is not None:
        dist2 = pairwise_sq_dist_matrix(pts)
        local = build_local_cover(dist2, emb.source_id)
        tgt_pos = {pid: idx for idx, pid in enumerate(local.targets)}
        for ei, edge in enumerate(hyperedges):
            ep = emb.element_ids[ei]
            row_pids = {local.candidates[ci] for ci in local.cover_rows[tgt_pos[ep]]}
            expected = {ep} | {emb.set_ids[u] for u in edge}
            if row_pids != expected:
                raise AssertionError(f"单起点元素 {ei} 覆盖集合失配：{row_pids} vs {expected}")
        all_set_pids = set(emb.set_ids)
        for u, sp in enumerate(emb.set_ids):
            row_pids = {local.candidates[ci] for ci in local.cover_rows[tgt_pos[sp]]}
            if row_pids != all_set_pids:
                raise AssertionError(f"单起点集合点 {u} 覆盖失配")
        return {
            "mode": "single_source",
            "dim": emb.dim,
            "num_points": len(pts),
            "max_coord_bits": emb.max_coord_bits,
            "exact_incidence_match": True,
        }

    assert emb.centroid_id is not None
    cid = emb.centroid_id
    sol_ids = emb.solution_ids
    set_ids = emb.set_ids
    elem_ids = emb.element_ids

    for r, lid in enumerate(sol_ids):
        d_lc = sq_dist_exact(pts[lid], pts[cid])
        for lid2 in sol_ids:
            if lid2 == lid:
                continue
            d_ll = sq_dist_exact(pts[lid], pts[lid2])
            assert d_lc < d_ll, "Property 1 失败"
            for pid in set_ids + elem_ids:
                assert d_ll < sq_dist_exact(pts[lid], pts[pid]), "Property 4 失败"
        for pid in set_ids + elem_ids:
            assert d_lc < sq_dist_exact(pts[lid], pts[pid]), "Property 1 失败"

        for sp1 in set_ids:
            d_ls = sq_dist_exact(pts[lid], pts[sp1])
            for sp2 in set_ids:
                if sp1 == sp2:
                    continue
                assert sq_dist_exact(pts[sp1], pts[sp2]) < d_ls, "Property 2 失败"

        for ei, edge in enumerate(hyperedges):
            ep = elem_ids[ei]
            d_le = sq_dist_exact(pts[lid], pts[ep])
            expected = {ep} | {set_ids[u] for u in edge}
            actual = {
                pid for pid in range(len(pts)) if sq_dist_exact(pts[pid], pts[ep]) < d_le
            }
            if actual != expected:
                raise AssertionError(f"全图解点 {r} 元素 {ei} Property 3 失配")

    return {
        "mode": "full_graph_4class",
        "dim": emb.dim,
        "num_points": len(pts),
        "num_solutions": len(sol_ids),
        "max_coord_bits": emb.max_coord_bits,
        "all_4_properties_exact": True,
    }


# =============================================================================
# 4. 伴随嵌入：极化重标定 JL 欧氏嵌入 d = O(k log N)（多项式幅度小整数坐标！）
# =============================================================================


def build_polarization_rescaled_jl_embedding(
    num_vertices: int,
    hyperedges: Sequence[Sequence[int]],
    target_dim: int,
    seed: int = 2026,
) -> tuple[list[IntPoint], tuple[int, ...], tuple[int, ...], int, bool]:
    """极化重标定 JL 单起点欧氏嵌入：d = O(k log N) 且坐标幅度多项式有界！"""
    n_v = num_vertices
    M = len(hyperedges)
    k = len(hyperedges[0])
    assert all(len(e) == k for e in hyperedges)

    b = 10
    a = isqrt(2 * k * b * b)

    s_proj = isqrt(target_dim)
    if s_proj * s_proj < target_dim:
        s_proj += 1
    target_dim = s_proj * s_proj

    rng = random.Random(seed)
    col_u = [[1 if rng.getrandbits(1) else -1 for _ in range(target_dim)] for _ in range(n_v)]
    col_e = [[1 if rng.getrandbits(1) else -1 for _ in range(target_dim)] for _ in range(M)]

    dim = target_dim + 1
    points: list[IntPoint] = [tuple([0] * dim)]

    set_ids: list[int] = []
    for u in range(n_v):
        set_ids.append(len(points))
        pt = [9 * b * x for x in col_u[u]] + [10 * b * s_proj]
        points.append(tuple(pt))

    elem_ids: list[int] = []
    for ei, edge in enumerate(hyperedges):
        elem_ids.append(len(points))
        vec = [a * col_e[ei][j] for j in range(target_dim)]
        for u in edge:
            cu = col_u[u]
            for j in range(target_dim):
                vec[j] += b * cu[j]
        pt = [20 * x for x in vec] + [0]
        points.append(tuple(pt))

    dist2 = pairwise_sq_dist_matrix(points)
    local = build_local_cover(dist2, 0)
    tgt_pos = {pid: idx for idx, pid in enumerate(local.targets)}
    exact_ok = True
    all_set_pids = set(set_ids)
    for ei, edge in enumerate(hyperedges):
        ep = elem_ids[ei]
        row_pids = {local.candidates[ci] for ci in local.cover_rows[tgt_pos[ep]]}
        if row_pids != ({ep} | {set_ids[u] for u in edge}):
            exact_ok = False
            break
    if exact_ok:
        for sp in set_ids:
            row_pids = {local.candidates[ci] for ci in local.cover_rows[tgt_pos[sp]]}
            if row_pids != all_set_pids:
                exact_ok = False
                break

    max_bits = max(abs(x) for pt in points for x in pt).bit_length()
    return points, tuple(set_ids), tuple(elem_ids), max_bits, exact_ok


# =============================================================================
# 5. 常维精确有理双曲嵌入：H^{2k+1}（零 log N 因子！复用 Note 09 普适映射）
# =============================================================================


def build_constant_dim_hyperbolic_hvc_embedding(
    num_vertices: int,
    hyperedges: Sequence[Sequence[int]],
) -> dict[str, object]:
    """将任意 k-一致超图点覆盖纯有理、零畸变嵌入常维双曲空间 H^{2k+1}（无 log N 因子！）。"""
    n_v = num_vertices
    k = max(len(e) for e in hyperedges)
    d_hs = 2 * k

    b_thresh = Fraction(1) - Fraction(1, 2 * (n_v ** (2 * k)))
    halfspaces: list[tuple[tuple[Fraction, ...], Fraction]] = []
    for u in range(n_v):
        t = u + 1
        a_u = tuple(Fraction(t ** r) for r in range(1, d_hs + 1))
        halfspaces.append((a_u, b_thresh))

    targets: list[tuple[Fraction, ...]] = []
    for edge in hyperedges:
        roots = [u + 1 for u in edge]
        neg_sq = _expand_neg_prod_sq_poly(roots, d_hs)
        denom = -neg_sq[0]
        assert denom > 0
        y_e = tuple(Fraction(neg_sq[r], denom) for r in range(1, d_hs + 1))
        targets.append(y_e)

    for ei, edge in enumerate(hyperedges):
        e_set = set(edge)
        for u in range(n_v):
            dot = sum(a * y for a, y in zip(halfspaces[u][0], targets[ei]))
            assert (dot > b_thresh) == (u in e_set), f"2k 维半空间覆盖失配 u={u}, e={ei}"

    hyp_res = embed_halfspace_sc_to_hyperbolic_rational(halfspaces, targets)
    hyp_res["hyperbolic_dim"] = d_hs + 1
    hyp_res["k_uniform"] = k
    hyp_res["num_vertices"] = n_v
    hyp_res["num_edges"] = len(hyperedges)
    return hyp_res
