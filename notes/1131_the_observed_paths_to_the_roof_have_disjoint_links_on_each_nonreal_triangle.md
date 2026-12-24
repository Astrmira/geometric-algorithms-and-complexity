# 1131　把到达真上沿的路径画回两张非真片，所得直段可在同室连成少数几组

2026-12-23 UTC · [室内三重交](881_a_vertex_star_and_the_number_of_distinct_plates_on_an_escape_path.md#main) · [岸和盘](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#flat) · [提前分组](1076_localizing_long_rows_before_cutting_the_passive_traces.md#early) · [两张定义片](1130_both_observed_input_faces_reach_the_real_roof_in_the_same_active_leaf.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只画非真片，保留实际高度

在 1130 的同一只深度 $k$ 的树上，使用同一端向的任意一批通过第 1 项检查的路径。每条从实际交对的观察点 $x$ 出发，沿 $P_e\cap T_i$ 到真上沿，$i$ 是两个非真定义标号之一。路径起点至终点以外全在该闭红侧的真空隙中。把它在每个途中经过的 $H$ 普通横穿处分段。每一小段称为一条连线。相同几何连线仅取一次，方向以后再指定。

在每个开叶室里，把活跃非真载片 $T_i$ 沿**全部其他活跃观察片**的实交切开。暂不切被动片。所得片的每段真实交线开间隔按两侧分别作岸，遇活跃第三片、实际原端或离室就断开。两张载片给同一实际交线的间隔使用相同分点。记 $B_k=(1+k)^2 2^{-k}|H|^2$，$Y_1$ 如 1076。

**定理 1。** 这些连线有以下共同结构。

1. 每张载片上的开连线两两不交。每条都留在一只叶室并连接不同岸。在同岸同侧的接点互异。
2. 按 885 的围盘关系分组，所用岸数及组数合计为 $O(B_k+Y_1)$。每组的首末连线和两岸上的相应子段围成空的凸四边形。单条组只记一条线。空指无其他**本室活跃**片穿过其相对开部。组内接点按两岸单调配对，同岸不同组所占的闭区间互不交叠。
3. 对任意固定 $a>0$，若 $k=\lceil b\log_2(2+W)\rceil$ 且 $b$ 依 $a$ 取得充分大，则两端合计的岸数和组数的期望为 $O_a(N/(2+W)^a)$。这一取法与 1130 相容。

<a id="disjoint"></a>

## 2　为何不同观察墙上的连线不会在片内交叉

先同时保留 1130 所需的有限实际道路再收紧叶室，按 540 取正则边界。1130 保证连线和两端留在同一室，所有实际经过的横穿都是这只室的活跃片所给。连线内部沿同一条实际截痕走，已经在全部 $H$ 横穿处分段，故不碰其他活跃片。若一条连线两端接到同一标号，则同一条实际直交线与 $P_e$ 有两个普通横穿，不可能。

固定一张 $T_i$。来自同一观察边的路径在同一条直线上，全部按同一份 $H$ 交点分段。共用部分在分段后相同，已去重。若两条不同观察墙上的开连线相遇，在这个空间点朝所用端向读紧邻真高度，必须得到同一个真上沿点。因为两条路径各自在原长列的闭红侧上，开连线严格在上沿以下，且到上沿之间竖段内没有真面，见 1071 引理 2。

现在看该上沿点。它若在真实换面上，两道投影墙同时经过同一道实际换面，违反一般位置。这里两换面支撑都不能是这些墙的主人，见 1059。若在单张开真面上，两道红侧在同一空隙的同一上沿交叉。但 1066 保留下来的每道红侧在开行内都有完整的紧邻两岸，这个投影点的充分小邻域正由这两岸覆盖，上沿下的相邻开空间被两侧分完。另一条横穿墙不能同时有这样的两岸。原始墙在别的高度的相交不影响此论证。换面点及开行外的轮廓或特殊角也不能成为内部的缝端，见 1066 第 1 节。因此开连线互不交叉。

同一岸内点是 $T_i\cap T_j$ 上的一点。不同墙的普通横穿不会在同一点发生，墙主是 $i,j$ 之一的情形已经由原边回避排除。在同一墙上，该点每侧的紧邻连线唯一。因此固定岸侧接点互异。

<a id="size"></a>

## 3　只在用到的片上数顶点

按 540–541 的板边界与成对交段计数，室边界、原端和活跃交段在活跃三重交以前的合计复杂度为 $O(B_k)$。只保留含连线的片。若一个活跃三重交邻接这种片，从该点沿片内走向所选连线的一个接点，再按 1059 的零绕行通路走向生成原边。第一段只在载片上，且接点处至多遇一张另外的活跃片。第二段从接点以后避开其他初始片，可在遇到室外时停下。故在 881 只检验活跃初始片时，该顶点属于 $Y_1$。局部入射有绝对常数界。与 1076 第 2 节相比，载片现在是非真片，起步的开部仍避开其余全部活跃片。

于是这些片的岸数、边界和孔数总和为 $O(B_k+Y_1)$。用 885 引理 1 及该篇第 2 节的平面论证，给出第 2 项。具体地，两条围盘的直段在两岸分别取同侧，两岸子段和它们围成的简单四边形的四角均为凸角。盘在片内，故正是这个四边形。相邻空盘可合并；在其岸段内部起步的另一条连线不能横穿两条外连线，必须通到对岸且并入同组。

最后，如 1076 式 (2)，$\mathbb E(B_k+Y_1)\le C N[(1+k)^2 2^{-k}]^\eta$，取 $b$ 充分大。$\square$

分组只合并从同一张非真载片上读出的相邻交点。不同 $x$ 的选择条件和中间未画出的被动痕迹依然存在。

<a id="english"></a>

## English proof

On each nonreal input face draw the observed paths from a red exit to the real roof. Split at every observed crossing and identify coincident links. Two links in different observation planes cannot cross in their interiors. At a common point they would see the same nearest real roof on the chosen side. Inside a regular face each red contact has two complete adjacent sectors there. A second transverse contact is impossible. A crossing of both walls at a real switch is excluded by general position.

Cut the carrier in its leaf by all other active observed faces. The links are disjoint proper arcs between different banks. A triple adjacent to a used component can reach a link endpoint and then a generating edge, meeting at most one additional active initial label. Thus the used boundary complexity is $O(B_k+Y_1)$. The disk grouping of Note 885 gives disjoint ordered lists on each bank. The last assertion follows by the stated choice of depth. Passive obstructions have not been discarded from the actual cutting problem.
