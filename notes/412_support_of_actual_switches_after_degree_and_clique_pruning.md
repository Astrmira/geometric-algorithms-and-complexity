# 412　指定冲突门槛下，超额换面由哪些真实交段承担

2026-12-17 · [English proof](#english) · [原始通道](268_cuttings_from_the_channels_met_by_input_edges.md#result) · [删序与团核](409_one_sided_clique_counts_and_simultaneous_cores.md#peel) · [邻域估计](411_packing_the_surviving_face_uses_in_every_closed_neighborhood.md#sample) · [零冲突的永久切口](391_cutting_selected_folds_and_charging_each_component_separately.md#main)

<a id="main"></a>

## 1　只留两端同时通过的换线

取 [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) 的一般位置、原边 $e$、开缝图 $G_e$ 和 $p=r/n$。任意固定 $i\ge1$、$A\ge1$、$b>0$ 和正整数 $J$。**在抽样之前**逐切片计算
$$
 \begin{aligned}
   B_e&=L_i(2+\min\{\omega(G_e),\lceil r\rceil,p|E(G_e)|/|V_e|\}),\\
   M_e&=\{u\in V_e:A<p d_u<b B_e\},\\
   K_{e,j}&=K_j(G_e[M_e]),\qquad H_e=K_{e,J}.
 \end{aligned}                                                          \tag{1}
$$
空表直接跳过。$B_e$ 用 [411 §2](411_packing_the_surviving_face_uses_in_every_closed_neighborhood.md#sample) 末尾与 [351 §4](351_sparse_recurrent_crossings_on_a_single_face.md#sample) 合并的门槛。$d_u$ 数相交的不同标签，$K_j$ 用 [409 §2](409_one_sided_clique_counts_and_simultaneous_cores.md#peel) 的全部向后计数门槛。沿原边的所有通道仍按**未删减的样本** $R$ 计算。以 $X_e^{H}(R)$ 表 [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 的 $X_e(R)$ 中两条定义段在换线处都属于 $H_e$ 的次数。含直接及侧向两类，均按通道计。其余记为 $X_e^{\rm out}(R)$。

**定理 1。** 有
$$
 \boxed{\begin{aligned}
    p\sum_e\mathbb E X_e^{\rm out}(R)&=O_{i,A,b,J}(r^2),\\
    \tau(S,r)&=O_{i,A,b,J}\left(r^2+mp^3+
                     p\sum_e\mathbb E X_e^H(R)\right)\\
    \tau(S,r)&=O_{i,A,b,J}\left(r^2+mp^3+
                     p^2\sum_e\sum_{j\ge J}|K_{e,j}|\right).
 \end{aligned}}                                                         \tag{2}
$$
其中后两行分别给两个上界。$p=1$ 时零冲突也成立。实际换线及各集合只在一般位置主张，数值上界可以沿共同的一般逼近列传回。

**证明。** 如 408，每次换线的指定角可从开缝后的同一张面到达。给任意一条定义段计费时，它在该角有一条入射有向边。每条有向边最多用两端，故只要涉及 $V_e\setminus M_e$，其期望总费用由 [411 式 (4)](411_packing_the_surviving_face_uses_in_every_closed_neighborhood.md#sample) 控制在 $O_{i,A,b}(p|V_e|)$。

在 $M_e$ 上按最小费用删除，直到余下 $H_e$，记删去部分为 $T$。由 [409](409_one_sided_clique_counts_and_simultaneous_cores.md#peel)，对 $T$ 单独沿这份次序计费，每一步的向后费用小于 $J$。于是 $T$ 样本的最大单面复杂度期望为 $O(Jp|T|)$。用 [410 式 (1)](410_projecting_a_face_walk_onto_a_subarrangement.md#main) 回到**原面**，只加其余样本段数的常数倍。故所有涉及 $T$ 的换线也在预算内。对 $e$ 相加，利用 $\sum_e|V_e|\le6n^2$，得第一行。

代入 268 式 (1) 得第二行。对 $H_e$ 内部的换线，删去其他段只会增加指定角的可达性，故其数量由 $H_e$ 单独的样本最大单面复杂度的常数倍控制。沿原删序在 $H_e$ 上继续删。高于或等于 $J$ 的各层在 $H_e$ 中也是原来的核，因为这些核均包含在 $H_e$ 中。由 409 式 (1)、(2)，期望为
$$
 O\left(p\left((J-1)|H_e|+\sum_{j\ge J}|K_{e,j}|\right)\right).
$$
第一项计入基础费用，得最后一行。$\square$

<a id="inverse"></a>

## 2　必须同时存在的团

若三维原题失败，[151](151_handbook47_cuttings_and_exact_subdivisions.md) 的稀疏化给出 $mp^3\le r^2$ 且 $\tau(S,r)/r^2\to\infty$ 的一般位置序列。此时无论每份输入怎样选择一般方向，对上述每组固定常数都有
$$
       \frac{p}{r^2}\sum_e\mathbb E X_e^H(R)\longrightarrow\infty,\qquad
       \frac1{n^2}\sum_e\sum_{j\ge J}|K_{e,j}|\longrightarrow\infty .       \tag{3}
$$
令 $T_J$ 为使 $\mathcal A(T_J)\ge J$ 的最小正整数。若 $T_J>1$，则 $u\in H_e$ 强制在 $H_e$ 内部有
$$
        \omega_u(H_e)\ge T_J,\qquad
        q_h(u;H_e)\ge p^{1-h}
                 \left(\frac{T_J-1}{h}-1\right)^{h-1}
                           \quad(2\le h<T_J-1).                            \tag{4}
$$
这是因为 $w_u(H_e)\ge J$ 蕴含 $\lceil t_u(H_e)\rceil\ge T_J$，将 [408 式 (1)](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) 中每个 $h$ 的上界反解即可。同一 $H_e$ 中每段相交的不同标签数又小于 $b B_e/p$。因此能同时要求任意固定多阶的团数下限和这个次数上限。不能把 $J$ 当作随输入任意增长的常数。

<a id="cuts"></a>

## 3　与永久切口连用

令 $p=1,m=0$。把所有切片中 $G_e[H_e]$ 的边投回无序三角形标签对，取并集 $P$。在 [391](391_cutting_selected_folds_and_charging_each_component_separately.md#main) 的两端图册上，可以同时把 $P$ 以外的全部真折棱永久切开，所付 $C_D=O_{i,A,b,J}(n^2)$。

确实，[190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 普通横穿的墙所在面在去掉先前墙以后仍能到达原边，再在真截段穿过原边处开缝即可到达同一张面。这里直接用 §1 对该面有向边的估计，**无需**声称 190 的整面墙与 268 的通道完全相同。每个普通横穿由一条原边和两张真实面确定，重数有界。若标签对不在 $P$ 内，至少一侧定义段已被 §1 的外部估计覆盖。

因而在 [391 式 (3)](391_cutting_selected_folds_and_charging_each_component_separately.md#active) 里可以只对保留上述拼合后仍有普通换面的分支算活跃周界。即使在一张切片里仅余很少的邻居，跨所有切片取并仍可能很大。切开拼合也可能留下 [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) 的内部裂缝。这两项不能由 (2) 直接消去。

[有限核验](../experiments/verify_ordered_section_cliques.py)覆盖 556 个三阶序列的 8,630 种字母二分、463 圈有理面游走中的 4,167 份子排列投影和 1,852 次邻域筛选，另以 2,016 份条件子样本核对 630 个团矩，并在全部顶点子集上比较 108 个团核。团核使用向上取整的单调费用检验删序性质。有限枚举不确定渐近常数。

<a id="english"></a>

## English proof

Use [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) in general position with $p=r/n$. Fix $i\ge1$, $A\ge1$, $b>0$ and a positive integer $J$. In each nonempty slit graph $G_e$ use the combined threshold of [411, §2](411_packing_the_surviving_face_uses_in_every_closed_neighborhood.md#sample) and [351, §4](351_sparse_recurrent_crossings_on_a_single_face.md#sample), setting $B_e=L_i(2+\min\{\omega(G_e),\lceil r\rceil,p|E(G_e)|/|V_e|\})$ and retain $M_e=\{u:A<pd_u<b B_e\}$, where $d_u$ counts distinct neighboring labels. Before sampling, compute the cores $K_{e,j}$ of $G_e[M_e]$ from [409](409_one_sided_clique_counts_and_simultaneous_cores.md#peel) and set $H_e=K_{e,J}$. Count switches on the original full sample using [268](268_cuttings_from_the_channels_met_by_input_edges.md#result), including lateral extensions. Write $X_e^H$ for switches with both defining pieces in $H_e$, and $X_e^{\rm out}$ for the rest.

**Support estimate.** The sum $p\sum_e\mathbb E X_e^{\rm out}$ is $O_{i,A,b,J}(r^2)$. Consequently the cutting size is bounded by a constant depending only on these parameters times
$$
        r^2+mp^3+\min\left\{p\sum_e\mathbb E X_e^H,\
                         p^2\sum_e\sum_{j\ge J}|K_{e,j}|\right\}.
$$
This includes zero conflicts at $p=1$. Uniform numerical bounds along generic approximations pass to the limit.

As in 408 every switch has an accessible sector at the face containing $e$ after slitting. Each supporting use can be charged at most at its two ends. By [411, (4)](411_packing_the_surviving_face_uses_in_every_closed_neighborhood.md#sample), all switches meeting $V_e\setminus M_e$ have expected cost $O_{i,A,b}(p|V_e|)$. Let $T$ be the prefix deleted from $M_e$ to leave $H_e$. Its forward costs within $T$ are below $J$ by monotonicity. Thus 409 bounds its expected maximum face cost by $O(Jp|T|)$. By [410, (1)](410_projecting_a_face_walk_onto_a_subarrangement.md#main) the cost on the original face increases by at most a constant factor plus a linear sample term. Sum using $\sum_e|V_e|\le6n^2$ and apply 268. For the remaining switches, deleting all other segments preserves accessibility. The cores of $H_e$ at levels $j\ge J$ equal the original ones by nestedness and maximality. The ordered estimate on $H_e$ costs $O(p((J-1)|H_e|+\sum_{j\ge J}|K_{e,j}|))$. This proves both bounds.

If the three-dimensional assertion fails, take a sparse counterexample sequence as in [151](151_handbook47_cuttings_and_exact_subdivisions.md) with $mp^3\le r^2$ and unbounded ratio tending to infinity. For every choice of generic directions and every fixed choice of the constants, both $p\sum_e\mathbb E X_e^H/r^2$ and $\sum_{e,j\ge J}|K_{e,j}|/n^2$ must diverge. Let $T_J$ be the least positive integer with $\mathcal A(T_J)\ge J$. For $T_J>1$, each member of $H_e$ has local clique number at least $T_J$ there. As $\lceil t_u(H_e)\rceil\ge T_J$, inverting 408, (1) gives
$$
       q_h(u;H_e)\ge p^{1-h}((T_J-1)/h-1)^{h-1}\qquad(2\le h<T_J-1).
$$
These simultaneous constraints hold with fewer than $b B_e/p$ neighboring labels. The constants are not uniform in $J$.

**Permanent cuts.** At $p=1,m=0$ let $P$ be the union of the label pairs of all edges of $G_e[H_e]$. On both surfaces of [391](391_cutting_selected_folds_and_charging_each_component_separately.md#main), cutting every true fold outside $P$ costs $O_{i,A,b,J}(n^2)$. For an ordinary crossing of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result), removing earlier walls preserves access from the wall face to the original edge, hence to the common face after slitting. Apply the oriented-use bound above directly, without identifying the whole walls of 190 with the channels of 268. Each crossing has bounded multiplicity. A pair outside $P$ always uses an excluded piece. Now [391, (3)](391_cutting_selected_folds_and_charging_each_component_separately.md#active) needs the active perimeter only in the surviving components with ordinary crossings. Taking the union across sections may still produce many pairs, and the interior slits of [390](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main) may persist after cutting.
