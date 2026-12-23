# 1064　连续下层、全避标记原边和逐片指数矩可以同时保住

2026-12-23 UTC · [同墙弦](1063_one_sided_prices_synchronize_all_lateral_chords_of_the_long_columns.md#main) · [整张图册](1062_a_bounded_degree_red_mesh_on_the_whole_original_atlas.md#lists) · [中间切割](1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md#main) · [向角追踪](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　只补墙旁的体积

在 1057 长列曲面上，按 629 只在同一长列内部接合蓝边，沿各列蓝端切开，顶点按相接扇区记录，保留紧曲面域 $S$，即使局部厚度为零也不删点。记真上界 $U$，旧四角下界 $b_D$。上端向上，下端翻转。$N=r^2+mp^3$，权和 1063 相同。

**定理 1。** 有相合的直边三角网和连续分片仿射高度 $a$，满足

* 在每条长列 $D$ 上 $b_D\le a\le U$。在整个边界上 $a=U$。每个闭层 $[a,U]$ 都避开全部 $L$ 原边。真上界在内部局部凹，沿各边界小边仿射。
* 三角网顶点有界度。允许先减去任意仿射函数。$a$ **没有内部严格极大点**。真上界 $U$ 也有不用内部顶点的三角剖分。
* 令 $V_T$ 是红三角形 $T$ 上的闭层，$C_T$ 是三个角处的 $[a,U]$ 竖段的凸包。令 $I_T$ 为接触 $C_T$ 或有原边接触 $V_T$ 的**非真**标签。则对绝对常数 $c>0$，
$$
               \boxed{\displaystyle
                    \mathbb E\sum_T e^{c\mu(I_T)}=O(N).}           \tag{1}
$$
* 在原中间切割之外，已从 $b_D$ 抬到 $a$ 的全部正体积可按期望 $O(N)$ 个四面体切完，开部避开 $L$，每只开部至多遇 $1/p$ 张原输入。

本篇只闭合两套下层之间的衔接。剩下的真实折面仍在 $V_T$ 中，(1) 没有把所有接触 $V_T$ 的整面都包进去。

<a id="mesh"></a>

## 2　按二进层收起一圈分点

每列在一条对角线上分成两片，使 $b_D$ 在其上仿射。即使四点共面也选一条。以内对角线的中点为中心作一系列内缩，比例都在 $1-\eta$ 和 $1$ 之间，$\eta$ 稍后取得充分小。每一圈的红侧采用 1063 的分点按内缩映射得到的位置，蓝侧只留两端。最外圈是原四边形。

1. 第一只内圈保留全部点。在外圈取 1063 的高度 $h$ 及蓝端的 $U$，从第一只内圈开始一律取 $b_D$。
2. 在之后每一步，对每条红侧保留两端及从一头开始每第二个内分点，直到两边都只剩两端。用原来从 $0$ 起的下标，即在第 $j$ 次删点后保留 $2^j$ 的倍数和末点。
3. 相邻两圈只接对应边。每个粗区间与一或两个细区间围成一个梯形，有内分点时将细边的分点连到粗边两端，恰成三个非退化三角形。没有内分点就切一条对角线。最内四边形沿原对角线切开。

每条粗区间用到的细点不超过三个。角点只在相邻两边及相邻两圈内使用，每个实际顶点度有常数界。圈间各片不跨过 $b_D$ 的对角线，因为中心在该线上。除最外一层环带外，高度仍是 $b_D$。最外环带上由顶点逐一比较得 $a\ge b_D$，由 $U$ 凹得 $a\le U$。两红侧相接处的高度由 1063 一致，蓝侧没有加分点。边界由 1063 取等，旧闭层避开原边，故新闭层亦然。内部投影为局部单层，跨墙实际共用同一片或沿较低者直通换片，故 $U$ 局部凹。

列内一点若 $a=b_D$，在 $b_D$ 的一个仿射方向上有过该点的短直段。点在对角线时就沿对角线取。因 $a\ge b_D$，此点减去仿射函数后不可能成严格峰。其余列内点没有新增顶点。墙上每个红网顶点是本列蓝端的端点，或是对岸某列蓝端的端点。前者在边界上。后者若对岸有单格，紧邻的红单位已经外露；否则在这个扇区中对岸的两条蓝端未粘合。即使整个扇区投影角度为 $2\pi$，它仍是裂缝的尖端，属于边界。故无内部严格峰。真实折线沿横向直通，每条都因直线投影在有限网中终止于边界。两线之间的极大行本身为一张平面四边形，保留行端和边界分点即可三角化，不需要内点。同步边界点处按相邻扇区算度数，普通长列墙只有两岸，红蓝直通也只给有界个扇区。

<a id="moment"></a>

## 3　收圈不能按全部分点数复制旧名单

先把 $\eta$ 趋于零，所有组合选择不变。每个角的上下高度连续趋向极限。有限输入的闭接触在 $\eta$ 充分小时只会属于极限名单。对 $C_T$ 用三个角列的凸包取极限。对 $V_T$ 用底点的收敛及 $U$ 的连续性。下高度总不低于 $b_D$。真实原边 $L$ 始终不入。

在一条红侧 $A$ 上，令 $J_A$、$B_D$ 同 1063 第 3 节。每只梯形的极限投影为一个原下标子区间 $J$，所有角列都包含在对应的 $W_j$ 中。对该梯形内每只三角形有
$$
         \mu(I_T)\le C\left(
            1+\sum_{j\ {\rm 参与}}\omega(W_j)+y_J\right),             \tag{2}
$$
其中 $y_J$ 计两类标签的权，即底弦在 $J$ 上的非真接触，以及在 $J$ 上实际到达旧闭层的原边。后一类由 $B_D$ 支付。事实上，去掉原边事件后，若在极限凸包中有接触而没有碰到任一 $W_j$，截线须分开两个生成点。各竖段由同一段直底弦连成一片，故截线必遇底弦。若实际截段在凸包内终止，则原边已在旧闭层。仅在凸包边面上擦过时，或者过生成点，或者沿其支撑边，仍由相同的闭名单支付。对 $V_T$ 的原边接触也属于第二类。每层各粗区间开部互不相交，每条无关截线穿过底弦至多一次，每条原边到达侧面至多一次，端点至多重复两次。同线强制情况由所属标签或闭层回避排除。因而每层
$$
               \sum_{J\subset A}y_J\le C\big(\mu(J_A)+p\# B_D\big). \tag{3}
$$

蓝端梯形在极限只用同一条真实横线，非真接触由 1061 给出的列端价格控制。最内四边形两片在极限用四角凸包和进入本列的原边，沿用 1063 式 (2) 的证明。把这些列价和 (3) 右边一起记为 $d_D\ge1$，有 $\mathbb E\sum_D e^{c_0 d_D}=O(N)$。

写 $k_D$ 为两条红侧的初始小段总数。圈数 $l_D=O(1+\log(2+k_D))$，梯形总数 $O(k_D)$。对 (2) 中的 $y_J$ 用指数减一的超可加性，每层只需另收 $O(\exp(Cc d_D))$，蓝边整层亦同。$l_D^2=O(k_D)$，故缩小 $c$ 后
$$
       l_D e^{Cc d_D}\le C(k_D+e^{c_0d_D}).
$$
最后，一只原分点的价格可按其保留圈数 $\nu_j$ 重复。两端各至多 $l_D$ 次，内部保留至少 $t+1$ 轮的原下标个数至多 $k_D/2^t$，第一圈的重复另加一次。故 $\sum_j\nu_j^2=O(k_D)$。用
$\nu_j e^{Cc\omega(W_j)}\le \nu_j^2+e^{2Cc\omega(W_j)}$
及 1063 式 (1)，合计即得 (1)。实际使用 (2) 时各项只有常数个，以凸性分开指数即可。

<a id="fill"></a>

## 4　已经切去的体积

只有第一环带需要填充。每片下界 $b_D$ 和上界 $a$ 都是仿射的。其极限柱体包含于 1063 的一只 $H_j$，在蓝端则退到一条已定价的横线。因此原输入闭接触的第三矩按这些环带小片可求和。各小片用有界个四面体填满，对非真标签给 $L$ 额外副本，按 631 的局部切割，得到定理最后一项。开部原已避开真面。只在这些柱体内细分，不要求两边公共面用同一组三角形。$\square$

对只用本红网角的任意可直边实现的三角形及其仿射抬升，仍可用 997 的追角法。旧底接触由 $C_T$ 支付。新网的全部闭列只在角点输入，原边使用 $V_T$。这就把 1019–1023 所用的初始局部名单放到了**避开全部标记原边且墙面相合**的余层上，不必另取一套穿过标记原边的底图。在这个切开的曲面上可以取峰预算为零。若重新粘合不同列的蓝端，裂缝尖端可能变为内点，以上零峰结论不再自动适用。

<a id="english"></a>

## English proof

Work on both long-column surfaces in the appropriate orientation. In each quadrilateral take homothetic copies about a point inside the diagonal of its four-corner graph. Leave the entire synchronized subdivision on the outer rim and its first copy. Thereafter halve the number of intervals on each red side, keeping endpoints, until only four corners remain. Triangulate the annular trapezoids by connecting a fine midpoint, when present, to the two coarse ends. Keep the diagonal in the final quadrilateral. The degrees are bounded. Use the synchronized heights on the outer rim and the old graph at every other vertex. Each annular face stays on one old affine piece. The upper bound follows by concavity and the lower bound by interpolation. The outer boundary is exact. All interior vertices of a column have an affine witness line in the old graph, so tilted strict peaks can only occur at the subdivision vertices on the walls. Each such vertex has an exposed unit or an incident blue end. Different columns are never glued through their blue ends. In particular even a full-angle slit tip is a boundary point. Thus there are no tilted interior peaks. Maximal affine rows triangulate the actual roof without interior vertices.

As the rings approach their outer positions, the limiting corner fibres on a red side lie in the priced lifts of Note 1063. A trace on the hull avoiding these lifts must meet the connecting bottom chord or have a rim endpoint in the old layer. These last costs sum to at most the column price at each level, since the bottom is straight and the intervals have disjoint interiors. The same rim estimate covers the entire closed layer. Blue ends collapse to a true crossbar and the central cells use the original four corners. Superadditivity of the exponential minus one allows one extra column price per level. The squared number of levels and the sum of squared repetitions of individual lift names are both linear in the number of initial intervals. Cauchy or Young and the exponential estimates of Note 1063 give (1). Compactness transfers the bounds to a sufficiently thin finite choice.

Only the first annulus has raised volume. Its prisms limit to the priced trapezoids, so local weighted cutting fills it at the target cost. This leaves a continuous floor below the actual folded roof, with no marked rim in the closed layer. It does not estimate all contacts of the entire layer.
