# 740　红侧奇偶性给出另一条蓝边的实际接触费

2026-12-19 · [English proof](#english) · [四角图](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [横贯](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through) · [实际原边](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [平移](727_normalized_directional_prices_from_two_readings_on_the_same_wall.md#main) · [读差集](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#main)

<a id="main"></a>

## 1　在两侧分别测一条弦

在 629 的长列曲面上取一只完整矩形 $K$，两条蓝边为普通真折线 $t,s$。从 $t$ 朝 $s$ 读。用 $U$ 表真屋面，$V$ 表四角上壳，$Y=[V,U]$。对非真面 $T_i$ 仍用 $\mu_i=p+{\bf1}_{i\in G}$ 和实际接触权 $\omega$。写
$$
               x=p\#\{i:\partial T_i\cap Y\ne\varnothing\}.
$$
629 给出这个名单不含 $L$。考察左右两侧从 $t$ 到 $s$ 的真高端点直弦，即 $V$ 的两条红边。$D_1,D_2$ 分别计实际横穿各开弦、穿点在 $T_i$ 相对内部的非真面。按支撑面在起点高度减去真高度的符号分为 $D_j^+,D_j^-$。写 $w(H)=\sum_{i\in H}\mu_i$。

假定无非真面通过四角，角点若有无关支撑平面经过而实际三角形不在场，使用一般小扰动。假定没有非真面整段包含一条边或对角线。下节说明只在使用实际端点与直弦时怎样作约定。

**定理 1。** 同时有
$$
 \begin{aligned}
   \omega(s)&\le x+\omega(t)+w(D_1\triangle D_2),\\
   \omega(V)&\le x+\omega(t)+w(D_1\triangle D_2)
                  +w(D_1^-)+w(D_2^-)+w(D_1^+\cap D_2^+).        \tag{1}
 \end{aligned}
$$
最后一个交集里的项，除前两费外，均在整道 $t$ 上严格正、在整道 $s$ 上严格负。这里的 $s$ 只取本矩形内的蓝边，不能在左式中改用 $\widehat s$。

<a id="two"></a>

## 2　一条或两条红侧

去掉原边名单和实际遇到 $t$ 的标签。若 $T_i$ 碰图，其上等高线是连接图外周两点的一条折线，可退成一段。事实上每个三角片的交线均不会在片内被原边截断，一旦在公共对角线开部横穿就续到另一片。若两片都有接触但都未到对角线，两片将各连接自己的两条外边，必用到 $t$。对角线两端异号时，在承载它的两片中都要经过它的内部，故也不会有孤立的对角线接触。上述论证只在真实接触附近延续，不能凭远处的支撑线相交判定三角形在场。

因 $s$ 是直线段，至多有一个实际交点。因此碰 $s$ 当且仅当恰穿一条红侧。若不碰 $s$，等高线一定横穿两条红侧。后一种情形的端高符号也由两个三角片读出。每片的对角线和红侧都变号，它们的另两个端点必同号。这两个端点恰为本片蓝边的两端。于是每条蓝边上的严格符号一致，两边相反。按是否有负起点得到 (1)。这也证明只要用 $D_1\cup D_2$ 支付全部剩项即可，无须计交点次数。$\square$

四角都在真交线和墙的交处。若第三张实际输入面经过它，且含这点为内点，投影须是相应真实三面点。直接墙在原边投影上，普通角的一般位置排除此事。对 $x=$ 常数的侧，可按 729 第 2 节给全部输入的三面点取不同横标，并与无关决定事件分开。若同一事件本身选出了该横标，三支撑都是真面。涉及输入原边的角接触已在 $x$ 项或由 629 排除。也可直接限制在上述普通角的矩形上。

只测 $D_j$ 时，可沿红侧平行线向内侧平移，再取它同 $t,s$ 的两个真实交点。对未付 $x$ 的标签，各实际横穿点在段及三角形的相对内部，故横穿及方向保持。无接触的紧集有正间距。一般位置可同时避开新端点处的无关入射。样本和所用支撑选择有限，可按有向支撑和岸事前选定平移量。平移后的 $D_j$ 在 (1) 右端仍有效。此处并不把平移后的弦认作 $V$ 上的边。

<a id="read"></a>

## 3　怎样只读起步，不报另一头

给 739 的一份固定表项，含两张上述平移线的竖直截面图。起点在 $t$，并向矩形内走。要求恢复以后读到 $s$ 后的第一小片为止，两张图的真上支撑名称依次相同，且相应各点确为所指端高。允许表项还给出同样读到该位置的一批额外图。对一只已知的 $K$，若截线紧贴两侧，整段上沿直通，且两端在普通真交线开部，722 第 2 节给出这一读法。特别在 $s$ 处需真换面并读出下一张，不能在换面前自行停表。

记 $l$ 为这次换面的次序。739 的 $M$ 支付两侧各自差集的个数，$B$ 支付负起点数，均可对所有这样的 $l$ 共用。不论有多少张额外图，还可用
$$
              |D_1^+\cap D_2^+|\le M+B+\min_j |D_j^+|.           \tag{2}
$$
确实对每张 $j$，左侧名单中不在 $D_j^+$ 的标签属于 $D_1\setminus D_j$ 或 $D_j^-$。这里是最小单张深度，把它换为全部图的交集深度一般须另付费。若其中任一图在 $s$ 之后至多剩 $k$ 片，739 的 $T_k$ 一次支付两侧的全部实际接触，不乘图数。

这些计数在纯标记实验按原数读，在 739 第 4 节的另一实验中按 $p$ 倍原数读。对每份固定表项都有指数矩。若表项本身依赖恢复事件，还要另证保留率和读回重数。

<a id="english"></a>

## English proof

In a rectangle of 629 start at a true blue fold $t$ and end at a second blue fold $s$. Let $V$ be the upper hull of the four corners, $U$ the roof, $Y=[V,U]$ and $x$ the number of input triangles with a boundary edge touching $Y$, multiplied by $p$. This list contains no marked labels by 629. Write $\mu_i=p+{\bf1}_{i\in G}$ for the weights of nonreal triangles, $w$ for their sum over a list, and $\omega$ for the weight of actual contacts. Let $D_1,D_2$ consist of the nonreal triangles transversally crossing the two red chords of $V$ in the relative interiors of both objects. Use $+$ when the supporting plane starts strictly above the roof, $-$ when it starts below.

Use ordinary corners, with no actual incidence with a nonreal face and no collinear degeneracy. Then (1) holds. In particular, contacts with the opposite blue side itself require only the symmetric difference once we pay for input edges and contacts at $t$. This assertion does not concern the whole extension of $s$.

**Proof.** Discard the two paid lists. Cut the graph along its diagonal. In either triangle, an actual contact continues along a line segment until the boundary, since no edge of the testing triangle meets the graph. A transverse diagonal contact continues in the other triangle. If the two pieces both had contacts missing the diagonal they would each connect their two exterior sides, using $t$. Thus any contact gives a single polygonal arc between distinct exterior sides. As $s$ is straight, it is hit exactly when one red side is hit. With no such contact the arc joins the red sides through the diagonal. The signs on the red side and diagonal of each triangle change. Hence the two endpoints of its blue side have equal strict signs, opposite to the sign on the other blue side. This proves (1), including the orientation of its last term. The proof works with actual segments, using the supporting plane locally only where continuation is justified. $\square$

For ordinary long columns direct walls avoid unrelated projected triple points. For a constant-$x$ wall one can use the distinct coordinates of 729 for all input triple points and unrelated determining events. A generating true triple has three real labels. Boundary contacts have already been removed. Alternatively restrict the assertion to regular corners as stated. Move each red side slightly into its column on a parallel line, and use the chord between the new true end heights. After the edge exclusions all transverse actual crossings persist with their signs and disjoint compact objects remain disjoint. The perturbations can be fixed in advance for each oriented wall and bank over finitely many choices. The shifted chords need not lie on $V$.

Use a fixed record of 739 with the two resulting vertical charts starting at $t$, and optionally further charts. The actual scans must agree in support names through the first upper piece following the switch at $s$, with the indicated end heights. For close parallel probes along a true strip with ordinary switches this is the fixed-gap construction of 722. In particular the charts cannot be stopped just before the switch.

The maximum $M$ of 739 bounds both directed differences, and $B$ bounds the counts starting below, simultaneously over all such switches. Inequality (2) follows since any label in the double positive list missing $D_j^+$ lies in $D_1\setminus D_j$ or in $D_j^-$. A minimum of individual depths is used here. Replacing it by the depth of the intersection of all the lists requires a separate argument. With any one tail of length at most $k$, both lists are bounded by $T_k$ independently of the number of charts. Apply 739 first at constant rate to pure marks and then at rate at least $p/8$ to the $p$-weighted unobserved input. Fixed-record estimates still require a retention and multiplicity argument when choosing the record from the full sample.
