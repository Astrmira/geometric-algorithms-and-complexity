# 829　含孔列阵、整段终止和加权切口的有限核验

2026-12-19 · [English proof](#english) · [终止带](822_stopping_a_row_sweep_on_an_entire_removed_contact.md#main) · [非单行首项](823_transfers_when_the_first_terminal_strip_has_arbitrary_height.md#main) · [出口](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#exit) · [有序对](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#main) · [路径](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#path) · [阈值与方孔](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#main)

<a id="check"></a>

## 1　复算

从仓库根目录执行

```text
python -B -X utf8 experiments/verify_extremal_splits_and_branching_row_sweeps.py
python -B -X utf8 experiments/verify_feedback_cuts_and_terminal_bands.py
```

[树遍历](../experiments/verify_extremal_splits_and_branching_row_sweeps.py)接受可选的切口单位表。无切口的原测试仍核对 1,000 棵树、7,329 只行片和 75,043 条极大行。[新程序](../experiments/verify_feedback_cuts_and_terminal_bands.py)用固定种子 829。所有几何不等式以整数或有理数计算。

| 核对内容 | 数量 |
|---|---:|
| 至多六个单位上的全部切法、闭半整数区间有序对及 825 恒等式 | 354,510 |
| 828 的错位方孔，$2\le k\le30$ | 29 |
| 生成森林和各阈值连通计数的独立对照 | 589 |
| 其中另枚举全部最小基数切口集的图 | 277 |
| 森林行 | 38,450 |
| 终止带，其中多行 | 2,992 / 2,262 |
| 多行首项占满最外区间、只占部分 | 287 / 41 |
| 有理直线、严格过墙次数 | 1,480 / 5,165 |
| 到访终止带、非基边端在开切口、在图或真面 | 471 / 403 / 144 |

<a id="setup"></a>

## 2　核验范围

行权恒等式把端点落在切缝上的标签同时计入两片。分片测试用完整对岸表挑出每条带，检查两个端点记录、每岸唯一性、首项拆并和每条森林行的三段限制。除最优切口外，部分测试再打开额外边。阈值的连通数另以逐点遍历计算。

直线测试在单位方列上取 $U(y)$ 为整数点上 $-y^2$ 的分段线性插值。每条原列和每条终止带均用各自两端的弦作为下图。对任意测试直线，以横坐标为参数解每列的全部严格线性不等式，独立在整数墙处判断 $\Sigma_c$。核对严格过墙恰接起相邻开区间，沿途不重复列。每次非空终止带到访至少有一个端点不在基边，这些端点分别计数，一次可以贡献两端。对岸整列覆盖区间，故严格过外侧端必落在开切口。

这里的直线使用整条支撑线。有限三角形交段还可以止于自己的端点，见 824。测试没有模拟原始抽样、一般曲面上所有形状或指数尾证明。

<a id="english"></a>

## English proof and verification scope

Run the two Python commands above from the repository root. The original sweep verifier takes an optional map of opened units. Its original run still covers 1,000 trees, 7,329 row pieces and 75,043 maximal rows. The new verifier uses seed 829 and exact integers or rational numbers.

The first test enumerates 354,510 ordered interval pairs with all cuts on up to six units and endpoints at half-unit positions. It includes contacts exactly on a cut. The 589 graphs include the 29 staggered-hole arrays for $2\le k\le30$. A separate traversal computes the component counts for the threshold identity. On 277 graphs the verifier also enumerates all minimum-cardinality deletion sets leaving a forest.

Some runs open additional edges. The checks cover 38,450 forest rows and 2,992 terminal bands, including 2,262 of height greater than one. There are 287 tall initial items filling the outer interval and 41 filling only part. The program verifies the endpoint witnesses, uniqueness per bank, transfers and the three-piece limit.

On unit columns take the linear interpolation of $-y^2$ at integer ordinates. Use the respective endpoint chords for columns and bands. For each of 1,480 rational lines solve all strict linear inequalities on each column, with horizontal coordinate as parameter, and separately evaluate $\Sigma_c$ at integer walls. Exactly 5,165 strict crossings join the adjacent intervals, with no column repeated on a path. Among 471 visits to terminal bands, 403 nonbase endpoints are strict exits at opened contacts and 144 meet a graph or the roof. One visit can contribute two endpoints. The opposite column covers the terminal interval, so every strict outer exit belongs to the open contact.

These are supporting lines. Finite pair segments can also end at their own endpoints as treated in Note 824. The tests cover the specified discrete transfers and a special roof model. The general sampling and tail bounds require the proofs.
