# 手册第 2、7 问的研究交接与复算

2026-12-24 · [专著建设与研究计划](../../docs/monograph-plan.md) · [手册原题，第 47.6 节](https://arxiv.org/pdf/1702.03676#page=21) · [冻结材料复核](audit.md) · [原件清单](manifest.tsv)

这里分开保存 12 月 23 日收到的材料和接手后的推导。结果以本目录链接的笔记为准。专著 v4 和该版的证据目录保持原样。**第 2 问的紧阶仍开放。第 7 问已经写出[任意固定维数的证明](../../notes/1232_the_simplex_cutting_bound_in_every_fixed_dimension_by_alternating_two_refinements.md#main)。** 复算只检查列出的有限命题。

## 第 2 问　平面弱网的最坏大小

给定有限点集，任取平面点去刺中包含至少 $1/R$ 比例输入点的所有凸集。手册问各固定维的紧阶。设 $X=\log_2\log_2R$，$T=\log_2 X$，以下写充分大的 $R$。沿用同一套几何转移，平面下界写成 $R(\log_2R)^4$ 除以一个因子。

| 证明 | 分母 | 变化 |
|---|---|---|
| [Q4477](sources/Q4477.md)、[Q4478](sources/Q4478.md)、[Q4479](sources/Q4479.md)、[Q4480](sources/Q4480.md) | $X^2 2^{O(\sqrt T)}$ | 从两种整数读法到统一参数，以最后一份为准 |
| [929](../../notes/929_multiscale_binary_clocks_for_planar_weak_nets.md) | $X^2 T^3/\log T$ | 每个时刻只平移一个初段 |
| [931](../../notes/931_variable_digit_widths_and_a_dense_low_coordinate.md) | $X^2 T\log T/\log\log T$ | 调节各段长度，让不同记录共用连续的低位 |
| [934](../../notes/934_integer_positions_with_span_proportional_to_the_number_of_records.md) | 同上一行 | 压缩坐标。整数坐标每轴用 $b\ge C\log R$ 位时，下界为 $R$ 乘 $b$ 与上一行增益两者的较小值，略去绝对常数 |
| [1209](../../notes/1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md) | $X^2 T^\eta\log T/(\log\log T)^\eta$ | 三分之一重量，末层的三个私有数字也参与平移。$\eta=\log_2 3-2/3$ |
| [1213](../../notes/1213_the_two_scale_lower_bound_for_weak_nets_and_fractional_piercing.md) | $X^2 T^\eta(\ell\log\ell)^{2/3}$ | 短表和宽段共用位置。$\ell=\log_2 T$ |
| [1218](../../notes/1218_a_dense_two_scale_planar_lower_bound_with_an_integer_bit_budget.md) | $X^2 T^\eta\ell^{2/3}/(\log\ell)^{\eta-2/3}$ | 低位、高位各集中删重一次。所得增益也可按第 934 篇的形式截到整点位数 |
| [1237](../../notes/1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md) | $X^2 T^\eta$ | 逐线改变时刻，提升后在每个给定方向内保持直线不交，不再需要变宽预留 |

[几何转移复核](sources/transfer-review.md)说明从整数记录到真实点集和外部刺点的步骤。平面上界在 [1088](../../notes/1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md)、[1089](../../notes/1089_two_angular_orders_and_one_cut_for_a_whole_type.md)、[1090](../../notes/1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md) 降至 $O(R^{3/2}(\log R)^{3/2}\sqrt X)$。先给所有基边选一份随机分割分布，再按左右角序的共同档号分配凸集的访问次数。

**更新的上界。** [1091](../../notes/1091_piercing_initial_segments_of_moving_points_and_the_planar_weak_net.md)、[1092](../../notes/1092_a_stretched_grid_obstruction_for_one_sided_trajectories.md)、[1093](../../notes/1093_a_two_sided_reduction_with_a_common_start_and_separated_slopes.md)、[1094](../../notes/1094_overlapping_rank_lists_synchronize_the_slope_gaps_in_an_interior_interval.md)、[1095](../../notes/1095_linear_piercing_across_all_widths_for_pairs_away_from_both_ends.md) 说明单向轨迹的限制和双向角窗的中段刺穿。[1096](../../notes/1096_a_product_penalty_on_two_flows_and_a_shifted_dyadic_tree.md)、[1097](../../notes/1097_logarithmically_many_exceptional_ratio_bins_for_a_table_of_affine_functions.md)、[1098](../../notes/1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md)、[1099](../../notes/1099_logarithmically_many_distance_bins_simultaneously_about_every_origin.md) 证明每条仿射基线只需排除对数个横距档，并给出可事后选择原点的版本。[1100](../../notes/1100_one_threshold_for_both_angular_lists_near_the_end_of_a_type.md)、[1101](../../notes/1101_additive_count_of_width_classes_for_all_angular_types_in_a_slab.md)、[1102](../../notes/1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md) 给靠近端点的点对指定共用门槛，将全带的横距段数与类型数相加。平面一般凸集弱网为 $O((R\log(2R))^{3/2})$，三维为 $O((R\log(2R))^{5/2})$。上下界仍有主幂差。

[1036](../../notes/1036_a_prefix_packing_bound_for_the_four_exponent_construction.md)、[1037](../../notes/1037_binary_decrement_operators_limit_even_correlated_clock_words.md)、[1038](../../notes/1038_an_exponential_translation_loss_without_independent_marker_coordinates.md) 研究前缀表的容量。[1039](../../notes/1039_a_half_norm_after_discarding_few_reverse_outputs.md)、[1040](../../notes/1040_recoding_the_first_exception_and_the_sharp_prefix_loss.md)、[1041](../../notes/1041_grouping_irregular_prefix_steps_by_their_product.md) 先只删一小批反向输出，再把第一次例外发生的输出重编码成新起点。[1042](../../notes/1042_capacity_and_concentration_in_clocks_with_separated_marker_digits.md)、[1043](../../notes/1043_the_optimal_rate_in_the_separated_prefix_clock_model.md) 证明在 1042 指定的四项规则下，931 的时刻编码率 $S/W^4$ 已达紧阶。这里 $S$ 是记录数，$W$ 是普通位置数。一般弱网仍没有匹配上界。

**12 月 24 日的平面下界。** [1207](../../notes/1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md)、[1208](../../notes/1208_balanced_last_level_and_a_short_clock_for_the_one_third_type.md)、[1209](../../notes/1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md) 将重量降到三分之一，把末层的空余位置分给三个私有数字。[1214](../../notes/1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md)、[1215](../../notes/1215_the_exact_cost_of_terminal_overlap_in_single_start_prefix_clocks.md) 给出允许末层重叠、终点表相应缩小时的紧阶。[1210](../../notes/1210_compressing_a_binary_marker_without_losing_the_common_shift.md)、[1211](../../notes/1211_one_low_clock_with_summable_cost_across_all_larger_widths.md)、[1212](../../notes/1212_fitting_both_clock_scales_to_the_same_position_inventory.md)、[1213](../../notes/1213_the_two_scale_lower_bound_for_weak_nets_and_fractional_piercing.md) 改用短表支付不同宽度的费用，越过单首段的限制。[1216](../../notes/1216_compressing_all_marked_layers_with_one_collision_deletion.md)、[1217](../../notes/1217_a_dense_low_interval_and_moving_all_private_digits_to_the_top.md)、[1218](../../notes/1218_a_dense_two_scale_planar_lower_bound_with_an_integer_bit_budget.md) 在每张表内按最后一次差异集中删重。写 $\ell=\log_2 T,\ \eta=\log_2 3-2/3$，令 $G_*=(\log_2 R)^4(\log_2\ell)^{\eta-2/3}/(X^2 T^\eta\ell^{2/3})$，则一般下界为 $\Omega(RG_*)$，每轴 $m\ge C\log R$ 位的整点集下界为 $\Omega(R\min(m,G_*))$。两者均允许任意实刺点。下一步仍需跨过一般凸集上下界之间的主幂差。

**逐线选位后的平面下界。** [1234](../../notes/1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md)、[1235](../../notes/1235_a_single_position_clock_with_summable_windows_and_no_short_initial_table.md) 把进位预留改成取每条原线最早的自由位。一个整数坐标分离尾数，保证这些提升实线在同一给定方向内两两不交。[1236](../../notes/1236_marking_a_pencil_after_a_line_dependent_change_of_speed.md)、[1237](../../notes/1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md) 因此仍能对任意实刺点只计一次所有给定方向。取 $G=(\log_2 R)^4/(X^2 T^\eta)$，得到 $\Omega(RG)$，一般位置整点每轴限 $m\ge C\log R$ 位时得到 $\Omega(R\min(m,G))$。[1238](../../notes/1238_empty_convex_polygons_and_the_growing_hadwiger_debrunner_range_after_the_line_lift.md) 证明所选列在线上没有额外标号，传到空凸多边形和增长的 Hadwiger–Debrunner 参数。以上仍为下界，紧阶开放。

另外三份原件 [Q4541](sources/Q4541.md)、[Q4542](sources/Q4542.md)、[Q4544](sources/Q4544.md) 研究上界反设中的重建、参数化和短环。它们保留几何前提。不能把给定关联和横坐标的重建当成无条件的平面弱网上界。

在逼近 $3/2$ 指数的反设下，[948](../../notes/948_recovering_all_early_heights_from_subpower_many_real_sites.md)、[949](../../notes/949_a_near_linear_arithmetic_threshold_for_true_early_ratios.md) 把给定横坐标的早期高度恢复压到 $m^{o(1)}$ 个真值，逐行有理近似门槛提高到 $Q^{m^{1-\gamma}}$。[950](../../notes/950_fixed_depth_recovery_in_independent_batches.md)、[951](../../notes/951_a_common_horizontal_scale_for_many_late_determinants.md)、[952](../../notes/952_no_low_degree_algebraic_approximants_even_in_unrelated_fields.md) 用独立批和一次跨批读取，给出与同一横距对应的 $m^{1-o(1)}$ 档真实面积。即使逐项另选数域，低次且系数短的代数近似也不能覆盖所有早期读法。$m$ 是近临界表的行长，$Q=8/w$，$w$ 是保留下来的横距。任意实横坐标尚未排除。

[953](../../notes/953_a_light_child_at_every_prescribed_rank_in_a_true_row.md)、[954](../../notes/954_simultaneous_power_spread_in_rows_and_pencils.md) 进一步在同一份表上选出多个横距，每行的短横区间和每个标号的窄方向束均只容纳 $m^{o(1)}$ 次关联。容许对数幂深度的连线、求交而不淹没晚期高度。

**两列坐标的共同恢复。** [960](../../notes/960_one_endpoint_from_a_smaller_table_and_one_from_the_parent.md)、[961](../../notes/961_pruning_all_levels_of_the_dual_partition_at_once.md)、[962](../../notes/962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md) 利用小表给出的一个端点和在母表抽到的另一个端点，免去两张小表的重叠矩条件。任取固定 $0<\epsilon<1$，用 $m^\epsilon$ 个真实点和 $O(1/\epsilon)$ 轮连线求交即可同时恢复早期表全部横纵坐标，无需给定横坐标。能取 $\lfloor m^{3-\epsilon}\rfloor$ 套互不复用标号的种子。此处恢复带误差，晚期选定弓高的相对误差至多 $2^{-m^{1-o(1)}}$。

[963](../../notes/963_the_planar_matching_reduction_for_every_positive_parameter_exponent.md)、[964](../../notes/964_a_subpower_additive_rank_bound_at_every_polynomial_precision.md) 把分离匹配归约所需的实参数指数从大于 $1/6$ 降到任意固定正数。逼近原上界还要求存在至少 $m^{1-o(1)}$ 个两两相隔一的真实弓高对数，在任意多项式精度下的加法秩均为 $m^{o(1)}$。参数指数越小，所给的有理式次数上界越大。尚不能排除这种实数表。

[965](../../notes/965_backward_missing_sets_and_independent_forward_batches.md)、[966](../../notes/966_bounded_depth_generation_of_near_extremal_real_point_line_incidence_graphs.md) 给出分批传播的方法，另得近极值实点线构型的生成定理。在规定的点数、线数范围内，能保留几乎全部关联，只读任意小固定幂个原有点，固定轮数内由连线与求交生成所保留的点和线。这个结论不需要第 2 问的反设。

[967](../../notes/967_a_regular_incidence_basis_with_subpower_many_free_seed_coordinates.md) 在第 2 问的反设下，把早期正则方程组消成种子坐标上的方阵。每条方程只用有限个种子，次数不随 $m$ 变化，但取决于种子数的指数。方程的总数还会增长，不能直接用固定维的消元估计排除晚期尺度。

### 高维样本能否同时限制位置与精度

[1006](../../notes/1006_quantitative_projection_and_empty_intersections_for_all_subsets.md)、[1007](../../notes/1007_polynomial_grids_in_convex_and_general_position_at_the_higher_dimensional_thresholds.md) 保留两档下界，样本可以同时满足凸位置、一般位置、整点和每坐标 $O_d(\log R)$ 位。[1008](../../notes/1008_one_pencil_certifies_a_fixed_projection_on_every_finite_table_of_hyperplanes.md)、[1009](../../notes/1009_quadratic_sphere_maps_with_a_spanning_pencil_from_five_variables_on.md)、[1010](../../notes/1010_the_higher_dimensional_weak_net_lower_bounds_on_a_single_round_sphere.md) 固定一张二次投影，只改变原空间坐标，得到 $s\ge3,\ d\ge\binom{s+2}2$ 时同一球面上 $\Omega_d(R^{1+s/2})$ 的弱网下界。限制只施加给样本，任意刺点都要计入。五元起点用精确有理数界和压缩映射，之后升维使用解析证明。

### 临界点线表的逆向结论

[968](../../notes/968_parabolic_flag_boxes_force_atomic_conditional_motions.md)、[969](../../notes/969_exact_local_correction_of_a_four_term_polynomial_test.md)、[970](../../notes/970_projective_agreement_on_a_positive_measure_set_of_real_flags.md)、[971](../../notes/971_eight_tangent_directions_under_an_absolutely_continuous_flag_limit.md) 从实关联极限的密度得到八维微分核。[972](../../notes/972_entropy_of_two_separated_draws_from_the_same_real_line.md)、[973](../../notes/973_pairwise_absolute_continuity_for_additive_triples_on_the_real_line.md)、[974](../../notes/974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md) 证明临界矩形估计下，只要点位置和线位置都无原子，实关联律就在三个自由坐标上有密度。[975](../../notes/975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md)、[976](../../notes/976_one_diffuse_projection_suffices_for_the_real_flag_limit.md)、[977](../../notes/977_rank_intervals_and_multiplicative_scales_in_an_incidence_table.md)、[978](../../notes/978_three_distinct_limiting_directions_over_a_common_point_law.md)、[979](../../notes/979_finite_separated_partitions_and_a_three_projection_entropy_loss.md)、[980](../../notes/980_a_diffuse_affine_chart_for_critical_finite_incidence_tables.md) 先把极限条件降到一侧的一维投影，再由三组极限方向及投影熵的严格损失保证这样的换图存在。

[981](../../notes/981_no_ninth_negligible_motion_and_an_integer_system_without_parameters.md) 因而从 967 中去掉最后一个自由实参数。剩下 $2s_0-8$ 个种子坐标、同样多条整数方程，精确成立的是入基关联。仍缺足够强的根次数、数值尺度或其他结构控制。

[982](../../notes/982_eight_dimensional_rigidity_in_real_extremal_point_line_arrangements.md) 是独立的真实点线结果。对每个固定极值密度，若点线规模的两个比 $N^2/J,J^2/N$ 都充分大，能选出各占正比例的点、线和关联，使联合微分核恰为八维射影运动。对照 [Currier、Solymosi 和 Yu 的定理 1.3](https://arxiv.org/pdf/2409.06115#page=2)。该篇还给出密度有次幂损失趋零时的定量形式，见其中定理 2。

## 第 7 问　按真实公共点计费的单形分割

对每个固定的 $d\ge3$，给定 $n$ 张有标号的 $(d-1)$ 维单形。令 $m$ 为具有公共点的无序 $d$ 元组数。设 $1\le r\le n$，$p=r/n$。原题要求每只满维开单形至多遇到 $1/p$ 个标签，内部两两不交，覆盖全空间，规模 $O_d(r^{d-1}+mp^d)$。三维写 $N=r^2+mp^3$。

**任意固定维数的统一证明。** [1232](../../notes/1232_the_simplex_cutting_bound_in_every_fixed_dimension_by_alternating_two_refinements.md) 对每个固定 $d\ge3$ 和全部实数 $1\le r\le n$ 证明手册的 $O_d(r^{d-1}+m(r/n)^d)$ 上界。允许不共形的单形分割，按原片计算开内部冲突。该结果给出存在性，没有声称相同的构造时间。 [英文完整证明](../../notes/1233_a_self_contained_proof_of_the_simplex_cutting_bound_in_every_fixed_dimension.md#english)可从头独立阅读。

[1226](../../notes/1226_two_elementary_arrangement_estimates_for_the_two_scale_cutting_argument.md)、[1227](../../notes/1227_one_rim_measure_and_two_contact_counts_in_a_single_old_simplex.md)、[1228](../../notes/1228_a_polynomial_cost_step_that_contracts_the_entire_physical_rim_measure.md) 先用室顶点与框壁顶点的乘积估计，以较大的单形数为代价降低真实边界的穿越量。[1229](../../notes/1229_restore_old_simplex_walls_only_inside_complex_chambers_of_the_merged_partition.md)、[1230](../../notes/1230_the_rim_bound_after_restoration_has_only_logarithmic_growth_and_no_parent_term.md)、[1231](../../notes/1231_one_rim_reduction_followed_by_many_size_reductions_yields_a_fixed_contraction.md) 在另一种细分中只对复杂室恢复旧分界。先逐窗估计，再按原单形合计补抽费用，使边界量的递推不再产生与原单形数成正比的项。两步用不同放大率，组合后单形数得到严格收缩。[1219](../../notes/1219_expected_visits_to_every_contained_test_simplex_with_no_facet_factor.md)、[1220](../../notes/1220_charging_all_simplex_tests_in_the_restricted_arrangement_to_old_local_flags.md)、[1221](../../notes/1221_a_marked_vertex_pair_derivative_with_exact_dimension_exponent.md)、[1222](../../notes/1222_the_marked_second_moment_is_linear_in_the_proportion_of_available_labels.md)、[1223](../../notes/1223_all_large_cell_flag_costs_return_to_the_rim_mass_instead_of_the_number_of_parents.md)、[1224](../../notes/1224_a_line_only_criterion_in_a_short_window_of_vertex_counts.md)、[1225](../../notes/1225_mixed_chamber_and_root_wall_moments_lose_a_full_power_in_every_dimension.md) 记录较早的截面路线、标记估计与局部充分条件。

**第 7 问，三维、四维和五维全部实参数。** [1154](../../notes/1154_the_handbook_cutting_bound_for_triangles_in_three_dimensions.md#main)、[1165](../../notes/1165_the_handbook_cutting_bound_for_tetrahedra_in_four_dimensions.md#main) 和 [1189](../../notes/1189_the_handbook_cutting_bound_for_four_simplices_in_five_dimensions.md#main) 分别在 $d=3,4,5$ 给出内部两两不交的单形切割。每只开部至多遇到 $n/r$ 个标号，对每个 $1\le r\le n$，单元数为
$$
                 O_d\big(r^{d-1}+m(r/n)^d\big),\qquad d=3,4,5.
$$
这里 $m$ 只计有真实公共点的无序 $d$ 元组。证明覆盖退化输入，允许不共形接缝。[1153](../../notes/1153_a_contracting_two_cost_recurrence_for_three_dimensional_simplex_cuttings.md#main) 和 [1164](../../notes/1164_pay_extra_filling_cost_only_for_large_cells_whose_vertices_all_lie_on_old_facets.md#main) 分别说明三维和四维如何控制下一层的穿越数。五维用[截面抽样](../../notes/1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md#weights)控制逐平面期望，[完整证明](../../notes/1189_the_handbook_cutting_bound_for_four_simplices_in_five_dimensions.md#main)已去掉法向量分组条件。以下保留早期方法及其内部问题。

| 证明 | 可以使用的结论 | 范围 |
|---|---|---|
| [Q891V](sources/Q891V.md)、[Q898O](sources/Q898O.md) | 不放回的对数配额归约，局部双链与两枚例外的构造 | 未推出一般输入的低价分解 |
| [930](../../notes/930_cuttings_from_rim_budgets_and_actual_section_flags.md) | 可按原片边界预算和真实截面的旗数计费。递归切割另有逐刀公式 | 任意固定维，低价分割的存在性仍待证明 |
| [932](../../notes/932_changing_the_positive_roof_endpoint_at_record_drops.md)、[933](../../notes/933_reflecting_a_roof_chord_and_distributing_group_costs.md) | 在行路径上换端，允许单侧深折返 | 旧抽样下的工具。加强抽样的树结论见 [819](../../notes/819_the_three_dimensional_cutting_for_all_column_trees.md#main) |
| [935](../../notes/935_uniform_edge_moments_in_each_scale_of_random_red_insertion.md)、[936](../../notes/936_counting_actual_pairs_once_in_a_whole_blue_merge.md)、[937](../../notes/937_a_nearly_second_log_moment_for_unrestricted_spatial_cycles.md) | 原边费按宽度档有指数矩，整批只按实际相交对计费 | 任意三维列图。仍需控制下列蓝接触的总和 |
| [938](../../notes/938_recovering_multiple_crossings_from_one_gap_and_a_fixed_line.md) | 固定起点和固定检验线的批量恢复，一低一高交点的矩估计 | 起点和检验线的选取、两线同时在高处的情形须另计 |
| [939](../../notes/939_decoding_partial_segments_and_lines_selected_along_an_axis.md)、[940](../../notes/940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md) | 允许检验时线段中途出现或消失，只单列贯穿整个区域的交段 | 仍需要判断真实端点和可以预读的起点 |
| [941](../../notes/941_tracing_a_preserved_band_through_a_smaller_table.md)、[942](../../notes/942_returning_to_the_same_crossing_before_changing_the_old_endpoint.md)、[943](../../notes/943_a_logarithmic_moment_on_actual_segments_and_blue_contacts.md) | 带格的收缩边、回到原交点换端、两张表的对数矩条件 | 另一条充分条件，同时要求对实际交段计费 |
| [944](../../notes/944_gluing_signed_planar_sections_at_arrangement_vertices.md)、[945](../../notes/945_counting_high_dimensional_cuttings_by_planar_terminations_and_crossings.md) | 不同平面截面能拼成同一个凸分割的充要条件，以及按端点、虚十字和实际穿墙计费的充分条件 | 任意固定维，在共同的简单支撑排列中使用。低价的相容选择仍待证明 |
| [946](../../notes/946_three_facet_states_and_a_product_at_every_chamber_corner.md)、[947](../../notes/947_a_local_flag_formula_even_with_nonsimple_auxiliary_supports.md) | 用侧面三态和角点乘积免去预先的原边界配额。含任意辅助支撑时，局部旗数最小值与最少切割数同阶 | 每个固定维度，等价公式尚缺统一上界 |
| [955](../../notes/955_full_crossings_charged_to_interfaces_with_an_unmatched_corner.md)、[956](../../notes/956_mixed_corners_and_removable_pairs_in_actual_marked_sections.md)、[957](../../notes/957_three_weighted_defects_without_a_rim_quota_or_signed_displacements.md) | 用一侧有角而另一侧无角的点和可以撤除的整面控制虚十字。在真实截面中按三项加权计费 | 对给定简单排列和分割，补入价格的同阶判据。仍须同时控制三项 |
| [958](../../notes/958_repricing_a_matching_facet_by_the_rims_on_the_opposite_side.md)、[959](../../notes/959_one_visitor_section_and_the_exact_saving_of_a_facet_merge.md) | 按两侧访客表算出撤去整面的精确差价。局部最小分割可对每面超支截断计费 | 不保证每次合并都便宜。还需控制状态变化、漏碰的支撑截面和截断超支 |
| [983](../../notes/983_synchronizing_both_roof_atlases_without_losing_the_column_moment.md)、[984](../../notes/984_balanced_boundary_triangulations_with_full_fiber_conflict_moments.md)、[985](../../notes/985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md)、[986](../../notes/986_traces_and_probe_intersections_after_synchronous_interpolation.md) | 任意多的墙边分点可同步。中间体有指数矩，连续分隔的内部峰只按真实原顶点计，真实探测片有加权预算 | 三维。另行把全部纯标记边钉在中间体时，峰数需加所钉事件 |
| [987](../../notes/987_three_free_heights_and_the_visible_constraints_of_an_empty_prism.md)、[988](../../notes/988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md)、[989](../../notes/989_pricing_all_four_spatial_heights_by_four_upper_endpoints.md)、[990](../../notes/990_paying_only_a_logarithmic_moment_of_the_visible_constraints.md) | 只找回四个投影和真正上端就能容许四个实际高度同时变化，逐名只需付三次对数矩 | 不保证能在一张短表中同时找回四个位置 |
| [991](../../notes/991_eliminating_whole_sides_with_dependent_bottom_heights.md)、[992](../../notes/992_a_single_barycentric_polytope_for_all_vertical_lifts_of_a_simplex.md) | 固定底高关系可消去整条侧面的可见费，重心参数可以统一处理所有提升 | 可重建的仿射限制才可用于降低维数 |
| [993](../../notes/993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md)、[994](../../notes/994_recovering_each_facet_separately_even_when_its_projection_collapses.md) | 任意固定维可逐面查表。内部重心的 $d$ 次冲突矩为 $O_d(r(1+\log r)^{d-1})$ | 面表长度和剩余可见约束须有总量界 |
| [995](../../notes/995_separating_the_fixed_triangle_from_the_three_moving_side_prisms.md)、[996](../../notes/996_moments_for_visible_pairs_on_real_creases_and_direct_walls.md) | 三维固定三端名单与变高角对分账，沿实际交线的费用按每对的分片数估计 | 需计实际重用次数与抬升体对原顶点的覆盖重数 |
| [997](../../notes/997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md) | 一条通往角点的路径可支付整组三角形的抬升 | 任意预定常数轮的有界度删星。费用常数仍依赖轮数 |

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

### 连续分隔后的另一条路线

在三维先用 985 切完中间体，不必让每一道人为接头在上下两端都变成零厚度。对剩余体积，若能给出空四面体填充，994 式 (2) 将最后的检验降为逐个三角面恢复。即使某个面的三个高度经全图联立后才知道，仍可用小表顶点名单代替。若很多面复用同一条投影边，用 995 要核对实际重数，不能直接当作一次。997 则可直接处理最初的局部抬升。后续结果允许操作次数随输入增长。

### 从候选配对到单个名字

[998](../../notes/998_one_price_per_prediction_instead_of_one_price_per_pair.md)、[999](../../notes/999_charging_full_sections_by_unpaired_point_records_and_boundary_cones.md)、[1000](../../notes/1000_odd_boundary_crossings_on_a_tree_of_routed_edges.md)、[1001](../../notes/1001_fractional_pairing_of_predictions_with_only_marginal_prices.md) 先为每个顶点的预测分别定价，再处理任意配对及路径的奇数次边界穿越。[1002](../../notes/1002_one_visible_label_per_edge_instead_of_consistent_vertex_signs.md)、[1003](../../notes/1003_a_matching_test_for_single_hits_with_nonuniform_vertex_budgets.md)、[1004](../../notes/1004_a_single_label_matching_criterion_for_all_dimensions_with_moving_heights.md)、[1005](../../notes/1005_one_less_local_power_after_charging_the_real_common_points_globally.md) 把足够条件改写成单标签分组的分数匹配，并将实际公共点在全图只付一次。还缺满足匹配界和重数要求的几何候选表，直接采用全部可行高度会失败。

[1011](../../notes/1011_short_routes_in_region_intersection_graphs_on_a_surface.md)、[1012](../../notes/1012_endpoint_prices_with_logarithmic_short_loop_rank.md)、[1013](../../notes/1013_expected_trace_prices_and_sampled_binary_rank.md)、[1014](../../notes/1014_moving_tetrahedra_in_a_vertical_atlas_with_local_holes_and_rims.md) 用平均迹数给曲面上的短路径计费。[1015](../../notes/1015_a_common_cell_pays_for_undetected_rims_as_well_as_full_sections.md)、[1016](../../notes/1016_a_logarithmic_conflict_bound_on_arbitrarily_branching_cell_trees.md)、[1017](../../notes/1017_one_separator_cell_controls_a_whole_adaptive_simplex.md)、[1018](../../notes/1018_the_actual_small_layout_has_linear_closed_rim_and_corner_budgets.md) 只需给自适应单形第一次遇到的分隔格定价。实际小样本布局有闭格原边及三列凸包预算。适用条件包括所用邻接图的分隔、单形覆盖和分隔格的实际负载。

### 压缩红网时哪些费用已经付清

[1019](../../notes/1019_unbounded_star_levels_and_a_sampled_test_on_the_original_red_mesh.md)、[1020](../../notes/1020_removing_unprotected_interior_vertices_at_a_subquadratic_price.md) 先在有递归分隔的曲面上加一次独立标记。[1021](../../notes/1021_a_nested_guard_for_all_future_straight_triangles_in_a_surface_patch.md)、[1022](../../notes/1022_a_moment_preserving_contraction_round_with_an_arbitrary_number_of_handles.md)、[1023](../../notes/1023_near_linear_cost_in_the_compression_ratio_on_the_two_full_red_atlases.md) 改为对整片内可能出现的直边三角形取嵌套标记，每次压缩结束重新平面化。这样允许任意亏格，末网还附带可交给下一轮的名单。

令 $M$ 为初始三角形数，$H=1+P+\beta+z$ 计边界小段、第一 Betti 数和指定峰。只用原角可压到 $O(H+M/K)$ 只三角形。已抬出部分按手册配额切割的费用期望为 $O(NK\exp(O((1+\log\log(4+K))^2)))$。$H$ 可与 $M$ 同阶，末网到真实屋面的空间也未必消失。三维一般界见 1154。

[1024](../../notes/1024_exterior_angles_and_maximal_quadrilaterals_on_a_probe_plate.md)、[1025](../../notes/1025_the_quadrilateral_bound_survives_every_other_real_probe_at_once.md)、[1026](../../notes/1026_simultaneous_runs_along_the_four_sides_of_an_actual_intersection_segment.md) 沿连续中间面的探测截面合并交替四边形。[1027](../../notes/1027_four_ordered_neighbours_on_strict_red_walls_of_the_original_columns.md)、[1028](../../notes/1028_shallow_changes_and_inversions_along_every_strict_pair_segment.md) 在原长列的严格共墙上按四个方向统计邻居和浅层变化，允许底高不同。[1029](../../notes/1029_charging_physical_stops_on_a_probe_rim_by_a_single_real_gap.md)、[1030](../../notes/1030_a_real_stop_is_next_to_a_blue_contact_as_wide_as_the_walk.md)、[1031](../../notes/1031_the_single_blue_contact_log_moment_suffices_without_any_pair_moment.md) 另从 942 的实际行走出发，原边停止只需真实间隔，真面停止只需到达行旁的原蓝接触。原来第 943 篇所需的交段矩可以移除。[1032](../../notes/1032_linear_vc_dimension_for_disjoint_planar_convex_unions_and_unlabelled_traces.md)、[1033](../../notes/1033_adaptive_exponential_load_for_disjoint_planar_ranges_after_sampling.md)、[1034](../../notes/1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md)、[1035](../../notes/1035_two_double_logarithms_in_the_single_blue_condition.md) 再用平面分组与实际原边端点表去掉逐层的短段三次项。现在仅需
$$
                   \mathbb E\sum_b L(w_b)J(w_b)^2=O(N).
$$
这里每次原蓝接触单独计入，$w_b$ 同时计直接与横侧。一般输入上的该项仍未界定。

### 三维的另一种构造完全去掉了辅助横墙

[1044](../../notes/1044_sublinear_moments_of_the_upstream_sizes_in_a_random_stopping_forest.md)、[1045](../../notes/1045_candidate_lists_with_separate_arrivals_and_firing_times.md)、[1046](../../notes/1046_a_fresh_column_test_with_rim_stops.md)、[1047](../../notes/1047_a_monotone_firing_rule_using_only_original_edge_planes.md)、[1048](../../notes/1048_fractional_exponential_tails_at_adaptive_extension_junctions.md)、[1049](../../notes/1049_simultaneous_edge_only_shots_after_all_real_firings.md)、[1050](../../notes/1050_monotone_selection_of_real_gap_pieces_with_linear_projected_size.md) 把到场与出发分开，最终允许末批标记相互横穿。原始墙只在某条输入原边的竖平面上。[1051](../../notes/1051_reserve_sampling_on_both_sheets_of_an_adaptive_junction.md)、[1052](../../notes/1052_every_whole_vertical_facet_has_a_priced_end_hull_without_parallel_walls.md)、[1053](../../notes/1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md)、[1054](../../notes/1054_four_plane_tests_price_any_choice_of_corners_in_a_raw_cell.md) 估计两面接头和整面弦，再固定最后一批原始墙，从中抽取真面。在一只初始原始格内，每个后加标签只要四个二值读数。[1055](../../notes/1055_all_large_raw_cells_leave_only_strips_on_input_walls.md)、[1056](../../notes/1056_charging_the_compressed_bands_by_their_two_outer_sides.md)、[1057](../../notes/1057_synchronizing_the_original_sides_by_spatial_marks.md)、[1058](../../notes/1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md)、[1059](../../notes/1059_zero_detour_for_every_surviving_red_contact.md) 分别处理任意边数的非条格和跨过许多内墙的带格，得到以下进展。

* 所有中间体的切割数和极大行、长列、单格列的闭图冲突指数矩之和，期望均为 $O(N)$。
* 每条成对红小边的两个换面点都有通往实际原边的零绕行路径。删至真间隔路径图的截断代价适用于全部红接触。

[1060](../../notes/1060_one_bank_pays_the_four_point_core_at_every_recovered_mark.md)、[1061](../../notes/1061_arbitrary_pairs_of_marked_fibres_and_the_projection_of_entering_rims.md)、[1062](../../notes/1062_a_bounded_degree_red_mesh_on_the_whole_original_atlas.md)、[1063](../../notes/1063_one_sided_prices_synchronize_all_lateral_chords_of_the_long_columns.md)、[1064](../../notes/1064_a_continuous_floor_with_local_exponential_prices_and_no_marked_rims.md) 给出逐端点的凸包价格和连续下层。切开各长列的蓝端后，下层减去任意仿射函数都没有内部严格极大点。[1065](../../notes/1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md)、[1066](../../notes/1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md)、[1067](../../notes/1067_three_intervals_survive_and_a_moving_side_never_crosses_an_old_seam.md)、[1068](../../notes/1068_any_subset_of_the_incoming_switches_can_be_opened_and_filled.md) 由同一张墙上的底弦读出固定名单，只保留紧邻真高度的对岸关系。完整长列在删纯标记后可恢复成至多五列的并。

[1069](../../notes/1069_pair_scans_from_any_nonband_end_and_the_source_end_of_a_band.md)、[1070](../../notes/1070_band_rim_pair_scans_use_a_single_chain_of_zero_sides.md) 分开处理能从本岸起步的实交与带格另一岸的入边。[1071](../../notes/1071_one_interior_crease_tests_both_unknown_blue_ends.md)、[1072](../../notes/1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md)、[1073](../../notes/1073_pricing_whole_batches_by_expected_registration_counts.md) 即使两道蓝端都未知，仍可从一条内部真折线分别检查两侧的原边名单。整批根的入边价由每个撤除分界按自己的宽度付一次。因此只需整批切割一次，逐档估计实际登记数。

[1074](../../notes/1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md) 将该界用于所有三维输入。真正缺少的是在一般稀疏输入上消去剩余的对数，或另找不经逐档求和的分割。以上推导只更新研究材料。

**真实停止与重复片段。** [1075](../../notes/1075_sampling_the_unmarked_pairs_without_moving_any_wall.md)、[1076](../../notes/1076_localizing_long_rows_before_cutting_the_passive_traces.md)、[1077](../../notes/1077_a_power_tail_for_true_stops_of_actual_through_pairs.md) 用独立观察和被动截痕切开前的四边形证明，实际交段从第三张真面读回的长记录有幂次尾界。原端和真面停止的期望费用合计 $O(N)$。这里 $N=r^2+mp^3$。[1078](../../notes/1078_the_exact_width_law_for_released_dividers_and_the_registration_cost.md)、[1079](../../notes/1079_many_long_contacts_on_the_same_two_active_quadrilaterals.md) 算出独立次序下撤线宽度 $k$ 的期望次数恰为 $2/k$，并把高费用限制到同一对活跃四边形上反复出现的长接触。[1080](../../notes/1080_long_actual_traces_on_a_long_row_are_ordered_across_the_whole_row.md)、[1081](../../notes/1081_common_ordered_lists_across_many_fragments_of_a_true_crease.md) 还给出真实长截线的例外权界和跨片段的有序名单。

**可以直接切完的体积。** [1082](../../notes/1082_one_sparse_set_of_cells_tests_all_complete_rectangles_at_once.md)、[1083](../../notes/1083_a_hit_fills_the_entire_plane_section_of_a_clean_layer.md) 用一次标记同时检查任意完整矩形。没有标记时，遇到工作层的观察三角片给出完整平面截面。[1084](../../notes/1084_averaging_the_rim_cost_over_every_internal_wall_of_a_wide_rectangle.md)、[1085](../../notes/1085_pricing_each_unselected_ordinary_switch_in_its_own_raw_side.md)、[1086](../../notes/1086_cutting_arbitrary_disjoint_wide_roof_layers_at_the_target_cost.md) 对任意事后选取、小格不重叠且至少 $W$ 列的完整矩形，把真上界到各自四角图的体积切完，合计期望
$$
             O\left(N+r^2 A\frac{(1+\log W)^2}{W}\right),
             \qquad A=1+\alpha(\lceil r\rceil+2).
$$
[1087](../../notes/1087_a_bernoulli_first_state_costs_only_the_sampling_rate_times_the_crossings.md) 按 $1/A$ 的概率独立保留红接触，直接做到该时刻的四角图，总期望 $O(N)$。下一步要从这份状态降到每根原列的下图。沿原有插入次序逐道处理剩余的蓝接触两端仍可能付出 $\log A$。这一阶段尚未改善 1074 的全局上界。

**宽上层的改进。** [1103](../../notes/1103_discarding_input_vertices_in_disjoint_pieces_of_a_true_roof.md)、[1104](../../notes/1104_all_vertical_sides_have_constant_trace_dimension_even_across_unboundedly_many_folds.md)、[1105](../../notes/1105_a_single_physical_roof_hit_pays_all_complete_rectangles_containing_it.md)、[1106](../../notes/1106_an_unscaled_exponential_rim_budget_for_arbitrarily_disjoint_complete_layers.md)、[1107](../../notes/1107_all_actual_face_crossings_on_a_rim_gap_survive_adaptive_restriction.md) 对实际顶点、竖侧和上沿分别估计，在互不重叠的完整层上得到原边量的同时指数矩。[1108](../../notes/1108_ordinary_end_prices_anchored_at_physical_exits_of_an_unsampled_edge.md)、[1109](../../notes/1109_selecting_whole_rows_at_actual_exits_and_controlling_the_inner_graph.md)、[1110](../../notes/1110_a_linear_arrangement_price_for_any_disjoint_complete_roof_layers.md)、[1111](../../notes/1111_wide_disjoint_layers_at_the_exact_reciprocal_width_rate.md)、[1112](../../notes/1112_exact_exit_and_split_checks_on_oblique_roofs.md) 只在出口累计足额时选行，以凹的四角拼接图限制同一实际交段的重复。在任取开部不交、高度至少二且宽度至少 $W$ 的这批层上，切割总价由 $O(N+r^2 A(1+\log W)^2/W)$ 降至 $O(N+r^2 A/W)$。$W=A$ 已足以支付一批宽层。它未支付下图之间的过渡或所有窄层，1154 绕开了这个条件。

**整轮过渡的原边项与尚未估出的实际交对。** [1113](../../notes/1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md)、[1114](../../notes/1114_a_summable_rim_moment_over_every_width_of_the_entire_insertion_sweep.md)、[1115](../../notes/1115_the_total_leaf_price_at_the_actual_width_and_maximal_extension_of_a_batch.md) 对穿过给定单位与恰好用给定外侧区分计数，控制红拆的两个孩子和整批蓝并在所有宽度上的入边矩。[1116](../../notes/1116_two_independent_partitions_of_the_same_roof_and_their_cheaper_common_part.md)、[1117](../../notes/1117_exit_selection_at_a_shrinking_threshold_in_every_blue_batch.md)、[1118](../../notes/1118_a_parent_partition_with_no_logarithm_in_the_rim_terms.md) 将第一次分段的图与按实际出口选行的图逐点取低，得到整轮求和不带对数的原边项。[1119](../../notes/1119_charging_an_actual_pair_endpoint_even_inside_overlapping_ancestral_caps.md)、[1120](../../notes/1120_a_reduction_to_repeated_red_exits_of_pairs_with_many_observers.md)、[1121](../../notes/1121_stopping_the_priority_sweep_at_an_arbitrary_rate_bounds_both_ends.md)、[1122](../../notes/1122_local_refinement_at_a_finer_quota_charges_the_inverse_ackermann_factor_only_on_rims.md)、[1123](../../notes/1123_a_two_quota_bound_with_only_the_high_multiplicity_red_pair_term_at_the_old_scale.md)、[1124](../../notes/1124_exact_checks_of_two_crossed_partitions_and_priority_stopping.md) 将同一对三角形的实际交段按原端、真上沿、红侧退出分开。在三维稀疏区间 $mp^3\le r^2$，置 $L(r)=1+\log(2+A(r))$，$u=r/L(r)$，对充分大的 $r$ 得 $O(r^2[L(L(r))^2+\mathcal E_\nu(u)/u^2])$。余项只计在大批观察位置上反复使用的实际交对。尚无使此式改进一般上界的余项估计，且第一项仍有损失。

**三维剩余交对的两条有序路径。** [1125](../../notes/1125_a_linear_sum_of_squares_for_pairs_below_any_spliced_roof.md)、[1126](../../notes/1126_the_actual_exterior_prices_of_all_internal_blue_lines_over_every_insertion.md)、[1127](../../notes/1127_a_bounded_height_window_for_every_unpaid_actual_pair_in_the_sweep.md) 先把任意分段上沿以下的交对按两侧的梯形计费，随机选切口，将剩余相交限制在短窗口。[1128](../../notes/1128_localizing_every_short_walk_on_observed_slice_segments_by_independent_initial_colours.md)、[1129](../../notes/1129_convex_shortcuts_make_the_walk_bound_exponential_in_the_number_of_links.md)、[1130](../../notes/1130_both_observed_input_faces_reach_the_real_roof_in_the_same_active_leaf.md)、[1131](../../notes/1131_the_observed_paths_to_the_roof_have_disjoint_links_on_each_nonreal_triangle.md)、[1132](../../notes/1132_the_number_of_complete_paths_on_one_carrier_grows_linearly_with_the_length_cap.md)、[1133](../../notes/1133_localization_at_a_depth_chosen_by_the_observed_path_length_without_a_global_cutoff.md)、[1134](../../notes/1134_removing_passive_traces_from_the_ordered_quadrilaterals_at_the_cost_of_actual_triples.md) 在观察样本内把两张输入片通向真实上沿的路径放进同一叶室。按路径实际长度选深度，依次穿过的四边形组只需线性次合并，剔除被动片另收真实三重交点。[1135](../../notes/1135_reducing_red_exits_to_many_repetitions_of_the_same_two_ordered_observed_paths.md)、[1136](../../notes/1136_the_two_quota_estimate_with_empty_ordered_strips_on_both_actual_faces.md)、[1137](../../notes/1137_rational_side_crossings_and_exact_checks_of_walks_and_ordered_words.md) 在双配额估计中扣除已付的项后，每个留下的出口都有大量沿同一条交线、两翼完整次序相同的见证，相邻对应连线之间没有其他观察片穿过载片内部。这条路线还缺重复出口的总计数。1154 不使用这个条件。

**三维重新分格。** [1138](../../notes/1138_descending_vertically_to_either_of_two_nonreal_rays_before_reversing_to_an_exit.md)、[1139](../../notes/1139_a_closed_empty_polygon_at_a_red_exit_with_every_boundary_point_in_one_leaf.md)、[1140](../../notes/1140_counting_complete_polygon_cycles_by_extreme_points_of_the_ordered_transition_lists.md)、[1141](../../notes/1141_the_convex_hull_of_two_ordered_sections_and_the_laminarity_of_consecutive_prisms.md) 用竖直逆查使一整圈截面都在同一叶室，按有序转移表的端点计循环种类，相邻截面的凸包开部相交时必有严格包含。[1142](../../notes/1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md)、[1143](../../notes/1143_a_zone_estimate_for_actual_pairs_across_the_unmerged_part_of_a_facet.md)、[1144](../../notes/1144_pruning_the_merger_forest_by_rim_mass_and_counting_line_visits_to_all_components.md)、[1145](../../notes/1145_closed_contacts_delta_and_second_perturbation_relative_to_a_fixed_polyhedral_partition.md) 把凸拼接直接用于所有人工分面。两岸各自检查触边条件即可，补抽后按实际原边量断开合并森林。[1146](../../notes/1146_refining_low_rim_mass_polyhedral_partitions_without_paying_all_parent_pair_visits.md)、[1147](../../notes/1147_all_fixed_moments_of_small_balanced_sweep_cells_and_their_early_rim_mass.md)、[1148](../../notes/1148_a_smaller_unconditional_three_dimensional_cutting_bound_by_resampling_and_regrouping.md)、[1149](../../notes/1149_rational_audit_of_two_frames_forced_sample_vertices_and_the_pruning_charges.md) 先用平分树给出原格的固定阶矩，再把早期扫过的部分按统一补抽样本合并并切到精配额。由此改进一般上界，无须证明旧格上的重复交对很少。剩余增长来自较晚时段的粗格总数和外部粗格的进一步切割。

**三维全部配额的证明。** [1150](../../notes/1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md)、[1151](../../notes/1151_regrouping_any_coarse_tetrahedra_with_a_uniform_bound_on_the_size_of_each_component.md) 给出低度独立集删角填充与任意粗划分上的有界合并。[1152](../../notes/1152_refining_the_merged_cells_with_a_separate_bound_for_physical_edge_visits.md)、[1153](../../notes/1153_a_contracting_two_cost_recurrence_for_three_dimensional_simplex_cuttings.md)、[1154](../../notes/1154_the_handbook_cutting_bound_for_triangles_in_three_dimensions.md) 将四面体数 $F$ 与实际原边的加权到访数 $X$ 分开估计。用足够大的固定倍率 $s$，再选固定权重 $\lambda$，新划分的 $F+\lambda X$ 至多为旧量的 $s^2/2$ 倍加 $O(r^2+m(r/n)^3)$。小概率时归纳，大概率时每格切开常数张支撑面。

**四维全部配额的证明。** [1155](../../notes/1155_one_rim_and_several_supports_in_arbitrary_dimension.md)、[1156](../../notes/1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md)、[1157](../../notes/1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md) 把第一轮合并和第二轮局部补抽推广到固定维数。[1158](../../notes/1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md)、[1159](../../notes/1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md) 表明，截面一旦碰到新支撑，可以改按更高编号的截面计价。[1160](../../notes/1160_simultaneous_cap_changes_on_two_three_dimensional_faces_in_four_space.md)、[1161](../../notes/1161_inside_and_outside_hierarchies_for_the_join_of_two_three_dimensional_bodies.md)、[1162](../../notes/1162_a_polynomial_partition_for_all_chords_between_designated_facets_in_dimension_four.md) 先给出覆盖，再由三维凸体的内外分层得到开部不交的划分，控制指定旧面之间的弦。[1163](../../notes/1163_counting_early_cut_edges_in_three_dimensions_gives_a_power_saving_for_plane_stabbing_in_four.md)、[1164](../../notes/1164_pay_extra_filling_cost_only_for_large_cells_whose_vertices_all_lie_on_old_facets.md)、[1165](../../notes/1165_the_handbook_cutting_bound_for_tetrahedra_in_four_dimensions.md) 在三维删角的早期按被切棱数计价，对四维平面得到严格次二次穿越数。大室若没有完全由新支撑产生的顶点，全部顶点都在旧面上，可用旧面内的平方和承担额外划分费用。

**固定维数的直线界和高维截面。** [1166](../../notes/1166_routing_a_convex_hull_query_through_two_separator_sections.md)、[1167](../../notes/1167_a_single_order_of_removing_inequalities_changes_every_line_interval_only_logarithmically_often.md)、[1168](../../notes/1168_polynomial_size_simplicial_partitions_with_arbitrarily_small_power_line_stabbing_in_every_fixed_dimension.md)、[1169](../../notes/1169_remembering_ancestor_sections_gives_polylogarithmic_line_stabbing_in_every_fixed_dimension.md) 证明允许引入新顶点、不要求共形、允许多项式规模时，任意凸多胞体的内外可以同时划分，每条直线只穿过多对数只开单形。[1170](../../notes/1170_sampling_both_vertices_and_supports_limits_the_cost_of_each_clipped_simplex.md) 同时抽顶点和支撑，把简单多胞体的总数限制到 $O(v^{1+\eta})$ 时，按顶点数仍有严格次线性的直线界。[1171](../../notes/1171_interpolation_of_parallel_sections_counts_only_the_original_vertices_on_each_test_flat.md)、[1172](../../notes/1172_only_edges_incident_to_interior_vertices_are_needed_for_the_gain_between_parallel_sections.md) 证明平行截面插值时，每层所访问的增量数不超过被测截面的原顶点数，只需保留邻接开带内顶点的棱。[1173](../../notes/1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md) 用旧面上的复杂度平方和，将大室的规模条件放宽到 $O((2+g)^A v^{2-\tau})$，并覆盖 $v\le s^{1+\kappa}$ 的局部情形。更大室的多种穿越数与总数仍需同时控制。

**五维中按支撑方向分组。** [1174](../../notes/1174_one_sided_certification_and_erasure_of_artificial_facets_in_an_exact_partition.md) 给出精确凸分割的单侧删面条件。[1175](../../notes/1175_overlay_size_from_line_stabbing_by_paying_for_one_face_per_two_dimensions.md)、[1176](../../notes/1176_explicit_costs_for_three_dimensional_shores_and_interpolated_four_dimensional_slabs.md)、[1177](../../notes/1177_product_examples_for_the_overlay_bound_and_an_internal_plane_with_many_open_visits.md) 估计多份低直线穿越划分的共同细分，给出四维平行截面的具体费用与积例。[1178](../../notes/1178_covering_codimension_two_faces_turns_a_line_bound_into_simultaneous_section_bounds.md)、[1179](../../notes/1179_a_dimension_only_tuple_bound_for_arbitrary_collections_with_low_line_stabbing.md) 分别用余维二覆盖和开体共点元组控制截面，与组数无关的交块数上界为 $O_d(N^{\lfloor d/2\rfloor} L^{\lceil d/2\rceil})$，其中单体复杂度固定，$N$ 是各组的单体总数，$L$ 是直线进入各组开体的总数上限。[1180](../../notes/1180_filling_by_pulling_back_three_dimensional_partitions_in_several_normal_spaces.md)、[1181](../../notes/1181_translations_preserve_the_normal_spaces_through_sampling_and_the_change_of_test_input.md)、[1182](../../notes/1182_the_sharp_cutting_bound_for_five_dimensional_inputs_with_grouped_support_normals.md) 令每组法向量张成至多三维的空间，只用平移换测试输入。在五维，任意固定多组下得到 $O_{T_0}(r^4+m(r/n)^5)$。在更高维，若所有组的总秩至多五或只有两组，同样有手册所问的界。这里的分组证明保留作高维特例。

**五维的一般输入。** [1183](../../notes/1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md)、[1184](../../notes/1184_peeling_an_inner_polytope_with_one_order_for_total_size_and_every_line.md) 只用两张紧面为五维顶点计费。用同一放松次序同时控制全部新块的顶点总数和每条直线遇到的块数。[1185](../../notes/1185_shrinking_the_vertex_count_to_the_next_lower_power_of_the_facet_count.md)、[1186](../../notes/1186_a_near_linear_size_filling_with_sublinear_line_cost_in_the_number_of_facets_in_dimension_five.md) 将顶点数递归降到 $H^{1+\sigma}$，在近线性的总规模下得到按面数严格次线性的直线开穿越数。[1187](../../notes/1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md)、[1188](../../notes/1188_pointwise_expected_section_visits_suffice_in_the_weighted_cutting_induction.md)、[1189](../../notes/1189_the_handbook_cutting_bound_for_four_simplices_in_five_dimensions.md) 把二维截面的任意权重放到原顶点上抽样，由有限极小极大取得逐平面期望。固定下一份测试输入后选一份确定结果，得到全部方向、所有 $1\le r\le n$ 的五维切割界。六维中直接套用上述递归只降到 $H^{2+\sigma}$，还不足够。

**六维及以上的局部范围。** [1190](../../notes/1190_retaining_only_one_positive_cut_per_ancestor_in_the_model_polytope.md)、[1191](../../notes/1191_a_dimension_dependent_tradeoff_for_simultaneous_expected_flat_visits_and_size.md) 在每层递归中先保留一道正侧约束，到终端才裁回实际块，得到规模、最坏直线与逐截面期望的同时界。[1192](../../notes/1192_the_power_range_in_which_all_local_tests_work_simultaneously_in_every_dimension.md)、[1193](../../notes/1193_bounding_the_residual_by_the_count_of_faces_of_codimension_one_below_half.md) 对六维和七维的简单室，只要顶点数不超过 $s^{3/2-\epsilon}$，或相邻面无序对数不超过 $s^{9/7-\epsilon}$，这三项都符合要求，$s$ 为单轮放大倍数。[1194](../../notes/1194_weighted_hits_by_polytopes_with_few_generators_in_an_arbitrary_five_dimensional_section.md)、[1195](../../notes/1195_the_cutting_bound_in_every_dimension_for_supports_of_combined_normal_rank_at_most_five.md) 给出五维的少点凸包测试和任意维中法向量总秩至多五的推论。[1196](../../notes/1196_the_core_facet_exponent_and_the_threshold_needed_for_flat_costs.md)、[1197](../../notes/1197_simple_polytopes_for_which_every_shallow_core_needs_the_full_facet_exponent.md) 证明单个内接多胞体的面数在一般情形可被迫达到完整指数，限制了直接减少分支的办法。这里考察的是能否在同一步控制这三项。

**延后切分时的两种计数。** [1198](../../notes/1198_a_deletion_inequality_for_the_second_moment_of_window_cell_complexity.md)、[1199](../../notes/1199_moving_two_vertices_of_one_trace_cell_back_one_round_at_equal_sampling_rates.md)、[1200](../../notes/1200_the_second_moment_of_local_arrangements_after_successive_random_samples_in_any_trace_dimension.md) 对固定轮数的局部插入，在每个固定的横截 $D$ 维平面上证明截格顶点平方和的期望为 $O(R^D\log^{\lfloor D/2\rfloor}(2R))$，其中根窗面数固定，$R$ 为一加末轮的期望样本数。[1201](../../notes/1201_testing_real_simplex_traces_without_a_quota_on_an_entire_intermediate_polytope.md)、[1202](../../notes/1202_a_local_first_moment_with_the_actual_line_count_and_the_rim_count_separated.md) 同时控制最终单形的真实配额和全部虚顶点的费用。[1203](../../notes/1203_using_only_local_active_labels_and_paying_quadratically_for_new_flags_at_merged_seams.md)、[1204](../../notes/1204_two_second_moments_for_interior_and_window_vertices_and_the_cost_of_very_large_cells.md) 截面名单可只保留实际进入当前单形的标号。合并造成的遗漏按两张不同的真实边界面支付。[1205](../../notes/1205_only_the_line_column_can_still_amplify_an_unpaid_proper_flag.md)、[1206](../../notes/1206_a_refined_tail_when_a_large_chamber_has_many_window_vertices_or_few_available_rims.md) 给出逐项的放大系数。在这一方案中，很大室的数量已可控制，直线列转入低编号截面时的放大与大室转回直线列的费用尚未同时吸收。

## 复算

在本目录中用 Python 3.10 或更高版本执行，保留断言。程序只读本地数据或自行生成小实例，无需运行附件中附带的程序。表中每一行可以单独运行，命令示例为 `python -X utf8 -B verify.py`。 一次运行全部核验可用 `python -X utf8 -B replay.py`，见[本地记录](全量复算.txt)。

| 脚本 | 检查内容 |
|---|---|
| [verify.py](verify.py) | Q4477–4480 的整数表和取整，Q898O 的有理虚交点、非退化和双链。见[复算记录](复算记录.txt) |
| [section_gluing.py](section_gluing.py) | 四边形条件、侧面入射和交点分类，含两张截面独立延长时的不相容例子 |
| [facet_states.py](facet_states.py) | 三态局部价格、远端访客传递、非简单顶点和重合标签的局部旗数 |
| [section_defects.py](section_defects.py) | 二至四维的角失配、标记穿过截面及截面相合而原面不同的例子 |
| [facet_merge.py](facet_merge.py) | 独立枚举抽样与逐次插入两种算法核对合并差价，含合并会变贵的情形 |
| [multiscale.py](multiscale.py) · [variable_width.py](variable_width.py) · [prefix_span.py](prefix_span.py) | 两种读码，位移并集，时刻分离，变宽及共同删重 |
| [anchored_growth.py](anchored_growth.py) | 固定步数递推、单锚与分批读取、逐行分式变换、弓高面积、伴随矩阵的零根 |
| [light_child.py](light_child.py) | 嵌套二进网格、按组取轻子、不同秩的共同距离、两次关联界的指数 |
| [joint_recovery.py](joint_recovery.py) | 逐层删除、抽两个不同来源的端点、整数直线表上的递归求交、条件抽样分布及指数余量 |
| [projective_basis.py](projective_basis.py) | 不平衡点线数下的指数、射影标架、首次生成的关联和消元前后的有理方阵秩 |
| [flag_limits.py](flag_limits.py) | 抛物缩放、三阶差分、四边形的有理秩与轮换取样的条件概率上界 |
| [projection_entropy.py](projection_entropy.py) | 三投影熵缺额、四层条件读数、不同方向数下的共线微分核和只固定四点时的方基 |
| [section_flags.py](section_flags.py) | 用整数齐次坐标计算切面旗数，含经过旧顶点的切割 |
| [roof_routes.py](roof_routes.py) · [reflection.py](reflection.py) | 弦传递、记录最低点和换端 |
| [red_priorities.py](red_priorities.py) | 次序概率、父分界、续并子树和名单重数 |
| [gap_decode.py](gap_decode.py) · [through_segments.py](through_segments.py) | 有理交点读回、斜四角上的交段、连续换端、横切带和次序概率 |
| [synchronized_roofs.py](synchronized_roofs.py) | 同步边界、平衡三角剖分、异号次数与两端插值 |
| [moving_prisms.py](moving_prisms.py) | 分离开冲突与闭接触，穷举各有效样本、固定角集合、极点保留及两阶段抽薄 |
| [facet_prices.py](facet_prices.py) | 四面体内重心与边界分解，含竖直面、固定上盖、变高角对及等号例外 |
| [prediction_prices.py](prediction_prices.py) | 端点预算、非均匀容量匹配、留出一位和多数表的精确比较 |
| [routed_edges.py](routed_edges.py) | 三角形横穿、树边漏检、边界及两种填充的奇偶校验 |
| [sphere_seed.py](sphere_seed.py) | 五元球面构造的 70 个四次系数、指定导数逆、五个归一化方程、末向量独立性和第 1007 篇的暴露恒等式 |
| [trace_prices.py](trace_prices.py) | 短闭步的二层图检验、不等概率独立限制下的差分矩和秩矩、大小两表的条件律 |
| [patch_marks.py](patch_marks.py) | 三角形开交的连通性、经中间网的名单传递、嵌套标记和独立删星的矩 |
| [terminal_prices.py](terminal_prices.py) | 严格墙截段、浅层词序、事后选宽、原边截层和真面终点含删去单格时的宽度指派 |
| [adaptive_packages.py](adaptive_packages.py) | 圆周分组、不等概率双样本和事后选空多边形的逐样本最大值 |
| [prefix_records.py](prefix_records.py) | 翻位算子、反向输出删边、前缀重编码、分层递推与带符号数字的位置分离 |
| [original_walls.py](original_walls.py) | 截停、重复标签的删尾、首次失败、四个读数、特殊片和四角上壳、三种抽薄 |
| [whole_batches.py](whole_batches.py) | 四角符号、接缝、两头都未知的闭层原边事件、补回试验与整批登记宽度的次序尾 |
| [active_ribbons.py](active_ribbons.py) | 独立观察、非平行岸的行端覆盖、区间合并、409,114 个插入排列及真面读段重数 |
| [wide_layers.py](wide_layers.py) | 折面有理截面、单双弦分类、交对的贯穿判据及随机起步的宽度分布 |
| [common_partitions.py](common_partitions.py) | 有放回抽样的前缀质量、开格访问费、双向角窗包含、同条失配和二次幂截线 |
| [trajectory_windows.py](trajectory_windows.py) | 伸长网格上的真实凸包、公共角序、双侧分位和同一中段凭据的复用 |
| [distance_bins.py](distance_bins.py) | 二进质量比、随机平移的边界层、分离格、剪切竖段和多路后缀 |
| [endpoint_tags.py](endpoint_tags.py) | 陡弧及平弧的两侧角窗、断点与开区间的共用门槛、按粗带边界分段 |
| [resampled_facets.py](resampled_facets.py) | 两份外框的触边条件、强制入样、断树权重及每层端点计数 |
| [weighted_cutting.py](weighted_cutting.py) | 三维删角中的邻接与体积、直线穿过的开段、双量收缩中扰动与常数的顺序 |
| [four_dimensional_cutting.py](four_dimensional_cutting.py) | 共同邻点、平面截棱、极体外扩、四维两岸凸包的逐点与整线判别、三项加权收缩 |
| [parallel_sections.py](parallel_sections.py) | 祖先分界的透视参数区间、三至八维截面删棱前后的支撑值、三维差集的有理点复算 |
| [grouped_normals.py](grouped_normals.py) | 整面与对侧子面的顶点收费、三至七维投影交块的严格见证、直线区间两种计数及平移后相交的秩 |
| [inner_peeling.py](inner_peeling.py) | 四至七维有理裁剪、变化前后的顶点恒等式、全部放松次序、直线区间及五维平面权重 |
| [positive_models.py](positive_models.py) | 正侧裁剪与真实归属、六七维的幂次、矩曲线局部簇的精确交点 |
| [local_moments.py](local_moments.py) | 二至六维有理排列的面偶重复、导数恒等式、局部启用后两套紧墙同时提前及漏记的两个边界面 |
| [two_scale_clock.py](two_scale_clock.py) | 低位压缩、上下双码拼接、末层重叠、真平移与三次范数的整数核对 |
| [single_deletion.py](single_deletion.py) | 最后差异层碰撞、整条记录同时删除、负位借位、两端跨度和奇进制顶位译码 |
| [alternating_cuttings.py](alternating_cuttings.py) | 标记面偶、微分式、分窗补抽与整格重组、两种细分的矩阵乘积 |
| [free_digits.py](free_digits.py) | 逐线选出的最早自由位、提升直线的完整点迹、尾数隔离、窗口、二次法向和整数递推 |
| [strip_paths.py](strip_paths.py) | 侧面梯形、凸室内最少转折数、重复跳过的次数及两翼的完整路径合并 |

[清单](manifest.tsv)同时记录文件和来源压缩包的 SHA-256。只收录这里直接使用的十份材料，重复文件只留一份。逐项适用范围、未复核前提和最新补件间的差别见[独立审查](audit.md)。
