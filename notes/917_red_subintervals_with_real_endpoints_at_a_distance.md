# 917　红子接触的两份真实起步可以远离共墙

2026-12-19 · [English proof](#english) · [邻格延伸](707_a_linear_bound_for_ghost_crossings_on_every_column_side.md#travel) · [候选](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [跨格查找](861_reading_a_distant_column_end_by_the_next_stop_in_a_neighbor.md#proof) · [权重](912_induced_edges_with_weighted_maximum_degree_as_the_only_loss.md#main) · [两端](913_two_end_columns_and_one_fixed_table_for_each_wall_overlap.md#main) · [行矩](914_every_fixed_roof_moment_costs_only_the_shared_rows.md#main) · [深度](915_square_root_depth_for_wall_chords_and_the_degree_of_any_transversal.md#main) · [相交](916_linear_excess_for_the_actual_intersection_price_of_every_red_contact.md#main)

<a id="main"></a>

## 1　带有原见证的子接触

在 782 的原曲面上取一批红接触的连续子段 $c$，$h=|c|\ge1$，每段可有自己的新底。真高度不动。假定以下条件，所有重数上限都是固定常数。

1. 在共墙上，开墙的下界 $b$ 为凸函数，在两头等于 $U$，内部不高于 $U$，且不低于原来两底的较大者。若 $h>1$ 则内部严格低于 $U$。以 $E_c$ 计遇到底图、在闭墙内有原边、或遇两端普通真交整段的非真标号。对给定 $M\ge N$ 假定
$$
                  \mathbb E\sum_c e^{\gamma\omega(E_c)}=O(M).
$$
2. 从这面墙向两边，可把这 $h$ 行在**原配对**上以完整矩形延长，直到两头各有 710 的一份原记录可供扫描。可在同一侧。记录在矩形内或外侧紧邻，紧邻时其排的对应 $h$ 片均在，取排内微移线。折线在同一普通真交间隔内。每份原记录使用有界次。所经的各个面板位置重数有界，包括所借邻排到截线的部分。只按每个位置计，不要求每个空间格使用次数有界。
3. 从 $q_0$ 的原记录沿对应折线到实际墙的第一行，至多需过 $a_c$ 根原列，按 861 引理 1 第一项能从小表读到该墙、排与局部入射。允许另保住含这 $h$ 行的一根原列。要求对每个 $t\ge1$，不超过 $t$ 步的这批起步每份小表记录只有 $(2+t)^{O(1)}$ 个候选，常数份指定保留联合成功率有统一正下界。记
$$
             \mathbb E\sum_c\log^3(2+a_c)=O(M).                   \tag{1}
$$

**定理 1。** 按各自开墙计算 824、825 的 $Q,A$，则
$$
             \boxed{\displaystyle
                 \mathbb E\sum_c[A(c)+Q(c)-C h]_+=O(M).}         \tag{2}
$$
只对所指定的这批子段求和。若 $h=1$，完整弦仍按 913 定义，此时没有完整弦。

<a id="extend"></a>

## 2　让三次传递分别从正确的一头开始

用假设 2 的实际起步按 914 引理 1 扫描。两次各 $h$ 行。各道蓝折线从扫描处延到共墙、另一截线及所需排侧，故 715 的横截线数仍为常数。每个蓝小边上的纯标记经过的面板位置重数有界，按 615 式 (3) 仍有 914 式 (2)。沿真高度的等高点穿过每条原列，遇到蓝边就停止，否则到下一侧。在末端所借的排内，只走到截线。由 628 第 2 节，其开投影没有纯标记原边；接缝仍在最后一根原长列的闭层上。故 914 式 (3) 保持。

就 915 的纯标记深度，$F\setminus B$ 从 $\alpha$ 向 $\beta$ 传，$D\setminus B$ 从共墙的右穿出处向 $\beta$ 传，原论证不变。对 $D\cap F$ 改从**完整弦的左端**向 $\alpha$ 传。这是第 $i$ 次换面前的一次从正到负的穿入。若沿途碰到蓝边，包括原穿入就在蓝边上，必在 $\alpha$ 前 $i$ 次换面的未查名单内，因为它后来才首次被问到。若不碰到，就在该前缀上已经是一次新失败，与属于 $F$ 矛盾。这样无需从一个格的完整截面推断远处另一格也存在该截面。三项仍给出 915 式 (3) 后的计数结论。

<a id="through"></a>

## 3　相交直线怎样跨过许多原列

在 916 中一对不在 $E_c$ 的纯标记由严格墙内的实际交点起步。朝所用截线逐根原列延伸。进入第一格后两平面各有完整闭截面，故在两条蓝端上从墙到这一格的另一红侧严格为正。遇到零就属于 $E_c$。这保证交线严格高于这 $h$ 行的四角上壳，除先遇 $U$ 外必能走到另一红侧或所需截线。

若到了下一条红侧，只需在该墙上比较。两只相邻子四边形的四角图在共墙上都是同一条端点弦。交点严格在它之上和真高度之下，必能继续进入下一格，且不是标记原边点。于是两张面在下一格的开部均有实际点，重新得到完整闭截面，再沿两条蓝端传正号。到末端所借排也这样做，使用该排中这 $h$ 片的四角图，它在凸格中。没有要求所借排上后来加的中间体避开交线。

按每一步的四边形，两个起点的相对次序仍相反。中途到达 $U$ 的三面点按 624 的局部重数和假设 2 支付。故 916 式 (2) 对实际墙的完整弦相交图仍成立。

<a id="cost"></a>

## 4　按距离和行数扣去一次对数

给定 913 中减半纯标记的小表。从第一端读到墙后，沿保住的原列逐个试 $h$ 步内的另一头，依 806 的秩读法。给定几何时只需共墙的 $h$ 个真片，完整弦及其相交图、行名单和每个 $\mathcal D_i$ 都由此确定。特别地，不读新底。完整弦的两个端点在内部且高于凸底，所以开弦也严格在其上。单行没有这种弦。

按 $2^j\le 2+a_c+h<2^{j+1}$ 分档。每档候选数期望至多 $C2^{Cj}N$。每个固定候选上，912 的两项及 915 第 3 节的单名单比较均有统一指数尾，后者已包括 $\log(2+h)$。成功候选使用有界次。对每项在尾参数多扣 $C'j$，先用保留成功率，再按小表求和，如 800 第 3 节，得到有指数和界的余项 $Z_c$。于是 914 的平方和转移、915 的截深转移、916 的图转移中额外的误差参数均至多
$$
                   C\log(2+h+a_c)+Z_c .
$$
只需 914 在 $s=2$ 的结论，可直接用 912 式 (3)。余项至多取三次幂，$\log^3(2+h)=O(h)$，其余用 (1)。对 $D^*$ 仍有 $\mathbb E\sum_c[(D^*)^{3/2}-C h]_+=O(M)$。按 916 第 4 节合并，得 (2)。$\square$

<a id="english"></a>

## English proof

Take subintervals $c$ of original red contacts, each of $h\ge1$ rows. The convex bottom of each open wall lies between the original bottom and the roof, equals the roof at both ends and is strictly lower in the interior for $h>1$. Assume an $O(M)$ expected sum of exponential moments for the exceptional weights, $M\ge N$. Exceptions meet the bottom, have an original edge in the closed wall, or meet one of the two full ordinary true intersection intervals at the ends.

Suppose the rows extend in the original pairing as a complete rectangle to two original witnesses of 710, one for each end. They may be on the same side. A witness may be just outside, with the corresponding run available up to its perturbed scan line. Require bounded use per original record and bounded coverage per panel position, including those in the borrowed runs. Folds remain in the same ordinary true interval. From the first original record the first row at the wall is readable as in 861 Lemma 1(i) at distance at most $a_c$ original columns, with polynomially many candidates per smaller record up to any given distance, joint retention with a column covering the rows with probability bounded below, and (1). We prove (2).

Apply 914 Lemma 1 at the witnesses. There are constantly many transverse lines for 715, including the wall, the scans and the required run sides. Bounded positional use gives 914 (2) from 615 (3). Roof equality points can be propagated across the original columns until reaching a blue edge or the target. Inside a terminal borrowed run, 628 §2 excludes marked edges in the open projection, and the seam is in the last original column's closed layer. This proves 914 (3).

In the depth argument of 915 transfer $F\setminus B$ from $\alpha$ to $\beta$, and $D\setminus B$ from the right chord endpoint to $\beta$. For $D\cap F$ transfer the downward entry at the **left** chord endpoint to $\alpha$. If it meets a blue edge, even at its start, it belongs to the unqueried list through switch $i$ since its first query occurs later. Otherwise it has already entered by switch $i$, contradicting membership in $F$. This establishes the same pure depth bound without assuming that completeness in a distant cell follows from completeness at the first one.

For a pure pair outside $E_c$ in 916, follow the actual intersection towards each scan. In the first cell the complete sections preserve positivity along both end folds since equality is excluded. Hence the intersection stays above the upper hull of the four lifted corners for these rows, until it meets the roof or crosses the next side. At the common side the two adjacent hulls agree on the same endpoint chord. The point strictly above that chord and below the roof is on no marked edge and enters the next cell, giving complete sections there anew. Repeat this step up to the scan line, using the four corners of the borrowed panels in a terminal cell. Later inserted intermediate bodies in a borrowed run impose no constraint on this extension. Opposite orders at the two starts follow one quadrilateral at a time. Triple charges use 624 and bounded positional coverage. This gives 916 (2).

For actual weights use the thinning of 913. From the first wall position enumerate the opposite end along the retained original column by the rank reading in 806. The roof panels alone fix the full chords, their crossing graph, the row lists and the sets $\mathcal D_i$. A full chord lies strictly above the convex bottom, and a single row has no full chord. Thus the bottom need not be recovered. At $2^j\le2+a_c+h<2^{j+1}$ the expected candidate count is at most $C2^{Cj}N$. Use the conditional tails of 912 and 915 §3, bounded successful multiplicity, and the joint retention probability. Deduct $C'j$ in each tail before summing as in 800 §3. The resulting errors in the square, depth and graph comparisons are bounded by $C\log(2+h+a_c)+Z_c$ with exponentially summable $Z_c$. Only powers up to three are needed. Use $\log^3(2+h)=O(h)$ and (1). In particular the positive excess of $(D^*)^{3/2}$ above $Ch$ has expected sum $O(M)$. Apply 912 (3) for roof squares and finish as in 916 §4.
