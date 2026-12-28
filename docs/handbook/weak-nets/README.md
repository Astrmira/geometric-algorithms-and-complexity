# 第二问接手页　一般凸集的弱网

[题目和现行公式](../problem-2.md) · [按材料查原件](materials.tsv) · [按复算查记录](checks.md) · [研究沿革](#routes) · [复核办法](#check)

**紧阶仍开放。** 取 $R=1/\varepsilon$。平面上任意位置的刺点要命中所有含至少 $1/R$ 输入的凸集，最坏所需点数记为 $f_2(R)$。现在值得判断的是哪些固定的 $q>1$ 能达到。构造和排除都指向同一个条件。

从 [v5](https://doi.org/10.5281/zenodo.25692010) 的三项书面证明开始。页码按 PDF 文件计。详版含推导。原始程序只核对有限步骤，这三项在[证据表](../../evidence.tsv)中都是 `text`。

| 要用的结果 | 可以直接引用的范围 | 主版 / 详版 | 回查入口 |
|---|---|---|---|
| [定理 6.3](../../results.md#r06p) | $R G(R)\ll f_2(R)\ll R^{3/2}/\sqrt{\ln R}$。下界给出困难点集，上界覆盖有限支撑概率。 | [102](../../../paper/geometric-transversals/geometric-transversals.pdf#page=102) / [143](../../../paper/geometric-transversals/geometric-transversals-expanded.pdf#page=143) | 下界 [1811](../../../notes/1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main)，上界 [1707](../../../notes/1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) |
| [命题 6.4](../../results.md#r06dp) | $D(P,k)/2\le\tau(P,\lceil k/2\rceil)$，$\tau(P,k)\ll D(P,k)\log^3(2D(P,k))$。两个门槛不同。 | [103](../../../paper/geometric-transversals/geometric-transversals.pdf#page=103) / [144](../../../paper/geometric-transversals/geometric-transversals-expanded.pdf#page=144) | [1816](../../../notes/1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main)，抽样见 [1817](../../../notes/1817_carrying_depth_through_ordered_row_sampling.md#main) |
| [定理 6.8](../../results.md#r06dx) | 上极限指数达到给定门槛的充要条件。正文给出基本形式，[1818](../../../notes/1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 还给出斜率、行序和历史计数。 | [117](../../../paper/geometric-transversals/geometric-transversals.pdf#page=117) / [178](../../../paper/geometric-transversals/geometric-transversals-expanded.pdf#page=178) | [正文及展开证明](../../../paper/geometric-transversals/chapters/06-depth-exponent.tex) |

这里 $G(R)=(\log_2R)^4/(X^\beta(\ln X)^\xi)$，$X=\log_2\log_2 R$，$\beta\approx1.94007526$，$\xi\approx3.88886508$。整数方框 $[-2^b,2^b]^2$ 的保证为 $\Omega(R\min\{b,G(R)\})$，要求 $b\ge C\log R$。

<a id="decision"></a>

## 继续研究时先作哪一步判断

写 $\alpha=\limsup_{R\to\infty}\log f_2(R)/\log R$。设 $1<q\le3/2$，$h=q/(q-1)$。沿某个 $m\to\infty$ 的序列，考察 $N=m^{h+o(1)}$ 个互异平面点上的 $J=m^{h+o(1)}$ 行 $T_i$。每行长度都是 $m^{1+o(1)}$。关键条件为

$$
 B=\sup_{z\in\mathbb R^2}\sum_i d_{T_i}(z)\le m^{1+o(1)},\qquad
 d_T(z)=\min_{H\ni z}\#(H\cap T).
$$

$H$ 取闭半平面。$B$ 衡量给定行表的最大总深度。在带标号的样本 $P$ 上，$\tau(P,k)$ 是刺中全部 $k$ 元子表凸包所需的最少点数。$D(P,k)$ 是所有 $k$ 元行的非负权重总和的最大值，约束为每个 $z$ 处 $\sum_T\lambda_T d_T(z)\le k$。[1816](../../../notes/1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 给出有限检验，只需看输入点及两条非平行点对直线的交点。只查输入点会漏掉行外的刺点。

| 想推动哪一端 | 最少须完成什么 | 得到什么 |
|---|---|---|
| 构造 | 找到满足上式的表。[1818](../../../notes/1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 第 3 项允许直接从无序行开始。 | 取最短行长 $l$，令 $R=N/\lceil l/2\rceil$，删除计数给出至少 $Jl/(2B)$ 个刺点。故 $\alpha\ge q$，只保证沿序列。 |
| 排除 | 对某个固定 $q\le3/2$ 排除这样的序列。可直接排除 [1818](../../../notes/1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 第 4 项的加强表，使用逐点度数、严格凹性、共点斜率分离和历史计数。 | $\alpha<q$，从而存在固定 $\eta>0$ 使 $f_2(R)=O(R^{q-\eta})$。排除端点 $q=3/2$ 本身已经足够。 |

取加强表时，每点的行度为 $m^{1+o(1)}$。各行按非降高度 $H_i$ 排序，离各自的直线 $s_ix+b_i$ 至多 $H_i/100$，割线斜率与 $s_i$ 相差至多 $10H_i$。共点行的斜率差超过 $\exp((\log m)^2)\max(H_i,H_j)$。历史条件是，对任意仿射函数 $g$、$v\ge0$ 和整数 $b\ge1$，每行落在 $|y-g(x)|\le v$ 且此前已在至少 $b$ 条高度不低于 $16v$ 的行中出现过的点，至多有 $m^{o(1)}(m/b+1)$ 个。以上误差须一致。

举例说，$m^4$ 量级的点和行对应 $q=4/3$，$m^3$ 量级对应 $q=3/2$。只在某个有限规模找不到表、只控制单行深度、只在上界中省去对数，都不能判定这个门槛。

### 端点另有一个有限几何量

[1821](../../../notes/1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) 和 [1822](../../../notes/1822_an_endpoint_test_by_disjoint_triangles_and_the_cost_of_an_upper_power_saving.md#main) 第 1 节给出了 $q=3/2$ 的另一种等价表述。取 $N,J=m^{3+o(1)}$，$A=m^{o(1)}\ge1$。点在 $[0,1]\times[-1,1]$，最大范数间距大于 $m^{-3}$，点度至多 $Am$。严格凹行长在 $[m/A,Am]$，横距大于 $m^{-3}$。各行在直线 $s_ix+b_i$ 的竖向误差 $H_i/100$ 内，$|s_i|\le2$，$0<H_i\le m^{-100}$，共点行斜率差至少 $m^{-3}$。

令 $M$ 为一族三角形的最大个数。每个三角形的三个顶点来自同一行，允许同一行贡献多次。全族不重复使用顶点，并有同一个点落在所有三角形的**严格内部**。此时

$$
 M\le B\le Am+10M .
$$

所以端点可等价地问能否做到 $M\le m^{1+o(1)}$。固定刺点后，正深度各行至多共用一个标号。删它只损失 $Am$。余下的困难在没有共享标号的行之间。若要一次删项对所有刺点都有效，[1821](../../../notes/1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) 定理 2 还需高度次序与历史条件。[1822](../../../notes/1822_an_endpoint_test_by_disjoint_triangles_and_the_cost_of_an_upper_power_saving.md#main) 定理 2 从上界已降幂的假设推出新的分块关联，逆向推理尚缺。

<a id="routes"></a>

## 研究沿革与使用边界

旧交接 `2ee146d9` 截止于 1674。恢复工作时按下表选取相关的一行。编号指向原笔记。文中的后续阅读链接有时相互指回，不能据此推断证明依赖。

| 遇到的老问题 | 已经做到哪里 | 什么时候再打开 |
|---|---|---|
| 交接中 C–I 的局部三角形、最近支配对、大簇和辅助行 | [1675](../../../notes/1675_local_triangle_nets_and_nearest_dominated_sites.md#main) 共享预刺点，[1676](../../../notes/1676_cleaning_an_incidence_table_with_unrestricted_point_pair_multiplicity.md#main) 处理重复点对，[1677](../../../notes/1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) 保留早段密度并选坐标，[1678](../../../notes/1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) 已取得负对数幂。 | 改动样本、删项或先后顺序时查这些引理。原交接里的候选式不能整体当作定理。 |
| 怎样把完整的平方根对数省下来 | [1693](../../../notes/1693_merging_points_and_rows_with_population_dependent_triangle_thresholds.md#main) 合并点与行，[1694](../../../notes/1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) 给出中间图，[1706](../../../notes/1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main) 控制种子和余下方向，[1707](../../../notes/1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 完成上界。[1760](../../../notes/1760_a_floor_in_the_local_matrix_weights_and_a_short_precision_bound.md#main) 是局部精度补充。 | 涉及中间图密度、长方程数量或精度时查[对应证明](../../../paper/geometric-transversals/chapters/06-balance.tex)。旧上界已被覆盖。 |
| 固定四点后还剩第九个自由度 | [762](../../../notes/762_nine_dimensional_rigidity_for_real_point_line_arrangements.md#main) 的九维界之后，[981](../../../notes/981_no_ninth_negligible_motion_and_an_integer_system_without_parameters.md#main)、[982](../../../notes/982_eight_dimensional_rigidity_in_real_extremal_point_line_arrangements.md#main) 在各自条件下处理临界表与实点线子构型。 | 要把精确关联用于近似关联时，核对误差、子表损失和晚期行，见 [1412](../../../notes/1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#main)、[1656](../../../notes/1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main)。 |
| 分母从旧下界的 $X^{1.96725}$ 走到今天 | [1508](../../../notes/1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) → [1766](../../../notes/1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) → [1791](../../../notes/1791_five_monomials_from_a_private_interval_for_the_slope_tag.md#main)、[1792](../../../notes/1792_gram_shells_with_a_fixed_first_cut_and_coordinate_dependent_integer_scales.md#main)、[1793](../../../notes/1793_small_prime_rank_losses_in_triangular_projections_with_a_fixed_first_cut.md#main)、[1794](../../../notes/1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) → [1811](../../../notes/1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main)。变的是数位和多对数损失。 | 只在需要具体常数、位数或要突破[共用平移表](../../results.md#r06t)的限制时重看。[分步比较](lower.md#part-1) |
| 只改方向和整数时刻 | [1825](../../../notes/1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main)、[1826](../../../notes/1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main) 对固定覆盖比例、多项式跨度及逐点导数兼容等条件下的深度装填下界量给出紧阶 $R(\log R)^4/(\log\log R)^3$。 | 新方案须指出脱离了哪项条件。该界只限制这种构造给出的保证值。 |
| 去掉方向高度或覆盖率 | [1827](../../../notes/1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md#main)、[1828](../../../notes/1828_piercing_with_local_algebraic_curvature_rules_and_no_common_curve_family.md#main) 允许逐点换中心或按查询另选曲线。仍需源点共线、图像条件与逐点曲率规则。 | 任意维源点的 $O(R^{4/3})$ 限于该模型。一般凹链尚无这套规则。 |
| 用多层微扰实现凹链 | [1819](../../../notes/1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main)、[1820](../../../notes/1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) 看逐点斜率，[1829](../../../notes/1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md#main)、[1830](../../../notes/1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md#main) 看首次弯曲前的行内横坐标。精确级数、同层重数和首项共线数的条件缺一不可。 | 需要解释实数近似表如何得到共同级数，或怎样使几乎所有关联所在行的求值秩达到 $m^{1-o(1)}$。本层 $X_\ell$ 不计入秩。 |
| 只看早期横坐标 | [1921](../../../notes/1921_recovering_the_velocities_of_neighboring_lines_from_common_projections.md#project) 对增加的投影参数求导。[1922](../../../notes/1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#slope) 逐段读斜率，[1923](../../../notes/1923_feeding_slopes_back_to_the_sites_over_many_rounds.md#terminal) 允许轮数增长。 | [1924](../../../notes/1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#multiply) 无需展开倒数。[1925](../../../notes/1925_how_early_the_horizontal_coordinates_must_depart_from_affine_motion.md#scales) 每行单独选尺度和子集。若在最初的一小段阶数内仍保持横向仿射，就会损失固定幂的出现。 |
| 短横坐标能否达到 $5/4$ | [1926](../../../notes/1926_layerwise_recovery_from_actual_readings_by_counting_integer_sums.md#main) 同层读数，[1927](../../../notes/1927_a_gain_for_incomplete_masks_at_the_fourth_power_threshold.md#partial)、[1928](../../../notes/1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) 四次方种子界，[1929](../../../notes/1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 早段稀疏性。 | [1930](../../../notes/1930_subpower_many_measured_chord_gaps_recover_a_whole_layer.md#main) 同层弦高，[1931](../../../notes/1931_a_power_cost_for_using_only_a_few_addresses_per_point.md#linear) 地址下界，[1932](../../../notes/1932_the_number_of_interpolation_rounds_up_to_an_additive_constant.md#main) 最少轮数。端点结论还假设横距比的对数为亚幂。 |
| 一般实坐标有多难读取 | [1933](../../../notes/1933_two_neighbor_generation_from_groups_below_two_thirds.md#pairs)、[1934](../../../notes/1934_a_sharp_group_threshold_on_an_integer_incidence_graph.md#merges) 给出分组门槛，[1935](../../../notes/1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) 推到公共表和逐中心私表。 | [1936](../../../notes/1936_joint_short_relations_on_free_coordinates_along_a_tree.md#history) 树上固定历史，[1937](../../../notes/1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main)、[1938](../../../notes/1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) 给出树与森林的坐标判据。允许逐份换式。 |
| 首尾相接的路径能检验什么 | [1939](../../../notes/1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) 区分消去项与独立读数，[1940](../../../notes/1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#read) 三点反解，[1941](../../../notes/1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 排除两端任意势与短补偿。 | [1942](../../../notes/1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) 七步起的定端游走，八步起的闭路面积。[1943](../../../notes/1943_an_eighth_moment_saving_for_polynomial_phases_on_incidence_matrices.md#main) 长频段内的八阶矩。均以主幂 $3/2$ 为假设。 |
| 同一闭路能否同时检验几个量 | [1944](../../../notes/1944_controlled_charts_and_values_at_small_gradients.md#graphs) 分片选坐标，[1945](../../../notes/1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#minimal) 最小化近似所需的维数，[1946](../../../notes/1946_from_scalar_projections_to_joint_polynomial_tests_for_independent_sums.md#tangents) 逐个加入独立方向。 | [1947](../../../notes/1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#parts) 联合检验次数固定的所有基权。仍假设主幂 $3/2$。 |
| 若有一端的标记，能否沿旗读另一端 | [1948](../../../notes/1948_group_generation_and_two_inputs_in_either_orientation.md#main) 至 [1950](../../../notes/1950_short_polynomial_tests_with_private_parameters_in_each_box.md#main) 排除小块内的短关系。[1951](../../../notes/1951_three_nearby_references_detect_noncollinear_rates.md#main) 至 [1953](../../../notes/1953_reading_the_opposite_mark_along_a_three_step_path.md#main) 从近邻反解得到三步读取。 | [1954](../../../notes/1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) 在主幂 $3/2$ 下消去局部稳定可逆传递的对端输入。[1955](../../../notes/1955_changing_the_polynomial_on_every_flag_with_arbitrary_vertex_potentials.md#main) 允许多项式逐旗改变。 |
| 闭路的点坐标能否同时检验 | [1956](../../../notes/1956_stable_inverse_branches_from_two_approximate_readings.md#root)、[1957](../../../notes/1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md#main) 合并两端附加实数。[1958](../../../notes/1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#anchors) 在选公式前控制七步路的例外端点。 | 若主幂为 $3/2$，[1959](../../../notes/1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 从八步起检验全部点坐标。[1960](../../../notes/1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#certificate) 给出二至十二次的最短偶数长度。 |
| 用早段预测实际弯曲 | [1831](../../../notes/1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#main)、[1832](../../../notes/1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main) 给出双次数公共读数与稳定插值。[1833](../../../notes/1833_normalized_late_chord_gaps_from_polynomial_readings_on_actual_early_rows.md#main) 在实际后段用 $(b+1)^2$ 个不共顶点的三角形检测 $b$ 次斜率读数的全部非平凡部分。 | 次数固定。检测弓高还不保证三角形有公共内部点。 |
| 用复画法数限制域次数 | [1834](../../../notes/1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#main) 在维数 $(\log m)^{2+o(1)}$ 内得到公共三次型的精确极大轨道和法向谱隙。[1835](../../../notes/1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main) 区分均匀因子与其他复坐标。 | 新方程含正交投影。[1841](../../../notes/1841_a_conditional_three_eighths_exponent_for_all_complex_drawings.md#main) 在逆幂投影精度下把画法数对数的指数降到谱维数的 $3/8+o(1)$。无条件精度仍有差距。 |
| 从复极限读坐标域 | [1836](../../../notes/1836_a_rectangle_bound_on_complex_flags_forces_full_density_or_real_forms.md#main)、[1837](../../../notes/1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) 分类全部无原子尖锐律。[1838](../../../notes/1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#main)、[1839](../../../notes/1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md#main) 用同一张短交比表区分所有复画法并生成各自的坐标域。 | 控制的是生成元个数，域次数和高度仍需独立估计。 |
| 只用现有的谱投影精度 | [1842](../../../notes/1842_quadratic_variance_at_sharp_pairing_and_a_finite_spectral_window.md#main) 控制二次型方差。[1843](../../../notes/1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#main)、[1844](../../../notes/1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#main) 给出正谱中的中间段检验。[1844 第 6 节](../../../notes/1844_a_positive_spectral_band_test_for_complex_drawings_at_vanishing_accuracy.md#signal) 说明必须读到哪些画法。 | 固定维极限中的常数方差界还不能排除随维数增加的平方和饱和。 |
| 精确画法的高度及实际早段 | [1853](../../../notes/1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main) 给出临界图上所有精确复画法的次幂绝对对数高度。[1854](../../../notes/1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 允许只拟合部分旗及标号合并，给出坐标域次数下界和低次数画法的极限独立性。 | 1891 已给出相反的次数上界。问题转为检验近似表能否部分精确实现。 |
| 自适应观测与实射影坐标 | [1862](../../../notes/1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 给出多项式精度下的联合熵。[1863](../../../notes/1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#main) 允许沿每条线另选一份方向名单，适用于实际早段与低次数精确实画法。 | 允许画法数任意固定，尚不能用这个结论计算全部画法数。 |
| 复画法和全部嵌入类型 | [1866](../../../notes/1866_a_single_scale_gain_for_complex_flag_laws_and_posterior_strip_bounds.md#strips) 给出实型、复型共同的带界，[1867](../../../notes/1867_joint_entropy_at_polynomial_resolution_for_real_and_complex_embeddings.md#fields) 把实处和非实共轭对同时放入联合熵。 | 可从大次数的域里任取固定多处。联合读取的处数还不能按域次数增长。 |
| 复画法数和任意复直线 | [1870](../../../notes/1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) 在 $F\le cL\log\log L/\log L$ 时把域次数压到次幂。[1872](../../../notes/1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 对微移早段点和任意复直线给出超对数幂的精确关联损失。 | 适用于精确关联。下列 1891–1892 已去掉额外的密度条件。 |
| 复画法的逐行逆定理 | [1875](../../../notes/1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#main) 与 [1876](../../../notes/1876_algebraic_nonconcentration_up_to_square_root_degree_for_two_inequivalent_drawings.md#example) 给出逐行低次关系的平方根门槛和同阶例子。[1878](../../../notes/1878_common_heights_field_degrees_and_drawing_counts_for_unbalanced_complex_incidence_graphs.md#main) 在不平衡复点线图上同时控制大子图所有画法的高度和数域。 | 只给代数零点计数。近似零点还需要距离控制。 |
| 由预测和次序检验小块 | [1880](../../../notes/1880_predicting_abscissas_from_several_drawings_requires_large_products_of_degrees.md#main) 的误差只按一个变量归一。[1881](../../../notes/1881_comparing_real_drawings_using_only_relative_orders_on_individual_lines.md#orders) 可只比名次。[1882](../../../notes/1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) 在主幂假设下排除次幂小块的多项式次数保序实现。 | 只需小块内的旗精确关联。小块的实际数据仍是近似画法。 |
| 从实际小块做消元 | [1883](../../../notes/1883_alternating_unbalanced_cuts_and_the_degree_of_binary_generation.md#main)–[1884](../../../notes/1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) 交错放大两侧，构造低次的整数读数。[1885](../../../notes/1885_common_approximate_eigenvectors_over_number_fields_and_the_cost_of_multiplication.md#matrix)–[1886](../../../notes/1886_rank_and_flatness_obstructions_for_approximate_integer_relations.md#flat) 约束共同近似特征向量和低次关系的秩。 | 假设主幂达到 $3/2$，读数用实际坐标，未假设存在精确画法。 |
| 用碰撞计数排除精确拟合 | [1887](../../../notes/1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#strips)–[1889](../../../notes/1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#main) 用带对投影及双线积分分频，[1890](../../../notes/1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#cross) 按横向线类比较矩阵。[1891](../../../notes/1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#main) 全部临界密度下的域次数为次幂。 | [1892](../../../notes/1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#power) 在主幂假设下排除大批精确关联和[小块保序实现](../../../notes/1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#orders)。实际窄带精确化仍需证明。 |
| 任意定长元组的整数关系 | [1893](../../../notes/1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) 长行插值，[1894](../../../notes/1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 同时消元，[1895](../../../notes/1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) 从平方以上的标号传回精确关联。 | [1896](../../../notes/1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root)–[1898](../../../notes/1898_power_losses_for_row_specific_real_parameters_normalized_residuals_and_cross_ratios.md#main) 若主幂达 $3/2$，同行与共点的短关系在 $e^{-m^\delta}$ 精度下都损失固定幂。还需强迫关系出现。 |
| 六次矩与固定负幂精度 | [1899](../../../notes/1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#compression) 逐格截断奇异值，得到六步闭游走上界。[1900](../../../notes/1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 从平方以上起点经三轮到达完整主幂。 | [1901](../../../notes/1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 在 $3/2$ 假设下排除大批固定负幂精度的定次短关系。仍未强迫这些关系存在。 |
| 三步路中的中间标号 | [1902](../../../notes/1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) 先切片。[1903](../../../notes/1903_one_extra_coordinate_per_line_from_local_curves_to_a_common_surface.md#partition) 在三维提升中分割。[1904](../../../notes/1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main) 两条路径共用末行仍有四元检验。 | [1905](../../../notes/1905_an_independent_real_coordinate_per_path_in_a_two_degenerate_bipartite_graph.md#order) 按二退化次序同时选路。[1906](../../../notes/1906_one_more_real_at_the_terminal_line_cannot_recover_the_intermediate_slope.md#main) 允许起点独立选式、末行额外存一个实数，仍有幂次损失。 |
| 两项切换和真实读数 | [1907](../../../notes/1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#read) 只加一个标量即可在任意域检验两端的首次差异。[1908](../../../notes/1908_two_queries_to_vector_symbols_with_the_entire_suffix_known.md#adaptive) 允许第二次查询自适应。 | [1909](../../../notes/1909_the_cost_of_two_symbol_switches_with_pair_dependent_directions.md#switch) 在一个符号表上已有限制。[1910](../../../notes/1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#power) 对实际行允许逐行选网格和共同改写，任意局部子表保有许多出现就须有高秩。 |
| 容许误差的首次分开 | [1911](../../../notes/1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#gain) 看投影对角元的相对增量。[1912](../../../notes/1912_a_power_lower_bound_on_ordinary_approximation_ranks_for_actual_rows.md#main) 给出真实二进读数的普通近似秩门槛。 | [1913](../../../notes/1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md#drop) 倒序选基，容许各对不同时间截止。[1914](../../../notes/1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md#main) 区别两种次数指数。[1915](../../../notes/1915_the_cost_of_local_polynomials_for_several_frequencies_with_arbitrary_row_phases.md#frequency) 每块只选一个频率。 |
| 压缩三步路的末端 | 带宽至多 $m^{-2}$ 时用 [1916](../../../notes/1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#plates) 的斜格。[1917](../../../notes/1917_near_full_rank_for_predicting_arbitrary_local_classes_on_three_step_paths.md#copies) 先按起点局部分类拆点，再限制末端投影。[1918](../../../notes/1918_predicting_one_slope_from_any_fixed_number_of_reals_per_terminal.md#compress) 只抽少量起点压缩猜测表。 | [1919](../../../notes/1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#edge) 逐边删除，允许任意固定简单二部图。[1920](../../../notes/1920_the_information_cost_of_predicting_a_fraction_of_first_steps_from_the_terminals.md#tensor) 对任意长度的路径串给出信息量下界。只猜第一步所在类别，发送方只看末端。 |

### 平面之外与特殊输入

- [三维与维数传递](dimension.md)中，[1256](../../../notes/1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#main) 给出任意三维输入的独立证明。[279](../../../notes/279_planar_transfer_for_weak_nets_in_every_dimension.md#main) 给出到平面的传递。四维可用[支撑维数界](../../results.md#r06v)。五维的近三次结论要检查[投影](../../results.md#r06a)或[交比](../../results.md#r06j)条件。六维起的[一般界](../../results.md#r06u)与[取整超平面下界](../../results.md#r06g)分列。
- [特殊输入和矩形选择](upper.md)、[近极值关联表](incidences.md)、[平移与位置表](lower.md)保留早期推导。第 6 章开头的 [R06](../../results.md#r06) 是手册第 3 问。它的形式证明不覆盖一般凸集。
- [早期 696 篇](../../../notes/index/weak-nets.md)与[后续进展](../../../notes/index/depth.md)保留原文件和中文分组。[材料表](materials.tsv)给出逐篇题名、文件、显式引用和校验值。另有[原件及复算](checks.md)和[双版页码](../../pages.tsv)。

<a id="check"></a>

## 下次接手只看变化

在仓库根目录运行首行。查询只读取已登记的材料表。最后一条才会执行复算。

```powershell
python -B -X utf8 docs/q2.py
python -B -X utf8 docs/q2.py --find 1822 1830
python -B -X utf8 docs/q2.py --find 首次弯曲
python -B -X utf8 docs/q2.py --replay 1822
```

- **没有变化**　沿用上面的书面结论和[有限复算记录](checks.md)，直接审查新想法使用的假设。发现证明疑点仍应回看原文。
- **笔记或正文有变化**　先看改动涉及的命题、直接引文和后续引用。仅页码变化时更新定位即可。新证明若改变了假设，再沿使用它的结果追查。
- **程序或实际读取的输入变化**　按提示重放受影响的程序，包括导入它的程序。题名相近、同批提交或同属一条断言都不能证明程序核过某篇笔记的全部内容。
- 新进展应写清改变的假设、结论、证明位置和剩余缺口。登记方法见[复核记录](checks.md#maintain)。只有结论或适用范围改变时才需改上面的研究判断。
