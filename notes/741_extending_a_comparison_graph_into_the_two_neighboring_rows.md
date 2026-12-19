# 741　把四角图向外扩到邻格，不必在原来的两道墙上起步

2026-12-19 · [English proof](#english) · [奇偶性](740_red_side_parity_and_the_price_of_the_opposite_blue_edge.md#main) · [整排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#read) · [单格端](648_the_two_blue_ends_of_a_graph_can_be_paid_on_different_red_sides.md#cost) · [实际接触](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [内移](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#read)

<a id="main"></a>

## 1　外侧两张图

沿用 740 的 $K,V,U,Y,x$，从 $t$ 向 $s$ 读，至少经过两行。在原长列上做，不另作初次截短。沿每一条外红侧，紧贴真上沿，对岸都有一只格 $Q_j$，$j=1,2$。按 641 第 3 节，所需的整个行段在 $Q_j$ 中属于一排。原侧的每条小边都有同面直通配对，小边之间没有本端分点；对岸排内选了多少道端线都不影响这件事。

在每只 $Q_j$ 的对应排内取一道开部直横截线，从延长的 $t$ 穿到延长的 $s$。可以在靠近原墙的一侧，也可在远侧。只用截线及原墙之间的条。把这两条接到原矩形上，得 $K^*$，记其四角图为 $V^*$，蓝边为 $t^*,s^*$，红侧弦的实际名单为 $D_1,D_2$。端点由普通真折线给出，截线取一般位置。记
$$
   u_j=\#\{i:\partial T_i\cap Q_j^\circ\ne\varnothing\},\qquad
                E=x+p(u_1+u_2)+\omega(\widehat t).
$$

**定理 1。** 有
$$
 \begin{aligned}
       \omega(s)&\le E+w(D_1\triangle D_2),\\
       \omega(V)&\le E+w(D_1\triangle D_2)+w(D_1^-)+w(D_2^-)
                                      +w(D_1^+\cap D_2^+).        \tag{1}
 \end{aligned}
$$
两条测量弦都可在原矩形之外。费用 $p u_j$ 每次按所借格计，不能按空间格只收一次。

<a id="height"></a>

## 2　为什么允许扩宽

各行在原墙两侧用同一仿射支撑，横折线在墙上直通，因而扩宽后仍是矩形。更详细地，先在每一行把两个常规片条接上去。两条直通边把相邻的凸四边形拼成一只凸四边形。沿两张截线依序拼行，仍按 629 第 3 节的凸性证明，上界 $U^*$ 连续凹。可以先用对岸整片，再用两条截线裁开。每只所借整片未必有长列余层，这里只用真屋面。$s^*,t^*$ 都在原普通真交段间隔内。

在旧投影上
$$
                         V\le V^*\le U.
$$
因为 $V^*$ 在旧四角处有真实高度。在外加两条上，$V^*$ 不低于各自的格下界。它在每条所加条的四角达到真高度，故由凹性和格下界凸性即得。事实上 $V^*$ 的每一点在该条内，若投影不在原墙上，就在所借格开部，只有可能在真上沿取等。要看严格的下界，在截线的两个端点都有正厚度，因为点取在普通折线开部。所检投影若不在原墙上，用所加条四角作凸组合时，至少有一个这样的端点有正系数。

当行数至少二时，$V^*$ 在两条蓝边之外严格低于 $U^*$。任取投影点，按达到图高的凸组合写成四角的组合。若该点不在蓝边上，就有两头的角同时取正权。任一支撑 $U^*$ 的仿射式若在该点等于图高，也必须在这两个角分别取等。但连接两角的线段横过内部普通折线，在这条线上真高度不可能仿射。因而除两条蓝边和旧投影之外，$V^*$ 全在两只所借开格中。两条蓝线是普通真交线，所用开部内没有无关原边接触，一般位置也避开无关端点。原墙处已在旧 $Y$ 内。故
$$
         p\#\{i:\partial T_i\cap V^*\ne\varnothing\}
                               \le x+p(u_1+u_2).
$$
这些原边名单不含 $L$。这里没有声称外加条的整只闭层避开标记原边。

<a id="follow"></a>

## 3　从旧图追到扩大的图

去掉 $x$ 的名单。若三角形在旧图上一点相遇，在其中一张承载该点的仿射三角片内看高度差 $h_i-V$。若 $V^*$ 已在该点取同值，结论成立。否则取该片上一个差非负的顶点。它在一条蓝边上，故 $V^*=V$。沿投影中的直段走向此点，差 $h_i-V$ 保持非负，至迟在顶点遇到 $V^*$。第一次相遇前，
$$
                         V\le h_i\le V^*\le U .
$$
若在此以前实际三角形先用尽，原边就在 $Y$ 中，已排除。故 $\omega(V)$ 的每份剩余接触都在 $V^*$ 上出现。原蓝边 $s$ 本就在 $s^*$ 内。

最后在 $V^*$ 上用 740 第 2 节。证明只需没有被计标签的原边碰图，本篇第 2 节已把这些标签列入 $E$。$t^*$ 的实际接触由 $\widehat t$ 支付。各名单相加时 $x$ 中同一标签只剔除一次，得 (1)。$\square$

式 (1) 没有要求沿 $s$ 传播到原矩形以外时符号不变。若在外加条中变号且有实际接触，由 $s^*$ 的奇偶性一并支付。

<a id="english"></a>

## English proof

Start at the true fold $t$ and scan to $s$ through at least two panels of an original rectangle $K$ of 629, without further trimming. On each outer red wall the neighboring cell $Q_j$ carries the same panels in one uncut run by Section 3 of 641. Adjacent matched edges have the same upper support and straight blue continuations. Selections within the opposite run are irrelevant. In each neighboring run take an interior straight transversal through the extensions of the two blue sides. It may be near the far wall of that run.

Adjoin the strips out to these transversals to obtain $K^*$ with upper hull $V^*$ and extended blue sides $t^*,s^*$. Use the crossing lists of 740 on the two new red chords. Write $u_j$ for the number of input triangles with a boundary edge entering the open cell $Q_j$. Then (1) holds with $E=x+p(u_1+u_2)+\omega(\widehat t)$ and $x$ from the original rectangle.

**Proof.** The extended panels glue straight across the old red walls. As in 629 their union projects to a convex quadrilateral and the roof $U^*$ is concave. One may first adjoin the full opposite panels and then clip along the transversals. Both blue sides stay in their respective ordinary true intersection intervals.

On the old projection $V\le V^*\le U$ since $V^*$ attains the old true corner heights. On each added strip $V^*$ is at least the lower height of the cell by comparison at the four strip corners and convexity of the lower height. Away from the old red wall the inequality is strict. A convex combination of the four projected corners must use one of the two probe endpoints with positive coefficient, and the gap there has positive thickness.

Except on the blue sides $V^*<U^*$. Indeed, an attaining corner combination then uses corners from both ends with positive coefficients. Any upper support giving equality would have to attain the roof at both these corners. Their joining segment crosses an ordinary interior fold and the roof is not affine on it. Thus the new part of the graph away from the blue sides lies in the two open cells. The blue sides are ordinary true intersection segments, avoiding unrelated input edges by general position. The old part is in $Y$. This proves the edge bound of Section 2, and none of the three edge lists includes marked labels.

Discard the original edge list. From a contact with $V$ take a containing affine triangle of $V$ and a vertex on it at which the testing height minus $V$ is nonnegative. Such a vertex exists by affinity. It is on a blue side where $V=V^*$. Move towards it within that triangle. Until the first equality with $V^*$ we have $V\le h_i\le V^*\le U$. The testing triangle cannot end on this path since its edge would touch $Y$. The contact therefore reaches $V^*$. Also $s$ is contained in $s^*$.

Now apply the parity argument of 740 on the enlarged graph, excluding the three edge lists just once. Contacts on $t^*$ are covered by $\widehat t$. This proves (1) without requiring the sign on $s$ to persist in the added strips. Each use of an opposite cell must still be charged. $\square$
