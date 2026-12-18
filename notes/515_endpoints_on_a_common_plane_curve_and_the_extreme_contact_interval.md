# 515　端点在同一代数零集上的线段，以及每条段只留一个区间的算法

2026-12-18 · [English proof](#english) · [按次数计费](514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#main) · [上端出带](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#band) · [三维名单](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main)

<a id="main"></a>

## 1　允许两端在不同分支，中途反复穿越曲线

$n\ge1$ 条非竖直线段的支撑互异。沿横轴求下包络。记 $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$。

**定理 1。** 若全部端点都落在同一个次数至多 $D$ 的非零实二元多项式的零集上，则下包络复杂度为
$$
                      O\big(n\mathcal A(\min(n,D))\big).            \tag{1}
$$
允许零集含直线，允许整条段在零集上，也允许跨越奇点。无需线段开部避开零集。

**证明。** 在 [389 §3](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#slices) 的分列中去掉重复因子，将竖直因子、首项系数、判别式与非零曲率结式的根作为列界。只有 $(D+1)^{O(1)}$ 根竖线。在每个开列，零集由至多 $D$ 张互不相交的图组成，每张严格凸、严格凹或仿射。闭横区间遇列界的段，各选一个这样的列界作组键。每组有公共竖线，左右分别用单侧包络界，所有这类组的包络复杂度之和为 $O(n)$。

其余段按开列和两端所在的有序图对分组。取任一组，两端同图时，严格凸用 [514 定理 1](514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#main)，严格凹时弦在图下、右端在图上，用 [388 引理 2](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#band) 得线性界。仿射时整组只有一条支撑。

若两端异图，按需反射横轴，使全部段从较低图出发，到较高图 $G$ 为止。比较每条支撑 $L$ 与 $G$。左端严格低，右端相等。若 $G$ 凹或仿射，段开部始终严格低于 $G$。若 $G$ 严格凸，$L-G$ 严格凹，除了右端外最多再有一个零点。若有，则前段开部在 $G$ 下方，后段是 $G$ 的完整弦。

因此每条段至多分两份。第一份全在 $G$ 下方、右端在 $G$ 上，按 388 引理 2 费用线性。该引理只要上边界条件，亦可在所有段以下添一条水平下界。第二份若非空，用 514。两份包络沿分点合并即得本组界。

所有组数为 $(D+1)^{O(1)}$，用 [347 定理 3](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add) 合并**原线段**的胜者字。子组内的切点只用于上界子组费用。总新增量为 $O(n\mathcal A(D))$。再取一般三阶界，得 (1)。$\square$

<a id="mark"></a>

## 2　只要一条参与换线的段在两个接触点之间

现在允许原段端点任意。取同一个非零多项式 $P$。对每条闭段 $s$，若与 $Z(P)$ 有至少两个不同接触点，就记 $J_s$ 为首末接触点之间的闭子段，否则置空。整段在零集上时 $J_s=s$。

**推论 2。** 下包络上涉及至少一条在 $J_s$ 相对内部获胜的段的真换线，总计为 $O(n\mathcal A(\min(n,D)))$。精确地说，换线点在两条开段内部，有一条的 $J_s$ 在该点两侧都延续，就足够计入。即使一条段与零集有 $D$ 个分离的交点，也只需一条 $J_s$。

**证明。** 定理 1 作用于至多 $n$ 条非空的 $J_s$。各段删除的部分每条至多两片，空 $J_s$ 时整条归为删除部分。将保留包络的分点和删除部分的全部端点一起排序。相邻分点间若有保留包络，它是一条仿射式。它不高于所有在场删除片的横坐标构成一个区间，所以内部至多两次混合换线。分点上的换线另按分点计一次，证毕。这里用的是 [388 §1](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main) 的合并规则。

<a id="level"></a>

## 3　交点恰好落在原零集上时的处理

给定非零多项式 $f$，另指定若干条边界直线，其乘积为 $L$，没有时取 $1$。取 $\eta>0$ 小于每个 $f$ 非零的原段端点处的 $|f|$。若无此类限制，就选任意正数并避开使 $f^2-\eta^2$ 恒零的情形。用
$$
                          P=L f(f^2-\eta^2).
$$

对原段内部的一点 $v$，若从它到该段任一端的闭子段上都遇到 $Z(f)$，或该端本身在指定边界，就有 $v\in\operatorname{relint}J_s$。条件逐端判断。边界端和 $f=0$ 的端点自身就是接触点。其他端点出发，在第一次达到 $f=0$ 之前就必达 $|f|=\eta$，即使唯一零点是 $v$ 也成立。因而在 $v$ 两边各有严格分离的接触点。这个处理不要求一般位置，也不需逐根给横穿点计费。

<a id="english"></a>

## English proof

### Endpoints on a reducible plane curve

**Theorem.** Let $n\ge1$ nonvertical segments on distinct supporting lines have both endpoints on the zero set of one nonzero real bivariate polynomial of total degree at most $D$. Their lower envelope has complexity $O(n\mathcal A(\min(n,D)))$, where $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$. The endpoints may be on different branches. A segment can cross the curve many times or be contained in it.

Use the columns of [389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#slices), removing multiplicities and splitting at the vertical factors and roots of leading coefficients, discriminants and nonzero curvature resultants. In each of the $(D+1)^{O(1)}$ open columns the zero set consists of at most $D$ disjoint graphs, each strictly convex, strictly concave or affine. Group every segment whose closed domain contains a column boundary by one such boundary. The common abscissa gives a linear bound on either side in each group.

Group the remaining segments by column and ordered pair of endpoint graphs. If the two graphs coincide, use [514](514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#english) for a strictly convex graph. For a strictly concave graph the open chords lie below it and end on it, giving a linear bound by [388](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#band). An affine graph gives only one supporting line.

For distinct graphs, reflect horizontally if necessary so all segments start on the lower graph and finish on the upper graph $G$. For any supporting line $L$, the difference $L-G$ starts negative and ends at zero. For concave or affine $G$ it stays strictly negative in the interior. For strictly convex $G$ it is strictly concave and can have at most one interior zero. If there is such a zero the final piece is a full chord of $G$. The initial pieces are strictly below $G$ on their interiors and end on it, so their envelope is linear by 388. A horizontal lower boundary below all segments suffices in that lemma. Apply 514 to the final chords. Merge the two envelopes along their breakpoints.

Use the additive bound of [347](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#english) on the original segments grouped as above. Cuts within groups only bound the compressed restrictions. The $(D+1)^{O(1)}$ groups cost an additional $O(n\mathcal A(D))$. Take the minimum with the ordinary order-three bound. $\square$

**Keeping a single interval.** Now take arbitrary endpoints and a nonzero polynomial $P$ of degree at most $D$. Let $J_s$ be the subsegment between the first and last contacts of a closed segment $s$ with $Z(P)$. Use the empty set for fewer than two distinct contacts and all of $s$ for a contained segment. The same asymptotic bound holds for all proper lower-envelope switches at which at least one participating segment contains the switch in the relative interior of $J_s$.

Indeed apply the theorem to the retained subsegments. There are at most two omitted pieces per original segment. Split at all breakpoints of the retained envelope and all endpoints of omitted pieces. Between successive cuts a defined retained envelope is affine and is minimal among the fixed list of omitted pieces on an interval. This gives at most two mixed switches plus a possible switch at each cut. This is the merge rule of 388.

**Contacts at the switch.** Let $f$ be a nonzero polynomial and $L$ a product of prescribed boundary lines, possibly $1$. Choose $\eta>0$ smaller than every nonzero value of $|f|$ at the given endpoints, avoiding an identically zero factor. Use $P=L f(f^2-\eta^2)$. For an interior point $v$ of a segment, suppose that on each side either the endpoint is on a prescribed boundary or the closed portion from the endpoint to $v$ meets $Z(f)$. Then $v$ is interior to $J_s$. A boundary endpoint or zero endpoint is already a contact. From any other endpoint the first zero must be preceded by a point with $|f|=\eta$, even if the only zero is $v$ itself.
