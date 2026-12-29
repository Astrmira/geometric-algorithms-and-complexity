# 2034　球面水平的短段计数与正反向收缩二分

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [保留子行](2031_segre_quadric_doubling_cantor_gap_collapse_and_erdos_szekeres_norm_monotonization.md#main) · [Cramer 估计](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#main) · [跨度求和](2033_asymmetric_ancestor_heavy_light_thresholds_nested_span_summation_and_prefix_distances.md#main) · [有限核验](../experiments/handbook_20261223/five_dimensional_rapid_chains_and_polar_reduction.py) · [English proof](#english)

<a id="main"></a>

固定 $h\ge2$ 和 $k\ge5$。在 [1590](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) 的表中，行长 $q$ 超过仅依赖 $h,k$ 的常数时，除 $O_{h,k}(M^{1+1/h})$ 条行外，每行都能找到 $k$ 个标号，按原序或反序满足
$$
                   \Delta_{r+1}-\Delta_r\ge100E,                   \tag{1}
$$
并且具有 [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial) 的全部收缩估计。这里 $\Delta$ 是单位法向和单位列之间正读数的负对数。仅对代数估计反序。这个二分没有排除收缩分支。

**证明。** 先从每行去掉原首尾各三项，保留可用的全部相邻因子比较。将实轴按宽 $E/2$ 分格。若有一格含 $h+2$ 项，取这些项为一条有序子行。令 $B_x=-\log_2\|v_x\|_2$。在子行上由 [2029 末节](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#normal) 可得
$$
  |(B_y-B_x)-(\ell_y-\ell_x)|\le E/2+E/50+1<E
$$
（取 $E\ge4$）。所以 $B$ 在子行上严格上升。对子行前 $h$ 个位置 $r$，区间
$$
                  [B_{r+1}-B_r,\ B_{h+2}-B_r]
$$
包含于 [2031](2031_segre_quadric_doubling_cantor_gap_collapse_and_erdos_szekeres_norm_monotonization.md#main) 的子行步区间。对全部标号按 $B$ 排序并固定打破平局。同一个位置、同一个起点的后续排名跨度若相交，就有某个标号的 $B$ 值同时落入两份闭区间加 $B_r$，与不交性矛盾。故 [2033](2033_asymmetric_ancestor_heavy_light_thresholds_nested_span_summation_and_prefix_distances.md#main) 给出这类行至多 $hM^{1+1/h}$ 条。

否则每格至多 $h+1$ 项。用整数格号模 $201$ 的一个多数类并每格保留一项，留下至少 $(q-6)/(201(h+1))$ 项。它们的 $\Delta$ 两两相隔至少 $100E$。令此数大于 $(k-1)^2$，用 [2031](2031_segre_quadric_doubling_cantor_gap_collapse_and_erdos_szekeres_norm_monotonization.md#main) 的单调子列选择，必要时反序即得 (1)。反序时枢轴变为 $5-j_*$，可用 [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#main) 的反序公式。$\square$

推论是无须先对原列的模长分四种情形。在 (1) 的方向内，$j=3$ 时到末个射影点的距离收缩，$j=2$ 时到末两点张成的射影直线的距离收缩。后者的直线可以随行改变，不能据此对整张表使用一棵固定的点距离树。

---

<a id="english"></a>

# Counting flat runs of spherical levels and contraction in either direction

Fix $h\ge2,k\ge5$ and take $q$ sufficiently large in terms of them. Except for $O_{h,k}(M^{1+1/h})$ rows, every row has $k$ labels in forward or reverse order satisfying (1) and the contraction estimates of [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial). Here $\Delta$ is the negative log of the positive reading on unit columns by a unit normal. Reversal is used only for the algebraic estimates.

First drop three entries at both ends to keep all adjacent comparisons. Bin the real $\Delta$ axis at width $E/2$. If some bin contains $h+2$ entries, select them. Put $B_x=-\log_2\|v_x\|_2$. On this subrow the difference $B_y-B_x$ is within $E/2+E/50+1<E$ of $\ell_y-\ell_x$ by [2029](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#normal) for $E\ge4$. Thus $B$ strictly increases. At each of the first $h$ positions, the interval $[B_{r+1}-B_r,B_{h+2}-B_r]$ lies inside the inherited step interval from [2031](2031_segre_quadric_doubling_cantor_gap_collapse_and_erdos_szekeres_norm_monotonization.md#main). Rank all labels globally by $B$ with fixed ties. An overlap of two subsequent rank spans with the same initial label and position would give a $B$ value witnessing an intersection of the translated closed intervals. This contradicts disjointness, so [2033](2033_asymmetric_ancestor_heavy_light_thresholds_nested_span_summation_and_prefix_distances.md#main) bounds the number of these rows by $hM^{1+1/h}$.

Otherwise each bin contains at most $h+1$ entries. Keep a most frequent residue class of the bin number modulo $201$ and one entry per selected bin. At least $(q-6)/(201(h+1))$ entries remain and their values are pairwise at distance at least $100E$. Taking this count greater than $(k-1)^2$ gives a monotone subsequence of length $k$. Reverse it if necessary and replace the pivot by $5-j_*$ in that case. Apply [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#main). No preliminary monotonicity of the column norms is required. The contraction branch is still possible, and for pivot two the terminal line can depend on the row.
