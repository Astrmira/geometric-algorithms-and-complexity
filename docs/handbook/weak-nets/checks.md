# 第二问材料与复核记录

[接手页](README.md) · [全部材料](materials.tsv) · [笔记与程序分组](../../../experiments/guides/weak-nets.tsv) · [查询工具](../../q2.py)

首轮整理基于 2026 年 12 月 27 日 UTC 的 [`8e4420b1`](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/8e4420b1f868b21bf684ed1816050ed3d4e0382eae293ab530cafb2bc88b258e)。数学内容沿用 v5 及同一仓库中的原笔记。下表与本页各项数字记录首轮核对时的范围。后续新增材料及复算按[当前材料表](materials.tsv)查阅。

| 材料 | 本次核对了什么 | 何时回查 |
|---|---|---|
| 852 篇笔记 | [弱网与高维](../../../notes/index/weak-nets.md) 696 篇，[深度及近期进展](../../../notes/index/depth.md) 156 篇。两表无重复。表内 3,045 对有向链接的文件和显式锚点可解析。 | 改假设、引用时需要更强形式、发现疑点时查原证明。链接含延伸阅读。 |
| 26 项相关断言 | [证据表](../../evidence.tsv)与[页表](../../pages.tsv)的第 6 章条目，剔除单独回答第 3 问的 R06。包括条件、工具和特殊模型。 | 引用时保留适用范围。三项主要结论见[接手页](README.md)。 |
| 86 份 `06-*.tex` | 83 份正文与推导、[共用入口](../../../paper/geometric-transversals/chapters/06-rectangles.tex)、[附录证书](../../../paper/geometric-transversals/chapters/06-entropy-certificate.tex)、未由当前正文引入的[旧推导](../../../paper/geometric-transversals/chapters/06-pair-alternative.tex)。 | 顺 `refs` 看正文引入关系，旧推导单列。 |
| 8 份原件 | [原件清单](../../../experiments/handbook_20261223/manifest.tsv)中 `original` 以 `q2-` 开头的文件，逐份按原始字节核对 SHA-256。 | [当时审查](../../../experiments/handbook_20261223/audit.md)写的是 v4 后的阶段状态。归档包本身和未收录的资料页不在本次核对范围内。 |
| 210 组复算 | 采用 CPython 3.14.3、SymPy 1.14.0，保留断言，逐个独立进程运行。[早期 39 组](../../../experiments/guides/weak-nets.md)首次在此集中保留[输出](../../../experiments/guides/weak-nets-early.txt)。另 171 组与[手册记录](../../../experiments/handbook_20261223/全量复算.txt)逐组一致。 | 只重放输入改变的程序。另有一个导入的[公共检查函数](../../../experiments/verify_local_cuttings.py)，没有计作第二问的独立复算。 |

手册的 206 组中，第二问使用原编号 **1–4、13–14、17–20、26、31、36–39、51–52、54–206**。第 1 组与第 7 问共用，计一次。单个复算覆盖的恒等式、参数或样例见[逐项说明](../../../experiments/handbook_20261223/checks.md)。局部清理工作稿的七个核验函数均已收入第 136 组（H2LC），该组另含重组行和指数核算。大规模存在性和渐近证明另读原文。这里没有对 852 篇笔记逐篇重证。

## 从论证找到复算

| 要核对的步骤 | 笔记 | 程序与原输出 |
|---|---|---|
| 局部三角形、最近支配对、重格 | [1675](../../../notes/1675_local_triangle_nets_and_nearest_dominated_sites.md#main)–[1678](../../../notes/1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) | [H2LC](../../../experiments/handbook_20261223/local_triangle_and_cluster_counts.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L870-L877) |
| 代表点与压缩后的关联重数 | [1692](../../../notes/1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md#main)–[1694](../../../notes/1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) | [H2CB](../../../experiments/handbook_20261223/compressed_witnesses_and_rank_blocks.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L919-L923) |
| 稠密子图、剩余方向与种子费用 | [1706](../../../notes/1706_a_cubic_seed_bound_with_an_early_block_of_low_numerical_nullity.md#main)、[1707](../../../notes/1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) | [H2LK](../../../experiments/handbook_20261223/small_dense_sets_and_local_rank.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L973-L976) |
| 局部矩阵权及精度 | [1760](../../../notes/1760_a_floor_in_the_local_matrix_weights_and_a_short_precision_bound.md#main) | [H2MW](../../../experiments/handbook_20261223/floored_edge_weights.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1130-L1133) |
| 固定首层与斜率编码 | [1791](../../../notes/1791_five_monomials_from_a_private_interval_for_the_slope_tag.md#main)–[1794](../../../notes/1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) | [H2SG](../../../experiments/handbook_20261223/private_slope_digits_and_fixed_gaussian_prefixes.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1183-L1187) |
| 三种增长因子及分母指数 | [1811](../../../notes/1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) | [H2PF](../../../experiments/handbook_20261223/three_growth_factors_for_the_prefix_table.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1233-L1238) |
| 全平面深度、点对交点和抽样截断 | [1816](../../../notes/1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main)–[1818](../../../notes/1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) | [H2DP](../../../experiments/handbook_20261223/depth_packing_and_ordered_sampling.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1253-L1256) |
| 逐点求值秩和斜率 | [1819](../../../notes/1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main)、[1820](../../../notes/1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) | [201](../../../experiments/handbook_20261223/vertical_ranks_and_paired_motions.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1258-L1261) |
| 共点行、严格内部和分块指派 | [1821](../../../notes/1821_the_total_depth_of_rows_through_a_prescribed_site.md#main)、[1822](../../../notes/1822_an_endpoint_test_by_disjoint_triangles_and_the_cost_of_an_upper_power_saving.md#main) | [202](../../../experiments/handbook_20261223/pencil_depth_and_disjoint_rows.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1263-L1266) |
| 导数与射影换参 | [1823](../../../notes/1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main)、[1824](../../../notes/1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) | [203](../../../experiments/handbook_20261223/projective_tangents_and_curvature_lists.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1268-L1272) |
| 多项式跨度与带缺项的时刻 | [1825](../../../notes/1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main)、[1826](../../../notes/1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main) | [H2IC](../../../experiments/handbook_20261223/direction_entropy_and_depth_limit.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1274-L1277) |
| 变中心、近似割线和曲率条件 | [1827](../../../notes/1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md#main)、[1828](../../../notes/1828_piercing_with_local_algebraic_curvature_rules_and_no_common_curve_family.md#main) | [205](../../../experiments/handbook_20261223/slope_scales_and_local_curvature.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1279-L1282) |
| 局部弧和横向求值秩 | [1829](../../../notes/1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md#main)、[1830](../../../notes/1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md#main) | [H2FH](../../../experiments/handbook_20261223/local_arcs_and_moving_horizontal_coordinates.py) · [输出](../../../experiments/handbook_20261223/全量复算.txt#L1284-L1287) |

## 原件和后续使用

- [Q4477](../../../experiments/handbook_20261223/sources/Q4477.md)、[Q4478](../../../experiments/handbook_20261223/sources/Q4478.md)、[Q4479](../../../experiments/handbook_20261223/sources/Q4479.md)、[Q4480](../../../experiments/handbook_20261223/sources/Q4480.md)从整数块、几何实现推进到非均匀型类与统一参数。[混合进制审查](../../../experiments/handbook_20261223/sources/transfer-review.md)另存。[原始复算](../../../experiments/handbook_20261223/复算记录.txt)覆盖有限读数和取整。后续改进见[下界沿革](lower.md#part-1)。
- [Q4541](../../../experiments/handbook_20261223/sources/Q4541.md)、[Q4542](../../../experiments/handbook_20261223/sources/Q4542.md)、[Q4544](../../../experiments/handbook_20261223/sources/Q4544.md)涉及早期恢复、有理面积模板与射影标尺。使用前核对横坐标、关联关系、算术逼近和精度假设。[临界表专题](incidences.md)保留后续进展。旧审查中只见摘要的结论不作一般前提。

<a id="maintain"></a>

## 怎样更新

`materials.tsv` 由 `docs/q2.py` 生成，按 `id` 查找。`path` 相对仓库根目录。`refs` 对笔记表示显式链接，对断言表示来源，对章节表示引入文件，对程序表示相关材料。程序的分组兼顾原文、说明和研究批次，供找路用。本次有 836 篇笔记能定位到相关复算组。302、363、455、458、460、1006、1008、1010、1102、1256–1258、1265、1396–1397 和 1407 共 16 篇未直接登记相关程序，按正文与引文核实。

`inputs` 只跟踪本地 Python 导入和明确登记的读取。比如 1516、1752 各有程序直接读证书，H2DP 同时供端点三角形与 H2IC 导入。程序运行时用到的标准库、外部包版本及动态导入不能靠这张表推断。`log` 定位原记录，`stdout_sha256` 取标准输出规范换行并去掉首尾空白后的 SHA-256。其他文本用 UTF-8 去字节序标记并统一换行，断言按证据表和页表对应行合算，原件另核对原始字节。

1. 在完整仓库中新增笔记，照常登记到[两份专题表之一](../../../notes/research_sources.md)，再用 `python -B -X utf8 docs/catalog.py --write` 同步全仓目录。新程序在[分组表](../../../experiments/guides/weak-nets.tsv)登记脚本名、相关编号和读取的笔记号。手册脚本仍按[原流程](../../../experiments/handbook_20261223/README.md)保存说明和输出。
2. 用 `python -B -X utf8 docs/q2.py` 查看差异。核对受影响的证明和引用。用 `--find` 从上次登记的表中查编号或关键词，`--replay` 后跟笔记号、断言号或程序名可单独复算。
3. 确认改动后运行 `python -B -X utf8 docs/q2.py --record`。它会重放程序、输入或预期输出改变的组，输出不符则保留原表。检查 `git diff` 后将材料表与原改动一同提交。无变化时不运行实验。

更新材料表只记录内容与复算状态。发现数学疑点时，即使文件没有变化，也应把疑点写在对应结论旁并回查原证明。
