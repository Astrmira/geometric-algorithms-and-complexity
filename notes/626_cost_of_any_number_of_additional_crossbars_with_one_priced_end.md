# 626　每根新增横线只从一端计费，同一排可以加任意多根

2026-12-18 · [English proof](#english) · [四角上壳](621_extreme_fold_chords_survive_parallel_subdivision.md#hull) · [原名单](623_exponential_cost_for_the_hull_of_all_outer_chords.md#main) · [公共段的两端](624_transverse_sections_left_after_raising_the_outer_chords.md#proof) · [凸父格费用](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local)

<a id="main"></a>

## 1　只用一端的整列

仍用 623 的 $\mathcal Q^*$ 和 $I_Q$，写 $s_Q=|I_Q|$，$u_Q$ 为原边进入 $Q^\circ$ 的标签数。每格有常数排。逐排任取若干内部真折线，记全格所取为 $F_Q$，$k_Q=|F_Q|$。对 $f\in F_Q$ 任选其两端之一 $a_f$。把 $f$ 的两个真实高度点加入 $K_Q^+$ 取凸包，所有根同时加，所得为 $P_Q$。只取本端的点，上下两端可各自另选。将 621 引理 3 用在选中横线之间，$P_Q$ 在逐小排上仍恰为四角壳。

只对进入 $Q^\circ$ 而没有原边进入的标签作下列两个计数。

* $d_f$ 为实际三角形在 $a_f$ 的投影位置接触 $Q$ 整列的数目。
* $t_f$ 为实际三角形接触 $f$ 这条闭真交段的数目。

置 $z_f=d_f+t_f$。设 $\tau(P_Q)$ 为仅切该闭凸体、每格开冲突至多 $1/p$ 的四面体数的最小值，略去非满维。以下 $O$ 常数绝对。

**定理 1。** 下式逐份样本、逐份附加选择成立。以 $M_R$ 计原输入真实三元组中至少一张入 $R$ 的数目。则
$$
 \begin{aligned}
 \sum_Q \tau(P_Q) = O\Big(&r^2+mp^3+p^2 M_R\\
  &+\sum_Q\Big((1+p s_Q)^3
       +k_Q(1+p u_Q)^2
       +\sum_{f\in F_Q}(1+p z_f)^2\Big)\Big).                   \tag{1}
 \end{aligned}
$$
在 620 的抽样下，$\mathbb E p^2 M_R=O(mp^3)$。最后一和中 $t_f$ 可另以 $O(N)$ 的总期望支付，$N=r^2+mp^3$，只需 $\mathbb E\sum k_Q=O(N)$。因此足够有
$$
       \mathbb E\sum_Q\sum_{f\in F_Q}
                   \big((1+p u_Q)^2+(1+p d_f)^2\big)=O(N).    \tag{2}
$$
即使同一只格上添了很多横线，也不需要逐根重复付 $p s_Q$。第二个端点的整列可以很重。

<a id="pairs"></a>

## 2　最要紧的是一张原名单与一张余项的相交

本节只计原边不进 $Q^\circ$ 的完整平面截面。以上方一排为例，记侧边为 $L_1,L_2$。为避免混淆，称 $I_Q$ 中的标签为旧项，进入 $P_Q^\circ$ 的未列标签为新项。新项都是 624 的余项。新项 $g$ 分在这排，在两个终端上都严格高于真实高度。令
$$
        J_g=\{f\in F_Q\text{ 在本排}:
                       h_g\le U_Q \text{ 在 } f \text{ 上某处成立}\}.
$$
此集非空。若在各条选中横线均严格偏高，则在每小排的全部四角均偏高，也就高于整个新上壳。更局部地，对任何投影点处进入 $P_Q^\circ$ 的 $g$，该点所在小排至少一个端属于 $J_g$。在位于横线上时可直接用该横线。

对每根 $f$，包含它的 $J_g$ 至多 $z_f$ 份。若有等号就给 $t_f$，若整条 $f$ 上严格偏低，就在任选的那一端给 $d_f$，因为 $h_g$ 在原角列凸包之上，故也在真实下界之上。$J_g$ 在次序上连续，由 $\{h_g\le U_Q\}$ 的凸性即得。于是新项数至多 $\sum_f z_f$。两个新项相交于 $P_Q^\circ$，必在同一小排的两端中各有一项 $J$ 命中。因此新新对至多 $O(\sum_f z_f^2)$，用相邻两项的平方和即可。

现在计旧项 $i$ 与新项 $g$ 相交于 $P_Q^\circ$ 的情形。沿两者在**整个** $Q^\circ$ 内的公共段走到两端。若一端在真面上，给一次含 $R$ 的真实三重交。沿用 624 的局部重数证明，全部格合计 $O(M_R)$ 次。否则两端必分在 $L_1,L_2$ 上。事实上由 $g$ 单方面已知公共段全在这一排，不达终端，不达另一端的屋面。完整平面截面排除了格内停止。

对每个旧项 $i$，在 $L_\nu$ 上取闭区间
$$
            D_{i,\nu}=\{x\in L_\nu:
                           L_Q(x)\le h_i(x)\le U_Q(x)\}.
$$
它是区间，因为 $Q$ 凸。上述公共段的两端给出这两个区间与 $g$ 实际截面的接点。取 $J_g$ 中一根 $f$，可以按固定次序取第一根。若所选端 $a_f\in L_\nu$ 在 $D_{i,\nu}$，则 $i$ 计入 $d_f$，此类至多 $\sum_f d_f z_f$ 对。

若 $a_f\notin D_{i,\nu}$，从它沿 $L_\nu$ 到公共段的这一侧端点，中途必经过 $D_{i,\nu}$ 的一个端点 $x$。把 $x$ 所在小排的两条端线记给 $i$，若 $x$ 本在一条线上可取其相邻两小排。两侧共至多常数条，忽略原终端。**其中至少一条在 $J_g$ 内。** 若 $f$ 本身就在所记端线中即已成立。否则从 $f$ 上的 $h_g\le U_Q$ 见证点，在 $\{h_g\le U_Q\}$ 内连直段到公共段的这一侧端点。它必须横过所记小排靠近 $f$ 的端线，因为排内各横线依次分隔两端。这条线便在 $J_g$ 中。此处无需 $g$ 在两侧的正号区间相同。

记 $c_f$ 为因旧区间端点把 $f$ 记下的旧项数。全格只有常数排，故 $\sum_f c_f=O(s_Q)$。余下混合对至多
$$
                \sum_f c_f z_f=O(s_Q^2+\sum_f z_f^2).
$$
旧旧对另付 $s_Q^2$。这就是 (1) 中免去 $s_Q\sum_f z_f$ 的原因。

<a id="vertices"></a>

## 3　一个平面经过很多小排时的真实顶点数

只看进入开凸体 $P_Q^\circ$ 的截面。若有原边进入 $Q^\circ$，按 $O(1+k_Q)$ 个顶点估计即可。对完整截面 $i$，有
$$
       v(T_i\cap P_Q)\le C\big(1+\#\{f\in F_Q:T_i\cap f\ne\varnothing\}\big).
                                                                  \tag{3}
$$
更强地，截面所遇的父体面数也有此界，包括接触。

确实，竖直侧面和特殊片只有常数张。一排的每个小排最多两张仿射上壳片。若 $h_i$ 在其四角严格同号偏离上壳，就不遇该小排的上壳。其余情形，或者在某条端线上有等号，或者沿某一侧的前后两角有异号。前者在真折线或原终端上，计一次实际接触，顶多供两个小排使用。后者在该侧沿 $U_Q-h_i$ 有变号。由凹性，严格异号的相邻对最多两次。若端线上恒等，也已由该端线的接触计入。下方对称。完整截面保证支撑与 $Q$ 的交都在实际三角形上，证明 (3)。每个平面截凸体所得多边形的边数不超过被遇到的面数。

<a id="cut"></a>

## 4　应用局部切割

记 $w$ 为进入 $P_Q^\circ$ 的标签数，$I$ 为在那里实际相交的对数，$k=k_Q,u=u_Q,s=s_Q$。有
$$
        w\le s+\sum_f z_f .
$$
有原边进入 $Q^\circ$ 的对至多 $uw$。合并第 2 节，$p^2 I$ 除了实际三重交项外，由
$$
        O\left((ps)^2 + \sum_f(pz_f)^2 + p^2u w\right)
$$
支付。凸体有 $O(1+k)$ 个顶点和面。由第 3 节，所有截面顶点数乘 $p$ 至多
$$
      O\left(p w + p\sum_f t_f+p u(1+k)\right).
$$

在 [592 式 (3)](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) 的局部证明中取这些内点不交的凸体。未覆盖的部分不需参与此步，按 [188 第 2 节](188_unbroken_traces_across_convex_cells.md#vertices) 只对所用开凸体计数。每格进入的原边至多 $3u$ 条，每条的竖直截面边数 $O(1+k)$，所见实际截段至多 $w$，有内端的短段至多 $3u$，其相交对至多 $O(u^2)$。故另外只须
$$
                  O\big(pu(1+k)+p^2uw+(pu)^2+(pu)^3\big).
$$
同一方向可能与旧格退化时，可以在每个 $P_Q$ 内略向内移动各面并取一般位置，最后取极限。未入原开凸体的输入不新增，原来没有碰到某闭面的截面在足够小扰动后也不碰相应面，由 (3) 的接触版本仍有同界。每个内框的面数不增，三维欧拉公式控制顶点数。实际三重交和只用到至多两个标签的内部顶点按开体不交合计。由 $u\le s$ 和
$$
            p^2 u\sum_f z_f\le
                      \tfrac12\big(k(pu)^2+\sum_f(pz_f)^2\big)
$$
得 (1)。

最后，沿真面交段用 [615 式 (3)](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge)。每根新增横线开部没有第三张真面横穿，局部重数有界，故
$$
           \mathbb E\sum_{Q,f}(p t_f)^2=O(N+\mathbb E\sum_Q k_Q).
$$
用 (2) 和 623 即得目标期望。$\square$

<a id="english"></a>

## English proof

Use 623 with $s_Q=|I_Q|$ and $u_Q$ the number of labels having an edge in the open cell. In the chains of a cell select any set $F_Q$ of internal true folds, $k_Q=|F_Q|$. Enlarge $K_Q^+$ by the two actual endpoints of every selected fold and take one convex hull $P_Q$. Only the heights on the chosen roof are used. By 621 the new boundary is the four-corner hull in each smaller chain between successive chosen crossbars.

For each $f$ choose **one** endpoint $a_f$. Among labels entering the open cell without an edge entering it, let $d_f$ count triangles meeting the entire closed fiber there in the sense of nonempty intersection, and $t_f$ count triangles meeting the closed spatial chord $f$. Put $z_f=d_f+t_f$. Let $M_R$ count original triples with a real member.

**Theorem.** For each realization and all these choices, omitting hulls of dimension less than three, the cost at conflict budget $1/p$ satisfies
$$
  \sum_Q\tau(P_Q)=O\left(r^2+mp^3+p^2M_R+
       \sum_Q\left((1+ps_Q)^3+k_Q(1+pu_Q)^2+
                         \sum_{f\in F_Q}(1+pz_f)^2\right)\right).
$$
Consequently it suffices for the target expected budget $O(N)$ to have
$$
  \mathbb E\sum_{Q,f}\big((1+p u_Q)^2+(1+p d_f)^2\big)=O(N).
$$

**Pair count.** Start with complete sections, those without an edge in the open $Q$. Call listed labels old and unlisted labels entering $P_Q^\circ$ new. Work on one upper chain with lateral sides $L_1,L_2$. For each new label $g$ there let $J_g$ consist of the selected bars on which $h_g\le U_Q$ somewhere. Its height is strictly above the terminal edges. At any point where this section enters the open hull, one of the two bars of the corresponding smaller chain must be in $J_g$ by affine comparison at the four corners. Thus $J_g$ is nonempty. The region $\{h_g\le U_Q\}$ is convex, so the indices are consecutive. At most $z_f$ sets contain $f$: equality gives an actual meeting with the fold, and strict inequality throughout puts the section on the fiber of either endpoint above the original hull. Hence there are at most $\sum_f z_f$ new sections and $O(\sum_f z_f^2)$ new-new pairs meeting the open hull by adjacent squares.

Consider a complete old section $i$ meeting $g$ in the open hull. Follow their common segment in the **whole** cell. An end on a true face costs a triple involving $R$, for a total $O(M_R)$ by the same bounded local multiplicity as in 624. Otherwise the two ends lie one on each lateral side: the new section alone confines the entire segment to this chain away from its terminal bars, and completeness rules out stopping in the open cell.

On each lateral side take the closed interval
$$
                  D_{i,\nu}=\{x\in L_\nu:L_Q(x)\le h_i(x)\le U_Q(x)\}.
$$
These are intervals by convexity and contain the respective ends. Take any $f\in J_g$. If its designated endpoint on $L_\nu$ lies in $D_{i,\nu}$, charge the pair to $d_f z_f$. Otherwise the side segment from that endpoint to the common segment's end on $L_\nu$ passes an endpoint $x$ of $D_{i,\nu}$. Record for $i$ the bars bounding the smaller chain containing $x$, using both adjacent chains at a bar and omitting the original terminals. At least one recorded bar lies in $J_g$. This holds directly if $f$ is recorded. Otherwise connect a witness on $f$ to the end of the common segment in the convex set $\{h_g\le U_Q\}$. This path crosses the nearer bounding bar of the recorded smaller chain. In particular the claim does not require synchronized signs on opposite sides.

Each old label records boundedly many bars in all chains. If $c_f$ is its multiplicity at $f$, then $\sum_f c_f=O(s_Q)$. The remaining mixed pairs cost at most $\sum_f c_f z_f=O(s_Q^2+\sum_f z_f^2)$. Old-old pairs cost at most $s_Q^2$.

**Section complexity.** A complete section entering the open hull meets at most
$$
                     O(1+\#\{f\in F_Q:T_i\cap f\ne\varnothing\})
$$
facets of the hull, counting contacts. The vertical facets and special pieces are bounded in number. A smaller chain has at most two upper patches. To meet them the section cannot have one strict sign at all four corners. It therefore hits a bounding bar or has opposite signs at consecutive corners on one lateral side. Each selected bar serves at most twice. On a lateral side the concave difference $U_Q-h_i$ has at most two strict sign transitions. Repeat on the lower roof. Completeness ensures plane contacts in the cell are actual contacts. This bounds the vertices of the section as well. For each label with an edge entering $Q^\circ$ use $O(1+k_Q)$ instead.

**Cutting.** Write $s,u,k$ for the three cell parameters and $w,I$ for the number of triangles entering and pairs meeting in $P_Q^\circ$. We have $w\le s+\sum_f z_f$. Pairs using a label with an edge in $Q^\circ$ cost at most $uw$. Apart from actual triples the weighted pair cost is $O((ps)^2+\sum_f(pz_f)^2+p^2uw)$. The sum of section vertices times $p$ costs $O(pw+p\sum_f t_f+pu(1+k))$.

Apply the local estimate of 592, equation (3), using the disjoint interiors as in 188, Section 2. Only these bodies need to be cut. At most $3u$ edges enter a hull, with $O(1+k)$ sides per vertical section, at most $w$ input traces, at most $3u$ short traces with interior endpoints and $O(u^2)$ short pairs. This adds $O(pu(1+k)+p^2uw+(pu)^2+(pu)^3)$. For degeneracies first move the facets slightly inwards to generic position and take limits. The number of facets does not increase, and a section disjoint from a closed facet stays disjoint from its small perturbation. The contact bound above thus suffices. Euler's formula controls the new vertex count. True triples and interior vertices using at most two labels are summed only over disjoint open bodies. Use $u\le s$ and $2p^2u\sum_f z_f\le k(pu)^2+\sum_f(pz_f)^2$.

Finally $\mathbb E p^2 M_R=O(mp^3)$. Apply 615, equation (3), along the true pair segments. Each selected open bar avoids every third real crossing and the local multiplicity is bounded. Hence $\mathbb E\sum_{Q,f}(pt_f)^2=O(N+\mathbb E\sum_Q k_Q)$. With 623 this proves the sufficient condition. $\square$
