# 942　每次换旧端都回到同一个实际交点

2026-12-23 · [四角图接触](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [延长矩形](839_extending_merge_intervals_by_a_variable_distance.md#order) · [指定侧的相交对](939_decoding_partial_segments_and_lines_selected_along_an_axis.md#record) · [贯穿与终点](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#route) · [另一侧的原边](941_tracing_a_preserved_band_through_a_smaller_table.md#price) · [English proof](#english)

<a id="main"></a>

## 1　问题在两份名单间的乘积

采用 940 的一批蓝并，所有几何、插入次序和选中的根均已固定。写成在新缝 $e$ 右侧，另一侧取镜像。右墙 $f$ 比 $e$ 早，实际全宽为 $D$。所有见证固定为 838–839 所取的位置、方向和原排。对同一分界要用两岸或两向时都计，种数有绝对界。记分界或外端 $u$ 的 936 名单权为 $c_u$。取位于一棵选中子树 $B$ 的贯穿对，记它在 $e$ 处的实际公共点为 $P$。

本篇把这份权积归入下面五种费用之一。

1. 936 的短名单平方，含原边检验及在根上用到的两个端价；另有 940 式 (1) 中的原边项。
2. 某一份端表的平方，按端合并，同一对不因走过许多中间节点而再计。
3. 939 式 (4) 的端线相交对，以实际给定的起步记录记账。
4. 941 的 $R_\sigma$，只在所需方向不能直接读取且有一张原边进入任务区域时使用。发生在见证红墙上的那一点也要记下。
5. 940 式 (6) 的终点，允许常数道早于 $e$ 的红接触。

要说明的重点是，第一、二项无需把两份名单中任意一份按整条下降链重复平方，也无需每次支付新旧名单之间的乘积。第三、四项的出现次数见下一篇。

## 2　先把标号的来源收紧到一端

说标签 $i$ **指向 $u$**，若它实际碰到 $\widehat q_u$，或在见证墙上 $u$ 的真高度位置，仿射延长严格低于该高度。只有在证明了 $i$ 属于该端固定名单以后，才把它当成该端的价格。

给节点 $A=[u,t]$，两端顺序也可反过来。实际的 $K[A]$ 使用墙 $e,f$，延长的 $J_A$ 再向左添 $h_A=\max(\delta_u,\delta_t)$ 列。由 710，实际遇到 $V_{J_A}$ 的标签可以划给以下三类之一。

* 原边进入 $Y_{J_A}$，收费 $x'_A$；
* 属于 $u$ 的固定名单，且指向 $u$；
* 属于 $t$ 的固定名单，且指向 $t$。

这是 710 证明本身的分类。实际触及任一蓝整段时按该端计。否则排除闭层原边后，等高折线横贯两红侧，在一条蓝边上全负，另一条上全正。取负端的见证，墙上的符号已经成立。即使标签后来是由该格的入边名单支付，这个符号也没有丢失。不能倒过来假设名单的每个成员都指向该端。

先排除一张原边进入 $Y_{K[B]}$ 的情形，用 940 (1) 的末项，其余均在此条件下。贯穿段在 $e$ 上的点 $P$ 位于某一步 $I$ 的两个孩子图与新图之间，选这一步。对于过 $P$ 的任一标签，在该侧墙从 $P$ 沿其截线向本步下弦不高于该线的一个端点走。下弦仿射，终点处上下图相等，所以在到达端点前或当时必先遇到一个孩子图。由于这段在 $Y_{K[B]}$ 里，原片一直存在。两张标签分别追踪，它们可以到达不同的孩子，即使 $P$ 的投影只在一个孩子内。对实际碰到的孩子 $C$ 也能找到同标签与 $V_{J_C}$ 的实际接触。理由见下段。

**追到较宽的图。** 若在 $K[A]$ 上一张实际标签高度介于 $V_{K[A]}$ 和 $V_{J_A}$，且在此投影以上、$Y_{K[A]}$ 内没有它的原边，就必遇到 $V_{J_A}$。的确，$V_{J_A}\ge V_{K[A]}$，因为宽图凹，且在窄图的四角取真值。在含起点的窄图三角片上，朝一个标签高度不低于窄图的角走。沿途不低于窄图且在第一次碰到宽图以前不高于宽图。在该角两图相等，所以实际接触存在。这里 $Y_{K[A]}\subseteq Y_{K[B]}$，只要 $A\subseteq B$，因为同宽缩短行区间提高下图。后者也可在宽矩形的对角分片上用凹性验证：子图在四角是旧图的上界，若旧对角穿过子图，须检查其穿出子矩形的两个点；它们在子图蓝边的真线上，故子图在旧对角上亦不低于旧图。

按上述分类，过 $P$ 的两张若都可按 936 的 $U_I$ 收，便用该步短名单平方。若 $I$ 为根，可把两端都作为短名单。否则至少一张指向本步可能沿链复用的旧端 $u$，且在该端名单中。下面不沿链收费。

<a id="climb"></a>

## 3　上行时只换端，不移动出发点

对所给的端 $u$，取 $B$ 内含本步且仍以 $u$ 为端的最大节点 $A=A(u)$。若 $u$ 在 $B$ 的内部，它是一个分界，$A$ 是第一次分出它的那个节点的一个孩子，另一端 $t$ 在树上更早出现。若 $u$ 是 $B$ 的边，直接取 $A=B$。$P$ 始终在 $K[A]$ 的 $e$ 侧，严格高于 $V_{K[A]}$，因为它高于所取步骤的新图。

若 $P$ 不高于 $V_{J_A}$，按追到宽图的论证，两张都实际遇到 $V_{J_A}$。若高于，就在 $J_A$ 中顺实际交线走向 $q_u$ 所在的红墙。这个方向由投影上墙的位置决定。$P$ 在 $e$，交线向右贯穿至 $f$。需向左时，从 $e$ 反向延长。到达目标墙前，非空的行区间两条蓝边上 $V_{J_A}=U$，所以不可能在严格夹层内由蓝侧逃走。进入前方一堵墙时仍在两端之间。先到达下面三种位置之一。

* $V_{J_A}$。两张都实际遇到这张图。
* 实际原片一端或真屋面。此时到达了 940 的 $\chi$ 的端点。
* 见证墙的严格夹层，进入第 4 节。

从 $P$ 起的途中若先有第三真面，立即按第二项停止。遇真下沿时必已到图，因为每列实际间隙包含图至屋面的整层。起点等于目标墙时不必行走。

每当两张都遇 $V_{J_A}$，若 $A=B$，按该根的两端和 $x'_B$ 的平方和支付。若 $A\ne B$，把每张按第 2 节分到 $x'_A,u,t$。未用到 $t$ 时，按 $(x'_A+c_u)^2$ 支付。用到 $t$ 时有一张指向 $t$，且在其端名单内。此时**回到原来的 $P$**，以 $t$ 为端、以 $A$ 为当前节点重复。$A(t)$ 至少包含 $A$ 的母节点。因而过程严格上行。特别地，不需要证明两只不同宽度的延长层互相包含。

<a id="side"></a>

## 4　与预读的岸相接

到达 $q_u$ 的位置时，交点高于 $u,t$ 在这条墙上的端点弦。即使这是 $J_A$ 的内部墙也成立，因为 $V_{J_A}$ 凹且在两蓝线上取真值。按 641、656、839，见证所用格 $Q$ 的同一排在此墙上覆盖整个 $[u,t]$，两横线可直通本排。对岸可以是一只删去的单格。$Q$ 的下沿凸，在两端都不高于真上沿，故交点严格在 $Q$ 侧面的高度间隙内。

假如该墙可以作为 782 §3 的截线侧，就在该处向见证格内作事前选好的微移。交点在两张实际片的内部且各不等式严格，故仍在开间隙内，仍高于 $u,t$ 的端点弦。若有物理段端或真实第三面同时到达则已按终点处理。指向 $u$ 的那张标签若碰端线轴，直接用 939 第二类。若它起步偏低，则在微移后的截面上，从交点向 $t$ 走，按弦的仿射性，在 $t$ 处其延长必高于上沿。到第一次与真上沿相遇前，这条线高于端点弦，所以高于下沿。故它实际升过上沿，或有原边进入 $Q^\circ$。另一张若也偏低，同理。使用 939 第一类。这里所用微移要同时保留两条真横线及其间的相对开部。可在所有有限输入关联的严格邻域中统一选定。端点在闭侧的极限按相应原排入射，不用恒等于微移后的高度。

剩下的是切开格的非指定横侧，或带格的非来源直接侧。若任一实际标签的原边进入 941 的任务区域，按这堵墙上的交点给 $R_\sigma$。注意这一项在**到达本墙的当时**登记，不换用另一岸的墙。否则两实际标签在 $Q$ 该排行区内的截面都是完整的。确切地，开格与开排投影柱的交为凸开集，该面在墙上的相对内点可微推进入开集。平面截面连通而无自身边界，取闭包即可。带格用全格。

现在沿同一交线走向这只 $Q$ 的另一道红侧，即 782 允许预读的一侧。区分两种走法。

1. 本排的 $[u,t]$ 在 $J_A$ 内。这是所用列在原延长矩形中的情形。保持 $V_{J_A}$ 作下图。若碰到它，回到第 3 节的双标签分类。若碰上沿或先遇真面，用终点。
2. 本排的 $[u,t]$ 在 $J_A$ 外。此时所借墙一定是 $J_A$ 的一条外红侧。取本排 $[u,t]$ 的四角上壳为下图；两张下图在公共红侧都是**同一条端点弦**。该上壳在 $Q$ 内，因为两端真高度决定的四角都在闭凸格中。遇到真面仍按终点。若先碰这张新下图，则每一张标签或实际碰到 $u,t$ 的某条普通真交整段，或实际碰到公共红侧上的弦，后者即遇到 $V_{J_A}$。这是 637 §2 的两片论证，所需的完整性刚已证明。故两张仍可按 $x'_A,u,t$ 分类，直接碰轴者也指向该端。

为确认走法穷尽，$q_u$ 所在墙在 $J_A$ 内部时两岸都已由原配对列给出；在最外侧才可能用到没有收入的对岸。每一岸在这堵墙上的整个区间都是同一排，内部相邻单位沿同一普通真线相接。沿本排走到另一红侧，各蓝折线都在该排两红侧间直通。不能因为投影上还有别的格相叠而跳到另一个高度区间。若在走法 1 中沿来路折回，收费仍只看原点和最终结果。

全程高于下图而到达可读侧时，交点仍高于这里的 $u,t$ 弦。若原来严格偏低的标签在 $u$ 上改了符号，由本排完整截面可知它实际碰到 $u$ 的普通真交整段。于是到达时仍有一张是轴标签或严格偏低。再用上述 939 估计。

## 5　到真正终点只需有界的先后秩

行走前遇到的第一处原边属于交段自身的一个标签，第三真面则是真实相交三元组。二者都是 940 定义的端点。在 $J_A$ 内部，$K[A]$ 位于 $e,f$ 间，严格在二者之间的红缝在加入 $e$ 时均未入场。向左延长的 $h_A$ 列按 839 引理 1，逐段在红拆前的旧块内，内部亦无先加入者。因而向一个终点所走的部分，除了 $f$ 和最左墙外，红缝全晚于 $e$。若再走出一只未收入 $J_A$ 的见证格，直到其对侧之前是在一个开格内，不能再遇到 940 的新红接触。在实际三维开点处，一只正厚开列所属的开格唯一，另一高度投影过来的红墙不算。沿同一直线有折回时，从 $P$ 到实际端点的直段包含于刚走过的部分。故 940 (6) 可取 $b=2$，即使把两道外墙都列为例外也足够。

## 6　同一账单不因上行重收

对每个贯穿对只保留最终一次收费。以 $d$ 表示原批的各分界和外端。除第 3、4、5 类外，每批的权积和至多
$$
 C\left[\sum_{B\in\mathcal B}x_B
                  \Big(x_B+\sum_{J\in\mathcal F(B)}\omega(V_J)\Big)
          +\sum_I(U_I^2+(x'_I)^2)+\sum_d c_d^2\right].            \tag{1}
$$
第一项按 940。第一次用两张短名单时只收该步的并表平方。对每个 $u$，$A(u)$ 在选中的子树内至多有两份，分别在分界的两侧。若 $u$ 是所选区间的边，只会在两棵相邻子树的根处用到。按 $A$ 计时每个节点至多从它的两个端进入。每份 $(x'_A+c_u)^2$ 都是按整份并表的权积和计，曾经从哪一步到达这里并不增加某一对的重数。根上的两端同理。端线相交对同样按每个 $u$ 的整张相交表收费一次。第 4 类则**不能**这样把整只格的上界复制给每个 $u$。

<a id="english"></a>

## English proof

Fix the point $P$ where a through pair meets the new red wall. Discard rim exceptions in the actual selected layer. At $P$ a single step covers the point. Both labels meet a child graph. Each also meets the extended child graph by moving across a triangle of the narrower lower graph toward a corner with nonnegative sign. Classify contacts as a rim or by an endpoint. In the endpoint case the actual label meets the ordinary axis or is negative at the specified endpoint. If the short lists suffice, charge their square.

Otherwise keep a signed or axis label at the old endpoint $u$. Take the largest node $A$ still having that endpoint inside the selected subtree. Start at the original $P$. If it lies below the extended graph, chase both labels to this graph. Otherwise follow their common line toward the witness. Any exit through the graph again gives two contacts. Either pay the square of the rim and the current endpoint list, or choose a label assigned to the older endpoint $t$ and restart at the very same $P$. The maximal node then grows strictly. At the selected root both lists may be paid. No nesting of the extended layers is needed.

A crossing arriving at the witness lies above the chord. A prescribed probe uses Note 939. At a side where that probe is unavailable, count a rim in the run by Note 941. In the absence of such rims, both sections in the run are complete. Move along the pair to the other side. Inside the extension retain its lower graph. Outside it use the four-corner graph of the borrowed run, which agrees on the common chord. A label hitting the latter graph meets an end axis or the common chord. A negative sign changing on the way gives an actual axis contact. This yields the same classification or the prescribed probe. Real terminations in either motion have at most two earlier red walls on the way from $P$, so Note 940 applies. Charge only the final outcome of this procedure. This proves (1) and leaves the repeated cell charge to be counted separately.
