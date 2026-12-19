# 899　从两岸格表重建列的定向和旋转次序

2026-12-19 · [English checks](#english) · [平面化](894_an_ordered_forest_of_strips_gives_a_planar_acyclic_column_graph.md#plane) · [最大森林](895_true_strip_adjacencies_after_opening_blue_contacts.md#cost) · [另一组图检验](898_checking_the_layer_cuts_and_integer_path_costs.md#check) · [程序](../experiments/verify_ordered_strip_forests.py)

<a id="check"></a>

## 1　组合核验

```text
python -B -X utf8 experiments/verify_ordered_strip_forests.py
```

取 $3,6,12,20$ 个交段间隔，各生成 240 份表。每带给两处不同间隔，独立给所在岸、表的方向和同岸次序。在每表内设行间断口及可计权的红分隔。将一处间隔两岸的格表各自串接，对应秩对齐后随机删去部分配对。连续两份配对的两个中间分隔都可计权时才给带边加一。先用并查集检查每处间隔的带边无圈。

按 887 取比较森林，按 895 取贪心森林。在各正整数门槛直到最大带权为止，直接验贪心遗漏的截断权不超过比较森林所丢的截断权，后者不超过删带截断权的四倍。

沿所留森林独立传递两个方向。横向使配对保序，纵向使配对在相对的岸上。由实际蓝配对收缩成列。把每张表中所有相邻位置的先后关系都加入，包括不供红边的断口，用拓扑排序给每列一个不同的整数。逐边查红侧的方向和同列的坐标。

另在收缩前每格沿四个方向给出半边的循环次序。沿反向半边的前一个位置走面界，逐条半边只用一次，孤点单独计一面。验 $V-E+F=2c$，其中 $c$ 为连通分支数，每只分支的面界分别计。这一步从半边表检查所得定向曲面各分支均为球面。

| 核对项 | 数量 |
|---|---:|
| 所得列图 | 960 |
| 各表列数之和 | 111,162 |
| 原带图有圈 | 715 |
| 保留森林有三度或更高的点 | 735 |
| 同一带边的配对有空档 | 8,188 |
| 舍去的正权带边 | 780 |
| 截断权比较 | 11,496 |
| 收缩前格图独立环数之和 | 60,494 |

这些是有序表，未要求所有数据由同一组三角形实现。概率分布、原边可达性与实际开缝的定价不在程序证明范围内。

<a id="english"></a>

## English checks

For 3, 6, 12 and 20 intervals the program generates 240 ordered tables each. Each strip receives two distinct intervals, sides and orders. Concatenate the cell lists at each bank, pair equal ranks and omit a random subset of pairs. Count a crossing only between consecutive matches with marked separators on both sides. Check the forest at each interval and compare the greedy and reference losses at every positive integer threshold up to the maximum strip weight.

Independently propagate the two directions on each kept tree so matches respect the horizontal order and occur on opposite banks. Contract the actual matches to columns and topologically sort all ordering constraints including positions across row breaks. Before contraction, compute the facial permutation from the rotation of the four possible incidences at each cell. Count a face for each isolated vertex. Counting faces per component verifies $V-E+F=2c$ for $c$ components.

The 960 graphs have 111,162 columns in total. There are 715 cyclic strip graphs before selection and 735 retained forests with branching. A total of 8,188 strip edges have gaps in their matching. Greedy omits 780 positive edges. There are 11,496 threshold comparisons and the sum of uncontracted cycle ranks is 60,494. The tests concern ordered tables without assuming realizability by triangles. They do not verify the sampling and geometric estimates.
