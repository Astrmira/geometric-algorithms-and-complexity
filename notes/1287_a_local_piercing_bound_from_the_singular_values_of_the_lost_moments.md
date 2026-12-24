# 1287　在参数小球上通过丢失方向的奇异值直接预选刺点

2026-12-24 UTC · 手册第 2 问 · [仿射梯度](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#main) · [定半径球](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只剩一个 $k$ 维问题

沿用 1286 的归一化坐标，$\eta=1/M$，$S_{00}=1$。设 $\pi$ 是 $(S,v)$ 空间上的仿射映射，线性部分的核为 $K\subseteq\mathcal H_k$，$W_p(H,h)=h-Hp$。只考虑经 1286 式 (2) 后含半径 $\rho$ 球的测试，全部 $p$ 在固定有界盒中。

**引理 1。** 可固定常数份矩阵 $S_*$ 和向量 $e_*$。每个测试的投影中，对于至少一份这样的选择，包含
$$
 \left\{\pi(S_*,v):
      v\in S_*p+\eta e_*+
                W_p\big(\overline B_K(0,\gamma)\big)
                         +\overline B(0,\gamma\eta)\right\}.        \tag{1}
$$
其中 $\gamma>0$ 只依赖 $k,\rho$。矩阵 $S_*$ 与其范数界为预给的，不依赖所选子集。

**证明。** 球心在固定有界盒中，因为真值为 $(uu^\top,ue)$，$|e|\le1$。取常数网格找出距球心至多 $\rho/4$ 的 $(S_*,e_*)$，在 $S_{00}=1$ 内操作。若 $(H,h)\in K$ 范数至多 $\gamma$ 且 $\|\xi\|\le\gamma$，则 $(S_*-H,e_*+\xi)$ 在球内，取 $\gamma\le\rho/4$ 即可。回到原坐标后加上核元素 $(H,h)$，得
$$
    (S_*,S_*p+\eta e_*+h-Hp+\eta\xi).
$$
加核元素不改变投影，得到 (1)。$\square$

<a id="local"></a>

## 2　每个大奇异值省一次网格枚举

**引理 2。** 设 $1\le r\le k$，$\eta\le L\le C_0$，$C_0$ 固定，且 $\sigma_r(W_{p_0})\ge c L$，$c>0$ 固定。只需
$$
                        O_{k,\rho,c,C_0}\big((L/\eta)^{k-r}\big)    \tag{2}
$$
个点，就可命中所有 $p$ 满足 $\|p-p_0\|\le c_1 L$ 的这些投影测试，其中 $c_1>0$ 是只依赖给定常数的充分小常数。允许 $K$ 改变，费用常数一致。半径 $C_2\eta$ 的任意参数球，无需奇异值条件，只需常数费用。

**证明。** 固定 (1) 的一份 $S_*,e_*$。以 $W_{p_0}$ 的前 $r$ 个右奇异向量张成的空间为 $A\subseteq K$，对应左空间为 $U\subseteq\mathbb R^k$。在 $A$ 上，$P_U W_{p_0}$ 的最小奇异值至少为 $cL$，$P_{U^\perp} W_{p_0}$ 为零。且
$$
                         \|W_p-W_{p_0}\|\le\|p-p_0\| .
$$
取 $c_1<c/2$，则 $P_U W_p|_A$ 仍可逆，逆范数至多 $2/(cL)$。

令 $v_0=S_*p_0+\eta e_*$。对每个所考虑的 $p$ 解出 $a\in A$，使
$$
                    P_U\big(S_*(p-p_0)+W_p a\big)=0 .
$$
有 $\|a\|\le 2\|S_*\| c_1/c$，故可让它至多为 $\gamma$。在 $U^\perp$ 中，此时
$$
             w=S_*(p-p_0)+W_p a,\qquad
             \|w\|\le c_1 L(\|S_*\|+\gamma) .
$$
这用到了 $P_{U^\perp}W_{p_0}a=0$，不要求前 $r$ 个奇异值大小相近。预先只在 $U^\perp$ 这只球上取半径 $\gamma\eta$ 的网格覆盖，点 $w'$ 给出候选 $\pi(S_*,v_0+w')$。由 (1) 必有一个命中。候选数满足 (2)。遍历常数份 $S_*,e_*$ 即可。末句在整个 $k$ 维空间直接取网格，令 $a=0$。$\square$

<a id="english"></a>

## English proof

Let $\pi$ be an affine projection of the moments of 1286, with kernel $K$ for its linear part. Consider tests whose normalized images (2) of 1286 contain balls of radius $\rho$. Their centers have bounded norms. Take a fixed finite mesh of pairs $(S_*,e_*)$ with $(S_*)_{00}=1$ such that some pair is within $\rho/4$ of each center. For $\|(H,h)\|\le\gamma$ in $K$ and $\|\xi\|\le\gamma$, with $\gamma\le\rho/4$, the pair $(S_*-H,e_*+\xi)$ belongs to the ball. Undo normalization and add the kernel element $(H,h)$. This proves the inclusion (1).

Suppose $\eta=1/M\le L\le C_0$ and $\sigma_r(W_{p_0})\ge cL$ for $1\le r\le k$. Then for some sufficiently small fixed $c_1>0$ all such projected tests with $\|p-p_0\|\le c_1 L$ are hit by $O((L/\eta)^{k-r})$ points. Indeed let $A,U$ be the leading right and left singular spaces of dimension $r$ at $p_0$. Since $\|W_p-W_{p_0}\|\le\|p-p_0\|$, the map $P_U W_p|_A$ has inverse norm at most $2/(cL)$ for $c_1<c/2$. Solve for $a\in A$ so that $w=S_*(p-p_0)+W_p a$ lies in $U^\perp$. The norm of $a$ is at most $2\|S_*\|c_1/c\le\gamma$. Since $P_{U^\perp}W_{p_0}a=0$ we get $\|w\|\le c_1 L(\|S_*\|+\gamma)$ regardless of the largest singular value.

For each mesh pair cover this last ball in $U^\perp$ at radius $\gamma\eta$. Each center $w'$ gives the point $\pi(S_*,S_*p_0+\eta e_*+w')$. Inclusion (1) proves a hit. A parameter ball of radius $O(\eta)$ costs only a constant number of points without a singular value condition by using a mesh in all $k$ dimensions.
