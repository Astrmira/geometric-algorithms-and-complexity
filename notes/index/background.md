# 复核背景与跨专题推导

[笔记导读](../README.md) · [研究沿革](history.md) · [专题表](../research_sources.md) · [结果清单](../../docs/results.md)

## 早期协作材料

[合作者材料](../../docs/absorption.tsv)已按 `bdcb7db` 固定。[几何问题分项表](../../docs/geometry-frontiers.md)给出 C1–C7 的结论和未解边界。[260](../260_affine_words_and_fiber_prices.md)、[261](../261_moment_preserving_removal_and_shared_covers.md)、[262](../262_modular_advantage_and_vertical_orbits.md)分别对应仿射词、保矩舍入与模关联表。[第 3 章](../../docs/results.md#r03n)和[第 10 章](../../docs/results.md#r10b)已纳入手册第 9、8 问。

[138](../138_ball_aperture_and_nested_obstructions.md) 记录 5967cb1 时的阶段检查，复核三维球并给出共同前缀的必要条件。[139](../139_handbook47_relative_approximations.md) 区分手册第 9 问的两种计数，[140](../140_affine_deletion_inverse.md) 研究删行后能否反推样本结构，[141](../141_relative_profiles_and_spectral_inverse.md) 研究多门槛相对近似和球的两端质量，[142](../142_spectral_characterization_under_restriction.md)补齐允许取限制后的谱判据。各阶段结果在现稿中的位置见[证据表](../../docs/results.md)。

## 绝对近似与几何支撑

手册第 8 问先读[146 的主证明](../146_sharp_ball_approximation_lower_bound.md)，对照[145 的体积定理](../145_stein_frame_volume_obstruction.md)与[147 的替代推导](../147_ball_lower_bound_cross_checks.md)。[143](../143_ball_approximation_and_signed_compression.md) 说明哪些压缩方案等价，[144](../144_local_half_mass_equivalence_for_balls.md) 处理半质量局部化。[148](../148_ball_discrepancy_on_random_samples.md) 换成随机经验分布，[149](../149_radius_palette_dichotomy_for_approximation.md) 限制半径表，[150](../150_flatness_inverse_for_halfspace_approximation.md) 给出半空间近似的平直性逆定理。下界针对最坏有限输入，连续面积测度和自由布点另计。该组为书面研究推导，未作全链形式化。

## 包络和自适应导航

[全轴多项式的间隔定理](../248_width_normalized_switches_on_polynomial_envelopes.md)给出连续查询上稳定换名次数和压缩候选数的紧界。[按首次分歧计数](../249_margin_certificates_for_adaptive_navigation.md)把这一点传给实际的平面严格导航，能有很多不同的稳定路径，也能有很长的单条稳定路径。[分段有理函数](../250_relative_envelopes_of_piecewise_rational_functions.md)改用相对最小值作为误差，允许单独进入或退出的候选。

## 从近似计数到检索与覆盖

从第 8 问回到检索，[共同球面判据](../156_progress_frequencies_and_common_spheres.md)说明哪些固定源点和支撑允许省掉对数。[经验矩与附加列](../157_approximate_frames_and_auxiliary_columns.md)给出[同一个数据库内全部距离排名](../158_same_database_progress_frequency.md)的下界。换成几组固定查询分布后，[三参数公式](../159_query_laws_and_uniform_ball_error.md)确定损失何时重现。[抽样、代表列与连续编码](../160_subspaces_columns_and_continuous_encoders.md)给出适用于一般赋范空间的双向判据。这些结论只管近似计数，最少可导航边数问题仍单列。

从命中数到[同一份权重的分块信息下界](../161_hitting_entropy_and_disjoint_scale_blocks.md)，可以保住多个门槛各自的独立贡献。[十七组问题的相互检验](../164_cross_problem_map.md)列出共享的量、传递的前提和缺口。回到检索，[保住严格导航第一步](../165_rank_gaps_on_navigable_graphs.md)确定目标数和排名间隔对所需共同样本的影响。

<a id="earlier"></a>

## 从部分切割到一般证明

这里按工作的先后记录中间结果。后来的[定理 17.4](../../docs/handbook/problem-7.md)覆盖全部固定维数。[第 2 问](../../docs/handbook/problem-2.md)目前仍在比较平面上下界。

**复核与近似**　[合作者增量复核](../138_ball_aperture_and_nested_obstructions.md)最初固定到 5967cb1。后续[针对第 7 问的上游检查](../196_joint_switch_rank_for_affine_slices.md#upstream)固定到 8927910，得到[两切片的恢复条件](../197_rigid_strips_and_two_slice_recovery.md#inverse)和[可见换面满秩的等价限制](../212_full_visible_rank_preserves_the_cutting_problem.md#result)。[第 9 问](../139_handbook47_relative_approximations.md)按手册定义得到反例，直接计数版得到上界。[仿射删行](../140_affine_deletion_inverse.md)、[多门槛](../141_relative_profiles_and_spectral_inverse.md)和[允许取限制的谱判据](../142_spectral_characterization_under_restriction.md)给出第一组逆定理。[第 8 问](../../docs/monograph-plan.md#q8)的书面下界保留整个对数，另得到[从近似代价反推平直性](../150_flatness_inverse_for_halfspace_approximation.md#dichotomy)的二分。

**早期逐尺度估计**　[第 7 问](../../docs/monograph-plan.md#q7)在三维给出[三次抽样上界](../166_three_stage_cutting_with_ordered_vertical_gaps.md#result)，再对[每个指定尺度](../202_sublinear_power_of_inverse_ackermann_at_every_scale.md#result)降低反 Ackermann 因子。[多轮重排](../207_polylogarithmic_in_inverse_ackermann_cuttings.md#result)进一步将它压到该函数的对数的固定次幂。[保留单只四面体](../210_three_logarithmic_factors_in_the_sparse_cutting.md#proof)消除了删样的附加因子。[分组条件](../167_colored_slice_criterion_and_local_sums.md#colors)下达到目标。[同一份输入的逐尺度估计](../185_sharp_average_cuttings_and_intermediate_degrees.md#main)把可能超额的二进尺度数压到迭代对数。

**精确端与部分切割**　三维[精确分割](../193_filling_rectangular_patches_and_exact_cuttings.md#result)在交点数至多二次时把反 Ackermann 因子压到平方根，[一般精确端](../194_vertices_next_to_boundary_chambers.md#exact)得到严格小于一次的幂。进一步[将屋面与底格分开](../309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)，任意密度的精确端达到 $O(n^2(1+\log(2+\alpha(n+2)))+m)$。[分轮抽样](../170_window_zones_and_successive_sampling.md#result)和[平面线段的高维提升](../171_two_round_cuttings_and_grid_obstructions.md#lift)则给出整平面模型的轮次紧阶与限制。[标记二维面](../175_real_two_faces_and_one_logarithm.md#result)与[端点失效](../181_marked_zone_averages_by_endpoint_lifetimes.md#main)把各固定维数的首项缩到[单对数](../182_single_logarithm_cuttings_in_all_dimensions.md#result)。[相交超图](../178_sharp_zarankiewicz_for_simplex_intersections.md#result)的紧阶只依赖[部分切割](../177_partial_cuttings_from_chamber_derivatives.md#result)。[多轮的覆盖率](../186_covering_almost_all_true_vertices_by_stopping_chambers.md#result)进一步导出[几乎逐边的逆定理](../187_balanced_products_covering_almost_all_intersections.md#result)。

**近似计数与导航**　[跨问题表](../164_cross_problem_map.md)把十七组自列问题与这些推导相连。[严格导航的排名间隔](../165_rank_gaps_on_navigable_graphs.md#theorem)给出保住第一步所需的样本紧阶。对[抽象图册](../217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md#result)已确定两参数紧阶。

**局部条件与分数覆盖**　用[半空间强网](../224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#dual)和[闭多边形删样](../226_thinning_closed_polygons_below_a_fixed_roof.md#survive)得到一类[真实三角形在所有尺度的紧阶](../228_sharp_first_term_for_two_projected_layers.md#result)。对[完整可见换面表](../231_one_visible_switch_controls_the_full_quadratic_gap.md#result)，只动一个位置就能用尽[已知相交对数时的全部估计误差](../232_sharp_cost_estimation_from_intersections_and_switches.md#minimax)。用[有限顶点盒](../234_finite_boxes_for_real_simplex_cuttings.md#result)和[相对近似](../234_finite_boxes_for_real_simplex_cuttings.md#relative)把第 7 问的分数覆盖接回第 9 问，结合 9354944 的[单门槛估计](../235_relative_crossover_for_multiple_simplex_covers.md#result)控制指定覆盖重数。第 7 问已[缩到固定对数预算](../237_sparse_log_budget_reduction_for_actual_cuttings.md#result)，[局部凸目标](../246_sharp_local_costs_for_convex_targets.md#main)及[曲线上的首次分歧](../249_margin_certificates_for_adaptive_navigation.md#first)有匹配例。[余题按可传递的结论重排](../164_cross_problem_map.md#remaining)。

**统一证明**　第 7 问的三维、四维和五维证明见 [1154](../1154_the_handbook_cutting_bound_for_triangles_in_three_dimensions.md#main)、[1165](../1165_the_handbook_cutting_bound_for_tetrahedra_in_four_dimensions.md#main)、[1189](../1189_the_handbook_cutting_bound_for_four_simplices_in_five_dimensions.md#main)，其后得到[任意固定维数的统一证明](../1232_the_simplex_cutting_bound_in_every_fixed_dimension_by_alternating_two_refinements.md#main)，当时第 2 问开始研究平面下界。研究记录与已发布书稿分开维护。
