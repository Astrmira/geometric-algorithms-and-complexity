# 872　按组数从未对齐端截短后的三维切割判据

2026-12-19 · [English proof](#english) · [实际过缝](856_column_pieces_and_residual_segments_after_grouping_columns.md#main) · [按图选边](857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#rank) · [变长分片](864_transfers_and_scans_after_one_sided_horizontal_cuts.md#main) · [路径](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#paths) · [选线](869_walking_whole_groups_from_unaligned_ends_of_original_blue_contacts.md#main) · [费用](870_reading_a_group_cut_from_the_first_row_or_an_exposed_side.md#main) · [恢复](871_restoring_columns_in_order_of_the_nearest_unaligned_end.md#sum)

<a id="main"></a>

## 1　按实际子接触收费

对 782 的一般位置三维抽样取固定正整数 $S$ 和 $0<\eta\le1$。令 $N=r^2+m(r/n)^3$。在两端的原长列曲面上按 869 的规则选线，记 870 的费用为
$$
                  M=N+\mathbb E\sum_{(G,t)}(1+W_{G,t})^\eta .
$$
去单行段，在其余长段的完整红子接触图上任取反馈集 $F$。用新余域和实际子接触，按 856、864 计真屋面和交段费用 $L'(c)=A'(c)+Q'(c)$。

**定理 1。** 手册第 7 问的三维切割数至多
$$
                    \boxed{O_{S,\eta}\left(
                       M+\mathbb E\sum_{c\in F} L'(c)\right).}    \tag{1}
$$
若所有从相反侧进出每个内点的简单路径各至多遇 $k$ 道切口，也允许在给定原表和开蓝缝后按条件期望满足，则 (1) 可换为 $O_{S,\eta}((1+k)M)$。

**证明。** 先在同一原组的选线处分段。段数期望 $O_S(N)$。每次只在两面外墙各多至多一道子接触。按段计一列，单行段删除时只多露至多两面。两岸都继续的配对仍连续，因此 855、864 中的森林分片、每行至多三份和端角重数仍适用。871 负责原列的恢复、中间费用、切后真实行及余域。尤其，余域中的严格出边点不能在水平切口的端点，因该处至少一岸已达到真高度。

下部计费使用 864 第 2 节。逐项替换如下。

* 共同带的两极值、混合端列表和继承链的远端均从已知横线朝指定第一行读。870 引理 1 提供这一读法。同墙的批次两角、对端短秩及改端时的三图分摊由 870 推论 2 给出。不要求离开实际段去读一个未指定的目标。
* 854 的分档仍按段数。由 $\mathbb E\sum_D a_D^\eta=O_S(M)$，每段宽度对数四次方可求和，目标段的附加对数可入端价。故 855 的闭父体和 815–818 的列片下部沿用 864 的估计。856 的交段到访计数只需这些量、实际子接触和中间估计。

对上部，给每批次 $E$ 按 869 引理 3 的实际需要在旧曲面补宽。只从所选两份**原**记录起步。两记录的联合保持按 782，使用重数 $O(1+S)$。834、864 的扫描与红拆仍给出
$$
 B_E^*\le x_E+C\big(W_E^++\sqrt{h_E D_E}+D_E\big),\qquad
                        D_E=\log(2+h_E)+Z_E .
$$
$W_E^+$ 为补宽后真行权的最大值。为核对这一项，在每一原行上把单行段单独列出，余下沿 $F$ 分行。每次向一侧至多补 $S$ 组，在固定一行上每组只含一段，内部没有红切口，因而至多增加 $S$ 个相邻行段。每个行段至多由本身和左右各 $S$ 个行段的批次使用，每个至多三次。由柯西不等式、871 和 825 得
$$
                  \mathbb E\sum_E(W_E^+)^2
                 =O_S\left(M+\mathbb E\sum_{c\in F}L'(c)\right).
$$
此式的常数也允许依赖 $\eta$。与下部合并，由 826 和 814 在实际宽度内插值。

按 865，接 871 的降面及 631 的原中间部分，满维体按 635 第 4 节和 814 处理。开内部互不相交、避开 $L$，每只至多遇 $n/r$ 个实际标签，按普通竖线下降取闭覆盖。总量取一次不超过期望的实现。外部与极限按 151，条件性界传至退化情形要求沿所用一般位置扰动一致成立。最后按 865 推论 2 对实际行和交段作条件求和即得路径结论。$\square$

<a id="rank"></a>

## 2　在原行图上做一次删除

对一条原蓝接触 $b$ 记 $u_b\in\{0,1,2\}$ 为未对齐端数，$h_b$ 为整组数。在原行多重图中删去
$$
                               h_b\le S u_b                      \tag{2}
$$
的边，保留其余边。若各余分支的环秩至多为 $k$，定理 1 的路径结论成立。

**证明。** 先保留单行段。在每条蓝接触上，未打开的部分为空或为一段，非空恰在 $h_b>S u_b$ 时。红配对未变，故原行未断开，不同蓝接触也不能因删除配对而相连。于是行图正是 (2) 所得图。按 835 第 3 节在各分支数原格、相配单位和四个配对齐全的接头，行图与段列图有相同的环秩。这里可把各段内的原列恢复出来数，再收缩沿整侧相配的连续串，组内相邻列间恰有一条整高接触。除去单行段只在段列图中删点和入射边。故在各长段分支留一棵生成树就至多开 $k$ 道红缝。$\square$

当 $d_G$ 很大而同组被许多来源反复经过时，(2) 本身没有给出 $M=O(N)$。定理 1 只将由外露长度产生的费用无条件并入了 $N$。

<a id="english"></a>

## English proof

For fixed positive integer $S$ and $0<\eta\le1$ use 869 and 870 on both surfaces of the general-position sampling of 782. With $N=r^2+m(r/n)^3$, put $M=N+\mathbb E\sum_{(G,t)}(1+W_{G,t})^\eta$. Choose any feedback set $F$ of the red subcontacts of long pieces. With the actual row and pair charges of 856 and 864 the cutting size is bounded by (1). A conditional expected bound of $k$ selected contacts per simple path entering and leaving intermediate pieces on opposite sides suffices for $O_{S,\eta}((1+k)M)$.

The expected piece count is $O_S(N)$. Each group cut makes at most one additional contact on each side. Deleting a singleton exposes at most two more units. Continuing matches, the forest decomposition, the three-use bound per row and corner multiplicities are as in 855 and 864. Use 871 for the middle, actual rows and residual segments. At a new contact endpoint one bank has reached the roof, precluding strict passage.

For common bands, mixed lists and inherited chains the target is reached along a known fold with a specified first row. Use 870 for those reads, the same-wall estimate, short ranks from the opposite end and the three-graph sharing bound. The expected sum of $a_D^\eta$ pays fourth logarithms of widths in 854 and allows the extra target logarithm in the corner price. This supplies all replacements in section 2 of 864, including the lower part of 815–818. The visit proof of 856 uses only these charges, the middle and the actual subcontacts.

Pad each batch on the original surface as in 869. Run 834 with the two original records retained by 782, each used $O(1+S)$ times. This gives the displayed scan bound in section 1 with the maximum padded row weight $W_E^+$. Split original rows at $F$ and keep each singleton separately. On a fixed row any added group contains just one piece and no internal cut. At most $S$ additional row pieces are encountered per side. Each row piece can be used by batches on itself and its $S$ nearest neighbors on each side, at most three per starting piece. Cauchy–Schwarz, 871 and 825 give the stated squared sum. Apply 826 and 814 at actual width.

Finish by 865 with the descent of 871 and the middle of 631, using 635 and 814 on full-dimensional bodies. Interiors are disjoint, avoid $L$ and meet at most $n/r$ actual labels each. Descent on generic verticals gives closed coverage. Choose a realization within the expectation and use 151 for exterior and limits, with uniform bounds along any perturbations. Sum conditionally over the paths of 865 to obtain the path criterion.

In the original row multigraph delete a blue edge exactly when its number of whole groups $h_b$ is at most $S$ times its number $u_b$ of unaligned ends. Indeed the remaining portion is empty precisely then and otherwise connected. Before singleton deletion the rows are unchanged. The cell and four-incidence count of 835 gives the same component ranks for the row and piece graphs, contracting the full contacts inside each group. Removing singleton vertices cannot increase the component ranks. Thus a rank bound $k$ per surviving row component suffices by keeping a spanning tree per long-piece component. This rank test alone does not control $M$ when many sources traverse the same wide group.
