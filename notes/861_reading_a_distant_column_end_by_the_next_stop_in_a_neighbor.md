# 861　从一条已知折线找远端，先在邻列读取一次原停止

2026-12-19 · [English proof](#english) · [小表](782_two_independent_reserves_and_direct_signals_at_corners.md#prices) · [直走](799_bounded_overlap_of_the_refined_cells_under_deletion_of_pure_marks.md#walk) · [按第一行](802_pricing_a_rectangle_from_both_extremes_near_one_end.md#main) · [固定范围](831_reading_both_ends_of_a_long_trimmed_column_without_a_vertical_search.md#main) · [单侧](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#radius)

<a id="main"></a>

## 1　候选数按搜索范围的多项式增长

取 860 的 $G,D,t,r_t,a_D$。下文固定真面及两份余量，只将纯标记独立减半。候选从小表列出。要求若干指定记录成功时，每次只要求常数份实际格、原列和原记录联合保留。成功概率有统一正下界。令 $L_0$ 为小表中格、排和原记录的总长，$\mathbb E L_0=O(N)$。

**引理 1。** 对任意整数 $s\ge1$，有以下两种读法，常数 $C$ 与 $s$ 无关。

1. 从一份原记录取来源，沿同一条普通真折线至多过 $s$ 条原列，可列出相应的端角、所在原格的侧、折线支撑与局部方向。这样可给每个 $a_D\le s$ 的段在任一外侧同时列出它的两端。总候选数至多 $C L_0(2+s)^C$。
2. 给定一道已知折线 $v$ 和起点，沿折线到一只目标段，设到该段一侧经过的原列数为 $a$。折线在这只段的区间内，允许在端点，并指定朝所求端 $t$ 的第一行。若 $a+a_D\le s$，每起点可用 $C(2+s)^C$ 份候选找到该端及本段所需的一面外墙。在只需考察一个方向时也允许沿 $v$ 向两边列举。

第二项所走通道和 806 的宽度读法一样，在同一普通真交段上，途经的完整折线有同一侧的相邻行可走。若在目标处要改用另一岸的第一行，只在目标处另试局部方向。第一项供成对记录时只需第二项从一端读另一端。

<a id="proof"></a>

## 2　跨越很多格也只保住常数份

**证明。** 先从来源到单个端角。保住原记录、该角所在的最边原列及相应入射。按 799 第 4 节，在真交线的屋面紧内侧列前 $11(s+2)+2$ 只正长小表空间格。每格至多六侧。试原墙位置和扇区得到所需端角。原端直接有记录。这里可输出端角所在的本岸轴，也可在有邻接时另输出紧邻格的轴。后者保住沿第一行的对岸格，在这一侧唯一。

现在从 $v$ 求 $t$。在目标组内，$v$ 横过全部 $d_G$ 列。沿 $v$ 读到目标两墙及可能用到的一条邻列，所需原列数在原来 $a$ 之外至多增加 $d_G+1$。按上段试这些位置。要读一只原列时，保住所需原格和列，用第一行的单位定位。按 782，在该格的相应排中只试包含这一单位的至多九只小表相邻列之并，选择数有界。

* 若 $t$ 是组的原端，在组内最边原列直接读它。
* 若 $|t-v|\le r_t$，在所保住的组内最边原列上沿墙列出 $s$ 步以内的所有真横线。
* 其余情形用 860 的邻列。在给出 $v$ 的那个位置紧靠第一行的对岸，以上述读法取得原列在前进方向的原端 $u$。它位于 $v,t$ 之间，因而在本组同一原列的侧上。转回本岸，从 $u$ 起沿该侧最多再列 $s$ 次换面，必包含 $t$。

从所读真折线支撑与所求组墙直线的交点可得角的位置，试常数种方向。组的实际宽度和所用半径均不必在小表恢复。具体使用只指定来源、读取所需的最边列、可能的一条对岸列及有关入射，不保住沿路的全部中间格。次数有常数界，每次候选至多为 $2+s$ 的固定次幂。这样得到第二项。在第一项已读的一端把 $v$ 取成该端，向内走，便得同墙双端记录。$\square$

在固定大表上，位置及入射确定后同一端角的重数有界。对于成对记录，实际墙侧和两角确定段在该墙上的整个区间。以上没有要求小表能重新选出同一组或同一批开缝。

<a id="english"></a>

## English proof

Keep true faces and both reserves fixed and independently halve pure marks. Write $L_0$ for the number of smaller-table cells, runs and original records, with $\mathbb E L_0=O(N)$. Use $a_D$ of 860.

**Lemma.** For $s\ge1$, at most $CL_0(2+s)^C$ candidates suffice for the two ends on either wall of each piece with $a_D\le s$, including the incident original side, supports and directions. From a specified position on a fold $v$ reaching a target piece in $a$ original columns, one can list the desired end $t$ and the required outer wall in $C(2+s)^C$ trials per start if $a+a_D\le s$. The fold is within the piece interval, possibly at an end, with a first row specified toward $t$. Travel on one regular true fold as in 806, using a common incident row along the route and trying the other local incidence at the target when needed. Any fixed bounded number of desired reads can succeed together with probability bounded below.

**Proof.** Preserve the source record, the outermost original column at the desired corner and the relevant incidences. From the source along the fold read the first $11(s+2)+2$ positive-length smaller spatial cells just inside the roof, by Section 4 of 799. Try at most six sides per cell and the incident sectors. An original end uses its own record. At a shared wall the axis on the immediate opposite side is also available by retaining that neighbor on the first row.

To read $t$ from $v$, continue across the whole target group and, if needed, one neighboring column. This adds at most $d_G+1$ original columns. The first row locates a unit in each desired retained run. By 782 try the bounded number of unions of at most nine adjacent smaller columns containing that unit.

For an original end read the outermost original column in the group. If $|t-v|\le r_t$ enumerate up to $s$ true changes on its retained wall. Otherwise use the neighbor in 860. Across the relevant wall at the first row read the original end $u$ of this neighbor in the indicated direction. It is between $v$ and $t$ on the incident original side of the group. Return to that side and list at most $s$ changes from $u$ to include $t$. Intersect the resulting fold support with the desired group wall and try the bounded orientations.

A constant number of choices of polynomial size suffices. Retain only the source and specified extreme columns, the possible neighbor and relevant incidences, independently of the number traversed. Apply the second read from the corner in the first read to get both ends. In the large table a corner and incidence have bounded multiplicity. The wall and two corners specify the entire side interval for a paired record. No recovery of the actual grouping or selection rule from the smaller sample is required. $\square$
