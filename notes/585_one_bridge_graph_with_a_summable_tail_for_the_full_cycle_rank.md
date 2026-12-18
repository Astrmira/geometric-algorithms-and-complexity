# 585　固定一张桥图，重桥的全部回路秩有可求和的尾界

2026-12-18 · [English proof](#english) · [连线](534_removing_the_boundary_multiplier_from_the_two_partition_cutting_bound.md#red) · [逐室岸数](559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#spatial) · [桥](560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#region)

<a id="main"></a>

## 1　整份输入只造一次图

三维一般位置，按 190、191、337 的两端完整屋面，固定原边次序，$N=1+n^2+m$。每端分别画图，所有量合计。把真交段在三重交处打断。每段若有普通横穿，取一条短于原段、仍在相对内部含全部这些横穿的闭标记段。它是图 $G$ 的一个顶点。每个顶点有两个岸，分属两张真面。各真面内以全部真交段和原边作障碍，按 534 取所有两端都是普通横穿的红小段作连线。

同一真面内，所有连线按下述规则分组。连向同两岸的两条连线，若和其间两岸子段围成一个开部没有障碍的四边形，便属于同组。相邻的这种四边形可以沿共同连线合并。每组给 $G$ 的一条边，包括只有一条连线的组。记组中连线数为 $z_e$。定义加厚的权
$$
       w_e=z_e+\sum_{\text{两岸}}\#\{\text{岸上首末接点间不属于本组的普通横穿}\}.
$$

**引理 1。** 分组无歧义，$G$ 有 $O(N)$ 个顶点和边，$\sum_e(w_e-z_e)=O(N)$。每组的首末连线称为外缘，单条也算外缘。

**证明。** 由 534，每侧接点互异，连线开部不交且在一张真面内，两端在不同岸。若两连线围成上述四边形，开部不能有别的标记段。中间从该岸同侧发出的任何连线必须在对岸结束，因为它不能穿过另两侧或重遇同一直线。故每组恰是 533 第 2–4 节中的一排，单独未与别线围出好面的线自成一组。两只这样的四边形若共连线且在其两侧就可合并，若在同侧则在两岸上的区间嵌套。于是各组在同岸占据的闭区间两两分离。由 533 的未配对连线侧计数，组数至多是总岸数与不通外框的障碍分支数之和的常数倍，后两者均为 $O(N)$。不在组内却处于其岸区间内的普通横穿，向这侧出发的红小段的另一端只能是特殊点。每次按该小段的特殊端入射支付，合计 $O(N)$。$\square$

在下文的边阈值子图中，孤立点照留。

**定理 2。** 有绝对常数 $\sigma>0$，使对每个 $T\ge1$，
$$
       \boxed{\displaystyle
       \beta_1(G[\{e:w_e>T\}])\le C N T^{-\sigma}.}               \tag{1}
$$
特别地，$G$ 在按 $w_e$ 递减取出的生成森林 $F$ 外，对任意固定 $a>0$ 满足
$$
                     \sum_{e\notin F}\log_2^a(2+w_e)=O_a(N).     \tag{2}
$$
这里只估计同一张图中各档的回路，不随档次更换屋面或图的顶点。

<a id="transfer"></a>

## 2　把室内计数传回固定图

用 540 的深度 $k\ge1$，$B_k=(1+k)^2 2^{-k}n^2$，$D=B_k+v_*$，$E$ 为遗漏横穿数。若一条连线两端选定，且不属于 540 的例外红小段，就涂色。未涂的连线总数 $O(N+E)$。保留至少有一条涂色连线的组，得子图 $G_k$。

**引理 3。**
$$
                 \sum_{v\in G_k}(\deg_{G_k}(v)-2)_+=O(D).       \tag{3}
$$

先给每个保留组只选一条涂色代表。暂把图顶点按其开真交段在各叶室中含有选定点的连通段拆开，每条代表接到自己所在的两段。只使用两张定义面都活跃的室。代表的开部在一张 559 的平面片内部。每个代表接点都在该室相应岸上的标记部分，标记部分可取一段覆盖全部所需接点的短闭区间。

同片上两条代表若用其间两岸围出片内的盘，盘的投影是没有原障碍的四边形。因为已沿全部活跃交线和全部被动真截痕拆开，盘内没有别的真交段。故它们原本在同一组，矛盾。特别是两岸盘至多有一条代表。其他片用 [560 第 2 节](560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#region) 同一计数，每片至多 $O(d_U+\beta(U))$ 条代表，因为同一排内两条代表也会同组。由 559，这些片合计只收 $O(D)$ 条。每个拆开顶点在两个岸上各至多接一条来自两岸盘的代表，其余度数由这 $O(D)$ 条支付。

还须合回原顶点。沿一对定义标签的整条交线，先不在三重交处打断，含两张活跃面的室区间合计
$$
                      O\big((1+k)\sum_C s_C^2\big)
$$
条，这里左端的总数对所有标签对合计，每端常数倍，见 540 第 4 节。给每个原顶点列出自己的拆分段，按原交线排序。每个非首段消耗一条室区间的起点，或等价地每次从一段转向下一段消耗前一室区间的终点。不同原顶点的开段不交，故额外副本总数 $O(B_k)$。即使一条室区间内有很多混合三重交，逐顶点的第一份也不用计入。合并两个图点使度超额至多增加二。得到 (3)。$\square$

<a id="cycle"></a>

## 3　无分叉的整圈也要计

在 $G_k$ 中有分叉的各分支，回路数合计为 $O(D)$，因为每分支至少有一个度超额，且 $2(\beta_1-1)=\sum(\deg-2)$。余下可能有很多纯圈，含二边圈。

对每个在待估重边子图中仍成圈的纯圈，选它的一条边，取该组的所有连线。每条连线沿同一堵墙的投影直走，在普通横穿的另一岸继续。只要下一红小段仍为连线且所属组仍在 $G_k$，就在该圈内继续。到红特殊端或遇不在 $G_k$ 的组时停止。每一步的原墙相同，投影沿同一直线严格前进。跨过一个图顶点等于横穿其真交线一次，不可能再横穿同一条真交线。故必停止。

在每个纯圈中给所选边指定同一走向。来自不同出发连线的终止入射互异。沿红墙回溯唯一，若两条路共用终止入射，二者同在一个圈，且须再次经过所选岸，违背直线性。终止所需的特殊端及不在 $G_k$ 的连线端，合计 $O(N+E)$。因此所有这些纯圈所择边的 $z_e$ 之和至多 $O(N+E)$，换成 $w_e$ 由引理 1 也成立。

于是 $G_k$ 的重边子图秩至多 $O(D+(N+E)/T)$。位于 $G_k$ 外的边总权 $O(N+E)$，加回其中权大于 $T$ 的边，每条至多增加一维。得到
$$
                 \beta_1(G[\{w_e>T\}])
                        =O\big(D+(N+E)/T\big).                   \tag{4}
$$

<a id="sum"></a>

## 4　每个阈值可以重选分割

由 [541](541_stopping_in_nonconvex_rooms_by_euler_characteristic_of_the_plates.md#sum)、[543](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#degree) 与 [557](557_linear_inner_zones_of_circles_and_convex_graphs_with_bounded_curvature_ratio.md#main)，
$$
 D=O(B_k+m^{1-\eta}B_k^\eta),\qquad E=O(n^2\mathcal A(c^k))
$$
对固定绝对常数 $c>1$、$0<\eta<1$ 成立。选择 $k=\lceil\log_2(2+T)\rceil$，有 $D=O(N(2+T)^{-\eta/2})$，而 $\mathcal A(c^k)=O(1+k)$。代回 (4) 即得 (1)。事实上这一处只需要 $E=O(N\,\mathrm{poly}(k))$。由 582 的贪心前缀计数，(2) 可按 $2^j$ 档用 (1) 求和，$\sum_{j\ge0}(1+j)^a2^{-\sigma j}<\infty$。$\square$

(2) 仅按图中一组连线计权。内部墙顶点不会在这张图中自动成为新的孔。下一篇把两项代价分开。

<a id="english"></a>

## English proof

Use both complete end surfaces in Notes 190, 191 and 337 in general position. Write $N=1+n^2+m$. Split each true intersection segment at all triples and take one shorter closed segment containing all ordinary switches in the open piece, if any, in its relative interior. These are the vertices of a fixed multigraph $G$. Each has two shores in the respective true planes. Use as links all original small red segments with two ordinary ends as in Note 534, with the original triangle edges and all true intersections as obstacles within each plane.

Group links between the same two shores when they bound an obstacle-free quadrilateral with the intervening shore intervals. Include singleton groups. A group gives an edge $e$ of multiplicity $z_e$ counting links. Let $w_e$ be $z_e$ plus the number of other ordinary switches between the extreme attachments on the two shores, summed over both shores.

These groups are the runs of Note 533. Indeed links on one plate are disjoint with distinct endpoints. A link starting inside such a shore interval must end on the opposite shore, since it cannot leave across the other links, encounter another marked segment inside, or return to the same straight shore. Adjacent quadrilaterals merge and nested ones agree in order. Thus group intervals on the same shore are disjoint. The side count of Note 533 bounds the number of groups by $O(N)$, including singletons. An extra switch inside an interval on that shore must send a red segment to a special endpoint. Hence $\sum_e(w_e-z_e)=O(N)$.

**Claim.** For some absolute $\sigma>0$,
$$
 \beta_1(G[\{e:w_e>T\}])=O(N T^{-\sigma})\qquad(T\ge1).
$$
Consequently for the maximum-weight greedy spanning forest $F$ and each fixed $a>0$,
$\sum_{e\notin F}\log_2^a(2+w_e)=O_a(N)$.

**Transfer from rooms.** At depth $k$ in Note 540 let $D=B_k+v_*$ and let $E$ count omitted switches. Color a link if both ends are selected and it is not one of the exceptional small red segments of that note. There are $O(N+E)$ uncolored links. Let $G_k$ keep each group with a colored representative, choosing just one such representative per group. Then
$$
                    \sum_v(\deg_{G_k}(v)-2)_+=O(D).
$$
To see this, split each vertex by the intervals in its open triple-free piece belonging to a room with both defining labels active and containing selected points. Each representative lies in a single room, with open interior in a single cut plate of Note 559. Two representatives bounding a disk there with two intervening shore segments would already be in the same original group. The disk is an obstacle-free quadrilateral since all active creases and passive actual traces have been cut. Hence each two-shore disk provides at most one representative. In the other plates the count of Section 2 of Note 560 gives $O(d_U+\beta(U))$ representatives per plate since no run contains two of them. Plates with fewer than two shores contribute none. The total contribution beyond two-shore disks is $O(D)$ by Note 559. Each split vertex has only two shores.

Before splitting at triples, the sum of room interval counts over all pairs with both labels active is $O((1+k)\sum_C s_C^2)$ by Note 540. Each copy after the first within an original open piece consumes an interval transition strictly inside that piece. These pieces have disjoint interiors along each true line, so only $O(B_k)$ additional copies occur even with many mixed triples. Joining two copies increases total positive degree excess by at most two.

**Cycles.** Components of $G_k$ with branching have total cycle rank $O(D)$ by the degree sum. In each remaining pure cycle still present above threshold, choose one edge and orient all its links the same way between the two shores. Continue each along the same wall through ordinary switches on the other shore as long as the next red segment is a link in a group still in $G_k$. Stop at a red special incidence or an incidence of a link outside $G_k$. This stays in the component and must stop, since projection moves strictly along a line and cannot cross a given true crease twice. The terminal incidences are distinct. Reversal from a common terminal incidence is unique and would force a repeated visit to the chosen shore within the same cycle. This applies also to parallel-edge cycles. The total number of terminal incidences is $O(N+E)$. Thus the sum of the chosen $z_e$, hence also of the chosen $w_e$, is $O(N+E)$. Adding back the edges outside $G_k$ of weight greater than $T$ costs at most $O((N+E)/T)$ further units of rank. This proves
$$
              \beta_1(G[\{w_e>T\}])=O(D+(N+E)/T).
$$
By Notes 541, 543 and 557, $D=O(B_k+m^{1-\eta} B_k^\eta)$ and $E=O(n^2\mathcal A(c^k))$ for absolute constants $c>1$ and $0<\eta<1$. Take $k=\lceil\log_2(2+T)\rceil$. Then $D=O(N(2+T)^{-\eta/2})$ and $\mathcal A(c^k)=O(1+k)$. This proves the claim. The forest conclusion follows by the prefix count of Note 582 and summability of $(1+j)^a 2^{-\sigma j}$. The graph only records groups linking true creases. Interior wall vertices require a further argument.
