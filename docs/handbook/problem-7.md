# 第 7 问　按真实相交计数的单形切割

[手册九问](README.md) · [English](problem-7.en.md) · [定理 17.4](../results.md#r17z) · [正式证明](../../paper/geometric-transversals/chapters/17-cuttings.tex)

**任意固定维数的存在性问题已解决。** 设 $n$ 个有标号的闭 $(d-1)$ 维单形位于 $\mathbb R^d$，$m$ 是有公共点的无序 $d$ 元组数。对每个固定的 $d\ge 3$ 和实数 $1\le r\le n$，存在大小为

$$
O_d\!\left(r^{d-1}+m(r/n)^d\right)
$$

的切割。每个满维单形的开内部至多与 $n/r$ 个输入单形相遇。可以引入新顶点，也允许相邻单形不整面相接。这里的 $m$ 只计实际公共交。结论没有给出同阶构造时间。

## 两种细分怎样配合

[1226](../../notes/1226_two_elementary_arrangement_estimates_for_the_two_scale_cutting_argument.md#main)、[1227](../../notes/1227_one_rim_measure_and_two_contact_counts_in_a_single_old_simplex.md)、[1228](../../notes/1228_a_polynomial_cost_step_that_contracts_the_entire_physical_rim_measure.md#main) 先用室顶点与框壁顶点的乘积估计，以较大的单形数为代价降低真实边界的穿越量。[1229](../../notes/1229_restore_old_simplex_walls_only_inside_complex_chambers_of_the_merged_partition.md#cost)、[1230](../../notes/1230_the_rim_bound_after_restoration_has_only_logarithmic_growth_and_no_parent_term.md#ordinary)、[1231](../../notes/1231_one_rim_reduction_followed_by_many_size_reductions_yields_a_fixed_contraction.md#proof) 在另一种细分中只对复杂室恢复旧分界。先逐窗估计，再按原单形合计补抽费用，使边界量的递推不再产生与原单形数成正比的项。两步用不同放大率，组合后单形数得到严格收缩。

[1219](../../notes/1219_expected_visits_to_every_contained_test_simplex_with_no_facet_factor.md)、[1220](../../notes/1220_charging_all_simplex_tests_in_the_restricted_arrangement_to_old_local_flags.md)、[1221](../../notes/1221_a_marked_vertex_pair_derivative_with_exact_dimension_exponent.md)、[1222](../../notes/1222_the_marked_second_moment_is_linear_in_the_proportion_of_available_labels.md)、[1223](../../notes/1223_all_large_cell_flag_costs_return_to_the_rim_mass_instead_of_the_number_of_parents.md)、[1224](../../notes/1224_a_line_only_criterion_in_a_short_window_of_vertex_counts.md)、[1225](../../notes/1225_mixed_chamber_and_root_wall_moments_lose_a_full_power_in_every_dimension.md) 记录较早的截面路线、标记估计与局部充分条件。

完整推导见 [统一证明](../../notes/1232_the_simplex_cutting_bound_in_every_fixed_dimension_by_alternating_two_refinements.md) 和 [英文独立证明](../../notes/1233_a_self_contained_proof_of_the_simplex_cutting_bound_in_every_fixed_dimension.md#english)。

早期三维、四维和五维全部实参数证明见 [1154](../../notes/1154_the_handbook_cutting_bound_for_triangles_in_three_dimensions.md#main)、[1165](../../notes/1165_the_handbook_cutting_bound_for_tetrahedra_in_four_dimensions.md#main) 和 [1189](../../notes/1189_the_handbook_cutting_bound_for_four_simplices_in_five_dimensions.md#main)。共同部分为 [跨旧面合并](../../notes/1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#main)、[未切截面的计价](../../notes/1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main)。五维用[截面抽样](../../notes/1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md#weights)控制逐平面期望，已去掉法向量分组条件。一般维数已有[多对数直线界](../../notes/1169_remembering_ancestor_sections_gives_polylogarithmic_line_stabbing_in_every_fixed_dimension.md#main)和[截面删棱等式](../../notes/1172_only_edges_incident_to_interior_vertices_are_needed_for_the_gain_between_parallel_sections.md#main)，这一局部方法的充分条件见 [1173](../../notes/1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md#main)。

## 历史路线与适用范围

| 读者要查的内容 | 研究记录 |
| --- | --- |
| 逐维证明、旧分界和剩余体积 | [维数传递](cuttings/dimensions.md) |
| 原蓝接触、角配对与再抽样 | [接触与分隔](cuttings/contacts.md) |
| 三维零冲突端、墙面和列树 | [切口与拼合](cuttings/walls.md) |
| 早期对数损失、反例和特殊条件 | [逐尺度与早期估计](cuttings/earlier.md) |

[切割笔记索引](../../notes/index/cuttings.md) · [墙面专题索引](../../notes/index/walls.md) · [交替细分复算](../../experiments/handbook_20261223/alternating_cuttings.py) · [全部复算记录](../../experiments/handbook_20261223/checks.md)
