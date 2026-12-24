# 1149　两份外框、强制入样、断树和叶表平分的精确复算

2026-12-24 UTC · [公共面](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#equal) · [区域](1143_a_zone_estimate_for_actual_pairs_across_the_unmerged_part_of_a_facet.md#line) · [断树](1144_pruning_the_merger_forest_by_rim_mass_and_counting_line_visits_to_all_components.md#prune) · [平分](1147_all_fixed_moments_of_small_balanced_sweep_cells_and_their_early_rim_mass.md#depth) · [核验程序](../experiments/handbook_20261223/resampled_facets.py) · [English checks](#english)

<a id="main"></a>

## 1　让两岸使用不同的外框

取两个平面矩形 $[-19,13]\times[-15,21]$ 和 $[-12,18]\times[-20,14]$。每次放九条整数系数直线，排除并行、三线共点、过框角和交点落框边。选四份直线表。对全部共同内部交点，枚举除两条定义线以外其余七条线的所有补抽状态。两边各自按半平面裁剪含该点的小面片，所有计算均为整数及有理数。

| 记录 | 次数 |
| --- | ---: |
| 两外框内部共有的直线交点 | 123 |
| 两边均不触框且完整顶点集相同 | 1781 |
| 恰一边触框 | 449 |
| 两边都触框 | 13514 |
| 触框后把定义对补入，在相应区域中找回该顶点 | 27477 |

三种互斥情形合计 $123\cdot 2^7=15744$。每个触框事件都检查补入后四个入射面片至少一片仍触框，也检查反向。分别在两岸按补入后的整张线表和顶点核对不能重复收费，得到 $449+2\cdot13514=27477$。恰一边触框的记录说明 1142 的删除判据必须在两岸分别检验。

<a id="tree"></a>

## 2　度数与所走路径的次数不同

用星、链、二叉树及随机树检验 1144 的断树规则。1040 份带整数权的树总计断开 40800 条边，最大孩子数为 255。逐一检查选点数乘门槛不超过总权，剩余每只分支总权不超过门槛。另走 9360 条树中简单路，核对被断开的次数不超过路径中被选点数的二倍，且每份保留分支在一条路上只占一段。

对 518 种叶数检验 1147 的平分。逐层补齐较早停止的单叶，核对深度 $\lceil\log_2 h\rceil$，不同分界数 $h-1$ 及 $\sum_\lambda m_\lambda^2\le 12h$。此处最后一个常数来自
$\sum_{d<D}2^d(D-d)^2\le 6\cdot2^D\le12h$。

有限核验不证明三维凸合并、抽样矩、区域定理或切割上界。这些步骤分别见 1142–1148 的证明。

<a id="english"></a>

## English checks

Enumerate all subsamples away from a designated crossing in two different rectangular frames. Exact clipping verifies equality of the two polygons whenever both avoid the frame boundaries. Inserting the defining lines produces a charged zone vertex exactly when at least one incident subpolygon still touches the frame. Tree tests check the selected mass, the weight of the remaining components and the separate two-crossing bound along one path. Balanced splits are tested with stopped leaves padded to the current depth. These tests concern finite identities only.
