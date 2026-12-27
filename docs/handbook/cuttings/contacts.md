# 单形切割的接触、连续分隔与再抽样

[第 7 问的现状](../problem-7.md) · [九问索引](../README.md) · [分项复算](../../../experiments/handbook_20261223/checks.md) · [v5 断言](../../results.md#r17z)

从横截面能否逐项拼合开始，比较按整条边、接触角和标签计费的不同做法。

这是统一证明以前的研究记录。文中仍待处理的步骤属于特定路线。原题的存在性已经由[定理 17.4](../problem-7.md)解决。

[接收的构造与复核](#part-1) · [连续分隔到标签匹配](#part-2) · [红切口压缩和原蓝接触](#part-3) · [不经过辅助横墙的三维路线](#part-4)

<a id="part-1"></a>

## 接收的构造与复核

| 证明 | 可以使用的结论 | 范围 |
|---|---|---|
| [Q891V](../../../experiments/handbook_20261223/sources/Q891V.md)、[Q898O](../../../experiments/handbook_20261223/sources/Q898O.md) | 不放回的对数配额归约，局部双链与两枚例外的构造 | 未推出一般输入的低价分解 |
| [930](../../../notes/930_cuttings_from_rim_budgets_and_actual_section_flags.md) | 可按原片边界预算和真实截面的旗数计费。递归切割另有逐刀公式 | 任意固定维，低价分割的存在性仍待证明 |
| [932](../../../notes/932_changing_the_positive_roof_endpoint_at_record_drops.md)、[933](../../../notes/933_reflecting_a_roof_chord_and_distributing_group_costs.md) | 在行路径上换端，允许单侧深折返 | 旧抽样下的工具。加强抽样的树结论见 [819](../../../notes/819_the_three_dimensional_cutting_for_all_column_trees.md#main) |
| [935](../../../notes/935_uniform_edge_moments_in_each_scale_of_random_red_insertion.md)、[936](../../../notes/936_counting_actual_pairs_once_in_a_whole_blue_merge.md)、[937](../../../notes/937_a_nearly_second_log_moment_for_unrestricted_spatial_cycles.md) | 原边费按宽度档有指数矩，整批只按实际相交对计费 | 任意三维列图。仍需控制下列蓝接触的总和 |
| [938](../../../notes/938_recovering_multiple_crossings_from_one_gap_and_a_fixed_line.md) | 固定起点和固定检验线的批量恢复，一低一高交点的矩估计 | 起点和检验线的选取、两线同时在高处的情形须另计 |
| [939](../../../notes/939_decoding_partial_segments_and_lines_selected_along_an_axis.md)、[940](../../../notes/940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md) | 允许检验时线段中途出现或消失，只单列贯穿整个区域的交段 | 仍需要判断真实端点和可以预读的起点 |
| [941](../../../notes/941_tracing_a_preserved_band_through_a_smaller_table.md)、[942](../../../notes/942_returning_to_the_same_crossing_before_changing_the_old_endpoint.md)、[943](../../../notes/943_a_logarithmic_moment_on_actual_segments_and_blue_contacts.md) | 带格的收缩边、回到原交点换端、两张表的对数矩条件 | 另一条充分条件，同时要求对实际交段计费 |
| [944](../../../notes/944_gluing_signed_planar_sections_at_arrangement_vertices.md)、[945](../../../notes/945_counting_high_dimensional_cuttings_by_planar_terminations_and_crossings.md) | 不同平面截面能拼成同一个凸分割的充要条件，以及按端点、虚十字和实际穿墙计费的充分条件 | 任意固定维，在共同的简单支撑排列中使用。低价的相容选择仍待证明 |
| [946](../../../notes/946_three_facet_states_and_a_product_at_every_chamber_corner.md)、[947](../../../notes/947_a_local_flag_formula_even_with_nonsimple_auxiliary_supports.md) | 用侧面三态和角点乘积免去预先的原边界配额。含任意辅助支撑时，局部旗数最小值与最少切割数同阶 | 每个固定维度，等价公式尚缺统一上界 |
| [955](../../../notes/955_full_crossings_charged_to_interfaces_with_an_unmatched_corner.md)、[956](../../../notes/956_mixed_corners_and_removable_pairs_in_actual_marked_sections.md)、[957](../../../notes/957_three_weighted_defects_without_a_rim_quota_or_signed_displacements.md) | 用一侧有角而另一侧无角的点和可以撤除的整面控制虚十字。在真实截面中按三项加权计费 | 对给定简单排列和分割，补入价格的同阶判据。仍须同时控制三项 |
| [958](../../../notes/958_repricing_a_matching_facet_by_the_rims_on_the_opposite_side.md)、[959](../../../notes/959_one_visitor_section_and_the_exact_saving_of_a_facet_merge.md) | 按两侧访客表算出撤去整面的精确差价。局部最小分割可对每面超支截断计费 | 不保证每次合并都便宜。还需控制状态变化、漏碰的支撑截面和截断超支 |
| [983](../../../notes/983_synchronizing_both_roof_atlases_without_losing_the_column_moment.md)、[984](../../../notes/984_balanced_boundary_triangulations_with_full_fiber_conflict_moments.md)、[985](../../../notes/985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md)、[986](../../../notes/986_traces_and_probe_intersections_after_synchronous_interpolation.md) | 任意多的墙边分点可同步。中间体有指数矩，连续分隔的内部峰只按真实原顶点计，真实探测片有加权预算 | 三维。另行把全部纯标记边钉在中间体时，峰数需加所钉事件 |
| [987](../../../notes/987_three_free_heights_and_the_visible_constraints_of_an_empty_prism.md)、[988](../../../notes/988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md)、[989](../../../notes/989_pricing_all_four_spatial_heights_by_four_upper_endpoints.md)、[990](../../../notes/990_paying_only_a_logarithmic_moment_of_the_visible_constraints.md) | 只找回四个投影和真正上端就能容许四个实际高度同时变化，逐名只需付三次对数矩 | 不保证能在一张短表中同时找回四个位置 |
| [991](../../../notes/991_eliminating_whole_sides_with_dependent_bottom_heights.md)、[992](../../../notes/992_a_single_barycentric_polytope_for_all_vertical_lifts_of_a_simplex.md) | 固定底高关系可消去整条侧面的可见费，重心参数可以统一处理所有提升 | 可重建的仿射限制才可用于降低维数 |
| [993](../../../notes/993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md)、[994](../../../notes/994_recovering_each_facet_separately_even_when_its_projection_collapses.md) | 任意固定维可逐面查表。内部重心的 $d$ 次冲突矩为 $O_d(r(1+\log r)^{d-1})$ | 面表长度和剩余可见约束须有总量界 |
| [995](../../../notes/995_separating_the_fixed_triangle_from_the_three_moving_side_prisms.md)、[996](../../../notes/996_moments_for_visible_pairs_on_real_creases_and_direct_walls.md) | 三维固定三端名单与变高角对分账，沿实际交线的费用按每对的分片数估计 | 需计实际重用次数与抬升体对原顶点的覆盖重数 |
| [997](../../../notes/997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md) | 一条通往角点的路径可支付整组三角形的抬升 | 任意预定常数轮的有界度删星。费用常数仍依赖轮数 |

具体地，在 782 的抽样中令 $w_b$ 为蓝接触 $b$ 内部遇到的红接触数，$L(w)=1+\log(1+w)$。937 的切割数上界为
$$
 O\left(N+\mathbb E\sum_b L(w_b)^2(1+\log L(w_b))\right).
$$
这改进了同一表示下的四次对数条件。若该和大，并不能反推其他切割都昂贵。

在 943 的路线中，将每对非真面的实际公共段在第三张真面处截断为 $\chi$，依真实三角形标签取乘权 $\mu_\chi$，段内红接触数记为 $\ell_\chi$。沿用 $L$ 并写 $J=1+\log L$。充分条件变成
$$
 \mathbb E\sum_b L(w_b)J(w_b)^3+\mathbb E\sum_\chi\mu_\chi L(\ell_\chi)=O(N).
$$
第 1031 篇已去掉第二项，见下文。单独知道两张表的总权都为 $O(N)$，还不足以控制以上两个和。

冻结资料页 01 的第 7610 行报告 Q846S 对旧算法辅助缺口费的障碍，第 7728 行起概述 Q859T 的递归切面与叶端条件。此处只把这两段当作线索。930 给出独立的计数证明，937 不要求支付该辅助缺口费。

<a id="part-2"></a>

## 连续分隔到标签匹配

### 连续分隔后的另一条路线

在三维先用 985 切完中间体，不必让每一道人为接头在上下两端都变成零厚度。对剩余体积，若能给出空四面体填充，994 式 (2) 将最后的检验降为逐个三角面恢复。即使某个面的三个高度经全图联立后才知道，仍可用小表顶点名单代替。若很多面复用同一条投影边，用 995 要核对实际重数，不能直接当作一次。997 则可直接处理最初的局部抬升。后续结果允许操作次数随输入增长。

### 从候选配对到单个名字

[998](../../../notes/998_one_price_per_prediction_instead_of_one_price_per_pair.md)、[999](../../../notes/999_charging_full_sections_by_unpaired_point_records_and_boundary_cones.md)、[1000](../../../notes/1000_odd_boundary_crossings_on_a_tree_of_routed_edges.md)、[1001](../../../notes/1001_fractional_pairing_of_predictions_with_only_marginal_prices.md) 先为每个顶点的预测分别定价，再处理任意配对及路径的奇数次边界穿越。[1002](../../../notes/1002_one_visible_label_per_edge_instead_of_consistent_vertex_signs.md)、[1003](../../../notes/1003_a_matching_test_for_single_hits_with_nonuniform_vertex_budgets.md)、[1004](../../../notes/1004_a_single_label_matching_criterion_for_all_dimensions_with_moving_heights.md)、[1005](../../../notes/1005_one_less_local_power_after_charging_the_real_common_points_globally.md) 把足够条件改写成单标签分组的分数匹配，并将实际公共点在全图只付一次。还缺满足匹配界和重数要求的几何候选表，直接采用全部可行高度会失败。

[1011](../../../notes/1011_short_routes_in_region_intersection_graphs_on_a_surface.md)、[1012](../../../notes/1012_endpoint_prices_with_logarithmic_short_loop_rank.md)、[1013](../../../notes/1013_expected_trace_prices_and_sampled_binary_rank.md)、[1014](../../../notes/1014_moving_tetrahedra_in_a_vertical_atlas_with_local_holes_and_rims.md) 用平均迹数给曲面上的短路径计费。[1015](../../../notes/1015_a_common_cell_pays_for_undetected_rims_as_well_as_full_sections.md)、[1016](../../../notes/1016_a_logarithmic_conflict_bound_on_arbitrarily_branching_cell_trees.md)、[1017](../../../notes/1017_one_separator_cell_controls_a_whole_adaptive_simplex.md)、[1018](../../../notes/1018_the_actual_small_layout_has_linear_closed_rim_and_corner_budgets.md) 只需给自适应单形第一次遇到的分隔格定价。实际小样本布局有闭格原边及三列凸包预算。适用条件包括所用邻接图的分隔、单形覆盖和分隔格的实际负载。

[955](../../../notes/955_full_crossings_charged_to_interfaces_with_an_unmatched_corner.md)、[956](../../../notes/956_mixed_corners_and_removable_pairs_in_actual_marked_sections.md)、[957](../../../notes/957_three_weighted_defects_without_a_rim_quota_or_signed_displacements.md) 把未遇原片的完整十字归到邻面的失配角或可撤除的整面。在指定简单排列和分割上，需同时控制角的状态变化、支撑交平坦与原片的漏碰，以及截面中相等却不遇标记的邻面。[958](../../../notes/958_repricing_a_matching_facet_by_the_rims_on_the_opposite_side.md)、[959](../../../notes/959_one_visitor_section_and_the_exact_saving_of_a_facet_merge.md) 给出合并两块的精确价格变化。合并会把一侧的访客支撑带到另一侧。在不能再这样降价的分割中，未切片的相等邻面可按每面截断的新增费用计，尚无一般输入上的总费用界。

给定 $\mathbb R^d$ 中 $n$ 个 $(d-1)$ 维单形，$m$ 个无序 $d$ 元组有公共点。对 $1\le r\le n$，目标是内部两两不交、覆盖全空间、每块内部至多遇到 $n/r$ 个输入的单形分割，总数 $O_d(r^{d-1}+m(r/n)^d)$。 [第 17 章](../../results.md#r17z)已在全部这些参数下给出证明。[有序支撑族](../../results.md#r17p)保留标记的精细费用，[双向坐标基](../../results.md#r17w)衡量指定拼法。以下按各自假设记录早期方法和单独仍可研究的加强版。

**从连续分隔改攻随高度变化的面。** [983](../../../notes/983_synchronizing_both_roof_atlases_without_losing_the_column_moment.md)、[984](../../../notes/984_balanced_boundary_triangulations_with_full_fiber_conflict_moments.md)、[985](../../../notes/985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md)、[986](../../../notes/986_traces_and_probe_intersections_after_synchronous_interpolation.md) 在三维保住两端完整图册，中间体和其余区域内的真实探测面都有目标费用。[987](../../../notes/987_three_free_heights_and_the_visible_constraints_of_an_empty_prism.md)、[988](../../../notes/988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md)、[989](../../../notes/989_pricing_all_four_spatial_heights_by_four_upper_endpoints.md)、[990](../../../notes/990_paying_only_a_logarithmic_moment_of_the_visible_constraints.md)、[991](../../../notes/991_eliminating_whole_sides_with_dependent_bottom_heights.md)、[992](../../../notes/992_a_single_barycentric_polytope_for_all_vertical_lifts_of_a_simplex.md) 允许四面体的高度一起依赖全部数据。[993](../../../notes/993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md)、[994](../../../notes/994_recovering_each_facet_separately_even_when_its_projection_collapses.md) 在任意固定维只需逐面查表，内部重心的 $d$ 次冲突矩只费 $O_d(r(1+\log r)^{d-1})$。三维可再按 [995](../../../notes/995_separating_the_fixed_triangle_from_the_three_moving_side_prisms.md)、[996](../../../notes/996_moments_for_visible_pairs_on_real_creases_and_direct_walls.md) 把三端的固定名单与两端的可见约束分开。[997](../../../notes/997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md) 不用查表就能支付预定常数轮的有界度删星。下文将抬升扩展到增长的轮数。

**单角收费的条件。** [998](../../../notes/998_one_price_per_prediction_instead_of_one_price_per_pair.md)、[999](../../../notes/999_charging_full_sections_by_unpaired_point_records_and_boundary_cones.md)、[1000](../../../notes/1000_odd_boundary_crossings_on_a_tree_of_routed_edges.md)、[1001](../../../notes/1001_fractional_pairing_of_predictions_with_only_marginal_prices.md) 将一条边的预测差异分给两端，在参考路径上只保留奇次边界穿越。[1002](../../../notes/1002_one_visible_label_per_edge_instead_of_consistent_vertex_signs.md)、[1003](../../../notes/1003_a_matching_test_for_single_hits_with_nonuniform_vertex_budgets.md)、[1004](../../../notes/1004_a_single_label_matching_criterion_for_all_dimensions_with_moving_heights.md)、[1005](../../../notes/1005_one_less_local_power_after_charging_the_real_common_points_globally.md) 不要求闭路奇偶一致。对每个只见一个标签的候选面，按该标签分组，每组分别做分数匹配。若每个抽样率、每个预设容量下的期望匹配总量至多为总容量的常数倍，并能用足够少的单角名字恢复实际面、控制各名字的取用次数，则可支付局部细分。将真实公共点在全图只付一次后，所需局部冲突矩由 $d$ 次降至 $(d-1)$ 次乘慢增长因子。任意列出所有可行高度可使匹配界失效。尚须选出在真实构造中满足这些条件的表。

**从单角走到整片。** [1011](../../../notes/1011_short_routes_in_region_intersection_graphs_on_a_surface.md)、[1012](../../../notes/1012_endpoint_prices_with_logarithmic_short_loop_rank.md)、[1013](../../../notes/1013_expected_trace_prices_and_sampled_binary_rank.md)、[1014](../../../notes/1014_moving_tetrahedra_in_a_vertical_atlas_with_local_holes_and_rims.md) 把短路径的选择代价压到随机保留下来的秩及平均迹数。[1015](../../../notes/1015_a_common_cell_pays_for_undetected_rims_as_well_as_full_sections.md)、[1016](../../../notes/1016_a_logarithmic_conflict_bound_on_arbitrarily_branching_cell_trees.md)、[1017](../../../notes/1017_one_separator_cell_controls_a_whole_adaptive_simplex.md)、[1018](../../../notes/1018_the_actual_small_layout_has_linear_closed_rim_and_corner_budgets.md) 允许角在三列凸包中自由选择，按单形所经的第一只分隔格收费。已经证明实际小表的闭格原边和角列有总预算。仍需保证覆盖单形所用的图可递归分隔，且能控制分隔格被反复使用的次数。

<a id="part-3"></a>

## 红切口压缩和原蓝接触

### 压缩红网时哪些费用已经付清

[1019](../../../notes/1019_unbounded_star_levels_and_a_sampled_test_on_the_original_red_mesh.md)、[1020](../../../notes/1020_removing_unprotected_interior_vertices_at_a_subquadratic_price.md) 先在有递归分隔的曲面上加一次独立标记。[1021](../../../notes/1021_a_nested_guard_for_all_future_straight_triangles_in_a_surface_patch.md)、[1022](../../../notes/1022_a_moment_preserving_contraction_round_with_an_arbitrary_number_of_handles.md)、[1023](../../../notes/1023_near_linear_cost_in_the_compression_ratio_on_the_two_full_red_atlases.md) 改为对整片内可能出现的直边三角形取嵌套标记，每次压缩结束重新平面化。这样允许任意亏格，末网还附带可交给下一轮的名单。

令 $M$ 为初始三角形数，$H=1+P+\beta+z$ 计边界小段、第一 Betti 数和指定峰。只用原角可压到 $O(H+M/K)$ 只三角形。已抬出部分按手册配额切割的费用期望为 $O(NK\exp(O((1+\log\log(4+K))^2)))$。$H$ 可与 $M$ 同阶，末网到真实屋面的空间也未必消失。三维一般界见 1154。

[1024](../../../notes/1024_exterior_angles_and_maximal_quadrilaterals_on_a_probe_plate.md)、[1025](../../../notes/1025_the_quadrilateral_bound_survives_every_other_real_probe_at_once.md)、[1026](../../../notes/1026_simultaneous_runs_along_the_four_sides_of_an_actual_intersection_segment.md) 沿连续中间面的探测截面合并交替四边形。[1027](../../../notes/1027_four_ordered_neighbours_on_strict_red_walls_of_the_original_columns.md)、[1028](../../../notes/1028_shallow_changes_and_inversions_along_every_strict_pair_segment.md) 在原长列的严格共墙上按四个方向统计邻居和浅层变化，允许底高不同。[1029](../../../notes/1029_charging_physical_stops_on_a_probe_rim_by_a_single_real_gap.md)、[1030](../../../notes/1030_a_real_stop_is_next_to_a_blue_contact_as_wide_as_the_walk.md)、[1031](../../../notes/1031_the_single_blue_contact_log_moment_suffices_without_any_pair_moment.md) 另从 942 的实际行走出发，原边停止只需真实间隔，真面停止只需到达行旁的原蓝接触。原来第 943 篇所需的交段矩可以移除。[1032](../../../notes/1032_linear_vc_dimension_for_disjoint_planar_convex_unions_and_unlabelled_traces.md)、[1033](../../../notes/1033_adaptive_exponential_load_for_disjoint_planar_ranges_after_sampling.md)、[1034](../../../notes/1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md)、[1035](../../../notes/1035_two_double_logarithms_in_the_single_blue_condition.md) 再用平面分组与实际原边端点表去掉逐层的短段三次项。现在仅需
$$
                   \mathbb E\sum_b L(w_b)J(w_b)^2=O(N).
$$
这里每次原蓝接触单独计入，$w_b$ 同时计直接与横侧。一般输入上的该项仍未界定。

**完整曲面上的抬升。** [1019](../../../notes/1019_unbounded_star_levels_and_a_sampled_test_on_the_original_red_mesh.md)、[1020](../../../notes/1020_removing_unprotected_interior_vertices_at_a_subquadratic_price.md) 给出固定红图的额外抽样估计。[1021](../../../notes/1021_a_nested_guard_for_all_future_straight_triangles_in_a_surface_patch.md)、[1022](../../../notes/1022_a_moment_preserving_contraction_round_with_an_arbitrary_number_of_handles.md)、[1023](../../../notes/1023_near_linear_cost_in_the_compression_ratio_on_the_two_full_red_atlases.md) 逐轮更换临时保护的三角形，已去掉有界亏格假设。设 $M$ 为原三角形数，$H$ 为边界边数、第一 Betti 数、指定峰数与一之和。对任意 $K\ge1$，末网可压到 $O(H+M/K)$，已抬出体积的切割费用期望为 $O_\delta((r^2+mp^3)K^{1+\delta})$，任意固定 $\delta>0$。末网到真实折面的剩余空间仍需支付。下一步要看真实折棱上的变化能否按原始相交段收费，并防止同一段分摊给许多末网三角形。

**终点与原蓝接触。** [1024](../../../notes/1024_exterior_angles_and_maximal_quadrilaterals_on_a_probe_plate.md)、[1025](../../../notes/1025_the_quadrilateral_bound_survives_every_other_real_probe_at_once.md)、[1026](../../../notes/1026_simultaneous_runs_along_the_four_sides_of_an_actual_intersection_segment.md) 给出连续图册上探测截面合并成四边形的计数。[1027](../../../notes/1027_four_ordered_neighbours_on_strict_red_walls_of_the_original_columns.md)、[1028](../../../notes/1028_shallow_changes_and_inversions_along_every_strict_pair_segment.md) 用平面图压缩直接控制两岸底高不同的长列，沿实际交段只数四个方向上邻居的变化。

[1029](../../../notes/1029_charging_physical_stops_on_a_probe_rim_by_a_single_real_gap.md)、[1030](../../../notes/1030_a_real_stop_is_next_to_a_blue_contact_as_wide_as_the_walk.md)、[1031](../../../notes/1031_the_single_blue_contact_log_moment_suffices_without_any_pair_moment.md) 回到第 943 篇。走到原边时按该边上真面的间隔收费，走到真面时从所在行找一条足够宽的原蓝接触。该步把三维问题化到充分条件 $\mathbb E\sum_b L(w_b)(1+\log L(w_b))^3=O(N)$，其中 $L(t)=1+\log(1+t)$，$N=r^2+m(r/n)^3$。无需实际相交段的另一个对数矩。下一步要控制同一真交线被分成多次接触的损失，以及横侧的贡献。上述充分条件仍待证明。

[1032](../../../notes/1032_linear_vc_dimension_for_disjoint_planar_convex_unions_and_unlabelled_traces.md)、[1033](../../../notes/1033_adaptive_exponential_load_for_disjoint_planar_ranges_after_sampling.md)、[1034](../../../notes/1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md)、[1035](../../../notes/1035_two_double_logarithms_in_the_single_blue_condition.md) 把上式的双对数降到二次。对一份只要求标记原边不进开部的自适应凸父体族，在每条原边的竖平面上使用预先固定的真端点表。平面内可连同分组一起计数。变面数时先把极重的短段集中费用全局支付，余下保留平方。因此目前单表路线只需 $\mathbb E\sum_b L(w_b)(1+\log L(w_b))^2=O(N)$。此处从原接触计数，未按定义面合并。

<a id="part-4"></a>

## 不经过辅助横墙的三维路线

[1044](../../../notes/1044_sublinear_moments_of_the_upstream_sizes_in_a_random_stopping_forest.md)、[1045](../../../notes/1045_candidate_lists_with_separate_arrivals_and_firing_times.md)、[1046](../../../notes/1046_a_fresh_column_test_with_rim_stops.md)、[1047](../../../notes/1047_a_monotone_firing_rule_using_only_original_edge_planes.md)、[1048](../../../notes/1048_fractional_exponential_tails_at_adaptive_extension_junctions.md)、[1049](../../../notes/1049_simultaneous_edge_only_shots_after_all_real_firings.md)、[1050](../../../notes/1050_monotone_selection_of_real_gap_pieces_with_linear_projected_size.md) 先让三角形到场，再让它的延长部分出发，末批标记彼此不截停。原始墙只在某条输入原边的竖平面上。[1051](../../../notes/1051_reserve_sampling_on_both_sheets_of_an_adaptive_junction.md)、[1052](../../../notes/1052_every_whole_vertical_facet_has_a_priced_end_hull_without_parallel_walls.md)、[1053](../../../notes/1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md)、[1054](../../../notes/1054_four_plane_tests_price_any_choice_of_corners_in_a_raw_cell.md) 估计两面接头和整面弦，再固定最后一批原始墙，从中抽取真面。在一只初始原始格内，每个后加标签只要四个二值读数。[1055](../../../notes/1055_all_large_raw_cells_leave_only_strips_on_input_walls.md)、[1056](../../../notes/1056_charging_the_compressed_bands_by_their_two_outer_sides.md)、[1057](../../../notes/1057_synchronizing_the_original_sides_by_spatial_marks.md)、[1058](../../../notes/1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md)、[1059](../../../notes/1059_zero_detour_for_every_surviving_red_contact.md) 分别处理任意边数的非条格和跨过许多内墙的带格，得到以下进展。

* 所有中间体的切割数和极大行、长列、单格列的闭图冲突指数矩之和，期望均为 $O(N)$。
* 每条成对红小边的两个换面点都有通往实际原边的零绕行路径。删至真间隔路径图的截断代价适用于全部红接触。每条红接触都符合[笔记 884](../../../notes/884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md)的零绕行假设。真间隔图删至路径后，删组费用满足 $\mathbb E\sum_{g\in F}\min(z_g,t)=O(N+r^2\mathcal A(2+t))$，不再有横侧例外。

[1060](../../../notes/1060_one_bank_pays_the_four_point_core_at_every_recovered_mark.md)、[1061](../../../notes/1061_arbitrary_pairs_of_marked_fibres_and_the_projection_of_entering_rims.md)、[1062](../../../notes/1062_a_bounded_degree_red_mesh_on_the_whole_original_atlas.md)、[1063](../../../notes/1063_one_sided_prices_synchronize_all_lateral_chords_of_the_long_columns.md)、[1064](../../../notes/1064_a_continuous_floor_with_local_exponential_prices_and_no_marked_rims.md) 给出逐端点的凸包价格和连续下层。切开各长列的蓝端后，下层减去任意仿射函数都没有内部严格极大点。[1065](../../../notes/1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md)、[1066](../../../notes/1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md)、[1067](../../../notes/1067_three_intervals_survive_and_a_moving_side_never_crosses_an_old_seam.md)、[1068](../../../notes/1068_any_subset_of_the_incoming_switches_can_be_opened_and_filled.md) 由同一张墙上的底弦读出固定名单，只保留紧邻真高度的对岸关系。完整长列在删纯标记后可恢复成至多五列的并。

[1069](../../../notes/1069_pair_scans_from_any_nonband_end_and_the_source_end_of_a_band.md)、[1070](../../../notes/1070_band_rim_pair_scans_use_a_single_chain_of_zero_sides.md) 分开处理能从本岸起步的实交与带格另一岸的入边。[1071](../../../notes/1071_one_interior_crease_tests_both_unknown_blue_ends.md)、[1072](../../../notes/1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md)、[1073](../../../notes/1073_pricing_whole_batches_by_expected_registration_counts.md) 即使两道蓝端都未知，仍可从一条内部真折线分别检查两侧的原边名单。整批根的入边价由每个撤除分界按自己的宽度付一次。因此只需整批切割一次，逐档估计实际登记数。

[1074](../../../notes/1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md) 将该界用于所有三维输入。这条路线当时仍需在一般稀疏输入上消去剩余的对数，或另找不经逐档求和的分割。
