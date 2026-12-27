# 切割、抽样与跨面合并的有限核验

[实验入口](../README.md) · [按编号查程序](../catalog.md) · [通用核验步骤](../../docs/verification.md) · [第 7 问](../../docs/handbook/problem-7.md)

下列程序保留各自的输入条件、复算命令和适用范围。命令中的 `experiments/` 以仓库根目录为起点。阶段结果请对照最新断言和原笔记。

[局部计数与删样恢复](#part-1) · [空隙、分室和分轮切割](#part-2) · [可见性、通道和跨层构造](#part-3) · [墙面、曲线与遮挡](#part-4)

<a id="part-1"></a>

## 局部计数与删样恢复

- [局部凹屋面](../verify_concave_star_simplification.py)按有理数复核[整星与半星](../../notes/307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star)删点、体积差和[墙端凸包](../../notes/309_exact_spatial_subdivisions_with_an_additive_triple_term.md#caps)截角。运行 `python -B -X utf8 experiments/verify_concave_star_simplification.py`。
- [带权弦](../verify_weighted_chord_routing.py)用整数与分数检查[有序树](../../notes/311_weighted_chord_routing_in_a_cyclic_leaf_order.md#choice)的分位点、合并、长链重接及[弦端合并](../../notes/312_coalescing_chord_ends_along_polygon_sides.md#cores)的中位数、逆序和间隙负载。运行 `python -B -X utf8 experiments/verify_weighted_chord_routing.py`。
- [圆盘与窗口](../verify_disk_and_window_partitions.py)核验[边界剖分](../../notes/315_boundary_triangulations_with_quadratic_distance_cost.md#contract)、最小平方负载和[深度取样](../../notes/318_cuttings_adapted_to_the_depth_of_windows.md#local)中的末顶点及反向补回。运行 `python -B -X utf8 experiments/verify_disk_and_window_partitions.py`。
- [截短板片](../verify_truncated_plate_gaps.py)在[真实空隙](../../notes/320_truncated_vertical_triangles_and_tilted_windows.md#gaps)中核验共同空隙数、横截名单更新及带孔平面域的删样存留。运行 `python -B -X utf8 experiments/verify_truncated_plate_gaps.py`。
- [有理线段、严格胜出时刻和射线变换](../verify_grounded_envelope.py)对应[笔记 321](../../notes/321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main)。运行 `python -B -X utf8 experiments/verify_grounded_envelope.py`。
- [双预算的同一输入、过渡带、开区间和删分点](../verify_two_budget_roofs.py)对应[笔记 324](../../notes/324_one_disjoint_input_for_all_cutting_scales.md#main)。运行 `python -B -X utf8 experiments/verify_two_budget_roofs.py`。
- [全部子族的换线、等分和尺度和](../verify_balanced_envelope_groups.py)对应[笔记 326](../../notes/326_balanced_groups_and_unavoidable_envelope_switches.md#main)。运行 `python -B -X utf8 experiments/verify_balanced_envelope_groups.py`。
- [有孔方格、二核压缩和交叠复形剥离](../verify_topological_roofs.py)对应[笔记 330](../../notes/330_opening_exceptional_faces_without_paying_for_every_hole.md#main)。运行 `python -B -X utf8 experiments/verify_topological_roofs.py`。
- [短路径模二秩与逐层回路数](../verify_roof_path_ranks.py)对应[笔记 332](../../notes/332_paths_between_marks_and_the_remaining_homology_rank.md#main)。运行 `python -B -X utf8 experiments/verify_roof_path_ranks.py`。
- [上下图册的有序重心更新与有限方程组](../verify_coupled_roof_heights.py)对应[笔记 335](../../notes/335_simultaneous_interpolation_in_actual_vertical_gaps.md#main)。运行 `python -B -X utf8 experiments/verify_coupled_roof_heights.py`。
- [实际交段两侧配对、欧拉示性数和亏格](../verify_actual_triangle_surfaces.py)对应[笔记 337](../../notes/337_the_intrinsic_surface_of_actual_triangle_intersections.md#main)。运行 `python -B -X utf8 experiments/verify_actual_triangle_surfaces.py`。
- [两端切口独立抬高、凸壳及分组切口的拓扑计数](../verify_independent_roof_cuts.py)对应[笔记 340](../../notes/340_independent_cuts_on_the_two_endpoint_surfaces.md#main)。运行 `python -B -X utf8 experiments/verify_independent_roof_cuts.py`。
- [峰线裂缝的逐次接合与把手数](../verify_slit_handle_topology.py)对应[笔记 344](../../notes/344_sharp_cost_for_roofs_with_only_boundary_vertices.md#main)。运行 `python -B -X utf8 experiments/verify_slit_handle_topology.py`。
- [整张面对偶图上的删段、连通及旧边侧的像](../verify_single_face_deletions.py)对应[笔记 345](../../notes/345_counting_old_sides_after_new_segments_are_added.md#main)。运行 `python -B -X utf8 experiments/verify_single_face_deletions.py`。
- [三阶序列的局部间隔、限制压缩与分数负载](../verify_restricted_order_three_gaps.py)对应[笔记 347](../../notes/347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main)。运行 `python -B -X utf8 experiments/verify_restricted_order_three_gaps.py`。

<a id="part-2"></a>

## 空隙、分室和分轮切割

- [截线的局部度数](../verify_local_degree_layers.py)核对[分隔点处的开孔](../../notes/289_localizing_the_cost_of_a_dominating_family.md#fragment)、[同一标号的颜色与缺席概率](../../notes/290_degree_profiles_and_peeling_for_spatial_cuttings.md#peel)和[稠密截线的三维坐标](../../notes/292_dense_slice_packets_separating_cutting_certificates.md#coordinates)。运行 `python -B -X utf8 experiments/verify_local_degree_layers.py`。
- [凸通道的线段复算](../verify_crossed_channels.py)检查[补回交点](../../notes/267_inserting_crossings_in_convex_slice_channels.md)和[边数平方和](../../notes/270_squared_channel_sizes_and_self_queries.md)。[三维核验](../verify_spatial_channels.py)从三角形生成截面，检查[竖墙接缝](../../notes/268_cuttings_from_the_channels_met_by_input_edges.md)及[提升分离](../../notes/271_separating_adjacent_faces_from_crossed_channels.md)。
- [局部切割](../verify_local_cuttings.py)检查[凸墙扩张](../../notes/153_convex_extensions_with_crossing_chords.md)与[切割收费](../../notes/154_sharp_cuttings_under_boundary_avoidance.md)的有限例，并检查[虚交反例](../../notes/162_sampled_slice_zones_and_false_supports.md)和[可见射线](../../notes/163_visible_edge_walls_and_segment_envelopes.md)。[进步比例和压缩](../verify_progress_frequencies.py)核对[笔记 156](../../notes/156_progress_frequencies_and_common_spheres.md)至[160](../../notes/160_subspaces_columns_and_continuous_encoders.md)中选定的代数与计数。在总仓根目录用 `python -B -X utf8 experiments/verify_local_cuttings.py` 和 `python -B -X utf8 experiments/verify_progress_frequencies.py` 运行。
- [竖直空隙](../verify_vertical_gap_order.py)用有限有理数例子枚举[三步抽样](../../notes/166_three_stage_cutting_with_ordered_vertical_gaps.md#decay)的第二步，检查实际截断、候选次序与加权收缩。运行 `python -B -X utf8 experiments/verify_vertical_gap_order.py`。
- [交点分离](../verify_slice_separation.py)复算[隔断对偶](../../notes/168_separating_slice_vertices_and_interval_duality.md#interval)与[截停限制](../../notes/169_early_stops_with_finitely_many_directions.md#charge)。运行 `python -B -X utf8 experiments/verify_slice_separation.py`。
- [分轮切割](../verify_window_zones.py)对照[凸窗区域](../../notes/170_window_zones_and_successive_sampling.md#window)、[平面提升](../../notes/171_two_round_cuttings_and_grid_obstructions.md#lift)、[局部立墙](../../notes/172_adaptive_depth_and_local_plane_arrangements.md#recursion)、[跨维度传递](../../notes/173_dimension_transfer_for_unrestricted_cuttings.md#lift)及[截面降维](../../notes/174_log_squared_cuttings_by_lower_dimensional_zones.md#reduce)的有限计数。运行 `python -B -X utf8 experiments/verify_window_zones.py`。
- [真实二维面](../verify_real_faces.py)检查[原约束的共同见证、重复次数与截棱端点](../../notes/175_real_two_faces_and_one_logarithm.md#two)。[调和求和](../verify_harmonic_envelopes.py)检查[同一方向下的混合换线、分条与概率积分](../../notes/176_harmonic_envelopes_and_apertures.md#induct)。运行 `python -B -X utf8 experiments/verify_real_faces.py` 与 `python -B -X utf8 experiments/verify_harmonic_envelopes.py`。
- [腔室与相交超图](../verify_chamber_derivatives.py)枚举子样本，检查[截面递推](../../notes/177_partial_cuttings_from_chamber_derivatives.md#derivative)、[降秩相交与完全多部下界](../../notes/178_sharp_zarankiewicz_for_simplex_intersections.md#degenerate)。运行 `python -B -X utf8 experiments/verify_chamber_derivatives.py`。
- [伪弦区域](../verify_pseudochord_zones.py)检查[端点配对与外侧面](../../notes/179_harmonic_zones_of_pseudochords.md#long)，[端点失效](../verify_endpoint_lifetimes.py)核对[嵌套截面的递推](../../notes/181_marked_zone_averages_by_endpoint_lifetimes.md#main)。分别运行 `python -B -X utf8 experiments/verify_pseudochord_zones.py` 和 `python -B -X utf8 experiments/verify_endpoint_lifetimes.py`。
- [线段骨架](../verify_face_skeletons.py)复算[单面边界](../../notes/183_dominating_segments_and_single_face_complexity.md#tails)、[共同标记](../../notes/184_harmonic_single_faces_and_all_visible_edges.md#single)与[三维尺度和](../../notes/185_sharp_average_cuttings_and_intermediate_degrees.md#degree)的有限步骤。运行 `python -B -X utf8 experiments/verify_face_skeletons.py`。
- [按腔室停止](../verify_stopping_chambers.py)核对[旧壁条件导数及跨轮费用](../../notes/186_covering_almost_all_true_vertices_by_stopping_chambers.md#walls)，并检查[可调网格及补全数](../../notes/187_balanced_products_covering_almost_all_intersections.md#sharp)。运行 `python -B -X utf8 experiments/verify_stopping_chambers.py`。
- [跨格截线](../verify_trace_frames.py)核对[各边框合并后的可达交点](../../notes/188_unbroken_traces_across_convex_cells.md#frame)、[联合隔断与补付](../../notes/189_prices_for_intercepting_traces.md#rounding)。运行 `python -B -X utf8 experiments/verify_trace_frames.py`。
- [四角高度](../verify_rectangular_caps.py)核对[交叉块的分界](../../notes/192_rectangular_patches_in_two_overlaid_subdivisions.md#cut)、[上下两次填充](../../notes/193_filling_rectangular_patches_and_exact_cuttings.md#chord)与体积守恒。运行 `python -B -X utf8 experiments/verify_rectangular_caps.py`。
- [平面跨越](../verify_planar_spans.py)核对[不交与相交的跨越对](../../notes/195_pairs_across_an_accessible_planar_gap.md#result)及放回概率。运行 `python -B -X utf8 experiments/verify_planar_spans.py`。
- [换面点的秩](../verify_slice_switch_rank.py)核对[多切片秩判据](../../notes/196_joint_switch_rank_for_affine_slices.md#rank)、[紧集与两线恢复](../../notes/197_rigid_strips_and_two_slice_recovery.md#two)。运行 `python -B -X utf8 experiments/verify_slice_switch_rank.py`。
- [缩短墙后的删样](../verify_roof_thinning.py)核对[竖列概率](../../notes/199_weighted_columns_and_boundary_chords.md#contacts)、[整边截点](../../notes/200_size_after_reinserting_the_last_triangles.md#chords)、[削角和最低点](../../notes/201_survival_of_a_shortened_roof_under_thinning.md#polytope)。运行 `python -B -X utf8 experiments/verify_roof_thinning.py`。
- [单向延伸与多轮上壳](../verify_nested_roofs.py)核对[单调切口](../../notes/203_one_sided_slits_and_nested_rectangular_grids.md#levels)、[相邻两次高度](../../notes/204_nested_roofs_for_exact_spatial_subdivisions.md#step)、公共块和体积守恒。运行 `python -B -X utf8 experiments/verify_nested_roofs.py`。

<a id="part-3"></a>

## 可见性、通道和跨层构造

- [删墙后实际分块](../verify_stable_wall_blocks.py)核对[外侧小面的影响](../../notes/208_keeping_a_selected_grid_when_last_walls_disappear.md#outside)、[保住面链](../../notes/209_constant_support_for_actual_layer_tetrahedra.md#chain)及只留外墙时的失效。运行 `python -B -X utf8 experiments/verify_stable_wall_blocks.py`。
- [可见换面校准](../verify_visible_calibration.py)核对[六张公共面](../../notes/211_six_triangles_for_visible_affine_calibration.md#frame)、原交表和[满秩观测](../../notes/212_full_visible_rank_preserves_the_cutting_problem.md#rank)。运行 `python -B -X utf8 experiments/verify_visible_calibration.py`。
- [单调分层](../verify_satisfied_roofs.py)核对[相遇位置](../../notes/213_satisfied_point_sets_in_monotone_roof_layers.md#events)、[三线扩张](../../notes/214_the_exact_cost_of_layers_from_binary_search_trees.md#expand)与[位反转](../../notes/215_bit_reversal_and_the_limit_of_rolling_back_blue_lines.md#lower)。运行 `python -B -X utf8 experiments/verify_satisfied_roofs.py`。
- [区间和四面体](../verify_interval_caps.py)核对[截面分离](../../notes/216_superlinear_cover_below_a_concave_roof.md#points)、[空矩形](../../notes/218_rectangle_covers_and_arbitrary_tetrahedra.md#sufficiency)、[独立族](../../notes/220_independent_rectangles_as_obstructions_to_tetrahedra.md#packing)及[分离实例](../../notes/221_unique_interval_payments_and_changes_of_search_trees.md#gap)。运行 `python -B -X utf8 experiments/verify_interval_caps.py`。
- [真实地形与切割](../verify_terrain_cuttings.py)核对[阻挡弦](../../notes/224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#dual)、[撤线](../../notes/226_thinning_closed_polygons_below_a_fixed_roof.md#sweep)、[裁边](../../notes/227_cuttings_for_triangles_on_and_below_a_concave_roof.md#foot)和[真实穿越](../../notes/228_sharp_first_term_for_two_projected_layers.md#cross)。运行 `python -B -X utf8 experiments/verify_terrain_cuttings.py`。
- [鞍面与完整换面表](../verify_quantized_switch_grids.py)核对[各预算的弦](../../notes/230_a_saddle_grid_with_the_same_vertical_order.md#budget)、[只动一个位置](../../notes/231_one_visible_switch_controls_the_full_quadratic_gap.md#single)及[二进精度](../../notes/232_sharp_cost_estimation_from_intersections_and_switches.md#precision)以及[中间参数的整表](../../notes/233_boundary_contacts_and_all_intermediate_cutting_costs.md#path)。运行 `python -B -X utf8 experiments/verify_quantized_switch_grids.py`。
- [顶点盒与实数切割](../verify_box_cutting_witnesses.py)核对[内体与外体](../../notes/234_finite_boxes_for_real_simplex_cuttings.md#boxes)、[有限层的鞍面证书](../../notes/234_finite_boxes_for_real_simplex_cuttings.md#saddle)和[覆盖重数换算](../../notes/235_relative_crossover_for_multiple_simplex_covers.md#real)。运行 `python -B -X utf8 experiments/verify_box_cutting_witnesses.py`。
- [四面体与平行小三角形](../verify_tetrahedron_conflicts.py)检查[成对位窗口](../../notes/238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md#tetra)、[同一序列](../../notes/239_one_sequence_of_parallel_triangle_obstacles.md#sequence)及重复计数。运行 `python -B -X utf8 experiments/verify_tetrahedron_conflicts.py`。
- [凸体边界和局部切割](../verify_convex_cuttings.py)检查[面旗删样](../../notes/240_disjoint_simplex_cuttings_along_convex_boundaries.md#delete)、[封棱](../../notes/241_sealing_convex_polytope_edges_before_plane_cuttings.md#walls)、[总变差](../../notes/243_many_unavoidable_false_triples_for_convex_witnesses.md#variation)、[交线](../../notes/245_disjoint_solids_and_line_stabbing_counts.md#lower)与[两类样本](../../notes/246_sharp_local_costs_for_convex_targets.md#guards)。运行 `python -B -X utf8 experiments/verify_convex_cuttings.py`。
- [原边的相对净空](../verify_edge_clearance.py)用有理数检查[零点分组](../../notes/247_relative_clearance_along_input_edges.md#anchors)与[支撑选择](../../notes/247_relative_clearance_along_input_edges.md#approx)。运行 `python -B -X utf8 experiments/verify_edge_clearance.py`。

<a id="part-4"></a>

## 墙面、曲线与遮挡

- [缩短后的墙面](../verify_clearance_thinning.py)核对[删样后的实际恢复](../../notes/251_stable_clearance_panels_under_two_samples.md#survival)与原边直接净空。运行 `python -B -X utf8 experiments/verify_clearance_thinning.py`。
- [共同横截线与遮挡](../verify_transversal_barriers.py)逐边核对[点线关联的紧例](../../notes/252_tangencies_of_disjoint_polygons_on_one_transversal.md#sharp)和[删除与留存概率](../../notes/254_repeatedly_exposing_hidden_edge_walls.md#expose)。运行 `python -B -X utf8 experiments/verify_transversal_barriers.py`。
- [连续通道和到访概率](../verify_continuous_channels.py)枚举子样本并对照[路径的权](../../notes/255_exact_weights_for_continuous_gaps_between_sampled_segments.md#dp)和[原边的连续代表点](../../notes/256_a_polynomial_incidence_test_for_two_stage_cuttings.md#interval)。运行 `python -B -X utf8 experiments/verify_continuous_channels.py`。
- [鞍面网格与可见墙](../verify_saddle_walls.py)核对[支撑数与射线](../../notes/257_a_saddle_grid_for_arbitrary_preliminary_walls.md#sites)及[薄层冲突预算](../../notes/258_positive_budgets_and_the_limit_of_sampled_parent_tests.md#positive)。运行 `python -B -X utf8 experiments/verify_saddle_walls.py`。
