# 2358　两端各有任意固定个未知量，极小奇异值的个数仍按度数三次方计

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1695](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md) · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [2350](2350_local_parameters_for_simultaneous_point_and_line_motions.md) · [2357](2357_all_edge_components_with_approximate_low_rank_at_both_ends.md) · [有限核验](../experiments/handbook_20261223/projected_roots_exterior_products_and_weighted_peeling.py)

<a id="main"></a>

<a id="s1"></a>

## 1　不平衡时的数值秩

给规模至多 $m^C$ 的简单二部图。左、右顶点数为 $n,l$，最小度分别至少 $m^{u-o(1)},m^{b-o(1)}$，$u,b>0$ 固定。每个子图满足
$$
                      I(N,J)\le m^{o(1)}
                                     ((NJ)^{2/3}+N+J) .
$$
给每个顶点 $p$ 一个未知实列 $w_p$，长度 $1\le d_p\le d$，$d$ 固定。旗 $e=pq$ 给一行方程
$$
                         (Dw)_e=a_{pe}w_p-a_{qe}w_q .
$$
各行范数至多 $m^C$。同一顶点的任意 $d_p$ 条行组成的方阵最小奇异值至少 $\exp(-m^\beta)$，其中 $0<\beta<\rho$ 固定。也可在每个顶点容许任取 $d_p$ 行的条件只对某些组合成立，只要每一批至少 $m^{o(1)}$ 条相接的行里都能取到一组合格行，这里的门槛是一列统一的亚幂数。

**定理。** 计入右核，有
$$
     \#\{\text{右奇异值}\le e^{-m^\rho}\}
           \ \le\ m^{o(1)}
                        \big(n m^{-u-2b}+l m^{-2u-b}\big).          \tag{1}
$$
特别地两端的度数下界都是 $m^{1-o(1)}$ 时，分母主幂为三。它允许任意小的固定正指数 $\rho$，也不要求割线表示。[1695](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#main) 对二元情形在该文的精度下有更具体的对数界。

<a id="s2"></a>

## 2　每个余类给出一个很小的空间

令 $F$ 为左端所计右奇异向量的张成。把每条行作用在 $F$ 上，作为 $F^*$ 中的向量。取一面旗左端的作用为 $v_e$，它与右端的作用距离至多 $e^{-m^\rho}$，两端各自都只用至多 $d$ 维。取
$$
                 \beta<\theta<\rho,\qquad 0<4\delta<\min(u,b).
$$
在任意子图上对这些 $v_e$ 用 [2357](2357_all_edge_components_with_approximate_low_rank_at_both_ends.md#s1)。每顶点至多遇见 $m^\delta$ 类。每类的左右两端作用均距该类的一个至多 $K$ 维空间至多 $2e^{-m^\theta}$。

在每类内分别剥去度数低于 $m^{u-2\delta}$ 和 $m^{b-2\delta}$ 的左、右端，直到稳定。每个非空余类仍有至少
$$
                           m^{2u+2b-8\delta-o(1)}
$$
条边，理由如 [2350](2350_local_parameters_for_simultaneous_point_and_line_motions.md#s2)。每个余端的全部坐标泛函此时可以从同类旗上选 $d_p$ 行解出，组合的放大倍数至多 $O_d(\exp(m^\beta))$。

<a id="s3"></a>

## 3　不要求每个顶点立即进入一个余类

记当前未处理两侧数为 $n',l'$，写
$$
                            W=n'm^u+l'm^b .
$$
对未处理顶点诱导的图做第 2 节。所剥去的边数至多 $Wm^{-\delta}$，因为每个原顶点至多按 $m^\delta$ 个类别付费。把所有非空余类的端点标成已处理。再同步加入所有在本轮开始前已有至少其原度数一半的已处理邻居的顶点。这些顶点可从原来的已处理邻居用合格行组解出，使用的是原旗方程在 $F$ 上至多 $e^{-m^\rho}$ 的误差。

还未处理的顶点在本轮开始时都有至少一半邻边通向当时未处理的顶点。这些边在本轮全部被剥去，否则该顶点已经进入余类。因此下一轮的 $W$ 至多为当前的 $W m^{-\delta+o(1)}$。经过只依赖 $C,u,b,\delta$ 的固定轮数，所有顶点均已处理。

为数非空余类，应按其顶点而非原总边数计费。每个非空余类的不同左端数至少为 $m^{u+2b-6\delta-o(1)}$，右端数至少为 $m^{2u+b-6\delta-o(1)}$。每个顶点仅在被标记的那一轮进入余类，且至多进入 $m^\delta$ 份。因而全部保留的维数之和至多
$$
                       K\,m^{7\delta+o(1)}
                            (n m^{-u-2b}+l m^{-2u-b}).
$$

取这些空间在 $F^*$ 内的和。所有坐标泛函到该和的距离至多 $\exp(-m^\theta+O(m^\beta+\ln m))$，因为只放大固定轮。若和不为 $F^*$，取一个消去该和的 $F$ 中的单位向量，其全部坐标都在上述界内，与单位范数矛盾。令 $\delta$ 依次取任意小的固定值就得 (1)。

<a id="s4"></a>

## 4　用在点线残差的哪一部分

在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图取任何两侧度数主幂仍正的子表，用
$$
               (Dw)_{pi}=\dot y_p-s_i\dot x_p-x_p\dot s_i-\dot b_i .
$$
同行横距、同点斜率差都大于 $1/m$，所以端上任意两行的最小奇异值至少为 $1/(C'm)$。对每个固定 $\rho>0$ 都可以用 (1)。若子表两侧规模至多 $m^{3+o(1)}$，两侧最小度为 $m^{1-o(1)}$，则至多有 $m^{o(1)}$ 个这样的方向。对任意更稀的子表也可直接代两侧指数。在大子表上还可用第 2 节给出的类空间，直接分析任一类中所有速度的共同近似。

本篇控制给定坐标的一阶系统。即使这样的方向一个也没有，也只说明余下的导数有左逆。由此到全体旗有一个精确公共零点，仍须处理其余方程的残差。
