# 875　有序障碍的横向投影给出直通路径最小费用的双向界

2026-12-19 · [English proof](#english) · [切口收费](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#paths) · [三条路径](866_switches_between_lower_and_upper_paths_in_permuted_hole_arrays.md#paths) · [整组截短](872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#main)

<a id="main"></a>

## 1　一个平面图问题

把矩形 $R$ 用若干条贯通的竖线分为正宽的条，竖线和两侧边统称墙。给出两两不交的闭连通障碍 $K_1,\ldots,K_m$，各是有限个正宽闭轴平行矩形的并，允许高度为零。每块的左右边都在墙上。障碍不碰上、下边，可碰左、右边。设已有一个编号，使得

> 在任一竖线上，若 $i<j$ 且两者都出现，则 $K_i$ 的每个点都严格低于 $K_j$ 的每个点。

不要求一只障碍与同一竖线的交为区间。一条的开部去掉障碍后，每个连通块都是开矩形，作一点。两相邻条通过共墙上每段未挡住的正长开区间连边，按极大开区间计。所得图记 $G$。从左到右定向。计费路径取任意有向路径，包括任意起点、终点。反馈集 $F$ 要使 $G-F$ 作为**无向图**无环。

令 $I_i$ 为 $K_i$ 的闭横向投影。若 $i<j$ 且 $I_i\cap I_j\ne\varnothing$，画 $i\to j$，只共一点也画。取可达偏序。称不碰左右边的障碍为内部障碍。先取全体的可达关系，再限制到内部障碍。记所得偏序的宽度为 $w$，即最大反链大小，空集取零。

**定理 1。** 在所有反馈集的分布和确定选择中分别取最优，则
$$
  \boxed{\quad \frac{w}{2}
  \ \le\ \inf_{\mathcal D}\max_\pi\mathbb E_{F\sim\mathcal D}|F\cap E(\pi)|
  \ \le\ \min_F\max_\pi |F\cap E(\pi)|\ \le\ w .\quad}          \tag{1}
$$
下界只需两条事先固定的路径。删去任意一些点或边后上界仍成立，下界未必保留。

<a id="upper"></a>

## 2　一条链只收费一次

先用 $w$ 条链覆盖内部障碍。为完整起见，在偏序两份副本间按严格可比的方向连边，取最大匹配。设元素数为 $m'$、匹配数为 $d$。匹配顺次相接给 $m'-d$ 条链。从左侧未配点出发，沿非匹配边向右、匹配边向左取可达集 $Z$。右侧可达点全已配，否则出现增广路。左侧不在 $Z$ 的点及右侧在 $Z$ 的点合成一个大小 $d$ 的顶点覆盖，每条匹配边恰贡献一端。两副本均不在覆盖内的元素至少有 $m'-d$ 个，且互不可比。由链覆盖反向计数，$w=m'-d$。

在一条链中，相继可比点之间插入一条实现可达性的路径，允许用贴边障碍。所得序列编号严格增加。相邻投影的交含有墙的横坐标，因为投影是以墙为端点的闭区间。在该墙上，从前一只的最高点竖直向上接到后一只的最低点。第一只从底边接入，最后一只接到顶边，也取所在投影内的墙，分别接最低点及从最高点离开。在每只所经障碍内用简单折线连接其入点和出点，重合时只留该点。

这样得到一条自下而上的简单弧。确实，每根竖接线只在其端点遇到序列中的两只邻障碍。序列中其他障碍若与它同横坐标，则按所给顺序都在其下方或上方。两根竖接线只可能在同一墙上相遇，在该墙上前后次序也排除了交叠，至多在同一只障碍的同一出入点相接。接线允许经过不在本序列中的其他障碍。

将竖接线经过的未挡住的墙间开区间全部选入 $F$。接线端点在障碍或外边上，故对每个共墙开区间要么全取，要么全不取。外边上没有图边。各链取并。

画一条有向图路径，在开矩形内走，在所用共墙开区间内横过，避开障碍和外边。它与一条上述弧的相交只发生在竖接线的开部，每次都从左向右横过向上的接线。在矩形外把该弧的两端接成简单闭线，即使它中途沿侧边走也可以在外部绕回。简单闭线的连续两次横穿方向相反，所以这条路径至多横过该弧一次。逐链求和得 $w$。

**为什么一定消环。** 把全部障碍、所选竖段和外边合起来。内部障碍有链通到外边，其余原本碰外边。若未选图中有简单圈，在各开矩形内用简单线连接两份相邻入射，沿圈穿过所用的墙间开区间，得到一条避开上述集合的简单闭线。取圈上一条边，其整个共墙开区间被该闭线恰横穿一次。两端点属于障碍或外边，能在上述集合中相连，却应在闭线的两侧，矛盾。这里所画线仅在图边上穿墙。故 $F$ 为反馈集。

<a id="lower"></a>

## 3　反链给两条固定路径

取一个最大内部反链 $A$。在全体偏序中令 $D$ 为它的所有严格前驱。$D$ 和 $D\cup A$ 都向下封闭。

对任一下闭集 $J$，每条内部取在所有 $J$ 障碍之上、其余障碍之下的那只开矩形。不出现的障碍不参与。这样的区间非空。确实，同时出现的两只障碍投影相交，必可比，所以下闭集中的在下方。若一类不存在就以矩形相应外边为界。在每面内墙同样有非空的开区间，其两岸正是相邻两条的所选矩形，因为所有障碍都是闭的。故得到一条从首条到末条的有向路径。

用 $D$ 和 $D\cup A$ 各走一次。反链投影两两不相交，都是正宽，且离左右外边有正距离。每两个相继投影间至少有一整条的开部，那里两路使用同一点。首尾也各有一条。对每只反链障碍，至少有一条开部遇到它，那里两路分别从下、上走，所用顶点不同。因此两路径并图中至少有 $w$ 个独立环。具体地，在首尾和各间隙分别取一个共同点，每对相继共同点间两路不同，含一圈，这些圈边不交。

任一反馈集必须在上面两条固定路径中合计至少选 $w$ 次。先取期望再取较大者即得下界。删点删边后把原反馈集限制到余图即保留上界。$\square$

(1) 只刻画图上的直通路径。两条证明下界的路径允许在每个开矩形内任选高度，并未声称有真实直线能经过它们。

<a id="english"></a>

## English proof

Divide a rectangle into vertical strips by full walls. Obstacles are disjoint connected finite unions of closed axis-parallel rectangles of positive width, possibly of height zero, with vertical sides on walls. They avoid the top and bottom. Assume an ordering in which on any vertical line every point of an earlier obstacle lies strictly below every point of a later one whenever both occur. The free components inside each open strip are open rectangles. Use one vertex per such rectangle and one edge per maximal free open interval on a common wall. Direct all edges to the right. A feedback set must break all **undirected** cycles.

Order obstacles by reachability after directing each intersecting pair of closed horizontal projections from earlier to later. Endpoint intersection counts. Restrict the resulting order to obstacles touching neither vertical outer side. For its width $w$, (1) bounds the optimal worst path charge, allowing a random feedback set or requiring a deterministic one. Endpoints of directed paths are arbitrary.

**Upper bound.** Cover the interior obstacles by $w$ chains. To see this, use two copies of the order with edges for strict comparison. A maximum matching of size $d$ on $m'$ elements yields $m'-d$ chains. From unmatched left vertices follow unmatched edges to the right and matching edges back. The unreached left and reached right vertices cover all edges, with exactly one endpoint per matched edge and no unmatched vertex by absence of an augmenting path. At least $m'-d$ elements have neither copy in the cover and form an antichain. Thus $m'-d=w$.

Expand each chain by directed paths realizing its consecutive comparisons, possibly through side obstacles. Indices strictly increase. Consecutive projections share a wall coordinate. There connect the highest point of the earlier obstacle to the lowest of the next by an upward vertical segment. Connect the first from the bottom to its lowest point on a wall, and the last from its highest point on a wall to the top. Inside each listed obstacle join arrival to departure by a simple polygonal path, constant if needed. This gives a simple arc. Each vertical link meets the two incident listed obstacles only at its endpoints. All other listed obstacles at this coordinate are below or above by order. Distinct vertical links on the same wall are ordered there and at most share a common endpoint. A link can run through obstacles outside this list.

Select every free internal wall interval used by the links. They use whole intervals since each endpoint is on an obstacle or the outer boundary. Draw a directed graph path through its open rectangles and transversely through its chosen wall intervals. Every crossing of one chain arc goes from left to right over an upward link. Close the arc outside the rectangle, also when it touches a side in between. Successive transverse crossings of a simple closed curve have opposite signs. The path thus pays at most once per chain.

Every obstacle is joined to the outer boundary through the obstacles and links or already touches it. If there is an uncut simple cycle, draw it simply inside the open rectangles, crossing walls only through its chosen intervals. It avoids the union of obstacles, links and outer boundary. A used wall interval meets this closed curve transversely exactly once, but its two endpoints belong to that connected union. This contradicts separation. We have a feedback set, and restriction to any subgraph preserves the upper bound.

**Lower bound.** Take a maximum interior antichain $A$ and let $D$ consist of its strict predecessors in the full order. Both $D$ and $D\cup A$ are downsets. For any downset take in each strip the free rectangle above all its obstacles and below all others present. The gap exists because all obstacles present there are comparable in vertical order. Use the bottom or top for an empty side. On every common wall the same choice gives a positive open interval incident to the chosen rectangles, by closedness. This defines a directed path across the rectangle.

Use these paths for $D$ and $D\cup A$. The closed antichain projections are disjoint, of positive width and away from the vertical outer sides. The paths agree at a vertex in each intervening gap and before and after them, since each gap contains an open strip. In each projection they differ at some vertex, passing below and above its obstacle. Between successive chosen common vertices the two routes yield a cycle, giving at least $w$ edge-disjoint cycles. Thus any feedback set pays at least $w$ times on the two fixed paths together. Take expectations and the larger of the two costs. These paths are abstract and need not be realizable by actual spatial lines.
