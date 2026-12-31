# 平面弱网的下界构造与位置表

[接手与复核](README.md) · [第 2 问的现状](../problem-2.md) · [九问索引](../README.md) · [分项复算](../../../experiments/handbook_20261223/checks.md) · [v5 断言](../../results.md#r06p)

先看分母的演变，再查每次改进改变了哪一项。用同一字母表示的参数在不同构造中可能有不同含义。

记录中的界和待解问题按当时的假设理解。现行上下界及主幂判据见[第 2 问](../problem-2.md)。

**末层的一次改动。** [2097](../../../notes/2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s1) 让普通读数认得一个标记，平方读数只认得包含标记的集合。记录数及预算都增加同阶的因子。所有短前缀都能使用这个尚未平移的词。配合 [2094](../../../notes/2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md#s3) 在临界参数下留出的可和误差，得到 $\xi_0\approx3.888861240964499$ 附近的三重对数指数，严格包围见 [2097](../../../notes/2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#main)。

**共同标记的费用。** [2103](../../../notes/2103_weighted_tail_witnesses_for_overlapping_shift_labels.md#s1) 按两次独立尾部抽样给交叠见证加权。对每串只有一次位移、总码单射且删除单层时串数按比例缩小的模型，[2104](../../../notes/2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s1) 不指定特殊列便能给出每层约 $0.311793$ 的自然对数成本。两列可读且满足[尾部差集条件](../../../notes/2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s4)时，系数恢复到约 $0.649471$。这些限制不适用于任意多平移表。

**单层无需指定特殊列。** [2237](../../../notes/2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s3) 用两种拼接同时合法时的外推码恢复平移。[2238](../../../notes/2238_resampling_at_the_same_shift_and_three_conditional_summands.md#s2) 给定平移重抽一次，让三列各自的压缩进入总费用。[2239](../../../notes/2239_a_strict_gap_for_two_compressed_columns_and_an_inverse_linear_error.md#s2) 得到平面参数下单层最优费用为 $\mathcal E-\Theta(1/N)$，$N$ 是平移数。若有两列的 $A_i/(NC_i)$ 都趋零，费用下极限至少约 $0.68805$，严格高于 $\mathcal E\approx0.64947$。把整串视为一层只能收一次费。

**多层的两端可以反向读取。** [2240](../../../notes/2240_one_tail_factor_after_transferring_a_shift_to_the_other_reading.md#s3) 只为同段内的尾部平移付一次种数。[2241](../../../notes/2241_opposite_chain_orders_inside_blocks_of_marker_layers.md#s1) 允许两列在已知高层后才读得出本层标签。[2242](../../../notes/2242_the_leading_cost_for_conditional_decoding_above_growth_two.md#s1) 在 $\ln m_i$ 增长倍率严格超过二、固定列序、独立均匀标签及上述两列无歧义时，给出 $g\mathcal E-O(1+\log^* g)$。一般形式要另计标签相关、选列信息与读数歧义。

**标记可以一次改动很多位时。** 若标记由两端二进词的整数差给出，[2210](../../../notes/2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md)、[2211](../../../notes/2211_a_short_list_for_fewer_than_t_bit_changes.md) 用较小端的熵控制费用。[2212](../../../notes/2212_sharp_weighted_matchings_for_signed_binary_differences.md) 证明任意带权部分匹配在 $m/(1+\ln A)^{t-1}\to\infty$ 时至多保留 $e^{-t\mathcal E}+o(1)$，常数可达。$A$ 是用词数较少一端的词数。[2213](../../../notes/2213_conditional_bit_readings_in_adaptive_marker_layers.md)、[2214](../../../notes/2214_optimal_prefix_cost_with_arbitrary_marker_growth.md) 允许按高层换特殊槽并对另两槽的读数歧义扣费。在该读数及普通前缀预算下，任意层数和增长比仍须支付 $(\mathcal E/\ln\tau)\ln n-O(1)$ 才能从有界初值达到 $n$，已计入歧义扣款。

**离散化临界高斯能否改进双重对数幂。** [2105](../../../notes/2105_conditional_normalization_and_shared_partitions_for_entropy_searches.md#s1) 把两种熵检验都化为一维边缘的搜索。[2106](../../../notes/2106_a_sign_obstruction_for_shifted_lattice_samples_of_the_critical_gaussian.md#main) 计算三列检验中格点采样的负误差，实轴三等分偏移达到所列指数。[2107](../../../notes/2107_transferring_the_seven_projection_gap_to_moving_lattices.md#main) 比较离散与连续的条件期望。[2108](../../../notes/2108_strict_entropy_loss_for_reweighted_lattice_gaussians_and_finite_truncations.md#s5) 覆盖有限截断、逐点重赋权以及一定范围内增长的维数。需保留共同格、精度、相对密度和矩条件。一般整数分布仍可能有正余量。

**平移的差熵增长。** [2393](../../../notes/2393_six_readings_force_linear_translation_price_two.md#s1)、[2394](../../../notes/2394_entropy_growth_of_global_and_local_translation_laws.md#s1) 在多变量乘积时钟上只用六个读数，给出线性代价二和两种熵增量的误差。普通四列表中，[2395](../../../notes/2395_sharp_nine_quarters_with_small_translation_entropy_growth.md#s1) 在所有平移率下得到 $9/4$ 减去平移边缘的增长费用。[2395](../../../notes/2395_sharp_nine_quarters_with_small_translation_entropy_growth.md#s5) 说明不能只数并集，[2396](../../../notes/2396_a_ninth_moment_for_nonunique_signed_sum_codes.md#s1) 同时保留一个主码的全部拆法，内层九次、外层四分之一次。

[2093](../../../notes/2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md#main) 对前缀各自支付平方位置的预算给出最优增长率及偏离代价，[2095](../../../notes/2095_a_uniform_integer_support_bound_before_congruence_selection.md#main) 处理取公共同余类之前的整数版本。[2096](../../../notes/2096_mixed_covariances_in_the_four_position_gaussian_test.md#main) 另给出四位置高斯检验的矩阵条件。这些比较均须保留模型假设。

[从整数块到三层前缀](#part-1) · [多层时刻表与位数预算](#part-2) · [双二次投影和递归数位](#part-3) · [不同表之间的平移成本](#part-4) · [沿价格递推和列长分配](#part-5) · [四列模型的进一步限制](#part-6)

<a id="part-1"></a>

## 从整数块到三层前缀

给定有限点集，任取平面点去刺中包含至少 $1/R$ 比例输入点的所有凸集。手册问各固定维的紧阶。设 $X=\log_2\log_2R$，$T=\log_2 X$，以下写充分大的 $R$。下表把平面下界写成 $R(\log_2R)^4$ 除以一个因子。

| 证明 | 分母 | 变化 |
|---|---|---|
| [Q4477](../../../experiments/handbook_20261223/sources/Q4477.md)、[Q4478](../../../experiments/handbook_20261223/sources/Q4478.md)、[Q4479](../../../experiments/handbook_20261223/sources/Q4479.md)、[Q4480](../../../experiments/handbook_20261223/sources/Q4480.md) | $X^2 2^{O(\sqrt T)}$ | 从两种整数读法到统一参数，以最后一份为准 |
| [929](../../../notes/929_multiscale_binary_clocks_for_planar_weak_nets.md) | $X^2 T^3/\log T$ | 每个时刻只平移一个初段 |
| [931](../../../notes/931_variable_digit_widths_and_a_dense_low_coordinate.md) | $X^2 T\log T/\log\log T$ | 调节各段长度，让不同记录共用连续的低位 |
| [934](../../../notes/934_integer_positions_with_span_proportional_to_the_number_of_records.md) | 同上一行 | 压缩坐标。整数坐标每轴用 $b\ge C\log R$ 位时，下界为 $R$ 乘 $b$ 与上一行增益两者的较小值，略去绝对常数 |
| [1209](../../../notes/1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md) | $X^2 T^\eta\log T/(\log\log T)^\eta$ | 三分之一重量，末层的三个私有数字也参与平移。$\eta=\log_2 3-2/3$ |
| [1213](../../../notes/1213_the_two_scale_lower_bound_for_weak_nets_and_fractional_piercing.md) | $X^2 T^\eta(\ell\log\ell)^{2/3}$ | 短表和宽段共用位置。$\ell=\log_2 T$ |
| [1218](../../../notes/1218_a_dense_two_scale_planar_lower_bound_with_an_integer_bit_budget.md) | $X^2 T^\eta\ell^{2/3}/(\log\ell)^{\eta-2/3}$ | 低位、高位各集中删重一次。所得增益也可按第 934 篇的形式截到整点位数 |
| [1237](../../../notes/1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md) | $X^2 T^\eta$ | 逐线改变时刻，提升后在每个给定方向内保持直线不交，不再需要变宽预留 |
| [1508](../../../notes/1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) | $X^{1.96725}$ | 条件频数按列计费，只需一个正号列的平方项，公用线性形式保住两种编号及各行平移 |
| [1794](../../../notes/1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main)、[1811](../../../notes/1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) | $X^\beta(\ln X)^\xi$ | 三组增长率分担前缀的计数费用，$\beta\approx1.94007526$，$\xi\approx3.88886508$ |

[几何转移复核](../../../experiments/handbook_20261223/sources/transfer-review.md)说明从整数记录到真实点集和外部刺点的步骤。平面上界在 [1088](../../../notes/1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md)、[1089](../../../notes/1089_two_angular_orders_and_one_cut_for_a_whole_type.md)、[1090](../../../notes/1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md) 降至 $O(R^{3/2}(\log R)^{3/2}\sqrt X)$。先给所有基边选一份随机分割分布，再按左右角序的共同档号分配凸集的访问次数。

<a id="part-2"></a>

## 多层时刻表与位数预算

**时刻任意稀疏的四指标投影。** 令 $L=\log_2(2R),\ X=\log_2 L$。在四份全表键沿行单调、弦高满足速度的三乘一除比较时，[2085](../../../notes/2085_four_projection_packing_for_arbitrary_real_gaps_by_rank_cuts.md#main) 对深度装填和实际横截分别给出 $O(RL^4X^4)$ 和 $O(RL^5X^5)$。无须共同方向或时刻间距比。[2086](../../../notes/2086_the_logarithmic_power_of_packing_on_quadratic_four_index_projections.md#lower) 检查 [2022](../../../notes/2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md#main) 的稀疏构造确在这一模型内，故深度装填的 $\log R$ 主幂恰为四。一般平面凸集的上界仍未由此改进。

证明用 [2083](../../../notes/2083_shared_separators_and_many_rank_cuts_opposite_a_gap.md#main) 的行内秩分割。若一侧在指定距离内没有切口，多数项的另一侧便有多种切口可用。给每项四口各取一个读数，[2084](../../../notes/2084_two_choices_of_denominator_in_four_signed_rank_lists.md#main) 允许将分母夹在两个分子之间，也允许它只在这两个分子的外侧有选择。内弦和外弦于是给出可相加的深度保证。

**四次对数在哪种情况下达到紧阶。** 若弦高由三份速度相乘再除以一份速度给出，所有速度来自四份全表坐标，且每行的实数时刻足够分散，[2081](../../../notes/2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#main) 用两个邻域的人数限制每个坐标上的可能跨度。[2082](../../../notes/2082_sharp_packing_with_four_projections_and_spread_real_times.md#main) 证明深度装填费用的最优量级为 $R\log^4(2R)/(\log\log(4R))^3$。允许每一行用不同方向，点距比至多行长的固定幂就够，还可有部分聚集。实际横截集上界多一个对数。多层稀疏时刻可能逃出条件。

**从装填到实际刺点。** [2177](../../../notes/2177_selecting_one_label_between_two_inner_chord_endpoints.md)、[2178](../../../notes/2178_actual_piercing_for_popular_steps_with_comparable_gaps.md) 把长短弦和水平取点用于行内间距相差常数倍的逐点曲率模型。[2179](../../../notes/2179_rounding_rational_steps_and_coloring_real_cosets.md)、[2180](../../../notes/2180_sharp_piercing_with_a_separate_arithmetic_table.md) 允许起点为实数、分母逐行不同。[2181](../../../notes/2181_discarding_crowded_positions_in_local_coordinate_boxes.md) 在每个坐标盒内同时避开过密位置。[2182](../../../notes/2182_one_rational_step_for_sharp_four_projection_piercing.md#s1) 对 $b=4$、指数为 $1,1,1,-1$ 的完整等差投影行，只要一个键有相容的短有理步长表，就把实际半行横截数的最坏阶定为 $R\ln^4(2R)/\ln^3\ln(4R)$，不需指定方向覆盖率。实数时差相差常数倍、各键沿行仿射时，分母至少保住两次双重对数。任意稀疏的时刻不在这两条结论内。

**没有共同表也没有分散假设时。** [2078](../../../notes/2078_charging_reciprocal_mass_in_coordinate_boxes_up_to_three_projections.md#main) 用两端张成的坐标盒的质量倒数计费，至多三坐标有对数界，四坐标有反例。[2079](../../../notes/2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#main) 把没有共同尺度的项逐级二分。若每个方向有不交的至少 $2^p$ 项的行覆盖固定比例的点，[2080](../../../notes/2080_dyadic_ratio_transitions_and_reflection_orbits_on_a_hyperbola.md#main) 对两份投影速度比给出 $O(N^{1/p}\log^2(2N))$ 个二进档。双曲线的反射轨道达到 $N^{1/p}$ 主幂，并且配对交换率可以很低。

**任意间距下哪些平行关系由其余的强制。** 每个方向用不交块覆盖至少 $\delta N$ 个标号时，[2147](../../../notes/2147_a_quadratic_logarithmic_list_for_parallel_redrawings.md#s1) 只选 $O(\delta^{-1}(1+\ln N)^2)$ 个方向。一般平面投影下，保持它们的平行关系，就已在其余每批删掉至多 $\delta N/4$ 个标号后保持全部指定方向。对斜率有理式求导还能恢复原向量，次数及分母仍须另计。

**固定比例的样本对能够交换。** 取两个独立均匀源点。若概率至少 $\eta$ 可以保持总和并沿给定方向移动两个点，[2077](../../../notes/2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#main) 只用 $O((1+\log N)^3\eta^{-1}2^{2\sqrt{(\log_2 N)/\eta}})$ 个共用向量的带符号和就能给所有这些方向各选一个代表。若每个方向有不交的至少 $q$ 项的行覆盖至少 $\delta N$ 点，同行时刻可各从该方向至多 $Aq$ 个任意实数中选，便有 $\eta\ge\delta^2/(4A^2)$。[2077 第 3 节](../../../notes/2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#net) 对逐点两阶导数兼容的有界复杂度半代数平面像给出大小 $R\exp(O_D(\sqrt{\ln(2R)/\eta}))$ 的网。没有得到任意平面凸集的近线性上界。

**为何能把整数坐标数降至次幂。** [2075](../../../notes/2075_signed_sums_from_posterior_ranks_of_translated_probability_laws.md#main) 从平移下标的条件排名得到分布重叠量，按互异子集和选生成元。[2076](../../../notes/2076_subpower_integer_representations_from_sum_preserving_exchanges.md#exchange) 每对样本独立选一种保和操作，总和确定时第一批之和的条件熵限制这些选择透露的信息。按二的幂改变批量，这些熵除以批量后的和至多是单样本熵的两倍。最后只对成功的移动再作一次条件化。

**点距未规定时能限制什么。** 在每个方向的不交行覆盖固定比例的标号、行长至少 $q\ge N^{1/a}$ 时，[1979](../../../notes/1979_one_short_resampling_sequence_for_all_rich_directions.md#path) 选定有界个方向，沿这些方向走一条短路径，使其余方向的大量点差都有往返表示。[1980](../../../notes/1980_removing_a_shared_reading_with_two_fixed_reference_directions.md#pairs) 预选常数对参考方向，在三件事同时发生时消去一次读数。[1981](../../../notes/1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#anchor) 为每个起点和块选一个参照时刻，限制可留在子字中的项。[1982](../../../notes/1982_real_perturbations_of_time_sets_and_weak_nets_for_curve_images.md#main) 给出便于检验的实例，允许各方向共用实数扰动。若只要求时刻表大小至多 $q^{1+\sigma}$，[1983](../../../notes/1983_sublinear_integer_dimension_for_rich_directions_with_arbitrary_time_sets.md#sampling) 的不交支撑抽样仍把整数坐标数降至 $O(q^{1-\sigma})$。这里的 $\sigma>0$ 很小，且依赖 $a$ 和覆盖比例。

**12 月 23 日研究进度。** 以 [12 月 23 日原件与复算](../../../experiments/handbook_20261223/README.md)中的 Q4480 为基准，[929](../../../notes/929_multiscale_binary_clocks_for_planar_weak_nets.md)、[931](../../../notes/931_variable_digit_widths_and_a_dense_low_coordinate.md) 先后改进平面构造。写 $X=\log_2\log_2 R$，$T=\log_2 X$，$G=(\log_2 R)^4\log_2\log_2 T/(X^2T\log_2 T)$。所得下界为 $\Omega(RG)$，允许输入集外的任意刺点。[934](../../../notes/934_integer_positions_with_span_proportional_to_the_number_of_records.md) 还在每轴 $b\ge C\log R$ 位的整点集上给出 $\Omega(R\min\{b,G\})$。原题仍隔着主幂差。

**时刻表的限制。** [1036](../../../notes/1036_a_prefix_packing_bound_for_the_four_exponent_construction.md)、[1037](../../../notes/1037_binary_decrement_operators_limit_even_correlated_clock_words.md)、[1038](../../../notes/1038_an_exponential_translation_loss_without_independent_marker_coordinates.md) 先把 931 的正向高度码与负向前缀分开。[1039](../../../notes/1039_a_half_norm_after_discarding_few_reverse_outputs.md)、[1040](../../../notes/1040_recoding_the_first_exception_and_the_sharp_prefix_loss.md)、[1041](../../../notes/1041_grouping_irregular_prefix_steps_by_their_product.md) 用两头共用的步号找出一小批反向输出，把第一次例外重编码成较小的起点表。允许跨位借位、相关表及不同层长，在给定的快速增长条件下仍要损失 $2^k$。[1042](../../../notes/1042_capacity_and_concentration_in_clocks_with_separated_marker_digits.md)、[1043](../../../notes/1043_the_optimal_rate_in_the_separated_prefix_clock_model.md) 进一步允许任意分层，在第 1042 篇的普通槽分离、段间距、区间集中度和独立偏移覆盖规则内，$S/W^4$ 恰可达到 $\Theta(\log\log T/(X^2 T\log T))$。下述末层重叠和多组短段已经越过这套规则。该结论不限制其他平面构造。

**12 月 24 日的平面下界。** [1207](../../../notes/1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md)、[1208](../../../notes/1208_balanced_last_level_and_a_short_clock_for_the_one_third_type.md)、[1209](../../../notes/1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md) 将重量降到三分之一，把末层的空余位置分给三个私有数字。[1214](../../../notes/1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md)、[1215](../../../notes/1215_the_exact_cost_of_terminal_overlap_in_single_start_prefix_clocks.md) 给出允许末层重叠、终点表相应缩小时的紧阶。[1210](../../../notes/1210_compressing_a_binary_marker_without_losing_the_common_shift.md)、[1211](../../../notes/1211_one_low_clock_with_summable_cost_across_all_larger_widths.md)、[1212](../../../notes/1212_fitting_both_clock_scales_to_the_same_position_inventory.md)、[1213](../../../notes/1213_the_two_scale_lower_bound_for_weak_nets_and_fractional_piercing.md) 改用短表支付不同宽度的费用，越过单首段的限制。[1216](../../../notes/1216_compressing_all_marked_layers_with_one_collision_deletion.md)、[1217](../../../notes/1217_a_dense_low_interval_and_moving_all_private_digits_to_the_top.md)、[1218](../../../notes/1218_a_dense_two_scale_planar_lower_bound_with_an_integer_bit_budget.md) 在每张表内按最后一次差异集中删重。写 $\ell=\log_2 T,\ \eta=\log_2 3-2/3$，令 $G_*=(\log_2 R)^4(\log_2\ell)^{\eta-2/3}/(X^2 T^\eta\ell^{2/3})$，则一般下界为 $\Omega(RG_*)$，每轴 $m\ge C\log R$ 位的整点集下界为 $\Omega(R\min(m,G_*))$。两者均允许任意实刺点。下一步仍需跨过一般凸集上下界之间的主幂差。

**逐线选位后的平面下界。** [1234](../../../notes/1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md)、[1235](../../../notes/1235_a_single_position_clock_with_summable_windows_and_no_short_initial_table.md) 把进位预留改成取每条原线最早的自由位。一个整数坐标分离尾数，保证这些提升实线在同一给定方向内两两不交。[1236](../../../notes/1236_marking_a_pencil_after_a_line_dependent_change_of_speed.md)、[1237](../../../notes/1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md) 因此仍能对任意实刺点只计一次所有给定方向。取 $G=(\log_2 R)^4/(X^2 T^\eta)$，得到 $\Omega(RG)$，一般位置整点每轴限 $m\ge C\log R$ 位时得到 $\Omega(R\min(m,G))$。[1238](../../../notes/1238_empty_convex_polygons_and_the_growing_hadwiger_debrunner_range_after_the_line_lift.md) 证明所选列在线上没有额外标号，传到空凸多边形和增长的 Hadwiger–Debrunner 参数。以上仍为下界，紧阶开放。

[1036](../../../notes/1036_a_prefix_packing_bound_for_the_four_exponent_construction.md)、[1037](../../../notes/1037_binary_decrement_operators_limit_even_correlated_clock_words.md)、[1038](../../../notes/1038_an_exponential_translation_loss_without_independent_marker_coordinates.md) 研究前缀表的容量。[1039](../../../notes/1039_a_half_norm_after_discarding_few_reverse_outputs.md)、[1040](../../../notes/1040_recoding_the_first_exception_and_the_sharp_prefix_loss.md)、[1041](../../../notes/1041_grouping_irregular_prefix_steps_by_their_product.md) 先只删一小批反向输出，再把第一次例外发生的输出重编码成新起点。[1042](../../../notes/1042_capacity_and_concentration_in_clocks_with_separated_marker_digits.md)、[1043](../../../notes/1043_the_optimal_rate_in_the_separated_prefix_clock_model.md) 证明在 1042 指定的四项规则下，931 的时刻编码率 $S/W^4$ 已达紧阶。这里 $S$ 是记录数，$W$ 是普通位置数。一般弱网仍没有匹配上界。

另外三份原件 [Q4541](../../../experiments/handbook_20261223/sources/Q4541.md)、[Q4542](../../../experiments/handbook_20261223/sources/Q4542.md)、[Q4544](../../../experiments/handbook_20261223/sources/Q4544.md) 研究上界反设中的重建、参数化和短环。它们保留几何前提。不能把给定关联和横坐标的重建当成无条件的平面弱网上界。

<a id="part-3"></a>

## 双二次投影和递归数位

[笔记 263](../../../notes/263_planar_weak_nets_by_separated_bending.md) 给出 $\Omega(R(\log R/\log\log R)^2)$ 的平面下界。每条线同时使用许多子集的凸包。一个外部点即使落入多条弯曲线的整凸包，也只能在至多两条线上绕开共同格点。[笔记 264](../../../notes/264_dyadic_directions_in_a_planar_weak_net.md) 以同一坐标对上的二进斜率将下界提高到 $\Omega(R(\log R)^2/\log\log R)$。[笔记 266](../../../notes/266_limits_of_quadratic_grid_replacement.md) 在固定坐标步长、一个坐标保持线性的二次型格线模型中得到匹配上界，并给出从替换下界反推尺度数的必要条件。

[笔记 272](../../../notes/272_two_quadratic_coordinates_for_planar_weak_nets.md) 让两个平面坐标都含二次项。平方差消去切线方向上的主项，余下的行列式包含三个独立指标，给出平面一般凸集的 $\Omega(R(\log R)^3/(\log\log R)^2)$ 下界。[笔记 273](../../../notes/273_rational_grid_curves_and_cubic_direction_counts.md) 将对应上界推广到沿格线的有理函数。对每个固定次数，在共同步长、边长和横向速度受控时已有紧阶。[笔记 275](../../../notes/275_progressions_sparse_supports_and_entropy.md) 用加法熵和素数幂分块处理任意实点支撑上的等差列，其中短列要求步向量有充分复用。

[笔记 293](../../../notes/293_four_direction_indices_in_planar_weak_nets.md#main) 把平面一般凸集的下界提高到 $\Omega(R(\log R)^4/(\log\log R)^3)$。同时编码方向编号和它的平方，行列式中消掉的第四个指标能独立改变横向速度。每个刺点最多留下四组方向需要按二进步长求和。[笔记 294](../../../notes/294_optimal_grid_growth_and_bits_for_four_indices.md#models) 因而在共同步幅的格盒模型，以及每个方向都有固定比例覆盖的共同步幅任意支撑模型中取得紧阶，横向速度可任意变化。一般凸集的上界也还没有匹配。[整数复算](../../../experiments/verify_four_index_bending.py)涉及方向编码、行列式、两层外推及二次矩。

**两段时刻表。** [平面下界](../../../notes/684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main)已提高到 $\Omega\!\left(\frac{R(\log R)^4}{(\log\log R)^{9/4}\log\log\log R}\right)$。沿用 [Keller 的方向相关取点](https://hexagonmath.org/2612.03333v1)，将四个粗指标与四个细指标放进[共用数位](../../../notes/682_four_fine_indices_on_a_shared_set_of_binary_positions.md#digits)。[斜率的平方项](../../../notes/683_separating_slopes_without_an_integer_direction_tag.md#main)按指数和共用坐标。[两参考法](../../../notes/681_marking_unequally_spaced_rows_by_two_slope_references.md#two)只在共同前缀内使用，避免前两条只差末位时无法外推。[精确复算](../../../experiments/verify_four_fine_indices.py)包含此反例。

**递归数位。** [平面一般凸集的新下界](../../../notes/688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main)为 $\Omega(R\Phi(R))$。$\Phi$ 的分子是 $(\log R)^4$，分母从二重对数开始逐层取幂 $9/4,9/16,9/64,\ldots$，到绝对常数处停。[奇数进制](../../../notes/685_two_injective_height_indices_from_recursive_binary_positions.md#main)同时保住两个高度编号。[短区间费用与覆盖率](../../../notes/686_uniform_interval_counts_and_coverage_through_every_time_scale.md#main)不依赖层数。[十六位修正](../../../notes/687_a_small_slope_correction_shared_by_all_coarse_indices.md#prefix)只处理主项接近抵消的情形。[整数与有理数复算](../../../experiments/verify_recursive_time_codes.py)包含偶数进制失败的实例。还可使所有查询都为[相对于样本的空凸多边形](../../../notes/691_piercing_and_hadwiger_debrunner_consequences_of_recursive_times.md#main)，并在 $3\le q\le c\Phi(p)$ 内得到 $\mathrm{HD}_2(p,q)>p$。

[相关增量熵界](../../../notes/689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main)推出[四位置共同平移的计数上界和接近等号时的必要条件](../../../notes/690_the_seven_fourths_exponent_for_four_translated_positions.md#upper)。在这一模型中，$7/4$ 的记录数指数及相应的 $9/4$ 二重对数幂次已定。尚未确定计数的乘法误差、附加短区间条件后的精确阶，或一般凸集的紧阶。进一步改进主幂次要检查能否利用重复高度，或改变由四个位置共同平移的编码。

[笔记 295](../../../notes/295_speed_levels_without_a_common_step.md#local) 在每一档速度单独选锚点。每个步向量都有固定比例的不交列覆盖时，去掉共同步幅后，上界与共同步幅情形只差一个 $\log\log R$ 因子。[笔记 296](../../../notes/296_short_integer_models_for_popular_differences.md#main) 证明反复出现的点差可以同时编为 $O(\log^2 N)$ 位的整数，所有短加法关系双向保持。由此[笔记 297](../../../notes/297_modular_anchors_for_polynomially_many_steps.md#main) 在步向量数至多是列长的固定次幂时去掉最后这个因子。另见[笔记 298](../../../notes/298_sparse_boxes_and_rounding_a_linear_speed.md#main) 的稀疏格盒，不限各边长比或方向覆盖率。共同步幅、步向量数受控、可由线性形式近似速度且步分量受控三种情形各有紧阶。任意步向量数的一般情形仍有缺口。上述上界只对等差列的半数子集查询成立。[复算](../../../experiments/verify_progression_anchors.py)覆盖整数模型、闭路、速度档和模素数锚点。

<a id="part-4"></a>

## 不同表之间的平移成本

**平面下界构造中的多表平移。** 若每层从若干短表中各取一项相加，只在整步两端检验位置，则在逐层允许固定正比例组合时，[前缀损失指数仍至少为 $\eta$](../../../notes/1449_sharp_prefix_costs_for_sums_of_several_markers.md#main)。每层恰用 $r$ 张表，且每张表长至少为该层步号数的固定正幂时，紧指数为 $r\eta/\log_2(r+1)$。证明使用[中间状态的质量截断](../../../notes/1447_products_of_translation_steps_with_unrestricted_intermediate_states.md#main)和[条件熵分割](../../../notes/1448_decomposing_a_translation_table_by_conditional_entropy.md#main)。在允许组合[任意稀疏](../../../notes/1450_an_unconditional_gap_for_prefix_codings_from_sparse_sums.md#main)时，早期估计较弱，两表的缺口已由下条补上。这些界只约束编码方法。

**两表稀疏选取的紧界。** [2215](../../../notes/2215_overlap_through_one_intermediate_reading.md)、[2216](../../../notes/2216_resampling_implicit_positions_for_sparse_translation_tables.md) 固定步号重抽中间读数，交叠恢复只用一份尾部。[2217](../../../notes/2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md)、[2218](../../../notes/2218_a_sharp_prefix_bound_for_two_arbitrarily_sparse_lists.md) 只检验首尾及外推码，允许跨层任意删边。每步至多两张短表时，任意稀疏选取的紧指数仍为 $\eta=\log_2 3-2/3$。至多 $s$ 张表时至少为 $\eta/\log_2(1+\lceil s/2\rceil)$。[2219](../../../notes/2219_two_sparse_lists_per_slot_in_the_ordinary_prefix_budget.md) 在固定特殊槽的三列普通预算中也排除了每层两张短表稀疏相加的增益，整串支持的损失见该文式 (2)。

**早期的四重对数界。** 记 $\log^{(i)}$ 为第 $i$ 次迭代对数。[纵向最大覆盖权的增量](../../../notes/1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main)给出[只计起点横坐标熵的矩形估计](../../../notes/1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main)，只损失密度倒数的三重对数。[沿树相加](../../../notes/1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main)将任意平面点集的弱网上界改进为 $O(R^{3/2}\log R\sqrt{\log^{(2)}R\,\log^{(4)}R})$。另见[反序尾号构造的精确深度](../../../notes/1468_why_independent_reversed_tags_do_not_separate_rectangle_depths.md#main)和[两轴分位的同时耦合](../../../notes/1469_coupling_opposite_coordinate_partitions_for_rectangle_selection.md#main)。树分割上下界相差至多序号数的三重对数，手册第 2 问紧阶仍开放。

**早期平面下界首次把二重对数的指数降到 2 以下。** [四列平移的熵判据](../../../notes/1505_an_entropy_criterion_for_translating_four_position_tables.md#main)配合[十一行五列整数表](../../../notes/1506_a_five_column_integer_witness_below_the_second_power.md#main)，经[公用线性形式压缩](../../../notes/1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main)与[省去一个平方项的投影](../../../notes/1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main)，将平面一般凸集弱网下界提高到 $\Omega(R(\log R)^4/(\log\log R)^{1.96725})$。写 $G=(\log_2 R)^4/(\log_2\log_2 R)^{1.96725}$，输入限 $m\ge C\log R$ 位时有 $\Omega(R\min\{m,G\})$。对于 $M\ge R$ 个以内的测试和 $L=1+\log_2(M/R)\le G$，[有限族紧阶](../../../notes/1509_the_size_of_a_test_family_and_empty_convex_polygons.md#main)为 $\Theta(RL)$。第 2 问的主幂差仍在。

**平移表能达到的指数。** 令 $m_s$ 是记录 $s$ 可用的平移数，原有四列与移后四列的值数都不超过 $K$。只要一个带符号的和能区分记录，[单列条件熵](../../../notes/1514_a_four_thirds_bound_for_translated_position_tables.md#main)与[两列计数](../../../notes/1515_a_product_bound_for_the_three_halves_obstruction.md#main)分别给出 $4/3$ 和 $3/2$ 的指数下限。[两次条件独立抽取](../../../notes/1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#main)进一步给出 $\sum_s m_s^{13/8}\le K^4$，对含挠元的交换群也成立。结合后来的[构造](../../results.md#r06t)，四列表的指数满足 $13/8\le\gamma\le\beta$，其中 $\beta\approx1.94007526$。这一限制只适用于位置表。

**四列的取值数很接近平移数时。** 假设每条记录有 $M$ 个平移。若 $0\le s=K-M\le M/20$，则整数表的最大记录数[恰为](../../../notes/2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main) $\Theta(K(s+1)^{3/4})$。更一般地，若 $\log K/\log M\to1$，[分组重抽](../../../notes/2055_resampling_in_blocks_to_control_dependent_increments.md#main)让四个原位共享一部分信息，给出[最优主幂](../../../notes/2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) $S\le M^{7/4+o(1)}$。在这个范围内，$(4\log K-\log S)/\log M$ 的极限下确界为 $9/4$。

**原位与移后位共用集合时。** [690](../../../notes/690_the_seven_fourths_exponent_for_four_translated_positions.md#main) 已给出固定比例时的 $7/4$ 主幂。每列前后共用同一个至多有 $K$ 个值的集合，且 $20s\le M$ 时，[2060](../../../notes/2060_sharp_dense_shift_counts_with_reused_alphabets.md#main) 把记录数的精确阶定为 $\Theta(K+s^{7/4})$。[2061](../../../notes/2061_choosing_the_length_of_mixed_resampling_blocks_by_entropy_growth.md#main) 对一般固定比例将 $\log S$ 相对 $\tfrac74\log K$ 的上界误差改进为 $\exp(O(\sqrt{\log\log K}))$。

**允许更大取值数。** [2057](../../../notes/2057_moment_bounds_for_four_positions_and_the_entropy_of_the_shift.md#main) 给出 $S M^{7/4}\le K^{65/16}$ 和 $S M^{23/12}\le K^{25/6}$。想逼近 $13/8$，须有 $K\ge M^{2-o(1)}$，均匀抽记录再抽平移时，平移熵为 $(9/4+o(1))\log M$。[2058](../../../notes/2058_entropy_and_conditional_independence_near_thirteen_eighths.md#main) 用 52 个非负项确定近等号关系。[2059](../../../notes/2059_information_from_repeated_shifts_near_thirteen_eighths.md#main) 控制重复抽平移后还能读出多少新信息。

**平移表的可达主幂。** 给任意实表 $|F_{ij}|\le T$，若把 $(F_{ij}+u+v)^m$ 按 $(i,u)$、$(j,v)$ 排列后秩至多 $r$，令 $e$ 为满足 $\binom{e+m}m\le r$ 的最大整数。[混合导数](../../../notes/1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#main)与[一致矩形划分](../../../notes/1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#main)给出[平移弱网的主幂上界 $e$](../../../notes/1566_sharp_weak_net_exponents_for_translates_with_low_rank_power_tables.md#main)，固定足够大维数可达。每个测试需在一行的定宽带中取正比例列数的标号，标号可任意映入欧氏空间。[逐对权和取整](../../../notes/1567_stability_of_the_translation_bound_with_pair_weights_and_rounded_residuals.md#main)也有相同限制，[相位矩阵](../../../notes/1568_approximation_of_oscillatory_matrices_by_rectangles_and_a_matching_fourier_grid.md#main)在精确秩条件下给出匹配例。用坐标和一项公共高度读出完整平移平方表时，五维主幂为二。一般凸集没有这一限制。

<a id="part-5"></a>

## 沿价格递推和列长分配

**沿价格递推得到的平面上界。** [带下限的坐标熵](../../../notes/1644_entropy_with_a_floor_from_a_bounded_price_range.md#main)把所需的价格比与坐标总数分开。[两套细分](../../../notes/1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#main)中，最大值增量沿链相加，较小的坐标代价沿反链相加。[逐行整理价格档](../../../notes/1646_ordering_the_price_classes_in_each_row.md#main)给出了[五重对数界](../../../notes/1647_a_fifth_iterated_logarithm_for_planar_weak_nets.md#main)。[逐列合并纵向区间](../../../notes/1649_adaptive_ordinate_partitions_and_intervals_of_common_cells.md#main)后，两端同格的层数构成区间。按区间长度求和可[去掉价格递推前的对数因子](../../../notes/1650_reducing_the_price_range_without_a_logarithmic_loss.md#main)。这条路线对任意平面有限概率给出的[上界](../../../notes/1651_a_log_star_loss_for_planar_weak_nets.md#main)为 $O(R^{3/2}\log R\sqrt{(\log\log R)A^{\log^* R}})$。其中 $A>1$ 为绝对常数，$\log^* R$ 为把 $R$ 取二进对数至不大于一所用的次数。剩余因子比固定次数迭代对数的任意正幂都慢，但仍未得到统一价格界，主幂仍是 $3/2$。

**平面一般凸集的对数幂改进。** [斜率和截距的秩分块](../../../notes/1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main)定位共同横距档，[对方向与内接四边形同时配权](../../../notes/1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main)后可[抽取严格凹行](../../../notes/1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main)。用[辅助行段传递横向间距](../../../notes/1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main)，再以[七点行列式排除高密度有序表](../../../notes/1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main)。由此[先得到的上界](../../../notes/1667_saving_a_fixed_power_of_the_logarithm_in_planar_convex_weak_nets.md#main)为 $O(R^{3/2}(\log R)^{1-\delta})$，$\delta>0$ 是绝对常数。此法不要求任意排列的耦合猜想。手册第 2 问仍有主幂差距。

[递归取点](../../../notes/685_two_injective_height_indices_from_recursive_binary_positions.md#main)还给出[空凸多边形和增长参数的 Hadwiger–Debrunner 下界](../../../notes/691_piercing_and_hadwiger_debrunner_consequences_of_recursive_times.md#main)。[相关增量的熵界](../../../notes/689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#main)解释了[四个位置共同平移的首项指数](../../../notes/690_the_seven_fourths_exponent_for_four_translated_positions.md#main)，该计数上界只适用于相应的数位模型。

<a id="part-6"></a>

## 四列模型的进一步限制

位置表的熵指数只约束这一类构造。三正列的高斯优化见[1766](../../../notes/1766_the_optimal_gaussian_for_the_three_positive_columns.md#main)。参看[1682](../../../notes/1682_a_factorization_test_for_the_two_output_translation_exponent.md#main) 和 [1683](../../../notes/1683_a_half_integer_center_for_the_planar_weak_net_lower_bound.md#main)。

[2022](../../../notes/2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md#main) 用有理候选值核验 [1811](../../../notes/1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) 的三种倍率计算，得到 $3.8888650793441<\xi<3.8888650793443$。这是一个可行表的数值，未证明整体最优或唯一。
