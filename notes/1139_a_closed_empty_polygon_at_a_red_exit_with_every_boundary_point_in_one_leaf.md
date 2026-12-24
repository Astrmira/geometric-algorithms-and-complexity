# 1139　每个剩余出口都能指定一只闭合空多边形，整圈同室

2026-12-24 UTC · [整列](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [局部选线](1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md#main) · [外侧](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#orders) · [实际侧面](1130_both_observed_input_faces_reach_the_real_roof_in_the_same_active_leaf.md#cap) · [竖降](1138_descending_vertically_to_either_of_two_nonreal_rays_before_reversing_to_an_exit.md#sector) · [English proof](#english)

<a id="main"></a>

## 1　用整列的弦决定方向

按 1130 在选择实际出口后作独立观察。用 $r$ 表示当下尺度，$W$ 为二进操作宽度。对用作出口的那侧，在 $J$ 的本岸取包含该侧的**原长列** $D_0$，把侧面放大到这列的整条侧面 $D$。其底弦 $b$ 取整列两头的真高度。固定水平参数 $s$，用线性函数
$$
                            z-b+\delta s                          \tag{1}
$$
决定每张截段的上行方向。$\delta>0$ 足够小，只用于打破相等，原来非零的斜率符号不变。每个 $D$ 对所有操作共用一次选择。树深 $k\ge1$ 在这一档给定，只用 $H$ 选树。

**定理 1。** 删除期望至多
$$
                    C r^2\mathcal A(c^k)/W                        \tag{2}
$$
次实际观察记录后，余下每处 $x$ 都有一只位于 $P_e$ 的闭凸多边形 $C_x$，边数不限。

1. 它在 $D$ 内，严格高于底弦。$x$ 是唯一使 (1) 取最小值的顶点。每条边都在一张 $H$ 实际片上，遇到相邻边的标号不同，所有顶点都是普通横穿。一个标号只给一条边。
2. 内部没有 $H$ 截痕。边的相对内部只有定义片，顶点只有两张定义片，整个多边形没有任何 $H$ 原边点。
3. 全部边界在**同一**开叶室中，所有边的支撑标号在这只室中活跃。这里没有要求多边形内部也在该室。
4. 对给定 $e$ 和给定几何多边形，这一端向最多有两个不同的 $x$ 可被选为上述出口。对给定 $W$，同一多边形承载的实际退出次数至多 $C W$，这一条在全部优先数给定以后仍成立。

<a id="whole"></a>

## 2　把所有截段一直延长到扇区边界

完整矩形靠外侧的一列是原长列的一段。内部蓝配对只在同一原长列中继续。两头取真值及凹性给 $b\le V_J$ 于共用的红侧。由 1071 引理 2、1130 第 2 节的论证，放大的侧面仍在真空隙内，允许在上沿碰到真面，每处普通横穿仍零绕行可达。此处只用原长列自己的正侧。即便放大后对岸有单位归入了单格列，1066 的局部配对和实际墙片仍在删单格以前成立。

从 $x$ 沿两张非真片各取 (1) 增大的一向，$z-b$ 非减。从 $x$ 到真上沿间若先遇实际端，则从这个端沿原截段可倒达 $x$。按 1138 引理 1 用零竖降和全部实际端，只损失 $O(|H|^2)$ 个不同起点的条件期望。现取 1138 的扇区 $P(x)$。其中 $z-b$ 始终不小于在 $x$ 的值，故那里的竖降论证保持成立，唯一极小性改用 (1)。

再按 1138 式 (2) 去除扇区含有实际端、首零位置或表内非近横穿的起点。包括扇区边界。于是每张进入扇区的观察截段，在扇区内与它的支撑直线完全相同。只擦到一点的情况也不会留有断口。观察原边的主人在切片只给该原边，由闭层回避排除。

取 $x$ 处位于两所选方向之间的紧邻开扇区，在 $P(x)$ 中沿全部其他截段所在直线分割，取该扇区所在室的闭包为 $C_x$。这里只用实际碰到 $P(x)$ 的截段。靠 $x$ 有正面积，且交半平面给凸多边形。原扇区边界已由两片和真上沿给出，所以没有人工边。边上额外横穿会把这条边截断，顶点处第三张片由一般位置排除。这证明前两项。

<a id="leaf"></a>

## 3　不按边数乘损失

每个顶点都是零绕行的近横穿。从任一顶点沿所用的一边出发，若遇到零集，必先经过该截段从某一原端算起的首零位置，见 1128 第 2 节。因此整圈不遇零集，连通性给出同一开室。各边的标号从各自顶点沿一个方向到实际原端，从而在本室活跃。可保留这些有限道路再收紧叶室。

所删起点可在看优先数以前全部列出。条件于几何和观察表，固定 $x$ 在这档使用的期望次数为 $O(1/W)$，见 1130 第 3 节。乘上 1138 式 (2) 及实际端费用，用 $\mathbb E |H|^2=O(r^2)$ 得 (2)。若只给定一个固定 $k$ 用于所有档，可直接对 $W$ 求和。

<a id="unique"></a>

## 4　给定截面只用常数个起点

固定一只实际出现的 $C_x$。在它的相对内部取一点 $a$，其投影避开有限个换面和侧端。对任何给出同一多边形的读法，$a$ 都在同一个真空隙里，沿本端向首先碰到的真高度相同。在那张开真面上，沿该观察墙、在给定一侧，紧下方只有一只紧邻格和一份原单位。因而每一侧只有一个包含它的原长列，整列底弦固定。由 (1) 的唯一极小性，每一侧只能用一个 $x$。给定 $x$ 以后用 1135 第 2 节的确定性 $O(W)$ 重数，即得最后一项。$\square$

关键在于方向由整列决定。若让同一侧不同操作各自使用短窗口的底弦，即使有同一个多边形，也不能从这个极小性直接推出常数种起点。

<a id="english"></a>

## English proof

Extend the side to its original column. Its chord lies below the window chord. Choose the increasing directions on the two defining traces using height relative to the original chord with one fixed tie breaker. A premature physical endpoint reaches the start by the reverse test of Note 1138. The whole sector stays strictly above the chord. The same test simultaneously excludes physical endpoints, first zeros and accessible nonnear crossings anywhere in the sector. Every trace meeting it now agrees there with its supporting line. The cell incident to the two chosen rays at the start is a bounded convex polygon with actual sides and empty interior.

All its vertices are near. Leaving the leaf along a side would pass a first zero. Thus the entire boundary stays in one leaf with active supports. The fixed exit multiplicity estimate gives (2). From an interior point of the polygon the nearest real roof and the adjacent original column on each side are fixed. Its minimizing vertex is unique per side. The deterministic bound of Note 1135 gives the last assertion.
