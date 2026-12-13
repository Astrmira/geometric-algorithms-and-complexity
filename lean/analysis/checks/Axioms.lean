module

public import EpsNetsAnalysis
open EpsNets3D
-- 统一鞍面尺度与有理参数的实数解释。
#print axioms uniform_saddle_lift
#print axioms uniform_saddle_rational_parameters
#print axioms manuscript_theorem_32_2b
#print axioms all_small_epsilon_finsets
#print axioms real_balls_and_ellipses_liminf
#print axioms real_rectangles_liminf
#print axioms real_standard_threshold_liminf
#print axioms all_cfat_real_weak_net
#print axioms k33_finite_ranges
#print axioms maximal_empty_traces_k33
#print axioms all_empty_ball_boundaries_strong_net
#print axioms rich_facets_of_face_data
#print axioms rich_facets_of_affine_supports
#print axioms consecutive_pairs_support
#print axioms pach_tardos_lemma_2_1
#print axioms cfat_dual_net_lower_bound_strict
#print axioms cfat_dual_net_lower_bound
#print axioms direct_cfat_weak_net_poly_candidates
#print axioms two_fat_grid625_cell_contained
#print axioms quasi_uniform_cfat_strong_net
#print axioms moment4Curve_exposedPairs
#print axioms moment4_unconditional_exposed_facets
#print axioms sharp_constant_eight_unconditional

-- 同时审计局部条件的正例及其在最终强网定理中的实例。
#print axioms horizontalMesh_card
#print axioms horizontalMesh_quasi_uniform
#print axioms horizontalMesh_strong_net
#print axioms squareMesh_card
#print axioms squareMesh_quasi_uniform
#print axioms squareMesh_disk_strong_net
#print axioms squareMesh_large_proxy_round

-- 无条件四维多胞体 Euler / 脊面双计数、Gale 维面穷尽性、S³ 三角矩曲线与公共球极投影极点障碍
#print axioms unconditional_rich_facets_of_4d_vertices
#print axioms unconditional_convexHull_4d_rich_facets
#print axioms moment4_complete_gale_exhaustiveness
#print axioms sharp_constant_eight_polytope4D
#print axioms trigMoment4Curve_on_S3_complete_gale
#print axioms no_common_stereographic_pole_on_S3
#print axioms trigMoment4Curve_no_common_stereographic_pole

-- 对偶三维有界开球：有理 Cantor–Clifford 球极实现、精确 VCdim = 2、Set Cover 间隙、全尺度对偶下界与任意容量微扰
#print axioms dualNode_no_three_shattered
#print axioms dualNode_two_shattered
#print axioms dual_3d_balls_set_cover_and_vcdim_two
#print axioms dual_3d_balls_eps_net_lower_bound_strict
#print axioms dual_3d_balls_eps_net_lower_bound
#print axioms dual_3d_balls_arbitrary_size_perturbation

-- 普适 r = 2 上界、无限平移 54/25 下界、一般位置四面体外接球完全分解与二次项对消有理微扰
#print axioms universal_r2_ball_bound
#print axioms infinite_translates_54_25_lower_bound
#print axioms quadratic_absorbing_ball_perturbation_identity
#print axioms general_position_ball_tetrahedral_decomposition
#print axioms rational_tetrahedral_ball_perturbation

-- 开放问题 2b：定量偏斜 Zarankiewicz 强网转化、偏斜 VC 逼近迹单射、c-胖矩形三正方形分解、近圆胖椭圆三次下图像嵌入与 χ₂ = ∞ 壁垒
#print axioms lopsided_zarankiewicz_strong_net_band
#print axioms lopsided_zarankiewicz_strong_net_all_scales
#print axioms cfat_ellipse_strong_net_of_two_fat
#print axioms lopsided_vc_approx_trace_injective
#print axioms lopsided_vc_approx_incidence_bound
#print axioms two_fat_rect_eq_union_three_squares
#print axioms cfat_rect_strong_net_of_squares
#print axioms cubic_hypographs_embed_in_almost_circular_ellipses
#print axioms almost_circular_ellipses_complete_delaunay
#print axioms almost_circular_ellipses_unbounded_chromatic_number

-- 开放问题 2b（阶段 2 消除 log log 因子与对偶支撑壁垒）：Pyrga-Ray 稠密对偶支撑、DS(m,3) 对偶下界、列 t-稀疏化 DS 归约、三平移四叉树对齐与截断递推
#print axioms pyrga_ray_dense_dual_support_kt2_bound
#print axioms ds3_ababa_free_dual_support_lower_bound
#print axioms thinned_alternation_free_kt2_ds_bound
#print axioms chan_three_shift_quadtree_alignment
#print axioms two_fat_ellipse_crossing_square_contains_nearby_disk
#print axioms quadtree_kt2_stopping_at_t_recurrence

-- 开放问题 2b（阶段 3 端到端闭环形式化与 Nivasch 广义对偶支撑/C₄-free 终极不可行壁垒）：Bézout 四交点、有理球极极角序、KP 逆字典序、双指数塔与 Nivasch Z_d / S⁴_k 定理
#print axioms axis_ellipses_boundary_at_most_four_intersections
#print axioms origin_stabbed_ellipses_no_six_polar_alternation
#print axioms kp_reverse_lex_reduces_alternation
#print axioms origin_stabbed_ellipses_kt2_ds14_bound
#print axioms shallow_cutting_double_exp_tower_kt2_bound
#print axioms block_ds3_ababa_kt42_pyrga_ray_lower_bound
#print axioms nivasch_s4_c4_free_abababa_free_no_linear_dual_support

-- 开放问题 2b（阶段 4 二次代数刚性与双向对决）：零交叉项弦斜率精确对消、单开象限至多三交点刚性、全圆周球极四维子空间韦达锁死恒等式
#print axioms axis_ellipses_four_intersections_chord_slope_cancel
#print axioms axis_ellipses_open_quadrant_at_most_three_intersections
#print axioms axis_ellipse_stereographic_quartic_vieta_constraint

-- 开放问题 2a（一般无胖度轴平行开椭圆 E_axis）：外心半平面 (AB)³-free、闵可夫斯基外接圆差商三交点刚性、双层护卫圆弧抛物顶盖屏障、跨尺度极点坍缩四次夹逼、中心二分 K_{t,2}-free 与普适共度对数坍缩、29 点圣杯内核证书与 60/29 > 2 无限平移定理
#print axioms halfplane_outer_center_ellipses_no_six_y_alternation
#print axioms parabola_first_quadrant_unit_arc_at_most_three_intersections
#print axioms double_layer_guarded_arc_parabolic_cap_at_most_two
#print axioms cross_scale_chord_polar_collapse_and_quartic_parabolic_sandwich
#print axioms halfplane_outer_center_ellipses_kt2_ds14_bound
#print axioms general_axis_ellipses_bisection_kt2_bound
#print axioms general_axis_ellipses_universal_codegree_collapse
#print axioms vertex_pair_codegree_extract
#print axioms axis_ellipses_vertex_pair_codegree_bound
#print axioms n29r4_elli_cert_ok
#print axioms planar_axis_ellipses_holy_grail_dual_lp
#print axioms planar_axis_ellipses_infinite_translates_60_29

-- 第二版的二进表、真实几何、强网上下界和各项加强结论。
#print axioms BinaryGrid.labels_card
#print axioms BinaryGrid.paths_cover
#print axioms BinaryGrid.separated
#print axioms BinaryGrid.Represents.bound
#print axioms BinaryGrid.choose_depth
#print axioms BinaryGrid.Z_bound
#print axioms BinaryGrid.margins
#print axioms BinaryGrid.triangle_iff
#print axioms BinaryGrid.ellipse_signs
#print axioms BinaryGrid.ellipse_iff
#print axioms BinaryGrid.cap_identity
#print axioms BinaryGrid.cap_restricted
#print axioms BinaryGrid.tangent_unique
#print axioms BinaryGrid.uniform_scale
#print axioms BinaryGrid.ball_signs
#print axioms BinaryGrid.ball_rep
#print axioms BinaryGrid.Represents.vc_two
#print axioms BinaryGrid.Represents.witness
#print axioms BinaryGrid.primal_logarithmic
#print axioms BinaryGrid.Hard.standard
#print axioms primal_logarithmic_extremal
#print axioms SampleBound.total_hits
#print axioms SampleBound.many_pairs
#print axioms SampleBound.few_pairs
#print axioms SampleBound.trace_growth_to_net
#print axioms SampleBound.LinearTest.vc
#print axioms SampleBound.Growth.net
#print axioms SampleBound.balls
#print axioms SampleBound.ellipses
#print axioms SampleBound.triangles
#print axioms SampleBound.trimmed
#print axioms primal_tight_logarithmic
#print axioms BinaryGrid.V_budget
#print axioms BinaryGrid.independent_copies
#print axioms BinaryGrid.aspect_lower
#print axioms aspect_extremal
#print axioms NearCircle.simultaneous_cubics
#print axioms NearCircle.realisation
#print axioms NearCircle.minimum
#print axioms NearCircle.optimum
#print axioms NearCircle.fractional_optimum
#print axioms NearCircle.all_epsilon_lower
#print axioms near_circle_liminf
#print axioms Substitution.ProductTable.project
#print axioms Substitution.ProductTable.sum_children
#print axioms Substitution.Model.closed
#print axioms Substitution.simultaneous_scales
#print axioms Substitution.scale_constant
#print axioms Substitution.prescribed_size

-- 共切线、固定水平半轴的单桶强网。
#print axioms Alternation.sweep
#print axioms Alternation.incidence
#print axioms Alternation.Sparse.net
#print axioms TangentBucket.ridge
#print axioms TangentBucket.ends_ordered
#print axioms TangentBucket.strip_ordered
#print axioms TangentBucket.sparse
#print axioms TangentBucket.bucket_net
#print axioms TangentBucket.bucket_lower
#print axioms TangentBucket.fixed_net

-- 二进表的删失稳定性与任意重新布点的纵横比限制。
#print axioms DenseGrid.duplicate
#print axioms DenseGrid.rectangle
#print axioms DenseGrid.extract
#print axioms DenseGrid.rare
#print axioms DenseGrid.row_mass
#print axioms DenseGrid.deletion_sum
#print axioms DenseGrid.buffer
#print axioms DenseGrid.retained_pattern
#print axioms DenseGrid.induced
#print axioms DenseGrid.dyadic_density
#print axioms DenseGrid.real_density
#print axioms BlockCount.bound
#print axioms BlockCount.polar
#print axioms DenseGrid.visit_iff
#print axioms DenseGrid.visit_unique
#print axioms DenseGrid.visits
#print axioms DenseGrid.polar_budget
#print axioms DenseGrid.no_pole
#print axioms DenseGrid.threshold
#print axioms DenseGrid.quarter
#print axioms DenseGrid.gather
#print axioms DenseGrid.anchor_fraction
#print axioms DenseGrid.no_two_fat
#print axioms DenseGrid.forbidden
#print axioms DenseGrid.dense_forbidden
#print axioms DenseGrid.many_buckets
#print axioms DenseGrid.Many.spread

-- 坐标有理性、固定胖度的极限、倍增尺度与内部测试积分。
#print axioms BinaryGrid.Bits.numerator
#print axioms BinaryGrid.planar_bits
#print axioms BinaryGrid.fine_safe
#print axioms BinaryGrid.rational_grid
#print axioms BinaryGrid.rational_hard
#print axioms aspect_liminf
#print axioms Substitution.count_bounds
#print axioms Substitution.den_strict
#print axioms Substitution.den_bound
#print axioms Substitution.doubling_scales
#print axioms Substitution.Internal.best
#print axioms Substitution.Internal.sum_bound
#print axioms Substitution.cert_integrable
#print axioms Substitution.cert_identity
#print axioms Substitution.Internal.integral_bound

-- 每列允许同时漏认和错添的有限关联表。
#print axioms DenseGrid.clean_pair
#print axioms DenseGrid.clean_rectangle
#print axioms DenseGrid.safe_expand
#print axioms DenseGrid.safe_extract
#print axioms DenseGrid.discard_bound
#print axioms DenseGrid.exact_after_noise
#print axioms DenseGrid.noisy_dyadic
#print axioms DenseGrid.noisy_density
#print axioms DenseGrid.noisy_forbidden

-- 内部测试的尺度限制与椭圆度量系数的显式跨度。
#print axioms Substitution.dyadic_integral
#print axioms Substitution.missing_scale
#print axioms DenseGrid.metric_form
#print axioms DenseGrid.actual_grid
#print axioms DenseGrid.MetricBucket.one
#print axioms DenseGrid.Many.metric_count
#print axioms DenseGrid.Many.metric_spread
#print axioms DenseGrid.metric_rigidity

-- 十一、十二点的完整三点球迹证书与十九点空球边界分数最优值。
#print axioms Supplement.check11
#print axioms Supplement.check12
#print axioms Supplement.verified.trace
#print axioms Supplement.verified.inventory
#print axioms Supplement.verified.lower
#print axioms Supplement.eleven_twelve
#print axioms Supplement.valid19
#print axioms Supplement.support19
#print axioms Supplement.load19
#print axioms Supplement.fractional_empty19

-- 四维双曲覆盖复用的有理球冠与圆参数。
#print axioms t40Q_coe
#print axioms t40R_bounds
#print axioms r40Q_coe
#print axioms r40R_pos
#print axioms circR_unit
#print axioms circR_chord_deficit
#print axioms cliffordPt_unit_and_pos
#print axioms capVec_dot_and_bounds
