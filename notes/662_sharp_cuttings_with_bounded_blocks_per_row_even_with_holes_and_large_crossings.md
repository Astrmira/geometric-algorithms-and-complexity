# 662　每行只经有界多组整列时，带孔和双向大交错都达到三维目标阶

2026-12-19 · [English proof](#english) · [起态](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [终态](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [块](658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#main) · [实际对](659_an_intersection_segment_cannot_change_all_rows_without_paying_at_both_ends.md#main) · [整层读取](660_transferring_chords_across_whole_blocks_and_reading_one_coarse_roof.md#choose) · [稀疏插值](661_sparse_interpolation_removes_the_product_of_edge_load_and_roof_size.md#main)

<a id="main"></a>

## 1　只限制一行上整列的变化次数

在 633 的长列曲面上，将两头齐平、整侧相配的相邻列连续成块，见 658。把每条实际极大行依次穿过的块数记为 $d(\rho)$。在一条行上，无论连续多少列，只要上下两头仍然全部对齐，就只计一次。

**定理 1。** 固定整数 $d\ge1$。取所有满足每条行都有 $d(\rho)\le d$ 的完整分支。它们的全部余层与 631 的中间部分合计可以期望
$$
                          O_d(r^2+mp^3)                         \tag{1}
$$
只四面体切完。开部两两不交，每只开部避开 $L$，遇到不超过 $n/r$ 张实际输入。允许预先按 652 作固定层数截短，隐常数也可依赖该层数。

不限制列接触图的圈数、直径或最大度，不要求单列内交集层流，也不限制一块内的原列数和行数。若抽样构造中全部分支都满足这一条件，即得相应输入的第七问三维界。一般输入仍可能含一行经过无界多个不同块的分支。

<a id="assemble"></a>

## 2　按实际工作量合计

**证明。** 写 $N=r^2+mp^3$。先从 $U$ 降到各 $V_K$，对 661 式 (1) 取期望。

* $1+W^2+M$ 用 631。实际对用 659 式 (1)，再用 632 及 658 的指数矩。
* 对每条极大行 $\rho$，其在各块内的真实上沿部分都是这条行真实上沿的子集。因此逐份样本
$$
     \sum_K\sum_{j=1}^{h_K}(1+w_{K,j}^2)
           \le d\sum_{\rho}(1+\omega(U|_\rho)^2).
$$
右边用 630 定理 1。这里可以有很多原列，按每一原列都计一次就失去这一结论。
* $q_K$ 取不小于 $(1+p u_K)^2$ 的最小二次幂。取 660 式 (3) 的 $b=4$，控制最后一项。即使一块的真高度有许多换面，也只读一只粗屋面的整个下层。

以上期望合计为 $O_d(N)$。再按 635 从每个 $V_K$ 降到各条完整原列的 $b$。各列只参与一组，故这一步费用期望 $O(N)$。连同 631 的中间部分，各段高度在一般竖线上完整相接。由 629 的闭层比较、开内部互不相交及取闭包得到 (1)。$\square$

<a id="examples"></a>

## 3　两个不能靠固定截短排除的例子

以下只是组合曲面的例子，说明判据的区别。

**任意大的缺角阵。** 取整数 $t\ge2$。从左向右三组列的行区间依次为
$$
                  [0,2t),\qquad [0,3t),\qquad [t,3t).
$$
每组宽度都是 $t$，相邻位置凡有共同单位就相配。全宽 $3t$，每行至多三块。取中组的全部列、两边各取紧邻的一列，657 的缺角阵参数为 $w=t$、高度 $t$。所以任何预先固定的双向截短，在充分大时仍留多米诺。定理 1 取 $d=3$。

**任意多个宽孔。** 取 $v\ge2$ 个区间 $[2jt,(2j+1)t)$，$0\le j<v$。左右各放一组覆盖 $[0,(2v-1)t)$ 的整列。中间在每个区间上各放一组列，间隙留空，所有组宽度 $t$。按相邻公共单位相配。每行至多三块，接触图缩并每个组内的路径后为两端分别接到全部 $v$ 个中间节点的图，有 $v-1$ 个独立圈。纵向固定截短后，这些圈在 $t$ 充分大时仍在。横向固定打开两头后，每个端组内部仍可留一条纵贯整高的列，每条横桥也仍有一条行把它们连起。这些分隔的横桥仍围成 $v-1$ 个孔。定理 1 仍取 $d=3$。

条件作用于具体分解。上述例子无须能由任意指定的三角形输入实现，定理的切割结论仅对 633 产生的真实分支使用。

<a id="english"></a>

## English proof

**Theorem.** On the long-column surface of 633 join consecutive columns fully paired and aligned at both ends into blocks as in 658. Write $d(\rho)$ for the number of blocks traversed by a maximal row. Fix an integer $d\ge1$. All whole components satisfying $d(\rho)\le d$ on every row, together with the middle part of 631, admit an expected $O_d(r^2+mp^3)$ tetrahedra with disjoint interiors avoiding $L$ and meeting at most $n/r$ inputs each. One may first use the fixed trimming of 652, with constants also depending on that bound.

There is no restriction on cycles, diameter or maximum degree of the column contact graph, no local laminarity requirement and no bound on original columns or rows in a block. If every sampled component meets the condition, this gives the three-dimensional target for those inputs. General components can still have unboundedly many block changes on a row.

**Proof.** Put $N=r^2+mp^3$. For the descent from $U$ to the $V_K$, use 661. The global terms $1+W^2+M$ are covered by 631. Apply 659 to actual pairs and then use 632 and the exponential moment of 658. Each part of the true roof of a row in a block is a subset of the full row roof, so deterministically
$$
        \sum_K\sum_{j=1}^{h_K}(1+w_{K,j}^2)
                  \le d\sum_\rho(1+\omega(U|_\rho)^2).
$$
Use Theorem 1 of 630 on the right. Counting each original column separately could lose this estimate. Take $q_K$ to be the smallest power of two at least $(1+p u_K)^2$. Apply the adaptive estimate of 660 with exponent four to the last term of 661. The coarse lower layer is read as one object regardless of the number of true folds. This gives total expected cost $O_d(N)$.

Then descend from each $V_K$ to the original $b$ by 635. Each original column belongs to one group, so this costs expected $O(N)$. Include the middle part of 631. The vertical allocations meet consecutively on generic vertical lines, with disjoint interiors and closed coverage by 629. $\square$

**Two combinatorial examples.** First take three consecutive groups of width $t\ge2$ and row intervals $[0,2t),[0,3t),[t,3t)$, pairing all common units at adjacent positions. Every row traverses at most three groups. The middle group and its immediate neighbors give the array of 657 with both parameters $t$. For sufficiently large $t$ a domino survives any fixed two-directional trimming.

Next choose $v\ge2$ intervals $[2jt,(2j+1)t)$ for $0\le j<v$. Put one full group on each side spanning $[0,(2v-1)t)$ and a middle group on each chosen interval, leaving the gaps empty. Give all groups width $t$ and pair common units. Every row again traverses at most three groups. After contracting each group path both outer vertices are adjacent to all $v$ middle vertices, giving $v-1$ independent cycles. For $t$ large compared to fixed trimming parameters the cycles survive vertical trimming. After opening the horizontal ends, an interior column through each full side and a connecting row in each separated bridge still enclose $v-1$ holes. Both examples have $d=3$.

The examples distinguish tests on abstract surfaces. The cutting statement applies to actual components produced by 633 and does not require arbitrary abstract grids to be realizable.
