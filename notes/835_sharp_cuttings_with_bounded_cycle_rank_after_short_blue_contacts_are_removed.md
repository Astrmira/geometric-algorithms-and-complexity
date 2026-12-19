# 835　蓝接触的长边子图逐分支环数有界就足够，不再限制路径的交错

2026-12-19 · [English proof](#english) · [行图](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#paths) · [纵向](820_extending_the_column_tree_bound_to_broken_cycles.md#weak) · [反馈集](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main) · [环数](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#rank) · [延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#main) · [读法](831_reading_both_ends_of_a_long_trimmed_column_without_a_vertical_search.md#main) · [端价](832_the_pure_mark_charge_from_an_enlarged_rectangle.md#main) · [中间体](833_restoring_trimmed_singletons_and_the_middle_cutting.md#main) · [整宽子图](834_opposite_scans_on_padded_bands_before_restriction.md#main)

<a id="main"></a>

## 1　从原行图直接检验

在三维用 819 的抽样，$p=r/n$，$N=r^2+mp^3$。先从每条原列的上下端各截去 $k$ 行，不足两行的剩余略去，$k$ 可为零。在此后的曲面上以极大行为点，以蓝接触为边，按扇区记平行边。只保留长度至少 $2s+1$ 的蓝接触和它们的端点，记所得多重图为 $\mathcal A_{k,s}$。孤点可保留。长度以蓝单位数计。$k,s$ 均为固定非负整数。

**定理 1。** 对固定 $b\ge0$，从 $\mathcal A_{k,s}$ 中取独立环数至多 $b$ 的全部连通分支。在相应区域上，连同中间部分及截短所加的各层，有开内部两两不交的四面体分割，开部避开 $L$、各至多遇 $n/r$ 张实际输入，合计期望大小
$$
                         \boxed{O_{s,k}((1+b)N).}                \tag{1}
$$
若几乎必然每个分支都满足条件，就得到全空间目标阶切割。特别地，$k=0$ 时只要行图中每个圈至少有一条长度至多 $2s$ 的蓝接触，就可取 $b=0$。行区间的交错宽度和交错次数均无限制。

<a id="proof"></a>

## 2　将切割的各项移到长子列

**证明。** 做 830 的一轮同步开缝，去掉所有单格，所得曲面为 $S_s$。先对它的任意一些整分支取任意红反馈集 $F$。本文所需的 826 加性界为
$$
             O_{s,k}\left(N+\mathbb E\sum_{c\in F}
                                         (A_s(c)+Q_s(c))\right), \tag{2}
$$
下标费用用 834 的定义。说明前文各处条件。

1. 子列仍是同一旧排中的完整区间。两岸都继续时红配对继续，各外露红单位仍面对被删单格。对岸排覆盖整段。822 的分片及见证重数只用这些性质和删边后的树。每只长子列只有两个端点，每个子列端点的来源按 830 有界重。833 支付周长、中间部分和真实行权。
2. 802、806、815 的起步读法由 831 给出，710 的图权和 805 的同墙分摊用 832。因而 803、804 的完整列归还、808、809、823 的行片交接，以及 815–818 的双臂归并都适用。具体地，按档求和仍按**子列数、列表项数和新行高度**；每一档的记录使用次数按子列端计。每个来源的使用次数只增加常数倍。对一个旧列上出现许多分界的情况，使用 831 同墙有界重区间估计。815 的式 (2) 用 831 的整条长子列读法。没有把某条旧列的整体费用逐子列复制。
3. 833 给出余域交段估计，故 824 仍以实际切口 $Q_s$ 给交对定价。825 仍以 $A_s$ 给缩短的行计费。834 用旧见证上的两次扫描，给每一批的整宽子图提供 826 第 3 节所需的 $3/2$ 次矩。只在原宽度上用 814 插值。以上正好给出 (2)。

对 $S_s$ 的列图中每个独立环数至多 $b$ 的分支，打开任一生成树以外的边。按 833 的新余域用 827，每条行或相交段的路径只经历同一分支中的相反侧，故至多遇 $b$ 次切口。代入 (2) 得 (1) 的费用。

<a id="graph"></a>

## 3　为什么可以在行图上检验

开缝后先按 656 的规则只去掉每条行首尾各 $s$ 个单位。被去掉的都是单格列，所有未断开的蓝接触都在保留区域。长度为 $d$ 的蓝接触恰剩 $(d-2s)_+$ 个单位，余下行仍连通。于是行图正是 $\mathcal A_{k,s}$ 加若干孤点。

在这一中间状态的任一分支上，记格数为 $f$、配对的蓝红单位数为 $B,R'$、有四个相配的内接头数为 $j$。按 656，行图与列图的点数减边数分别为
$$
               (f-R')-(B-j)=(f-B)-(R'-j).
$$
两图都连通，独立环数相等。再删其余单格时，在列图中只是删点及其入射边，不会打断两条仍在的列间的一段接触。每个剩余分支独立环数不增。故第 2 节适用于所选行分支的全部剩余体积。这也包括孤立的长子列。$\square$

取 $b=0$ 时，这里删去了 656 式 (1) 的附加假设。整个证明只按一次固定尺度开缝计费，未将 $s$ 或 $k$ 趋于无穷。对所有固定尺度都留下环数无界分支的输入，需要别的估计。

<a id="english"></a>

## English proof

### 1. Test on the original rows

Use the three-dimensional sample of 819 with $p=r/n$ and $N=r^2+mp^3$. First trim $k$ rows from either end of each original column, omitting remainders shorter than two. On the resulting surface form the multigraph of maximal rows and blue contacts. Keep contacts of at least $2s+1$ units with their endpoints, calling the graph $\mathcal A_{k,s}$. Isolated vertices may be retained. Both $k,s$ are fixed nonnegative integers.

**Theorem 1.** For fixed $b\ge0$ take all connected components of $\mathcal A_{k,s}$ of cycle rank at most $b$. Their regions together with the middle part and all added trim layers admit a subdivision with disjoint tetrahedral interiors, avoiding $L$ and meeting at most $n/r$ actual inputs per open tetrahedron, of expected size
$$
                         O_{s,k}((1+b)N).                         \tag{1}
$$
If all components satisfy the condition almost surely, this gives a cutting of space of the target order. In particular, for $k=0$ take $b=0$ whenever each cycle of the row graph has a blue contact of at most $2s$ units. There is no restriction on interleaving of path intervals.

### 2. Transferring the estimates

Apply the one simultaneous opening of 830, removing all singletons to get $S_s$. For a red feedback set $F$ on any whole components there, the analogue of 826 is
$$
             O_{s,k}\left(N+\mathbb E\sum_{c\in F}
                                         (A_s(c)+Q_s(c))\right), \tag{2}
$$
with costs defined as in 834. We check the hypotheses.

1. Subcolumns are complete intervals of the same old runs. Matching continues wherever both banks continue, each exposed red unit faces a removed singleton, and the opposite run covers the whole side. These facts and the forest suffice for the decomposition and witness multiplicities in 822. Each long subcolumn has two ends and the old sources have bounded multiplicity by 830. Note 833 handles perimeter, the middle and row weights.
2. The readings of 802, 806 and 815 follow from 831. Use 832 for the estimates of 710 and 805. Thus the full-column transfers of 803 and 804, the row-piece transfers of 808, 809 and 823 and the two-arm merges of 815–818 apply. The scales count subcolumns, list items and new row heights. Within each scale charge records by subcolumn ends. Each source has only a constant increase in multiplicity. When one old column contains many boundaries, use the same-wall bounded-overlap reading of 831. For (2) of 815 use the full long subcolumn reading of 831. These arguments never copy the whole price of an old column to all its subcolumns.
3. The residual segment estimate of 833 gives the pair charge of 824 using $Q_s$. Use $A_s$ in 825 for the shortened rows. The two original starts in 834 give the $3/2$ moment required in Section 3 of 826. Interpolate by 814 only on the actual width. This proves (2).

In each column component of $S_s$ of cycle rank at most $b$ open the complement of a spanning tree. Use 827 on the new residual domain of 833. Each row or pair path stays in one component, crossing opposite sides and using at most $b$ opened contacts. Substitution in (2) gives the cost in (1).

### 3. Passing to the row graph

After opening, first remove just the $s$ units at either end of each row as in 656. These units are singleton columns, and all surviving blue matches remain. Each contact of length $d$ retains exactly $(d-2s)_+$ units. Each surviving row is connected. This gives $\mathcal A_{k,s}$ up to isolated vertices.

In one component at this stage let $f$ count cells, $B,R'$ matched blue and red units, and $j$ interior junctions with all four matches. As in 656, the vertex count minus edge count for the row and column graphs satisfies
$$
               (f-R')-(B-j)=(f-B)-(R'-j).
$$
Both graphs are connected, hence have equal cycle rank. Removing all other singleton columns deletes vertices and incident edges of the column graph. A contact between two remaining columns is unchanged. Thus each remaining component has no larger cycle rank. This proves (1) on all the required volume, including isolated long subcolumns. $\square$

For $b=0$ this removes the additional condition (1) of 656. The proof charges one fixed scale. It does not give a bound uniform in growing $s$ or $k$.
