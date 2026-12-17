# 研究笔记怎么读

[学术入口](../README.md) · [786 篇主题索引](research_sources.md) · [总稿断言](../docs/results.md) · [未决方向](../docs/frontiers.md) · [专著建设与研究计划](../docs/monograph-plan.md)

一条编号指向一份研究记录。早期工作可能保留已经改变的猜想、常数、证明尝试和数值实验。引用现有结论前，先查命题对应表，再回到原笔记复核推导。

## 项目原始目标与在研问题

| 位置 | 计数单位 | 读法 |
|---|---|---|
| [笔记 33](33_open_problems_and_next_frontiers_roadmap.md) · [笔记 55](55_research_review_guide.md) | 七个项目目标及其文献来源 | 按原来问题的边界，六项有回答。第七项有高维首项和三维区间，三维精确值尚缺。手册题号另计。 |
| [笔记 132](132_research_frontiers.md) | 17 组在研及待启动方向 | 这一表专门跟踪待解决部分。每组可能列出多个子问题、已有支点和失效路线。 |

笔记 33 的一个项目目标可以通向多个后续问题。笔记 55 对照外部题号，笔记 132 跟踪仍待证明的部分，三者的计数单位不同。

## 本地研究进展

**手册第 2 问的研究进展。** 取 $R=1/\varepsilon$。平面一般凸集的[下界](293_four_direction_indices_in_planar_weak_nets.md)为 $\Omega(R(\log R)^4/(\log\log R)^3)$，[上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md)为 $O(R^{3/2}\log^2(2R))$。三维有[截平面传递](277_slicing_spatial_weak_nets_by_a_plane.md)给出的 $O(R^{5/2}\log^3(2R))$ 上界。在任意固定维数 $d\ge3$ 有[到平面的一步传递](279_planar_transfer_for_weak_nets_in_every_dimension.md) $f_d(R)\le C_d R^{d-2}\log(2R) f_2(C_dR)$。高维有[五维的对数加强](274_an_encoded_mean_in_quadratic_moment_lifts.md)和[六维的二次下界](265_projecting_flat_queries_and_quadratic_moments.md)。

两种共同步幅的[等差列模型](294_optimal_grid_growth_and_bits_for_four_indices.md#models)在横向速度不受限时也已得到紧阶。若每个步向量都有固定比例的不交列覆盖，且步向量数至多是列长的固定次幂，[去掉共同步幅](297_modular_anchors_for_polynomially_many_steps.md#main)仍有紧阶。

若坐标只用 $O(\log R)$ 位，[体积比定理](283_volume_ratios_and_weak_nets_in_fixed_dimension.md)给出 $O_d(R^{d-1}\log^2(2R))$，另有[平面下界的位数分析](294_optimal_grid_growth_and_bits_for_four_indices.md#precision)。若所有坐标都是[同一批实参数的有界次有理函数](302_weak_nets_over_finitely_many_real_parameters.md#main)，参数个数和整数系数位数均为 $R^{o(1)}$，则上界为 $R^{d-1+o(1)}$。允许其中一个坐标完全自由，[按时间分段的行块插值](429_time_slabs_for_the_last_step_of_a_recovery_tree.md#main)给出[平面 $R^{5/4+o(1)}$、固定维数 $R^{d-1+1/4+o(1)}$](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#main)，包括其余坐标均为短有理数的情形。平面不限制横向间距比。

[精确仿射提升](440_sharp_leading_term_for_ordered_affine_lifts.md#main)中，若标号数至多 $q^C$、行长至少 $q$、层内不交且各行在自身层无三点共线，则先令 $q$ 增大再令 $C$ 增大时，最大平均重数的首项为 $C^2/2$。对任意平面坐标，[大弱网的必要条件](443_simultaneous_amplification_in_planar_weak_net_obstructions.md#main)已从[逐个三元组](435_exponential_amplification_in_planar_weak_net_obstructions.md#main)加强到同一批不交稀疏表同时服务几乎所有目标行。能否排除这种共同的指数放大仍开放。另有[任意固定幂次的局部分表](455_small_local_tables_at_every_power_scale.md#main)。若近极值表的局部关联另有[短整数共线表示并满足直线负载条件](460_subpower_seed_exponents_from_auxiliary_incidence_models.md#main)，则每套种子可减至任意固定正幂。一般输入能否这样分组、如何控制实际误差层数仍开放。

[确定性逆定理](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main)给出大弱网对直线交点横坐标的必要条件。若仅对横坐标独立加逆多项式幅度的均匀扰动（初始横坐标在单位区间），则以高概率，对事后任意给定的纵坐标均有[平面上界](361_near_linear_weak_nets_after_horizontal_perturbations.md#main) $O(R\log^4(2R))$。另有[有限精度](363_one_scale_anticoncentration_and_an_exact_grid_obstruction.md#main)和[保留一个坐标自由的高维版本](362_weak_nets_with_one_adversarial_coordinate_after_perturbation.md#main)。

若每个横坐标都是至多 $d=o(\log R/\log\log R)$ 个不同的二的整数次幂之和，纵坐标任意，则[确定性上界](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#main)为 $R^{1+o(1)}$。更一般地，按到直线的距离分档，递归到共线所需的深度满足同一条件即可。对任意平面点表另有[所有原点同时成立的距离档结论](369_uniform_control_of_distance_bins_about_every_origin.md#main)。

对任意平面点表，[前半行的高度恢复](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main)已去掉横坐标的算术限制。后半行仍须控制近共线误差。现有[多点匹配归约](379_reduction_to_linear_matchings_and_separated_directions.md#main)和[折线分区](380_crossings_and_partitions_for_separated_affine_rows.md#cells)，只用三点时要注意[重复同一对点的反例](376_a_quadratic_example_for_matchings_of_affine_errors.md#main)。[共同凸函数的匹配紧阶](392_separated_matchings_on_grids_with_a_common_convex_perturbation.md#sum)和[网格的局部刚性](393_local_projective_rigidity_for_five_slopes_on_four_columns.md#main)需要额外结构。[小表与全局的分离](395_global_obstructions_in_locally_realizable_layered_matchings.md#main)说明单独检查固定规模的子表不足以推出所需界。

在第 2 问中，若平面弱网的 $3/2$ 指数无法降低，则对每个 $1/6<\theta<1/2$，近极值的分层匹配可以[只用 $n^\theta$ 个实参数](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main)生成。借助[中间行穿越计数](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#main)还能在[同一批严格凹链上保留全部三点误差](422_all_chords_on_the_same_long_chains_at_every_rank_exponent.md#main)。[额外的对数加法秩条件](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#rank)可推出幂次改进，一般上界仍待突破。

一般凸集的紧阶仍开放。以上进展尚未纳入两版 PDF。

**手册第 7 问的三维进展。** 设 $I,m$ 分别为实际相交对数和三重交数，$L=\log_2(2+\alpha(n+2))$，$\alpha$ 为反 Ackermann 函数。[双向删点](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main)和[逐格分隔](383_controlling_both_interpolation_meshes_before_coarsening.md#main)给出[零冲突精确分割](384_exact_spatial_cuttings_with_a_logarithm_only_on_true_pairs.md#main) $O(n^2+m+I L)$。当 $I=O((n^2+m)/L)$ 时达到目标阶。另有[迭代对数边界项](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)。无三重交时可把[裂缝与拼接图回路](390_slits_and_the_graph_of_true_folds_without_triple_points.md#main)分开，按[各分支的换面密度](391_cutting_selected_folds_and_charging_each_component_separately.md#main)计费。

在任意冲突门槛下，若[开缝切片的相交团](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#criteria)大小一致有界，则三维切割有 $O(r^2+m(r/n)^3)$ 块。允许大团时还可[筛选原面上的换线](412_support_of_actual_switches_after_degree_and_clique_pruning.md#main)。一般问题仍开放。

第 7 问的竖墙代价取决于要保留的区段。若从原边[拐一次就能到达的每个间隙](445_quadratic_barrier_for_fractional_walls_in_bent_accessible_gaps.md#main)都要封住任意指定的固定正比例，某些无三重交输入仍需 $\Omega(n^2\alpha(n))$ 个四面体。只看原边实际穿过的凸通道，侧向延长可用[线性总片数同时近似两侧](448_linear_relative_clearance_until_the_last_widest_section.md#main)，保留到最后一根最宽竖截线。[收窄尾部的平面紧界](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#main)是 $\Theta(n\alpha(n))$。即使允许[任意排序、固定种方向和遇别边直达即停](453_sharp_cost_of_ordered_crossed_channel_walls_in_any_fixed_number_of_directions.md#main)，在尾部逐列保留正比例仍可迫使 $\Omega(n^2\alpha(n))$ 个四面体。同一输入另有二次自由分割。现在可用[两条出口线](461_two_exit_lines_localize_a_single_arrangement_face.md#main)同时处理直接与侧向换面。[凸窗口](464_opening_slits_by_different_convex_windows_on_each_triangle.md#main)现可处理[任意三重交](467_roof_windows_with_arbitrary_triple_points.md#main)。按室计数时，只需留意[隔开入选横穿的三重交](468_edge_rooms_and_the_triples_that_split_used_folds.md#main)。[同步换扇心](472_a_synchronized_run_bound_for_actual_surface_fillings.md#main)给出省去边界迭代对数的充分条件。一般输入还缺选窗和总费用估计。

**任意冲突门槛。** 在每份截线表中，若能分成固定多组，每组内的相交度数相差至多固定倍数，就有[目标阶切割](290_degree_profiles_and_peeling_for_spatial_cuttings.md#one)。[逐层计费](291_weighting_the_layers_of_a_single_face.md#cost)还允许层数无界而规模集中。[三维例子](292_dense_slice_packets_separating_cutting_certificates.md#result)说明覆盖范围严格超过旧分组判据。一般情形仍开放，这组结果也在两版 PDF 之后。

[合作者材料](../docs/absorption.tsv)已按 `bdcb7db` 固定。[几何问题分项表](../docs/geometry-frontiers.md)给出 C1–C7 的结论和未解边界。[260](260_affine_words_and_fiber_prices.md)、[261](261_moment_preserving_removal_and_shared_covers.md)、[262](262_modular_advantage_and_vertical_orbits.md)分别对应仿射词、保矩舍入与模关联表。[第 3 章](../docs/results.md#r03n)和[第 10 章](../docs/results.md#r10b)已纳入手册第 9、8 问。

[138](138_ball_aperture_and_nested_obstructions.md) 记录 5967cb1 时的阶段检查，复核三维球并给出共同前缀的必要条件。[139](139_handbook47_relative_approximations.md) 区分手册第 9 问的两种计数，[140](140_affine_deletion_inverse.md) 研究删行后能否反推样本结构，[141](141_relative_profiles_and_spectral_inverse.md) 研究多门槛相对近似和球的两端质量，[142](142_spectral_characterization_under_restriction.md)补齐允许取限制后的谱判据。这里是研究记录，尚未改动专著的结论表。

手册第 8 问先读[146 的主证明](146_sharp_ball_approximation_lower_bound.md)，对照[145 的体积定理](145_stein_frame_volume_obstruction.md)与[147 的替代推导](147_ball_lower_bound_cross_checks.md)。[143](143_ball_approximation_and_signed_compression.md) 说明哪些压缩方案等价，[144](144_local_half_mass_equivalence_for_balls.md) 处理半质量局部化。[148](148_ball_discrepancy_on_random_samples.md) 换成随机经验分布，[149](149_radius_palette_dichotomy_for_approximation.md) 限制半径表，[150](150_flatness_inverse_for_halfspace_approximation.md) 给出半空间近似的平直性逆定理。下界针对最坏有限输入，连续面积测度和自由布点另计。该组为书面研究推导，未作全链形式化。

手册第 7 问从[题面、文献和等价条件](151_handbook47_cuttings_and_exact_subdivisions.md)读起。[152](152_local_sampling_without_an_intersection_loss.md) 给出三维抽样递推。[153](153_convex_extensions_with_crossing_chords.md) 的凸扩张允许真实相交，[154](154_sharp_cuttings_under_boundary_avoidance.md) 用一道区间上的两端约束控制长交线被反复切断的次数。在支撑避开其他输入相对边界的父格内得到全部参数的目标上界。在[删去少量标签后只剩稀疏边界例外](155_sparse_boundary_exceptions_and_local_chords.md)时也能达到目标。[抽样切片](162_sampled_slice_zones_and_false_supports.md)把真实交点与虚延长区分开，[可见墙面下界](163_visible_edge_walls_and_segment_envelopes.md)说明只靠重选投影方向仍可能多出反 Ackermann 因子。[三次抽样和空隙次序](166_three_stage_cutting_with_ordered_vertical_gaps.md)把三维一般上界降到只多反 Ackermann 因子，[截线分组](167_colored_slice_criterion_and_local_sums.md)在允许组间稠密交叉时给出新的充分条件。[交点分离](168_separating_slice_vertices_and_interval_duality.md)给出平行隔断的对偶。[有限方向](169_early_stops_with_finitely_many_directions.md)和[有界轮数](172_adaptive_depth_and_local_plane_arrangements.md)会限制提前截停的能力。各固定维数的一般上界见[凸窗内的分轮抽样](170_window_zones_and_successive_sampling.md)，固定轮数的精确结论及不限轮数的 BSP 下界见[高维提升](171_two_round_cuttings_and_grid_obstructions.md)。[一般切割的跨维度传递](173_dimension_transfer_for_unrestricted_cuttings.md)在同一份提升中保住每个冲突门槛上的最优规模。在各维一般情形，[低维截面递推](174_log_squared_cuttings_by_lower_dimensional_zones.md)给出对数平方上界，[标记二维面](175_real_two_faces_and_one_logarithm.md)将其改进为单对数乘反 Ackermann 因子。[调和计数](176_harmonic_envelopes_and_apertures.md)另处理固定观察方向的跨尺度求和。进一步由[伪弦](179_harmonic_zones_of_pseudochords.md)、[整弦的重复计数](180_full_chords_and_visible_endpoints_in_nested_cells.md)与[端点的失效轮次](181_marked_zone_averages_by_endpoint_lifetimes.md)得到[各固定维数的单对数上界](182_single_logarithm_cuttings_in_all_dimensions.md)。

三维的逐尺度估计由[线段支配集](183_dominating_segments_and_single_face_complexity.md)控制单面复杂度，[自由方向的可见边](184_harmonic_single_faces_and_all_visible_edges.md)满足调和上界。[逐尺度超额求和](185_sharp_average_cuttings_and_intermediate_degrees.md)说明只有迭代对数数量级的二进尺度仍可能超出目标。[合并各格的边框](188_unbroken_traces_across_convex_cells.md)去掉同一截线的重复计数，[截段对的覆盖规划](189_prices_for_intercepting_traces.md)给出选取隔断的充分条件。对三维精确分割，[投影边数](190_extrema_and_the_projected_size_of_sliced_cells.md)只需二次项加真交点数。[四角高度填充](193_filling_rectangular_patches_and_exact_cuttings.md)与[边界腔室计数](194_vertices_next_to_boundary_chambers.md)把反 Ackermann 因子降为小于一的固定次幂。一般问题尚未闭合。

[从上界到下界的两条截段](195_pairs_across_an_accessible_planar_gap.md)允许同时放回两个标签计数。复核研究分支 8927910 时，借用 C7 的思路得到[联合秩公式](196_joint_switch_rank_for_affine_slices.md)和[两条切片上的分组恢复](197_rigid_strips_and_two_slice_recovery.md)。这两篇给出对困难输入的结构限制，没有把参数个数当作四面体数。反向用[六张公共面](211_six_triangles_for_visible_affine_calibration.md)可将任何输入[增补为可见换面满秩的输入](212_full_visible_rank_preserves_the_cutting_problem.md)，原来的真实交表和冲突预算均不动。用[鞍面网格](230_a_saddle_grid_with_the_same_vertical_order.md)可以把线性与平方级别的差异集中在[完整满秩表的一个位置](231_one_visible_switch_controls_the_full_quadratic_gap.md)。知道真实相交对数时，[最优值估计的最坏误差](232_sharp_cost_estimation_from_intersections_and_switches.md)恰为平方根级别。沿同一参数路径可见[所有中间量级](233_boundary_contacts_and_all_intermediate_cutting_costs.md)。[有限顶点盒的下界检验](234_finite_boxes_for_real_simplex_cuttings.md)给出实数最优值的单调逼近。去掉互斥要求以后，分数覆盖与有界密度测试等价，还能用第 9 问的相对近似压缩等权表示。合作者在 9354944 给出的相对近似过渡公式还可[改进中间精度和指定覆盖重数的上界](235_relative_crossover_for_multiple_simplex_covers.md)。

第 7 问现可先检查两种规模。[分数覆盖](236_equal_point_tests_for_fractional_simplex_cuttings.md)只需在 $N=\lceil R\log(2+R)\rceil$ 个等权点中找同一合格单形能取到的 $\Omega(\log(2+R))$ 个点。[原题的内点不交分割](237_sparse_log_budget_reduction_for_actual_cuttings.md)则只需处理 $s$ 为二的幂、$n=s\lceil A\log(2+s)\rceil$、$m\le n^d/s$ 的情形。[四面体强网](238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md)和[一份无限输入](239_one_sequence_of_parallel_triangle_obstacles.md)说明命中所有重候选的代价可能高于实际构造分割。

[凸体边界](240_disjoint_simplex_cuttings_along_convex_boundaries.md)可以直接取得首项。三维用[先封棱的多胞体分割](241_sealing_convex_polytope_edges_before_plane_cuttings.md)与[避开输入的凸集](242_convex_witnesses_for_false_plane_intersections.md)排除虚交点，[整数层与细片的例子](243_many_unavoidable_false_triples_for_convex_witnesses.md)说明少数凸集未必够。[保留部分真实三角形](244_local_charging_with_permanent_triangle_barriers.md)与[按实际穿体交线相加](245_disjoint_solids_and_line_stabbing_counts.md)扩大了可处理的范围。[任意维数的凸目标](246_sharp_local_costs_for_convex_targets.md)已有按进入和外部标号分别计数的最坏紧阶，拼接后可能有重叠。[提前截停的墙](247_relative_clearance_along_input_edges.md)可在线性段数内保住任意固定比例的直接净空，墙端外面的体积尚需填充。见[缩短后实际墙片的稳定性](251_stable_clearance_panels_under_two_samples.md)。

[同一条线穿过的凸多边形](252_tangencies_of_disjoint_polygons_on_one_transversal.md)可按支撑直线数计边。由此可[分两次选方向切割](253_cheap_sampled_parents_for_a_second_cutting.md)，再从输入中[依次去掉遮挡](254_repeatedly_exposing_hidden_edge_walls.md)，只对仍可能共同留存的截段收费。[连续折线的动态规划](255_exact_weights_for_continuous_gaps_between_sampled_segments.md)给出[原边到访概率和多项式判据](256_a_polynomial_incidence_test_for_two_stage_cuttings.md)。[鞍面行列构造](257_a_saddle_grid_for_arbitrary_preliminary_walls.md)及[正预算版本](258_positive_budgets_and_the_limit_of_sampled_parent_tests.md)表明，即使先用任意次线性多种平面局部预切，最后坚持对所有活跃边立完整可见墙也可能超出预算。[代数曲面的逆向估计](259_an_inverse_bound_for_algebraic_guards_on_a_saddle.md#inverse)进一步排除了用固定总次数曲面截短这些射线的通用方案。该限制不适用于一般切割。

[全轴多项式的间隔定理](248_width_normalized_switches_on_polynomial_envelopes.md)给出连续查询上稳定换名次数和压缩候选数的紧界。[按首次分歧计数](249_margin_certificates_for_adaptive_navigation.md)把这一点传给实际的平面严格导航，能有很多不同的稳定路径，也能有很长的单条稳定路径。[分段有理函数](250_relative_envelopes_of_piecewise_rational_functions.md)改用相对最小值作为误差，允许单独进入或退出的候选。

对三维每个指定的 $r$，先[处理全部样本原边](198_preparing_the_grid_before_inserting_the_last_triangles.md)，再按[竖列和蓝边](199_weighted_columns_and_boundary_chords.md)计[插回真面后的顶点](200_size_after_reinserting_the_last_triangles.md)。[删样时保留候选](201_survival_of_a_shortened_roof_under_thinning.md)给出[反 Ackermann 因子严格小于一次幂的上界](202_sublinear_power_of_inverse_ackermann_at_every_scale.md)。

进一步让[红切口增长、蓝切口减少](203_one_sided_slits_and_nested_rectangular_grids.md)，[稀疏精确端](204_nested_roofs_for_exact_spatial_subdivisions.md)只多 $1+\log(2+\alpha(n+2))$。[逐层计入末批真面](205_counting_real_planes_between_successive_roofs.md)，[恢复相邻两次分界](206_recovering_a_layer_from_two_ages_of_walls.md)，[每个指定尺度](207_polylogarithmic_in_inverse_ackermann_cuttings.md)的首项余量为反 Ackermann 函数的对数的固定次幂。它比任何正的固定次幂的反 Ackermann 函数增长都慢，仍未压成常数。再将[同一批折线的选择](208_keeping_a_selected_grid_when_last_walls_disappear.md)和[少量边界见证点](209_constant_support_for_actual_layer_tetrahedra.md)合用，[删样不再额外付费](210_three_logarithmic_factors_in_the_sparse_cutting.md)。

**为什么还不能去掉最后的对数。** [局部单调分层](213_satisfied_point_sets_in_monotone_roof_layers.md)与[离线二叉搜索树](214_the_exact_cost_of_layers_from_binary_search_trees.md)代价同阶，[位反转排列](215_bit_reversal_and_the_limit_of_rolling_back_blue_lines.md)在线性多个标记上可迫使对数。放开分层和内点不交要求后，[非平凡的插值下界](216_superlinear_cover_below_a_concave_roof.md)仍能达到[抽象图册的最坏紧阶](217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md)。[允许重叠的四面体覆盖](218_rectangle_covers_and_arbitrary_tetrahedra.md)等价于有限空矩形覆盖，[交替下界](219_search_tree_bounds_for_continuous_caps.md)、[独立矩形](220_independent_rectangles_as_obstructions_to_tetrahedra.md)和[子树区间变化](221_unique_interval_payments_and_changes_of_search_trees.md)约束了两种费用。

**哪些结论已经传回真实输入。** [地形到三角形的转移](222_turning_two_terrains_into_disjoint_triangle_cuttings.md)及[显式坐标](223_explicit_triangle_cuttings_from_interval_covers.md)保留了指定范围内的每个冲突预算。[三维半空间强网与分隔平面](224_affine_separators_from_halfspace_nets_and_obstructed_chords.md)给出[地形填充的逆向证书](225_sharp_cost_between_a_concave_roof_and_a_terrain.md)。进一步[对投影周界作删样](226_thinning_closed_polygons_below_a_fixed_roof.md)，在[共同凹屋面](227_cuttings_for_triangles_on_and_below_a_concave_roof.md)上方和下方分别处理冲突。当上组贴着屋面且下组投影内部两两不交时，手册第 7 问在此输入类上的最坏阶是 [$\Theta(r(1+\log r))$](228_sharp_first_term_for_two_projected_layers.md)。[下方多层重叠](229_full_columns_below_a_roof_and_true_intersections.md)时可按局部真实相交收费。一般情形仍开放，已发布书稿不计入这些新条目。

只要求覆盖部分真交点时，[腔室数对抽样概率的导数](177_partial_cuttings_from_chamber_derivatives.md)给出预算内的切割。这足以推出[单形相交超图的紧阶](178_sharp_zarankiewicz_for_simplex_intersections.md)。若不含每部 $t$ 个标签的完全 $d$ 部子图，最大边数为 $\Theta_d(\min\{n^d,t n^{d-1}\})$。这条应用包含退化输入，全空间切割仍单列。[逐轮保留旧壁](186_covering_almost_all_true_vertices_by_stopping_chambers.md)在 $m/(n^{d-1}K)$ 趋于无穷时把真交点的闭覆盖率推到趋于一，[几乎逐边的大块定理](187_balanced_products_covering_almost_all_intersections.md)给出固定完全多部超图的拷贝数紧阶。

从第 8 问回到检索，[共同球面判据](156_progress_frequencies_and_common_spheres.md)说明哪些固定源点和支撑允许省掉对数。[经验矩与附加列](157_approximate_frames_and_auxiliary_columns.md)给出[同一个数据库内全部距离排名](158_same_database_progress_frequency.md)的下界。换成几组固定查询分布后，[三参数公式](159_query_laws_and_uniform_ball_error.md)确定损失何时重现。[抽样、代表列与连续编码](160_subspaces_columns_and_continuous_encoders.md)给出适用于一般赋范空间的双向判据。这些结论只管近似计数，最少可导航边数问题仍单列。

从命中数到[同一份权重的分块信息下界](161_hitting_entropy_and_disjoint_scale_blocks.md)，可以保住多个门槛各自的独立贡献。[十七组问题的相互检验](164_cross_problem_map.md)列出共享的量、传递的前提和缺口。回到检索，[保住严格导航第一步](165_rank_gaps_on_navigable_graphs.md)确定目标数和排名间隔对所需共同样本的影响。

## 需要换用后续表述的地方

| 早期记录 | 查阅位置 | 关键区别 |
|---|---|---|
| 01–23 的导航与复杂性笔记 | [总稿第 18 章](../paper/geometric-transversals/chapters/18-rank.tex) · [第 19 章](../paper/geometric-transversals/chapters/19-hardness.tex) · [附录 A](../paper/geometric-transversals/chapters/20-parity.tex) | 无预算优化与预算反驳模型不同。平面无向归约以[笔记 137](137_planar_undirected_half_charges.md)的坐标和费用为准。奇偶松弛只覆盖指定模型。 |
| 24–36 的有限对照与几何下界 | [36x](36x_multiscale_triangle_packing.md) · [36z](36z_uniform_eighth_and_shorter_coordinates.md) · [总稿第 9 章](../paper/geometric-transversals/chapters/09-switch.tex) | 双对数阶段、完整对数阶与首项系数各有推导。 |
| 37、38 系列中的 2b 线性尝试 | [阅读顺序](37_fat_ellipse_union_and_strong_nets.md) · [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) · [38jw](38jw_single_ratio_and_exact_finite_extrema.md) | 单一比值可线性。固定正宽区间的原始强网有逆 Ackermann 因子。 |
| 39、43、52、54、57 的有限问题 | [逐例对照](../docs/results.md#x43) | 区分固定点集的精确最优值、所有输入的普遍上界、最大值和指定规模的存在性下界。 |
| 47、58 和三维导航上界 | [总稿第 17 章](../paper/geometric-transversals/chapters/17-depth.tex) · [抽样](../paper/geometric-transversals/chapters/17-record.tex) | 旧证书和缩减辅助点后的证明并存。距离贪心性能、最优覆盖间隙和一般半空间界不能混用。 |
| 74 及固定桶合并 | [129](129_uniform_ellipse_aspect_bound.md) · [130](130_uniform_dual_ellipse_aspect_bound.md) · [131](131_ellipse_aspect_review.md) | 完整可变区间另有书面推导。固定桶 Lean 声明并不覆盖这两条统一公式。 |
| 132–137 | [研究详表](132_research_frontiers.md) · [维数候选](133_dimension_parameter_hardness.md) · [分裂轮数](134_linear_split_rank.md) · [精确归约](135_navigation_transfer.md) · [算法计划](136_exact_algorithm_plan.md) · [平面无向判定](137_planar_undirected_half_charges.md) | 归约、后续加强和实验计划分开复核。有限算例不能认证一般计算复杂性结论。 |

[研读稿](drafts/)保留历史版本。新增笔记沿用现有文件名与锚点，并在[主题索引](research_sources.md)中登记。对将进入稿件的命题，再单独核对范围、证据与引用版本。
