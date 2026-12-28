# 弱网的深度判据与改进界

[全部专题](../research_sources.md) · [笔记导读](../README.md) · [现行断言](../../docs/results.md) · [第 2 问的现状与证明](../../docs/handbook/problem-2.md)

第 2 问近期的平面上下界、半平面深度、首次弯曲与形式级数。

[逼近临界指数的必要条件与平面上界](#part-1) · [多组方向、射影整数像与位置表](#part-2) · [条件熵、前缀分解与下界](#part-3) · [深度装填、凹链与同点展开](#part-4) · [条件读数、实际弓高和复画法](#part-5)

<a id="part-1"></a>

## 逼近临界指数的必要条件与平面上界

| 方向 | 查什么 | 笔记编号 |
|---|---|---|
| 局部三角形网与近点对 | 共享抽样，最近支配标记，两轮聚类后才对近点对计数 | [1675](../1675_local_triangle_nets_and_nearest_dominated_sites.md)、[1676](../1676_cleaning_an_incidence_table_with_unrestricted_point_pair_multiplicity.md) |
| 平面凸集弱网的负对数幂 | 保住早段的相对密度，在预选坐标图中取得 $O(R^{3/2}/(\log(2R))^\delta)$，$\delta>0$ | [1677](../1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md)、[1678](../1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md) |
| 有限表的射影运动 | 先投影再取极限，三次收缩给正则子系统，平面弱网对数指数可取 $-2^{-319}$ | [1679](../1679_a_weighted_core_and_a_numerical_cubic_test_for_projective_motions.md)、[1680](../1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md)、[1681](../1681_an_explicit_negative_logarithmic_exponent_for_planar_weak_nets.md) |
| 四列平移与平面下界 | 双输出分解的充要判据与半整数对称证书，将二重对数损失指数降到 $1.9672328776$ | [1682](../1682_a_factorization_test_for_the_two_output_translation_exponent.md)、[1683](../1683_a_half_integer_center_for_the_planar_weak_net_lower_bound.md) |
| 手册第 2 问的平面上界 | 双球面混合三次矩与保留子图的均方运动估计，按底层实有规模计数，取对数节省指数 $10^{-11}$ | [1684](../1684_an_angular_test_and_a_weighted_square_mean_gap_for_projective_motions.md)、[1685](../1685_rescaling_the_final_block_and_a_larger_explicit_logarithmic_saving.md) |
| 手册第 2 问的平面上界 | 以平均度三次方控制种子成本，把整图微分拉回生成清单，上界改为平方根对数作分母并付二重对数幂 | [1686](../1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md)、[1687](../1687_anchoring_the_large_table_after_a_short_seed_construction.md)、[1688](../1688_a_reciprocal_square_root_logarithm_up_to_iterated_logs_for_planar_weak_nets.md) |
| 平面一般凸集弱网，显式的二重对数幂 | 无四圈图的指定叶计数，随较小体积加权的割边界，多尺度回收与横档人口合并，将二重对数指数降至 $5/2$ 并付三重对数六次方 | [1689](../1689_prescribed_leaves_in_binary_trees_without_four_cycles.md)、[1690](../1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md)、[1691](../1691_an_explicit_iterated_logarithm_in_planar_weak_nets.md) |
| 平面一般凸集弱网，平方根对数上界中的低阶因子 | 三步路和指定叶消去底层对数，跨层共付割边费用。按实际人口合并点和行，先在完整旗表上用秩块，使二重及三重对数各只付一次 | [1692](../1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md)、[1693](../1693_merging_points_and_rows_with_population_dependent_triangle_thresholds.md)、[1694](../1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md) |
| 平面一般凸集弱网，二重对数降到平方根 | 等度副本上同时配平两端，估计局部小奇异值个数。先选终端短方程，再用整表方程补满，以不同次数消元，将三重对数指数控制在 $3/2$ | [1695](../1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md)、[1696](../1696_selecting_short_equations_before_eliminating_the_remaining_seed_directions.md) |
| 平面弱网下界 | 同时抽取三列并匹配两个高度码。用 144 种拆法表示 20 个和，二重对数分母指数降为 $1.951577752$ | [1697](../1697_thinning_three_position_columns_while_matching_both_height_codes.md)、[1698](../1698_multiple_decompositions_of_one_sum_in_the_planar_weak_net_lower_bound.md) |
| 平面弱网下界 | 两列与平移共用一个线性映射，以舍入高斯律将二重对数分母指数降至 $1.9400752628$ | [1699](../1699_a_common_linear_map_for_two_original_columns_and_their_translates.md)、[1700](../1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md) |
| 平面弱网上界 | 不交稠密子图的编号传播与两类生成清单。在中间尺度固定射影标架，二重对数因子降为 $\exp(O(\sqrt{\log\log\log R}))$ | [1701](../1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md)、[1702](../1702_fast_partial_generation_or_a_smaller_dense_subgraph.md)、[1703](../1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md) |
| 平面弱网上界 | 按顺序取最小稠密子图，删去阻止编号传递的边。全图生成只用二重对数的平方轮，弱网上界只损失三重对数的固定次幂 | [1704](../1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md)、[1705](../1705_a_triple_logarithm_in_the_planar_weak_net_bound_at_the_square_root_scale.md) |
| 平面弱网上界 | 小集合稠密时提前停下，稀疏时控制首块的剩余方向。全局只需线性于密度倒数三次方的消元对数费用，去掉平方根对数旁的附加因子 | [1706](../1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md)、[1707](../1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md) |
| 平面弱网的早期关联图 | 最小稠密子图只移走已生成部分。两邻居全图生成同时达到立方分母的种子数和二重对数轮数，格点例说明两者量级均紧 | [1708](../1708_partial_activation_of_overlapping_minimum_subgraphs.md)、[1709](../1709_sharp_simultaneous_seed_and_round_bounds_for_two_sided_secant_graphs.md) |
| 射影整数表示的平面弱网 | 七对重抽和控制反向平移。横距比受控时，同一外弦让两次面积读数相互约束，维数幂从 2.5 降至 2.497 | [1710](../1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md)、[1711](../1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md) |
| 平面弱网的横距 | 用极端点对计数处理任意小于一次幂的粗窗口重数，把连续段对数高度差 $G$ 转成 $\exp(-G/m^{1-\gamma})$ 的横距 | [1712](../1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md)、[1713](../1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md) |
| 平面射影弱网的幂次节省 | 给横距和逐点高度重数选同一对数单位。去掉全局横距比条件，整数高度为多项式时维数门槛提高到 $R^{500/2497-\delta}$ | [1714](../1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md)、[1715](../1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md) |
| 反向平移及射影维数 | 交替抽取和反读后对五步增量求和，将维数幂降到 $416/167$，多项式高度的门槛为 $167/832$ | [1716](../1716_reversing_an_alternating_chain_of_sums_and_its_projective_weak_net_bound.md) |
| 平面近极值关联的坐标精度 | 四次交替和独立抽样给出射影小球质量的四次根对数衰减。保横轴顺序的仿射图上，同行横距和同束斜率差可同时取对数四次方位 | [1717](../1717_four_changes_of_side_and_a_fourth_root_bound_on_projective_ball_mass.md)、[1718](../1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md) |
| 平面有序表的跨段传递 | 直带人数压至 $m^{2+\epsilon}$，同一保序图上用对数四次方位的间距，同时分离早中两段的割线和近线性多档后段行列式 | [1719](../1719_strip_propagation_and_gap_transfer_to_all_other_concave_rows.md)、[1720](../1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md) |
| 平面弱网的非对称和差估计 | 固定交替链起点，在相邻两步使用同一条三元熵不等式，计入差的重数。射影整数像的维数幂降到 $72/29$，多项式高度的门槛提高到 $29/144$ | [1721](../1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md) |
| 射影整数像的有效分母组数 | 分别计关联，长行保有平方根数量的分母组，六步矩界把维数门槛提高到 61/301 | [1722](../1722_incidence_counts_within_denominator_groups_and_projective_integer_images.md) |
| 平面弱网与非对称和差估计 | 合并交替链末两步使五步误差系数降为 39。射影整数像在多项式高度下的维数门槛升至 $44/217$ | [1723](../1723_two_terminal_steps_of_the_alternating_chain_and_projective_weak_nets.md) |

<a id="part-2"></a>

## 多组方向、射影整数像与位置表

| 方向 | 查什么 | 笔记编号 |
|---|---|---|
| 平面弱网与射影非集中 | 对大质量球心所占比例作递推，只对同行及同线束的冲突抽样删边。球质量指数升至 $10/17$，两阶段分离的对数幂降至 $17/10$ | [1724](../1724_projective_ball_mass_by_a_quantile_recursion_and_local_incidence_conflicts.md) |
| 平面弱网与射影非集中 | 扇区质量界配合 Orponen–Shmerkin 的离散 Furstenberg 定理排除低维临界尺度。保留两段各 $m^{4-o(1)}$ 条旗，同行和同点间距均超过 $1/m$，幂次最优 | [1725](../1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md)、[1726](../1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md) |
| 平面弱网与全表近关联 | 加厚后控制两侧近点对，傅里叶估计给出全部近关联在 $m^{-2}\le t\le1$ 时共 $m^{6+o(1)}t$ 对。两段中所有点对和所有行对均可分开 $m^{-2}$ | [1727](../1727_sharp_close_pair_counts_from_thickening_the_prescribed_flags.md)、[1728](../1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md) |
| 平面弱网与分母组的空间集中 | 证明接近维数门槛时同组点必须集中，并将集中传回原概率。一个方向充分混合时维数指数为 $127/590$，平行四边形中充分混合时为 $83/373$ | [1729](../1729_localization_of_denominator_classes_in_ordered_incidence_tables.md)、[1730](../1730_spatial_mixing_of_projective_denominators_and_original_weak_nets.md) |
| 平面弱网与分母对数的加法结构 | 接近 $44/217$ 时差集指数至少 $15/11$，二阶能量指数至少 $29/11$。小差集和低能量分别允许 $4/19$、$9/44$，短和唯一时随项数趋近 $1/4$ | [1731](../1731_displacement_support_energy_and_distinct_shifts_in_alternating_chains.md)、[1732](../1732_additive_constraints_on_projective_denominators_near_the_dimension_threshold.md) |
| 平面弱网与射影整数像 | 反向两步链给出两行固定后的移位熵下界，两条相交窄带给出同一熵组合的上界。无混合或加法假设时维数门槛达到 $23/113$ | [1733](../1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md)、[1734](../1734_two_intersecting_strips_control_the_common_shift_entropy.md)、[1735](../1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md) |
| 平面弱网与四步位移 | 利用额外前置位置将四步位移的误差系数从 $14$ 降至 $13$，射影整数像的维数门槛提高到 $34/167$ | [1736](../1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md) |
| 平面弱网与面积档等差数列 | 在严格凹行上让两段内所有点对共用一个尺度，再用同差格心对的相交窄带控制重数。接近 $34/167$ 时每个选中起点都需要 $q^{48/17-o(1)}$ 个大公差数列，若至多 $q^{2+o(1)}$ 个则多项式高度的维数门槛达到 $1/4$ | [1737](../1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md)、[1738](../1738_collinear_pairs_and_arithmetic_progressions_in_weighted_area_bins.md) |
| 平面弱网与大整数系数 | 分别计算窗口内全部出现和跨界历史块，格宽缩至 $q^2/m$。在 $\log(32RqH)=q^{1/2+o(1)}$ 时维数指数从 $34/201$ 提高到 $2/11$ | [1739](../1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md) |
| 平面弱网下界的单和式判据 | 连续数字段预留进位后，同一方向各行可用同一组时刻。把记录秩写进斜率，第二个和式允许重复，熵判据中只需 $H(F)$ | [1740](../1740_prescribed_binary_times_by_reserving_digits_for_carries.md)、[1741](../1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md) |
| 平面弱网与四列平移 | 两个平方项均可移除独立的位置限制。四列的最优指数等价于一个整数集的四重交逐点最大值检验，另给出按两项熵差直接计费的公式 | [1742](../1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md)、[1743](../1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md) |
| 射影整数像的平面弱网 | 两条带的重合计数控制一次位移调整与原中心的互信息，五步估计将多项式高度下的维数指数提高到 $1594/7829$ | [1744](../1744_resampling_a_displacement_from_the_two_strip_count.md)、[1745](../1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md) |
| 平面弱网 | 时刻后段作差，行列式增加七步。同一位置集合上新旧平移数之比及总矩之比均无界，最优指数是否改变仍待检验 | [1746](../1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md)、[1747](../1747_an_unbounded_same_set_gain_for_the_two_parts_of_the_clock.md) |
| 平面弱网 | 对共享第二边缘的两种联合律，交替从两端延长位移链，允许任意首端的终止式。只调整一次抽取，合并两种几何误差，射影整数表示在多项式高度下的维数门槛提高到 $2473/12146$ | [1748](../1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md)、[1749](../1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md) |
| 平面弱网 | 两份平移分别加偏移，对两段时钟的 35 项只取 19 项，由 232 项非负熵量推出 $227/140$ 次矩界，距普通四列表的 $13/8$ 差 $1/280$。 | [1750](../1750_a_moment_bound_for_the_seven_step_table_using_two_offsets_of_the_translation.md) |
| 平面弱网 | 四列平移的 $13/8$ 次矩可计入每个主码的全部拆法，外幂 $11/24$ 最优。逐步已知一项且主码前缀能还原此前原列时，下限为 $51/28$，已知负号原列或移后项时为 $15/8$ | [1751](../1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md)、[1752](../1752_sequential_translation_tables_with_one_position_known_at_each_step.md) |
| 平面弱网 | 先过原配对再换端，用同一中心和距离档调整两次。射影整数像在多项式高度下的维数指数提高到 $2332/11453$ | [1753](../1753_a_displacement_inequality_for_four_couplings_and_two_center_adjustments.md)、[1754](../1754_a_dimension_exponent_of_2332_over_11453_for_projective_integer_images.md) |
| 平面弱网 | 把两列速度的乘积空间写进二次型。一次差分和两个外部单项式下，十九个读数足以且最少，同集总矩超过七步表任意倍 | [1755](../1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md)、[1756](../1756_nineteen_readings_and_a_separation_from_the_seven_step_clock.md) |
| 平面弱网 | 按插值生成大小重抽样，常数个起点即可推出每个不平衡早期块的代数三元组幂次节省，允许每行两个任意实参数与退化根 | [1757](../1757_size_biased_sampling_for_pair_interpolation_in_an_unbalanced_linear_hypergraph.md)、[1758](../1758_bounded_algebraic_compositions_with_singular_specializations.md)、[1759](../1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md) |
| 平面弱网 | 将近似关联代数模型的密度倒数成本降至三次方，同时保留短精度门槛，遗传七点条件下的关联数损失对数的三分之一次幂 | [1760](../1760_a_floor_in_the_local_matrix_weights_and_a_short_precision_bound.md)、[1761](../1761_a_short_initial_subsystem_at_the_optimal_activation_depth.md)、[1762](../1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md)、[1763](../1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md) |
| 平面弱网 | 混合对角线的仿射相交与两次平移，单变量乘积时钟统一满足 $7/5$ 次矩界，多变量仍有 $9/8$ | [1764](../1764_mixed_diagonals_and_a_universal_moment_for_polynomial_product_clocks.md) |
| 平面弱网 | 十九读数表及其十八、十四读数子表的加权熵不等式，矩指数 $89/56,30/19,88/57$ | [1765](../1765_a_symmetric_fourteen_reading_subtable_of_the_nineteen_reading_clock.md) |
| 平面弱网下界 | 全部非退化四维高斯律的最优参数、整数内积窄层与秩一冲突估计。让表随规模增长，分母为 $X^{\beta_G}\exp(O(\sqrt{\ln X}))$，其中 $X=\log_2\log_2R$，$\beta_G\approx1.94007526274943$ | [1766](../1766_the_optimal_gaussian_for_the_three_positive_columns.md)、[1767](../1767_integer_gram_shells_and_one_common_projection.md)、[1768](../1768_balancing_the_four_slots_in_groups_of_square_root_size.md)、[1769](../1769_a_planar_weak_net_lower_bound_at_the_gaussian_exponent.md) |

<a id="part-3"></a>

## 条件熵、前缀分解与下界

| 方向 | 查什么 | 笔记编号 |
|---|---|---|
| 平面弱网下界 | 四条窄条件、分层补齐、整数压缩和二进斜率标记将高斯临界幂后的额外损失降至三重对数九次方 | [1770](../1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md)、[1771](../1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md)、[1772](../1772_integer_compression_with_separate_scales_and_constant_total_overhead.md)、[1773](../1773_a_binary_slope_tag_with_at_most_two_records_per_adjusted_height.md)、[1774](../1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md)、[1775](../1775_a_ninth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md) |
| 平面弱网下界 | 逐线选自由位后追加带标记坐标，将进位合并到首层区间，三重对数损失降至五次方 | [1776](../1776_lifting_free_time_digits_with_extra_axes_that_allow_carries.md)、[1777](../1777_a_long_first_interval_for_all_tagged_carries.md)、[1778](../1778_a_fifth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md) |
| 平面弱网下界 | 轮换截断盒与三次增长根给出二元熵费用，三重对数幂次可取 4.65 | [1779](../1779_a_truncated_cube_for_one_rotating_positive_slot.md)、[1780](../1780_rotating_the_large_slot_at_the_root_of_a_cubic.md)、[1781](../1781_a_binary_entropy_cost_in_the_planar_weak_net_lower_bound.md) |
| 射影整数像 | 同格两个读数的联合估计、换末端配对并返回一次，维数门槛 $3242/15921$ | [1782](../1782_a_joint_entropy_bound_for_two_readings_in_one_cell.md)、[1783](../1783_a_second_terminal_coupling_and_a_return_along_the_displacement_path.md)、[1784](../1784_a_dimension_exponent_of_3242_over_15921_for_projective_integer_images.md) |
| 一般下界 | 内积窄层同时保留指定前缀，上三角投影按后缀秩处理冲突。轮换回归系数并固定两码进位，三重对数幂次降至 $3.88977284$ 以下。 | [1785](../1785_gram_shells_with_translations_supported_on_prescribed_prefixes.md)、[1786](../1786_upper_triangular_projections_for_all_prefixes_of_the_translation_table.md)、[1787](../1787_rotating_the_translation_law_at_a_growth_factor_of_57_over_25.md)、[1788](../1788_a_third_logarithm_exponent_below_four_in_the_planar_weak_net_lower_bound.md) |
| 平移表 | 六个交叉对控制全部拆法。只计这些交叉对和移后负号槽时，平移与拆法的可行幂次恰为 $\beta\le3/2,\ c\le2/3,\ \beta+3c\le3$。 | [1789](../1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md)、[1790](../1790_a_sharp_two_parameter_region_for_translations_with_six_cross_pair_bounds.md) |
| 一般下界 | 五项标记使用负号私有区间，逐坐标提高整数精度并单计小素数降秩。固定首层，三重对数指数 $3.8888768517$ 以下，不再有额外四重对数损失。 | [1791](../1791_five_monomials_from_a_private_interval_for_the_slope_tag.md)、[1792](../1792_gram_shells_with_a_fixed_first_cut_and_coordinate_dependent_integer_scales.md)、[1793](../1793_small_prime_rank_losses_in_triangular_projections_with_a_fixed_first_cut.md)、[1794](../1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md) |
| 下界 | 两个交叉对给出移后正号列固定时的临界权混合矩。三组联合读数的最小歧义系数为 $1/3$，差单射的二进表可使互信息趋零而歧义无界 | [1795](../1795_two_cross_pairs_and_the_missing_term_for_a_variable_translated_position.md)、[1796](../1796_the_exact_ambiguity_exponent_for_three_joint_projections.md) |
| 下界 | 三组差分向量的行列式损失控制各方向列权偏差。三正号列的高斯临界值在所有向量维数、任意相关块下保持不变，且给出全部取等协方差 | [1797](../1797_a_log_determinant_deficit_for_three_blocks_of_contrast_vectors.md)、[1798](../1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md) |
| 下界 | 三正号平移目标在任意向量维数的最优 Hermite 二阶常数 $r/c$，有界密度比邻域和可交换高斯观测下任意强度的非高斯最优性 | [1799](../1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md)、[1800](../1800_global_optimality_for_commuting_gaussian_observation_channels.md) |
| 下界 | 三正号列严格检验可化为固定核的四维标量高斯混合。任意交叠编号的熵率公式及中间协方差倍率 $1.46$ 内全部次模费用的高斯上界 | [1801](../1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md)、[1802](../1802_projection_entropies_for_random_arrays_with_overlapping_message_sets.md)、[1803](../1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md) |
| 下界 | 任意交叠高斯数组的中间增益只需一次主元比较。两个概率三角形的有理证书去掉标量及共同分块模型的中间协方差限制 | [1804](../1804_all_middle_terms_reduce_to_one_missing_set_and_one_sum_pivot.md)、[1805](../1805_two_probability_triangles_certify_the_scalar_pivot_bound.md)、[1806](../1806_no_covariance_restriction_for_scalar_gaussian_arrays_with_overlapping_messages.md) |
| 下界 | 在四列未知最优指数上把嵌套矩推至尺度等式。高斯临界值处两个权重唯一，四列能否越过该值等价于一个确定的五变量不等式，并有指数差的精确公式。 | [1807](../1807_full_scaling_for_nested_translation_moments_at_the_unknown_optimal_exponent.md)、[1808](../1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md) |
| 下界 | 在五变量固定检验中求出任意标量联合高斯的精确阈值 $1.96514165485732755198<\beta_{\rm full}<1.96514165485732755199$，严格高于 $\beta_G$。对称性从消元与几何平均推出 | [1809](../1809_a_geometric_mean_reduction_for_the_full_four_position_gaussian.md)、[1810](../1810_the_exact_threshold_for_the_five_variable_scalar_gaussian_test.md) |
| 下界 | 只在实际平方列上施加限制，三层轮换给出一般平面凸集和有限位整点下界的三重对数幂次 $\xi_3<3.8888650822$ | [1811](../1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md) |
| 标记费用 | 带权标签交叠计数与三槽条件熵分解。在固定读数及前缀节省条件下，即使允许跨层联合编码，每层二元熵费用仍达到最优 | [1812](../1812_a_weighted_intersection_count_for_dependent_translation_labels.md)、[1813](../1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) |
| 五变量高斯 | 只要求三个正号移后协方差相等。保留全部交叉项，借两次谱配对证明向量临界值及取等形式 | [1814](../1814_reducing_an_arbitrary_vector_gaussian_with_equal_shifted_covariances_to_scalars.md) |
| 五变量高斯 | 收缩负号精度抵消平均的损失，三个正号原位协方差相等时也保留标量阈值和取等分类 | [1815](../1815_shrinking_one_precision_preserves_the_threshold_with_equal_original_covariances.md) |

<a id="part-4"></a>

## 深度装填、凹链与同点展开

| 方向 | 查什么 | 笔记编号 |
|---|---|---|
| 平面弱网幂次判据 | 闭半平面深度的装填与刺点数只差门槛常数和对数因子。每个超线性幂次门槛等价于有同阶全平面深度上界的严格凹链表存在 | [1816](../1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md)、[1817](../1817_carrying_depth_through_ordered_row_sampling.md)、[1818](../1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) |
| 平面弱网与行的首次弯曲 | 按同点各旗的多项式求值秩计数，排除任意成对一阶运动的多项式重数。逐阶累积时给出斜率系数秩下界，限于精确关系 | [1819](../1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md)、[1820](../1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md) |
| 平面弱网与互不共用顶点的三角形 | 固定刺点仅需去掉一个可能共用的标号，逐行一次删项还可控制经过同一标号的全部行。端点等价于严格内部相交的无重复顶点三角形数受控。若上界降幂，则任一合格有序表的几乎所有连续块都须能指派给另一组高次数刺点。 | [1821](../1821_the_total_depth_of_rows_through_a_prescribed_site.md)、[1822](../1822_an_endpoint_test_by_disjoint_triangles_and_the_cost_of_an_upper_power_saving.md) |
| 平面弱网与射影切向 | 每个标号只需预报图像二阶导数的量级。对各点可独立换基且射影方向有短整数代表的源曲线，只要求平面像的两阶导数逐点兼容，即得不依赖环境维数和取点间距的近线性横截界。 | [1823](../1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md)、[1824](../1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md) |
| 平面弱网与方向压缩 | 沿常见方向逐行任意缺项仍可压缩方向，整数时刻跨度为列长固定次幂时给出深度装填的匹配上、下界 | [1825](../1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md)、[1826](../1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md) |
| 平面弱网与逐点方向规则 | 斜率中心逐点可变，允许近似直行。只对样本处的曲率量级作代数约束时，平面源点有近线性横截，任意维源点有 $O(R^{4/3})$ 界 | [1827](../1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md)、[1828](../1828_piercing_with_local_algebraic_curvature_rules_and_no_common_curve_family.md) |
| 平面弱网与形式级数 | 用低次求值秩在样本点检测局部弯曲，证明两坐标同时运动时首次弯曲前横向系数的行内秩下界，允许任意斜率级数 | [1829](../1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md)、[1830](../1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md) |

<a id="part-5"></a>

## 条件读数、实际弓高和复画法

| 方向 | 查什么 | 笔记编号 |
|---|---|---|
| 实旗标与近关联表 | 给定底旗标的尖锐不等式、固定双次数公共多项式的分类和稳定性 | [1831](../1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md)、[1832](../1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) |
| 真实凹链的弓高 | 早段近似吻合的斜率多项式，后段弦差商的全部自由度与最少检验数 | [1833](../1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md) |
| 分离画法的计数 | 一份公共三次型的极大轨道，复矩阵法向二阶导数与真实临界点 | [1834](../1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md) |
| 实复坐标的共同极限 | 平衡复坐标相对均匀旗标的条件矩，实复混合均匀因子的独立性 | [1835](../1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md) |
| 复画法极限分类 | 复旗标奇异部分的几何结构、复积分最佳常数和全部无原子尖锐律 | [1836](../1836_a_rectangle_bound_on_complex_flags_forces_full_density_or_real_forms.md)、[1837](../1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md) |
| 同行四点与数域 | 允许共轭的复多项式小值计数，一张检验表同时生成各份画法的坐标域 | [1838](../1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md)、[1839](../1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md) |
| 逆幂精度下的计数 | 在有序展开前给停止项加权，临界谱上的方向检验与 $3/8$ 指数 | [1840](../1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md)、[1841](../1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md) |
| 临界谱的二次型方差 | 尖锐常数、有限窗误差和同一有序展开中的两种输出 | [1842](../1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md)、[1843](../1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md) |
| 只用已有的趋零精度 | 正谱中二次谐波的极大点，限制画法数所需的中间段与每份画法的必要读数 | [1844](../1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md) |
| 数域中各处的局部模型 | 接近有限射影平面时的素数限制，旗的赋权，以及不限制扩张次数的分散性 | [1845](../1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md)、[1846](../1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md)、[1847](../1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md) |
| 大高度必有许多同线近点 | 同线对、曲线系数、抽样行列式和同一地方的点簇 | [1848](../1848_from_large_heights_to_close_pairs_and_control_of_auxiliary_curves.md)、[1849](../1849_independent_sampled_columns_charge_balls_and_neighborhoods_of_lines.md)、[1850](../1850_selecting_point_clusters_at_one_place_and_depth_from_large_heights.md) |
| 线束的临界情形 | 多簇线上近似有限平面，少簇线上用 Hessian 与二元根作次数比较 | [1851](../1851_many_clusters_per_line_force_a_near_projective_plane.md)、[1852](../1852_the_hessian_and_binary_factors_transfer_pencil_costs_to_balls.md) |
| 精确画法的绝对高度 | 两次平衡切分给出次幂高度。主幂若达上端点，低次数画法均与真实早段独立 | [1853](../1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md)、[1854](../1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md) |
| 同一面旗的连续观测 | 按记录选画法，点和行各透露四分之三的信息，附加问题维持尖锐不等式并把相容性传回全图 | [1855](../1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md)、[1856](../1856_switching_between_real_and_complex_drawings_of_one_hidden_flag.md)、[1857](../1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md)、[1858](../1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md) |
| 实画法平衡标架的伸缩 | 每份只按自己的观测时间伸缩，横向和交叉方向按不同倍数计算精度 | [1859](../1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md)、[1860](../1860_each_real_frame_stretches_only_during_its_own_observations.md)、[1861](../1861_volume_and_transport_of_anisotropic_real_flag_boxes.md) |
| 多项式精度下的实联合熵 | 任意分配精度，给定一侧的熵也相加，实际早段和低次数实画法可逐行检验 | [1862](../1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md)、[1863](../1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md) |
| 复平面的短线段和关联数 | 在各尺度叠加不同方向的线段，以复数小投影和每颗星的分散性排除过多关联 | [1864](../1864_complex_short_segments_at_several_scales_and_small_projections.md)、[1865](../1865_near_projective_planes_in_complex_space_and_nonconcentration_in_every_star.md) |
| 复带界与多处联合熵 | 复球临界尺度增益及与实读数共用的精度公式，每对非实共轭计两维 | [1866](../1866_a_single_scale_gain_for_complex_flag_laws_and_posterior_strip_bounds.md)、[1867](../1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md) |
| 混合概率与谱空间 | 两端和两端之差的第四矩平方和，按协方差分段配对三次矩，复画法和域次数的次幂计数 | [1868](../1868_sampling_the_two_endpoints_and_their_difference_to_control_a_fourth_moment.md)、[1869](../1869_grouping_the_weights_in_the_third_moment_of_a_critical_pairing.md)、[1870](../1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md) |
| 同一数域与复点的精确关联 | 由平衡块生成不平衡表，复扰动后的任意复直线，精确关联损失超过所有固定对数幂 | [1871](../1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md)、[1872](../1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md) |
| 复图的高度与逐行关系 | 后验取样去掉实割线顺序。四维成对曲线上的求值秩与关节点微分给出平方根次数门槛和同阶复格例子 | [1873](../1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md)、[1874](../1874_diagonal_scaling_on_plane_curves_and_three_independent_tangents_on_a_threefold.md)、[1875](../1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md)、[1876](../1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md) |
| 不平衡复图 | 多尺度符号同时切分，从一张平衡子图生成大块，统一全部画法的绝对高度与共同域次数 | [1877](../1877_simultaneous_cuts_of_complex_incidence_graphs_and_generation_from_one_balanced_block.md)、[1878](../1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md) |
| 行内预测和名次 | 各轴分开计次数与精度，只在待预测变量上归一。逐行名次分位的联合熵与单调分解 | [1879](../1879_counting_anisotropic_grid_boxes_meeting_polynomial_small_value_bands.md)、[1880](../1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md)、[1881](../1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md) |
| 保序实现的局部障碍 | 在主幂假设下，一个次幂小块的保序精确实画法若存在就要求超多项式域次数 | [1882](../1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md) |
| 交错增长与无除法读数 | 从小块一侧任取足够多的种子，用两种交替的不平衡切分控制二叉树次数，保留行列式原值 | [1883](../1883_alternating_unbalanced_cuts_and_the_degree_of_binary_generation.md)、[1884](../1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md) |
| 小块的算术复杂度 | 在实际坐标上允许非交换矩阵和任意共同近似特征向量。低次关系矩阵不能过早消去全部顶层 | [1885](../1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md)、[1886](../1886_rank_and_flatness_obstructions_for_approximate_integer_relations.md) |
| 两份画法的碰撞 | 将近满的两条窄带同时投影到另一条关联线上，再对双线积分分频。逐份保留后得二阶 Rényi 熵的严格下界 | [1887](../1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md)、[1888](../1888_frequency_bounds_for_smoothed_line_integrals_in_two_drawings.md)、[1889](../1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md) |
| 临界图计数与精确关联缺口 | 取横向的两组线，比较同格统计和矩阵范数。全部临界密度下域次数为次幂，早段微移点的精确关联损失为固定幂 | [1890](../1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md)、[1891](../1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md)、[1892](../1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md) |
| 长行插值与同时消元 | 固定个起点读出许多标号，公共参数及每个子句的局部量词固定时，可将所有读数上的窄带同时精确化 | [1893](../1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md)、[1894](../1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md)、[1895](../1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md) |
| 同行与共点的定长关系 | 允许重根及降次。主幂若达 $3/2$，两向的定长元组均很少具有指数精度的短关系，可逐行任选实参数 | [1896](../1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md)、[1897](../1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md)、[1898](../1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md) |
| 六次矩与三步传播 | 按斜率差选择点格，将早段归一矩阵的六次奇异值矩压到次幂。从超过平方个标号三轮到达完整主幂，定次短关系只需固定负幂精度 | [1899](../1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md)、[1900](../1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md)、[1901](../1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) |
| 共用末行的三步路 | 低次零集先切片，再在末行加一个实坐标作三维分割。逐起点选公式、逐末行额外给一个实数仍不能恢复完整主幂的中间斜率。可同时检验任意固定二退化图 | [1902](../1902_slicing_neighborhoods_of_low_degree_zero_sets.md)、[1903](../1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md)、[1904](../1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md)、[1905](../1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md)、[1906](../1906_one_more_real_at_the_terminal_line_cannot_recover_the_intermediate_slope.md) |
| 两点配对和分层读数 | 两个端点各自选读法，首次分开的坐标按逐点多项式秩计费。可用于分块线性解码、两项切换和真实行的二进读数 | [1907](../1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md)、[1908](../1908_two_queries_to_vector_symbols_with_the_entire_suffix_known.md)、[1909](../1909_the_cost_of_two_symbol_switches_with_pair_dependent_directions.md)、[1910](../1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md) |
| 逐层的投影与删行 | 允许前缀有误差，推出普通矩阵近似秩的幂下界。逐次停读的抽象模型中多项式次数有平方根紧主幂，真实点表另有多频率检验 | [1911](../1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md)、[1912](../1912_a_power_lower_bound_on_ordinary_approximation_ranks_for_actual_rows.md)、[1913](../1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md)、[1914](../1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md)、[1915](../1915_the_cost_of_local_polynomials_for_several_frequencies_with_arbitrary_row_phases.md) |
| 三步路中间项的信息量 | 沿斜率切格，拆开起点后控制末端投影。任意固定个实参数、任意固定简单二部图、任意长度的联合单向编码 | [1916](../1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md)、[1917](../1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md)、[1918](../1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md)、[1919](../1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md)、[1920](../1920_the_information_cost_of_predicting_a_fraction_of_first_steps_from_the_terminals.md) |
