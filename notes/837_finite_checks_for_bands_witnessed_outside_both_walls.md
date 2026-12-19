# 837　同步开缝的延长、外部见证与环数复算

2026-12-19 · [English proof](#english) · [延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#main) · [行图](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#graph) · [孔排](836_long_blue_and_red_contacts_can_both_be_essential.md#main) · [程序](../experiments/verify_symmetric_openings_and_extended_bands.py)

<a id="check"></a>

## 1　复算范围

在仓库根目录运行

```text
python -B -X utf8 experiments/verify_symmetric_openings_and_extended_bands.py
```

枚举宽一至五的阵列。每个横坐标处可为空、单列 $[0,4)$、上下两列 $[0,2),[2,4)$，或单列 $[0,3),[1,4)$ 中的一种。相邻而分属两列的格子之间没有蓝配对。分别取 $s=0,1,2$，共 $11\,715$ 次。另用种子 837 生成 500 例，高度上限 5 至 18，宽 5 至 28，$s=0,\ldots,4$。

程序从原列直接构造所有蓝接触，按单位截短，再按剩余配对恢复子列。对 $46\,474$ 条长子列，逐个检查共同延长、原列同一性和两端所有可能的来源。另查 $190\,891$ 次外侧见证，其中 $93\,106$ 次见证在单格上，$104\,706$ 次来源仍落在延长部分之外紧邻处。两类可重叠。独立构造截短的行图及中间列图，比对分支和独立环数，再检验删余下单格后各分支的秩不增。

<a id="scale"></a>

## 2　两条路径和放大孔排

对 836 的错位孔排列，$4\le q\le29$，验证 $s=1,k=0$ 得森林。对其中 $0\le k\le2$ 且 $q\ge 2k+2$ 的 76 例，核对两条行路径不共边，合起来恰好覆盖全部非叶边，列图最大分支秩为 $q$。另取 $2\le k\le9$ 与 $q=2k+1$，核对最大分支秩降为 $q-1$。最后取 $4\le q\le9$、$k,s=0,1,2$、$d=2k+2s+3$，54 例均在行图和末态列图中保留秩 $q$。

这些检查只涉及有限方格阵列的配对、来源与路径。一般曲面的证明见 830、835 和 836。程序未检验三维实现、抽样或冲突费用。

<a id="english"></a>

## English proof

The command above checks finite flat arrays. Each horizontal position is empty, one interval $[0,4)$, two separate intervals $[0,2),[2,4)$, or one interval $[0,3)$ or $[1,4)$. Adjacency alone does not pair two cells across an old column end. Widths one through five and trims $s=0,1,2$ give $11\,715$ cases. Another 500 use seed 837, widths 5 through 28, height limits 5 through 18 and trims from zero through four.

The checker rebuilds the columns from surviving blue units. It tests the common extension and all possible sources at both ends of $46\,474$ long subcolumns. Of $190\,891$ exterior witness tests, $93\,106$ use a singleton and $104\,706$ still need the immediate neighbor after extension. The two sets can overlap. It builds the shortened row graph and the intermediate column graph separately, compares components and ranks, then checks rank monotonicity on removing the other singletons.

For the array in 836 with $4\le q\le29$, the program checks the forest for $s=1,k=0$. In the 76 cases with $0\le k\le2$ and $q\ge2k+2$ it also verifies that the two edge-disjoint row paths together exhaust the nonleaf edges and that the largest component rank is $q$. For $q=2k+1$, $2\le k\le9$, this rank falls to $q-1$. For $4\le q\le9$, $0\le k,s\le2$ and scale $d=2k+2s+3$, all 54 cases retain rank $q$ in both the row graph and the final column graph.

These are finite incidence checks. The general arguments are in 830, 835 and 836. No geometric realization, sampling estimate or conflict bound is inferred from the tests.
