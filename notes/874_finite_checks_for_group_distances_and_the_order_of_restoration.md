# 874　整组行走、归并距离和不等宽高孔排的复算

2026-12-19 · [English proof](#english) · [开缝](869_walking_whole_groups_from_unaligned_ends_of_original_blue_contacts.md#main) · [读回](870_reading_a_group_cut_from_the_first_row_or_an_exposed_side.md#main) · [次序](871_restoring_columns_in_order_of_the_nearest_unaligned_end.md#main) · [行图](872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#rank) · [跳距](873_long_jumps_in_permutations_with_independent_strip_widths_and_heights.md#holes) · [程序](../experiments/verify_group_trimming_and_distance_order.py)

<a id="check"></a>

## 1　逐项核对

在仓库根目录运行

```text
python -B -X utf8 experiments/verify_group_trimming_and_distance_order.py
```

宽为四时，每条原位取空、贯通、两列贴合但中间不配对、两列间有一行空隙、上缩下缩、只缩下方这六种模式。枚举所有 $6^4$ 份资料，每份取 $S=1,2,3$。另以种子 874 生成 240 份随机阵列，原组可能不等宽，允许相邻两段在端点相接。再取 $2\le q\le21$，各选五个随机排列及先偶后奇的排列，条宽与孔层高度各自取一至五，每份取 $S=1,2,4$。

从原蓝接触两头检查红配对，有至少一行继续时按组移动。实际未开部分是否为空与 872 的阈值比较。只在原表中核实以下事件。

* 从段的另一端向每一选线走，来源墙对岸全为空缺或含所需整段且恰在选线停止。前者检查外露长度。另从紧邻外侧借一只新角，检查整个接收段能否延长。
* 按内部最小距离的中位递归。每个节点的两端分别核对原列有无阻挡，检查同距离同档的开区间互不相交。
* 由原行和未删接触重建行图，由逐格邻接重建段图。按每格核对分支对应与秩，再查删单行段后各分支的秩。对孔排另查超出阈值的跳数给出的界。还核对宽度和不超过 $8S^2\sum_G d_G$，在这些孔排中一步沿线恰过一个条位，每一条位在两面墙上合计至多四个未对齐端。

| 对象 | 数量 |
|---|---:|
| 分支与秩的对照 | 4,488 |
| 其中宽高独立的孔排 | 360 |
| 归并树节点 | 159,563 |
| 用对岸原端读回 | 67,714 |
| 靠外露长度读回 | 58,146 |
| 两类读回中来源距离大于一者 | 49,728 |
| 外借角的整段延长 | 108,984 |

这里只检查有限阵列中的组合断言。三维抽样、冲突费用和一般情形的数学论证不由这些数值推出。

<a id="english"></a>

## English proof and checks

Run the command above. The program tests all $6^4$ choices of four slots at three thresholds. The six options include touching vertical pieces with an omitted blue pairing and pieces separated by a missing row. It also tests 240 random arrays and 120 arrays of holes with independent strip widths and level heights at three thresholds each, with seed 874.

Starting at each unaligned end it follows whole groups and compares actual deletion with the threshold of 872. For each new end it tests the entire neighboring column or the length of the exposed run, then checks extension from adjacent corners. At every recursive node it verifies distances, real availability of both extension bands and disjointness in the distance and count class. It constructs the row and piece graphs separately, checks the component bijection and cycle ranks and removes singleton vertices. For the permutation arrays it checks the jump bound and the estimate $8S^2\sum_G d_G$ for total horizontal width, using at most four unaligned ends per strip and one strip per step.

The 4,488 cases include 360 hole tests. There are 159,563 merge nodes, 67,714 opposing-column reads, 58,146 exposed-run reads and 108,984 adjacent extensions. Of the reads, 49,728 cover more than one group. These checks concern finite incidence data only.
