# 856　列组内的原分隔不再是批次出口

2026-12-19 · [English proof](#english) · [扫描](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#main) · [插值](814_sparse_interpolation_with_a_linear_cost_for_the_coarse_graph.md#main) · [双臂](815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#shared) · [回接](818_lowering_the_arms_through_the_original_column_ends.md#children) · [出口](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#other) · [切口行权](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#main) · [总和](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#finish) · [原端](851_opening_a_blue_contact_between_two_original_stops.md#wall) · [对端](852_both_endpoint_records_on_either_outer_wall_of_a_stack.md#opposite) · [新余域](853_the_middle_layer_after_splitting_stacks_at_shared_stops.md#remain) · [行片](855_horizontal_transfers_between_groups_of_different_widths.md#main)

<a id="main"></a>

## 1　切口只在段与段之间

按 855，用 $V_D$ 作每个长段的新底图。$c$ 为两段 $D,D'$ 间的一次红接触。定义
$$
 \Sigma'_c=\{(x,z):x\in c^\circ,\quad
                      \max(V_D(x),V_{D'}(x))<z<U(x)\}.
$$
下端照例翻转。$Q'(c)$ 按 824 在该集合内计实际相交对权，$A'(c)$ 按 825 用这条接触上的真屋面单位，$L'(c)=A'(c)+Q'(c)$。柱间接触未被从内部打断，故 $A'$ 使用原红单位。整组内部原分隔不在此列。置
$$
               M=N+T_B+\mathbb E\sum_{c\in F}L'(c).
$$

**引理 1。** 对 855 式 (1) 的批次，
$$
          \mathbb E\sum_E\left[I_E^\mu+
                       \sum_{j=1}^{h_E}(1+w_{E,j}^2)\right]=O(M).  \tag{1}
$$

**证明。** 先用 853 引理 2，再在 $F$ 上用 825。每条森林行至多分给三个行段，得真实行权项。

在单一批次的开层中，组内原分隔只是内部位置。由 853，开层位于 $\Omega'_R$，那些原分隔上的点不会单独结束一次到访。对 $\Omega'_R$ 中实际交线段，进入同一开层仍至多两次。端点在交段两头或 $V_E$ 上者用 853 和 855 式 (1)。只剩严格红外侧。在相邻原列组间的侧上，$V_D$ 是本段弦，邻岸原中间凸体的下沿不高于它。位于 $\Omega'_R$ 的严格中间点必高于对岸 $V_{D'}$，见 853。若对岸为单行段或在两段的水平分界，则那里已到真高度，不能有此点。故有严格过墙点时，它在某一 $\Sigma'_c$ 内。对偶然落在内部行界的点按相同闭极限处理。

按 824 先计终止带。一次非空到访不能两端都在基边，故每次至少有一端已能付费，含遇 $F$ 时的 $Q'$。再计单独根及列片新行。剩下的严格过墙只会到行片，因为同一列片在所用高度的连续串已取完。若端点在 855 的闭父体，按该体权平方收，一对一体至多两个端向。若在终止图上，只能在该带的基边，按图权平方收。若严格在终止图和真高度之间，交线立即进入相应终止带，按已经支付的到访收。端点交界取闭极限。由 855 式 (1)、(2) 及 853 引理 2 得相交对项。$\square$

<a id="upper"></a>

## 2　上部插值与列片下部

**定理 2。** 对 855 的分片，除行片中已经支付的部分外，从真高度到所有 $V_D$ 的其余正厚部分有期望 $O(M)$ 的目标切割。

**证明。** 对每只 $E$ 用 812 的两次相反扫描。取段端在指定一面外墙上的原见证。即使该端由蓝切产生，按 851 仍是此墙紧邻原记录，其原排覆盖发起截线所用的整个高度。每次需保留常数份原记录和原列，见证重数有界。扫描的横线是真折线，延续在同一普通真交段中，不向原组内部逐列另起扫描。按 826 式 (2)、(3) 得
$$
                  \mathbb E\sum_E (B_E^*)^{3/2}=O(M)
$$
因为最大真实行权的平方可由 (1) 支付，$Z_E$ 的指数和按原记录收，$\sum_E h_E$ 用 855 式 (1)。因此 814 的上部插值按 826 第 3 节的总式有期望 $O(M)$，包含终止带和单独根。

列片下部仍按 815–818 的笛卡尔树、最大下端和两臂。核对所需的读取如下。

* 每只长段的下端及上端可在**任一外墙**取原记录。815 式 (2) 的对端短秩由 852 式 (1) 给出。停列全高的原边费取 $b=0$。
* 在 815 第 4 节和 816 的最后停止段处，用 852 的单端秩读法，秩是新增行数之和。805 的三张辅助图沿原真折线、经过同一原墙，紧邻记录即使来自另一岸也满足整排条件。根进入端仍用 822 朝行片基边的一头。按链定住的见证不随子区间变化。
* 817、818 的各次红拆在组界上做。段的底图在其两端等于真高度，且在组内每只原列上不低于原列图。由 629，临时图的追溯和一次只改一端的步骤仍有效。取体时只限到所需高度区间。

这些链的权是停止段数加新行高度，不计横向原宽。每段只参与常数只列片，按 855 式 (1) 这些权的总期望为 $O(N_F)$。所以 815 第 3 节的逐档求和及最后的立方费仍成立，加上上部即得结论。$\square$

<a id="english"></a>

## English proof

On a contact $c$ between long pieces $D,D'$ take the relatively open seam above both $V_D,V_{D'}$ and below $U$, reversing at the lower roof. Let $Q'(c)$ be the actual pair charge there as in 824, $A'(c)$ the roof unit charge of 825, and $L'(c)=A'(c)+Q'(c)$. No contact between groups has been cut internally. Original separators inside a group are excluded. Write $M=N+T_B+\mathbb E\sum_{c\in F}L'(c)$.

**Lemma.** For the batches in (1) of 855 the expected sum of $I_E^\mu+\sum_j(1+w_{E,j}^2)$ is $O(M)$.

Apply Lemma 2 of 853 and split at $F$ by 825. A forest row is used in at most three intervals. This controls the row term.

The open layers lie in $\Omega'_R$ by 853. Internal original separators of a group are interior to a batch and cannot themselves end a visit. A residual pair segment still visits any one layer at most twice. Charge segment ends and graph contacts by 853 and (1) of 855. At a strict exterior red exit the opposite original middle body starts no higher than the chord $V_D$ on this side. A point in $\Omega'_R$ at this height is strictly above the opposite $V_{D'}$ by 853. A height-one neighbor or a horizontal division between pieces would already reach the roof. Thus an exit lies on a strict intergroup seam. Use closed limits at internal row boundaries.

As in 824, visit a terminal band first. A visit cannot have both ends on its base, so at least one end is covered, including exits at $F$ paid by $Q'$. For single roots and new rows of column pieces every remaining strict exit leads to a row piece, since the continuous string at that height in the column piece was exhausted. Use squared weights of the closed parents in 855 with at most two end directions per pair and parent. A contact with a terminal graph can occur here only at its base and costs the squared graph weight. Strictly above that graph the line immediately enters the terminal band and uses an already paid visit. Equations (1) and (2) of 855 and Lemma 2 of 853 prove the claim. $\square$

**Theorem.** The layers from the true roofs down to all $V_D$ outside the part already treated in 855 cost $O(M)$ in expectation.

Use the two opposite scans of 812 for each batch. At a new end use 851 on the specified outer wall. Its adjacent original run covers the necessary height. A bounded number of original records and columns suffice for simultaneous retention. The lines continue on the same regular true folds, without restarting inside a group. Equations (2) and (3) of 826 give $\mathbb E\sum_E(B_E^*)^{3/2}=O(M)$ using (1) here for squared maximum row weights and (1) of 855 for heights. Thus the interpolation of 814 in the summed formula of 826 applies, including terminal bands and single roots.

For the lower part of column pieces keep the Cartesian tree, maximum lower endpoint and two arms of 815–818. The opposite-end estimate (2) of 815 follows from (1) of 852 on either outer wall, including $b=0$ for the whole piece. For the final stop in Section 4 of 815 and in 816 use the rank read of 852 at the sum of new row heights. The three auxiliary graphs of 805 follow the same true folds on an actual wall. Adjacent records obey the run condition. For the initial entry use the end toward the row-piece base from 822. The reference record remains fixed along its chain.

In 817 and 818 the red splits occur at group walls. The piece graph has true end values and lies above the original column graphs throughout by 629. The one-end changes and contact transfers on the actual height intervals still apply. Chain weights count stops and new row heights. Their expected total is $O(N_F)$ by (1) of 855, since each piece participates in a bounded number of column pieces. Thus the scale sums of 815 and the cubic cost are unchanged. $\square$
