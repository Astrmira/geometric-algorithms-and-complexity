# 第 2 问　一般凸集的弱网

[接手与复核](weak-nets/README.md) · [手册九问](README.md) · [English](problem-2.en.md) · [第 6 章导读](../../paper/geometric-transversals/README.md) · [当前断言](../results.md#r06p) · [研究规划](../monograph-plan.md#q2)

给定有限点集，用任意位置的点刺中包含至少 $1/R$ 比例输入点的每个凸集。记平面所需点数的最坏值为 $f_2(R)$。**一般紧阶仍开放。**

## 平面已知界

**v5 的[定理 6.3](../results.md#r06p)。** 取 $R=1/\varepsilon$，$X=\log_2\log_2 R$。对充分大的 $R$，
$$
 G(R)=\frac{(\log_2 R)^4}{X^\beta(\ln X)^\xi},\qquad
 R G(R)\ll f_2(R)\ll\frac{R^{3/2}}{\sqrt{\ln R}}.
$$
其中 $\beta\approx1.94007526$，$\xi\approx3.88886508$。[下界](../../notes/1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main)来自多组方向共用数位的构造，[上界](../../notes/1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)适用于任意平面有限支撑概率。[2022](../../notes/2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md#main) 的一张有理可行表给出 $3.8888650793441<\xi<3.8888650793443$，其最优性未知。

**后续下界。** [2097](../../notes/2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#main) 用一个末层奇偶词替此前每个前缀节省平方位置。在上式的下界与相应整数方格结论中，保持 $\beta=\beta_G$ 不变，可取
$$
                  3.888861240964498<\xi_0<3.888861240964500 .
$$
[2094](../../notes/2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md#s2) 给出临界点所需的薄层和同余误差估计。[2093](../../notes/2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md#s3) 与 [2097](../../notes/2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的最优性只针对各自定义的前缀预算。一般上下界的主幂仍为一与 $3/2$。

**下界构造的四个位置。** 在 [1742](../../notes/1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 的表中，每条记录有 $M$ 个平移，每个原位和移后位有至多 $K$ 个值。若 $\log K/\log M\to1$，则[记录数至多](../../notes/2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) $M^{7/4+o(1)}$，且[整数构造](../../notes/2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main)能达到这一主幂。允许任意 $K$ 时，[分段矩界](../../notes/2057_moment_bounds_for_four_positions_and_the_entropy_of_the_shift.md#main)和[近等号条件](../../notes/2058_entropy_and_conditional_independence_near_thirteen_eighths.md#main)尚未把一般的 $13/8$ 提高。这些是对构造效率的限制。

## 判断主幂的共同条件

[命题 6.4](../results.md#r06dp)用半平面深度比较装填和刺点数。[定理 6.8](../results.md#r06dx)给出主幂的双向判据。对 $1<q\le3/2$，记 $h=q/(q-1)$。上极限指数至少为 $q$，当且仅当沿某个 $m\to\infty$ 的序列，能在 $m^{h+o(1)}$ 个点上排出同量级的严格凹链，每行长度和每点度数均为 $m^{1+o(1)}$，任一位置对各行的闭半平面深度之和至多为 $m^{1+o(1)}$。[带次序条件的加强版](../../notes/1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main)另给出共点处的斜率分离。

在 $q=3/2$ 处，要判定的是约 $m^3$ 个点与约 $m^3$ 行能否同时满足这些条件。构造出相应的表可抬高下界。排除端点 $q=3/2$ 的全部此类序列就足以降低上界的主幂。端点还可用[顶点不重复且内部有公共点的三角形](weak-nets/README.md#decision)检验。[整数时刻受限的方向族](../../notes/1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main)和[首次弯曲前的系数秩](../../notes/1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md#main)给出两类构造所受的限制，均未排除一般表。

**逐阶生成凹链。** [1921](../../notes/1921_recovering_the_velocities_of_neighboring_lines_from_common_projections.md#project) 把两侧的一阶运动画成相交直线，改变投影就能读出邻行的速度。[1922](../../notes/1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#main) 允许各行在不同时间停止，[1923](../../notes/1923_feeding_slopes_back_to_the_sites_over_many_rounds.md#main) 可以把读出的斜率反复传回每个点。[1924](../../notes/1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#multiply) 逐轮乘上横向伸缩因子。[1925](../../notes/1925_how_early_the_horizontal_coordinates_must_depart_from_affine_motion.md#main) 因而只要检查弯曲以前开头的一段。在精确级数模型内，若一行在 $n$ 阶弯曲，取 $R=(1-\epsilon)\log\log m/\log\log\log m$，哪怕每行独立保留最有利的子集，要求横向系数直到 $\lfloor n/R\rfloor$ 阶都关于基准横坐标仿射，就要损失固定幂的关联。斜率晚变时还可缩短这段。

**平面上界缺少哪一步。** [1818](../../notes/1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 把主幂达到 $3/2$ 化为有序凹链表的存在问题。[1892](../../notes/1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#power) 排除了其中一大部分关联可以同时微移到精确直线上的情形。[2020](../../notes/2020_unscaled_projective_tangent_stiffness_on_bent_drawings_and_banana_depth_overlap.md#main) 控制近似画法的低奇异空间。[2021](../../notes/2021_concave_steiner_squaring_chains_and_bounded_degree_menelaus_slope_locking.md#main) 的稀疏投影平方链说明一个正则方阵也可能产生极小的非零读数。一般平面上下界的主幂仍为 $1$ 与 $3/2$。三维及更高维的结果不作为平面证明的前提。

**插值与数值秩。** [2018](../../notes/2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) 同时处理短横坐标表的局部跨度和最低点度。[2019](../../notes/2019_pigeonhole_spectral_gaps_jacobi_torsion_cancellation_and_bohr_rational_locking.md#main) 给出全门槛密度下的快速传播及整数逼近限制。对有界长度且点对不重用的表，[2042](../../notes/2042_zero_trickle_one_dimensional_bootstrap_universal_planar_stiffness_and_slope_collapse.md#main) 从少量种子恢复全部固定横坐标上的纵向数据。若每个标号均有足够多横截方程对，[2044](../../notes/2044_one_hop_hilbert_schmidt_planar_stiffness_multiscale_ring_whitening_and_tail_manifolds.md#main) 给出二维变量的数值秩界。未选方程的相容性仍需证明。

**短横坐标的 $5/4$ 端点。** [1927](../../notes/1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#main)、[1928](../../notes/1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) 在两点可以激活整行、满足带权分散的表上，用行长的四次方计算种子。[1929](../../notes/1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 假定横坐标有短表示、横距比的对数为亚幂，并且上界 $5/4$ 达到。此时早段从 $m^{1+\epsilon}$ 条行出发，覆盖固定比例所需的最少轮数为 $\log_2(1/\epsilon)+O(1)$，见 [1931](../../notes/1931_a_power_cost_for_using_only_a_few_addresses_per_point.md#sample)、[1932](../../notes/1932_the_number_of_interpolation_rounds_up_to_an_additive_constant.md#main)。[1926](../../notes/1926_layerwise_recovery_from_actual_readings_by_counting_integer_sums.md#rescale)、[1930](../../notes/1930_subpower_many_measured_chord_gaps_recover_a_whole_layer.md#main) 还把后段每层的全部三点弦高归结到本层亚幂个实测值。没有证明这个端点能达到。

**孤立的配对。** 若上极限主幂达到 $3/2$，早段中大多数相邻横距即使对每行另给少数实数单位，也不能是它们的短有理倍数。[2071](../../notes/2071_matching_gradients_from_cuts_and_closed_six_step_walks.md#main) 用配对差分和六步闭路控制自由度，[2072](../../notes/2072_simultaneous_trimming_of_sparse_cuts_and_large_pair_leverages.md#cramer) 只保留少数代表差。[2073](../../notes/2073_preserving_matchings_in_cuts_and_propagating_slope_only_readings.md#slope) 从斜率得到矛盾。[2074](../../notes/2074_a_power_saving_for_isolated_short_multiples_among_consecutive_gaps.md#main) 给出精确的位长、数域和误差限制。仍未推出一般主幂下降。

**一组未知数只有一个时。** 假设平面上极限主幂为 $3/2$。在相应早段，读数允许使用中心的两个真实坐标、私表的一个实数及少数公共实数，遵守 [2051](../../notes/2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#main) 的公式与精度预算。若每行只有 $m^{1/2-\delta}$ 个地址，或同时要求两向读取而每处只有 $m^{2/3-\delta}$ 个地址，成功的关联数均有固定幂损失。[2052](../../notes/2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#main) 允许按序分段后另给参数。[2053](../../notes/2053_a_uniform_degree_allowance_for_matrix_products_with_repeated_resets.md#gaps) 将其用于相邻间距比和分式线性递推。这些必要条件没有改变一般平面的主幂区间。

**一般实坐标的树形检验。** [1933](../../notes/1933_two_neighbor_generation_from_groups_below_two_thirds.md#main)、[1934](../../notes/1934_a_sharp_group_threshold_on_an_integer_incidence_graph.md#main) 给出两邻居生成的分组门槛，在平衡图上精确到主幂。若一般主幂为 $3/2$，给每组固定个任意实数，按 [1935](../../notes/1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) 的预算想读到几乎完整主幂，公共表读两坐标需要至少 $m^{2-o(1)}$ 组，逐中心读邻居一个坐标需要至少 $m^{1/3-o(1)}$ 组。允许每次改用不同短整式。[1936](../../notes/1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) 至 [1938](../../notes/1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) 给出森林中所选坐标同时避开这种方程的充要条件。环上的结果见 [1959](../../notes/1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main)。

**闭路面积。** [1939](../../notes/1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) 用接触平面上的两个三阶微分判定哪些多项式沿闭路自动抵消。若一般主幂为 $3/2$，[1940](../../notes/1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#gradient)、[1941](../../notes/1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 用三个参照点排除其他权的逐边短补偿。[1942](../../notes/1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) 得出一种允许逐路换式的闭路结论。固定起点和偶数 $l\ge8$，长度 $l$ 的闭游走中，能以短方程逼近两倍有向面积的至多 $m^{l-3-\sigma}$ 条。六步有 $m^{3+o(1)}$ 条原路返回，不能作相同断言。[1943](../../notes/1943_an_eighth_moment_saving_for_polynomial_phases_on_incidence_matrices.md#main) 据此控制带面积相位的关联矩阵。仍未排除全部临界表。

**联合检验。** [1944](../../notes/1944_controlled_charts_and_values_at_small_gradients.md#critical) 在一条选出的代数曲线上控制小梯度处的值。[1945](../../notes/1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#main) 允许各记录另选近似集合，[1946](../../notes/1946_from_scalar_projections_to_joint_polynomial_tests_for_independent_sums.md#main) 由各方向的投影推出独立和对多元整式的检验。[1947](../../notes/1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#main) 在同一个主幂假设下将其用于闭路。以三次权为例，长至少三十六步的闭游走中，同时对五个交错和满足逐路短多项式关系的条数有幂次节省。

**两端的附加标记。** 假设主幂为 $3/2$。若知道一面旗的坐标和一端标记就能用局部稳定、可逆的短公式读出另一端，[1954](../../notes/1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) 证明可保留 $m^{4-o(1)}$ 面旗，只用固定个公共实参数和各端自己的坐标读出标记。每面旗可以有不同公式。证明用到三阶导数界。[1955](../../notes/1955_changing_the_polynomial_on_every_flag_with_arbitrary_vertex_potentials.md#main) 因而能在 [1941](../../notes/1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 的两端任意实势问题中让非常数项也逐旗改变，次数、系数和非退化条件见定理。尚未证明一般临界表必有这种传递。

**八步起的闭游走。** 在主幂 $3/2$ 的同一假设下，[1956](../../notes/1956_stable_inverse_branches_from_two_approximate_readings.md#inverse)、[1957](../../notes/1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md#main) 将两端各一个实数合起来检验。[1958](../../notes/1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#main) 对七步游走排除少数起止标号后，可在固定两端时检验五个自由坐标。[1959](../../notes/1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 由此得到全图计数。固定偶数 $l\ge8$，$m^{l+o(1)}$ 条闭游走中，即使**每条路另选一个短多项式**，全部 $l$ 个点坐标联合满足非零式小残差检验的也至多 $m^{l-\sigma}$ 条。六步时原路返回已达完整主幂。无回退六圈仍待研究。[1960](../../notes/1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#certificate) 确定二至十二次多项式权全部交错和的最短联合检验长度。三次的五个读数从八步起，四次的十二个读数从十二步起。这里没有改变一般弱网的上下界主幂。

**三步路两端的私表。** 若主幂为 $3/2$，[1961](../../notes/1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#main) 控制固定两端后的长路读数。[1962](../../notes/1962_one_private_real_per_end_and_a_new_formula_on_every_three_step_path.md#main) 据此证明，给定三步路 $p-i-q-j$ 的两端坐标，允许从 $p,j$ 各自的表中各查一个任意实数，再逐路另选短公式，能预测 $s_i$ 的仍至多 $m^{6-\sigma}$ 条。误差与表长条件见该文。[1963](../../notes/1963_attaching_long_paths_repeatedly_at_old_internal_vertices.md#main) 允许反复把长路接到旧图的内部顶点。[1964](../../notes/1964_four_exceptions_to_the_coordinate_capacity_rule_on_even_cycles.md#main) 给出长度至少八的偶环上点、行混合选坐标的充要条件。除了树上已有的边分配条件，恰好还要排除四种整环统一选法。

**检验长度与维数。** [1965](../../notes/1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#main)、[1966](../../notes/1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#main) 证明一个不依赖弱网主幂的秩定理。给 $r$ 个模点函数和行函数独立的多项式权，开链对 $t$ 个内部点的导数矩阵在一般位置有秩 $\min(2t,r)$，仅在 $2t=r$ 时允许少一。回到主幂 $3/2$ 的假设，[1967](../../notes/1967_joint_polynomial_tests_for_fixed_ends_within_fourteen_steps_of_dimension.md#main)、[1968](../../notes/1968_fresh_polynomial_weights_of_growing_degree_on_each_walk.md#main) 给出逐路另选 $r$ 个权的联合检验。全图闭游走从偶数 $l\ge\max(8,2\lfloor r/2\rfloor+6)$ 起足够，任意指定两端时 $l\ge 2\lfloor r/2\rfloor+14$ 足够。$r$ 固定，权的次数在给定的系数与独立性限制下可以增长。

在端点表上，[1833](../../notes/1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#main) 把早段近似吻合的 $b$ 次斜率多项式传到真实后段弦，归一化弓高比有 $(b+1)^2$ 个自由度。[1834](../../notes/1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#main) 将分离的实、复画法送到同一三次型的精确极大轨道。[1835](../../notes/1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main) 给出相对均匀旗标的条件矩二分。[1837](../../notes/1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) 已将平衡无原子复旗标极限分成实均匀与复均匀两型。[1839](../../notes/1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md#main) 给出所有复画法共用的短交比表。[1841](../../notes/1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#main) 在逆幂投影精度下把画法计数的对数降至谱维数的 $3/8+o(1)$ 次幂。[1844](../../notes/1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#main) 只用已有的趋零投影误差，将画法数的子幂界归结到图上一个正谱区间的平方和估计。该估计和大族三角形的公共内部点问题仍待解决。

[1853](../../notes/1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) 在同一张临界子图上对全部精确复画法给出 $m^{o(1)}$ 的绝对对数高度，允许密度为 $m^{-o(1)}$。[1854](../../notes/1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 得到主幂达到 $3/2$ 的必要条件。早段任意 $m^{4-o(1)}$ 面旗若能以点位误差 $h/m^3$ 精确拟合，标架归一后的共同域次数就必须至少为 $m^{1-o(1)}$，这里 $h$ 是后段的最小高度。低次数精确画法平衡后在极限中与实际早段独立。下文的碰撞估计给出了矛盾所需的域次数上界。

[1862](../../notes/1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 和 [1863](../../notes/1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) 把实画法的独立性推进到多项式精度。在选定的早段子图上，取实际表和固定多份两两不等价的低次数精确实画法，按各自平衡坐标读半径 $m^{-a_j}$ 的旗标格，令 $D=\min(1,\sum a_j)$。在任意 $m^{4-o(1)}$ 面保留旗上，联合熵为 $(4D+o(1))\log m$，给定点或行后均为 $(D+o(1))\log m$。 [1867](../../notes/1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#fields) 也允许同时读取任意固定多处实嵌入和非实共轭对，实处计 $a_j$，非实对计 $2a_j$。

[1870](../../notes/1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) 把临界图的复画法数和共同域次数压到 $m^{o(1)}$，适用于对数损失 $F\le c L\log\log L/\log L$，$L=\log m$。[1872](../../notes/1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 说明实际早段点微移后，任意重选复直线所能实现的精确关联数，在 $N,J=m^{3+o(1)}$ 时至多为 $(NJ)^{2/3}\exp(-cL\log\log L/\log L)$。原早段只保证 $F=o(L)$ 且允许非零误差。

[1875](../../notes/1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#main) 至 [1876](../../notes/1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#main) 给出逐行逆定理。若两份精确复画法在各条长线上分别满足次数均值至多 $c\Delta^2\sqrt M$ 的代数关系，则有一个射影变换同时匹配大块对应。固定密度下次数指数最优。[1878](../../notes/1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md#main) 把统一高度和域次数推广到无实表示假设的不平衡复图。

**只检查一个小块的次序。** 在主幂达到 $3/2$ 的假设下，[1882](../../notes/1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) 给出大小 $m^{o(1)}$ 的早段子表。仅要求在子表上有保序的精确单射实画法，若存在就要求数域次数至少 $m^{1-o(1)}$。子表之外只通过连线、求交生成近似点，无需其余旗精确关联。结合下文的域次数上界，这排除了该块内的保序精确实现。

**实际小块的算术障碍。** 在同一主幂假设下，[1883](../../notes/1883_alternating_unbalanced_cuts_and_the_degree_of_binary_generation.md#main)–[1884](../../notes/1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) 只作连线、求交和行列式，用小块的真实坐标产生 $m^{1-o(1)}$ 个逐项翻倍的低次整多项式读数。[1885](../../notes/1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#matrix)–[1886](../../notes/1886_rank_and_flatness_obstructions_for_approximate_integer_relations.md#flat) 据此排除低成本的共同近似特征向量和低次消元的过早稳定。还需判定足够简单的表示是否必然存在。

**全部临界密度下的画法数与精确关联。** [1887](../../notes/1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#strips)–[1889](../../notes/1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#main) 将普通格碰撞控制在 $m^{-3a-\epsilon}$。[1890](../../notes/1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#cross) 用横向的两组线分离格副本。[1891](../../notes/1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#main) 由此在任意 $F=o(\log m)$ 下将临界图的复画法数、域次数和近似覆盖数同时压到 $m^{o(1)}$。若主幂达到 $3/2$，[1892](../../notes/1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#power) 排除在 $h/m^3$ 误差内同时精确化 $m^{4-o(1)}$ 面早段旗，任意重选 $m^{3+o(1)}$ 条复线也有固定幂损失。[小块结论](../../notes/1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders) 还排除了保序单射实画法。这些结论没有将非零误差的窄带变成精确关联，弱网主幂仍未定。

**固定个参数时可以同时精确化。** [1893](../../notes/1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) 用重复组交点与整行插值从常数个起点读出大量标号。[1894](../../notes/1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的消元精度与子句数无关。[1895](../../notes/1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) 据此排除以固定个实参数将早段任一侧 $m^{2+\epsilon}$ 个标号读到 $e^{-m^\delta}$ 精度的低复杂度公式。[1896](../../notes/1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root)–[1898](../../notes/1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#main) 推出在 $3/2$ 假设下，同行横坐标或共点斜率的任意定长元组，满足短整数关系的比例至多为 $m^{-\sigma}$。可逐元组换方程，逐行换实参数。这里 $\delta>0$ 任意固定，精度与实际后段最小宽度无关。一般构型中是否必有足够多这样的关系仍未知。

**从六步闭游走到多项式精度。** [1899](../../notes/1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#split) 按斜率差选分段长度，归一化关联矩阵的六次奇异值矩至多 $O(|E|m^{-4}\log^3(2m))$，这里使用早段的间距和共度界。[1900](../../notes/1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 选出一张子图，从任意 $m^{2+\epsilon}$ 个同侧标号经三轮两邻居运算到达对侧 $m^{3-o(1)}$ 个标号。[1901](../../notes/1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 因而可在固定次数、系数为多项式大小时，将上段所有检验的精度放宽到 $m^{-C}$。仍需强迫关系出现。

**候选数与代数恢复。** 给每条末行 $j$ 的坐标加上一个任意实数，每个起点 $p$ 选择独立的有限输出实半代数公式，询问 $p\to i\to q\to j$ 的中间斜率。对任意固定 $\epsilon>0$，即使只求 $m^{-\epsilon}$ 精度，低复杂度读数至多命中 $m^{6-\sigma}$ 条路，[1906](../../notes/1906_one_more_real_at_the_terminal_line_cannot_recover_the_intermediate_slope.md#main) 还允许多张表。证明用[共用末行的两路检验](../../notes/1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main)，并可[同时检验二退化图](../../notes/1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#main)。这个限制也适用于符合间距的精确例子。

**三步路的信息量。** 真实早段满足更窄的带宽 $m^{-2}$。[1916](../../notes/1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) 将六次矩的对数损失降至一次，并单列小特征值。[1917](../../notes/1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#main) 允许每个起点任意给邻行分小类。要猜中 $m^{6-o(1)}$ 条路的第一步所属类，末端分组数及猜测表近似秩都须至少 $m^{3-o(1)}$。[1918](../../notes/1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#main) 只要求恢复一个斜率，允许末端存任意固定个实数。[1919](../../notes/1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#main) 把同时检验扩展到任意固定简单二部图。[1920](../../notes/1920_the_information_cost_of_predicting_a_fraction_of_first_steps_from_the_terminals.md#main) 在任意长度的独立路径串上确定了单向传送末端信息与平均命中比例的首项关系。仍需利用实际弯曲条件。

**所有超线性幂次的多尺度限制。** [1910](../../notes/1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#power) 在真实有序行中用两套错开的二进网格记录 $y_p-s_i x_p$ 或行外割线斜率，允许逐行扣掉任意公共向量。若 $q>1$ 可达，$a=q/(q-1)$，则在每个点任选一批次数 $O_a(\log^4 m)$ 求值秩至多 $m^{1-\sigma}$ 的读数，合计至多选到 $m^{a+1-\sigma/2+o(1)}$ 次出现。证明用[两端首次分开的秩界](../../notes/1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main)，还可用于[两次查询的分块解码](../../notes/1908_two_queries_to_vector_symbols_with_the_entire_suffix_known.md#main)和[只交换两个符号的构造](../../notes/1909_the_cost_of_two_symbol_switches_with_pair_dependent_directions.md#main)。目前没有一般输入的相反秩界。

**普通矩阵秩和相位。** [1911](../../notes/1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main) 用正交投影和逐点行列式把检验次数降到固定常数。若临界幂次可达，每点独立保留能在 $m^{-44}$ 误差内用 $m^{1/32}$ 维仿射空间表示的二进读数，合计至多有 $m^{4-2/15+o(1)}$ 次出现，见 [1912](../../notes/1912_a_power_lower_bound_on_ordinary_approximation_ranks_for_actual_rows.md#main)。[1913](../../notes/1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md#main) 允许读到分开时就停止。[1914](../../notes/1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md#main) 的平方根紧主幂只针对抽象读数模型。[1915](../../notes/1915_the_cost_of_local_polynomials_for_several_frequencies_with_arbitrary_row_phases.md#main) 将相应的次数下界用于横坐标和斜率的振荡矩阵，允许每行在每个频率任选相位。

## 其他维数和受限模型

**研究稿的一般界。** [2023](../../notes/2023_single_logarithm_upper_bounds_for_unrestricted_weak_nets_in_dimensions_four_and_five.md#main) 给出 $d=4,5$ 时的 $O_d(R^{d-1}\log(2R))$ 上界。[2026](../../notes/2026_a_general_dimension_minus_three_upper_exponent_from_dimension_twenty_six.md#main) 在错位时计入左段各链的末项，对 $d\ge26$、任意固定 $\alpha>0$ 得到
$$
                    f_d(R)=O_{d,\alpha}(R^{d-\lfloor(d+25)/17\rfloor+\alpha}).
$$
第 26、43、60 维对应的上界主幂为 23、39、55。[2024](../../notes/2024_variational_and_farkas_obstructions_isolating_subexponential_overhead_in_dimension_three.md#main) 研究三维中的一类递归。[2025](../../notes/2025_homogeneous_resultant_counterexamples_and_hyperbolic_cross_decoupling_at_one_endpoint.md#main)、[2027](../../notes/2027_irreducibility_of_elimination_matrix_parameters_in_two_endpoint_resultants.md#main)、[2028](../../notes/2028_all_order_derivative_swamping_for_twisted_cubics_and_projective_duality_on_triple_gaps.md#main) 检查斜率与横移的乘积、消元时的恒等式及空间曲线上的抵消。

**五维的辅助计数。** [2045](../../notes/2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main) 对两种枢轴都构造六标号的二次多行。[2046](../../notes/2046_induced_color_counts_on_h_slots_and_two_overlapping_covers.md#main)、[2047](../../notes/2047_a_seven_slot_power_saving_for_fixed_projected_columns.md#main) 在固定投影列等条件下给出七标号起的 $O(M^{29/15})$。一般秩四表的次二次计数仍未解决。

**非线性端点的斜率条件。** [2015](../../notes/2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) 用外层邻域的实际宽度，同时控制内层像集在预选基中的各项。[2016](../../notes/2016_bounding_normal_displacement_on_long_translations_by_two_endpoint_derivatives.md#main) 将长距离平移的混合项和纯水平项分别缩放。[2017](../../notes/2017_a_projected_slope_at_one_endpoint_for_nonlinear_weak_net_tests.md#main) 据此给出一个充分条件。若预选的投影斜率在任一端点的误差乘整个横向范围足够小，最后的编码无需移动参数。[两个斜率检验](../../notes/2017_a_projected_slope_at_one_endpoint_for_nonlinear_weak_net_tests.md#slope) 同时失效的情形仍待处理。此前的一般上界见 [2008](../../notes/2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#main)。

**对数微分与共同中心。** [2009](../../notes/2009_bounded_logarithmic_differentials_recover_one_scale_from_others.md#main) 允许已有读数的微分贡献与新读数同阶。[2010](../../notes/2010_reading_cones_control_the_differentials_of_all_tests.md#main)、[2011](../../notes/2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#main) 使消元矩阵也能变化。[2012](../../notes/2012_large_independent_variations_after_fixing_one_row_of_the_elimination_matrix.md#main) 给出只固定一行系数以后仍未读到尺度的必要条件。若两个端点都关于未知量仿射，[2013](../../notes/2013_a_common_center_when_both_endpoints_are_affine_in_the_unknowns.md#main) 的最后编码无需移动参数。[2014](../../notes/2014_a_common_vector_estimate_in_a_preselected_basis_by_ordered_derivatives.md#main) 对有理向量给出一套预选中心和基，每个线性形式上的误差由至多输出维数阶的有序导数控制。这些局部结果和下方的一般上界分开使用。

**同一批锚点可以换列。** [2008](../../notes/2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#main) 证明对固定 $d\ge30$ 和任意 $\alpha>0$，
$$
              f_d(R)=O_{d,\alpha}\big(R^{d-\lfloor(d+21)/17\rfloor+\alpha}\big).
$$
[2007](../../notes/2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#main) 分别选控制曲率和消去坐标的插值列，使后一种插值可以用尽工作组两侧的可用位置。在第 30、47、64 维，上界主幂分别至多为 27、43、59。

**每二十五维再省一。** [2006](../../notes/2006_one_more_unit_off_the_upper_exponent_for_every_twenty_five_dimensions.md#main) 对固定 $d\ge42$ 及任意 $\alpha>0$ 给出
$$
              f_d(R)=O_{d,\alpha}\big(R^{d-\lfloor(d+33)/25\rfloor+\alpha}\big).
$$
[2004](../../notes/2004_additive_relations_between_products_of_projected_rows.md#triangulate) 把曲率乘积的近似关系提升为有理向量的加法关系，数三角剖分的边中点。[2005](../../notes/2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) 在共线时用未读比值插入一行，或在同一空间中同时数投影行和乘积。发生错位时，超过曲率门槛的方向数可以限制到投影齐次维数的一半向上取整。

**从六十一维起的改进。** [2003](../../notes/2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#main) 证明对固定 $d\ge61$ 及任意 $\alpha>0$，
$$
             f_d(R)=O_{d,\alpha}\big(R^{d-\lfloor(d+50)/37\rfloor+\alpha}\big).
$$
[2001](../../notes/2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof) 只需控制第二个物理方向的偏导，[2002](../../notes/2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#origin) 用一个辅助组给出斜率平移。两个方向都不再进入编码。处理任意一对未读行时也无需相邻假设。

**原来的固定比例上界。** [2000](../../notes/2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#main) 证明对固定 $d\ge106$ 及任意 $\alpha>0$，
$$
             f_d(R)=O_{d,\alpha}\big(R^{d-\lfloor(d+5)/37\rfloor+\alpha}\big).
$$
[1995](../../notes/1995_two_basis_choices_for_second_variations_of_anchor_equations.md#twice) 两次取微分的基，[1996](../../notes/1996_a_dimension_bound_for_products_from_the_curvature.md#main) 证明曲率乘积必须同时落在维数受限的函数空间内，达到指定尺度的方向数满足 $3s\le2m+1$。[1997](../../notes/1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 在两种锚点安排中选保留维数较多的一种。[1998](../../notes/1998_estimating_slope_and_intercept_with_the_same_variation_body.md#slope) 先估斜率再估截距，[1999](../../notes/1999_removing_code_coordinates_paid_for_by_anchor_values.md#code) 用移动编码补齐局部二分中相邻缺口的尺度。与取整超平面下界仍有主幂差距。

**四份投影允许任意实数间距。** 在四份单调坐标的速度乘积与商控制弦高时，[2083](../../notes/2083_shared_separators_and_many_rank_cuts_opposite_a_gap.md#main) 至 [2085](../../notes/2085_four_projection_packing_for_arbitrary_real_gaps_by_rank_cuts.md#main) 用秩切口证明深度装填至多 $O(R\log^4(2R)(\log\log(4R))^4)$，实际横截至多 $O(R\log^5(2R)(\log\log(4R))^5)$。[2086](../../notes/2086_the_logarithmic_power_of_packing_on_quadratic_four_index_projections.md#main) 将现有稀疏时刻下界纳入，确定模型内深度装填的对数主幂为四。一般凸集的上界不随之改变。

**不共用方向时的一条紧界。** 对由四份坐标的速度乘积与商控制弦高的行，若取点时刻充分分散，[2081](../../notes/2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#main) 和 [2082](../../notes/2082_sharp_packing_with_four_projections_and_spread_real_times.md#main) 证明深度装填代价至多 $O(R\log^4(2R)/(\log\log(4R))^3)$，四指标构造给出相符下界。此项紧界限于该模型及装填代价。[2078](../../notes/2078_charging_reciprocal_mass_in_coordinate_boxes_up_to_three_projections.md#main) 至 [2080](../../notes/2080_dyadic_ratio_transitions_and_reflection_orbits_on_a_hyperbola.md#main) 另在任意时刻下确定两份常见方向速度比的二进档数主幂。

**不规则取点也有近线性界的一种情形。** 每个源方向有不交的至少 $q$ 项的行覆盖固定比例的点，时刻从该方向一张 $O(q)$ 项的任意实数表各自选取。[2077](../../notes/2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#holes) 证明两样本能以固定正概率交换时刻。[2075](../../notes/2075_signed_sums_from_posterior_ranks_of_translated_probability_laws.md#main) 和 [2076](../../notes/2076_subpower_integer_representations_from_sum_preserving_exchanges.md#main) 用条件熵把所有这些方向压到 $\exp(O(\sqrt{\log N}))$ 个共同生成元。[2077 第 3 节](../../notes/2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#net) 对逐点速度及加速度兼容的有界复杂度半代数曲线见证给出 $R\exp(O(\sqrt{\ln R}))$ 大小的网，未要求等距。一般凸集的主幂区间不变。

**沿直线取点再映到平面。** 每个方向有不交的长行覆盖固定比例的标号，行长至少 $q\ge N^{1/a}$。[1979](../../notes/1979_one_short_resampling_sequence_for_all_rich_directions.md#main) 以重抽的条件熵选出有界个参考方向。[1980](../../notes/1980_removing_a_shared_reading_with_two_fixed_reference_directions.md#recover)、[1981](../../notes/1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#mask) 把一部分任意实数项消去。[1982](../../notes/1982_real_perturbations_of_time_sets_and_weak_nets_for_curve_images.md#net) 对有限短表示检验通过、整数部分列数和位数均为 $R^{o(1)}$ 的一类逐点导数兼容的平面曲线给出 $R^{1+o(1)}$ 网。若每方向共用一张大小至多 $q^{1+\sigma}$ 的时刻表，[1983](../../notes/1983_sublinear_integer_dimension_for_rich_directions_with_arbitrary_time_sets.md#main) 在任意实数时刻下给出 $O(q^{1-\sigma})$ 个整数坐标，$\sigma>0$ 只依赖 $a$ 和覆盖比例。仅此还不足以给近线性网。

**锚点方程关于末两维仿射。** 在此附加条件下，[1992](../../notes/1992_pivot_rows_of_a_matrix_pencil_without_a_singular_value_bound.md#main) 至 [1994](../../notes/1994_affine_anchor_equations_for_adjacent_unread_rows.md#main) 用最大子式和行的方向处理相邻缺口，无须给出最小奇异值下界。投影留下 $t=d-k$ 维时，$t+1\ge4k$ 即可使用。若反对角线已经是最高次，[1994 第 4 节](../../notes/1994_affine_anchor_equations_for_adjacent_unread_rows.md#polynomials) 给出这样的方程。

**每个目标可改变编码。** 若标号的 $r$ 个编码坐标可随 $c$ 个公共实参数按有界次代数方程变化，每份目标用一套参数，并可由这个编码作定次的局部仿射估值，则 [1990](../../notes/1990_weak_nets_with_codes_moving_independently_for_each_target.md#main) 给出每个 $P>\max\{\lceil(d+1)/2\rceil,r+c\}$ 的 $O(R^P)$ 弱网。[1988](../../notes/1988_partitioning_moving_algebraic_codes_and_counting_crossings_on_a_slice.md#main) 与 [1989](../../notes/1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 把环境中的分割和切片内的穿越分开计算。[1991](../../notes/1991_two_differential_estimates_for_well_conditioned_projection_directions.md#main) 给出可用两次微分消去投影坐标的充分条件，尚未消去标准化后方向接近相关的情形。

**相邻缺口的两链条件。** [1984](../../notes/1984_a_finite_list_from_a_small_logarithmic_differential.md#main) 用对数微分给出有限个近似值，不要求多项式有公共实根。[1985](../../notes/1985_recovering_a_scale_by_separated_columns_of_the_gradient_matrix.md#minor)、[1986](../../notes/1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main) 将零端偏导用作锚点方程。以 $d\ge10$、投影少三维为例，[1987](../../notes/1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#main) 在 $P>d-3$ 的局部预算内进一步说明，若相邻两行 $g,h$ 仍然只读到比值，则已对准的投影行必须能排成至多两条链，各链相继两行之比与 $h/g$ 只差各自的固定单位及有界倍数。两链情形尚未排除。

**尚缺一个尺度的局部二分。** 在 $d=t+k$ 维，$t\ge1,k\ge2$，[1974](../../notes/1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) 用两端的偏导读出长度或方向。[1975](../../notes/1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate)、[1976](../../notes/1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) 处理各个标号使用不同符号路径的情形，[1977](../../notes/1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) 用大系数的一份匹配把末端所需参数减到 $2k-3$ 个。[1978](../../notes/1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 在指数 $p>\max\{d/2,t,2k-3,k+\lfloor(t+2)/2\rfloor\}$ 下控制递归子表和孤立缺口。余下至多 $k$ 行只有一份随标号变化的未知公因子，其中必有相邻未读行。这个指数尚不能作为一般弱网的上界。另见[三维纤维的空间曲线](../../notes/1970_space_curves_for_projected_anchors_with_three_omitted_coordinates.md#main)及[可插入的非线性读数](../../notes/1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#main)。

[三维](../results.md#r06w)和[六维起](../results.md#r06u)给出一般上界，[五维](../results.md#r06a)的近三次结论仍有条件。[同一格点表换坐标](../results.md#r06ac)分离了组合关联与实际凸包代价，[单位距离指数](../results.md#r06e)的等价性只用于指定五维测试。[排列耦合](../results.md#r06c)在分块类成立，若能推广到任意排列，参数树的分割费用将达到紧阶。

[任意三维点表](../../notes/1255_a_nearly_quadratic_upper_bound_for_unrestricted_spatial_weak_epsilon_nets.md#main)有 $R^2\exp(O(\sqrt{\log(2R)}))$ 的上界，见[独立证明](../../notes/1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english)。三维[下界](https://arxiv.org/abs/2610.40982)为 $\Omega(R^{3/2})$。

在任意固定维数 $d\ge3$ 有[到平面的一步传递](../../notes/279_planar_transfer_for_weak_nets_in_every_dimension.md) $f_d(R)\le C_d R^{d-2}\log(2R) f_2(C_dR)$。[逐线选位](../../notes/1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#main)还给出[空凸多边形和增长的 $(p,q)$ 下界](../../notes/1509_the_size_of_a_test_family_and_empty_convex_polygons.md#hd)。

## 按证明查阅

继续研究先读[接手页](weak-nets/README.md)。从仓库根目录运行 `python -B -X utf8 docs/q2.py` 可只查有变动的材料。加 `--find 1822` 可查已登记的引文和[相关复算](weak-nets/checks.md)。

| 研究方向 | 主要内容 |
| --- | --- |
| [下界与位置表](weak-nets/lower.md) | 多层时刻、平移、双码与分母的演变 |
| [上界与特殊输入](weak-nets/upper.md) | 横距分档、矩形选择和坐标条件 |
| [近极值关联表](weak-nets/incidences.md) | 主幂反设、恢复和首次弯曲前的秩 |
| [维数传递](weak-nets/dimension.md) | 三维、五维的条件界和更高维的一般界 |

[第 6 章正文](../../paper/geometric-transversals/chapters/06-weak-plane.tex) · [早期专题索引](../../notes/index/weak-nets.md) · [近期进展](../../notes/index/depth.md) · [逐个复算](../../experiments/handbook_20261223/checks.md) · [原始材料与审查](../../experiments/handbook_20261223/audit.md)
