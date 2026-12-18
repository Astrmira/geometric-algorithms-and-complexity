# Geometric Algorithms and Complexity

**几何算法与计算复杂性** · Xu Cao · Wenxuan Xiao · Wenrui Zhao

[英文导读](docs/README.en.md) · [主版 PDF](paper/geometric-transversals/geometric-transversals.pdf) · [完整版 PDF](paper/geometric-transversals/geometric-transversals-expanded.pdf) · [Zenodo v3](https://doi.org/10.5281/zenodo.25242533) · [逐项查证](docs/results.md) · [开放问题](docs/frontiers.md) · [复算](docs/verification.md) · [引用与版本](docs/citation.md)

从向量检索出发，给定一个点集，最少需要多少条边，才能从任意起点沿距离严格下降的路径到达每个目标？固定起点后，每条备选边都能覆盖一组目标。怎样命中这些集合，连接了严格导航、几何横截与组合优化。

[英文总稿 *Geometric Transversals across Scales*](paper/geometric-transversals/) 用 19 章和四个附录展开这些问题。[论文目录](paper/README.md) 单列五条分篇路线。[完整推导入口](paper/geometric-transversals/geometric-transversals-expanded.tex)可在同一章节内展开长证明。[复算说明](docs/proof-sources.md)列出从原始记录到结论的核验步骤。

**当前工作区**　主版 449 页，详版 656 页。[142 项断言的双版页码表](docs/pages.tsv)给出正文编号、印刷页和 PDF 跳转页。[合作者材料逐项复核](docs/absorption.tsv)固定在 `bdcb7db`，按章节记录采用条件、替代结果和有限证书。[几何七组问题](docs/geometry-frontiers.md)分别列出已定结论和未解加强版。

## 从数学问题开始

**手册第 2 问的研究进展。** 取 $R=1/\varepsilon$。平面一般凸集的[下界](notes/293_four_direction_indices_in_planar_weak_nets.md)为 $\Omega(R(\log R)^4/(\log\log R)^3)$，[上界](notes/276_a_polylogarithmic_loss_for_general_planar_weak_nets.md)为 $O(R^{3/2}\log^2(2R))$。三维有[截平面传递](notes/277_slicing_spatial_weak_nets_by_a_plane.md)给出的 $O(R^{5/2}\log^3(2R))$ 上界。在任意固定维数 $d\ge3$ 有[到平面的一步传递](notes/279_planar_transfer_for_weak_nets_in_every_dimension.md) $f_d(R)\le C_d R^{d-2}\log(2R) f_2(C_dR)$。高维有[五维的对数加强](notes/274_an_encoded_mean_in_quadratic_moment_lifts.md)和[六维的二次下界](notes/265_projecting_flat_queries_and_quadratic_moments.md)。

两种共同步幅的[等差列模型](notes/294_optimal_grid_growth_and_bits_for_four_indices.md#models)在横向速度不受限时也已得到紧阶。若每个步向量都有固定比例的不交列覆盖，且步向量数至多是列长的固定次幂，[去掉共同步幅](notes/297_modular_anchors_for_polynomially_many_steps.md#main)仍有紧阶。

若坐标只用 $O(\log R)$ 位，[体积比定理](notes/283_volume_ratios_and_weak_nets_in_fixed_dimension.md)给出 $O_d(R^{d-1}\log^2(2R))$，另有[平面下界的位数分析](notes/294_optimal_grid_growth_and_bits_for_four_indices.md#precision)。若所有坐标都是[同一批实参数的有界次有理函数](notes/302_weak_nets_over_finitely_many_real_parameters.md#main)，参数个数和整数系数位数均为 $R^{o(1)}$，则上界为 $R^{d-1+o(1)}$。允许其中一个坐标完全自由，[按时间分段的行块插值](notes/429_time_slabs_for_the_last_step_of_a_recovery_tree.md#main)给出[平面 $R^{5/4+o(1)}$、固定维数 $R^{d-1+1/4+o(1)}$](notes/431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main)，包括其余坐标均为短有理数的情形。平面不限制横向间距比。

[精确仿射提升](notes/440_sharp_leading_term_for_ordered_affine_lifts.md#main)中，若标号数至多 $q^C$、行长至少 $q$、层内不交且各行在自身层无三点共线，则先令 $q$ 增大再令 $C$ 增大时，最大平均重数的首项为 $C^2/2$。对任意平面坐标，[大弱网的必要条件](notes/443_simultaneous_amplification_in_planar_weak_net_obstructions.md#main)已从[逐个三元组](notes/435_exponential_amplification_in_planar_weak_net_obstructions.md#main)加强到同一批不交稀疏表同时服务几乎所有目标行。能否排除这种共同的指数放大仍开放。另有[任意固定幂次的局部分表](notes/455_small_local_tables_at_every_power_scale.md#main)。若近极值表的局部关联另有[短整数共线表示并满足直线负载条件](notes/460_subpower_seed_exponents_from_auxiliary_incidence_models.md#main)，则每套种子可减至任意固定正幂。对一般近极值表，允许辅助变量时，[二次约束恢复](notes/478_subpower_many_real_inputs_for_unconditional_quadratic_recovery.md#main)每套只需亚幂个真实点，还可以[同时压低两项费用](notes/479_trading_real_inputs_for_fewer_auxiliary_variables_in_chord_recovery.md#main)。有界深度恢复能否无条件达到同样的种子界、如何控制实际误差层数仍开放。

[确定性逆定理](notes/360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main)给出大弱网对直线交点横坐标的必要条件。若仅对横坐标独立加逆多项式幅度的均匀扰动（初始横坐标在单位区间），则以高概率，对事后任意给定的纵坐标均有[平面上界](notes/361_near_linear_weak_nets_after_horizontal_perturbations.md#main) $O(R\log^4(2R))$。另有[有限精度](notes/363_one_scale_anticoncentration_and_an_exact_grid_obstruction.md#main)和[保留一个坐标自由的高维版本](notes/362_weak_nets_with_one_adversarial_coordinate_after_perturbation.md#main)。

若每个横坐标都是至多 $d=o(\log R/\log\log R)$ 个不同的二的整数次幂之和，纵坐标任意，则[确定性上界](notes/368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#main)为 $R^{1+o(1)}$。更一般地，按到直线的距离分档，递归到共线所需的深度满足同一条件即可。[逐层选择门槛](notes/487_optimizing_height_thresholds_through_a_tree_of_abscissa_bins.md#main)给出显式系数，深度一时至多 $R\exp(\sqrt{(\log 2)\log R}+O(\log\log R))$。相应[分离方向关联数的下界](notes/482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main)只限制中间计数。对任意平面点表另有[所有原点同时成立的距离档结论](notes/369_uniform_control_of_distance_bins_about_every_origin.md#main)。

对原来共线的任意重子集取像凸包，平面[小二次变形](notes/491_small_quadratic_bends_of_every_planar_line_table.md#main)与[齐次二次映射](notes/493_planar_homogeneous_quadratics_on_arbitrary_collinear_subsets.md#main)均有 $O(R\log^4(2R))$ 的横截上界。在高维[四指标构造的方向与弯曲条件](notes/496_arbitrary_supports_for_factored_direction_determinants.md#four)下，支撑和间距任意时仍有 $O(R\log^{10}(2R))$ 的上界。

对[固定描述复杂度、参数维数至多二的平面半代数曲线族](notes/501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main)，同一曲线上任取 $k$ 个标号所得的全部凸包只需 $R\exp\sqrt{(\log 2)\log(2R)}\,\log^{O_D(1)}(2R)$ 个刺点。包括[任意固定次数的平面多项式映射作用于共线子集](notes/502_semialgebraic_images_of_lines_and_a_necessary_jet_dimension.md#main)。一般平面凸集的紧阶仍开放。

对任意平面点表，[前半行的高度恢复](notes/372_affine_height_recovery_on_arbitrary_planar_inputs.md#main)已去掉横坐标的算术限制。后半行仍须控制近共线误差。现有[多点匹配归约](notes/379_reduction_to_linear_matchings_and_separated_directions.md#main)和[折线分区](notes/380_crossings_and_partitions_for_separated_affine_rows.md#cells)，只用三点时要注意[重复同一对点的反例](notes/376_a_quadratic_example_for_matchings_of_affine_errors.md#main)。[共同凸函数的匹配紧阶](notes/392_separated_matchings_on_grids_with_a_common_convex_perturbation.md#sum)和[网格的局部刚性](notes/393_local_projective_rigidity_for_five_slopes_on_four_columns.md#main)需要额外结构。[小表与全局的分离](notes/395_global_obstructions_in_locally_realizable_layered_matchings.md#main)说明单独检查固定规模的子表不足以推出所需界。

在第 2 问中，若平面弱网的 $3/2$ 指数无法降低，则对每个 $1/6<\theta<1/2$，近极值的分层匹配可以[只用 $n^\theta$ 个实参数](notes/420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main)生成。借助[中间行穿越计数](notes/417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#main)还能在[同一批严格凹链上保留全部三点误差](notes/422_all_chords_on_the_same_long_chains_at_every_rank_exponent.md#main)。[额外的对数加法秩条件](notes/420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#rank)可推出幂次改进，一般上界仍待突破。

在同一反设下，[重新选公共横窗](notes/571_common_horizontal_windows_with_long_subchains_after_recovery.md#quantile)后可保住[整层互不共点的长链](notes/572_balanced_layers_of_disjoint_chains_with_many_choices_in_every_slot.md#main)。以 $m$ 为原行长，有 $m^{1+o(1)}$ 层，每层 $m^{2+o(1)}$ 行，每行每窗 $m^{1/2+o(1)}$ 项。另有[行密度对极小奇异值重数的限制](notes/573_only_constantly_many_small_singular_directions_under_row_spread.md#main)。若横距比为 $R^{O(1)}$，则超过 $R^{1+a}$ 固定幂次的大弱网要求[同一常数维极小正奇异空间](notes/574_late_errors_are_carried_by_a_bounded_dimensional_space_of_small_positive_singular_values.md#main)同时重现大量晚期误差，$0<a<1/2$。

**共同谱条件已推广到[任意平面实坐标](notes/580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#main)。** 同一个[横距分位数](notes/579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#quantile)既决定早期小值传播的损失，又迫使后期高度按足够大的倍率增长。即使剪短时删光集中在窄区间的标号，仍可用原行号计费。仍未排除极小正奇异方向，一般上界指数未变。

**同时改变点和直线。** [横距分位数也控制斜率](notes/596_slope_spread_from_a_horizontal_quantile_and_a_growing_component.md#main)。在[双侧密度条件](notes/597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#main)下，局部固定[常数个点](notes/598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#main)便能稳定两坐标。由此可把大反例送到[选定方程的精确正则解](notes/599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#main)。用[两侧独立抽样](notes/601_two_sided_power_density_survives_independent_vertex_sampling.md#main)，可取[多份互不共用标号和行的方程组](notes/602_many_disjoint_regular_systems_recover_the_same_long_rows.md#main)，都能恢复同一批晚期长行。仅保留正则性和三点匹配会容许[平方级构造](notes/600_a_uniformly_conditioned_incidence_system_with_quadratically_many_matched_triples.md#main)。第 2 问的紧阶仍开放。

一般凸集的紧阶仍开放。以上进展尚未纳入两版 PDF。

**手册第 7 问的三维零冲突端。** 对 $n$ 张有标号的闭三角形，$m$ 计有公共点的无序三元组。[笔记 590](notes/590_quadratic_plus_triples_exact_tetrahedral_subdivisions_for_triangles.md#main)给出 $O(n^2+m)$ 只四面体，内部两两不交并避开所有输入。允许增加顶点和公共面的不同剖分。这覆盖 $r=n$ 及 $n/r$ 有界的情形。**任意冲突预算和高维原题仍开放。**

证明先在两色交叠上[交替稀疏](notes/583_alternating_two_thinnings_and_paying_for_short_relative_curves.md#main)，把费用压到[逐档剩余同调秩之和](notes/584_a_dyadic_sum_of_inner_ranks_for_general_two_color_roofs.md#main)。[同一张桥图](notes/585_one_bridge_graph_with_a_summable_tail_for_the_full_cycle_rank.md#main)的重边回路秩有幂次尾界，因而能选[对数费用可求和的截线](notes/589_a_disk_cut_system_on_actual_plates_with_summable_logarithmic_widths.md#main)。遇到旧墙时[沿墙接回已有切口](notes/587_cutting_a_surface_by_first_visits_to_transverse_tracks.md#route)，只固定首次横穿的部分。[沿下层仿射弦分盘](notes/588_filling_over_affine_cut_arcs_using_a_second_relative_generating_family.md#main)后，余下的截线仍能控制降低上层的成本。

**任意冲突门槛。** 在固定切片中，[互不相交的凸多边形按总边数压缩](notes/593_compressing_disjoint_planar_polygons_by_boundary_witnesses.md#main)，由此控制[看到样本后任选的空截面](notes/594_exponential_occupancy_of_adaptive_sample_empty_planar_cells.md#main)。抽样率为 $p=r/n$ 时，样本的任意精确四面体分割中，[短截段及开缝的交点费用](notes/595_short_traces_in_arbitrary_exact_sample_subdivisions.md#main)期望仅 $O(r^2)$。尚需控制真实面片、交线分段和原边到访。另有[端点时钟](notes/591_ordered_endpoint_lists_under_random_edge_cuts.md#main)与[预分割增长判据](notes/592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#main)。

**远处的墙面接合。** 从[起点的第一次封口](notes/603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode)可恢复贯穿上下界的弦，[通道两端和原边出入处构成的凸包](notes/604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#main)有指数尾。看完样本再[任挑一列](notes/606_the_sharp_cost_of_one_adaptive_column_per_crossed_channel.md#main)确实可能多付一个反 Ackermann 函数的对数。只接到早墙的原凸包，额外费用要求[同一真面沿两个方向分别返回上界和下界](notes/605_pricing_a_stopped_wall_at_the_earlier_affine_core.md#opposite)。用[单包含图预测](notes/607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main)控制[盘上的接合](notes/608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#main)，并能在再抽真面前[固定全部出发位置](notes/609_fixed_vertical_stations_before_a_second_sample_of_real_triangles.md#main)。一般切割上界未变。

**从墙面到三维中间凸包。** 沿[预定路线](notes/610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#decode)仅凭第一处失效就能恢复一个新增标签。[平行辅助墙](notes/611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#main)只转一次，[相邻列凸包](notes/612_exponential_wall_costs_for_the_entire_unsampled_population.md#main)和[整张侧面的两端列凸包](notes/614_exponential_prices_across_an_entire_vertical_facet.md#main)对全部未选输入都有指数矩。每个竖直侧面[保留至多两个纯边标记](notes/613_preserving_a_cell_under_deletion_of_edge_only_marks.md#main)就能保住原格。用各投影角点上的竖列生成[三维中间凸包](notes/615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#main)，冲突按投影边分摊后有指数矩。对投影边数有固定上界的格，这些凸包可按第七问的目标总预算切完。

**任意投影边数的中间层。** 补回直接墙后，[合并两条零厚边之间的成串四边形](notes/616_compressing_parallel_chords_between_zero_thickness_sides.md#bands)，其余格切成梯形。用[两类保留见证](notes/617_local_retention_of_trapezoids_bands_and_exposed_tips.md#main)，先对[新切口的纯标记](notes/618_charging_new_projection_cuts_by_thinning_the_real_faces.md#lists)计费，再传回[全部原输入](notes/619_unscaled_exponential_moments_for_all_spatial_column_cores.md#result)。各子格的角列凸包都能在第七问的三维目标总预算内切完，原边进入整只子格的次数也有指数矩。

**上、下余部只剩四边形排。** 把[三面点切到边界](notes/620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main)，按[仿射片的邻接树](notes/621_extreme_fold_chords_survive_parallel_subdivision.md#main)分排。减半时[读回一条完整子弦](notes/622_reading_one_subchord_on_the_smaller_real_sample.md#main)，即可在原预算内[将各排两端抬到真实高度](notes/623_exponential_cost_for_the_hull_of_all_outer_chords.md#main)。每格其余的截面只入一排。若没有[真实三重交](notes/624_transverse_sections_left_after_raising_the_outer_chords.md#main)，单张截面和相交对的公共段都横贯该排。

**相邻排已经接成四边形曲面。** 预先指定的第 $k$ 次换面处，[整列深度可随 $k$ 线性增长](notes/625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#main)。改用[只从一端付费](notes/626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#main)的横线，[从边界事件读回附近的换面](notes/627_recovering_the_first_roof_changes_from_boundary_points.md#main)，再为[未配对的红边](notes/628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#main)补齐真高度。中部凸包的切割期望总数仍为 $O(r^2+mp^3)$。在余下的长列里，[闭层不遇任何标记原边](notes/629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main)，相应三角形每次进入取出层都能在旧矩形的四条直边上找到交点。

**阶梯形分支达到三维目标阶。** [两种端态的指数矩](notes/630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#main)和[避开标记三角形的中间切割](notes/631_the_middle_cutting_can_avoid_all_marked_triangles.md#main)给出[余域内真实相交段的加权总数](notes/632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs)。用[删样后保留的端线](notes/633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep)与[次序表](notes/634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main)支付[对齐整列的拆分](notes/635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main)和[整个矩形分支](notes/636_the_whole_true_roof_over_every_rectangular_component.md#main)。进一步，[每个结束列都能作证](notes/637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through)，[结束行未知时的名单仍嵌套](notes/638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#nested)。只要各长列齐一端，相邻两列从此端一直配到短列末尾，另一端任意起伏，所有这样的分支合计期望只需 $O(r^2+mp^3)$ 只四面体。

**列树允许分叉和两端缩进。** 在另一个方向上，[换轴查表](notes/639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main)与[对岸的一条弦](notes/640_any_coarsening_of_the_selected_endpoints_on_one_red_side.md#one)足以处理[每个孩子整侧贴在父列一段上的树](notes/641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#main)。[移动切口的检验](notes/642_a_moving_red_side_can_be_tested_without_nested_conflict_lists.md#test)还允许从[没有逐行标记的内部红侧起步](notes/643_column_trees_can_start_at_an_unregistered_interior_red_wall.md#main)。若起始侧在直接墙上，内部可混用不同方向，合计期望仍为 $O(r^2+mp^3)$。

**早期的相交对估计。** 设 $I,m$ 分别为实际相交对数和三重交数，$L=\log_2(2+\alpha(n+2))$，$\alpha$ 为反 Ackermann 函数。[双向删点](notes/382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main)和[逐格分隔](notes/383_controlling_both_interpolation_meshes_before_coarsening.md#main)给出[零冲突精确分割](notes/384_exact_spatial_cuttings_with_a_logarithm_only_on_true_pairs.md#main) $O(n^2+m+I L)$。当 $I=O((n^2+m)/L)$ 时达到目标阶。另有[迭代对数边界项](notes/387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)。无三重交时可把[裂缝与拼接图回路](notes/390_slits_and_the_graph_of_true_folds_without_triple_points.md#main)分开，按[各分支的换面密度](notes/391_cutting_selected_folds_and_charging_each_component_separately.md#main)计费。

在任意冲突门槛下，若[开缝切片的相交团](notes/408_sampled_clique_profiles_for_three_dimensional_cuttings.md#criteria)大小一致有界，则三维切割有 $O(r^2+m(r/n)^3)$ 块。允许大团时还可[筛选原面上的换线](notes/412_support_of_actual_switches_after_degree_and_clique_pruning.md#main)。一般问题仍开放。

第 7 问的竖墙代价取决于要保留的区段。若从原边[拐一次就能到达的每个间隙](notes/445_quadratic_barrier_for_fractional_walls_in_bent_accessible_gaps.md#main)都要封住任意指定的固定正比例，某些无三重交输入仍需 $\Omega(n^2\alpha(n))$ 个四面体。只看原边实际穿过的凸通道，侧向延长可用[线性总片数同时近似两侧](notes/448_linear_relative_clearance_until_the_last_widest_section.md#main)，保留到最后一根最宽竖截线。[收窄尾部的平面紧界](notes/450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#main)是 $\Theta(n\alpha(n))$。即使允许[任意排序、固定种方向和遇别边直达即停](notes/453_sharp_cost_of_ordered_crossed_channel_walls_in_any_fixed_number_of_directions.md#main)，在尾部逐列保留正比例仍可迫使 $\Omega(n^2\alpha(n))$ 个四面体。同一输入另有二次自由分割。现在可用[两条出口线](notes/461_two_exit_lines_localize_a_single_arrangement_face.md#main)同时处理直接与侧向换面。[凸窗口](notes/464_opening_slits_by_different_convex_windows_on_each_triangle.md#main)现可处理[任意三重交](notes/467_roof_windows_with_arbitrary_triple_points.md#main)。按室计数时，只需留意[隔开入选横穿的三重交](notes/468_edge_rooms_and_the_triples_that_split_used_folds.md#main)。[同步换扇心](notes/472_a_synchronized_run_bound_for_actual_surface_fillings.md#main)给出省去边界迭代对数的充分条件。[分块填充](notes/507_replacing_blocks_of_changing_base_chains_in_a_surface_filling.md#main)还可容许中间底点分批退出。[位反转例](notes/508_a_long_descending_fan_with_asynchronous_exit_times.md#reverse)区分两种分组费用。一般输入还缺选窗和总费用估计。[抛物线弦](notes/510_linear_lower_envelopes_of_parabola_chords.md#main)及[端点在同一固定次数代数零集上的线段](notes/515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#main)都有线性下包络。对三维切片，[同一张稀疏名单](notes/516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main)可同时控制所有子样本的名单外直接换面。

凸弧上所有贴弧面合计的内区仍待控制。现在有[分叉秩界](notes/525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#main)和[同根释放后的区间分离](notes/531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#children)，而[整批端点组](notes/532_many_shared_endpoint_groups_on_simultaneous_long_parabolic_runs.md#main)可以同时反复出现在任意多条长串上。

三维零冲突端有两个独立改进。[只查被挡住的四边形](notes/535_charging_only_the_obstacles_enclosed_by_two_seams_and_two_walls.md#two)免去多项式分室界的整图边界乘子。[凸室内的被动截面](notes/539_convex_rooms_charge_the_logarithm_only_to_active_boundary_chambers.md#main)可以大量分开拼合段，回路对数只按活跃相交对和活跃边界腔室的三重交计。[逐室分割与回填](notes/542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#fill)已将两项改进用于一般输入。[所得估计](notes/543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#main)只让混合三重交承担迭代对数，平面内区只须考虑固定次数。[移位后的森林](notes/556_a_forest_from_left_edges_to_the_next_mark.md#forest)控制所有批次的非末项。[圆与二阶导数比有界凸图的整个内区](notes/557_linear_inner_zones_of_circles_and_convex_graphs_with_bounded_curvature_ratio.md#main)现有线性证明。[代数曲线与三维精确端](notes/558_fixed_degree_linear_zones_and_a_smaller_spatial_subdivision_bound.md#spatial)给出固定次数的线性单面界并去掉空间分割中的内区损失。

[被动切面的分叉计数](notes/559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#main)把混合三重交的影响进一步定位到长带。[断桥](notes/562_an_optimized_bridge_cut_bound_for_mixed_triples.md#main)和[沿原墙直链切开](notes/565_a_spatial_cutting_criterion_from_chains_in_the_original_wall_diagram.md#main)给出两个独立的充分条件。[有理数例子](notes/567_straight_chains_fill_a_strip_that_is_expensive_for_every_bridge_deletion.md#model)中每种断桥估价都超线性，直链给出线性填充。

后续的[边界扇形引理](notes/568_trimming_boundary_fans_at_the_outermost_blue_crossbar.md#main)沿最靠外的蓝截段切开，证明[盘上无内部蓝点、无下层峰时的线性填充](notes/569_linear_filling_with_no_interior_peaks_or_roof_vertices_on_a_disk.md#main)。[先前的三维零冲突分割](notes/570_removing_the_mixed_triple_loss_in_exact_spatial_subdivisions.md#all)达到 $O(m+n^2\mathcal A(L_n))$，其中 $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$，$L_n=1+\log_2(2+\mathcal A(n))$。全部三重交只付线性费用。

另有独立的次序判据。[插入红色间隔](notes/575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#main)只按蓝色间隔上的前缀纪录计费。若每对真三角形有 $x$ 次横穿，其[非空蓝间隔数](notes/576_a_summable_tail_and_the_fragmentation_of_repeated_true_pairs.md#gaps)至多 $O(x^\lambda)$，其中 $0<\lambda<1$ 固定，就有 $O(n^2+m)$ 的精确分割。一般输入可改用[指定红间隔使用次数的选择数](notes/577_counting_red_assignments_with_prescribed_multiplicities_by_polynomial_capacity.md#capacity)。[单一叶室](notes/578_localizing_the_prescribed_multiplicity_obstruction_in_one_partition_leaf.md#room)的交换计数可用于研究受限的切口次序。

**任意冲突门槛。** 在每份截线表中，若能分成固定多组，每组内的相交度数相差至多固定倍数，就有[目标阶切割](notes/290_degree_profiles_and_peeling_for_spatial_cuttings.md#one)。[逐层计费](notes/291_weighting_the_layers_of_a_single_face.md#cost)还允许层数无界而规模集中。[加法叠加](notes/348_fractional_face_combination_with_an_additive_cost_per_segment.md#main)将新增费用改按原段数计，[截线判据](notes/352_fractional_slice_bounds_and_recurrent_topological_obstructions.md#main)也允许分数覆盖。[三维例子](notes/292_dense_slice_packets_separating_cutting_certificates.md#result)说明覆盖范围严格超过旧分组判据。一般情形仍开放，这组结果也在两版 PDF 之后。

| 研究问题 | 当前可以直接使用的结论 | 适用范围与来源 |
|---|---|---|
| 三维球的强网需要多大？ | 最坏首项为 R ln R，即使单位球要求包含共同点 | [阶、系数和样本的区别](docs/results.md#r01) · [第 1–3 章](paper/geometric-transversals/chapters/01-grid.tex) |
| 还要准确估计每个查询的频率呢？ | 手册第 8 问有紧阶。第 9 问按原定义有反例，直接浅迹计数下有正面定理 | [绝对近似](docs/results.md#r10b) · [相对近似](docs/results.md#r03n) · [谱判据](docs/results.md#r03i) |
| 怎样识别高代价实例？ | 保矩舍入把命中与频率估计放在同一固定样本量下。近极值的必要条件可迁移到共享选边 | [固定样本量](docs/results.md#r12z) · [临界逆向](docs/results.md#r12o) · [共享覆盖](docs/results.md#r16i) |
| 固定椭圆形状后有什么变化？ | 原始与对偶网有轴比种数、跨度和中心线数的联合紧阶。预先指定形状表时另有精确结果 | [联合定理](docs/results.md#r05j) · [两类列表](docs/results.md#r05l) · [矩形刺穿](docs/results.md#r06) |
| 给定样本大小与整数门槛时呢？ | 三点球迹在 11 至 15 点有精确等式。若 16 点需要选 12 点，则至少 68 对本身是球迹 | [有限见证](docs/results.md#r07) · [16 点必要条件](docs/results.md#r07h) · [首项与曲线](docs/results.md#r09) |
| 同一个样本能覆盖全部门槛吗？ | 四维单位球有固定点列。三维可在对数幂窗口内承受任意删点，门槛按保留比例折算。对偶矩形任意整数窗口的样本套数紧阶已定 | [三维连续块](docs/results.md#r10q) · [矩形紧阶](docs/results.md#r12r) · [未决部分](notes/132_research_frontiers.md#c1) |
| 球面提升只有近似低秩时呢？ | 两条移动二次方程的线性强网锐阈值为 γ³，固定数量几何片的覆盖阈值为 γ⁴。第 2 至 13 个归一化奇异值的线性锐阈值已定 | [逐点分档](docs/results.md#r11d) · [数值秩](docs/results.md#r11n) · [原始三维球的平方距离间隔](docs/results.md#r11v) |
| 需要多少顶点才能命中所有刻面？ | 内接单纯四维多胞体可要求选取几乎全部顶点。无单纯形刻面另有高维构造 | [四维](docs/results.md#r13) · [五维起的多项式改进](docs/results.md#r14s) · [分叉逆定理](docs/results.md#r13i) |
| 导航 LP 的损失有多大？ | 欧氏三维单源间隙已知在 [33/14, 4.88] 内。整数最优等于 3 时上界小于 2.737482979943 | [三个模型](docs/results.md#r16) · [三维上下界](docs/results.md#r17l) · [线段深度](docs/results.md#r17k) |
| 能精确判断边预算是否足够吗？ | 欧氏有向预算按维数为 [W\[1\] 困难](docs/results.md#r19p)，双曲三维[有向判定为 NP 完全](docs/results.md#r19h)。欧氏平面整数点的[无向预算判定强 NP 完全](docs/results.md#r19c)，[逐例严格小于 408/263](docs/results.md#r19j) | [归约与证书](notes/137_planar_undirected_half_charges.md) · [三种预算与解数](docs/results.md#r19v) · [原始模型](docs/model.md) |
| 松弛与奇偶判定能说明什么？ | 预算反驳和优化的层数不同。奇偶割与种植检测分别依赖明确的模型 | [第 18 章](docs/results.md#r18) · [附录 A](docs/results.md#ra1) · [一般复杂性目标](notes/132_research_frontiers.md#b1) |

这里 R = 1/ε。整数门槛为 r、样本大小为 N 时取 R = N/r。强网从样本中选点，弱网允许在样本外刺穿，对偶网从输入范围中选取成员。

## 按用途阅读

- **引用或复核**　[逐项结果表](docs/results.md)分别标明断言性质和 Lean 对应程度。[形式化对照](lean/analysis/checks/Transversals.md)列出已验证的量词和仍缺的桥接。[复算说明](docs/verification.md)区分有限证书、普遍性论证与自动验证。
- **继续研究**　[17 组研究问题](docs/frontiers.md)分别标出已知界、缺失前提和待做的工作。[问题详表](notes/132_research_frontiers.md)保留全部子问题。[精确算法计划](notes/136_exact_algorithm_plan.md)列出下一轮实验。
- **查原始推导**　[笔记导读](notes/README.md)说明版本替代关系。[主题索引](notes/research_sources.md)收录 957 篇编号笔记。[实验目录](experiments/README.md)给出复算路径和历史工具。
- **看后续研究**　[专著建设与研究计划](docs/monograph-plan.md)将手册九问和项目自列的 17 组方向对应到书中各章。研究记录与已出版结论分开标明。
- **准备分篇与归档**　[分篇范围](paper/README.md)记录论证重叠。[发布边界](docs/publication-scope.md)区分总稿、前期档案和后续工作。[Zenodo v3 构建说明](publications/zenodo/v3/README.md)提供两个编译入口、资料清单和文件摘要。

## 版本与引用

[Zenodo v3，2026-12-15](https://doi.org/10.5281/zenodo.25242533) 收录 291 页主版、440 页完整版和复核资料包。该次发布共用 [86 项声明的页码对照](publications/zenodo/v3/pages.tsv)。[引用格式](docs/citation.md)含 BibTeX 和定理 19.5 的定位示例。

[Zenodo 首版，2026-12-13](https://doi.org/10.5281/zenodo.25147506) 固定了研究快照 `63bdad7`。[系列 DOI](https://doi.org/10.5281/zenodo.25147505) 指向整条版本记录。这里的总稿与新增形式证明在首版之后整理，引用时应给出实际使用的版本、章节和声明名。分篇各自保留题名、作者顺序与发布状态。

本仓包含研究中的材料。早期笔记里的猜想、算例与后来提出的加强版分别保留。开放问题表、论文正文和 Lean 查询清单各自回答不同的问题，条目数不可相加。
