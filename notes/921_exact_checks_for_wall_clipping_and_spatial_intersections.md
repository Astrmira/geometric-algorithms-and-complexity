# 921　两底裁剪、横截端点与空间交线的有理核验

2026-12-19 · [English checks](#english) · [墙](913_two_end_columns_and_one_fixed_table_for_each_wall_overlap.md#main) · [邻居权](915_square_root_depth_for_wall_chords_and_the_degree_of_any_transversal.md#actual) · [交线](916_linear_excess_for_the_actual_intersection_price_of_every_red_contact.md#pair) · [程序](../experiments/verify_wall_chord_depth_and_opposite_scans.py)

<a id="check"></a>

## 1　端点弦之下的部分也计入

运行 `python -B -X utf8 experiments/verify_wall_chord_depth_and_opposite_scans.py`。程序固定种子 916，所有坐标、符号和交点均用有理数。

取 $h=1,\ldots,8$，真高度为 $-y^2$ 在整数上的分片线性插值。两根长列的共同行为 $[0,h]$，分别取两头错开、短列被包含和两头相等的情形。程序用真高度各支撑的半平面及两条底弦的半平面直接裁剪直线、有限截段，再与逐点相交判定核对。完整弦端点另从三等分点取，跳过仿射重合。

| 项目 | 次数 |
|---|---:|
| 共墙 | 30 |
| 两底最大值在中点严格低于公共端点弦 | 16 |
| 完整弦 | 2,380 |
| 折线名单与闭行名单的并覆盖 | 748 |
| 例外迹分类 | 2,344 |
| 相交弦的投影覆盖延长线的端点 | 77,389 |
| 实际穿越权不超过最大截深两倍 | 3,030 |

即使输入只有有限的短截段，最后两项也对**延长到凸墙边界**的两个端点检查。

## 2　空间横穿

在墙 $x=0$ 两边取仿射片
$$
         U_j(x,y)=j(j+1)-(2j+1)y+s_jx,\qquad |s_j|\le2.
$$
真屋面取相应片的下包络。在 $|x|\le1/16$ 内，各折线 $y=j+(s_j-s_{j-1})x/2$ 次序严格。给两根墙弦的支撑平面独立增加横向斜率。在两端都严格为正的测试中，直接沿两面空间交线求与全部真片第一次相交的参数。若先遇真高度，检查该点在相应片上且在公共前缀内。否则在每条扫描线核对交点仍在两端之间、负号行界组成区间、两次起步次序相反。

共计 321 次先遇真实三重交。两条截线分处异岸时有 587 次成功的相反次序，同岸时有 674 次。此处给三角形取足以覆盖测试区域的平面片。没有模拟完整的随机格生成，也不以这些次数估计指数尾。

<a id="english"></a>

## English checks

Run `python -B -X utf8 experiments/verify_wall_chord_depth_and_opposite_scans.py`. All comparisons are rational, with seed 916. The roof at the wall interpolates $-y^2$ at integers. The code clips lines and segments by every roof half-plane and both bottom half-planes. It separately checks incidences of chords with endpoints on the grid of thirds, including the extension to the two endpoints of the line in the convex wall. Of 30 overlaps, 16 lie strictly below the shared endpoint chord at the midpoint on the lower boundary. There were 2,380 full chords, 748 depth coverage tests, 2,344 exceptional trace classifications, 77,389 endpoint charges and 3,030 neighbor-weight comparisons.

With the spatial supports in §2, the folds stay strictly ordered for $|x|\le1/16$. For pairs with positive end signs, the program computes the first contact along the actual intersection line with all roof planes. It found 321 earlier roof hits. There were 587 opposite-bank and 674 same-bank tests of reversed start order with both scans reached. Plane patches cover the test region. These finite checks do not simulate the sampling law or establish any tail bound.
