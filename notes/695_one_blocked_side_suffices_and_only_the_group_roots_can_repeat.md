# 695　一面墙被封住就够，只有两棵树的根能连续横穿

2026-12-19 · [English proof](#english) · [开余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs) · [对岸同排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [连续到访](659_an_intersection_segment_cannot_change_all_rows_without_paying_at_both_ends.md#strings) · [合批](693_only_one_turning_charge_per_stopping_block.md#main) · [相交对](694_one_nested_list_for_each_new_row_of_a_moving_base.md#cost)

<a id="main"></a>

## 1　先不给任何路径加条件

采用 693、694 的两树，$I_A$ 为节点严格层 $Z_A^\circ$ 的实际相交对权积和。用 632 的开余域 $\Omega_R$ 和 $a_{ij}(R)$。如有初次截短，按 652 第 4 节和 653 的逐端版本取更新后的中间体。632 的论证只用闭层避边、中间体在各格中的凸性及 631 的闭接触切割，因此对这些中间体仍适用。令
$$
 \mathcal L=\sum_{\substack{i<j\\ i,j\notin R}}\mu_i\mu_j a_{ij}(R)
   +\sum_{X\in\mathcal X}\omega(X)^2+\sum_A x_A^2 .
$$
由 632、693 和 694，
$$
              \mathbb E\mathcal L=O(N+\mathbb E[\mathcal E+\mathcal D]).
                                                                    \tag{1}
$$

对一段 $T_i\cap T_j\cap\Omega_R$，取落入一个 $Z_A^\circ$ 的开到访，即段上相应相对开部的连通分支。计入段本身的端点并无影响。一个节点在一对标签的整条交线上至多给两次到访，因为 $Z_A^\circ$ 是至多两只开凸体的并。这里把下图写成两个仿射式的最小值，故无需在投影对角线上断开。$Z_A^\circ\subset\Omega_R$ 由 629 的闭层比较及内部红缝上两岸的共同真高度得到，见 638 第 3 节。

**定理 1。** 逐份样本，所有非根节点有
$$
                         \sum_{A\ \text{非根}} I_A\le C\mathcal L. \tag{2}
$$
把根的到访按下述规则接成串。若沿实际交段从一个根经组界直接进入下一组的根，且交界点严格在两侧的底图和真上沿之间，就接起来。串的权取该对权积，每串只取一次。则
$$
                  \sum_{\text{根的串}}\mu_i\mu_j\le C\mathcal L.   \tag{3}
$$
每串按连续组向同一方向前进，组与组间除这两只根外无需记其他节点。结论不依赖一串能经过多少组。

<a id="closed"></a>

## 2　非根至少有一道组内侧墙

以上半为例，节点在 $[f,t)$ 上从 $H_A$ 降到 $V_A$，进入高度为 $d$。真上沿部分不在 $\Omega_R$，蓝外边无厚度。若到访的一头在交段端部，按该段计，每段两头各至多接一次开到访。若它在 $V_A$ 或 $V_A^-$ 上，两张标签都碰图，用图权的平方。只剩红侧。

在一条**组内**外侧，邻块在不高于 $d$ 的位置已停止。故 $[d,t)$ 整段的每个红单位都在对岸正对已删单格。沿整侧紧贴真高度的对岸在同一格同一排，其下界凸，在 $f,t$ 两头不高于真高度，故全段不高于 $V_A$ 的侧弦。于是在 $[d,t)$ 所遇外侧点均在对岸中间体内，不能属于 $\Omega_R$。闭端用连续性。

在 $[f,d]$ 上，侧层夹在两条以 $f$ 为共同端点的直弦之间，即 $V_A$ 的侧弦与 $V_A^-$ 的侧弦。取层中的实际点 $z$，属于某一标签。它或者有原边碰到 $Y_A$，或者碰到两张图之一。确实沿墙在这张平面上往 $f$ 走，若在 $f$ 已离开两弦之间，就在此前遇到某条弦；否则在共同端点遇到。一直到首次相遇都在 $Y_A$，所以除原边例外外都是实际接触。对相交对中的两张标签分别使用，费用至多
$$
                    C\big(x_A^2+\omega(V_A)^2+\omega(V_A^-)^2\big).
$$
这里用到 $Y_A$ 避开标记原边，原边例外的权均为 $p$。固定节点和标签对只有常数次到访。

非根的块段严格短于全组，故至多一侧在组界上。一条空间交线不能从同一条红侧进入又离开。投影沿侧走时没有开到访，横穿时至多一点。因此每次非根到访至少有一头已付，证得 (2)。下半反向。

<a id="chains"></a>

## 3　根在哪些地方断开

根占满组宽。根的到访若在段端部或触到底图，仍按第 2 节付。其余端点在组界，严格在底图和真上沿之间。设端点 $z\in\Omega_R$，本岸根所靠的原长列为 $D$。在该墙上，$z$ 高于本岸整列底弦。对岸同排的下界同样不高于本岸根底弦。$z$ 不在对岸中间体内，所以严格高于对岸中间体上界。若无相邻长列，或正对两条对岸列的分界，该上界已达真高度，不可能。因此这里确有相邻块，且 $z$ 在对岸原长列的侧层严格内部。横过组界后紧接的一小段落在相邻组的余层里。

检查**相邻组**在 $z$ 的闭覆盖。

* 若 $z$ 属于该组 $\mathcal X$ 的某一项，两张标签均碰到这一项，按其图或操作权的平方付。给定一项只须考虑本组两侧各至多一个邻组、邻组至多两只根及每对每根至多两次到访。
* 否则在某一 $Z_{A'}$ 内。其底图和交来图已记入 $\mathcal X$，真上沿和蓝边排除。因此此处在其红侧、严格夹在新旧图之间。交线投影横穿这道侧墙，立刻有该节点的开到访。若为非根，用 (2) 的到访费用，每次至多接两头。若为根，就按定理所说接起来。

端点即使位于内部行的分界，以上只用连续高度和严格夹入。若在若干降面部分的共同边界上，先取第一种情况即可。固定一对标签，组与组只能经同一条直侧横穿，在中间根不能由原侧折返。路径有两端，无法成环。因此每串至少一个端点已付，证得 (3)。$\square$

由此合批后可能多付的实际相交对只来自根的**串长**。尤其沿一条高跳幅改变的边界连续添加很多行时，这些新行不会各自切断同一实际段。

<a id="english"></a>

## English proof

Use Notes 693 and 694 and the open residual domain of Note 632. If preliminary trimming is used, take the updated middle of Notes 652 and 653. The proof of Note 632 still applies by avoidance of marked edges, convexity in each cell and the middle cutting with the closed-contact bound of Note 631. Put
$$
 \mathcal L=\sum_{\substack{i<j\\i,j\notin R}}\mu_i\mu_j a_{ij}(R)
               +\sum_{X\in\mathcal X}\omega(X)^2+\sum_A x_A^2 .
$$
Its expectation is $O(N+\mathbb E[\mathcal E+\mathcal D])$ by Notes 632, 693 and 694. For an actual segment of $T_i\cap T_j\cap\Omega_R$, a visit is a component of its intersection with $Z_A^\circ$. As in Note 638 the strict layer belongs to $\Omega_R$, including at interior seams. There are at most two visits per pair and node on the entire intersection line. The lower graph is the minimum of at most two affine functions, so the strict layer is the union of at most two open convex sets.

We claim that all nonroot visits together have weight at most $C\mathcal L$, in particular
$$
                       \sum_{A\ \mathrm{nonroot}} I_A\le C\mathcal L.
$$
At the roots, join consecutive visits across a group boundary if the crossing is strictly between both lower graphs and their respective true roofs. Count the pair weight only once per resulting string. Then
$$
                    \sum_{\mathrm{root\ strings}}\mu_i\mu_j\le C\mathcal L .
$$
Each string moves in one direction through consecutive groups.

Indeed, consider the upper sweep. Each segment end pays for at most one adjacent open visit. The true roof is outside $\Omega_R$ and blue ends have zero thickness. At a hit on $V_A$ or $V_A^-$ both labels meet that graph, so its squared weight suffices.

At any red side internal to the group the adjacent block has stopped at or below the incoming level $d$. All units in $[d,t)$ face deleted singletons. By Note 641 the opposite stack along the entire side belongs to one cell. Its convex lower bound is below the side chord of $V_A$ by comparison at $f,t$. Thus on $[d,t)$ the opposite middle body covers the side layer. On $[f,d]$ the side is between two chords meeting at $f$, those of $V_A$ and $V_A^-$. For either label at a common point, follow its plane on the wall toward $f$. It must meet one chord before or at $f$, and stays in $Y_A$ until the first hit. Either an original edge meets $Y_A$ or one graph is actually hit. Marked edges miss $Y_A$, so the cost for the two labels together is bounded by
$$
              C\big(x_A^2+\omega(V_A)^2+\omega(V_A^-)^2\big).
$$
Each nonroot spans a proper subinterval of the group and hence has at most one red side on its boundary. A projected line cannot both enter and leave through that same side. Thus at least one end of every nonroot visit has been charged. Reverse the order below.

A remaining endpoint $z$ of a root visit lies at the group boundary strictly between the root graph and the true roof. It lies above the incident original column chord. The opposite lower bound is again below the root graph by convexity. Since $z\in\Omega_R$, it lies strictly above the opposite middle body. There must be an opposite long column. A deleted singleton or a cut between opposite columns would have middle height equal to true height. Thus crossing the wall leads into the adjacent group's residual layer.

If $z$ belongs to a set $X\in\mathcal X$ of that adjacent group, use $\omega(X)^2$. A given set has at most two neighboring groups, each with at most two roots and at most two visits per pair and root. Otherwise the closed cover puts $z$ in some $Z_{A'}$. Lower and incoming graphs are in $\mathcal X$, true roof and blue ends are excluded. Strict inclusion between the two graphs on the red side gives an adjacent open visit by transversality of the projected crossing. A nonroot visit has already been charged and has at most two ends. A root visit continues the string. This also covers points on internal row divisions, by continuity and strict height inequalities. A through visit cannot return across its entering straight side, so strings have no cycles. At least one end of each string has been charged. Only the lengths of root strings still need control.
