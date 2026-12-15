# 已有研究结果与复核入口

研究笔记 55，更新至 2026-12-13。这里沿用[项目路线图](33_open_problems_and_next_frontiers_roadmap.md)的编号，另标 [Mustafa–Varadarajan 手册 §47.6](https://arxiv.org/pdf/1702.03676#page=21) 和[三维球预印本 v1](https://arxiv.org/abs/2612.15139v1)的题号。本页记录当时的复核口径。请结合 [2026-12-14 逐项结果表](../docs/results.md)和[首版归档范围](../docs/citation.md)查阅。已有来源、推导、有限计算和形式化证明分开列出。
> **后续研究入口**　[132 的三条主线](132_research_frontiers.md) · [全部笔记分类索引](research_sources.md) · [逐题去向](132_research_frontiers.md#crosswalk)。[133 的维数归约](133_dimension_parameter_hardness.md) 待独立复核，不计入下列归档结果。[134](134_linear_split_rank.md) 为后整理的完整分裂轮数补充推导，另行复核。[135](135_navigation_transfer.md) 是对数维精确归约的候选证明，[136](136_exact_algorithm_plan.md) 是研究计划，均不改变本页原题统计。

## 合并后逐题统计

[增长轴比复核 131](131_ellipse_aspect_review.md) 保留 129、130 两条紧阶，附有四项禁形的纯序计数、确定性选列及外转角内盘证明。另有[独立小例核验](../experiments/ellipse_evidence/review_growing_aspect.py)。

**统计之后的进展。** 第 2 项的加强版见 [129 原始方向](129_uniform_ellipse_aspect_bound.md) 与 [130 对偶方向](130_uniform_dual_ellipse_aspect_bound.md)。两篇研究轴比区间长度也可依赖门槛时的统一数量级。重点检查 129 的长弦去重、截断首项替换、只重选列而不重置副本，以及 130 的四交公共内盘半径与浅层打包常数。[有限核验程序](../experiments/ellipse_evidence/verify_growing_aspect.py) 单独运行。以下原题统计不变。

2026-12-13 按 `0ebb050` 核对。主线 `4e7d271` 已含完整 2b。本次合入 `df4642e` 和 `1bf2161`，补入 [36z](36z_uniform_eighth_and_shorter_coordinates.md) 和笔记 39–128。下表只统计原问题有没有对应解答，肯定证明和反例均计入。论文、文献与路线图之间有重合，三组数字不能相加。记 $R=1/\varepsilon$，$r$ 表示范围内需要的最少样本点数，$\alpha$ 表示逆 Ackermann 函数。

### 预印本第 7 节的三问

按[原文第 7 节](https://arxiv.org/pdf/2612.15139v1#page=31)，**三问均有解答**。前两问在合入分支前已有解答，第三问由本次合入的十一点上界解决。

| 原题 | 回答 | 证据和范围 |
|---|---|---|
| 7.1 三维球和一般轴平行椭圆的原始强网 | 两族均为 $\Theta(R\ln R)$，排除了双对数上界。 | [36x](36x_multiscale_triangle_packing.md) 和 [Lean 紧阶定理](../lean/analysis/EpsNetsAnalysis/TightBounds.lean) 已足够。[36z](36z_uniform_eighth_and_shorter_coordinates.md) 给出 $R\ge4$ 时的 $(R/8)\log_2 R$ 下界。[108](108_interval_switches.md) 进一步给出首项 $R\ln R$，这两个加强结论另见书面证明。 |
| 7.2 固定胖度能否无条件线性 | 否。每个固定 $c>1$ 的区间 $[1/c,c]$ 上为 $\Theta_c(R\alpha(R))$。固定单一轴比时为线性。 | [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)、[38jw](38jw_single_ratio_and_exact_finite_extrema.md) 和 [Lean 匹配上下界](../lean/analysis/EpsNetsAnalysis/TwoB/Sharp.lean)。 |
| 7.3 哪些 $N>10$ 仍有 $H_N=N-3$ | 没有。所有 $N\ge11$ 均有 $H_N\le N-4$，在 $11\le N\le15$ 取等，特别是 $H_{11}=7$、$H_{12}=8$。 | [39](39_three_point_ball_extremals.md) 以十一点有限枚举证明上界，再限制到任意十一点推广到全部 $N$。[程序](../experiments/three_point_balls/upper.cpp)与[下界证书](../experiments/three_point_balls/lower.py)可分开复核。上界是计算机辅助证明。[$16\le N\le19$ 的精确值](57_nineteen_point_triples.md)仍待确定。 |

### 项目路线图的七项

[笔记 33 第 2 节](33_open_problems_and_next_frontiers_roadmap.md#L40)中的**六项已有完整回答，一项部分回答**。第 2、4 项各有两个目标，两者均答完才算完成。第 6 项也要求同时给出有限证书和增长阶。

| 原编号 | 状态 | 依据 |
|---|---|---|
| 1 三维球 | 已回答 | 同 7.1，点集允许依赖 $\varepsilon$。 |
| 2 轴平行椭圆 | 已回答 | 2a 同 7.1，2b 同 7.2。双参数三角形是 7.1 的证明工具，在本表不另计。 |
| 3 矩形弱网 | 已回答 | [53](53_rectangle_piercing_and_weak_nets.md) 给出有限支撑概率测度下的上界 $74R$。彼此分离的等权点给出下界 $\lfloor R\rfloor$。 |
| 4 半空间首项及同一样本全尺度 | 两问均有回答 | [44](44_halfspace_leading_constants.md) 和 [108](108_interval_switches.md) 给出固定 $d\ge4$ 时的首项 $(\lfloor d/2\rfloor-1)R\ln R$，否定了所提 $d/2$ 系数。[93](93_fixed_sequence_unit_balls.md) 在四维单位球中给出同一组互异样本对全部 $R\ge1$ 的 $\Omega(\min\{N,R(1+\ln R)\})$ 下界。原存在性问题没有限定三维。 |
| 5 三点球迹的 $2N/3$ 猜想 | 已否定 | [十点见证](../lean/critical/README.md)已给出 $7>\lfloor20/3\rfloor$。预印本 7.3 追问的是另一条界。[77](77_grid_corner_triples.md) 进一步给出 $N-H_N=\Theta(\sqrt N)$。 |
| 6 有限窗口与增长阶 | 两问均有回答 | [54](54_moment_curve_clusters.md) 在原窗口内给出 $N=66,r=10,\tau=20$，故 $\tau r/N=100/33>3$。[45](45_joint_sample_threshold_bounds.md) 给出固定有理 $k=N/r$ 的归一化上确界随 $k$ 按 $\Theta(1+\ln k)$ 增长，另见 [110](110_threshold_profile.md)。 |
| 7 欧氏导航覆盖的 LP 整数间隙 | 部分回答 | 高维为 [40](40_quadratic_euclidean_self_cover.md) 的 $\Theta(d^2)$，[111](111_navigation_leading_terms.md) 进一步给出 $g_1(\mathbb R^d)\sim(d/2)\ln\kappa(d)$，其中 $\kappa(d)$ 为吻数。三维仍只有 [47](47_egsw28_all_m_certificate.md)、[114](114_navigation_records.md) 的 $33/14\le g_1(\mathbb R^3)\le4.90$。 |

若另要求**自由三维球**在同一点集上覆盖全部尺度，现有 [117](117_shared_polylog_thresholds.md) 覆盖每个固定 $A>0$ 下 $1\le r\le(\ln N)^A$ 的门槛。[128](128_separated_polynomial_scales.md) 的缺尺度结论对支撑和坐标跨度有条件。这个加强版仍开放，不能由 7.1 或四维结果推出。

### 与外部文献原题的对应

下表按原题列出 **7 个有对应推导的研究目标**。其中手册的四题与上表重合。同一问题的不同证明、精度改进和特例不重复计数。

| 来源 | 对应问题和结论 |
|---|---|
| [Mustafa–Varadarajan §47.6](https://arxiv.org/pdf/1702.03676#page=21) | 第 3 题为平面轴平行矩形的弱网界，见[笔记 53](53_rectangle_piercing_and_weak_nets.md)。第 4 题按固定维数理解为半空间首项系数，第 5 题为三维球对数下界，第 6 题为同一构造对所有门槛的下界。四题分别对应路线图 3、4、1、4。 |
| [Wiernik–Sharir 文末问题](https://link.springer.com/content/pdf/10.1007/BF02187894.pdf#page=30) | [38jp](38jp_depth_two_pairs_and_real_envelopes.md) 用全实轴三次多项式实现超线性的三阶 Davenport–Schinzel 序列。[Lean](../lean/analysis/EpsNetsAnalysis/TwoB/Envelopes.lean) 证明换名次数下界。原题问的是能否实现一族这样的序列。 |
| [Dobbins–Lee §1](https://arxiv.org/pdf/2603.16298#page=3) | 猜想 1.4 见 [104](104_pair_branch_tetrahedra.md)、[105](105_formal_branch_tetrahedra.md)，四维内接单纯多胞体刻面横截比可趋于一。[Lean](../lean/analysis/EpsNetsAnalysis/BranchInscribed.lean) 证明有限支撑点集形式。问题 1.6 见 [106](106_no_simplex_facets.md)，每个固定 $d\ge6$ 都有无单纯形刻面的例子，横截比亦可趋于一。问题 1.9 的最优收敛速度仅有[部分进展](107_polynomial_facet_decay.md)，不计入。 |

### 本次合并的复核范围

* 在 `lean/analysis` 编译 28 个新证明模块以及 `EpsNetsAnalysis.TightBounds`、`EpsNetsAnalysis.TwoB.All`。13 个新增检查文件的 41 项、[完整 2b](../lean/analysis/checks/TwoB.lean) 的 80 项和 `primal_tight_logarithmic` 的 1 项公理依赖检查均通过，未出现 `propext`、`Classical.choice`、`Quot.sound` 以外的公理。这里数的是检查次数。
* 重跑 [39 §6](39_three_point_ball_extremals.md#L121) 的 C++ 枚举，十一点层检测了 5,414,021 个通过边界与顶点检查的情形，去重和筛选后得到 657,736 个候选，最终保留 0 个。另一路 SAT 和 DRAT 记录见该文 §10，本次没有重跑。
* 另有 9 个 Python 核验程序通过，涉及 [36z](../experiments/ellipse_evidence/verify_36z_uniform_eighth.py)、[三点下界](../experiments/three_point_balls/lower.py)、[矩曲线簇](../experiments/three_point_balls/moment_clusters.py)、[配对尺度](../experiments/verify_paired_scales.py)、[区间开关](../experiments/three_point_balls/interval_switches.py)、[前驱概率](../experiments/three_point_balls/audit_interval_laws.py)、[矩形穿刺](../experiments/verify_rectangle_piercing.py)、[导航覆盖](../experiments/verify_quadratic_self_cover.py)和[平方和次数](../experiments/verify_cover_sos_rank.py)。这些有限计算不能替代一般证明，尤其不能据此把 [108–111](116_interval_review.md) 的渐近首项标成已形式化。

## 1. 建议审阅顺序

[108–111 复核](116_interval_review.md) 记录独立的尾概率推导、随机量的揭开顺序、短坐标和共用边计费。下表列出的 PDF 保留较早版本，更新的界见第 2 节。

| 入口 | 优先核对 | 详细推导 |
|---|---|---|
| [三维球与半空间强网](../output/pdf/strong-nets.pdf) | 第 2–5 页十一点上界，第 6 页十九点样本，第 7–9 页超 3 构造。第 13–14 页讨论半空间首项，第 17–18 页改进三点球网漏选数，第 19–23 页处理五维全部门槛和固定点列，第 24–29 页给出网格熵及点间距上界。第 30–33 页将三点漏选数的系数降至 0.83 以下。 | [39](39_three_point_ball_extremals.md)、[57](57_nineteen_point_triples.md)、[54](54_moment_curve_clusters.md)、[44](44_halfspace_leading_constants.md)、[60](60_tree_triple_traces.md)、[65](65_paired_ball_scales.md)、[66](66_universal_ball_sequence.md)、[67](67_entropy_ball_nets.md)、[68](68_spread_ball_nets.md)、[70](70_interval_triple_traces.md) |
| [三维单位球与凸体平移](../output/pdf/congruent-balls.pdf) | 第 3–4 页等半径、共切直线的有理参数。第 5–6 页给出正曲率情形。第 8–13 页给出柱面上半径种数的紧界。 | [49](49_congruent_balls_tangent_to_a_line.md)、[50](50_translates_and_lp_balls.md)、[51](51_lean_congruent_balls.md)、[71](71_radius_counts_on_a_cylinder.md) |
| [欧氏导航图](../output/pdf/euclidean-navigation.pdf) | 第 2–7 页的分组复制和第 8–10 页的八方向构造。第 12–15 页的平方和模型关系到原稿中的精确性陈述。第 16–18 页给出一般覆盖的最坏次数，第 19–24 页处理三维几何，第 25–29 页给出点对深度和第一次抽样上界，第 30–33 页将上界降至 5.30。第 34–37 页把高维上下界都写成吻数的函数。 | [40](40_quadratic_euclidean_self_cover.md)、[56](56_navigation_sector_bound.md)、[46](46_fixed_dimension_sos_rank.md)、[59](59_symmetric_cover_exact_rank.md)、[42](42_euclidean_three_dimensional_gap.md)、[47](47_egsw28_all_m_certificate.md)、[58](58_egsw28_orientation_limit.md)、[61](61_plane_depth_sweep.md)、[63](63_halfspace_sampling_gap.md)、[64](64_kissing_navigation_blocks.md)、[69](69_anchor_moment_halfspaces.md) |
| [平面矩形穿刺](../output/pdf/rectangle-piercing.pdf) | 第 4–5 页共用实参数的抽样与四项计数。第 6–7 页质量下界与递推。 | [53](53_rectangle_piercing_and_weak_nets.md) |

## 2. 逐题对照

### 同步到主线 4e7d271 后的交叉核对

[主线新版第 1 节](../paper/focs26_3d_balls_eps_nets.tex#L100)与 [v1 第 7 节](https://arxiv.org/pdf/2612.15139v1#page=32)的编号不同。这里继续用 v1 的 7.1、7.3 标出问题来源。新版主定理给出三维球和轴平行椭圆的单对数阶，允许输入随门槛改变。见证球共切横轴、共含 $(0,0,1)$，半径在任意预定窄窗中，数据在 $2z=y^2$ 上。VC 维二是指定有限迹族的性质。

| 新版内容 | 与本分支的关系 |
|---|---|
| [第 6 节，半径](../paper/focs26_3d_balls_eps_nets.tex#L647) | [49](49_congruent_balls_tangent_to_a_line.md)在自由三维点上只用等半径球。[71](71_radius_counts_on_a_cylinder.md)同时保留柱面与共切横轴，设 $R=1/\varepsilon$，允许 $m$ 种不超过一的半径，最坏网大小是 $\Theta(\min\{N,R(1+\ln\min(R,m))\})$。固定一个半径时为线性阶。 |
| [同一样本的门槛](../paper/focs26_3d_balls_eps_nets.tex#L653) | 主线 [CommonScales](../lean/analysis/EpsNetsAnalysis/CommonScales.lean)、[MissingScale](../lean/analysis/EpsNetsAnalysis/MissingScale.lean)证明多个指定尺度及只用节点内部测试的限制。[75](75_strips_and_four_dimensional_scales.md) 把全部尺度推进到四维球和二维条带。[82](82_multitree_scale_obstruction.md) 排除任意固定的两族层状块乘积表及不等权的逐节点嵌套。[83](83_multitree_sharpness.md) 给出其中唯一路有向图积分上界的同阶实例。[98](98_rectangle_scale_integral.md) 将固定表的限制推广到任意轴平行矩形的对偶强网，允许不同区间自由交叠。[117](117_shared_polylog_thresholds.md) 在三维推进到任意固定的对数幂门槛。[119](119_sparse_digit_scale_obstruction.md) 排除任意长的稀疏数字表及带权嵌套单靠指定查询实现全尺度下界。[120](120_all_balls_on_digit_samples.md)、[121](121_unbounded_digit_geometry.md) 把限制推广到 108、117 数字样本上的所有球和轴平行椭圆。[122](122_two_prefix_information.md)、[123](123_colliding_digit_paths.md) 在地址数为多项式时又允许不同标号共用任意多个位置。[124](124_one_sided_information.md)、[125](125_missing_scale_anchored.md) 对主线受限椭圆、两类三角形允许任意多项式位数点集，证明仍缺尺度。[127](127_axis_ellipse_scales.md)、[128](128_separated_polynomial_scales.md) 在此位数范围内推广到全体轴平行椭圆、抛物柱面上的任意球。自由三维全区间仍开放。 |
| [坐标位数](../paper/focs26_3d_balls_eps_nets.tex#L660) | 主线二进表的有理参数预算为 $O_\delta(R^3)$ 位。[48](48_short_integer_ball_grid.md)、[49](49_congruent_balls_tangent_to_a_line.md)在三维自由数据上达到 $O(\log^2 R)$。[85](85_parallel_ball_grid_precision.md) 证明逐项实现二进表时，若各 $t$ 的球心沿平行直线排列、线内等半径，则数据点和球心各自都需要平方对数位。[90](90_parallel_centers_arbitrary_radii.md) 去掉线内等半径要求，数据端和查询端（球心加半径平方）仍各需平方对数位。第 70 篇的对数位结果专门处理三点门槛。[72](72_grid_precision_obstruction.md) 用新主线的分块和移位计数证明，柱面球或平面轴平行椭圆逐项实现完整表，数据、查询各自至少需要 $N^{\Omega(1)}$ 位，允许部分错项时也有界。[73](73_bit_bounds_for_cylinder_and_ellipses.md) 进一步对原柱面上的任意球及一般轴平行椭圆给出精度紧界。限制数据或查询任一端为 $B$ 位时，上界为 $O(R(1+\ln\min(R,B)))$。[102](102_projected_ball_order.md)、[103](103_sparse_ball_incidence.md) 对自由三维数据或球心与半径平方给出对数位下的稀疏关联计数，排除路线图 §1.2 的有界共度高平均度路线。[112](112_overlap_entropy.md) 允许任意大的球间交集，在每列有固定比例能分散投影的条件下排除对数位下的线性横截数。一般强网的对数位问题仍开放。 |
| [11、12 点](../lean/analysis/EpsNetsAnalysis/ThresholdExamples.lean#L97) | 主线 Lean 验证 81、97 个指定三点迹，给出下界 7、8。第 39 篇的普遍上界使两者成为等号，并确定至 15 点。 |
| [近圆与固定胖度](../lean/analysis/checks/TwoB.md) | 主线 [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)、[38jw](38jw_single_ratio_and_exact_finite_extrema.md) 给出完整 2b 的分界。令 $R=1/\varepsilon$。固定单一轴比时最坏强网大小为 $\Theta(R)$。固定 $0<l<h<\infty$，轴比在 $[l,h]$ 内时为 $\Theta_{l,h}(R\alpha(R))$，$\alpha$ 是逆 Ackermann 函数。具体见 [题面](../lean/analysis/EpsNetsAnalysis/TwoB/Question.lean) 与 [最坏值](../lean/analysis/EpsNetsAnalysis/TwoB/Maximum.lean)。[74](74_combining_aspect_buckets.md) 的多桶估计继续用于 $c$ 随门槛增长的情形。 |

[38jz](38jz_one_smooth_arc_for_all_thresholds.md) 先固定一条光滑弧，再按门槛选弧上的有限点集。[38ka](38ka_analytic_arcs_and_infinite_order_contact.md) 证明固定实解析紧弧上的全部轴平行椭圆有线性强网。这里固定的是弧，笔记 127 研究同一个有限点集在不同门槛下的表现。

以下为主线 52d1bf7 时的核验记录。新增 2b 的 Lean 证明另见[专用复核说明](../lean/analysis/checks/TwoB.md)。[独立投稿包](../paper/arxiv/README.md)只包含本篇依赖。按提交号导出通过文件与双 PDF 校验，分篇 37 项和总工程 233 项 Lean 审计均已通过，两份清单有重合。合并后另行编译本分支的四组证书，13 项公理检查通过。13 个新增或修改的椭圆核验程序均已运行成功，其中若干用到 NumPy、SciPy 或 SymPy。第 71 篇的上界使用几何分析和浅层计数，未纳入这些 Lean 清单。

### 路线图 5、预印本 v1 §7.3

$H_N$ 是 $N$ 点样本中，命中所有至少含三点的三维球所需最小样本点数的最大值。[77](77_grid_corner_triples.md) 用 Cooper–Mubayi 拐角确定 $N-H_N=\Theta(\sqrt N)$，得到 $H_{1000}\ge937$，对三维单位球和轴平行椭圆也成立。原稿的 $N-3$ 等号到十点为止。对 $N\ge11$ 有 $H_N\le N-4$，其中
$$
          (H_{11},H_{12},H_{13},H_{14},H_{15})=(7,8,9,10,11).
$$
[笔记 39](39_three_point_ball_extremals.md)给出两个独立的有限上界证明入口和十五点整数见证。七种情形分别保留、去掉多边形对称性约束，共十四份不可满足性证明均通过独立的 DRAT 检查。[笔记 57](57_nineteen_point_triples.md)得到 $16\le N\le19$ 时 $N-5\le H_N\le N-4$，Lean 同时验证这四组样本的整数值 $N-5$ 和分数值 $N/3$。[笔记 62](62_sixteen_sign_obstruction.md)给出十六点的一份符号解，用十条行列式不等式证明它没有实数实现。[笔记 45](45_joint_sample_threshold_bounds.md)还给出 $H_N/N\to1$。[笔记 60](60_tree_triple_traces.md)用五叉树改进上界系数，得到 $\Omega(\sqrt N)\le N-H_N\le (2\log_2 5/3+o(1))N/\log_2 N$，其中 $H_{1000}\ge835$。[笔记 70](70_interval_triple_traces.md)用连续空段和错开尺度进一步得到 $H_{1000}\ge860$ 和 $\limsup (N-H_N)\log_2(N)/N\le0.82901963$。对任意略大的系数，整点坐标只需 $O(\log N)$ 位。[76](76_empty_sphere_triangles.md) 对球内无点、面上恰有三点的更严要求也得到次线性独立数，适用于三维 Delaunay 三角面和内接四维多胞体的三角面。[86](86_regular_empty_triangles.md) 将坐标降到对数位，并从该独立数上界中省去一个三重对数因子。

**从三角面到四面体。** 建议优先看 [104](104_pair_branch_tetrahedra.md)。每次分叉只指定一对编号，重写了 [Dobbins–Lee 猜想 1.4](https://arxiv.org/pdf/2603.16298#page=3) 的证明，三维一般位置对数位整点上四面体独立数至多 $(1+o(1))n\sqrt{\ln\ln n/(2\ln n)}$，同样适用于内接四维多胞体的刻面。[105](105_formal_branch_tetrahedra.md) 的二叉版本已用 Lean 证明三维一般位置点集的严格空四面体独立数可至多 $n/d$，并证到四维单位球面点集的[刻面横截定理](../lean/analysis/EpsNetsAnalysis/BranchInscribed.lean)，适用于任意正整数 $d$。[87](87_two_sided_facet_table.md)、[88](88_empty_tetrahedra.md) 给出 [Dobbins–Lee 猜想 1.4](https://arxiv.org/pdf/2603.16298#page=3) 的内部证明。三维 Delaunay 四面体、内接单纯四维多胞体的刻面都可以要求命中集占比任意接近一。复核重点是 87 式 (2) 的平均估计、空字母的计数和 88 式 (2) 的两处严格支撑。[Lean](../lean/analysis/EpsNetsAnalysis/EmptyTetrahedra.lean) 已验证从有限的两端支撑条件到同一组三维点上严格空四面体的转换。[89](89_quantitative_empty_tetrahedra.md) 把规模定量化，$n$ 点、对数位的三维整点上可以做到四面体独立数 $O(n/\ln\ln\ln n)$。[95](95_independent_prefix_tetrahedra.md) 为不同字前缀分别取参数，把上界改进到 $n/(\ln\ln n)^c$，$c>0$ 为绝对常数。

**禁止单纯形刻面。** [106](106_no_simplex_facets.md) 给出 [Dobbins–Lee 问题 1.6](https://arxiv.org/pdf/2603.16298#page=3) 的肯定例子。在每个固定的 $d\ge6$，所有刻面至少有 $d+1$ 个顶点，横截比仍可任意接近一。用密度 Hales–Jewett 定理、五维块及一份共用的辅助多面体。

**五维以上的速度。** [107](107_polynomial_facet_decay.md) 对 [问题 1.9](https://arxiv.org/pdf/2603.16298#page=4) 给出多项式速度。令 $D=(d-1)^2+1$，在 $d\ge5$ 固定时，内接单纯 $d$ 维多胞体与 $d-1$ 维严格空单形的独立数可降到 $O_d(n^{1-1/D}(\ln n)^2)$。

### 路线图 6

[110](110_threshold_profile.md) 将联合阶数细化为渐近公式。$R=N/r\to\infty$ 时，三维球、单位球及轴平行椭圆有 $H(N,r)\sim N(1-\exp(-\ln R/r))$，$r\ge2$ 时还有 $\ln(N/(N-H(N,r)))\sim\ln R/(r-1)$。在 $d\ge4$ 维半空间、$d-1$ 维球及单位球中，第一式的指数乘 $\lfloor d/2\rfloor-1$，误差对维数一致。临界区间可以共用样本。

这里 $r$ 表示球内需要的最少点数，$k=N/r$。[78](78_mixed_radix_paths.md) 已确定每个固定 $r\ge2$ 的漏选数 $N-H(N,r)=\Theta_r(N^{1-1/(r-1)})$，同时适用于单位球与轴平行椭圆。[99](99_permuted_digit_paths.md) 进一步在全部 $2\le r=o(\ln N)$ 上证明 $\ln(N/(N-H(N,r)))\sim (\ln N)/(r-1)$，允许按门槛选样本。[80](80_two_arms.md) 和 [84](84_one_tangent_to_unit_balls.md) 把双切椭圆、共切轴窄窗球与单位球所需位数降至 $O_r(N^{\lceil k'/2\rceil/k'}\log N)$，这里 $k'=r-1$。[81](81_two_tangents_precision.md) 证明固定双切椭圆在奇数门槛至少需要平方根位数，并给出随轴比变化的紧阶。同一组三维整点有一段连续的整数门槛，最小网和最优分数权重都能精确计算。[笔记 54](54_moment_curve_clusters.md)中 $6\le k\le15$ 的结果为

| $r$ | $N$ | 最小网 | 最优分数权重 | 归一化值 |
|---:|---:|---:|---:|---:|
| 6 | 88 | 42 | $44/3$ | $63/22$ |
| 7 | 105 | 40 | $15$ | $8/3$ |
| 8 | 120 | 46 | $15$ | $46/15$ |
| 10 | 66 | 20 | $33/5$ | $100/33$ |
| 10 | 150 | 48 | $15$ | $16/5$ |
| 12 | 175 | 48 | $175/12$ | $576/175$ |

[笔记 43](43_finite_ball_scale_above_five_halves.md)保留了不同机制的 115 点证书。一般参数下，[笔记 45](45_joint_sample_threshold_bounds.md)证明最坏命中数是 $\Theta(\min\{N,k(1+\ln k)\})$。固定有理 $k$ 再让 $N,r$ 同比例取遍整数，归一化上确界为 $\Theta(1+\ln k)$。

### 路线图 4、手册第 4 和第 6 题

* **强网准确首项。** [108](108_interval_switches.md) 用一次收整段的开关匹配 [44](44_halfspace_leading_constants.md) 的上界。按自然对数，$R=1/\varepsilon\to\infty$，$d\ge4$ 维半空间和 $d-1$ 维单位球的最坏值为 $(1+o(1))(\lfloor d/2\rfloor-1)R\ln R$，误差对维数一致。三维单位球即系数一，双轴相切椭圆也成立。复核重点是 108 式 (6) 的概率放大、式 (7) 的平方均值下降，以及起点费用能在表固定后再取。[109](109_short_interval_tables.md) 在半空间中对每个固定精度只需对数位整数坐标。[101](101_binary_path_speed.md) 是二进版本。[96](96_compact_diagonal_switches.md) 用平方对数位保留二进系数 $1/4$，三维的 $R=4^m$ 子序列已用 [Lean](../lean/analysis/EpsNetsAnalysis/SwitchNet.lean) 验证到强网计数。
* **全尺度同一样本。** [笔记 41](41_simultaneous_strong_nets.md)在同一个五维 $n$ 点整数样本上对所有 $0<\varepsilon\le1$ 同时达到 $\Omega(\min\{n,(1+\log(1/\varepsilon))/\varepsilon\})$，每个点可被查询区分。[笔记 65](65_paired_ball_scales.md)把位数从 $O(\log^2 n)$ 降到最优阶 $O(\log n)$，下界因子为 $1/7680$。[笔记 66](66_universal_ball_sequence.md)进一步固定一条五维无限点列，任意连续 $n$ 项均满足同一下界。对一个固定的无原子分布，独立同分布样本几乎必然在所有充分大的前缀上同时达到正确阶。[75](75_strips_and_four_dimensional_scales.md) 用直线抽样和条带前缀把维数降到四维球，保留对数位与固定序列，基表依赖概率存在性。[91](91_quadratic_table_to_unit_balls.md)、[93](93_fixed_sequence_unit_balls.md) 将条带转为四维单位球，保留同一无限点列、奇数步长及无原子分布版本。三维已得到同一样本上全部 $r=o(\log n)$ 门槛的近全选下界。[79](79_shared_digit_paths.md) 在 $r\le K+1$、$K=o(\log n/\log\log n)$ 时给出同一样本的漏选数 $n^{1-(1+o(1))/(r-1)}$，任意固定有限组门槛可将损失限制到对数幂。[100](100_shared_permuted_paths.md) 在 $F\le(\ln n)/(r-1)\le G,\ F\to\infty,\ \ln G=o(F)$ 的任意窗口内用同一样本取得该对数渐近式，包含 $r\asymp\ln n/\ln\ln n$ 的区间。[117](117_shared_polylog_thresholds.md) 用三步交换在三维共含一点的单位球、双切椭圆和共切轴窄窗球上实现同一样本对所有 $1\le r\le(\ln n)^A$ 的正确阶，$A$ 可为任意固定常数。[118](118_interval_scale_budget.md) 给出区间开关表在多项式地址数时的紧积分阶 $\Theta(\ln n\ln\ln n)$，并给出更大门槛上的上下界。[119](119_sparse_digit_scale_obstruction.md) 取消字长和进制限制后，任一等权数字表在每个固定幂次区间 $[n^\alpha,n^\beta]$ 内仍有一个门槛只需 $O_{\alpha,\beta}((n/r)\ln\ln n)$ 点。[120](120_all_balls_on_digit_samples.md)、[121](121_unbounded_digit_geometry.md) 允许 108、117 数字样本上的所有球或轴平行椭圆，仍有相同的缺尺度结论。[125](125_missing_scale_anchored.md) 不限数字表，在主线的 $\mathcal E^*,\mathcal T,\mathcal T^*$ 上证明相关输入坐标只要用多项式位数，就有 $N^{-1}\sum_r\tau_r=O(\ln^2 N/(\ln\ln N)^{1/16})$，查询参数任意。[126](126_tree_exclusive_packing.md) 的树上计数和 [127](127_axis_ellipse_scales.md) 对**全体轴平行椭圆**给出 $O(\ln^2 N/(\ln\ln N)^{1/64})$ 的积分上界，两个坐标各自的最大差与最小正差之比取对数不超过 $N^{O(1)}$ 即可。[128](128_separated_polynomial_scales.md) 同样适用于两个一元多项式之和的负值区，包括多项式柱面上的任意三维球。自由三维球及不限制坐标跨度的情形仍开放。
* **分布和点间距。** [笔记 67](67_entropy_ball_nets.md)将支撑所在立方体等分成约 $1/\varepsilon$ 格，以 $D_\varepsilon$ 表示各格概率相对均匀分布的相对熵。在固定 $d\ge3$ 维，给定 $D_\varepsilon\le D$，最坏球强网是 $\Theta_d((1+D)/\varepsilon)$，其中 $D$ 不超过格数的自然对数。固定的有界支撑、有限熵密度有线性上界。[笔记 68](68_spread_ball_nets.md)还给出四维以上最坏网大小与点数、门槛、直径和最小间距的联合紧界。三维在间距比的对数和平方根对数之间仍有差距。

### 路线图 7

* **维数增长。** [111](111_navigation_leading_terms.md) 给出准确首项。用自然对数、同维吻数 $\kappa(d)$，单源、全图有向、全图无向在 $n$ 个点上的最坏间隙均为 $(1+o(1))\min\{(d/2)\ln\kappa(d),\ln n\}$。单源另限制分数费用 $W\le w$ 时，再与 $(d/2)\ln w$ 取最小值。误差在受限参数都趋于无穷时趋零。指定点数时每坐标只需 $O(\log n)$ 位。不指定点数时，[单源精度推论](../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Indexed.lean)在固定相对误差下给出每坐标 $O_\delta(d)$ 位。固定 $w\ge2$ 的数量级另见[预算界](../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Upper.lean)。无向上界从全图抽边，在各点分开补漏。下界用 [109](109_short_interval_tables.md) 的短表和 [64](64_kissing_navigation_blocks.md) 的分块。早期版本见 [40](40_quadratic_euclidean_self_cover.md)、[56](56_navigation_sector_bound.md)、[94](94_diagonal_navigation.md)、[97](97_compact_navigation.md)。
* **三维。** [初始凸包删点和后续抽样](114_navigation_records.md)和[全参数下界证书](47_egsw28_all_m_certificate.md)给出 $33/14\le g_1(\mathbb R^3)\le4.90$。这里用到最小网规模至多 12 时三维半空间分数间隙小于 4.90。[按距离贪心](42_euclidean_three_dimensional_gap.md)的最坏比值恰为 6。[笔记 58](58_egsw28_orientation_limit.md)排除了在指定 28 点构造内重新分配端点和权重来突破 $33/14$ 的可能。三维最优整数解相对分数解的上确界仍然开放。[113](113_disk_records.md) 的凸位置版本给平面圆盘强网至多 $5.952/\varepsilon$。[115](115_poisson_halfspace_nets.md) 对任意三维点集和任意半空间测试，给出 $5.99/\varepsilon$ 的统一上界。
* **点对深度。** [笔记 61](61_plane_depth_sweep.md)处理 [EGSW §6](https://arxiv.org/pdf/2611.19600#page=16) 的非凸位置问题，将双侧平面深度的线性下界系数提高到 $0.1089596426\ldots$。在有内点时，经过两点的平面与包含两点的半空间需要分别处理。
* **需与原稿作者优先核对。** [笔记 46](46_fixed_dimension_sos_rank.md)处理[导航图稿的平方和次数陈述](../paper/manuscript.tex#L588)。在该笔记列出的逐条覆盖、布尔条件及从句等式下，无额外预算的优化问题在任一固定 $d\ge2$ 维的最坏精确次数为 $\Theta_d(\sqrt n)$，这里 $n$ 是非源点数。加入显式预算的判定版有常数层数证明。平面例子可直接核对次数 6、12 的失败。原稿保留原文。作为一般覆盖结果，[笔记 59](59_symmetric_cover_exact_rank.md)给出 $k\ge2$ 时最坏精确次数 $\Theta(\min\{\sqrt{nk},n-k+1\})$，$k$ 是最少选择数。

### 已有结果的加强与来源

* [36x](36x_multiscale_triangle_packing.md)已解决一般轴平行椭圆和三维球的单对数阶。[48](48_short_integer_ball_grid.md)给出平方对数位的整点实现。[49](49_congruent_balls_tangent_to_a_line.md)进一步把见证限制到半径相同、球面与同一直线相切、全族有公共点的单位球，可用于强网和指定列表覆盖。[50](50_translates_and_lp_balls.md)给出光滑正曲率凸体平移和 $1<p<\infty$ 的 $\ell_p$ 单位球推广。固定胖度的精确阶见主线 [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)。
* [笔记 53](53_rectangle_piercing_and_weak_nets.md) 用同一个随机参数处理两个方向及全部尺度，得到 $\tau^*\le 8965\nu$。再用四点抽样及分数穿刺数递推得到 $\tau\le 74\tau^*$，从而给出手册第 3 题的加权弱网上界 $74/\varepsilon$。

## 3. 证据怎样复核

以下命令从仓库根目录运行。Python 校验用标准库，C++ 使用 C++20。Windows 的 MSVC 命令和可独立核验的布尔证明流程见[笔记 39 第 9–10 节](39_three_point_ball_extremals.md)和[笔记 42 第 4 节](42_euclidean_three_dimensional_gap.md)。

~~~sh
python -B experiments/three_point_balls/interval_switches.py
python -B experiments/three_point_balls/interval_blocks.py
python -B experiments/three_point_balls/audit_interval_laws.py
python -B experiments/verify_halfspace_records.py
python -B experiments/verify_poisson_records.py
g++ -std=c++20 -O3 experiments/three_point_balls/upper.cpp -o /tmp/ball_upper
/tmp/ball_upper
g++ -std=c++20 -O3 experiments/verify_three_dimensional_cover.cpp -o /tmp/cover
/tmp/cover
python -B experiments/three_point_balls/lower.py
python -B experiments/three_point_balls/nineteen.py
python -B experiments/three_point_balls/sign_obstruction.py
python -B experiments/three_point_balls/tree_triples.py
python -B experiments/three_point_balls/interval_triples.py
python -B experiments/three_point_balls/moment_clusters.py
python -B experiments/three_point_balls/finite_scales.py
python -B experiments/verify_short_ball_grid.py
python -B experiments/verify_congruent_balls.py
python -B experiments/verify_cylinder_radii.py
python -B experiments/verify_simultaneous_scales.py
python -B experiments/verify_paired_scales.py
python -B experiments/universal_ball_sequence.py
python -B experiments/verify_quadratic_self_cover.py
python -B experiments/verify_navigation_sectors.py
python -B experiments/verify_navigation_blocks.py
python -B experiments/verify_cover_sos_rank.py
python -B experiments/verify_symmetric_cover_rank.py
python -B experiments/verify_egsw28_all_m.py
python -B experiments/verify_egsw28_orientation_limit.py
python -B experiments/verify_plane_depth.py
python -B experiments/verify_halfspace_gap.py
python -B experiments/verify_anchor_moments.py
python -B experiments/verify_rectangle_piercing.py
~~~

[单位球形式化](51_lean_congruent_balls.md)、[十五点与 115 点形式化](52_lean_finite_ball_witnesses.md)、[十六至十九点形式化](57_nineteen_point_triples.md)、[66 点形式化](54_moment_curve_clusters.md)采用项目现有 Lean 4.36.0 环境。以下入口是独立新增模块。

~~~sh
cd lean/analysis
lake exe cache get
lake build EpsNetsAnalysis.CongruentBalls EpsNetsAnalysis.ThreePointWitness EpsNetsAnalysis.BridgeWitness EpsNetsAnalysis.MomentExact EpsNetsAnalysis.NineteenExact
lake env lean checks/Congruent.lean
lake env lean checks/FiniteBalls.lean
lake env lean checks/Nineteen.lean
lake env lean checks/MomentClusters.lean
~~~

审计输出应仅含 `propext`、`Classical.choice`、`Quot.sound` 中的公理。十一点普遍上界、一般矩曲线簇定理、导航覆盖和矩形穿刺的证明范围见对应笔记。

英文稿源文件见 [drafts](drafts)。在有 pdfLaTeX、ReportLab 和 pypdf 的环境中，用下列命令生成带目录和页码的四份阅读版。

~~~sh
python -B notes/drafts/build_reviews.py
~~~
