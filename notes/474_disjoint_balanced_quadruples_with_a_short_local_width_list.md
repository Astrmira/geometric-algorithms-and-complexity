# 474　用四点一组的短弦，同时保留外推距离和删点余量

2026-12-18 · [English proof](#english) · [任意中心的距离档](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) · [折线分块](380_crossings_and_partitions_for_separated_affine_rows.md#cells) · [小块的选取](418_one_local_chord_and_subpower_many_evaluation_cells.md#lists)

<a id="main"></a>

## 1　两边各留两个点

设 $J\ge N$，$N,J=m^{3+o(1)}$，每行 $m$ 个标号，总关联数 $I=Jm$。用 [473](473_constant_relative_transversality_by_local_line_parameters.md#main) 的斜率和分离假设。另有 $C=m^{o(1)}$，在任一行、以任何行内标号为中心，除至多 $C$ 项外，其余非零横距至多占 $C$ 个二进档。此假设由 [370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) 给出，在 [405 第 2 节](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 的抽样、删项和共同仿射横坐标变换后仍成立。变换可使档数翻倍。

**定理 1。** 可在标号中取两两不交的块 $D$，至多 $m^{2+o(1)}$ 个，每块大小至多 $m^{1+o(1)}$。除 $o(I)$ 次出现外，可在每行与每块的交内把出现分为不重叠的四元组。每组按横序写作 $a,a',b,b'$。每块配一份长度 $m^{o(1)}$ 的正数表，每组可在本块表中选 $d$，使
$$
     d/2\le x_b-x_{a'}\le x_{b'}-x_a\le 2d.                       \tag{1}
$$
任何一项可从其余三项中各选一个左组、右组的点，用两者作仿射估计，系数绝对值之和至多九。每处都用真实横坐标。

取出四元组后，可以任意丢弃 $o(I)$ 个组。在余下的行块对中各指定一条合格弦，连接某个余组的两侧。可标记 $I-o(I)$ 次出现。随后对任给 $m^{O(1)}$ 份清单，每份由同一标号处至少 $m^{1-o(1)}$ 条已标记的行组成，都有 $m^{2-o(1)}$ 套两两不交的块集，每套至多 $m^{o(1)}$ 个块。对每份清单，每套均含某个块，在其中至少有一条清单内行的指定弦。

<a id="pieces"></a>

## 2　分组时只用同一行上的一个中心

取 $L=\log(2m)$，$s=\lfloor m/((C+1)L^4)\rfloor$。用 [380 定理 2](380_crossings_and_partitions_for_separated_affine_rows.md#cells) 的开单元和竖切分块。删去样本行上的标号损失至多 $s(m+J)=o(I)$ 次。块数 $O(s^2)$，大小至多 $U=\lceil N/s^2\rceil=m^{1+o(1)}$，行块对至多 $O(JsL)$ 个。行块交大小的平方和至多 $I+NU$，因为异行不共用点对。舍去大小超过 $L(1+NU/I)$ 的交，损失至多 $I/L$。余交大小至多 $m^{o(1)}$。

在一个余交中，只要还有超过 $6(C+1)$ 项，取其中横序中位数为中心。左右各有同侧两项到中心的距离在同一档，左右使用的档可以不同。取出这四项，循环下去。两侧最近距离之和即 $x_b-x_{a'}$，两侧最远距离之和至多为它的两倍。各余交最后扔掉 $O(C+1)$ 项，合计 $o(I)$ 次。

<a id="ranks"></a>

## 3　每块只从少数秩分隔位置取宽度

在每块按真实横坐标排序，等值任意打破。每 $q=\lfloor I/(NL)\rfloor=m^{1+o(1)}$ 项切一段，末段可短。以相邻两段间的任一分隔横坐标为界。各块仅有 $m^{o(1)}$ 个分隔位置。若四元组的左两项或右两项同段，整组舍去。这样的同段对至多 $Nq$ 个，每对只用一次，故损失至多 $4Nq=o(I)$ 次。

其余四元组左两项之间有一个分隔位置，右两项之间也有一个。取两位置的横距为 $d$，它在中间间距与总跨度之间，故为正且满足 (1)。使用本块全部正分隔横距就得到短表。这里控制的是专选的四元组，未假设一个块中所有横距都只有少数几档。

<a id="lists"></a>

## 4　任给长清单后才抽块

删去 $o(I)$ 个组后，仍有 $I-o(I)$ 次出现所属行块对可用。当前分割中 [417](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#main) 的量 $V$ 至多为
$$
            O(N(J/s)L)=Jm^{2+o(1)}.
$$
因此其定理 1 给出某个 $h=m^{o(1)}$，除 $o(Jm^2)$ 个同行有序对 $(u,v)$ 外，经过 $u$ 且在 $v$ 所在块同侧有项的行数小于 $2h$。这里的壁和连通块只用于计数，原始的严格同行横序不变。再排除 $v$ 所属行块对不可用的有序对，代价仍为 $o(Jm^2)$。

标记还有至少 $m/2$ 个可用 $v$ 的 $(i,u)$。对一份清单，至少有 $m^{2-o(1)}$ 个选择 $(i,v)$。每块按左右两侧分别计，至多容纳 $2h$ 条相关行，每条只用前面截短过的一个行块交，故每块只贡献 $m^{o(1)}$ 个选择。于是至少有 $m^{2-o(1)}$ 个可用块。对全部块作均匀随机排列，取连续等长段。若总块数为 $M$，每份清单至少有 $b$ 个可用块，清单数为 $A\ge1$，段长取 $\lceil(M/b)\log(2AM)\rceil$，末段不足则略去。每个整段漏掉任何指定清单的概率至多 $1/(2AM)$，取并即得结论。$\square$

<a id="english"></a>

## English proof

**Theorem.** Assume the slope hypotheses of [473](473_constant_relative_transversality_by_local_line_parameters.md#main), with $J\ge N$, $N,J=m^{3+o(1)}$, $m$ labels per row and $I=Jm$. From any member of a row, all but $C=m^{o(1)}$ of its other members have horizontal distances in at most $C$ dyadic bins, with bins allowed to depend on the center and row. This follows from [370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) in the application. It persists through the sampling of [405](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale), allowing twice as many bins under horizontal rescaling.

There are at most $m^{2+o(1)}$ disjoint blocks of at most $m^{1+o(1)}$ labels each. Within each row and block, all but $o(I)$ incidences in total can be partitioned into quadruples $a,a',b,b'$ in horizontal order satisfying (1) with $d$ from a list of size $m^{o(1)}$ per block. Any member can be estimated from two others on opposite sides of the central gap with sum of absolute interpolation coefficients at most nine.

Arbitrarily discard a further $o(I)$ quadruples. In every surviving row-block pair prescribe a chord across the gap of a remaining quadruple. One can mark $I-o(I)$ incidences before receiving polynomially many lists, each of at least $m^{1-o(1)}$ marked rows through a common label. There are $m^{2-o(1)}$ disjoint collections of $m^{o(1)}$ blocks each, every collection providing a prescribed chord for at least one row from each list.

**Proof.** Set $L=\log(2m)$ and $s=\lfloor m/((C+1)L^4)\rfloor$. The decomposition of [380](380_crossings_and_partitions_for_separated_affine_rows.md#cells) loses at most $s(m+J)=o(I)$ incidences at sampled rows, leaving $O(s^2)$ connected cells or vertical subcells with block size at most $U=\lceil N/s^2\rceil$ and $O(JsL)$ row-block pairs. The sum of squares of intersection sizes is at most $I+NU$ by pair uniqueness. Discard intersections larger than $L(1+NU/I)$ at cost at most $I/L$.

Whenever a remaining intersection has more than $6(C+1)$ members left, use the current median as center. On either side find two members with distances to this median in a common bin for that side. Remove those four as a group. The total span is at most twice the central gap. The $O(C+1)$ leftovers per intersection cost $o(I)$ in total.

Sort each block by true abscissa, breaking ties arbitrarily, and divide into consecutive parts of size $q=\lfloor I/(NL)\rfloor=m^{1+o(1)}$, except possibly the last. Put a separator between successive parts. Discard groups for which either side is contained in one part. At most $Nq$ pairs are in common parts, and each is used at most once. The loss is at most $4Nq=o(I)$. Each remaining group has a separator within each side. Their distance lies between the central gap and the full span, giving (1). All positive distances between separators give a list of size $m^{o(1)}$ per block.

After the additional deletions only $o(I)$ incidences lack a usable row-block pair. In [417](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#main) we have $V=O(N(J/s)L)=Jm^{2+o(1)}$. Thus for some $h=m^{o(1)}$, outside $o(Jm^2)$ ordered same-row pairs $(u,v)$, fewer than $2h$ rows through $u$ meet the block of $v$ on the same side of $u$. Also require a usable pair at $v$, at the same order of loss. Mark incidences with at least $m/2$ choices left. For each list the number of choices of a row and $v$ is $m^{2-o(1)}$. Each block supplies only $m^{o(1)}$ choices by the bound per side and the cap on intersection size. Let $M$ count blocks and $b$ lower bound the number available to each of $A\ge1$ lists. Divide a uniform random permutation into segments of length $\lceil(M/b)\log(2AM)\rceil$, omitting the final incomplete segment. A given segment misses a given list with probability at most $1/(2AM)$. The union bound finishes the proof. $\square$
