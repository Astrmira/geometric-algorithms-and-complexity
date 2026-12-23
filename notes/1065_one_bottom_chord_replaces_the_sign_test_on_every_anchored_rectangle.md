# 1065　任意宽度的四角图，负端只须检查本墙的一条直弦

2026-12-23 UTC · [旧端点判据](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [同格读数](1054_four_plane_tests_price_any_choice_of_corners_in_a_raw_cell.md#price) · [一端恢复](1060_one_bank_pays_the_four_point_core_at_every_recovered_mark.md#tree) · [对岸竖段](1063_one_sided_prices_synchronize_all_lateral_chords_of_the_long_columns.md#column) · [English proof](#english)

<a id="main"></a>

## 1　价格的使用方式

用 1057 的长列及未删前的选线。上端说明，下端反向。给完整矩形 $K$，蓝端 $s,t$，真高度 $U$，四角上凸壳图 $V_K$，记
$$
       Y_K=[V_K,U],\qquad
       x_K=p\#\{i:\partial_{\rm rel}T_i\cap Y_K\ne\varnothing\}.
$$
这是 629 第 3 节的层，在各列都不低于原 $b_D$，避开 $L$ 原边。此处用的是**同步补带以前**的列图。

一份端点记录 $q$ 是一条内选线在本排某一岸上的端点，带所属 $Q$ 和这张正厚侧面 $F$。允许在带格中用远端。也允许非条格的常规排端普通折线与正侧的接点。每份记录带该点的两张真面。记 $\widehat q$ 为穿过这点的整道实际真交线间隔，在原端或第三张真面处停止。记 $\omega$ 为非真标签闭接触权，$\mu_i=p+{\bf1}_{i\in L}$。

给 $s$ 的记录要求 $s\subseteq\widehat q$，记录点在 $s$ 上；该墙穿过 $K$，从 $s$ 直达 $t$，允许为外侧本身，沿途 $F$ 都紧接同一个真上沿。$t$ 的要求对称。见证排可以在矩形外紧邻它，不要求在这一排上两个高度之间都未选线。

**定理 1。** 有与实际取用无关的价格 $D_q\ge1$，对所有合格的矩形和记录同时满足
$$
  \boxed{\displaystyle
       \omega(V_K)\le x_K+D_{q_s}+D_{q_t},\qquad
       \mathbb E\sum_q e^{c D_q}=O(N).}                            \tag{1}
$$
每道内选线只产生两个岸记录，非条格的排端按入射计。没有沿排读遍所有换面，也没有按见证所在格的投影边数重复支付该格。

<a id="chord"></a>

## 2　给每个岸记录附上两个尖端

$F$ 投影为一段，令 $\ell_F$ 为其两头**上**端点连成的空间弦。令 $W_q$ 为从 $\ell_F$ 到 $q$ 的竖段。用以下三项，另加常数。

1. $\omega(\widehat q)$。
2. $\omega(W_q)+\omega(\ell_F)$。
3. $p$ 乘以在 $F$ 相对内部横穿、原边进入 $Q^\circ$ 的未标标签数。

第一项只需一个可恢复点。非条格用本点，在带格中可改用选线的来源端，因为两点在同一间隔。在只降真的小表上保住该点及定义对，沿真实交段的两个方向分别读到首次补回真横穿。大表间隔遇到的纯标记都在这两段失败前缀上，条件指数矩有界。只删纯时固定真间隔，保住同一记录，用 619 的二项下尾转移。如记录点临近间隔端，只需丢弃有界个定义关联。两次小表的记录数期望均为 $O(N)$，同一恢复点在原侧内的使用重数有界。这里没有把真间隔的一次价格直接按可能无界的记录数乘开。

在带格，第二项用 1060 的逐名核心和来源整列、横线。$\ell_F$ 属于四尖端凸包，$W_q$ 属于它与来源整列和横线的凸包。第三项也已由逐名核心支付。

在非条格，给每个名字另附 $\ell_F$ 的两端，**按名字重复列出**。保住这个名字的局部证据后，只须保留两端投影角及相应高度的局部支撑。扩大后的格仍受这些支撑限制，在原正侧上包含旧线段，而两端不能向外移。故小表在该名字处仍能报告两个相同的端点。用的是原始格的完整投影侧，不是被同步标点分出的短区间。恢复代价和每项重数都为常数。对这些名字用 1054、1061，便有第二项。每条在侧面相对内部横穿的无关原边进入 $Q^\circ$，其有效竖切分开所附两端，第三项也由 1054 的前三位支付。因而上述各项之和有 (1) 的指数估计。

<a id="proof"></a>

## 3　把横贯的交点移到预定的弦上

取遇 $V_K$ 的非真标签，去掉碰到 $Y_K$ 的原边及接触两道 $\widehat q$ 的标签。若其支撑高度为 $H$，先看支撑平面与四角图的截痕。图由一个或两个仿射三角形组成，公共对角线上至多一个零点。非退化的截痕在每片上为直段，除非已经到外边界，否则在对角线另一侧继续。含实际命中点的连通段不能中途变为支撑延长线，否则原边遇 $Y_K$。故其两端都在红侧。每红侧仿射，只能各有一个零点，这条截痕已用去两侧的零点。若蓝端另有异号，则沿四角循环共四次改号；四角图的两片此时各连相邻两条外边，不可能出现这条连两个红侧的截痕。只在角或沿边取等的强制情形由端线名单或一般位置消去。因此两道蓝端确实一负一正。

只用负端 $s$ 的记录。沿见证墙从 $s$ 到 $t$，四角图上的截痕有一点 $z$，因为它横贯两侧。$V_K$ 凹，在两端取 $U$，因此
$$
             \ell_F\le V_K\le U
$$
在这段墙上成立，$z$ 是 $F$ 中的实际接点。整个墙内 $H$ 在 $s$ 处低于 $U$，在 $t$ 处高于 $U$。若 $H(s)\ge\ell_F(s)$，其支撑在 $W_q$ 上有接点；否则由 $H(z)\ge\ell_F(z)$（这里用 $z$ 的投影作自变量），它在负端到 $z$ 的 $\ell_F$ 子弦上有接点。从 $z$ 到这个接点的直段在凸侧面 $F$ 中。若没能到达，必遇实际原边。

若这段路上有实际原边在 $F$ 的相对边界终止，它与该边界的一条棱相遇。真支撑之外的原边不会在轮廓折棱上偶合，沿本侧的标记原边则须另行检查。本墙是输入边 $e$ 的竖平面，若终止在本墙内的原边就是 $e$，则标签为墙主，逐名字的常数项即可支付。其余真实横穿的标记原边不能进入 $Q^\circ$，故只剩第三项。这样把潜在的中途截断也包括在内。两端的固定费用总和即给 (1)。$\square$

<a id="english"></a>

## English proof

For each endpoint record keep the full real pair interval, the chord between the upper tips of its positive side, the vertical lift from that chord to the record, and the unmarked rims crossing the side. Price the interval from one recoverable end by restoration in both directions, then transfer the original count by pure deletion. In a band use the source fibre, the true crossbar and the per-record four-tip hull. In a nonband attach both endpoints of the entire projected side to the record. Retaining their local supports prevents extension of the side. The four tests of Note 1054 pay for the chord and the entering rims, with the record as the unit of counting.

Remove actual rim hits of the rectangle layer and actual hits of its two terminal real intervals. A remaining trace crosses from one red side to the other. The two affine triangles of the corner graph cannot connect opposite sides in the alternating four-sign case. Thus one blue end is strictly negative for the input height minus the true height, and the other strictly positive. On the negative witness wall the actual trace has a point between the fixed chord and the true height. Following its supporting line toward the negative end reaches the vertical lift or the fixed chord. The side is convex, so any interruption is a rim contact, with the wall owner counted separately. These are precisely the priced terms of (1).
