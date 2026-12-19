# 800　沿一条真折线找两面远墙，只付列数的对数

2026-12-19 · [English proof](#english) · [选线](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [嵌套](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#main) · [两端价格](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [保留](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#keep) · [两层余量](782_two_independent_reserves_and_direct_signals_at_corners.md#direct) · [单向重叠](799_bounded_overlap_of_the_refined_cells_under_deletion_of_pure_marks.md#walk)

<a id="main"></a>

## 1　一个见证同时服务所有宽度

使用 782 的空间格 $\mathcal Q_3$、实际选线和长列。$p=r/n$，$N=r^2+mp^3$。沿用 710 的四角上壳 $V_K$、上界 $U$ 和
$$
    Y_K=[V_K,U],\qquad
    x_K=p\#\{i:\partial T_i\cap Y_K\ne\varnothing\}.
$$
矩形 $K$ 是一串长列上共同的一段完整行，允许单行。计上端，下端翻转。给出一条选中端线在红侧上的记录 $q$，并允许下面的读法。

1. 在该排上从 $q$ 沿墙向任意一端走 $a\ge0$ 次普通换面，得到普通真折线上的位置 $z$。走法留在本排，给出从折线出发的支撑和局部方向。$a=0$ 时可直接用对岸单格端线作证。
2. 沿这条折线从 $z$ 到 $K$ 的一条蓝端及其两个端点。所走范围在同一无三面点的真实交段上，经长列逐列直通。记这一范围共经过 $k$ 条长列，按出现次数计，含 $K$ 本身。允许 $z$ 在 $K$ 内，或恰在任一岸。

**定理 1。** 有按记录计的非负量 $Z_q$ 和绝对常数 $c,C>0$，使
$$
  \boxed{ x_K\le Z_q+C\log(2+a+k),\qquad
             \mathbb E\sum_q e^{c Z_q}=O(N).}                     \tag{1}
$$
不需要报告另一条蓝端，也不要求先确定分组、树、截取的行数或 $k$。若只用 $a=0$ 的排内见证或紧邻见证，则 $k$ 可直接取 $K$ 的列数。

<a id="read"></a>

## 2　只读穿过的空间格

固定真面和两份余量，把纯标记 $G$ 独立减半。在小表列出全部端线记录及其实际格、排、侧和方向。由 781、782，期望共 $O(N)$ 项。对任一指定的实际使用，只须保住 $q$ 及其排、$K$ 两端所在的原长列。每列可由不超过九条相邻列表示。联合成功概率有统一正下界。以下枚举不看成功事件。

按 $2^j\le 1+a+k<2^{j+1}$ 分档。固定小表一项，试至多 $2^{j+1}$ 次换面以内各个位置及两个方向。在所取真交线上紧贴所用屋面的内侧，向两个方向各读前 $11\cdot2^{j+1}+2$ 个正长开格区间，遇到真实交段终点则停止。按 799 第 4 节，在成功时，两端所用的格都在这张表里。每格投影至多六边。在保住的两头，真实侧线在列的正厚直边上，即使微移时取的是紧邻开部，极限也读到它。故只要各试一条候选侧线。走在交段上的局部入射按两个真面、向上或向下的指定极限区分。遇到只在一点接触的格，无须进入该格另开分支。

两侧之间的蓝边已知，起步支撑由其真面定义对和行序指定。由 712 第 1 节，给定这些资料后另一端按包含排序。实际候选在内。用较长的真屋面时，较短的四角图拼上余下真屋面构成凹上界，故较短的闭层包含于较长者，原边名单也嵌套。于是每个阈值 $u$ 只检验首次有 $x\ge u$ 的候选。条件于小表，其名单中如已有标记则不可能成功，否则无一补回的概率至多 $e^{-u/4}$。这里用 629 的整个实际闭层不碰标记原边。

<a id="sum"></a>

## 3　先取最大值再做保持试验

固定大表的一个 $q$ 和一档。有 $x\ge u$ 的实际使用时，预先选其中一份。小表成功读回该份的条件概率仍有绝对正下界。给定小表，每项的该档读法至多 $C_1 2^{3j}$ 份，其中一个因子来自沿排的起步秩，两个来自沿折线的两面墙。小表的一项在大表中至多对应常数份所保记录，按同一格、同一排、同一位置和入射计。因此
$$
 \mathbb E\#\{q:\exists K\text{ 在第 }j\text{ 档且 }x_K\ge u\}
               \le C_2 N\,2^{3j}e^{-u/4}.
$$
取 $u=v+C_3(j+1)$，$C_3$ 充分大。按 $j$ 求和，再按 $v$ 积分，即得 (1)。$\square$

这个判据对任意连续长列使用，不要求所在的整个分支是路径。按每个矩形分别写下 (1) 后，仍要估计同一 $Z_q$ 的使用次数。它也没有给出夹在两张不相交的图之间的整张截面数。

<a id="english"></a>

## English proof

### 1. All widths at one record

Use the spatial output $\mathcal Q_3$ of 782 with its terminal choices and long columns. Set $p=r/n$, $N=r^2+mp^3$. For a rectangle $K$ consisting of a common interval of complete rows across consecutive long columns, write $V_K$ for the upper hull of the four true corners, $U$ for the true roof, $Y_K=[V_K,U]$ and $x_K=p\#\{i:\partial T_i\cap Y_K\ne\varnothing\}$. A single row is allowed. We give the upper version. Reverse heights at the bottom.

Start at a selected terminal record $q$ on a red side. Move $a\ge0$ ordinary switches along that wall in either direction within the recorded run, obtaining a point $z$ on an ordinary true fold with the incident supports and orientation. For $a=0$ an opposite singleton terminal suffices as well. Follow this fold from $z$ to one blue end of $K$ and both its endpoints. Require a single ordinary true intersection segment without triple points, passing straight through long columns. Let $k$ count the column occurrences in the span of this walk including $K$. The point $z$ can be inside or on the rim of $K$.

**Theorem 1.** There are nonnegative record prices $Z_q$ and absolute $c,C>0$ such that simultaneously
$$
 x_K\le Z_q+C\log(2+a+k),\qquad
 \mathbb E\sum_q e^{cZ_q}=O(N).
$$
This allows the opposite end, grouping, tree, row count and $k$ to be chosen after sampling. For an internal or immediately adjacent witness with $a=0$, take $k$ equal to the width in columns.

### 2. Enumerating spatial sides only

Fix the true sample and both reserves. Thin $G$ independently by half. The smaller table of terminals, cells, runs, sides and incidences has expected length $O(N)$ by 781 and 782. For one prescribed use, retain $q$ and its run and the extreme long columns of $K$, each recognizable as a union of at most nine consecutive columns. Joint success has probability bounded below by an absolute constant. The following enumeration is independent of the success test.

In bin $2^j\le1+a+k<2^{j+1}$, try all starting ranks up to $2^{j+1}$ in both directions for each small record. Just inside the indicated roof along the resulting true intersection line, read the first $11\cdot2^{j+1}+2$ positive open cell intervals each way or stop at the end of the ordinary segment. By Section 4 of 799 both required cells occur on success. Each projected cell has at most six sides. The actual sides occur on straight positive-thickness edges of the retained cells, also recovered in the inward limit. Try one supporting line at each end. The defining true pair and the upward or downward limit specify the local incidence. Isolated point contacts do not require branching.

This specifies the blue segment between the sides and its inward support up to a constant number of orientations. Use the nested continuations of Section 1 of 712 for the opposite end. They include the actual one. The earlier graph followed by the remaining true roof gives a concave majorant for the longer graph. The closed layers and their edge lists are therefore nested. For threshold $u$ test only the first list reaching $x\ge u$. An existing mark rules out success. Otherwise the conditional probability that no label of this fixed list returns is at most $e^{-u/4}$. Here the entire actual closed layer avoids marked edges by 629.

### 3. Take the maximum before thinning

For each large record and bin having any use with $x_K\ge u$, select one such use before thinning. Its retention still has probability bounded below. Each small item has at most $C_1 2^{3j}$ readings in this bin, one factor for the starting rank and two for the walls. A retained item specifies the cell, run, position and incidence, with bounded multiplicity in the large table. Thus
$$
 \mathbb E\#\{q:\exists K\text{ in bin }j,\ x_K\ge u\}
       \le C_2 N\,2^{3j}e^{-u/4}.
$$
Put $u=v+C_3(j+1)$ with $C_3$ sufficiently large. Sum in $j$ and integrate in $v$ to obtain the theorem. $\square$

This applies within arbitrary components. Multiplicity of the prices still matters when summing over rectangles. The estimate does not count complete sections suspended between disjoint graphs.
