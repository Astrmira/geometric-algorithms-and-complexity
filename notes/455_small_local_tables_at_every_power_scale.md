# 455　任意固定幂次的局部小表，同时恢复几乎全部行段

2026-12-18 · [English proof](#english) · [原来的块](400_recovery_inside_cells_near_the_incidence_exponent.md#partition) · [对偶分组](454_dual_cells_for_rows_with_disjoint_secant_intervals.md#main) · [局部精度](398_stable_join_and_intersection_at_local_horizontal_radii.md#main)

<a id="main"></a>

## 1　两种尺度可以分开

采用 400 的条件。共有 $N$ 个标号和 $J$ 行，行长 $m$，$J\ge N$，$N,J=m^{3+o(1)}$，$I=Jm$。行内任意割线斜率距 $s_i$ 至多 $10H_i$。有公共标号的两行满足
$$
             |s_i-s_j|>F\max(H_i,H_j)
$$
且 $F$ 超过 $m$ 的每个固定次幂。有 $m^{o(1)}$ 个共用横距二进档，表外点对数 $b_i$ 满足 $(\log m)\sum_i\sqrt{b_i}=o(I)$。下文的块 $D$ 都是 400 的原平面分块。其非空行段是原行与块的交，已经按该篇删去太大、太小的交。

**定理 1。** 给定固定 $0<b\le1$，写 $k=m^b$。删去 $o(I)$ 次关联后，在每个块 $D$ 内，可把每个剩余行段整体分给一个小表 $C$，满足

1. 每块至多有 $(m/k)^2m^{o(1)}$ 张小表，每表至多有 $k m^{o(1)}$ 个标号和 $k^2m^{o(1)}$ 个行段。一个标号可以在多表使用。全部块和小表的标号数之和至多 $I k^{-1} m^{o(1)}$。
2. 对任意固定 $\epsilon>0$，每表可预选至多 $k^{1/3+\epsilon}$ 个本表真实点作为种子。在全部剩余行段中，除 $o(I)$ 次关联外，给定该行段所属表的种子，就能用固定深度的连线、求交在标号 $u$ 处算出一条线 $g_{iu}$，满足
$$
        |g_{iu}'-s_i|\le m^A H_i,\qquad
        |g_{iu}(x_u)-y_u|\le m^A H_i w_{iu}.                     \tag{1}
$$
这里 $A$ 固定。若行段长度为 $l$，则 $w_{iu}$ 为本段中到 $u$ 的第 $\lceil\gamma l\rceil$ 近横距，$\gamma=o(1)$ 统一选取。未用于输出的标号可以参与推导。
3. 若全部横坐标在 $[0,1]$，一次可在每个有输出的行段选一条线，使之在整条原行的每个标号上都有误差至多 $3m^A H_i$，适当增大 $A$ 即可。

每组固定参数都允许重新分表。小表的种子费用按表另计。不能把第二项的种子数直接当作所有行的总费用。

<a id="cells"></a>

## 2　先在每个原块内分表

由 400 第 2 节，块数至多 $m^{2+o(1)}$，每块至多有 $m^{1+o(1)}$ 个标号，各行段长度在 $L=\log(2m)$ 与某个 $c=m^{o(1)}$ 之间，舍入不影响估计。对每个有 $n$ 个标号的块，若 $n\le k$ 就直接用一表，否则在 454 中用 $s=\lceil n/k\rceil$。一个块内原有关联数至多 $n(n-1)$，因为行段至少长二且共用点对不重复。故即使舍掉保留不到一半的行段，损失仍为 $O(n^2/k)$，全表合计至多 $m^{4+o(1)}/k=o(I)$。其余行段的长度至少 $L/2$，固定这些段。表数、每表标号数由 454 得到，行段数再用不重对。总标号数可按块数、每块表数和每表大小相乘得到。

<a id="copies"></a>

## 3　复制标号，保持原行

将每个出现 $(i,u)$ 中的 $u$ 改作 $(u,C)$，其中 $C$ 为本段的表号，含原块身份。复制后同一行仍是**一条原行**，其中每个实际位置保留至多一次。因而共同横距表及坏点对总界仍有效。共用副本的行原来也共用标号。若先把一条长行拆成许多新行，再逐表使用 [396 定理 1](396_transverse_earlier_directions_from_nested_row_components.md#main)，就不能沿用原来的坏点对估计。

取 $T=k m^{-o(1)}$ 为正整数，使副本总数乘 $T$ 为 $o(I)$。记横距档数为 $B$，取 $h=\lfloor T/((B+1)L^4)\rfloor=k^{1-o(1)}$。在任意保留的出现上按各副本独立排序。除去每份的前 $T$ 次及 396 的例外，总共只损失 $o(I)$ 次出现。每个剩余目标有两组各 $h$ 条经过同一副本的先前行，跨组任选一行都满足 396 式 (3)。取覆盖全部先前方向的半径即可。若剩余行数变少，可仍用原来的对数上界和 $P=O(J^2)$。

<a id="trees"></a>

## 4　半径在本段中计算

逐轮用 [400 第 3 节](400_recovery_inside_cells_near_the_incidence_exponent.md#induction) 的构造，以下给出参数检查。第零轮每个副本可用本点自己作叶子。固定总轮数，每轮取 $\gamma_d=o(1)$，不小于前一轮及 $L^{-1/2}$，且前轮缺失数为 $o(\gamma_d I)$。在各段取 $a=\lceil\gamma_d l\rceil$。放弃缺失多于 $a/8$ 项的段作本轮目标，在其他段去掉各端 $2a$ 项作目标的资格。损失 $o(I)$。

剩余每个 $(j,u)$ 处，398 引理 1 可预选同段的两个子点。两组候选分别至少有 $a/2,a$ 个位置，故均能避开缺失。将可用出现按 $H_j w_{ju}$ 排序，$w_{ju}$ 用本轮的 $a$。应用第 3 节，两条先前行的子点连线再求交，按 398 推论 3 得到本轮点估计。每次换行仍在同一份副本上，每次选点仍在同一行段内，所以整棵树都在同一张小表。固定轮数的误差放大是 $m$ 的固定次幂。

以 $k$ 为 [399 定理 2](399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#sample) 的规模，$h=k^{1-o(1)}$，$c=k^{o(1)}$，总目标数和表数均为 $k^{O(1)}$。取足够的固定轮数，取该定理的余量小于 $\min(1/3,\epsilon/2)$，种子数至多 $k^{1/3+\epsilon}$。再作一轮子点选择和连线，无需最后求交，就得 (1)。由本行真实割线斜率界，从一个输出位置外推到同一行其他位置即得第三项。$\square$

<a id="english"></a>

## English proof

### Two independent scales

Assume [400](400_recovery_inside_cells_near_the_incidence_exponent.md#english). There are $J\ge N$ rows and labels, respectively, $N,J=m^{3+o(1)}$, row size $m$, and $I=Jm$ incidences. All secants on row $i$ have slope within $10H_i$ of $s_i$. Rows sharing a label satisfy $|s_i-s_j|>F\max(H_i,H_j)$ with $F$ growing faster than every power of $m$. Outside a common list of $m^{o(1)}$ dyadic distance bins, the horizontal pair counts satisfy $(\log m)\sum_i\sqrt{b_i}=o(I)$.

**Theorem 1.** Fix $0<b\le1$ and $k=m^b$. Use the original planar blocks $D$ of 400. After $o(I)$ deletions, assign each remaining row portion in a block to one local table. There are at most $(m/k)^2m^{o(1)}$ tables per block, with at most $k m^{o(1)}$ labels and $k^2m^{o(1)}$ portions per table. Labels may recur. The total number of label copies is at most $(I/k)m^{o(1)}$.

Fix any $\epsilon>0$. At cost at most $k^{1/3+\epsilon}$ true seed points **per table**, all but $o(I)$ incidences admit a bounded-depth join and meet construction of a line satisfying
$$
         |g_{iu}'-s_i|\le m^A H_i,\qquad
         |g_{iu}(x_u)-y_u|\le m^A H_i w_{iu}.
$$
Here $A$ is fixed. On a portion of length $l$, $w_{iu}$ is the horizontal distance to the $\lceil\gamma l\rceil$-th nearest other label of this portion for one common $\gamma=o(1)$. Unreported incidences may be used internally. If $0\le x\le1$, one reported line per portion suffices for error at most $3m^A H_i$ everywhere on the original row, increasing $A$ if needed.

### Local tables and copied labels

The first partition has at most $m^{2+o(1)}$ blocks of size at most $m^{1+o(1)}$, with portions between $L=\log(2m)$ and $c=m^{o(1)}$ up to rounding. Keep a single table for blocks with $n\le k$ labels. Otherwise apply [454](454_dual_cells_for_rows_with_disjoint_secant_intervals.md#english) with $s=\lceil n/k\rceil$. Within a block there are at most $n(n-1)$ incidences by pair uniqueness. Loss, including discarding portions retaining fewer than half their labels, is $O(n^2/k)$ per such block and at most $m^{4+o(1)}/k=o(I)$ overall. Freeze the remaining portions, each of length at least $L/2$. The bounds follow by 454 and pair uniqueness.

Replace a label by $(u,C)$ in table $C$, including the block identity. Keep **each original row intact** across its surviving portions. Horizontal pair exceptions do not increase, and sharing a copy implies sharing the original label. The exceptional pair bound needed in [396](396_transverse_earlier_directions_from_nested_row_components.md#english) might be lost by first splitting a long row into separate rows.

Choose an integer $T=k m^{-o(1)}$ with $T$ times the copy count $o(I)$. Write $B$ for the bin count and take $h=\lfloor T/((B+1)L^4)\rfloor=k^{1-o(1)}$. On any subset of surviving incidences order the rows independently at each copy. The first $T$ positions per copy and the exceptions of 396 cost $o(I)$ altogether. Using a radius covering all earlier directions gives two lists of $h$ earlier rows through the same copy. All cross choices satisfy the transversality condition of 396 with $P=O(J^2)$.

### Local precision

Repeat the induction of 400 for a fixed number of rounds. In round zero use the label itself as a leaf. In round $d$ take $\gamma_d=o(1)$ at least the preceding value and $L^{-1/2}$, with previous losses $o(\gamma_d I)$. Put $a=\lceil\gamma_d l\rceil$ on each portion. Exclude portions missing more than $a/8$ estimates and exclude the outermost $2a$ positions at each end as current targets. This costs $o(I)$.

For each eligible incidence $(j,u)$ fix two children from the same portion by [398, Lemma 1](398_stable_join_and_intersection_at_local_horizontal_radii.md#english). The two lists of at least $a/2,a$ candidates allow avoidance of the missing positions. Order eligible incidences by $H_j w_{ju}$ using the current radius. Apply the two earlier lists above, join the corresponding children and intersect the two resulting lines. Corollary 3 of 398 gives the next point estimate, with only polynomial losses in a fixed number of steps. Switching rows stays at the same copy. Both children stay in the same portion. Thus the whole construction stays in one table.

Apply [399, Theorem 2](399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#english) at size $k$, with $h=k^{1-o(1)}$, $c=k^{o(1)}$ and $k^{O(1)}$ targets and tables. Use slack below $\min(1/3,\epsilon/2)$ and sufficient fixed depth. This proves the seed bound. One more child selection and join gives the claimed line estimate. The secant bound gives the extrapolation claim. $\square$
