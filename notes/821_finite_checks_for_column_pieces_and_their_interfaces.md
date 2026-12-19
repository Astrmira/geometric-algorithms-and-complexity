# 821　列片的交接、截深符号及补线的有限核验

2026-12-19 · [English version](#english) · [符号传递](813_depth_of_every_subchord_in_the_new_rows_of_a_column_piece.md#pass) · [分组](816_merging_consecutive_new_rows_on_the_two_sides_of_a_pivot.md#main) · [交接](818_lowering_the_arms_through_the_original_column_ends.md#tree) · [分支定理](819_the_three_dimensional_cutting_for_all_column_trees.md#main) · [补线](820_extending_the_column_tree_bound_to_broken_cycles.md#main) · [程序](../experiments/verify_column_piece_transfers_and_opposite_scans.py)

<a id="check"></a>

## 1　核验的对象

在仓库根目录运行下列命令，使用 Python 标准库，保留断言。

```text
python -B -X utf8 experiments/verify_column_piece_transfers_and_opposite_scans.py
```

程序在五种上下端组合中枚举长度一至五的全部非空列串，另用固定种子 821 生成 600 组长度至多五十的列串及 49 组有理高度实例。逐行直接找出最长连续串，核对 811 的新行。每次操作取走旧图，加入新图，逐个核对所用的列、行对恰覆盖一次，最后只许剩各自整列的图。

| 交接和估计中的分支 | 本次实际次数 |
|---|---:|
| 列片 | 4,554 |
| 图替换 | 237,056 |
| 停止高度不变 | 9,211 |
| 借整宽图时停止列不在本臂 | 21,575 |
| 两侧交替的链 | 1,664 |
| 按子树第一条链读回接入图 | 4,597 |
| 最后停止时两边各有一个孩子 | 2,005 |
| 臂内二叉树的非叶递归 | 1,789 |

同时核验加权中位二分的同档深度、两种读取所需的秩和所用子树权的总和。对全部长度至多三的枚举串及上述 49 组有理实例，以不同斜率的蓝线界定各行，真实上沿由相邻仿射片逐行向下折成。用过三角点的平面直接算出上壳，按交集的列宽、行区间裁剪每一张新仿射片。在全部所得顶点逐一比较新片与旧上壳，完成 **46,765** 次有理数比较。由凹性，这一项检查覆盖所测替换的整片。

<a id="sign"></a>

## 2　两种失败及边界

在高度 $2,4,6,8$ 的实例上枚举整系数斜率及半整数截距，沿不同横坐标作正反向扫描。按实际符号检查 813 式 (2) 使用的逐标签包含关系。遇到正扫独有失败 121,461 次，整宽同号穿出 94,332 次，其中 13 次还在正扫的新失败中，必须使用借用邻排上的蓝段例外。测试中用完整平面，未查名单取包含所用截线的两外侧之间的蓝段。有限三角形的延续及自适应取表的概率界由 812、813 证明。

另核对 15,726 份有公共红单位的两列在同时截短后的接触长度和保留条件，以及 8,190 份任意补线对距最近旧端半径的计数。有限复算不证明 820 的指数矩条件对所有含环分支成立。

<a id="english"></a>

## English version

Run the command above from the repository root with Python assertions enabled. The standard-library checker enumerates all strings of one through five columns from five endpoint types. Seed 821 supplies 600 additional strings of length at most fifty and 49 rational-height instances. It checks the maximal runs of each row directly. Each operation consumes old graphs, produces new ones and checks exact coverage by column and row. Only the full individual graphs may remain at the end.

There were 4,554 column pieces, 237,056 graph replacements, 9,211 zero increments, 21,575 full-width comparisons with the stop outside the arm, 1,664 switching chains, 4,597 readings via the first child chain, 2,005 final stops with both children, and 1,789 internal arm recursions. The checks include per-bin depth, reading ranks and total assigned subtree weights.

For every enumerated string of length at most three and the 49 additional rational cases, folds have varying slopes. The roof is built by bending successive affine panels downward. Supporting planes through corner triples determine the upper hull. Clip each new affine piece to the common columns and rows, then compare at all resulting vertices against the old concave hull. This gave 46,765 exact rational vertex comparisons covering the tested pieces by concavity.

At heights $2,4,6,8$ the sign checks on complete planes use integral slopes and half-integral intercepts. They include 121,461 forward-only failures and 94,332 whole-width exits, including 13 requiring the borrowed-run exception. The test checks the sign alternatives with blue segments between outer transversals containing the scans. The arguments for finite triangles and the stochastic bounds are in 812 and 813. There were also 15,726 common-contact trimming cases and 8,190 arbitrary additional terminal sets. These finite checks do not establish the exponential-moment hypothesis of 820 on arbitrary cyclic components.
