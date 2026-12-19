# 853　列组内的蓝并与归还原列不按被打开的小边总数收费

2026-12-19 · [English proof](#english) · [高度](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [中间](631_the_middle_cutting_can_avoid_all_marked_triangles.md#main) · [余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs) · [归列](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [行权](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#main) · [组与段](851_opening_a_blue_contact_between_two_original_stops.md#main) · [同墙](852_both_endpoint_records_on_either_outer_wall_of_a_stack.md#main)

<a id="main"></a>

## 1　先说明下部要归还什么

取 851 的任意 $B$。每只段 $D$ 是原列上的完整矩形，$V_D$ 是它的四角上壳。单行段的 $V_D$ 就是真屋面。沿每组将各段 $V_D$ 依行序蓝并到整组图 $V_G$，再按 635 从 $V_G$ 红拆到所有原列图 $b$。这些步骤在实际取体时接在各长段的上部处理之后。

**引理 1。** 计所有这些操作的常面数闭凸父体 $P_0$，并加上所有 $V_D$ 的仿射片作零厚度父体。非真标签实际闭接触权满足
$$
                   \mathbb E\sum_{P_0}(1+\omega(P_0))^3=O(N).      \tag{1}
$$
这一项与 $\sum_{b\in B}|b|$ 的大小无关。

**证明。** 归还各原列直接用 635，原组是整高相配的互不相交列串。对组内蓝并，按实际段数平衡二分。每个节点的两个端在**同一头外墙**都有 851 的原见证。按节点段数在 $[2^j,2^{j+1})$ 中分档，同档在本岸每条原墙侧上覆盖重数有界。两端价也有界重，因为同一墙角的入射有界。由 852 引理 1 及 710，节点原边费与四角图权的指数和逐档有期望 $O(N)$。

每档节点数期望 $O(2^{-j}N)$，由 851 的段数和二分得。故将指数减半，按柯西不等式逐档求和有界。每次蓝并的闭层在母区间的 $[V,U]$ 中，依 629 式 (3) 付两个孩子的图及母区间的原边费。每节点只参加常数次。叶子含单行段，亦得 (1)。$\square$

<a id="remain"></a>

## 2　新中间部分与行、交线

把 (1) 的父体并入 631 的中间闭集，记余域为 $\Omega'_R$。在长段内按每一道新列界取各岸自己的闭层，各段的待取部分恰在 $V_D$ 与 $U$ 之间。取体时用 635 第 4 节和 (1) 处理中间新加的满维部分，631 仍负责原体。

**引理 2。** 删去单行段后的每条极大行取真实屋面权，记为 $\omega(\rho')$。有
$$
          \mathbb E\sum_{\rho'}(1+\omega(\rho')^3)=O(N).
$$
632 的实际相交对在 $\Omega'_R$ 中的连通段加权总数仍有期望 $O(N)$。

**证明。** 原行只在被删部分附近断开。将各被删单行段也单列，每个新红端都邻接这样一段，切口处的真屋面线段是其 $V_D$ 的边。用 825 的区间恒等式，把有序二元组换成有序三元组并允许重复。三个非空命中区间的公共部分仍为整数区间或空集。用原行的 630 和 (1) 得第一项，同时也控制平方和。对每对实际三角形，删一只凸父体使交线至多多断一次，权积按 $\omega(P_0)^2$ 支付。用 632 与 (1) 得第二项。

为核实余域，在每个原列投影内，蓝并再红拆从 $V_D$ 降到原列图。每一步的厚度非负，逐一般竖线首尾相接。在本岸的外红侧上，$V_D$ 是该段两真端角的直弦。邻格原中间凸体的下沿在这两端不高于真高度，整段不高于直弦，因对岸整排覆盖此侧。新增层不降低邻岸的中间上沿。内侧若在同组的原红分隔上，$V_D$ 由 629 同时不低于两条原列图。上下两端的新增层仍在各自原闭层内。故开层包含及 824 的严格过墙判据可对组间外侧使用。$\square$

这里不在一只单行段的宽度内逐个删原单位。它的整个真屋面只有一片。

<a id="english"></a>

## English proof

Each piece $D$ in 851 has its four-corner graph $V_D$, equal to the true roof for a height-one piece. Merge these graphs in row order within each group, reaching $V_G$. Then split $V_G$ to the original column graphs by 635. In the descent these operations follow the treatment above $V_D$.

**Lemma 1.** For the closed convex parents of bounded complexity in these operations, including the affine faces of all $V_D$ as zero-thickness parents, the expected sum of $(1+\omega(P_0))^3$ is $O(N)$ independently of the total length opened.

The red splits are exactly 635 on disjoint full groups. Balance the blue merges by piece count. Each node has both original end witnesses on the same outer wall by 851. At fixed dyadic piece count, overlap on any one original wall side and use of any end record are bounded. Apply 852 and 710 for an expected exponential sum $O(N)$ per scale for edge charges and graph weights. The expected node count at scale $j$ is $O(2^{-j}N)$, so halve the exponent and sum by Cauchy–Schwarz. Each merge lies in the parent layer and costs at most its edge charge and the child graph weights by (3) of 629. Each node contributes a bounded number of times. Include all leaves. $\square$

**Lemma 2.** Add the closed parents to the original middle part and call the remaining domain $\Omega'_R$. After deleting height-one pieces, the expected sum of one plus the cubed roof weight over remaining maximal rows is $O(N)$. The weighted count of residual pair segments in $\Omega'_R$ is also $O(N)$ in expectation.

Indeed split each original row at the ends of deleted pieces. Each new separator on the roof is an edge of a deleted graph. Use 825 with ordered triples allowing repetitions, since three integer intervals again have empty or interval intersection. Apply 630 and Lemma 1. This also controls the squares. Each convex parent cuts an actual pair segment at most once more, with product weight covered by the squared parent weight. Use 632 and Lemma 1.

Along each generic vertical the steps fill exactly from $V_D$ down to the original column graph. On an exterior side of a piece, $V_D$ is the chord of its two true ends. The opposite run covers this whole side. The lower boundary of the opposite original middle body is convex below those ends and hence below the chord. The added layers never lower its upper boundary. At an internal original separator, 629 puts $V_D$ above both original column graphs. The two roof orientations stay within their respective original layers. Thus the open layers are in the residual domain, and the strict crossing argument of 824 applies on intergroup sides. $\square$

Use Section 4 of 635 below the new graphs on the full-dimensional parents and 631 for the original middle part. A height-one piece contributes its single roof face irrespective of width.
