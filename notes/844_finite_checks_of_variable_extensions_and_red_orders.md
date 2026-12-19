# 844　逐保留集核对红接触插入、可变延长和终态复原

2026-12-19 · [English proof](#english) · [插入](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main) · [延长](839_extending_merge_intervals_by_a_variable_distance.md#main) · [宽孔](843_sparse_long_contacts_and_compatible_red_orders.md#main) · [程序](../experiments/verify_red_insertions_and_variable_extensions.py)

<a id="check"></a>

## 1　复算

在仓库根目录运行

```text
python -B -X utf8 experiments/verify_red_insertions_and_variable_extensions.py
```

横坐标处的五种选择同 837，宽一至五，共 3,905 只阵列。枚举每个红接触子集及从它插入一条新接触的所有转移。一个状态只由已插入集决定，因此这覆盖了每种排列的每个相邻状态。另取种子 844 的 120 只随机阵列及 836 中 $4\le q\le8$ 的五只阵列，后者分别按正序、逆序和打乱后的次序插入。

| 检查对象 | 次数 |
|---|---:|
| 状态 | 116,476 |
| 插入 | 343,806 |
| 被拆旧块 | 648,165 |
| 去掉双向重复后的开部纪录 | 304,359 |
| 成批归并 | 156,280 |
| 唯一最小距离及多项同距的选择 | 161,887 和 10,383 |
| 其中同一节点有不同距离 | 3,619 |
| 延长区间，含孩子 | 516,810 |
| 135 个完整次序的末态补回单位 | 7,575 |
| 宽孔参数和截短 | 29 |

<a id="scope"></a>

## 2　检查了哪些断言

每次按当前横穿集合重建矩形，直接核对全部行列配对和见证位置，再与前一步比较。旧块数等于插入次数加内部纪录次数。每个新增配对段都抵达新红缝，同段两行在红拆前均已覆盖 838 式 (1) 所用宽度。递归逐次延长母区间及两个子区间，检查整高同列、两头见证和同一距离及重数档的开区间互斥。

对额外的 135 个完整次序，终态剩下的断开处必须恰为原蓝接触的首尾单位，补回后按竖向配对重建全部原列。对 843 的 $t=2,\ldots,6$ 和两种高度，另查列图秩、截短行图秩、未截短时的宽度分布、两条行路径及第一次插入横穿的完整行数。

这是有限整数方格上的组合核验。实际接触、随机优先数积分、曲面在三维空间的实现及任意输入的目标阶均不由这些计数推出。

<a id="english"></a>

## English proof

The command above enumerates all red subsets and one-contact transitions for all 3,905 arrays of widths one to five with the five choices in 837. Since the current partition depends only on the inserted set, this covers consecutive states in all orders on each such array. There are 120 additional random arrays with seed 844 and three orders on each of five arrays from 836, $4\le q\le8$.

Across 116,476 states and 343,806 insertions, the 648,165 split blocks equal the insertion count plus 304,359 internal records after deduplication. The program reconstructs every partition directly, testing all pairings and witness positions. Each new pairing segment abuts the inserted contact, and both old incident blocks have the width required by (1) in 838. In 156,280 merge batches there are 161,887 unique minimum choices and 10,383 median choices among ties. In 3,619 nodes several different distances occur. The 516,810 checks of parent and child extensions test common columns over the whole interval, witnesses at both ends and disjoint node interiors at fixed distance and multiplicity scale.

In the extra 135 complete orders, 7,575 units still need restoration. The program identifies these with exactly the first and last units of the original blue contacts and recovers the old columns after restoring them. A separate 29 cases for 843 check both ranks, widths, two traversals and first insertion lengths for $2\le t\le6$ with both choices of height and several trims.

These finite array checks do not establish the spatial contact bounds, the integral over priorities, geometric realizability, or the target bound on arbitrary input.
