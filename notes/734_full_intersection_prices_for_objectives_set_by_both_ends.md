# 734　两端决定的位置也能支付延长交线上的全部接触

2026-12-19 · [English proof](#english) · [固定格](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap) · [两向交线](723_exponential_prices_at_internal_folds_chosen_by_a_linear_objective.md#real) · [分档](728_paying_for_two_end_records_when_the_lookup_length_varies.md#proof) · [全列](730_normalizing_every_column_by_reading_the_zero_sides_of_merged_strips.md#main) · [端点权重](732_pricing_internal_folds_by_both_endpoints_and_local_geometry.md#stable) · [同类次序](733_decreasing_prices_at_pairs_of_small_rank_in_observed_classes.md#main)

<a id="main"></a>

## 1　结论

用 730 的指定侧和 732 的 $\pi_D(y)$。包括由两道端线决定的任意斜率律、横坐标律、与两者共同有关的规则，以及 732 第 2 节的保留条件。取
$$
 F_D(y)=1+p u_Q+\omega(\widehat y)
                            +\sum_{i\in J_Q^*(y)}\mu_i,\qquad
                         N=r^2+mp^3 .
$$

**定理 1。** 对全部原长列同时有
$$
         \boxed{\displaystyle
          \mathbb E\sum_{D,y}\pi_D(y)e^{cF_D(y)}=O(N).}           \tag{1}
$$
因此用 725 的负载界时，可把这些权加入全价记录。即使取偏离端点弦最大的单个折点，或取包含两端横坐标中点的仿射片旁的内折点，也不需要另加 732 第 4 节的节点蓝段费用。仍须计同一记录被多次使用的负载。

<a id="order"></a>

## 2　把上链端点按恢复后的弦侧号分组

固定 $A,S,B_0$ 和 728 第 $j$ 档所用的表，$k=2^j$。取一条指定的平移线所在竖平面及其一只固定凸格 $P$，如 722。真折点位置按 727 的办法登记，对同一位置的有限副本分开考虑。只使用可能作为真实端点的上链真顶点，特别要求两侧的真支撑可读。其余顶点仍可作为内部候选。

在 $P$ 中，待恢复标签 $J=S\setminus B_0$ 给出带标号的完整直弦或不进开部。一般内移可避开无关支撑通过使用的顶点。给各端点记一行弦侧号，对没有弦的标签记同样的值。沿横坐标排序，行族的 VC 维有绝对上界，因 $k'$ 条弦最多有 $2k'$ 次变号。恢复集 $R'=B\setminus B_0$ 正是各坐标独立概率 $1/3$ 的观察。

**引理 2。** 成功读取的两端在同一观察类内。同类中各实际端点对的闭区间在本类顺序中具有一致有界的覆盖重数。

**证明。** 两端的弦在原闭格内，不能横穿其余真面。两端之间原列的整个开截面在 $P^\circ$ 内，也不遇恢复的真面。因此它在 $P^\circ$ 中属于这份侧号的开区域 $C$。这是一个凸开集，等于 $P^\circ$ 与所有相应开半平面的交。

若同一类的两对在横坐标上有正长重叠，取重叠内的一般横坐标。在此位置，每个原截面的开高度都是 $C$ 的**整个**开竖截面。确实它非空且已在 $C$ 内，上下界都在原真面或框面上。这些截段在构造 $P$ 时已放入，或在本次恢复中放入，均不允许 $C$ 的开竖截面越过。额外空间切口都是竖直的，所取横坐标在两原列开部。对并回的带格用 722 最靠本侧的开条格即可。故这两列有同一开高度，按空间开格和列的开投影不交，它们只能是同一列。端点相接处至多分左右两份。朝向、岸、截短版本及同点入射只给固定倍数。限制到本类次序仍是有界覆盖。$\square$

第 2 节真正使用的是竖截面占满。若只知道一个平面三角形在一个观察类内，可以出现许多层嵌套。

<a id="tails"></a>

## 3　沿另外一条空间直线的次数单调

对给定 $P$ 上的每个可能内部顶点 $q$，沿它的两张真定义面之交，从 $q$ 向两头分别走到原交段的末端或另一张小真面为止。按实际交点列出途中 $J$ 的标签。每方向内无重复。定义 $H_q$ 为一加两份名单中首次遇到 $R'$ 之前的失败数之和；若无成功，取到末端。缺少定义对的候选不用。给定小表时，$H_q$ 对恢复集递减，有统一指数矩。不同 $q$ 的名单不必分离。对成功且保留支撑的 $y$，其整条 $\widehat y$ 上的纯标记接触都在两表的这些前缀中。

对预给的一对 $a,b$ 和每个 $q$，令 $J_{aq}$ 为切开弦 $aq$ 的待恢复标签。量
$$
           Y_{abq}=H_q+
               |J_{aq}|\,{\bf1}_{J_{aq}\cap R'=\varnothing}
$$
仍随恢复集增加而不增。后一项取正值 $l$ 时概率至多 $(2/3)^l$，所以和有统一指数矩。应用 733，端点类的覆盖由引理 2 给出。对同一对的所有 $q$ 用 732 第 2 节的小表次概率，按常数倍重标即可。对所有凸格相加，得到在本档上按实际成功权计算的 $e^{c_0Y_{abq}}$ 之和期望 $O(2^j N)$。

对所用 $q$，弦 $aq$ 未横穿恢复标签。按 732 第 3 节，$J_Q^*(y)$ 的纯标记数至多是原端价加 $|J_{aq}|$。因此合计纯标记部分只需上式及原端价，各缩小指数即可。每档的无指数总质量期望 $O(2^{-j}N)$，取 728 的 Hölder 参数小于 $1/2$，求和并按共同保留率转回原样本。另一侧减半纯标记时沿用 732 第 2 节第 2 项，候选并可以按 723 列出 $\widehat y$ 的实际名单。由 723 第 3 节完成 (1)。$\square$

<a id="example"></a>

## 4　一个不需要公共方向的充分条件

取一组 $J$，在每块任选一条原列。在 730 指定的截线上，按两端位置之间的横坐标均匀取点。对每个内部折线 $y$ 记
$$
                 w_i(y)=\frac{u_{y+1}-u_{y-1}}{2(u_b-u_a)} .
$$
这里的相邻位置可为两端。允许各列方向都不同。若在共同严格内部折线上
$$
                      \sum_y\min_{i\in J}w_i(y)\ge\delta>0 ,
$$
则共同线用最小质量归一化，两棵树全取这条线，按各自止块作证。由 (1) 和 725 式 (6)，对满足此条件的各组，附加期望费用为 $O_\delta(N)$。即使斜率跨度相对质量很小也适用。可逐组看完实际几何，在斜率、位置和其他预先允许的常数种权重中选择。任意组是否总能找到廉价的有序指派仍未确定。

<a id="check"></a>

## 5　有限复核

[整数与有理数程序](../experiments/verify_class_ranks_and_paired_objectives.py)核对 728 的互报和分档，731 的开三角形和隔开标签，733 的条件概率及类内计数，以及 732 和本文的两类取点规则。固定种子下有 65,870 项同类条件不等式、19,654 项位置权重、9,192 项弦高最大值，其中 356 项有并列最大值。后两类在删去部分支撑后重算上链。程序不检查空间分解，也不替代指数矩证明。

<a id="english"></a>

## English proof

Use the eligible sides of 730 and the weights of 732, including the general retention criterion there. Restore the entire ordinary intersection interval in the price:
$$
       F_D(y)=1+p u_Q+\omega(\widehat y)+
                               \sum_{i\in J_Q^*(y)}\mu_i.
$$

**Theorem.** With $N=r^2+mp^3$ one has
$$
       \mathbb E\sum_{D,y}\pi_D(y)e^{cF_D(y)}=O(N).
$$
Thus the weights in 732 can be used directly as full-price records in 725. Examples include the maximal deviation from the terminal chord and the internal vertices adjacent to the midpoint of the projected interval. Repetition still counts toward the load.

Fix $A,S,B_0$ and the list at $2^j$ from 728. In a fixed pilot polygon $P$ of 722 on the offset line, order its marked terminal vertices by along-line coordinate. Each remaining label gives a complete chord or misses the interior. Use the chord signs as binary rows, constant for labels absent from this polygon. The VC dimension is bounded since $k$ chords give at most $2k$ changes. Restoration of $R'=B\setminus B_0$ is independent at rate $1/3$.

**Class intervals.** Two successfully read ends agree on observed signs. Their segment does not cross a restored face. The open section of the actual column lies inside the corresponding open cell $C$ of $P$, the intersection of $P^\circ$ with the indicated open halfplanes. For a fixed observed class the terminal pairs have bounded interval multiplicity in class order.

Indeed suppose two intervals of the same class overlap in positive projected length. At a generic coordinate of the overlap, each original open height interval is the whole vertical section of $C$. It is nonempty and contained in that section, and both of its bounds are true faces or frame faces. These are present in the pilot or restored, so the open vertical section cannot extend past them. Additional spatial cut planes are vertical. For a merged strip use the nearest original strip as in 722. The two open height intervals therefore coincide. Disjoint spatial cells and disjoint open column projections within one cell force the same column. Shared ends contribute only bounded multiplicity, as do orientations, banks, incidences and bounded trims. Restricting to the class order preserves the bound. It is important here that the full vertical interval is used.

**Prices away from the section.** From any pilot vertex $q$ eligible as an internal reading, follow the intersection of its two defining true faces both ways to the ends or to another pilot face. List the encountered remaining labels in each direction, without repetitions in a list. Write $H_q$ for one plus the two counts before the first restored label, using the full list if none is restored. This quantity decreases when observations are added and has a uniform exponential moment. On successful retention it pays all ghost contacts along $\widehat y$. Different vertices can share the same labels.

Let $J_{aq}$ separate the first endpoint $a$ and $q$ in $P$. For fixed candidates,
$$
       Y_{abq}=H_q+
           |J_{aq}|{\bf1}_{J_{aq}\cap R'=\varnothing}
$$
is decreasing and has a uniform exponential moment since a list of length $l$ is missed with probability $(2/3)^l$. Use 733 with the pilot subprobabilities of 732, rescaled by a constant when needed. The class multiplicity was proved above. Summing over polygons costs $O(2^jN)$ in expectation for the exponential on successful records in the class of lookup costs indexed by $j$.

The used chord is unobserved. As in 732 the ghost negative list is covered by its size and the original terminal price. The unweighted mass bound $O(2^{-j}N)$ and Hölder with parameter below $1/2$ give a summable estimate by 728. Transfer using the joint retention probability. In the other thinning the unions of 633 allow the full intersection lists of 723 and the same weights by 732. Apply 723 to conclude. $\square$

For instance, use the weights $(u_{y+1}-u_{y-1})/(2(u_b-u_a))$ of uniform position along each chosen side in a group. If the sum over common internal folds of the pointwise minimum of these weights is at least a fixed $\delta>0$, normalize this minimum and use the same fold on both trees. Equation (6) of 725 gives the target cost even for different directions and small relative slope spans. This condition is not known for arbitrary groups.

The [exact checks](../experiments/verify_class_ranks_and_paired_objectives.py) cover finite instances of the exchange lists, disjoint triangles, conditional probabilities and class counts. They recompute upper chains after deleting some supports, including 19,654 position weights and 9,192 maximum deviation checks with 356 ties. The spatial decomposition and the moment bound require the proofs above.
