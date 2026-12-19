# 694　公共底线随组而变时，每条新行仍只须检查一份原边名单

2026-12-19 · [English proof](#english) · [父体切割](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) · [副本](631_the_middle_cutting_can_avoid_all_marked_triangles.md#copies) · [延伸的唯一性](638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#nested) · [有质量的读法](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#main) · [合批](693_only_one_turning_charge_per_stopping_block.md#main)

<a id="main"></a>

## 1　原边的指数矩带行数权重

在 693 的各节点记
$$
 Y_A=[V_A,U],\qquad
 u_A=\#\{i:\partial T_i\cap Y_A\ne\varnothing\},\qquad x_A=p u_A .
$$
取完整真上沿，所以 $Z_A\subseteq Y_A$。$\partial T_i$ 只计三条原边。这里 $A$ 是树节点，抽样中的常驻真面集合仍按 612 固定。

**定理 1。** 任何所取路径都满足
$$
                      \mathbb E\sum_A\ell_A e^{c x_A}=O(N).       \tag{1}
$$

**证明。** 以上半为例。任一新行 $y\in[d,t)$ 在本组恰以 $A$ 为其极大连续段。因为该行达到全部本节点列，内侧以外的第一块若仍在组中，早已在不高于 $d$ 处停止。故可逐新行照 675 第 3 节，从外线 $y+1$ 所在的普通真交段读到两端位置和两条红侧直线，由左端加报底线 $f$。两份记录的总质量期望为 $O(N)$。成功概率下界、区间重数、有序轴和确切读法的乘积概率上界全是该节的添行情形。即使本批有很多行，每次所报的是自己的外线。

两端记录未必直接报告 $t$。固定一份小样本读法和方向，枚举从 $f$ 出发、包含该行、以普通真折线为远端的候选矩形。使用 638 第 2 节同样的条件，要求无真原边、无真三面点，连续凹上沿从 $f$ 的内侧支撑起步，始终在固定真面上并在换面处取低者。实际矩形由 629 符合这些条件，删纯标记时真面不动。在公共开部真高度唯一，两道不同的候选终线若交叉就有三面点，所以所有候选按包含排序。较短四角图拼上余段真实上沿，仍为凹图且在较长矩形四角取真高度，故不低于较长四角图。于是所有候选 $Y$ 及其实际原边名单嵌套。

任取阈值 $s\ge1$。若存在实际成功读法且 $x_A\ge s$，则有一份**由小样本决定**的检验，即取 $p$ 倍原边名单大小至少为 $s$ 的第一个候选。它的名单不含标记，因为实际 $Y_A$ 落在 629 的各原列闭层内。给定小样本，这个必要事件概率至多 $e^{-s/4}$。名单已有真面或保留的纯标记时概率为零，其余用 674 的独立恢复。对一份确切读法只检验这一个候选，无须把所有可能的 $t$ 相加。

具体地，查找所经总质量超过 $k=e^{s/16}$ 的成功次数期望至多 $C\mathbb E M/k$，$M$ 为小表总质量。其余读法的质量积总和至多 $C k\mathbb E M$，按起点分别计两向。乘以上述概率并除以成功率下界，就得到 $O(Ne^{-c_0s})$ 的行数尾界。总行数期望 $O(N)$，下半反向，相加给出 (1)。$\square$

<a id="cost"></a>

## 2　还须估计相交对

对节点的严格层 $Z_A^\circ$，用开投影和严格高度定义，记 $I_A$ 为在其中有实际公共点的非真面无序对的权积和，$\mu_i=p+{\bf1}_{i\in L}$。令
$$
 \begin{aligned}
 L_j&=1+|a_{j+1}-a_j|+|b_{j+1}-b_j|,\qquad L_0=h_1,\\
 A_\rho&=\sum_{i:\rho\ \text{经过块 }i}\min(1,L_{i-1}/h_i),\\
 \mathcal R&=\sum_\rho (1+A_\rho)\log^2(2+A_\rho).
 \end{aligned}
$$
每条路径分别起算。

**推论 2。** 所取余层和中间部分合计的切割期望规模至多
$$
   O\left(N+\mathbb E\left[\mathcal E+\mathcal D+\mathcal R+
                                      \sum_A I_A\right]\right).    \tag{2}
$$
各开部不交，避开 $L$，各遇到至多 $1/p$ 张实际输入。$\mathcal E,\mathcal D$ 见 693。

**证明。** 对一条新行段，记它的闭真高度图权为 $w$。它至多是整条极大行图的权 $w_\rho$。给定大样本，一条行分成的段数期望至多 $1+C A_\rho$，因为每多一段要在该行上多一道组边界，应用 673。由 630 和
$$
           (1+a)b^2\le C_c\big((1+a)\log^2(2+a)+e^{cb}\big)
$$
得 $\mathbb E\sum_{\text{新行段}}w^2=O(N+\mathbb E\mathcal R)$。每个新行段只接入一次。

记 $B_A=\omega(V_A^-)+\sum_{\text{本批新行段}}w$，根的第一项为零。每个父体有 $O(1+\ell_A)$ 个面和顶点。进入开部的实际标签总权至多 $x_A+B_A$。确实有边进入的标签无标记，没有边进入时，从实际内点在下图片内向一个满足 $g_i\ge V_A$ 的角走，该角在 $H_A$ 上，至迟到角遇到旧图。这里取四角图的原三角片，不能用裁剪后任意新增的角替换。截面顶点数的加权和为 $O(x_A+B_A)$，因为除常数个面外，所有面按所遇到的新行图计。

按 631 第 4 节及 592 式 (3) 在这至多两只凸父体中切割。三重交和全局费用合计期望 $O(N)$，同一实际相交对在本节点开父体内至多计两次。其余费用与 638 第 4 节相同，至多
$$
          C\big[1+\ell_A+B_A+x_A(1+\ell_A+B_A)+x_A^2+x_A^3\big].
$$
将 $x_A B_A$ 对各加项分别用平方和，所得 $(1+\ell_A)x_A^2$ 可由 (1) 支付。新行用上段估计，其余图及常面数操作用 693 式 (1) 与 635 的局部平面切割。加上 631 的中间部分即得 (2)。$\square$

本篇没有把 $\ell_A$ 乘在停止列的价格上。相交对若在同一条实际交段上经过多批，还要单独控制这些到访。

<a id="english"></a>

## English proof

For each node of Note 693 set $Y_A=[V_A,U]\supseteq Z_A$, let $u_A$ count labels with an original edge meeting $Y_A$ and put $x_A=p u_A$. Then
$$
                         \mathbb E\sum_A\ell_A e^{c x_A}=O(N).
$$

For the upper sweep, each new row $y\in[d,t)$ runs across the whole node. The next block on either side within the group has stopped at or below $d$, so the node is precisely the maximal segment for this row in its group. Read on the ordinary true intersection containing its outer fold $y+1$. The two records of Note 675, Section 3, give its endpoints and both red lines and the left record reports the base $f$. The table mass has expectation $O(N)$. The uniform success probability, bounded lookup multiplicity and product bound on expected reuse of each exact reading are those for a single added row in that note.

The end $t$ need not be specified. Given a small-sample reading and orientation, enumerate candidate rectangles from $f$ containing this row and ending on an ordinary true fold. As in Note 638, Section 2, require a continuous concave true roof starting with the inward support at $f$, switching to the lower face at ties and meeting no true original edge or true triple point. The actual rectangle qualifies by Note 629, and thinning ghosts preserves true faces. The height is unique on common interiors and distinct terminal lines cannot cross without a triple point. Hence candidates are ordered by inclusion. The shorter four-corner graph, continued by the true roof, is concave and attains true height at the larger corners. Thus it dominates the larger graph. The regions $Y$ and their edge lists are nested.

For $s\ge1$ a successful reading with $x_A\ge s$ requires the first candidate with scaled list size at least $s$ to have no marked label on its edge list. Indeed the actual larger region avoids marked edges by Note 629. This single test is specified by the smaller sample, with conditional probability at most $e^{-s/4}$ by the independent restoration of Note 674. An already marked entry makes success impossible. With table mass $M$ and $k=e^{s/16}$, the expected number of successes whose lookup interval has mass above $k$ is at most $C\mathbb E M/k$. All other products of record masses sum to at most $Ck M$ by considering both directions from each start. Multiply the latter bound by the test probability, take expectations and divide by the uniform success probability. This gives the row tail $O(Ne^{-c_0s})$. Use the reverse direction below and the expected total $O(N)$ of new rows.

Let $I_A$ count with product weights $\mu_i=p+{\bf1}_{i\in L}$ the intersecting nonreal pairs with an actual common point in the strict layer over the open projection. Put
$$
 L_j=1+|a_{j+1}-a_j|+|b_{j+1}-b_j|,\qquad L_0=h_1,\qquad
 A_\rho=\sum_{i:\rho\ \mathrm{visits}\ i}\min(1,L_{i-1}/h_i),
 \qquad\mathcal R=\sum_\rho(1+A_\rho)\log^2(2+A_\rho).
$$
Restart the numbering on each path. Together with the middle, these residual layers admit a cutting of expected size
$$
 O\left(N+\mathbb E\left[\mathcal E+\mathcal D+\mathcal R+\sum_A I_A\right]\right)
$$
with disjoint interiors avoiding $L$ and meeting at most $1/p$ inputs each. Use $\mathcal E,\mathcal D$ of Note 693.

Indeed each new row graph has weight $w$ bounded by that of its full maximal row, whose exponential moments sum by Note 630. Given the large sample, the expected number of segments on each row is at most $1+C A_\rho$ by the boundary probabilities of Note 673. Applying
$(1+a)b^2\le C_c((1+a)\log^2(2+a)+e^{cb})$
gives $\mathbb E\sum w^2=O(N+\mathbb E\mathcal R)$.

Write $B_A=\omega(V_A^-)+\sum w$ over the new rows, with zero incoming term at the root. Each convex parent has $O(1+\ell_A)$ faces and vertices. Actual labels entering its interior have weight at most $x_A+B_A$. A label with an edge entering is unmarked. Otherwise go from an actual interior point toward a corner of the original lower triangular facet with $g_i\ge V_A$ there. That corner is on $H_A$, so the label reaches the old graph. The weighted section vertex count is $O(x_A+B_A)$ since all but constantly many faces come from new row graphs. Use Note 631, Section 4, and Note 592, equation (3). Global and triple costs have expectation $O(N)$ and a pair is counted at most twice in the open parents of a node. The remaining local cost, as in Note 638, is at most
$$
 C[1+\ell_A+B_A+x_A(1+\ell_A+B_A)+x_A^2+x_A^3].
$$
Apply the sum of squares to each product in $x_A B_A$. The weighted exponential estimate pays for $(1+\ell_A)x_A^2$. Use the new row estimate, Note 693 for the other graphs, Note 635 for the bounded-facet operations and Note 631 for the middle. This proves the claim.
