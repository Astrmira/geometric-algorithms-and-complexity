# 864　单侧开缝后，行片交接与整宽扫描各自的改动

2026-12-19 · [English proof](#english) · [扩宽扫描](834_opposite_scans_on_padded_bands_before_restriction.md#main) · [中间](853_the_middle_layer_after_splitting_stacks_at_shared_stops.md#main) · [分档](854_a_fourth_log_charge_for_reading_across_wide_groups_of_columns.md#main) · [行片](855_horizontal_transfers_between_groups_of_different_widths.md#main) · [整图](856_column_pieces_and_residual_segments_after_grouping_columns.md#main) · [开缝](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main) · [读法](862_retention_with_variable_horizontal_and_vertical_search_lengths.md#main) · [端价](863_external_witnesses_across_one_full_group_in_the_old_surface.md#main)

<a id="main"></a>

## 1　费用与几何对象

用 860 的各段。单行段先留作中间部分。对长段间的完整红接触图选红反馈集 $F$。每道接触 $c$ 用 856 的 $A'(c),Q'(c),L'(c)$，现在只在**实际的子接触**上计。令
$$
                       M=M_\eta+\mathbb E\sum_{c\in F}L'(c).
$$

**定理 1。** 853 的中间、行权和余域估计均以 $O_\eta(M_\eta)$ 成立。855 式 (1)、(2) 及 856 式 (1) 的合计均为 $O_\eta(M)$，列片下部和全部上部插值的切割费用也为 $O_\eta(M)$。

<a id="lower"></a>

## 2　端角不在原选线表中时

**证明。** 先看中间。组内按段数二分的每张图在同一外墙上有两份实际端角，可能须从另一头读回。用 862 式 (2) 控制原边费，用 863 控制图权。这些图都是一组的完整原宽，无需跨出该组向外另找新端角。每档的指数和为 $O_\eta(M_\eta)$，节点数期望 $O(2^{-j}N)$。853 的归还、真行三次方及新余域估计由此保持。开层到达外侧时若恰在新子接触的端点，至少一岸段图已到真高度，严格穿越不可能。故 856 的严格出口判据仍然有效。

分片的组合规则按 855。配对在两段均延续时继续。被开红缝是整道子接触，端点在至少一岸的段端。仍有相同的行高总数、三段限制和端角重数。原来要求对岸供一个记录的地方，若对岸是新角，就按 863 估价。按 862 的秩读法与 863 式 (1) 得 855 式 (1) 的估计。这里在给定一只批次的一头时，另一角相距的秩是批次高度。

核对横向费用，以下均按段数构树。

1. 对 854 的公共带，两个极值同段时用 862 第 2 项。不同段时从第一极值沿公共蓝端读到第二极值段，所求端与起步折线之间的行区间在该段内。直接用 862 式 (1)，不要求第二极值是邻岸的原端。除了原来的 $\log(2+d(H_X))$，至多再付目标段的 $\log(2+a_D)$，计入该段价。最大公共图与改端的见证均按 863。由 860 式 (2) 及 854，立方和期望为 $O_\eta(M_\eta)$。
2. 对 855 中在最外侧和首段间行走的混合端列表，首段端或基边对岸的端是所求端。实际区间在目标段上，故仍有指定第一行。862 的横向读法另收目标段的 $\log(2+a_D)$。它跟随这份端角，逐档只用有界次，即使来自基边对岸也是如此。两端同墙时直接用 862 第 3 项。分档中关于 $\ell(P_A)$ 的计数仍按 855。
3. 对继承链 $D_I=P_l\cdots P_r$，$B_I$ 的单端路线用 863 式 (2)。$A_I$ 从 $d_{l-1}$ 读到 $u_r$，目标段含 $[d_{l-1},d_r]$。首项仍用 823 第 2 节。862 的额外段价按 $u_r$ 付，每档有界重。给同一基边的三图各补各的原组，863 的最后一式保证按原固定起点分摊。815–818 用的对端读法换成 862 第 2 项，其他仍按秩。临时图的几何追溯在实际宽度上不变。

故 855 的闭父体估计与 856 的列片下部成立。交段到访和真实行权只依赖刚才的中间估计、闭父体、终止图、子接触和三段计数，由 856 第 1 节得所需的 856 式 (1)。

<a id="upper"></a>

## 3　一次延长只多经过一只行段

对每个批次 $E$ 在横切前的原曲面上用 863 取 $E^+$。按原记录做 812、813 的两次起步，所需的删真面保持条件只对这两份原记录及其相关入射提出，原记录使用有界次。不以新端角充当 782 的原记录。按 834 定理 1 的红拆追溯，全部保持原宽的子区间图权最大值满足
$$
 B_E^*\le x_E+C\left(W_E^++\sqrt{h_E D_E}+D_E\right),
       \qquad D_E=\log(2+h_E)+Z_E ,
$$
其中 $Z_E$ 有可求和的指数矩，$W_E^+$ 是补宽矩形内各真行权的最大值。

在每条原行上把单行段各自留作一段，余下在 $F$ 处断开。由中间估计及 825，全部行段权平方和期望为 $O_\eta(M)$。每条森林行至多供三份批次的行。补入一个原组时，固定该行，在这个组内它属于唯一段，组内没有 $F$ 的开缝。故每一端至多多走到一个相邻行段。按行算，每份原行段至多由自身及左右紧邻各三份使用。柯西不等式给出 $\mathbb E\sum_E(W_E^+)^2=O_\eta(M)$。这样 834 的 $3/2$ 次矩估计和 814 插值给出所称上部费用。$\square$

此处开红缝的选择不改变原壁的真折线与读法。用新接触而非整面旧墙计费很重要，一面旧墙现在可以有多段分别决定是否打开。

<a id="english"></a>

## English proof

Use the pieces of 860. Set height-one pieces aside for the middle part, and choose a feedback set $F$ of full contacts between remaining pieces. Use the charges of 856 restricted to each actual subcontact. Put $M=M_\eta+\mathbb E\sum_{c\in F} L'(c)$.

**Theorem.** The middle, row and residual domain estimates of 853 hold with $O_\eta(M_\eta)$. The sums in (1), (2) of 855 and (1) of 856, the lower parts of the column pieces and all upper interpolations cost $O_\eta(M)$.

**Proof.** In the balanced tree within each group the graph of every interval has two actual corner records on the same outside wall, possibly recovered from the other side. Use (2) of 862 for the edge charge and 863 for the graph. These graphs use a full group width. Per scale the expected exponential sum is $O_\eta(M_\eta)$ and the expected count $O(2^{-j}N)$. Restoration, cubed row weights and the new residual estimate of 853 follow. A strict exit cannot occur at a new contact endpoint, since at least one piece graph reaches the true height there. Thus the strict crossing criterion of 856 remains valid.

The partition in 855 uses continuation wherever both pieces continue. Each opened red segment is a whole subcontact ending at a piece end on at least one side. This preserves the height count, three-interval property and corner multiplicities. At a new adjacent corner use 863. The rank read in 862 at the batch height and (1) of 863 give the estimate in (1) of 855.

For clarity, the horizontal reads change in three places.

1. In the common bands of 854 use item 2 of 862 when both extremes occur on one piece. For different pieces read from the first along the common blue end to the second. The interval up to the required end is inside the target. Use (1) of 862 directly. The additional term $\log(2+a_D)$ belongs to the target piece. Apply 863 to the graph and temporary changes. By (2) of 860 and 854 the expected cube sum is $O_\eta(M_\eta)$.
2. In mixed lists of 855 the required end is on the first piece or the other bank at the base, containing the list interval and first row. The additional target term follows this corner, of bounded multiplicity per scale even across the base. For a pair on the same wall use item 3 of 862. The counting of $\ell(P_A)$ in 855 is unchanged.
3. On a chain $D_I=P_l\cdots P_r$, read $B_I$ by (2) of 863. For $A_I$ read from $d_{l-1}$ to $u_r$, which contains $[d_{l-1},d_r]$. Use Section 2 of 823 for the first item. The extra price for $u_r$ is used a bounded number of times per scale. Extend the three comparison graphs at the base separately and use the last bound in 863 with a fixed reference. For 815–818 use item 2 of 862 at the opposite end and the rank reads elsewhere. Temporary transfers take place at actual width.

This proves the parent estimate of 855 and the lower descent of 856. Apply Section 1 of 856 for pair visits and row weights using the middle bound, closed parents, terminal graphs, subcontacts and three-interval property.

For each batch $E$ use 863 to obtain $E^+$ before cutting. Start 812 and 813 at the original records with their incidences, of bounded reuse. The new corners need no independent true-face retention hypothesis. By the restriction argument of 834,
$$
 B_E^*\le x_E+C(W_E^++\sqrt{h_ED_E}+D_E),
               \qquad D_E=\log(2+h_E)+Z_E
$$
with summable exponential moments for $Z_E$ and maximum true row weight $W_E^+$ in the extension.

Keep each height-one piece as one interval on its row and split the others at $F$. Squared interval weights sum to $O_\eta(M)$ in expectation by the middle estimate and 825. Each forest row provides at most three batch intervals. On a fixed row, the added group belongs to just one piece and has no internal separator in $F$. Hence the extension reaches at most one more row interval per side. Each interval is used at most three times from itself and three times from each immediate neighbor. Cauchy–Schwarz gives $\mathbb E\sum_E(W_E^+)^2=O_\eta(M)$. The $3/2$ moment of 834 and interpolation of 814 finish the proof. $\square$
