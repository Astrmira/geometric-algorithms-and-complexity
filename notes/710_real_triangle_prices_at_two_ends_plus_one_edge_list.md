# 710　两个端点与一份原边名单就能给实际四角图定价

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [选线保留](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [单格端](648_the_two_blue_ends_of_a_graph_can_be_paid_on_different_red_sides.md#cost) · [完整截面](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#main) · [旧路线](709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#reduction)

<a id="main"></a>

## 1　对任意宽度都用同一个端点价格

用 633 的长列曲面，允许 653 的初次有界截短。$p=r/n,\ N=r^2+mp^3$。对非真面赋权 $\mu_i=p+{\bf1}_{i\in G}$，以 $\omega$ 计与闭集实际接触的标签权和。

设 $K$ 是一道完整矩形，蓝端为 $s,t$，真屋面为 $U$，四角上壳为 $V_K$。记
$$
       Y_K=[V_K,U],\qquad x_K=p\#\{i:\partial T_i\cap Y_K\ne\varnothing\}.
$$
原边取三条闭边。$Y_K$ 在各长列闭层中，故原边名单没有 $L$ 的标签。两端各给一份见证 $q_s,q_t$。见证是一道红墙上的选中端线记录，可以在矩形中间，要求本岸或对岸的该排在墙上覆盖整个 $[s,t]$，取同一真高度。端线与所证蓝端在同一普通真交整段上。在矩形外侧可以用已删单格的端线。接点处无三面点。

**定理 1。** 每份这样的端线记录 $q$ 可以定一个与所用矩形无关的价格 $C_q$，使一切这些选择同时满足
$$
 \boxed{\displaystyle
       \omega(V_K)\le x_K+C_{q_s}+C_{q_t},\qquad
                    \mathbb E\sum_q e^{c C_q}=O(N).}                \tag{1}
$$
求和按格、排、侧和端线记，重复使用一份记录仍须计算其重数。无需读回矩形两条红侧之间的组合结构。

<a id="price"></a>

## 2　先把负号端的名单推广到原输入

对 $q$ 所在格 $Q$，记 $u_Q$ 为有原边进入 $Q^\circ$ 的输入数。把 671 的 $J_Q(q)$ 用到全部非真面，记为 $J_Q^*(q)$。逐个标签要求平面进入开格且整个闭截面实际存在，在该端线处全负，在同排某道完整横线处全正。正负按标记平面高度减去真高度取。

价格中计常数、$p u_Q$、$\omega(\widehat q)$ 以及 $J_Q^*(q)$ 的总权。前几项的指数矩由 630 第 3 节、633 第 3 节、648 第 2 节及 652 给出。对最后一项，纯标记部分用 671。初次有界截短的新增位置用 676 引理 1。

固定 $A,B$，把 $G$ 减半。以常数概率在小表保留 $Q$ 和端线，见 633、652。若先作了自选截短，小表列出固定最大半径内的所有候选，不要求截短选择重现。整排由格和不动的真面决定，故 $J_Q^*(q)$ 也由这份记录决定。给定小表，各尚未入表的非真面以至少 $p/4$ 的概率独立补回。若名单大小为 $w$，则实测纯标记数小于 $pw/8$ 的概率至多 $e^{-pw/32}$。同一几何记录只按有界入射重数使用。照 619 第 2 节以成功概率转回原表，得 $pw$ 的可求和指数矩。无须要求所有的另一端在小表仍被选中。合并即得 (1) 第二项。

<a id="graph"></a>

## 3　在穿过见证墙的地方进入格

给定实际接触，先去掉有原边碰 $Y_K$ 的标签，再去掉遇到任一 $\widehat q$ 的标签。按 637 第 2 节的两片论证，余下的等高线横贯四角图。确实在图上没有该标签的原边。两道蓝端一负一正。取负端的见证墙，横贯线与这道墙相遇，取一点 $z$。在该墙上 $z$ 位于端点弦与真高度之间。下界凸，两端不高于真高度，故 $z$ 属于见证格 $Q$。若为内墙，这里没有假定 $z$ 恰在端点弦上。

说明该平面进入 $Q^\circ$，并且有实际相对内点在其中。沿负端向正端画真实端高的直弦，两端严格异号，所以平面在 $Q$ 上取到两种严格符号。把这两点略推入开格可见平面确实穿过开格。由 $z$ 未碰原边，沿平面从 $z$ 向任一开截面点走足够短的正距离，就在三角形相对内部和开格内。若其原边进入开格，已由 $p u_Q$ 支付。否则开截面连通，整个闭截面都在实际三角形上。

将墙上两端的符号沿见证排的对应两道横线延续。若中途等高，由完整截面必实际遇到已计的普通真交整段。这两道横线沿原排直通，可以在另一端才遇三面点。否则符号不变，标签在 $J_Q^*(q)$ 中。这证明 (1)。$\square$

式 (1) 把所有可能中途截断横贯的原边留在 $x_K$。在图的下方沿内墙走到直弦时，未标记的原边可能早已截停。上面的证明只在 $z$ 附近使用实际接触，随后在指定格内处理这种截停。

<a id="english"></a>

## English proof

Use the surface of Note 633, optionally after the single bounded trim of Note 653. Put $p=r/n$, $N=r^2+mp^3$, and give every nonreal label weight $p+{\bf1}_{i\in G}$. For any full rectangle $K$ with true blue ends $s,t$, roof $U$ and four-corner upper hull $V_K$, put
$$
 Y_K=[V_K,U],\qquad x_K=p\#\{i:\partial T_i\cap Y_K\ne\varnothing\}.
$$
Each end has a selected end record on some incident wall, possibly internal. The recorded strip on either bank must cover $[s,t]$ there with the same true heights. The recorded line lies on the same ordinary true intersection run as the end in question. An exterior witness may come from a deleted singleton. The attachment is free of true triple points.

There are prices depending only on the selected records, counted with their cell, strip and side, such that simultaneously
$$
           \omega(V_K)\le x_K+C_{q_s}+C_{q_t},
                  \qquad\mathbb E\sum_q e^{c C_q}=O(N).
$$
Repeated uses of a record still carry multiplicity. Include in $C_q$ a constant, $p u_Q$ for the count of labels with an original edge entering the open witness cell, $\omega(\widehat q)$, and the weight of the list of Note 671 extended to all nonreal labels. This list requires a full actual closed plane section entering the open cell, negative sign throughout the recorded line and positive sign on some complete crossbar in the strip. The first terms have the asserted moments by Notes 630, 633, 648 and 652. The ghost list uses Notes 671 and 676.

With $A,B$ fixed, retain the cell and record with constant probability upon halving $G$, listing all bounded trim candidates if necessary. The strip before selection and the full list are determined by the retained geometry and the true faces. For a list of size $w$ the probability of fewer than $pw/8$ ghosts is at most $e^{-pw/32}$ under restoration, since each remaining label returns independently with probability at least $p/4$. The transfer of Note 619, with bounded incidence multiplicity, proves the remaining moment.

Remove edge contacts in $Y_K$ and contacts on either extended run. The two-piece argument of Note 637 gives a crossing of the full graph, with strict opposite signs at the blue ends. Take its point $z$ on the wall witnessing the negative end. It is between the straight chord and the roof, hence in the witness cell $Q$ by convexity of the floor. The signs at the ends of the chord show that the plane enters the open cell. Since $z$ is not on an original edge, a short step from it towards any open section point gives an actual relative interior point inside the cell. Charge edges entering that cell to $p u_Q$. Otherwise connectedness gives the entire closed section. Extending both signs along the two crossbars of the witness strip either gives an actual contact on one of the runs or puts the label on the priced list. In particular the argument does not require continuation of an unmarked triangle from $z$ down to the wall chord outside $Y_K$.
