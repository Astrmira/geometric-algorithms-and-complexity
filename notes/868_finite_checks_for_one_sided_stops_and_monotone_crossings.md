# 868　单侧开口、相邻停止和换路上下界的整数核验

2026-12-19 · [English proof](#english) · [选线](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main) · [两条路径](866_switches_between_lower_and_upper_paths_in_permuted_hole_arrays.md#main) · [两个排列](867_an_output_bound_for_holes_with_few_changes_of_vertical_order.md#inverse) · [程序](../experiments/verify_one_sided_cuts_and_path_counts.py)

<a id="check"></a>

## 1　逐单位核验

在仓库根目录运行

```text
python -B -X utf8 experiments/verify_one_sided_cuts_and_path_counts.py
```

对 $2\le q\le6$ 取全部排列与 $d=1,2$。再对 $8\le q\le24$ 的偶数、$1\le d\le4$ 取 867 的两个互逆排列。调用 859 的原孔排建表。从原行格和极大蓝接触重建各选线的实际停止位置，核对外侧包含。逐段、逐端、逐行界检查向该端行走能否直接读到，或能否由起步行的真实邻列先到达距离不超过 $d$ 的停止。

删去单行段，从相邻的原单位恢复全部长段子接触及长度。核对中段存留、原图的连通性和环数、确定开口后的树。取第一轮换路所需的一侧作为左外条开口，空序列取上侧。以任意段为起点做向右最长路递推，核对最大支付恰为 $s+1$。另取每一同号段的第一只中段，构造三条实际图路径，逐边检查并集与指定子图相等，并检查子图的环数。对于两种互逆排列再按原行图重算 851 的剩余秩、检查 $s$，反向例另核对最短子接触长度。

| 对象 | 数量 |
|---|---:|
| 全排列与宽度的组合 | 1,744 |
| 较大阵列的互逆排列对 | 36 |
| 组内选线 | 15,948 |
| 其中仅一头停止 | 13,072 |
| 逐端逐行界起步 | 391,308 |
| 其中借助相邻原列 | 339,144 |
| 删去的单行中段 | 1,258 |
| 最长路与三路径覆盖 | 1,816 |

程序只验证有限阵列上的开缝、读回和图论计数。几何保持、抽样期望和一般证明分别见 861–865、866–867。

<a id="english"></a>

## English proof and checks

Run the command above from the repository root. The script enumerates all permutations for $2\le q\le6$ at widths one and two, and the two inverse orders of 867 at even $8\le q\le24$ and widths one through four. It rebuilds original blue contacts, checks the stopping side and exterior containment, and tests the two ways of reading each selected level from every allowed row boundary. There are 15,948 group cuts, of which 13,072 stop on just one side. Of 391,308 starts, 339,144 use a neighboring column.

After omitting 1,258 singleton pieces, the script builds all red contacts from adjacent units. It checks connectivity, cycle rank and the specified spanning tree, computes the maximum payment over rightward paths with arbitrary endpoints and verifies the three-path cover and cycle rank for the lower bound. The outer cut is chosen on the starting side needed for the first switch, or above if there are no switches. The maximum then equals $s+1$ in all 1,816 cases. The 36 larger pairs also check the retained rank under 851, the run count and the length obstruction in the reverse case. This checks finite incidence data only. The spatial and sampling arguments are separate.
