# 2357　两端近似低秩也能保留全部边，精度的主幂损失可任意小

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2349](2349_bounded_local_rank_on_both_ends_splits_into_bounded_rank_components.md) · [2352](2352_recovering_a_finite_cloud_by_differentiating_a_projection.md) · [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md) · [2356](2356_alternating_at_two_ends_with_a_shared_precision_budget.md) · [有限核验](../experiments/handbook_20261223/projected_roots_exterior_products_and_weighted_peeling.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

给固定 $C,d,\delta>0$ 和 $0<\theta<\rho$，$d$ 是正整数。任取至多 $m^C$ 条边的二部图，允许重边。每条边赋实内积空间中的向量 $v_e$，$\|v_e\|\le m^C$，环境维数不限。在每个顶点 $p$ 有一个维数至多 $d$ 的线性子空间 $L_p$，对相接的所有边有
$$
                            \operatorname{dist}(v_e,L_p)
                                              \le e^{-m^\rho} .      \tag{1}
$$

**定理。** 有常数 $K=K(C,d,\delta,\theta,\rho)$，可将全部边分成若干类，每个顶点至多遇见 $m^\delta$ 类，每一类有一个共同的至多 $K$ 维线性子空间 $L$，满足
$$
                          \operatorname{dist}(v_e,L)
                                               \le e^{-m^\theta}
                                      \quad\text{对本类全部边}.     \tag{2}
$$
对所有 $m\ge2$ 成立。按类拆开顶点后也可对每个连通分量使用 (2)。$\theta$ 可任意接近 $\rho$，此时 $K$ 可能变大。[2349](2349_bounded_local_rank_on_both_ends_splits_into_bounded_rank_components.md#s1) 的精确结论另有独立证明。

<a id="s2"></a>

## 2　参数次序

只需对充分大 $m$ 证明。在 $\theta$ 与 $\rho$ 之间依次插入固定常数
$$
            \theta<\theta_1<\lambda<\mu<\gamma_0<\gamma_1
                                          <\gamma_2<\rho_1<\rho .
$$
取 $0<\eta<\delta/5$。用 $C_1=10(C+1)$。取 $\alpha>0$ 小到
$$
       \alpha<\min(\mu,\gamma_0-\mu,\eta/4),\qquad
                             \alpha c_d<\eta/2 ,
$$
其中 $c_d$ 取 [2356](2356_alternating_at_two_ends_with_a_shared_precision_budget.md#s1) 的指数。用 $C_1,\alpha$ 选 [2352](2352_recovering_a_finite_cloud_by_differentiating_a_projection.md#s1) 的 $r$，再据 [2356](2356_alternating_at_two_ends_with_a_shared_precision_budget.md#s1) 式 (1) 选 $K$。最后才把环境维数取为 $M=K+1$。允许把 $K$ 向上取整。

<a id="s3"></a>

## 3　投到固定维数并保留返回的余量

原空间可以先限制到向量及各 $L_p$ 的和，忽略孤立顶点，维数至多 $(1+2d)m^C$。可取线性映射 $\Pi$ 到 $\mathbb R^M$，其范数至多 $m^{2C+2}$，在任意至多 $M$ 个原向量的张成上最小奇异值至少 $m^{-A}$，其中 $A$ 允许依赖 $C,d,M$。

确实取独立标准正态矩阵，总平方范数的期望为 $O_{d,M}(m^C)$，故所需上界的失败概率趋零。对每个指定子空间取正交基，其像仍为独立标准正态列。依次对前面各列的张成取正交补，在其中任取一个单位方向，下一列在此方向上的分量绝对值小于 $m^{-B}$ 的概率至多 $O(m^{-B})$。取 $B>CM+3$ 就能对所有指定子空间同时避开。体积下界结合总范数上界即给所需最小奇异值。

令 $w_e=\Pi v_e$。用 $\Pi L_p$ 的正交基补零作为 [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md#s1) 的 $P_p$，实际投影到该空间所得的系数作为 $t_{pe}$，则 (1) 给出该篇所需的 $\rho_1$ 误差界。所有项的模至多为 $m^{C_1}$。

若某类 $w_e$ 距一个至多 $K$ 维空间都不超过 $\exp(-m^{\theta_1})$，则该类 $v_e$ 满足 (2)。否则依次选边，要求每个新向量到已选张成的距离大于 $\exp(-m^\theta)$。若选不到 $M$ 个，已有所需空间。若选到 $M$ 个，则原体积大于 $\exp(-M m^\theta)$，投影后至少为 $m^{-AM}$ 倍。另一方面沿一个垂直于公共空间的单位方向展开投影体积，所得上界为 $m^{O_M(C_1)}\exp(-m^{\theta_1})$，矛盾。

<a id="s4"></a>

## 4　一次取出多少边

断言任意非空输入都能选出至少 $m^{-\eta}$ 比例的边，在这些边上使每点至多遇见 $m^\eta$ 类，并满足 (2)。否则选一列反例。用第 3 节投影，对所有 $w_e$ 用 [2352](2352_recovering_a_finite_cloud_by_differentiating_a_projection.md#s1)。只有 $r S$ 种读法，其中 $S=\lfloor m^\alpha\rfloor$。保留最多的一种，所占比例至少 $1/(r S)$。

在这一种上取超滤子。用 [2355](2355_both_local_spaces_from_the_same_list_of_projection_derivatives.md#s1)、[2356](2356_alternating_at_two_ends_with_a_shared_precision_budget.md#s1)，输入精度指数 $\rho_1$，输出指数 $\theta_1$。可在子列上再留至少固定正比例。按分量分类，每点遇见的类数至多 $O(1)S^{c_d}\le m^\eta$。所选边数超过原数乘 $m^{-\eta}$，第 3 节又给出 (2)，矛盾。注意这里的反例允许每次的图和环境维数都变化，参数次序始终如第 2 节。

最后反复取出这样的边，每次对余边使用同一定理的单次断言。至多 $O((1+\ln m)m^\eta)$ 次即清空，每点总共至多遇见 $O((1+\ln m)m^{2\eta})\le m^\delta$ 类。对于剩下的有界 $m$ 范围，放大 $K$ 到总边数的上界，合成一类即可。
