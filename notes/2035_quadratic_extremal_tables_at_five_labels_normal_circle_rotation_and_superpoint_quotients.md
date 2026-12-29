# 2035　五标号的二次下界与法圆周读数的条件

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [五维判据](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) · [距离收缩](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial) · [三列插值](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#interpolate) · [有限核验](../experiments/handbook_20261223/five_dimensional_rapid_chains_and_polar_reduction.py) · [English proof](#english)

<a id="main"></a>

## 1　下界只需两个插值块

[2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main) 的 $q=5$ 特例使用 $m=\lfloor M/5\rfloor$、两个块 $\{1,2,3\},\{4,5\}$ 和 $m^2$ 行。这里写出其直接解释。两块中每个位置各有 $m$ 个标号。对第一块的数字 $i$ 用三个指定值插得 $H_i$，对第二块的数字 $j$ 用两个指定值和一个补零值插得 $K_j$。在第一块位置 $t$ 的第 $j$ 个标号存 $K_j(p_t)$，在第二块位置 $t$ 的第 $i$ 个标号存 $H_i(p_t)$。用泛函 $(H_i+K_j,-1)$ 就能在每个标号上精确留下对方数字的指定值。[2045 第 2 至 4 节](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#interpolate) 给出使全部五个子式及步区间、平移并、强相消同时成立的参数和公共变换。两行可以共享整整三个标号。

因而对两种枢轴 $P_{5,A}(M)=\Omega(M^2)$，六标号也有这一结论。仅凭该下界不能断定一般最大行数为 $\Theta(M^2)$。[2047](2047_a_seven_slot_power_saving_for_fixed_projected_columns.md#main) 在固定投影列时另证二次上界。该表的存在也不构成五维凸包装填。

## 2　何时可以丢弃法向量的平行分量

取 [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial) 的 $j=2$ 分支，最后两个单位列为 $a,b$，$L=\operatorname{span}(a,b)$，$\sigma=\sqrt{1-\langle a,b\rangle^2}$，$n$ 为单位法向。则
$$
 \|\pi_L n\|\le
        \frac{\sqrt2}{\sigma}\sqrt{n(a)^2+n(b)^2}.                \tag{1}
$$
事实上列矩阵 $(a,b)$ 在非零奇异值中的较小者为 $\sqrt{1-|\langle a,b\rangle|}\ge\sigma/\sqrt2$。令 $u_x=\pi_L u_x+R_x\eta_x$，其中 $\eta_x\in L^\perp$ 是单位向量。若 (1) 右侧不超过 $2^{-\Delta_x-1}$，则
$$
      \big|(\Delta_x+\log_2 R_x)+\log_2|n(\eta_x)|\big|\le1 .
$$
这是从 $n(u_x)$ 中减去至多一半的平行项。两列接近平行时不能无条件略去 $\sigma$。例如取 $a=e_1,\ b=(e_1+\lambda e_2)/\sqrt{1+\lambda^2},\ n=e_2$，则 $\max(|n(a)|,|n(b)|)\to0$ 而 $\|\pi_L n\|=1$。这只是线性代数中的例子。

即使不作这个替换，$w_x=\Delta_x+\log_2 R_x$ 仍满足 [2032 式 (3)](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial)。特别地，在任意三个前项 $x<y<z$ 上，$w_z\le\max(w_x,w_y)+E/4+6$。这是对完整读数的限制。

---

<a id="english"></a>

# Five-label quadratic growth from below and conditions for normal-circle readings

At length five use the two interpolation blocks of [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main) of sizes three and two. For each first digit $i$ interpolate $H_i$ from its three values, and for each second digit $j$ interpolate $K_j$ from two values padded by a zero. Store $K_j(p_t)$ on the label indexed by $j$ in every first-block slot and $H_i(p_t)$ on the label indexed by $i$ in both second-block slots. Evaluation by $(H_i+K_j,-1)$ leaves the prescribed value for the missing digit. The levels, common change of coordinates, all five minors and both interval tests follow from [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#interpolate). Rows may share three labels. This proves a quadratic lower bound for each pivot, also available at length six. A general matching upper bound does not follow. [2047](2047_a_seven_slot_power_saving_for_fixed_projected_columns.md#main) supplies one under fixed projected columns. The table alone does not give a geometric packing in dimension five.

For the pivot-two case of [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial), take final unit columns $a,b$, their span $L$, and $\sigma=\sqrt{1-\langle a,b\rangle^2}$. The smaller positive singular value of $(a,b)$ is $\sqrt{1-|\langle a,b\rangle|}\ge\sigma/\sqrt2$, proving (1). Decompose $u_x=\pi_L u_x+R_x\eta_x$ with unit $\eta_x\in L^\perp$. If the bound in (1) is at most half $2^{-\Delta_x}$, subtracting the parallel component changes the reading by at most a factor two. This gives the displayed logarithmic bound. The example $a=e_1$, $b=(e_1+\lambda e_2)/\sqrt{1+\lambda^2}$, $n=e_2$ shows why the angle cannot be omitted from the elementary estimate. In all cases the full depth $w_x=\Delta_x+\log_2 R_x$ satisfies the three-position bound from [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial).
