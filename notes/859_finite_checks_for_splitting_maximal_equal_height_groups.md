# 859　列组的原停止、切开后的独立环数和最优选择复算

2026-12-19 · [English proof](#english) · [条件](851_opening_a_blue_contact_between_two_original_stops.md#wall) · [消环](857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#rank) · [孔排](858_a_uniform_bound_on_dilated_staggered_holes.md#main) · [程序](../experiments/verify_full_column_groups_and_cycle_openings.py)

<a id="check"></a>

## 1　计算

在仓库根目录运行

```text
python -B -X utf8 experiments/verify_full_column_groups_and_cycle_openings.py
```

用 837 的五种原列模式，宽一至四，共 780 只阵列。由原列的上下界分组，取所有恰跨一组的原蓝接触。对每个子集，分别从原行和切后段建立两张图，核对连通分支一一对应、对应分支独立环数相同、去单行段后秩不增。每个新角向外核对原列是否停止，逐红单位比较组间接触的完整行区间。

若存在使原行图变成森林的开缝集，则把 857 的贪心集与所有可行集逐阈值比较。对每个可能影响比较的宽度，贪心集中达到该宽度的开缝数不得更多。这个检验用整数，同时覆盖任意随宽度非降的非负单价。不可行时核对贪心算法也报告不可行。

另取种子 859，生成 160 只不等宽阵列，各随机取部分合格接触。对 $2\le q\le18$、$1\le d\le4$ 检查 858 的顺序孔排、显式选择及最小费用选择。对其中 $q\ge6$ 的偶数检查交替孔排。

| 对象 | 数量 |
|---|---:|
| 检查的开缝集，含空集 | 6,500 |
| 新端角的原见证 | 51,068 |
| 组间红接触逐单位比较 | 335,442 |
| 被删单行段 | 14,471 |
| 小阵列可行集与贪心集的比较 | 5,996 |
| 顺序孔排，显式和贪心均开 $q$ 道 | 68 |
| 交替孔排，开完后仍有秩至少 $q-2$ 的分支 | 28 |

这是有限阵列上的组合检查。程序没有验证一般曲面的空间实现、抽样保持或实际接触概率。

<a id="english"></a>

## English proof

The command above runs all 780 arrays of widths one through four with the five patterns in 837. Form groups by original column ends. For every subset of the contacts spanning exactly one group, build the original row graph and the opened piece graph independently. Compare components, ranks and monotonicity under deletion of height-one pieces. Check the original stops facing each new corner and compare whole intergroup contact intervals at each red unit.

Compare the greedy choice of 857 with every feasible forest deletion set at each relevant width threshold. Counting deletions of at least that width tests all nonnegative nondecreasing width charges with integer arithmetic. The program also checks infeasibility in both directions.

There are 160 additional unequal-width arrays with seed 859. The 6,500 choices checked include 51,068 original witnesses at new corners, 335,442 intergroup unit comparisons and 14,471 deleted height-one pieces. The exhaustive part compares 5,996 feasible choices with greedy. In the 68 increasing arrays of 858 with $2\le q\le18$ and $1\le d\le4$, both the explicit and greedy choices delete $q$ contacts. The 28 alternating arrays for even $q\ge6$ retain rank at least $q-2$ in some component after every eligible deletion.

These finite combinatorial checks do not test spatial realizability, retention or actual contact probabilities.
