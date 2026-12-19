# 826　含环列分支的三维切割上界只多出所选红接触的实际负担

2026-12-19 · [English proof](#english) · [余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#main) · [相反扫描](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#balance) · [截深](813_depth_of_every_subchord_in_the_new_rows_of_a_column_piece.md#main) · [插值](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main) · [双臂](818_lowering_the_arms_through_the_original_column_ends.md#main) · [树](819_the_three_dimensional_cutting_for_all_column_trees.md#main) · [切口](822_stopping_a_row_sweep_on_an_entire_removed_contact.md#main) · [交接](823_transfers_when_the_first_terminal_strip_has_arbitrary_height.md#main) · [交对](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#main) · [行权](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#sum)

<a id="main"></a>

## 1　一个可以事后选择的加性余项

用 819 的三维抽样及长列。可以看全部分支，也可以看抽样后任取的若干**整分支**。在这些分支的列接触图上任选边集 $F$，使删去它后为森林。用 824、825 定义
$$
       L(c)=A(c)+Q(c),\qquad
       \mathcal B=N+\mathbb E\sum_{c\in F}L(c),\qquad
       N=r^2+m(r/n)^3.
$$
权重由原来的实际输入、样本及所取表决定，无须先分解森林。

**定理 1。** 中间部分和所选分支的全部剩余厚层可以分成期望
$$
                         \boxed{O(\mathcal B)}                   \tag{1}
$$
只四面体。开内部两两不交、避开 $L$ 中的三角形且各至多遇 $n/r$ 张实际输入。取全部分支时得到全空间切割。期望在原概率空间取，选择分支或 $F$ 均不需独立。

这里 $L$ 是原抽样的标记集合，带自变量的 $L(c)$ 是一道接触的费用。$A(c)$ 计每行真实接缝上的平方接触权及单位数，$Q(c)$ 只计非真面对的真实交段在两岸都未封住的位置穿墙。不会为未打开的接触逐行收费。

<a id="height"></a>

## 2　扫描只需给端线保留指数矩

**证明。** $N_F\le\mathcal B$。先用 822 的分片、批次 $\mathcal E$ 和式 (2)。用 823 处理行片从终止图到各整列图的部分，按 635 第 4 节切常面数父体。剩下各批 $E$ 要从真实屋面降到 $V_E$，各列片还要从这些图降到底。

记 $h=h_E,\ W_E=\max_j w_{E,j}$。有一份非负余项 $Z_E$，$\mathbb E\sum_E e^{c Z_E}=O(N_F)$，使 813 的整宽子区间最大截深满足
$$
 B_E^*\le C\left(W_E+\sqrt{hD_E}+D_E\right),\qquad
                 D_E=\log(2+h)+Z_E.                             \tag{2}
$$
核对这一步。两端的见证均在矩形内或紧邻，且起步记录有界重，见 822 引理 1。故 812 的两次扫描、事后配对和成功数相减逐项适用。终止带的远端即使来自已解开的邻列，也在原几何表中，用该列所在的完整排起步。813 引理 2 只用这些截线、整宽的两蓝段及标记原边避开闭层。纯标记直接遇蓝段的费用至多 $2W_E$。将纯标记换回实际三角形时，在上端见证处取 806 的侧；若见证在外，取紧贴矩形内最后一行的那条原列的共侧，向下以秩 $h$ 读。此时两蓝段项仍至多 $2W_E$。所以 813 的证明把 $W_E$ 单独写出就得到 (2)。$Z_E$ 只需两份起步余项、端价和扫描余项，均有上述指数和界。

将 (2) 取 $3/2$ 次方，得
$$
       (B_E^*)^{3/2}\le C'\left(1+W_E^2+h+Z_E^3\right).           \tag{3}
$$
这里 $(hD_E)^{3/4}\le h+D_E^3$，且 $\log^3(2+h)=O(1+h)$。按 825 式 (2)，$W_E^2$ 的总期望为 $O(\mathcal B)$。这说明打开以后无需沿用 811 中对所有短行的指数假设。

<a id="finish"></a>

## 3　合计上层和接回原列的费用

用 814，取 $q_E=\lceil(1+x_E)^2\rceil$。其证明给出的上层总数至多为常数倍的
$$
 1+W^2+M+\sum_E\left[
 I_E^\mu+\sum_j(1+w_{E,j}^2)+(1+x_E)^{12}+(B_E^*)^{3/2}\right].
$$
其中 $W,M$ 是 631 的全局量。依次用 631、824、825、822 及 (3) 得期望 $O(\mathcal B)$。单独根列到此已到原列底图，终止带恰与 823 接合。

列片以下按 815–818。核对全部改动。笛卡尔树每条停止列仍删一次，组数与节点数的总和为原列数的常数倍以内；组高增量和由 822 式 (2) 的 $\sum_E h_E$ 控制。故 815 第 3 节和 817 的加权中位二分把总量 $N$ 换成 $N_F$ 仍成立。815 第 4 节在首链的 $l=1$ 用一份 $f$ 见证，818 第 1 节在拆向两臂**以前**用同一见证。取 822 的朝内一头即可。两臂自身随后只用中央列及停止列。其余链使用紧邻母停止列。所用真实记录、同墙分摊和原边读取均在原列上进行。于是 818 的立方和为 $O(N_F)$，再用 635。

打开只改变两侧取体的次序。按 629 沿一般竖线，各步区间首尾相接，取满维部分的闭覆盖。两岸不要求公共面剖分一致。下端翻转，加 631 中间切割，得 (1)。$\square$

对一类输入要推出存在性，只需上述总费用的期望界。没有在分支被选中或某道接触被打开的条件下另作抽样推断。

<a id="english"></a>

## English proof

### 1. Bound for a feedback set

In the three-dimensional construction of Note 819 take any collection of whole components, possibly all of them, and any set $F$ of contacts whose removal leaves a forest there. Use the two quantities of Notes 824 and 825:
$$
       L(c)=A(c)+Q(c),\qquad
       \mathcal B=N+\mathbb E\sum_{c\in F}L(c),\qquad
       N=r^2+m(r/n)^3.
$$
These weights precede the forest decomposition. The middle part and all remaining layers of the chosen components admit a subdivision of expected size $O(\mathcal B)$ into tetrahedra with disjoint open interiors avoiding the marked set $L$ and meeting at most $n/r$ inputs each. Taking all components covers space. The expectation is unconditional. The components and $F$ can depend on the realization.

The argument pays for the squared actual contact weights and unit counts on the opened roof seams, and for actual pair intersections crossing those seams where both sides are open.

### 2. Keeping the maximum row weight separate

We have $N_F\le\mathcal B$. Use the pieces and batches of Note 822. Note 823 and Section 4 of Note 635 handle the row pieces below their terminal graphs. Each batch $E$ still requires the region from the roof to $V_E$, and the column pieces then need to be lowered to the original column graphs.

Write $h=h_E$ and $W_E=\max_j w_{E,j}$. For the maximum full-width subinterval depth of Note 813 we have
$$
 B_E^*\le C\left(W_E+\sqrt{hD_E}+D_E\right),\qquad
                 D_E=\log(2+h)+Z_E                              \tag{2}
$$
with $Z_E\ge0$ and $\mathbb E\sum_E e^{c Z_E}=O(N_F)$. Indeed by Lemma 1 of 822 the two witnesses are inside or immediately adjacent, and their starting records have bounded multiplicity. Apply the scans, retrospective pairing and subtraction of successes of 812. Even a witness across an opened contact starts on its original full run. Lemma 2 of 813 uses only these transversals, the full-width blue ends and avoidance of marked edges by closed layers. Direct ghost contacts on the two blue ends cost at most $2W_E$. In the transfer to actual triangles use Note 806 at the upper witness. For an exterior witness take the shared side of the original column containing the last row just inside the rectangle and read down by rank $h$. The two blue segments again cost at most $2W_E$. Keeping these terms separate from the starting, endpoint and scan remainders in 813 gives (2).

Thus
$$
       (B_E^*)^{3/2}\le C'\left(1+W_E^2+h+Z_E^3\right),           \tag{3}
$$
since $(hD_E)^{3/4}\le h+D_E^3$ and $\log^3(2+h)=O(1+h)$. By Note 825 the sum of $W_E^2$ has expectation $O(\mathcal B)$. Only this second moment is needed for the shortened rows.

### 3. Interpolation and completion

With $q_E=\lceil(1+x_E)^2\rceil$, the proof of Note 814 bounds the upper cost up to a constant by
$$
 1+W^2+M+\sum_E\left[
 I_E^\mu+\sum_j(1+w_{E,j}^2)+(1+x_E)^{12}+(B_E^*)^{3/2}\right].
$$
Apply Notes 631, 824, 825, 822 and (3), respectively. The expected cost is $O(\mathcal B)$. Separate roots reach their final column graphs, and terminal bands end on the graphs used by 823.

For column pieces use Notes 815–818. Each stopping column is removed once. The count of groups and nodes is linear in the original column count, and the sum of height increments is bounded by a constant times $\sum_E h_E$ in (2) of 822. Thus the weighted median sums of 815 and 817 hold with $N_F$ in place of $N$. Section 4 of 815 uses a single witness at $f$ for $l=1$ on the initial chain. Section 1 of 818 uses it before the split to the two arms. The inward witness of 822 suffices. The subsequent operations on the arms use the central column and stopping columns, and other chains use the adjacent parent stop. All record, fixed-wall and edge charges remain on the original columns. Hence the cubic sum of 818 costs $O(N_F)$ in expectation. Apply 635 again.

Opening changes the order of lowering on the two sides. The vertical intervals join along generic fibers by 629 and the closures of the full-dimensional parts suffice. The two subdivisions of a shared face may differ. Reverse for the lower end and add the middle cutting of 631 to finish. $\square$
