# 固定胖度椭圆的并集复杂度与任意点集上的强网

**可变轴比的后续结果。** [129](129_uniform_ellipse_aspect_bound.md) 和 [130](130_uniform_dual_ellipse_aspect_bound.md) 给出对 $R=1/\varepsilon\ge2$ 和 $c>1$ 一致的书面证明。允许轴比落在整个 $[1/c,c]$ 内，常数与 $c,R$ 都无关。

| 选取对象 | 最坏强网大小 |
|---|---|
| 输入点，命中重椭圆 | $\Theta(R[\alpha(R)+\min\{\ln R,\ln(1+\ln c)\}])$ |
| 输入椭圆，覆盖深点 | $\Theta(R[\ln(2+\alpha(R))+\min\{\ln R,\ln c\}])$ |

单一轴比另计，两者均为线性阶。下文固定区间的 Lean 证明范围保持不变。

令 \(F_c(\varepsilon)\) 为半轴比落在 \([1/c,c]\) 内的轴平行开椭圆在任意非空有限平面点集上所需的最坏原始强网大小。记 \(r=1/\varepsilon\)，\(L(r)=1+\log^*(2+r)\)，\(\alpha\) 为逆 Ackermann 函数。

**完整 2b 的精确阶。** 对任意固定 \(c>1\)，
\[
                       F_c(\varepsilon)=\Theta_c(r\alpha(r)).
\]
更一般地，任意事先固定的正宽轴比桶 \(0<l<h<\infty\) 都有同样的最坏阶。上界允许端点和开闭混合查询，且可取 \(O((1+\log(h/l))r\alpha(r))\)。下界在限制轴比严格位于桶内、全族共含原点且只要求命中严格重范围时仍成立。见 [定理、证明路线和复核表](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) 与 [Lean 上下界统一命题](../lean/analysis/EpsNetsAnalysis/TwoB/Sharp.lean)。固定单一轴比时最坏值为 \(\Theta(r)\)，参见[精确分界和最坏值的取得](38jw_single_ratio_and_exact_finite_extrema.md)。

**否定线性界。** [38jl](38jl_recursive_realization_by_full_cubics.md) 证明一族具有共同二次截距律的全轴三次式可严格实现任意深度的单侧递归切表。[38jm](38jm_superlinear_strong_nets_in_every_ellipse_bucket.md) 给出抽样和三次式到真实椭圆的直接代换。[38jn 的定量证明与 Lean 复核](38jn_formal_proof_and_second_moment_for_full_2b.md) 覆盖任意预先固定的正宽轴比桶和全部 \(0<\varepsilon<1\)。在相应的互异有限点集上，每张原始强网均满足 \(\varepsilon|N|>\alpha(1/\varepsilon)/1\,600\,000\)。全部见证椭圆可共含原点，开闭两种边界均成立。[原问题的量词取反](../lean/analysis/EpsNetsAnalysis/TwoB/Goal.lean) 直接否定了桶常数依赖轴比区间的线性界。

**整数证书。** [38jx](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md) 证明正宽桶中的最坏值可在整数点、整数中心和正整数半轴上精确取得。另有一个只用整数和有限集合表述的下界，允许所有列严格含原点且无触边。给定待排除的线性常数后，充分小的倒数门槛可先于桶宽选定。见 [Lean 整数下界](../lean/analysis/EpsNetsAnalysis/TwoB/GridHard.lean) 与[十五点样例](../experiments/ellipse_evidence/verify_integer_2b.py)。

**点集的几何限制。** [38jy](38jy_local_ellipses_and_exposed_convex_data.md) 用另一条圆弧代换，把所有中心和半轴限制到一枚预定椭圆的任意小参数邻域。[38jz](38jz_one_smooth_arc_for_all_thresholds.md) 证明门槛选取前就能固定一条处处非零曲率的光滑弧，使任意短的初始段都达到同阶下界。[38ka](38ka_analytic_arcs_and_infinite_order_contact.md) 则证明固定实解析紧弧对全部轴平行椭圆有线性强网。对固定的非零曲率光滑紧弧，单桶线性界若失败，就有一枚真实桶内椭圆与弧无限阶接触。

**同一构造的推论。** [38jo](38jo_transposed_tables_and_sharp_dual_nets.md) 得到固定桶对偶强网的精确阶 \(\Theta(r\log(2+\alpha(r)))\)。[38jp](38jp_depth_two_pairs_and_real_envelopes.md) 给出二重覆盖列对数、全轴三次式包络以及固定桶椭圆并集复杂度的同阶上下界 \(\Theta(n(1+\alpha(n)))\)。这些下界及主结论均可从 [Lean 统一入口](../lean/analysis/EpsNetsAnalysis/TwoB/All.lean) 构建。

**阅读顺序。** 38jl 与 38jn 证明下界。上界可读 38jq–38js 的书面证明，也可按 38jv 的路线读 38jt、38jr、38ju 及对应形式证明。两端均不依赖下列历史上界路线。后续方向见 [C4 变化轴比与支撑弧](132_research_frontiers.md#c4)、[C3 样本套数](132_research_frontiers.md#c3) 和 [C7 包络与实现](132_research_frontiers.md#c7)。[按主题查看 38 系列](research_sources.md)。

**回看谱半径与后缀计数。** 在 [38ig §3](38ig_unique_mixed_pairs_and_cross_row_mass.md) 所述提取成立的前提下，\(|Y|/s_+\) 可任意大。于是对每个固定 \(c>0\)，在 \(|Z|\ge c|Y|\) 上选对所得的谱半径下界 \(|Z|/(s_+-1)-1\) 也可任意大，无法统一压成常数。[38ja](38ja_full_window_quadratic_exclusions_and_shared_envelopes.md) 给出的共同二次比较可以导出 [38jb (4)](38jb_triangular_signs_on_all_retained_suffixes.md) 的逐横标容量界。若一批用途满足 \(E\ge c m\) 且 \(E/s\) 很大，则同篇 (5) 强迫至少 \(c(E/s-1)/2\) 个两两不交的正权后缀段。因而在这种规模下，逐横标容量仍允许总量很大。这里是对旧推导的条件解读。反例与匹配上界均不依赖这两条提取路线。

**早期上界。** 令 \(a(r)=1+\alpha(\max\{2,r\})\)。[深度二列对的原始网证明](38u_primal_nets_from_depth_two_pairs.md)给出 \(F_c(\varepsilon)=O((1+\log c)r\,a(r)\log(2+a(r)))\)，同一证明还有递推改进（[完全展开到底消去全部对数因子，并附对偶强网的 \(O((1+\log c)r\log(2+\alpha((1+\log c)r)))\) 上界](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md)）。单桶是否线性，等价于能否排除[两侧度同阶增长的无四圈点–椭圆关联图](38t_regular_incidence_obstruction.md)。[两点抽样与共刺局部化](38v_sampling_two_points_localizes_single_bucket.md)进一步把实几何问题缩到同一窄角窗内的近圆族。

[原始与对偶的等价](38x_duality_of_linear_strong_nets.md)表明，对输入椭圆作线性规模的深点覆盖也足以解决完整问题。[形状参数的上凸层定理](38y_upper_envelope_of_shape_lines.md)给出一类允许任意多个轴比和任意中心的线性子情形。[六点分离证书](38w_no_common_cubic_coordinates.md)说明任意窄窗内的全部真实迹可能无法用同一组三次多项式坐标表示。

[等面积子族](38aa_equal_area_ellipse_nets.md)及[对数尺度与对数轴比成仿射关系的子族](38ab_scale_shape_secants.md)各自有线性原始强网。其三点公式适用于任意椭圆，右侧的割线斜率在完整族中可随两列改变。[锚点与同心内核](38z_anchored_ellipse_cores.md)给出整星分隔及局部核的 Voronoi 条件。

[一维形状集定理](38ad_finite_shape_thresholds.md)处理了每个固定的半代数形状曲线，包括孤立临界形状；常数依赖曲线。若把形状范围放宽到任一闭包有正测度的固定参数集，则[仍与完整问题等价](38ag_positive_measure_query_restrictions.md)。[逐次数的 Chebyshev 形状律](38ai_universal_single_parameter_ellipse_family.md)把缺口具体化为同一组多项式曲线上的线性系数能否一致有界。[一条非退化近圆光滑形状曲线](38ae_one_smooth_shape_curve_contains_all_cubic_traces.md)已经可以实现全部有限严格三次迹。

[全局列切点的有限障碍与共锚星序](38ac_obstructions_to_global_column_cuts.md)、[真实四点交替及临界度量证书](38af_alternating_shallow_certificates.md)和[共轭斜率区间](38ah_kinetic_fenchel_cells.md)给出了假想高核所受的逐列、逐行约束。[下凸壳上的交错匹配](38aj_lower_shape_hull_crossing_matchings.md)显示，即便形状线均有下包络见证，同侧弦仍可出现任意大的交错匹配；该例的行度有界。

[共线中心定理](38ak_collinear_centers_and_three_chord_slopes.md)允许每条查询独立选择两半轴，在任意同一直线上的中心已有 \(O(1/\varepsilon)\) 原始强网，常数与方向无关。它的三弦中心割线公式同样适用于任意中心；与形状公式结合可得[混合割线不等式](38al_mixed_shape_center_secants.md)。对中心受一条光滑曲线约束、尺寸与度量仍独立的情形，[局部二阶条件](38am_second_order_center_resonance.md)指定了还可能困难的查询方向和尺寸。

[中心与度量沿同一条固定半代数曲线](38an_one_center_metric_curve_with_free_radius.md)时，半径仍可自由变化，原始强网线性。这一结论也覆盖紧参数区间上的实解析轨迹。证明以每个原始数据点为一个函数标签，直接控制两个标签三交处的二阶差商。

[逆度量随水平中心取任意正凹函数](38ao_concave_metric_height_and_linear_two_traces.md)时，竖中心和半径都可自由选择，原始强网有统一线性界；[固定解析逆函数](38aq_free_vertical_center_analytic_horizontal_binding.md)也给出线性子族。对真凸二次度量，[完整双点迹构造和顶点极限](38as_convex_quadratic_metric_and_vertex_limit.md)解释了双点迹总数在非临界段就可达到二次。

对完整单桶，[固定截面的平面 Voronoi 计数](38ap_voronoi_charges_and_quadratic_flatness.md)及[旋转参考度量的角区间计数](38at_rotating_reference_metrics_and_directional_flatness.md)说明，假想高最小度核中，同列多数成员的二次式值之差必须远小于两点间距的平方。这个条件同时适用于整列许多点对。[精确空接触的三交模型](38ar_empty_support_star_barrier.md)区分了真实二次曲线条件和组合上的交替限制。

[一对固定紧参数弧上的等价问题](38av_compact_semiconvex_data_and_query_arcs.md)进一步限制了数据和查询：若完整线性界失效，可把无界网乘积集中到一条总转角任意小的半凸数据弧与一条实际椭圆参数弧上。两条弧仅在唯一积聚端点处没有要求解析延拓，极限椭圆非退化。

[三阶接触方向的显式判别](38ax_triple_contact_directions_and_transverse_clusters.md)给出紧参数集的线性充分条件、横截合并树的世袭并集界，以及一次三交匹配中四个参数的定量限制。[地形可见性与真实凸化](38aw_terrain_visibility_does_not_extract_convex_cores.md)给出允许少数非成员的凸位置诱导限制；[高关联行的拆分与二阶曲率](38ay_star_splitting_and_two_sided_curvature.md)解释统一双侧曲率的条件。[多锚复制](38au_multianchor_replication_barrier.md)控制有界分支的相容空接触层级；[两个端口的三次图实现](38az_nivasch_two_ports_cubic_realization.md)研究另一种允许普通块有严格余量的构造。这些量词均保留了完整单桶的问题。

[连续区间切分的熵收费](38ba_interval_cut_entropy.md)约束同一批高关联在多个物理小窗的分布；[Reed–Solomon 交矩阵与共同点权](38bb_agreement_rigidity_and_ellipse_stars.md)将一般坐标的精确同分与实际开椭圆的近似同分分别落实为一个关联数界和一个可计算的条件数检验。

[矩交换与原始内外点的费用差](38bc_approximately_balanced_moment_transports.md)和[扩张半径后的薄层关联](38bg_thin_shell_bootstrap_and_shape_clusters.md)给出假想高核中每个典型真关联附近的原外点。扩张后的关联表允许产生四圈，判断下界时仍须看原始点和原始查询实际给出的整张表。[笛卡尔树](38bd_cartesian_tree_of_ellipse_peaks.md)控制各列的峰位置及搜索路径；[两端度量的 Delaunay 间隙](38bh_one_delaunay_gap_per_missing_trace.md)为一条避网查询的大多数成员同时指定两对蓝锚。

[公共坐标的刚性与相切子族](38be_birational_rigidity_of_ellipse_cores.md)、[循环分数的限制](38bf_cyclic_scores_of_axis_ellipses.md)给出对具体构造的检验。[平移封闭关联族及等距网格](38bi_linear_nets_for_abelian_translates.md)和[一参数径长模板的任意伸缩](38bj_vertical_translates_and_radial_templates.md)给出新的线性强网子情形。完整单桶允许任意有限原点集，也允许归一化中心和两轴形状独立变化。

[空支撑极限的接触位置与参数分层](38bk_contact_strata_of_incidence_limits.md)区分了固定物理尺度上的接触与继续缩放后的真假标签。[热带单项坐标与两项高度](38bl_tropical_monomial_abscissae_and_bounded_heights.md)给出单项坐标的线性子族，也把一个具体两项模板的难度定位到四项一元多项式下图。[三维弱半空间的共同平坦](38bm_weak_halfspace_flat_concentration.md)表明，单次三维投影即使允许逐项用原标签打破平局，也会在假想大度数真核上产生正比例的严格判错。

[有限行上的四项与三次下图](38bn_seven_row_signed_transfer_for_quartic_charts.md)区分了固定横坐标与允许重新取间距的转移。[逐行竞争列与多项式转移](38bo_competing_columns_and_polynomial_transfer.md)给出保住原真关联同时排除原假关联的插值条件。[高围长中的成组交错真星](38bp_ordered_bundles_of_ellipse_stars.md)说明，若完整线性界失效，原始横序上须有成对的有序窗口，每组可容纳任意预定数目的真椭圆，每条椭圆在对应两窗均保有固定比例的原成员。

[共同行权与临界曲率](38bq_common_row_weights_and_critical_curvature.md)给出可精确保留无界轴比难例标签的行权，并在真实凸链上给出五行的形状次序与六行禁形。[四项模型的双接触族](38br_weighted_double_contacts_in_quartic_chart.md)在任意正端点、任意行高上有线性原始强网。[近正则稀疏表的假阳性代价](38bs_false_positive_cost_of_single_bucket_realization.md)允许重新放置所有点和椭圆，定量限制在同桶模型中保留正比例真边所需的平均深度。

[完整的 Nivasch 三阶三宽表](38bt_gluing_the_full_third_order_three_width_table.md)给出 12,799 行与 3,072 列的真实近圆实现，并检验继续粘接内模块的二阶接触条件。[独立竖移的双接触列](38bu_column_offsets_and_two_critical_abscissae.md)允许三个自由参数，以在同一横标相遇的宽度档数控制原始强网。[单公共切线的远端与尖端](38bv_one_common_tangent_away_from_the_contact.md)允许两个半轴独立变化，证明远离切点的重查询有线性网，并在归一化的尖端高度带 \(S^3\le\sqrt{x}\le S\) 上给出不依赖 \(S\) 的线性界。

[尖端的跨档星与参数收缩](38bw_tip_stars_and_cross_band_freezing.md)从原无四圈表推出共切点附近的地形和形状比较条件。[真实上弧的多位置切线读数](38bx_slope_order_tests_for_true_upper_arcs.md)适用于一般单桶的共同上弧窗；它用多处切线排序约束同一批原列，并给出按这些次序分组时的线性计数。

[截面扫掠与纵中心上的凹形状](38bz_kinetic_sections_and_concave_shape_graphs.md)证明一般轴平行椭圆在 \(Q_i=(b_i/a_i)^2\) 随纵中心离散凹时有绝对线性原始强网，允许水平中心与尺寸自由变化。无界度假想核中，多数列在两个轴向均须有大量彼此分离的失撑区间。[曲率切口与形状割线](38cb_shape_secants_and_curvature_cuts.md)覆盖非横、非竖小弧窗上的二次形状图及一部分严格凸形状图。[共切截口与双侧旗标](38by_tip_truncations_and_inverted_shape_order.md)给出利用原始真成员的参数比较及稀疏计数。[动力凸包的深处反例](38ca_kinetic_hulls_and_shallow_ellipse_pairs.md)区分壳边数与原始恰二列对数，即使前者为二次量级，见证也可以位于所有查询内部。

[按形状数计并集与抗删度量区间](38cg_shape_values_in_union_bounds_and_robust_metric_intervals.md)把单桶的逆 Ackermann 因子改为形状种数与样本规模两者的较小值。由此，两侧真度在 \([d,Bd]\) 的无四圈核须有许多两两不交的可重拟度量区间，即使容许为每列重选中心、半径并改变 \(c_Bd\) 项标签。[固定纵中心的凹图重拟](38cd_concave_refitting_and_disjoint_triple_certificates.md)另给三列同时受阻的原行证书。[峰切口](38cc_peak_curvature_and_crossing_chords.md)覆盖二次形状律的水平切线窗及换轴后的单个导数倍数带。[共同切线的完整凸形状律](38ca_kinetic_hulls_and_shallow_ellipse_pairs.md)在全平面得线性原始网。

[用共同二次式平方点线入射](38ce_squaring_line_incidences_against_one_quadric.md)限制了真实无四圈胖椭圆表中能用同一仿射读数标记的真项数。对 \(E_i=\{L_i^2<S\}\)，[两条根轴的证明](38cq_two_radical_axes_for_one_common_quadratic.md)给出固定胖度下对共同二次式 \(S\) 一致的线性原始网，计入整个开迹。[内外阈值证明](38cf_buffered_common_quadratic_ellipses.md)和[负定正域的实体圆盘证明](38cj_exact_hyperbolic_gradient_circle_bands.md)提供独立的受限情形。一般位置的三枚椭圆即可能没有共同 \(S\) 的几何表示。

[行的物理次序与列的度量区间](38ch_shape_order_and_separated_row_cuts.md)将正比例标记的可分隔性化为原样本直弦的平面性。[任意点位的交叉弦](38cl_global_crossing_families_and_shape_witnesses.md)说明，高核须同时出现线性多条两两横交的实际私弦，度量区间与弦的绝对斜率严格反序。[高围长组合构造](38ci_local_interval_piercing_high_girth_barrier.md)给出了每行可共用一个形状值、但任意预定数量的形状值只能覆盖稀疏子图的抽象表。

[平行测线与树宽](38ck_parallel_fibres_and_treewidth_of_true_cores.md)限制了承载正比例真边的子图。[共点直线的两个切点半径](38cm_radial_probes_for_pencils_of_lines.md)和[同心圆、共焦椭圆的探测](38cn_radial_probes_and_confocal_level_curves.md)给出原始截面的扫掠方法。[任意测线的对偶二次曲线](38cp_arbitrary_line_fibres_and_dual_conic_sections.md)证明，对落在任意 \(s\) 条实直线上的原点，单桶强网上界里的 \(a(r)\) 都能换成 \(a(\min(s,r))\)，无须控制直线间的位置、夹角或椭圆的尺度跨度。一般原点集所需的测线数仍无统一上界。[同一浅锚的方向矩](38co_directional_links_of_true_ellipse_stars.md)在没有测线限制的原核中，给出相邻列在一批真正较深成员上的横序嵌套条件。

[二维代数线性系的载体定理](38cr_linear_systems_of_algebraic_carriers.md)给出相同的定量界，覆盖任意共点圆族和任意圆心共线的圆族，允许每圆独立取半径及查询任意改变尺度。[任意代数载体的次数界](38cs_true_ellipse_queries_on_any_algebraic_carrier.md)进一步允许全部原行落在任意非零次数 \(D\) 的代数曲线上，把该因子换成 \(a(\min(D,r))\)，外部常数与次数无关。这涵盖中心和半径均可独立指定的 \(s\) 个圆，取 \(D=2s\)。

[两个分离端口窗](38ct_quartic_full_bipartite_ports_block_matching_rows.md)给出三交下图上的线性子情形，并限制了高核中各列的真实跨度能共用多少切点。[四个共用的质量窗](38cu_separators_and_four_ordered_mass_windows.md)从任一假想高核抽出两簇列，强迫其各自有正比例的成员交替落入四个分离的横窗；所得两簇本身的最低行度尚无保证。

[纵半轴与中心离基线距离成固定比例](38cv_vertical_radius_proportional_to_center_height.md)时，除比例恰为一的共切情形，任意水平中心和水平半轴都有线性原始强网。每份实例用同一比例，常数在避开零与一的紧参数集上一致。[固定根轴系数的定理](38cq_two_radical_axes_for_one_common_quadratic.md)另允许每列独立改变常数项；对全族，两项系数可同时独立变化。

[纵端点乘积固定](38cw_fixed_product_of_vertical_endpoints.md)的椭圆在低半域有线性强网，大尺度高半域仍包含全部共切有限表。[共切尖端的秩块计数](38cy_shallow_pairs_in_gaps_of_tangent_centers.md)表明，若这条共切分支有高核，正比例原列必须各自在许多物理分离的短秩块中有真成员。[九行九列的空接触证书](38cx_three_regular_empty_ports_and_latin_obstruction.md)给出两侧每个顶点度数恰为三的实际有限接口；该度数固定。

[从真实支撑点出发的交叉不等式](38cz_transport_between_ellipse_support_points_and_private_rows.md)适用于完整轴平行族。任一对各自独占的成员连线，有半圈共同支撑方向禁止它们相交；发生交叉时另有定量的速度差损失。[严格双窗细分](38da_strict_two_window_refinement.md)控制满足两处真实成员要求的递归构造。[有序森林的精确实现](38db_linear_ordered_forests_are_real_ellipse_tables.md)说明固定半径内的任意大局部度数仍可兼容真近圆，反例需要控制整个有限图。

[相邻真行间的二次式窗口](38dc_adjacent_true_rows_and_quadratic_windows.md)给一般椭圆反例核中的每条典型列找到线性多个不交真行间隙。每个间隙内，两批各有线性多枚的实际邻列必须把所有横向插值的两个根同时放在这一个间隙内。[共切模型的同一平面分隔](38dd_forced_row_pairs_and_ordered_shape_polygons.md)研究删去共享标号后的整行凸包。

[两个奇异度量的中心锚](38dh_rank_one_anchors_and_vertical_sections.md)在东北窗把每枚左侧见证的等法向位置限制于同一相邻真隙，并给在水平中心前缀可见的族构造共同平面截面与线性原始强网。

[优先级树路径与只冻结首端的块表](38dl_priority_tree_paths_and_frozen_first_ports.md)给出一个无四圈、列度严格随递归增长、却在一切限制上有统一线性原始强网的构造。[三次模型的真实尖点](38di_contact_nerves_and_two_projected_orders.md)把一般有限严格三次下图移入近参考直线的真椭圆，并对这类椭圆在固定紧区域的尖点窗以外建立线性界。

**此前的浅切割界。** 下文保留这一证明及其几何估计。完整范围族满足
\[
       F_c(\varepsilon)
       \ \le\ (1+\log c)\,r\,L(r)^{\,1+o(1)}
       \qquad(r\longrightarrow\infty)
\]
（可在右端另乘绝对常数）。证明的几何部分给出单桶任意 \(m\) 个椭圆的并集复杂度 \(O(m\,2^{O(\alpha(m))})\)。强网部分沿用[定理 34.4 的纸面浅切割证明](34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md)，重新计算逐层代价。去掉 \(L(r)^{1+o(1)}\) 仍是开放问题。

## 1. 四交点要求尺度可比且有大块公共内部

考虑单桶 \(1\le a/b\le2\)，其中 \(a,b\) 是水平、竖直半轴。取两个具有四个互异横截交点的椭圆，记水平半轴较小者为 \(E_0\)。以 \(E_0\) 的圆心为原点，分别按其半轴缩放，使 \(E_0\) 化为单位圆盘。另一椭圆具有方程
\[
 u(x-h)^2+v(y-k)^2<1,\qquad 1/4\le u/v\le4.
\]
变换后的水平半轴至少为 1，竖直半轴至少为 \(1/2\)。把第二个椭圆的边界方程限制在 \((x,y)=(\cos\theta,\sin\theta)\)。写 \(L_x=-2uh,\ L_y=-2vk\)，并令 \(z=e^{i\theta}\)。乘 \(z^2\) 后所得多项式的四次项系数为 \((u-v)/4\)，三次项系数为 \((L_x-iL_y)/2\)。若 \(u=v\)，不同圆至多相交两次。否则四个根均在单位圆上，韦达公式给出
\[
    \sqrt{L_x^2+L_y^2}\le2|u-v|,
    \qquad \|(h,k)\|\le |u-v|/\min(u,v)\le3.
\]
存在一个共同边界点，故该椭圆短半轴至多为 \(1+3=4\)，长半轴至多为 \(8\)。回到原坐标，两个水平半轴的比至多为 \(8\)。

还有一个绝对数 \(\rho>0\)，使两椭圆的开交集含有一个半径为 \(\rho a_0\) 的欧氏圆盘，其中 \(a_0\) 是 \(E_0\) 的水平半轴。以下给出所需的一致性证明。若归一化后交集的内切半径可趋零，则由上述参数界，可取中心、半轴均收敛的子列，极限两椭圆非退化。交集若有共同内点，其紧邻域中的一个小闭圆盘也会严格落入子列后段的每个交集，矛盾。这两个闭椭圆仍相交，故由严格凸性只能外切于唯一的点 \(s=(\cos\theta_0,\sin\theta_0)\)。四个交点都只能趋于 \(s\)。

设 \(Q(x,y)=u(x-h)^2+v(y-k)^2-1\) 为极限方程，\(\gamma(\theta)=(\cos\theta,\sin\theta)\)。外切给出 \(\nabla Q(s)=-\kappa s\)，\(\kappa>0\)。于是
\[
     (Q\circ\gamma)''(\theta_0)
     =\gamma'(\theta_0)^\top(\nabla^2Q)\gamma'(\theta_0)+\kappa>0.
\]
在 \(s\) 的一个固定小角邻域中，子列后段的限制函数也都严格凸，不能在其中有四个根。由此得到归一化坐标下的统一正内切半径。逆变换的最小伸缩因子为 \(b_0\ge a_0/2\)，故原坐标中也有上述 \(\rho\)。

## 2. 对并集边界计数

先置所有边界于一般位置。对每个二进尺度 \(s=2^j\) 铺一张步长 \(\gamma s\) 的方格点阵，固定 \(0<\gamma<\min(\rho,1)\)。对每个格点 \(z\)，把满足 \(s\le a<16s\) 且内部包含 \(z\) 的椭圆放入组 \((s,z)\)。

* 单个椭圆至多属于常数个尺度。在每个允许的尺度上，它位于边长 \(32s\) 的方形中，只含 \(O_\gamma(1)\) 个格点。故所有组的成员数之和是 \(O(m)\)。
* 若一对椭圆有四个边界交点，取 \(s\le a_0<2s\)，则两者的水平半轴均在 \([s,16s)\)，且公共内切盘中有一个格点 \(z\)。因此它们同属至少一组。
* 各非空组有同一个内部点 \(z\)。沿 \(z\) 发出的任一射线，组的并集外端点是各成员径向函数的最大值。于一个非交点方向切开圆周，每条径向函数在整个角度区间连续定义。每对不同函数至多相交四次，所以上包络由至多 \(\lambda_4(m_g)\) 段组成，其中 \(m_g\) 为组大小。两符号若交替出现六次，便会迫使至少五次交叉。四阶 Davenport–Schinzel 上界给出 \(\lambda_4(k)\le Ck\,2^{O(\alpha(k))}\)。[Davenport–Schinzel 序列界](https://arxiv.org/abs/0807.0484)

称两条边界相交四次产生的并集顶点为非正规顶点，其余交于两点的顶点为正规顶点。每个暴露在全局并集边界的非正规顶点，同样暴露在上述某个共同组的并集边界。一般位置下，它贡献一次径向包络切换。求和给出 \(I=O(m\,2^{O(\alpha(m))})\) 个非正规顶点。对平面凸集的 Pach–Sharir 不等式 \(R\le2I+6m-12\) 控制正规顶点（小于三个成员时单独计数）。无交点的整段椭圆边界至多另计 \(m\) 条。因此得到世袭并集复杂度 \(O(m\,2^{O(\alpha(m))})\)。[Pach–Sharir，原定理](https://doi.org/10.1007/PL00009424)

应用到有限点集时可先把每个开椭圆轻微缩小，将全部成员判定变成严格不等式。再向桶内微调半轴比，微扰中心和半轴以满足一般位置，保持所有原始有限迹。浅切割所用的每个子族继承同一个并集复杂度界。

## 3. 重新计算原始强网上界

以下计算只使用 \(K_{t,2}\)-free 关联界的一种方向，即每两个查询共有少于 \(t\) 个样本点。设 \(n\) 为样本数，\(m\) 为查询数。取单调包络
\[
    \phi(m)=2^{O(\alpha(m))},\qquad D(m)=2^{O(\alpha(m)^6)}
\]
分别控制并集复杂度除以 \(m\)，以及[笔记 34 §3.2](34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md) 的局部关联界中的范围侧因子。后者对任一子问题为
\[
 I(n',m')=O\!\left(n'(1+\log^+(n'/t))+tm'D(m')\right).
\]
依定理 34.4 取深度端点 \(T_0=8,T_1=64,T_{i+2}=2^{\lfloor\sqrt{T_{i+1}}\rfloor}\)。在首个超过或达到 \(m\) 的端点截断。低于 8 的点至多贡献 \(7n\)。其余共有 \(O(L(m))\) 层，每层用 \(v=T_i,\ u=\min(m,T_{i+1})\)，故 \(\log_2 u\le v\)。

按[Chan–Har-Peled 的浅切割](https://arxiv.org/abs/2112.14829)与定理 34.4 的组划分，每层有 \(O((m/u)\phi(m))\) 个组，每组有 \(n'=O(tu/v)\) 个点和 \(m'=O(u)\) 个有效范围。代入上一式并用 \(\log u\le v\)，每组代价为 \(O(tuD(O(m)))\)。因此
\[
 I(n,m)=O(n)+tm\,\psi(m),\qquad
 \psi(m)=O\!\left(L(m)\,2^{O(\alpha(m)^6)}\right).
\]
层数、并集因子与局部范围成本在这里相乘。仅改善并集复杂度还不能把其中的层数略去。

应用[笔记 34 定理 34.2(2)](34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md) 的打包与局部强网转换，单桶网大小为
\[
 O\!\left(r\,\psi(O(r))\,\log(2+\psi(O(r)))\right).
\]
对 \([1/c,c]\) 作 \(O(1+\log c)\) 个仿射二进桶并取并，得到所述全族结论。为说明简化的渐近记号，取标准 Ackermann 层级 \(A_1(k)=2k,\ A_{i+1}(k)=A_i^{(k)}(1)\)，\(\alpha(x)\) 可取最小的 \(i\) 使 \(x\le A_i(i)\)，常用版本的常数偏差不影响此处。取 \(k=\alpha(x)-1\) 充分大，便有 \(x>A_k(k)\ge A_4(k)\)，而 \(\log^* A_4(k)=A_4(k-1)\) 在对数基 2 的约定下成立。故 \(k^6=o(\log L(x))\)，\(2^{O(\alpha(x)^6)}=L(x)^{o(1)}\)，局部网的最后对数也可吸收到 \(L(x)^{o(1)}\)。

## 4. 仍须决定的命题

对完整 2b，要么证明任意单桶都有 \(O(r)\) 强网，要么构造固定单桶、\(r\to\infty\) 时最小网大小除以 \(r\) 无界的例子。四个已写清的判断分别是

* [固定下切线与水平半轴的模型](37a_tangent_ellipse_bucket.md)在单桶达到 \(\Theta(r)\)。
* [任意接近圆的椭圆](37b_near_circle_lower_constant.md)已有最坏下界 \((4-o(1))r\)，即使所有查询都含同一个原点。
* [四点翻转的精确归约](37c_ellipse_flip_cores.md)表明，针对 \(k=\lceil\varepsilon n\rceil\) 只需在一般位置点集上处理内部恰有 \(k-2\) 点的那些四点临界椭圆。此处需要估计不同内点集合的横截数。
* [胖度与阈值的联合下界](37d_primal_aspect_ratio_lower_bound.md)表明，面向所有胖度的线性上界，其系数必须至少增长到 \(\Omega(\log(1+\log c))\)。

后续的[偏心角象限论证](38e_quadrant_union_bound.md)把本页 §2 的单桶并集界改进为 \(O(m(1+\alpha(m)))\)。[四阶分块表不可实现定理](38f_no_single_bucket_realization_of_order_four_blocks.md)据此排除了把相应的[近圆光滑凸体强网反例](38a_three_crossing_obstruction.md)直接移植为真椭圆，包含固定正比例行上再删选重列的情形。对上界，[按方向修补空翻转](38_kinetic_flip_direction_cuts.md)、[共刺族角窗](38b_angular_sectors_for_stabbed_ellipses.md)、[抛物线附近的稳定范围](38c_parabolic_pencils_and_conic_limits.md)、[分离同心层及三次临界顺序](38d_separated_radial_levels.md)和[三段均有重数据的共刺迹](38g_heavy_mass_on_separated_arcs.md)分别给出可以线性处理的实例或事件。一般点集的单桶原始强网由 38jl–38jn 排除线性上界。

继续沿真实点集研究时，可以从下列三个入口核对量词。

* [全度量相容性与交叉弦公式](38i_empty_ellipse_compatibility.md)给定一张候选网，直接判定哪些红子集可被一颗避网真椭圆同时覆盖。[逐次出生红边的塌缩](38k_compatibility_collapses.md)精确数出同一漏迹在左右两个方向的重临界圆；[有理算术复核](../src/ellipse_birth_spectrum.py)分别用中心半平面与交叉弦独立统计。全局出生边数、它们的匹配数与片段模板个数都不能替代原始横截数。
* [跨尺度簇与双窗局部化](38j_cross_scale_groups_and_boundary_clusters.md)在一般点集上用线性预算命中分布较广的原重迹。余迹的大部分数据集中在一小片边界，或归一化椭圆上一对相反的对角小片；文内给出相关常数与单窗归约。空支撑三次的[有理高度定理](38h_positive_fourth_derivative_templates.md)适用于该模板，与一般椭圆之间仍有差别。
* [两个临界端的方向权与递归预算](38l_angular_gap_pair_counts_and_strong_net_reduction.md)给出一种遗传的定量目标。[反演三角形计数](38m_inverted_flip_triangles.md)允许每个点使用自己的参考度量与平面测度。一般单桶缺少保证全部余迹均可在此预算中命中的估计。

* [两端各选度量的 Delaunay 边](38n_two_endpoint_delaunay_edges.md)分别检查抽象次序与真实差商的限制。[逐点投影选空椭圆](38p_sitewise_empty_ellipse_projections.md)对每个原始点独立选择查询，给出有向点对的抽样预算。
* 在矩曲线的特例中，[从探测点可见的插值面](38o_moment_curve_visibility.md)描述空四面体的次序；[正四阶导与局部半径](38q_local_radius_for_positive_support_cubics.md)给出无需导数比假设的中央区域强网，也构造了同时漏过四项 Taylor 或 Hermite 检验的真点。

[普通块切割与两棵层叠树](38dm_cut_nivasch_blocks_and_two_laminar_trees.md)给出切段下界表的一种任意轴比椭圆实现，并用八个原始点说明这组坐标在共同仿射变换后仍需无界胖度。[加权条带的精确分数](38do_two_tree_strips_and_quadratic_centres.md)与[射影刚性](38dp_weighted_strip_margins_and_projective_ellipse_rigidity.md)限制了以保持全部数值差的方式把这类表转成单桶椭圆的办法。

[三次的有序尾部与复数投影](38dn_peak_ordered_tree_routes.md)给同一真实三次表中的多条查询建立相容的跨行限制。[共同导引的端口与普通切块](38dk_four_gap_games_and_time_warp.md)核验了两张有限切块表的严格实现。[共同导引的分界点](38dq_breakpoints_of_common_hermite_guides.md)给出随原子数增长的原始强网上界，并限制端口斜率的符号矩阵。

[代数支撑高度](38dr_algebraic_support_guides.md)给次数有界的任意代数分支建立空四支撑三次下图的统一线性原始强网。[可定义导引与共振幂](38ds_definable_support_guides.md)推广到固定的多项式有界 o-极小可定义族，并在没有可定义性时单独处理四个共振幂。这些结论允许探测点位于任意位置。

[跨尺度幂界](38dt_drifting_power_bounds_for_cubic_supports.md)和[指数增长的四阶导](38du_exponentially_growing_fourth_derivative.md)给出两类超出单个固定有理分支的线性上界。[对角锚矩形表示](38dv_diagonal_anchored_nivasch_tables.md)用原始行序的首末真行恢复 Nivasch 切块表：选矩形覆盖重叠深点已可有超线性下界。将这一表放进真正的固定轴比椭圆仍需新的几何实现。

[时钟失真的指数导引](38dw_exponential_supports_in_a_distorted_clock.md)处理超多项式增长的若干空四支撑三次族。[共圆空支撑的真实椭圆](38dx_cocircular_guards_for_true_axis_ellipses.md)对任意圆外探测点、两间隙中点有固定角分离的查询，以及相对各向异性落在固定乘法带的查询，分别给出线性原始强网。[对角门槛坐标的射影刚性](38dy_projective_rigidity_of_diagonal_gate_coordinates.md)检验四门槛精确实现及其裁剪在真实椭圆二次曲面上的限制。

[轴端的头高与切线](38dz_height_and_tangent_constraints_in_the_axial_head.md)给出跨尺度三点交替所需的二阶高度差，并处理头高单调或轴端斜率由头高作 Hölder 控制的真实椭圆族。

[四支撑相位与抛物线空椭圆](38ea_four_exposed_contacts_and_parabolic_supports.md)给分离守卫的全尺度线性网，并将整个抛物线空四支撑问题双向化归为一条固定竖直线上的不交截弦问题。后者包含公共切线表。任意发散的间隙宽差上限均保留这一等价。

[真实浅二对的外露守卫](38eb_shallow_pair_counts_from_witness_guards.md)给分离见证的计数和紧邻见证与包络的关系。[不交截弦的内切证书](38ec_disjoint_chord_margins_and_tangent_subellipses.md)允许每条关联使用不同内盘，并计数共同形状窗口所捕获的关联。

[高核各关联的夹置守卫](38ed_private_envelope_guards_between_retained_incidences.md)给保持高行度的夹置守卫、四维下支撑刻面与凹截面的线性计数。[有限公共切线的反例](38ee_finite_tangent_lines_and_safe_subtraces.md)排除逐列由有限条公共切线上的安全替代保住固定比例真点的方案。

[二点重拟与五项满维证书](38ef_pair_refitting_and_five_tasks_in_coefficient_space.md)允许另选椭圆只保一对真行，量化偏移度量所须吞下的外行，并在任何假想高核中抽出许多列及它们共同的真实外侧薄层行。[守卫区间的寿命与交织](38eh_guard_lifetimes_and_crossing_intervals.md)给同侧区间的嵌套、共切口计数与反例必需的区间次序。[不交截弦的整个远端](38ei_disjoint_chords_away_from_the_seam.md)对任意固定 \(\beta>0\) 收得 \(|x|\ge\beta a_E\) 上的原始线性网；该截弦子类还需处理任意逼近截线的成员。

[真成员的二次余量隔离](38ej_separating_all_member_margin_intervals.md)可在真实诱导子表中同时逐列分开横、纵余量区间，倍数可随目标度事前指定。[截弦切高与形状间距](38ek_cut_heights_and_pairwise_metric_separation.md)给出允许各列横距上界不同的逐对线性计数条件，并在横中心有界的归一子族内处理随截弦中点 Lipschitz 变化的形状。

[私有锚共同短窗内的真实高核，§§4–5](38el_private_stars_in_shared_layers.md)证明，若完整 2b 失败，许多椭圆各由自己的两个真点夹住的共同薄层内，仍有两侧最小度为原核固定比例的真实子表。缩小局部参数格后，一种事先选好的椭圆形状就能对每列的每对真端同时填满中间的全部原行。[同根锚与多代扩张](38en_reverse_expansion_in_shared_ellipse_layers.md)给出共享一名真根的构造与外侧补点检验。[真实相邻间隙中的分枝](38eo_induced_cores_in_anchor_gaps.md)可在预设的多层下降中维持同一度数门槛，子核可使用父核以外的原行和原列。

[固定形状下的逐对重拟](38em_terrain_swaps_and_pairwise_refits.md)给出反向判据。对构造中的任一列，能分别避开每个对手的全部私有行，仍可能无法实现全表。若同一形状下能同时避开任意两个对手的私有行，有限维不等式的证书就足以检验整列。完整单桶的线性原始强网与超线性真实反例仍待判定。

[半角坐标下的四维多项式检验，§6](38el_private_stars_in_shared_layers.md)给出一个可独立攻的反例子问题。有限严格的 \(\operatorname{span}\{1,t^2,t^4,t+t^3\}\) 多项式下图表可逐项实现为近圆椭圆。反向从一般局部核转成该类时，精确差异是一个秩至多一的误差矩阵；统一上移行阈值后可保留相对参考椭圆有足够真余量的关联。

[二次参考曲线与精确薄层坐标](38ep_quadratic_reference_intervals_and_boundary_models.md)给出二次重拟的四行证书，并将完整单桶精确写为带行平方根的四参数判别。任意事先给定的块长都可用于抽取包住同一真实子核的私有锚。[共享参考与逐行分数修正](38eq_reference_mixtures_and_rank_one_score_corrections.md)给出混合参考的有界证书，并检验固定四特征替代在一般有限表上的限制。[四特征与三次下图](38er_four_feature_ellipse_tables_and_cubics.md)比较两个模型的有限表表达能力，给出跨支六行的严格分离。

[两份真实高核之间的中间行](38es_pivot_rows_between_two_ellipse_cores.md)证明，有三条带私有两端的椭圆包含同一行时，横跨这行的外围列都必须包含它。由此可在同一张表中递归得到在外围图里没有共同邻列的两翼。沿多个这样的行同时切割，其他每行至多失去两条真邻。[两翼所有者的次序与反向构造](38et_owner_stars_around_two_real_cores.md)给出侧窗分层及真实三次宏表，说明两翼的有序形状本身尚不排除反例。[收缩图覆盖与椭圆共切](38eu_cover_lifts_and_common_ellipse_tangencies.md)说明把每个母点与母列替换为相近副本、在每个关联处连成置换，会受到母列接触数与切线方向的限制。


[参考圆锥曲线的截平面](38ev_conic_reference_and_plane_transversals.md)把每个真关联表示成列直线上的开段。任何一张三维平面所截的真关联总数为线性；同一原行的所有真段能在加入一个中心坐标后由同一超平面截取。[递归切割中的受保护行](38ew_protected_rows_through_recursive_cuts.md)将一棵树上同时受保护的配对关联总数控制在 \(4n\)，并给出真实近圆例说明逐对存在的窗不能直接合并。

[焦线和共同凹包的列次序](38ex_inverse_slope_order_from_one_reference_line.md)给出焦线子族的伪圆盘门槛及适用于任意列族的四个单调坐标。[三处接触的置换及见证点](38ey_resonant_three_port_permutations.md)给出真实的多列局部置换，并用固定的十五个几何见证限制三条胖椭圆在多个相互分离的点簇上实现双向私有成员。

[曲率半径、位移与双椭圆的精确实交判据](38ez_curvature_radii_displacement_order.md)得到一个三参数子族的锋利伪圆盘门槛，并以三阶迹矩阵准确判断任意两条不同轴比椭圆是否有三个或四个不同实交点，含相切。完整 2b 仍缺少从多列相交和受保护配对的约束，推出同一真实无四圈关联表的两侧最小度有界，或构造两侧最小度无界的真实表。



[共同反射与六枚真关联](38fa_affine_guides_and_six_true_flags.md)给出固定投影方向时的充要检验。允许线的位置和每个内接椭圆各自调整，仍有六旗的最小实际障碍，附有理实例。放开反射方向后，假想高核的随机八旗几乎总能排除全部共同仿射反射。[四维圆锥线性系](38fd_four_dimensional_conic_systems.md)进一步允许内接椭圆的方程来自任意共同四维空间；在轴平行版本中，四列总能相容，五列各取两名成员已能给出真实不相容实例。

[三交链与真实三角形的禁形](38fb_three_root_chains_and_weighted_spread.md)把相邻列三根的位置同时计入一条链，得到跨任意层的费用界，并排除三条实际椭圆在同侧依次用三个不交窗各实现一次三交。[三个非共线点簇](38fc_independent_local_affine_and_quadratic_ports.md)限制三簇间的真行复用，在固定两个宏点时给出两条需要例外处理的镜向线。[共同焦线的强网，§§14–15](38ex_inverse_slope_order_from_one_reference_line.md)覆盖任意固定焦线倾角，包括六十度的临界情形；常数可依赖胖度与倾角。



[三条实际上弧，38fb §12](38fb_three_root_chains_and_weighted_spread.md)把三个不交三根窗的禁形推广到可以跨任意椭圆峰的整段共同上弧。[38fc §§7–8](38fc_independent_local_affine_and_quadratic_ports.md)在镜向例外线上实现任意二部投影，第三簇仍需私有行；出现两处相互分开的外部点簇时重新得到线性计数。[38fd §5 的九列证书](38fd_four_dimensional_conic_systems.md)用有理弦和模 \(101\) 的满秩计算检验任意方向内接代理的障碍，十八枚真行仍各只属于一条原列。

[38fe 的同列二点距离估计](38fe_distance_scales_of_two_true_neighbors.md)在允许上弧跨峰时仍统一控制任意一个物理距离档。[38fi 的同列三点估计](38fi_guarded_intervals_and_three_true_members.md)允许逐列、逐次选两端并重新归一化；在反设高核的较大半星中，随机三点的两个相邻间距通常相差指数倍。[38fh §4](38fh_column_scales_and_row_predictions.md)把占正比例的逐列距离档进一步压成围绕同一原行和远端的两批极小真点簇。单颗高复用原行能由真圆实现，完整反例还须在许多原行同时维持高复用。[38fg](38fg_three_crossings_and_letter_lifetimes.md)说明只约束三根的次序，即使对近圆实解析严格凸弧，也容许超线性强网。

[38fi §§5–6](38fi_guarded_intervals_and_three_true_members.md)给出无条件的多组成员提取。在反设最小度为 \(d\) 的表中，有正比例列各自在共同着色的 \(\Omega(\log d)\) 批原行里保有至少 \(d^{2/3}\) 名成员，各保留原行也属于至少这么多条保留列。对每条列单独量横距，前一批的直径都指数小于它到后一批的间距；不同列的同色点可以在不同地方。另见[38fc §§12–14](38fc_independent_local_affine_and_quadratic_ports.md)中任意规模的两端共切构造及对有界次数普通端载体的排除。

[38fj 的整段分隔及重新拟合余量](38fj_contiguous_dominance_and_refitted_margins.md)在正比例父列上给出预先选定的连续中段，同一批二次量级邻列在整段严格低于父列。每列可以先重新拟合，再在中段挑最有利的原真行；按共同横跨度和修正斜率跨度归一，正比例父列的最佳真、假间隙之和至多为最小度平方的倒数乘一个常数。

[38fj §§6–8 的六点证书](38fj_contiguous_dominance_and_refitted_margins.md)给反设核中一个含 \(\Omega(d)\) 条真椭圆的互交弦团固定了可容许的度量次序。每条内列有 \(\Omega(d)\) 份互不复用的六行证书。任意改动少量常数倍 \(d\) 个标签后，多数团内列的四个归一系数仍只能在 \(O(V/d)\) 内移动，\(V\) 是原团的度量跨度。这个界与六点横距无关；单个团占全表的比例尚无下界。

[与同一抛物线二阶相切的椭圆](38fk_linear_nets_for_parabola_osculating_ellipses.md)在任意原始点集上有绝对常数的线性强网，无需限制轴比、尺度或接触位置。第五节给出允许误标签的局部图表计数：任两列至多共享一点时，以总点数费用 \(W\) 的抛物线图表各保留至少 \(k\) 名成员、且保留成员在拟合迹中占固定比例的列只有 \(O(W/k)\) 枚。

[一般可定义凹导引的二阶相切椭圆](38fl_osculating_ellipses_on_definable_guides.md)在任意原始点集上有 \(O_{h,T,J}(1/\varepsilon)\) 强网。对固定 \(C^3\) 导引、紧接触段上 \(h''<0\) 和正紧轴比参数区间，每行在局部只须独立切一次。第 5 节允许紧接触段含水平顶点：横向镜点与共同二阶接点在顶点附近分别趋于相对尺度 1 与 3，同一行和同一查询仅需计入常数个尺度盒。

[共导引内拟及局部三次厚度](38fm_osculating_inner_fits_and_depth_budget.md)给任意重叠的逐列自选窗口作全局计数。[常数秩窗中的分配](38fo_balanced_near_misses_in_rank_windows.md)进一步使绝大多数八名连续成员的分块各获得许多紧邻的外部原行，同时控制每个原行和每条见证椭圆的总复用。

[单调数据的曲率函数](38fn_curvature_profiles_on_monotone_data.md)给出常数与共同导引无关的线性强网充分条件：按切线斜率平方参数化，曲率的三分之二次幂凸或凹即可。第五节允许在许多不交斜率窗内修正导引，使指定真实椭圆精确二阶接触，原有标签全部保留。

[差商方向与整列排序](38fp_convex_priorities_and_guard_interval_inversions.md)给出一个有限判据：各列在纵中心系数上的分隔方向可由同一凸折线的次梯度承载时，穿插严格矛盾。任意两侧度同阶的大核必须含线性多个列，其实际守卫给出的方向要求两两逆序。[38fo §§5–6](38fo_balanced_near_misses_in_rank_windows.md)同时把窄方向区间换成同列跨窗共用的二次拟合，误差界不含最小横距。

[逐个真关联的配对计数，38fk §6](38fk_linear_nets_for_parabola_osculating_ellipses.md)允许同列不同成员各选拟合。只要能同保一名同类型伙伴，且局部误收最多 \(K\) 行，全部可配对真关联数至多 \(O((K+1)W)\)，其中 \(W\) 是各图表使用的原行数之和。

[逐点重拟的四项系数界](38fq_flagwise_ellipse_refitting_boxes.md)允许任意真实椭圆为一名原成员保住任一个同伴，并误收 \(K\) 名原假行。对每个坐标，全部真关联的可行投影宽度之和至多为 \(O((K+1)n)\) 乘共同坐标宽度。结论允许其余三个系数自由调整。

[深度二见证图的逐列矩平衡](38fr_depth_two_witnesses_and_comparison_vectors.md)区分普通势差环和与可产生矛盾的非负比较证书，并给出四个粗节点无法外推第五行的有理近圆实例。[38fs](38fs_delaunay_lifetimes_and_pair_depths.md)用德劳内边寿命与翻转方向控制同列所有真伙伴的深度。[38ft](38ft_blocker_rectangles_and_owner_separation.md)对一条真弦的两组假行找到共同的系数分隔超平面，适用于避开两真端且度量在指定一侧的实际所有者。如何将不同真弦的约束在同一批列上合并，仍为开放步骤。

[38fi §§7–9](38fi_guarded_intervals_and_three_true_members.md)在同列的窄簇内部迭代，抽出五个角色，逐列任选代表都具有指数递增的实际间距。[38fr §§4–6](38fr_depth_two_witnesses_and_comparison_vectors.md)允许五点共选二次坐标，不同列可复用同一原行的坐标。在局部核的 \(n\) 个原行、两侧度数介于 \(d,Bd\) 时，可对 \(\Omega_B(nd^2)\) 个不同的真实列对同时推出细、粗角色的分数差至少相差指数倍。同半星行列式的消失量可以精确计入，结论覆盖轴端。尚待把各对的相对余量合并为全表矛盾。

[38fs §§8–14](38fs_delaunay_lifetimes_and_pair_depths.md)用物理守卫及三处真实换序，给大批保留所有者的两项中心坐标和轴比施加同时定序；半星版本容许窗口靠近轴端。[38fw §§3–6](38fw_row_tangents_and_balanced_chord_angles.md)允许逐行按轴比中位数挑选两侧真实弦并严格配平，可在每列按中位数切块，控制弦两端的度量差与所跨原行数。[38fu](38fu_signed_ellipse_support_interpolation.md)给支撑函数有界次符号变化的数据曲线线性强网，正同轴椭圆 Minkowski 和的边界是其一个无轴比限制的实例；[38fv §§4–8](38fv_secant_slope_windows_and_support_rankings.md)分析支撑读数、旋转测试以及去掉导引轴比限制时的交数。

[38fx](38fx_midrange_separation_in_true_stars.md) 与 [38fy](38fy_anchor_star_curvature_and_column_span.md)刻画共享一名原行的列在物理尺度及参数深浅上的次序；真实圆在单个共同点上仍可实现任意长的嵌套。[38ga §§1–5](38ga_ordered_far_labels_at_arbitrary_cuts.md)将比较移到任意实横标，并证明当轴比与成员距离满足给定排序时，第二角色的总关联数至多为 \(n+3m\)。

[38fz §§5–7](38fz_shared_anchor_scales_and_first_active_intervals.md)证明有向区间冲突中的每个含圈诱导子图必有二圈，进而从假想高核抽出两批各 \(\Omega_B(d)\) 枚列，每列固定 \(\Omega_B(d)\) 个真实标记落在对侧全部指定区间内。[38ga §§6–7](38ga_ordered_far_labels_at_arbitrary_cuts.md)再用真实椭圆的三处换序给出两部共用的物理分割线及整段严格分数比较。[同笔记 §8](38ga_ordered_far_labels_at_arbitrary_cuts.md)在预定高围长时再追一层，每部得到 \(\Omega_B(d^3)\) 条不同外列，其轴比与成员距离受对侧全体列约束。[§9 的横竖线段计数](38ga_ordered_far_labels_at_arbitrary_cuts.md)还表明，沿轴比及成员距离的两份列序，几乎每个标记行都须被许多覆盖其横坐标的原假列反复隔开；可对每行自选连续秩段。原表规模仍可任意增大，完整 2b 的线性原始强网上界仍待证明。

[38gb §§2–7](38gb_two_false_guards_and_ordered_stars.md) 在同一原行两侧同时抽出两批假列，夹住该行的一批真列；每批各有 \(\Omega_B(d)\) 枚实际椭圆。当活动假列的第二角色内窗没有在两端严格包住真列内窗时，可以用逐列固定的形状支撑线比较。[38gc §§5–8](38gc_guarded_containment_and_anchored_conflict_cliques.md) 在保留 \(\Omega_B(nd)\) 枚原标记的关联表上，证明每颗保留星的形状点都沿严格上凸链排列。[38gd §§1–5](38gd_common_cut_curvature_and_jets.md) 在同一实际横标估计三交列对的高度、切向和曲率差，覆盖靠近轴端的窗。

[38ge §§4–6](38ge_curvature_medians_and_false_shape_projections.md) 给每条原椭圆预定一条物理抛物线和一条三维线段。自己的平面截自己的线段，上述满足内窗条件的假列的整条线段严格在指定一侧；该条件还使两条固定抛物线从较小列的第三角色起保持严格次序。[38gb §8](38gb_two_false_guards_and_ordered_stars.md) 在每个半星的一个尺度方向上把远点符号推广到严格包含窗。线段横截尚不能识别同一数据行的全部真列。这些结果给反设高核增加了必要条件，完整 2b 的统一线性强网仍待证明。

[38gb §9](38gb_two_false_guards_and_ordered_stars.md) 将固定平面和线段同时投到一个二维仿射平面，保住相交与排除所需的严格侧。[38ge §7](38ge_curvature_medians_and_false_shape_projections.md) 用每列预选的第三角色横标排列所有活动列。反设高核中，有正比例的数据行各自需要 \(\Omega_B(d)\) 枚假列夹在真标记之间；它们的内窗须同时越过左组真列最远的右内端和右组真列最远的左内端。只须证明可以保留下正比例的真标记、且这类额外相交的总数为 \(o(nd)\)，就会与横竖线段的游程界矛盾。这里的 \(d\) 是反设关联表的最小度。

[38gf §§1–2](38gf_distinct_guard_gaps_and_reversals.md) 在反设高核中把 \(\Omega_B(nd)\) 枚误收关系分配到不同的原列–空隙对，每行、每列的分配数均为 \(\Theta_B(d)\)。[38gg §§1–4](38gg_singleton_sections_and_false_gap_margins.md) 用四维 Radon 点给每行构造一条真实系数线段，整段都只含该原行。按纵一次系数排序时，线段可同时与许多活动假列在相同纵中心比较。分数差是两个根都在所分空隙内的一元二次式，这给出每列可相加的原假分数余量界。该界允许任意小的余量。

[38gh §§1–7](38gh_false_columns_gap_expansion.md) 按第三角色排序，对排在假列之后的中批真拥有者定位三枚真实交根，并在每枚固定假列上同时分配不同的尾部行。[38gi §7](38gi_laminar_neighbor_graph_and_weighted_gap_packets.md) 找到正比例的列，各自至少需要 \(\Omega_B(d^4)\) 个不同尾部原行。[38gj §§5–8](38gj_rank_guards_and_host_gaps.md) 还在两侧同时分配带原真守卫的误收，保留任意预定围长的三色子图。尾部原行可以在不同假列之间复用；按纵中心的分配与按第三角色的分配也可不同。完整 2b 的线性界仍然开放。

[38gk](38gk_exposed_quadratic_moments_and_strong_nets.md) 建立逐列半正定二次矩支撑准则（允许每列至多 \(k\) 个严格上超例外时给出 \(O((k+1)/\varepsilon)\) 原始强网），证明无支撑列的充要有限证书为至多四枚原列的同轴比严格内包凸组合，并构造同时保形状配平与低入流误差的全表行随机转移矩阵。[38gl](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 用 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 三交实解析反例证明一维测度不可绕过四维代数方程，导出 \(c\)-胖椭圆**对偶（及带权对偶）强网**的无条件 \(O\bigl((1+\log c)\,\varepsilon^{-1}\log(2+\alpha((1+\log c)/\varepsilon))\bigr)\) 上界、原始浅层复杂度在 \(\eta=0\to\eta>0\) 处的 \(O(1)\to\Theta(n)\) 双极抛物弧有理闭式相变及 [38u](38u_primal_nets_from_depth_two_pairs.md) 原始递推的 \(\alpha^*(1/\varepsilon)\) 阶完全展开界，证明椭圆与三次族的零误标固定纤维边界薄皮锁全表突破真旗数 \(\le 6n-12\)、三次二次矩支撑与免围长连续弦斜率三明治定理，并给出超越一切抛物线极限的 Nivasch \(Z_2(7)\) 真 3-core（\(99\times 120\)，\(360\) 边）精确有理三次实现（核验脚本见 [`verify_cubic_slopes_skin_locks_and_bipolar_pairs.py`](../experiments/ellipse_evidence/verify_cubic_slopes_skin_locks_and_bipolar_pairs.py)）。

[38gm](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 精确闭合 \(C^3\)-近圆实解析三交凸体族的对偶强网复杂度为 \(\Theta\bigl(\varepsilon^{-1}\log(2+\alpha(1/\varepsilon))\bigr)\)（证明 \(\log\alpha(1/\varepsilon)\) 在一般实解析三交近圆凸体上不可消除，并与原始强网形成指数分离），将 \(\mathcal P_3\) 的原始线性强网充要化归为一维连续三次多项式族的上 \(k\)-层包络支配问题 \(\max_{f\in\mathcal N}f(x)\ge f_{(k)}(x)\)（附纯有理 Sturm 序列全实轴认证）；建立全平面任意轴平行开椭圆的三守卫中位数离散曲率弦斜率三明治 \((q_H-q_D)+(C_H-C_D)\kappa_*(p,D)>0\)，导出免分段 \(k\)-例外关联界 \(I\le 54(n+m)+6m+2kn\)、凹/凸数据弧上的单调（无需凹）形状–高度坍缩定律及有界曲率紧弧斜率锥锁；给出无假设单侧接触下导引三次族（涵盖一切 \(g^{(4)}\le 0\) 双端 Hermite 下方域与 \(f^{(4)}\ge 0\) 双端 Hermite 上方域）的绝对常数 \(O(1/\varepsilon)\) 强网与正测度 Peano 核的 \([\frac{1}{3},\frac{1}{2}]\) 因式分解；并证明 `AG(2,3)` 在全部 \(2{,}430\) 种去重 `ABABA`-free 行序与一切单调时钟下均不可由共同 \(f^{(4)}>0\) 首末双端 Hermite 模型实现，以及 \(Z_2(7)\) 真 3-core 在零套含等距横标下的单三元组 Bernstein 分离（核验脚本见 [`verify_ellipse_curvature_sandwiches_and_hermite_barriers.py`](../experiments/ellipse_evidence/verify_ellipse_curvature_sandwiches_and_hermite_barriers.py)）。

[38gn](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md) 彻底解决全平面三次下方域 \(\mathcal P_3\) 上**任意 \(D\) 次多项式二次项律** \(-b_E=P(a_E)\)（\(c_E,d_E\in\mathbb R\) 完全自由）的线性原始强网问题，证明其拥有仅依赖次数 \(D\) 的 \(O_D(1/\varepsilon)\) 原始强网（\(D\le 2\) 时为绝对常数 \(O(1/\varepsilon)\)，一举攻克严格凸二次抛物碗 \(-b_E=+a_E^2\) 与无界曲率比高次凸碗 \(-b_E=+a_E^4\)）；通过半轴保迹有理反演将结论对偶推广至常数项–一次项多项式律 \(-c_E=P(d_E)\)（\(a_E,b_E\) 完全自由），并证明在至多 \(K\) 条竖直线之一上具有固定斜率 \(f_E'(x_\ell)=\sigma_\ell\)（含全体缺一次项三项三次族）的子族有 \(O(K/\varepsilon)\) 原始强网；同时在四维三次矩曲线 \(\gamma(x)=(x^3,x^2,x,1)\) 上建立五点显式 Gale–Radon 交替凸组合恒等式与一维上 \(k\)-层双波谷超越集不交定理（核验脚本见 [`verify_polynomial_cubic_laws_and_gale_radon.py`](../experiments/ellipse_evidence/verify_polynomial_cubic_laws_and_gale_radon.py)）。

[38go](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 突破反转二次矩矩阵中一次项仅在非对角元的半正定探针盲区，利用三正根二阶韦达对称和 \(r_1 r_2+r_1 r_3+r_2 r_3\)、平方根切口与正极值退化带精确代数线性化，证明**首项–一次项任意 \(D\) 次多项式律** \(c_E=P(a_E)\)（\(b_E,d_E\) 完全自由）及有理反演对偶**常数项–二次项任意 \(D\) 次多项式律** \(b_E=P(d_E)\)（\(a_E,c_E\) 完全自由）均无条件拥有 \(O_D(1/\varepsilon)\) 原始强网，并由原点零方差探针证明首项–常数项凸律 \(d_E=h(a_E)\) 拥有绝对常数 \(O(1/\varepsilon)\) 强网（至此四项系数 \(\binom{4}{2}=6\) 对中的四对完整任意次多项式律与一对凸律全部闭合）；同时提取出椭圆凸二次形状律竖切窗（[38cc §§6–7](38cc_peak_curvature_and_crossing_chords.md)）的全三维缩放极限四次代数核 \(\mathcal Q_{4,2,1}=\{Y<-s^2 X^4+b X^2-s X+d:X>0,s>0\}\)，建立其三正根对偶韦达积 \((r_1+r_2)(r_1+r_3)(r_2+r_3)=\frac{1}{s_i+s_j}\)、\(Z=X^2\) 凹抛物线差商三明治、跨任意独立列尺度的单列三倍内壳短弦全表零交错定理，以及抛物柱面固定纤维 \(s_{\max}\) 的零假阳性 \(6n-12\) 边界薄皮锁（核验脚本见 [`verify_cubic_cross_pair_laws_and_q421.py`](../experiments/ellipse_evidence/verify_cubic_cross_pair_laws_and_q421.py)）。

[38gp](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 双线同步推进二维系数点云与竖切四次核长弦排除：第一，证明四维系数空间至多 \(K\) 张仿射超平面并集上的三次下方域族（其 \((a_E,-b_E)\) 投影可满铺整个二维平面 \(\mathbb R^2\)，含一切分片仿射超曲面）以及**无胖度限制**的任意偏心率轴平行开椭圆族，均满足无四圈精确稀疏支撑界 \(I\le 4Kn+5m\)（非退化截距下 \(\le 4Kn+2m\)）及原始、对偶与一维上 \(k\)-层支配的绝对常数 \(O(K/\varepsilon)\) 强网；第二，将五点 Gale–Radon 锁推广至任意 \(R+1\) 峰（\(R\) 间隙），证明非例外超越集 \(\mathcal A_1',\dots,\mathcal A_R'\) 在**全部 \(\binom{R}{2}\) 对远近间隙上两两不交**，导出上包络任意 \(m_i\) 次重现曲线在全部跨段间隙中跌破 \(f_{(k)}\) 的间隙总数 \(\le\lfloor m/k\rfloor\)（并与 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 的 \(C^3\) 解析三交模型在任意多间隙上严格分离）；第三，在固定模板半轴桶下结合模网格解耦与竖切窗亚阈值 Rolle 半径越界锁（\(|d_i|<D_{\min}\implies 0\) 交错），建立凸二次形状律 \(Q_E=P_2(k_E)\) **全平面全部 36 窗口**的去 \(\alpha\) 强网界 \(O\bigl((1+\log(2+\alpha_2 a_0^2))/\varepsilon\bigr)\)，并在 \(\mathcal Q_{4,2,1}\) 内域 \(\mathcal I_3\) 上利用局部邻接六守卫与 \(324<512\) 余量建立二倍步长分块零伪交点定理 \(|\mathcal I_3|\le 55n+60\sum_D\ell_D\)（一举歼灭 [38cc §6](38cc_peak_curvature_and_crossing_chords.md) 的 \(\ell_D=2\) 双尺度长弦交错团并迫使任何假想高核单列分裂为 \(\Omega(d)\) 个指数跳变簇；核验脚本见 [`verify_hyperplane_clouds_multigap_radon_and_dyadic_jumps.py`](../experiments/ellipse_evidence/verify_hyperplane_clouds_multigap_radon_and_dyadic_jumps.py)）。

[38gq](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 建立三项精确结果：第一，给出四维弯曲三维超曲面 \(d_E=\Psi(a_E,b_E,c_E)\) 发生全局二次矩坍缩的**一维 Hamilton–Jacobi 偏微分不等式充要定理**——凡凸函数 \(\Psi\) 的次梯度满足 \(g_b+g_c^2\le 0\)（涵盖形状参数 \((a_E,-b_E)\) 100% 自由铺满整个二维平面 \(\mathbb R^2\) 且处处严格弯曲的非线性族如 \(d=h(a)+\Phi(c)-\Lambda b,\ |\Phi'|\le\sqrt{\Lambda}\) 及上半平面凸碗 \(d=h(a)+\psi(-b),\ b\le 0\)），均由显式自适应正定探针导出无四圈线性关联界与绝对常数 \(O(1/\varepsilon)\) 原始强网；反之，任意 \(C^1\) 超曲面凡在内点违反 \(\Psi_b+\Psi_c^2\le 0\)，同超曲面显式单邻点 \(z_\delta=(a_0,b_0-\delta,c_0-2\Psi_c\delta)\) 的三次曲线即在整条实轴 \(\mathbb R\) 上一致严格压在原曲线正下方（\(E_{z_\delta}\subsetneq E_{z_0}\)，并给出无胖度限制开椭圆凹超曲面 \(J_E=\Theta(C_E,q_E,B_E)\) 的对偶充要判据 \(\Theta_q+\Theta_B^2\le 0\)）；第二，在一维三次上 \(k\)-层包络支配问题上测定 **\(\frac{3}{4}\) 紧致 Helly–Carathéodory 阈值**——当 \(k>\frac{3}{4}m\) 时恒存在由**至多 \(4\) 条原三次曲线**凸组合生成的单条虚拟三次多项式在全实轴 \(\mathbb R\) 上处处支配 \(f_{(k)}(x)\)，而在 \(k=\frac{3}{4}m\) 处四节点拉格朗日插值族使一切凸包虚拟曲线四点均值恒为 \(-\frac{1}{4}<+1=f_{(3m/4)}\)；第三，在竖切四次核 \(\mathcal Q_{4,2,1}\) 内域 \(\mathcal I_3\) 上证明**全尺度光滑内弧双交锁**（公共定义域 \((0,\min(\tau_i,\tau_j))\) 内零尺度限制至多 \(2\) 交，公共内窗 \((0,T)\times\mathbb R\) 构成双伪圆盘并拥有 \(O(1/\varepsilon)\) 原始/对偶强网），以及无四圈表删去每列最右 \(2\) 点后的 **\(1097\) 倍乘法尺度带严格 `ABAB`-free 定理**（任何剩余四交替迫使 \(r_3>(8\sqrt{2}-1)\tau_j>10.31\tau_j\) 与 \(s_j/s_i>(8\sqrt{2}-1)^3>1097\)，使每一 \(1097\) 倍尺度带达到与单一欧氏半平面同阶的紧致 Szemerédi–Trotter 关联界 \(4(n^{2/3}m_{\mathrm{band}}^{2/3}+n+m_{\mathrm{band}})\)；核验脚本见 [`verify_hj_hypersurfaces_helly_threshold_and_q421_bands.py`](../experiments/ellipse_evidence/verify_hj_hypersurfaces_helly_threshold_and_q421_bands.py)）。

[38gr](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md) 三路同步击穿反 Hamilton–Jacobi 嵌套层、竖切四次核共振剥离与半凸弧双阈值分段：第一，在正半轴三点上构造**双自由参数精确湮灭线性泛函谱系** \(\mathcal L_{b,d},\mathcal L_{a,c},\mathcal L_{a,d}\)（分别消去 \((x^3,x)\)、\((x^2,1)\) 与 \((x^2,x)\)），利用四守卫内外嵌套配对**首次正面攻克含全实轴严格内包链、一切半正定二次矩探针均失效的反 Hamilton–Jacobi 二元函数律**——证明对 \(\mathbb R\) 上**任意凸函数** \(d_E=h(b_E)\)（涵盖 \(d=+b^2,+b^{2k},e^b,|b|\)）及任意单调非增函数，\((a_E,c_E)\in\mathbb R^2\) 完全自由的子族满足全平面无四圈界 \(I\le 110n+125m\)（非增时 \(\le 55n+117m\)）与绝对常数 \(O(1/\varepsilon)\) 原始/对偶强网，并导出全平面奇次非增律 \(a_E=\psi(c_E)\)（如 \(-c_E^3,-\sinh c_E\)）、右半平面凸律 \(a_E=h(c_E)\) 与非凸单调非减律 \(d_E=\psi(a_E)\)（如 \(\frac{a_E}{1+|a_E|}\)）的免分块 \(O(1/\varepsilon)\) 坍缩；第二，在 \(\mathcal Q_{4,2,1}\) 上发现**精确韦达共振切点** \(\tau_E^*=2^{-4/3}s_E^{-1/3}\)，由五次全正多项式恒等式证明外半轴 \(X\ge\tau_E^*\) 跨全无界尺度 \(s_E\in(0,\infty)\) 单色私有弦零交错、内半轴 \(0<X<\tau_E^*\) 在每一 \(\frac{343}{125}=2.744\) 倍尺度带上单色零交错（从而任意 \(K\) 个宽乘法尺度带无条件拥有 \(O(K/\varepsilon)\) 原始强网），并由无左端八倍窄带界证明按内域倒数第三真点 \(R_E^{(3)}\) 排序时任何伪交点右真拥有者 \(H_R\) 被迫严格尺度反转 \(s_{H_R}<\frac{1}{1097}s_D\)；第三，将 \(\frac{3}{4}\) 紧 Helly 覆盖推广至 [38av](38av_compact_semiconvex_data_and_query_arcs.md) 椭圆半凸数据弧四维空间 \(V_f=\operatorname{span}\{f(x),x^2,x,1\}\)（\(k>\frac{3}{4}m\) 时 \(\le 4\) 枚原真实椭圆覆盖全弧重数据点），并对一般深度 \(1\le k\le m\) 建立**双阈值缓冲 \((k,M_0)\) 自适应 Helly 贪心分段定理**（全实轴 \(\le 4(T+1)\) 条原曲线支配，且每次切分在浅层带 \([k,M_0]\) 上强制消耗至少 \(q_0(M_0-k+1)=\Omega(k^2)\) 次轮廓向上穿越；核验脚本见 [`verify_parity_annihilation_q421_peeling_and_buffered_helly.py`](../experiments/ellipse_evidence/verify_parity_annihilation_q421_peeling_and_buffered_helly.py)）。

[38gs 定理 2.1](38gs_unified_scale_coupled_cores_all_binary_laws_and_corridor_splines.md) 给出三次与四次耦合核的尾锚跃迁、单宽带 \(20n+30m\) 无四圈关联界和两侧分簇计数。[38gt](38gt_amortized_corridor_participation_semiconvex_cones_and_micropockets.md) 证明三次走廊的局部支配界与五点分裂判据、半凸数据弧的游程界、双核的差商限制及固定假洞的容量界。

[38gu](38gu_corridor_cost_fragmentation_and_pocket_checks.md) 区分全域自由三次的走廊段数与支配集大小，证明一般共振族总游程可达二次，并给出三步口袋不自动层流的有理反例。

**Target 1 的全尺度结果。** [38gv](38gv_affine_envelope_deletions_and_scale_free_coupled_kernels.md) 对 \(x>0,\ y<b x^2+d-sx-s^2 x^{p+1}\)，\(s>0\)，分别取 \(p=2,3\)，以旧直线上包络的断点删除给出无四圈关联界 \(22n+98m\)、原始和对偶 \(O(1/\varepsilon)\) 强网，以及线性上包络和 \(O(m/k)\) 段的原曲线走廊。该结论限于两个耦合核。一般轴平行椭圆和完整固定桶的结果见页首。

**Target 2 的历史路线。** 以下保留自由三次式的早期上层支配推导。[38jl](38jl_recursive_realization_by_full_cubics.md) 的全轴三次表和 [38jo](38jo_transposed_tables_and_sharp_dual_nets.md) 的满行抽样已排除任意自由输入的一致线性保证。下述受限结论仍可使用。

* [38gw](38gw_free_cubic_intervals_and_secant_windows.md) 扣除每列由实际根决定的两个区间，给出带独立二阶误差的系数族和一类非多项式增长律的全域线性结论。一阶相对间距误差已可编码任意有限表。
* [38gx](38gx_product_cubics_cut_obstruction_and_logarithmic_dominators.md) 的直积例迫使常数色逐对消交替使用 \(\Omega(m\log m)\) 总段数，完整对称直积本身只需 \(O(1+\log(m/k))\) 条原曲线。[38gy](38gy_cubic_height_slope_packets_and_partial_products.md) 处理缺列时保留母集规模，并给出自由输入的高度、斜率与删列递推。
* [38gz](38gz_binary_cubic_discriminant_and_level_clusters.md) 证明取 \(O(r)\) 条原曲线后，任意漏点的全部超出者，其二元三次型差集凸包的最大绝对判别式至多为全族的 \(O(r^{-2})\)，该阶有紧例。
* [38ha](38ha_bilateral_switches_in_small_discriminant_clusters.md) 将上式与实际左右私行同时保留。若一般上界失败，困难行可以取为每行拥有者数在 \([k,2k)\) 内、几乎每个固定大小的元组在先前一轮有双侧私行的有限表。仍需控制这些行跨不同位置的原列复用。取 \(r\asymp m/k\) 时，若判别式严格为正且低于定位阈值的列对图最大团有界，已可得到 \(O(m/k)\)。

**完整 2b 的早期真实椭圆上界路线。** 下列结果直接在 38v 的真实近圆窗内处理原列，不作三次截断。

* [38hb](38hb_projective_ellipse_packets_and_pencil_discriminants.md) 用矩阵铅笔和归一化的包络变差，取 \(O(r)\) 条原弧及 \(O(r)\) 段。每段内所有漏行的拥有者并集，相对全族的混合判别式至多 \(O(r^{-2})\)，五维系数行列式至多 \(O(r^{-3})\)。
* [38hc](38hc_charging_repeated_ellipse_owners_by_exterior_rows.md) 证明在 \(O(W^{1-\nu})\) 段内，完整真权有常数上界时，复用权占固定门槛的行可共用 \(O(W)\) 条原弧覆盖。剩余每份左右标签权只归一段。若整数横截数相对于分侧分数解的最大比值 \(G\) 很大，可将分数规模从 \(W\) 压至 \(\Theta(W^\nu)\)，仍保持至少 \((1-\theta)G\) 的比值。这里 \(0<\nu<1,\ 0<\theta<1/2\) 均预先固定。
* [38hd](38hd_sixth_power_packing_of_real_ellipse_triple_crossings.md) 对两两不交的同侧三交区间证明 \(\sum_u\mathscr D(Q_u,\widehat Q_u)^{1/6}\le C D(F)^{1/6}\)。用 \(O(r)\) 刀可使段内每一同侧三交对都有 \(0<\mathscr D\le D(F)/r^6\)，六次幂有真实椭圆紧例。段内三交图团数有界给出线性覆盖。若 2b 失败，则任意固定团大小 \(t\) 下，必须出现 \(\Omega(W^{1-\nu})\) 个分离困难窗，每窗有 \(\Omega(GW^\nu)\) 个这样的 \(t\) 团，各有两轮同序私行，跨全部所选团的原列编号及指定需求行均互不复用。§6.4 对任意 \(\rho>1\) 给出 \(\tau\le C_{\rho,t}(\tau^*+P_t^\rho)\)，其中 \(P_t\) 只统计横窗及原列同时不交的两轮私行。仍需处理删去易覆盖行后的 \(P_t\)，或统一控制逐层补足剩余行权的损失。[符号及有理核验](../experiments/ellipse_evidence/verify_real_ellipse_pencil_bounds.py)。
* [38he](38he_half_arc_visits_and_single_step_localization.md) 把分段费用降至 \(W+qL_j(q)\)，任意固定 \(j\) 均可。\(L_2\) 为迭代对数。分侧极值表一步可压至 \(\Theta(L_j(\lceil W\rceil))\)，代价常数依赖 \(j\)，不能直接取随输入增长的级数。
* [38hf](38hf_common_row_packing_for_ordered_private_blocks.md) 改用普通极值比值，证明若 \(G\) 足够大，一份接近最优的行对偶权可按多种指定分布分别分解为两轮私行组。每枚原列的**全部真行**负载至多一，含没有被指定或原权为零的列。
* [38hg](38hg_endpoint_anchors_and_pair_capacity.md) 以全表首末真行作锚，控制共同作证的列对权。任意保序坐标下，中段关联足够重的行有线性覆盖。余下同侧同端部的组要求各列支撑跨度逐级放大。
* [38hh](38hh_multiscale_private_returns_and_fractional_cuts.md) 证明逐列两次作证之间的区间可用切点计费，跨所有层仅付 \(\sum_i w_i\|\mu_i\|+\sum_{i<l}w_iw_l c_{il}\)。只要每组收到一个单位且总价 \(O(W)\)，就有线性覆盖。该区间与列的完整首末支撑不同。
* [38hi](38hi_shape_secants_for_separated_real_ellipse_returns.md) 证明端部组的真实形状点形成严格凸链。变化的割线斜率与端点曲率之差在水平切线附近仍满足二次尺度估计。每列每个割线差档可用两刀支付中间名次。
* [38hj](38hj_rational_ellipses_with_many_returns_at_one_column.md) 给出任意多次分离返回的单列有理椭圆构造，甚至第三列的候选斜率区间可两两不交，但 \(\tau=\tau^*\)。[有理核验](../experiments/ellipse_evidence/verify_private_returns_and_shape_secants.py)。
* [38hk](38hk_terminal_slopes_and_balanced_shape_laws.md) 用第三列的候选斜率证明真实近圆图窗及全轴三次子类的线性无四圈关联、两侧强网和上包络界。包括任意固定割线平衡比的凸形状律，允许 \(F''\) 几乎处处介于任意两个固定正数之间。一般形状不保证这一性质。
* [38hl](38hl_hereditary_return_weights_and_internal_partners.md) 证明大间隙还要求在**任意固定正权比例的列子族内部**，删去小部分权之后，每列都能反复找到内部伙伴，几乎全部权还必须反复担任第三或更后名次。若能找到占固定权比例的统一线性可覆盖子族，或按逐列切点及禁用伙伴的规则删去固定正比例权，便能推出完整 2b。自由形状上这一步仍开放。

**完整 2b 的局部估计、适用范围与剩余问题。**

* [38hm](38hm_dense_terminal_obstruction_with_a_common_cut.md) 给出所有三列都实际能作证的有理椭圆表。旧的末列候选数在每个正比例子族中几乎处处至少为对数级，但全部作证区间有一个共同横截，且整数与分数代价相同。
* [38hn](38hn_two_endpoint_scales_and_joint_cut_prices.md) 由一次项定位前两根的平均位置，早列和晚列可以分摊覆盖费用。把两类尺度档分别置于二分图两侧，得到一个最大流充分条件。
* [38ho](38ho_horizontal_projection_and_global_balanced_center_laws.md) 证明水平投影距离本列临界值的三次尺度估计，允许端点就在水平切线上。若横中心关于逆度量的割线平衡，换轴和不换轴两种真实窗都得到线性界，推回任意绝对尺寸的完整椭圆。
* [38hp](38hp_balanced_planes_for_ellipse_parameter_surfaces.md) 允许每列自己的投影方向。逐列支撑余量可比且平面方向变化受控时，两侧均有单桶线性强网。包括 \(\alpha\gamma h+\beta k=F(\gamma)\) 的任意固定次数多项式，常数与系数和方向无关，也包括归一桶中某些真正弯曲的二维参数曲面。
* [38hq](38hq_obstruction_to_balanced_planes_on_actual_pairs.md) 证明即便只检查真实作证三列上的相邻对，38hm 的变体也只允许 \(O_R(1+\log m)\) 列通过逐列支撑余量检验。此处没有大覆盖间隙。
* [38hr](38hr_nested_empty_gaps_with_two_sided_branching.md) 直接针对自由形状。若 2b 失败，同一批已配弦必须产生任意固定深度的双向嵌套空隙，沿每个固定名次的换弦近乎双射。反向的两批父弦能拼成共同私行组，父弧与子弧的高度差之比在整个子弦上严格递增并有定量增长。§§8–9 将同一对父列固定到整段，得到任意倍率的近、远假列分离。可抽出任意大最小度的诱导子表，每个真关联都满足该约束，证据允许用原表的外部列。**当时完整 2b 仍开放。**
* [38hs](38hs_small_common_family_of_empty_reference_ellipses.md) 把大量不同见证压到同一批空参考椭圆 \(S\)。反设下对任意 \(\eta>0\) 和大最小度 \(d_0\)，可令 \(|S|\le\eta |F|/d_0\)，全部参考在全部保留行上为假。每个目标列至多八段，每段由固定两批参考弧在整个连续区间夹住。§6 还可强制两批参考在相反方向三交，同一侧同一端的不同目标不能共用一对异批参考。还缺跨参考组合的总关联界。
* [38ht](38ht_private_reference_alternations_between_retained_rows.md) 重新联合抽样后，小批参考在被删原行上还必须对目标和参考全体独占。每个同色相邻保留真行间都穿插两批交错的独占弦，且弦不重复收费。参考最高者记录长度至少 \(2K(I-4|F|)\)，\(K\) 可任意预定。仅有近线性包络界仍不足以产生矛盾。
* [38hu](38hu_common_intervals_and_private_reference_pairs.md) 把保留真关联分给 \(O(n+m)\) 个公共区间。每组早、晚两批独占参考的最高弧有一个共同换序点，**全部**中间目标在该点同时高于这两批参考。未选参考不受该结论限制。
* [38hv](38hv_common_tangents_and_ordered_derivatives.md) 证明同一组两批参考和任意中列在同一闭段上有严格的二阶导数次序。另有整段切线截距比较，并在共同右端固定一枚早参考同时比较全部中列与晚参考的高度和前两阶导数。
* [38hw](38hw_fixed_reference_anchors_and_all_gap_pairs.md) 利用无四圈将同一行两侧的全部空隙配对，得到 \(K^2d_0^3 I\lesssim |S|^2\)。每个空隙还含一对固定参考锚，同名用途对应的目标前缀或后缀两两分离。单独依赖这种分离的线性猜想已被下一篇否定。
* [38hx](38hx_ordered_anchor_counterexample_and_pairwise_pruning.md) 构造可任意加密的平移层，满足固定锚、分离及任意端部倍率，却无法补成真实的三交弦。每一对实际参考名的探针各删至多一次后只剩四段，整段前缀、后缀也适用。另有逐参考宽度区间和 Lipschitz 函数可支付条件。
* [38hy](38hy_local_probe_counts_and_sparse_translation_layers.md) 对 \(g\) 个名字在 \(r\) 个不交区间内的非空对数证明上界 \(8g+r\lceil\log_2 r\rceil\)。对 \(h\le t^c\) 的 38hx 平移层，哪怕任意删边并重配弦，三交条件下也至多留 \(O_c(N)\) 条边。任意层数下按原记录数 \(M\) 计还有 \(O(N+M)\) 界。**当时完整 2b 仍开放**，§5 只需对固定正比例的用途同时控制分批规模与区间数。
* [固定端点有限核验](../experiments/ellipse_evidence/verify_anchor_paths.py) 检查切口、探针极值、分层构造、贪心分段与计数常数，未将有限枚举当作一般定理。
* [38hz](38hz_dense_ordered_probe_systems_beyond_translation_layers.md) 回答 38hx §5。三阶词表能同时通过整段双向探针、原弦、三交顺序、任意横距倍率和近正则核的组合检查，边数仍超线性。故仅凭这些条件不能推出 38hy 的分批覆盖。
* [38ia](38ia_large_girth_with_chosen_reference_edges.md) 让保留行、目标和已选参考边组成的图同时有任意预定围长。这个加强也适用于从完整 2b 失败出发的真实表。
* [38ib](38ib_fixed_shapes_and_local_ellipse_realizations.md) 先固定轴比、纵中心与横标，任意预定大小的作证三列批次都能以真实近圆椭圆通过局部比较。每批可重选横中心和尺寸，未要求无关列全部满足行阈值。
* [38ic](38ic_path_costs_and_global_failure_of_the_local_lift.md) 在同一套特选形状和横距上，用路径高度差证明全体晚参考边如能同时实现就必须是森林。由此将局部可行和全局不可行严格分开。该排除依赖特选的尾和界。
* [38id](38id_three_derivatives_and_reusable_reference_forests.md) 回到自由形状。高度、斜率、二阶导数至少两项分离，任意多个预定顺序都可提取多批不共用目标的旧路径。
* [38ie](38ie_one_spanning_tree_for_all_rows_and_orders.md) 对各行在同一参考集上定义的伪度量，证明单行在全表总距离中所占最大份额之和至多 \(s-1\)（\(s\ge1\)）。未按行高归一的三项导数差有绝对常数界。
* [38if](38if_repeated_late_references_force_large_cross_losses.md) 对同一晚参考的多个借用者给出共同排序和交叉高度乘积界。取每枚参考的前 \(h\) 名为辅助列，可令其在所有余行都为空，同时至少保留 \(I/4\) 枚真关联。
* [38ig](38ig_unique_mixed_pairs_and_cross_row_mass.md) 来自不同目标的混合对仅共同出场一次。若完整 2b 失败，则全部这些点对在其他行上的截断对数距离还必须满足同一份分布下的下界 (5)。§4 又把 (6) 化为任意概率分布下只需找一个正质量行和一对列的 (8)，并给出谱半径和线性判据。**当时完整 2b 仍开放**，尚未从真实高度证明正比例行集上的 (8)。
* [38ih](38ih_squared_influence_and_signed_tests.md) 用半正定二次型的迹界，将 38ig 原候选的充分条件放宽成跨行误差的逐项平方和。还允许一批参考作带符号的联合检验，并给出共同分布的矩阵不等式。
* [38ii](38ii_anchor_coordinates_and_localized_cancellation.md) 在同一目标的左锚读取三个仿射量，区分整批晚参考。其他间隙中同一目标的代价为零，每个外目标的总代价至多 2；多项式消去允许任意预定阶的局部误差衰减。
* [38ij](38ij_shared_references_and_geodesic_transport.md) 另用最短路传送读数，把预定图距离内的复用全部清零。远处的正贡献要求两条内部不交最短路在同一点汇合。这种延伸不能直接保留上一项的几何误差估计。
* [38ik](38ik_exact_spectral_cost_of_free_pair_distances.md) 对 38ig 固定选边、各行自由选择伪度量的放宽问题，求出最小平方谱半径恰为最大边数与森林秩之比减一。逐行可挑选时给出精确取整界。这不是固定真实高度的最优谱半径。
* [38il](38il_common_private_probes_and_interval_localization.md) 每枚参考只取最早的独占标记，所有目标共同使用一张秩至多五的非负矩阵。两种读取方向都能定位，使用相同前置参考的间隙互斥。§5 的光滑截断让部分进入的批次也能作高阶估计。
* [38im](38im_obstruction_to_first_probe_compression.md) 用真椭圆实现最早独占点、共同矩阵、间隙分离和三交的投影，但第三根在错误位置。故只用该投影不足以闭合。同篇 §5 把每次私弦两端和中间的正负正检验装回，严格排除该构造。**当时完整 2b 仍开放**，缺少许多不同前置参考同时回返时的加权总量界。
* [38in](38in_projecting_private_gaps_and_regrouping_references.md) 将独占标记间的原私弦投影到首末标记，证明投影是单射。任意子族都能按指定大小重新取两两内交组，只余线性于参考名数的例外。
* [38io](38io_right_end_order_and_curvature_amplitudes.md) 对同一目标的晚参考比较曲率幅度、纵中心与实际右端，将长列序分成幅度不增、严格交错及幅度递增而右端逆序三类。
* [38ip](38ip_nearly_equal_amplitudes_and_a_common_slope_matrix.md) 在第三类中把误差尺度推至实际右端，给出共同的秩四以内斜率矩阵和跨目标的读数振幅上界。同名的不同用途在长度轴上占不交区间。
* [38iq](38iq_arbitrarily_long_reversed_returns_with_private_guards.md) 用真实近圆椭圆给出任意长的第三类，含第三根、私标和两侧守卫。每行仅一枚真关联，未实现跨目标复用。
* [38ir](38ir_linear_tails_for_private_height_margins.md) 用三根插值和首末投影证明独占高度相对量的任意固定正次幂总和为 \(O(s)\)。这是带权界，权重没有统一正下界。
* [38is](38is_comparing_private_slopes_at_foreign_crossings.md) 在逆序列的较长横窗中控制实际导数。外来伙伴左标的先后给出两向斜率阈值，后一方向带横距条件。
* [38it](38it_all_orders_localization_of_crossing_partners.md) 对三类次序共同证明定位定理。满足两项小量条件时，左伙伴全部同色晚标进入目标同一保留间隙。其全部借用者的后缀仅落入至多两个相邻原间隙。§§3–4 给出带权例外界与整组同时定位。
* [38iu](38iu_four_orders_for_a_reference_and_a_retained_gap.md) 去除小量假设后，按参考首末标与保留间隙分四类。包含次序确定前两根区间的包含方向，交错次序确定形状割线的不等式。
* [38iv](38iv_two_independent_orders_and_vanishing_relative_slopes.md) 同一批近圆椭圆可同时实现两套独立直线的有限严格比较。四类都能有任意大的单组，第三根位置正常时相对斜率仍可趋于零。需要约束同名参考在不同组中的重复使用，单组长度与上述权重尚不足以控制无权总数。
* [38iw](38iw_quadratic_comparisons_across_repeated_borrowers.md) 同名复用时按纵中心差归一化，两次隐式差相减精确消去共同根式。较大根定位到第二根附近，根距有逐项相对误差的分离变量公式与交叉比约束。
* [38ix](38ix_quadratic_gap_tests_and_two_record_conditions.md) 用此前的空参考生成二次检验。整个正区间若向左越出，当前目标的纵中心差和第一根到参考左锚的距离都须超过所有这些旧伙伴。
* [38iy](38iy_radius_free_gap_centers_and_line_plane_intersections.md) 二次式顶点在目标原间隙内，等于一条固定参考直线和目标平面的交点横坐标。中心不用半轴绝对大小，分子与分母矩阵拼接秩至多四。缩取正区间中段即可避开越界。
* [38iz](38iz_uniform_quadratic_exclusions_for_all_pairs.md) 两端 Taylor 抛物线给出全部配对都可靠的假行检验，指定用途可保住参考左锚至第二根的几乎全长。只用真实割线的版本至多舍去每名最早两次。
* [38ja](38ja_full_window_quadratic_exclusions_and_shared_envelopes.md) 把可靠的检验扩至目标整窗。每个窗内独占探针对应一个完整二次式正区间，指定配对保住两根间 \(1-O(\theta)\) 的长度。§4 将全部参考同时化为真行导数必须满足的上下界。尚缺纵中心参数、横窗尺度和共享下包络变化时的全表计数。
* [38jb](38jb_triangular_signs_on_all_retained_suffixes.md) 同名借用者的保留后缀在二次式上给出严格三角形符号。后缀段与所有后来借用者的笛卡尔积在整张表中两两不交。§4 得到逐横标的总容量和后缀分离数下界。**当时完整 2b 仍开放**，需进一步控制分离区间上的参考复用。
* [38jc](38jc_supporting_lines_for_all_earlier_returns.md) 用同一参考的两侧标记作二阶差商，再以原右守卫保留末次。经过参考与本次目标的形状直线，把全部早后缀上的真列和后来借用者严格分开，只用 \(c=\sigma C,\gamma\)。
* [38jd](38jd_intersections_of_shape_segments_and_return_intervals.md) 若形状线段横截相交且先前横段重叠，横段必严格嵌套。固定外层参考后，对应的内层用途在目标和参考两侧构成匹配。
* [38je](38je_terminal_private_chords_and_weighted_return_forests.md) 让同位置的早晚参考共同计数，得到逐横标的有根森林。38jb 后缀重数可以再乘接收目标的位置数，容量从目标数 \(m\) 降到两类参考总名数 \(s\)。分支由末次晚弦、首次早弦逐点支付。
* [38jf](38jf_terminal_sets_and_telescoping_angle_bound.md) 同一位置两侧的分离私弦有完全相同的终端集合。任意共同正权下，每目标的两侧质量占比几何平均之和至多 \(\pi/2\)。沿名字相消到每名两组边界叶子的总对数代价。
* [38jg](38jg_fixed_terminal_multiplicities_and_cycle_covers.md) 用 Gurvits 容量界将总对数代价换成固定终点使用次数的分配数比，误差至多 \(s\)。等价的永久式比只需要考虑强连通分量内的箭头。
* [38jh](38jh_disjoint_intervals_in_terminal_exchanges.md) 固定一致选路，重叠起点若交换到不同终点，必向严格更大区间走。**当时完整 2b 仍开放**。若其失败，每一种选路都需要在某个强连通分量中出现 (5) 所要求的大匹配，且匹配每对的分离闭段必须由同一个终端私弦跨越。
* [38ji](38ji_private_crossing_groups_and_concatenated_chains.md) 抽出整组独占弦，按同一名从晚弦接回早弦。跨组后每对名字仍有三交、共同形状支撑与反向连续胜出窗。若完整 2b 失败，链与内部名的无四圈关联密度无界。
* [38jj](38jj_two_probes_expose_entire_chains_globally.md) 每条链只需两个共同横标，全部内部名在全体名字的二维弧高投影中都严格暴露，暴露权区间的端点比可以统一预定。同组各条边对应的探针对本身也交错。
* [38jk](38jk_fixed_parabolic_witnesses_for_sliding_prefixes.md) 每名只用一条固定二次曲线，支持该名经由所有路径产生的连续截面，余量对旧标记竞争者统一。尚缺不同探针对或不同旧窗之间的总量界。
* [接续链的真实椭圆精确核验](../experiments/ellipse_evidence/verify_two_probe_chains.py) 用有理包围区间检查两侧及靠近水平切点的跨组次序、两探针全局暴露与二次支撑带。各样例只检验单链及子链。
* [38jl](38jl_recursive_realization_by_full_cubics.md) 用 \(-\kappa b^2\) 同时排除尚未出现的列和切开旧端口。每列只用同一条全轴三次式。
* [38jm](38jm_superlinear_strong_nets_in_every_ellipse_bucket.md) 从冻结行表推出原始强网超线性，并以多项式代换严格实现任意预设正宽桶中的真实椭圆。
* [38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 用二阶矩和单次半抽样给出全门槛定量下界，覆盖严格重与非严格重、开与闭椭圆、共同内点。附完整 Lean 4 证明和独立重放入口。
* [38jo](38jo_transposed_tables_and_sharp_dual_nets.md) 转置冻结表并只保留满行，证明对偶强网下界，与已有对偶上界匹配。
* [38jp](38jp_depth_two_pairs_and_real_envelopes.md) 从二重覆盖型的同时分离推导全轴三次式和真实椭圆径长的换名下界，同时给出并集边界上互异交点的下界。
* [38jq](38jq_mixed_cover_sampling_and_linear_repairs.md) 分离计数迹与待命中的真实迹，以有限 LP 和两层抽样给出局部线性修补。
* [38jr](38jr_marked_alternations_and_one_sided_repairs.md) 从五项交替禁形导出单侧四项禁形，修补预算对交量门槛的倒数仅线性增长。
* [38js](38js_sharp_primal_strong_nets_in_fixed_ellipse_buckets.md) 以分组、跨尺度计数和修补证明固定桶原始强网的匹配上界。
* [38jt](38jt_integer_reweighting_and_blocked_alternation_bounds.md) 给出整数重加权版本，直接证明所需的三阶词长界及分组计数准则。
* [38ju](38ju_chord_gradient_and_first_vertex_charging.md) 用二次型沿弦的取值排除跨尺度交叉，以角隙的首个顶点计费，并用有限映射抽行控制重边。
* [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) 通过四条割线的斜率、微移副本与严格化，完成全门槛上界及上下界统一的 Lean 4 形式化。
* [38jw](38jw_single_ratio_and_exact_finite_extrema.md) 以圆盘的仿射幂差处理零宽桶，证明线性界的精确分界、逐迹等价以及最坏最小网大小的实际取得。
* [38jx](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md) 保留整个有限迹表并同时取整，给出纯整数反例与可任意指定窄桶的十五点例子。
* [38jy](38jy_local_ellipses_and_exposed_convex_data.md) 由圆上的四个函数实现严格凸位置的三次式判定表，保留正系数支撑线和任意小参数邻域。
* [38jz](38jz_one_smooth_arc_for_all_thresholds.md) 可数拼合各张有限表，得到同一条光滑反例弧和全门槛下界。
* [38ka](38ka_analytic_arcs_and_infinite_order_contact.md) 用紧性与逐次 Rolle 定理证明解析弧上的线性强网，并排除退化接触方程。
* [递归实现、全表真假项及真实椭圆的精确核验](../experiments/ellipse_evidence/verify_recursive_cubic_ellipses.py)。核验有限实例，任意规模由上述证明处理。
* [形状支撑线、终端森林与圈覆盖的精确核验](../experiments/ellipse_evidence/verify_shape_return_forests.py) 分别检查真实圆弧插值、横截次序、森林与终端集合、正权相消、固定次数的永久式比和一致选路。纯次序样例不声称能同时实现为真实椭圆。
* [私弦、复用与整窗排除的精确核验](../experiments/ellipse_evidence/verify_private_return_orders.py) 检查首末投影、真实守卫、两轮排列、同名复用的二次根与交叉比、三平面交点、双端夹逼、整窗导数次序和后缀三角形符号。有限核验不代替一般证明。
* [局部化与谱半径的精确核验](../experiments/ellipse_evidence/verify_localized_spectral_tests.py) 检查有理平方核、近圆锚点、最短路、四点图最优值、共同矩阵、部分进入和第三根越界；有限实例不代替一般证明。
* [参考森林与真实椭圆核验](../experiments/ellipse_evidence/verify_reference_forests.py) 检查三列局部赋值、真实椭圆上弧和导数区间、森林与尾和、伪度量、两种轴侧的交叉高度、唯一共同出场、二值割、三行谱半径与线性可行性。有限样本不代替一般证明。
* [有理数及有限枚举核验](../experiments/ellipse_evidence/verify_two_endpoint_ellipse_scales.py) 检查真实多列构造、两端投影、支撑方向分解、五列方向锥、三交限制下的父弦拼接、两批固定父弧的高度比以及单目标参考交替。有限核验不代替一般证明。
