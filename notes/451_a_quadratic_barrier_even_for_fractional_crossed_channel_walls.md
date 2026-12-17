# 451　只给原边实穿的凸通道留一部分墙，仍可迫使超二次分割

2026-12-18 · [English proof](#english) · [平面紧界](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#main) · [通道竖墙](268_cuttings_from_the_channels_met_by_input_edges.md#first) · [一次转向版本](445_quadratic_barrier_for_fractional_walls_in_bent_accessible_gaps.md#main)

<a id="main"></a>

## 1　只要求输出边界有足够长度

在大四面体内做分割，允许附加点和悬挂节点。给一条输入边 $e$ 的正长子段 $e'$ 和不平行于它的方向 $v$。在其平面 $P$ 里用坐标 $p=e(x)+zv$，$x$ 为沿边的仿射参数。按 [267](267_inserting_crossings_in_convex_slice_channels.md#setup) 对其他输入的真截段作端点竖切。所查通道的**开内部必须遇到 $e'$ 的相对内部**。只在 $e'$ 投影范围内，要求这些通道几乎每一列至少有 $c$ 比例的长度落在输出四面体的边界并里。允许长度由许多互不连接的小段凑出。本篇不因较早的辅助墙而截短通道。

**定理 1。** 固定正整数 $k$ 和非负整数 $s$。任给 $h\ge1$、充分大的 $b$、$0<c\le1$ 和 $0<\eta<1$，存在 $n=\Theta_k(hb)$ 张一般位置三角形，真实三重交数 $m=0$，使得

1. 有 $O_k(n^2)$ 个四面体的零冲突分割。
2. 给每条指定原边任选至多 $h$ 个内部分点，每段任选方向，合计使用至多 $k$ 个无向方向。即使各单元开内部允许至多 $s$ 张输入进入，满足上述长度要求仍需
$$
                      \Omega_{k,s}(n^2\alpha(b))                \tag{1}
$$
个四面体。即使只查最后一根最宽列以后、宽度小于通道最大宽度 $\eta$ 倍的侧向尾部，结论仍成立。

方向、分点都可看过全部输入再选。按方向翻转坐标时相应地取同一物理尾部，横坐标正向沿指定边给定。常数独立于 $c,\eta$。取 $h=1$ 即可看出对任意固定方向数，按原始实穿通道统一保留某个正比例不能保证手册的二次界。比例可以随规模任意小，构造随之调整。

<a id="charge"></a>

## 2　不同带即使横坐标重叠，也不能合用一张面

先设零冲突。在一张 $P$ 上取 [450](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#charge) 的表，参数用 $c/2,\eta$。在同一个闭横区间 $J$ 上，每个带都有一根底边和一根护线，两根都是真三角形的横截线，跨过 $J$ 的部分都在相应三角形的相对内部。这些带在 $J$ 上两两分离。每带有若干指定小开区间，取样列的间隙从底边 $B$ 到实际上沿 $U$，位于带内且满足 450 式 (5)，系数为 $c/2$。

只取 $P$ 指定一侧贴在 $P$ 上的四面体三角面。面开内部两两不交。除有限多条低维交线及边外，平面上的分割边界由这些同侧面覆盖。这可从指定侧取趋于一般面点的内点列，再利用分割有限及满维性得到。故在几乎每列上，仅这些面便足以计算所需的长度。任一这种面的开内部不能碰到横截输入的相对内部，否则输入沿面的一侧进入四面体开内部。

在各小区间内各选一个满足长度要求的一般横标，避开面顶点、竖边及换线。至少有一张面的内点高于 $B+(c/2)(U-B)$ 且低于 $U$。面的开内部限制在 $J$ 的开竖条中是凸集。它不能穿过该带的底边和护线，所以这张面在本表中**只能给这一个带付费**。在所选列上该面上端不能越过真实上沿，故上端所在的非竖直边的高度落在
$$
               [B+(c/2)(U-B),U].
$$
减去仿射底边，用严格三点比较，每条边至多支付两列。因此一张面在整表至多支付六列。各带的取样横标可以互相穿插。

若同一 $P$ 上有多份横区间不交的表，先把每个 $J$ 略缩到只需在内部包含该表的全部取样小区间。在 450 中所有跨带段都从 $x=1/C$ 开始，至本带最后一个取样横标仍在底边之上，终点已在底边以下。所以对**本带**可取一个开区间 $I_g$ 包含本带全部取样小区间，所有跨带真段都在 $I_g$ 上存在。可取 $I_g\subset J$。上述条件都有余量。

对同一 $P$ 上的所有被记账上端边统一计数。

- 在本表 $J$ 内有投影端点。每边至多落入两张表，每表至多两列。
- 横跨本表 $J$。同一带内所有被记账的这种上端边在 $J$ 开部有固定的上下次序，否则两张同侧三角面会在交点下方有公共内点。每个这样的面在 $I_g$ 开条内的开部连通。它在被记账处有内点低于全部跨带真段，故在整个 $I_g$ 上都不能越过其中任一条。因此在每个被记账列上，最高的这种边仍不高于 $U$。三点比较给出**每带全部横跨边合计**至多两列。

以 $F$ 计该平面同侧面数，$w$ 计使用的带数，$q$ 计取样小区间数，即得
$$
                              q\le 12F+2w .                       \tag{2}
$$

<a id="space"></a>

## 3　空间实现与自由分割

先取 $v$ 为 $z$ 轴。把一张用 $O(b)$ 条真段的平面表在 $(x,z)$ 中平移复制 $2h$ 次，每份有独占的开横区间，含该份所有真段、参考线上的起始区间和取样。每张表有 $O(b)$ 个带，$\Omega(b\alpha(b))$ 个取样小区间。把每条真段放在 $y=0$ 作三角形的一条边，第三点在 $y=1$ 且 $(x,z)$ 投影为段中点。取充分小的正 $y$，截得的真段只作极小缩短。上述全部横截和分隔均成立。

取 $A=hb$ 张窄参考三角形，起初在 $z=0$。各以一条长边横跨全部表，选在互异的上述小正 $y_i$，向 $y$ 的一侧收成极窄的三角形，使 $y$ 投影区间互不相交。每张参考边的切片 $P_i$ 都是 $y=y_i$。参考三角形与底边、护线对应的三角形有真实横穿。这些横穿各自分开。切片不画参考边自身的标签。

取平面真段的支撑无三线共点、两两过零点不同，均可用小扰动做到。于是同一份表内的障碍支撑面无三重交线或交点，任意两张障碍支撑的交线若存在，其高度非零。将参考三角形分别移到彼此不同且充分接近零的水平面，所有相关切片条件仍成立。不同表的真障碍按横区间分开。整个输入没有真实三重交。

在工作盒内按横区间分片，每片只用本表的障碍支撑和全部参考支撑。记本片障碍数为 $p=O(b)$。这些支撑在片中没有三重交，参考支撑间不相交。故分片内的排列大小为
$$
                     O(1+A+p+Ap+p^2).
$$
逐张平面看，截线在片内无交点，每对相交只增加常数项。每个凸胞取锥分割。各片独立，界面允许悬挂节点。合计 $O(n^2)$。所述不相交条件在有界闭片内稳定，故可再取充分小的一般位置扰动，特别使指定长边的支撑线两两异面。

<a id="directions"></a>

## 4　方向、换向和常数冲突

每份表用参考边参数 $x$ 及方向 $v$ 给出平面坐标。450 中的界线过零次序、端点严格位于带外、真段覆盖 $I_g$、真间隙及三点比较都有严格余量。给一条参考边，其他参考三角形与其切片分开。有限张表的全部这些条件因而在 $z$ 轴的一个方向邻域内同时成立，并容许输入再作小扰动。所有取样都在尾部，可用一根在左的较宽列来保证。

如 [445 §4](445_quadratic_barrier_for_fractional_walls_in_bent_accessible_gaps.md#directions)，取 $2k+1$ 份整组副本，竖轴为任意三根线性无关的单位向量。存在 $\gamma>0$ 使任一单位方向与至多两根轴的内积绝对值小于 $\gamma$。把各份沿各自轴充分压扁。给任意至多 $k$ 个方向，至少一份的全部这些方向逆变换后都落入所需邻域。取压扁量时留出严格余量。各份放在分开的盒中。对适用的那一份，其他盒的输入不能切断已保留的通道开带。开带在工作盒内部，且各指定列之间由本地真界线封护。即使外部真截段的端点发出竖线，进入带内以前也须先碰到本地的真界线。各盒外用常数个平面处理。仿射变换保持列内长度比例。

每条指定长边至少留下 $h$ 份内部无分点的表。对该边按方向合并这些表并在各平面使用 (2)。一条边的小区间数至少为 $\Omega(hb\alpha(b))$，带数 $O(hb)$。不同边因异面而给出不同平面，每条边的一个平面至多按 $k$ 个方向计。每个四面体只有四张面，合计得到 $\Omega_k(Ahb\alpha(b))$。

若每单元开内部至多遇到 $s$ 张输入，在单元内用这至多 $s$ 张输入的支撑面切开再取锥，每个单元只增加常数倍，原边界并仍在新边界并内。得 (1)。$\square$

**边界。** 本篇的长度条件检查未经较早辅助墙截短的实穿通道。它不直接说明 [268 的先后截短规则](268_cuttings_from_the_channels_met_by_input_edges.md#first) 能否避开代价。下面另查这种截短。

<a id="english"></a>

## English proof

### The extra requirement

Cut a large tetrahedron into tetrahedra with disjoint interiors, allowing Steiner points and hanging nodes. For a positive-length subedge $e'$ and a direction $v$ transverse to its line, use $p=e(x)+zv$ on the plane $P$ through it. Exclude its own triangle. Apply the endpoint fences of [267](267_inserting_crossings_in_convex_slice_channels.md#setup) to the actual traces of the other triangles. Test only convex channels whose open interiors meet the relative interior of $e'$, only over the parameter interval of $e'$. Ask that for almost every such column the output boundaries cover at least a fraction $c$ of its length in the channel. The covered part may be disconnected. Here the channels have not been shortened by earlier auxiliary walls.

Fix $k\ge1$ and $s\ge0$. For every $h\ge1$, sufficiently large $b$, $0<c\le1$ and $0<\eta<1$ there are $n=\Theta_k(hb)$ triangles in general position without triple intersections. There is a zero-conflict subdivision with $O_k(n^2)$ tetrahedra. Yet even allowing $s$ interior conflicts per tetrahedron, at most $h$ internal division points per designated edge and a choice from at most $k$ unoriented directions in total for its pieces, the requirement costs $\Omega_{k,s}(n^2\alpha(b))$. This still holds if tested only on right lateral tails after the last widest column with width below $\eta$ times the channel maximum, using the designated orientation along the edge. All choices may depend on the input. The constants are independent of $c,\eta$.

### Charging in a section

First assume zero conflicts. Use [450](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#english) with parameters $c/2,\eta$. All strips have their floors and guards spanning the same closed abscissa interval $J$ as transverse traces through relative triangle interiors. They separate the strips throughout $J$. In each test interval the gap from floor $B$ to true roof $U$ lies inside the strip.

Take tetrahedral faces lying in $P$ on one fixed side. Their relative interiors are disjoint. Up to finitely many lower-dimensional intersections and edges, these faces cover the output boundary in $P$. Indeed approach a generic planar face point from the selected side and use finiteness and full dimension. Thus on almost every column they suffice for length. Their relative interiors cannot meet the relative interior of a transverse obstacle, since the latter would enter an open tetrahedron.

In each test interval choose one generic column satisfying the requirement, avoiding face vertices, vertical edges and changes of supports. Some face has an interior point strictly between $B+(c/2)(U-B)$ and $U$. Its open part in the open slab of $J$ is convex and cannot cross either the floor or the guard. Thus in this table the face serves only one strip. The top of that face on the column cannot exceed $U$. Charge its nonvertical upper edge. Subtract the affine floor and use the strict three-point comparison of 450. Each edge pays at most twice in the table.

For several tables with disjoint intervals $J$ in one plane, keep $J$ large enough to contain the test intervals in its interior. For each individual strip there is an open interval $I_g\subset J$ containing all its test intervals on which **every segment spanning this strip is present**. Indeed, in 450 these start at $1/C$ and even at the last query are above the floor, ending below it. These conditions have slack.

An edge with a projected endpoint in $J$ is charged in this way in at most two tables, at most twice each. For the remaining edges spanning $J$, consider those charged to the same strip. Their order cannot change in its interior, or the two faces would overlap just below a crossing. Each corresponding face has an interior point below all the spanning segments at its charge. Connectedness in the slab of $I_g$ keeps it below all these segments throughout that interval. Thus the highest charged spanning edge stays at most $U$ on every column charged to such an edge. By the same strict comparison this gives at most two charges per strip over **all** spanning edges. For $q$ test intervals, $w$ strips and $F$ faces on this side,
$$
                              q\le 12F+2w .
$$

### Realization in space

Start with direction $z$. Make $2h$ horizontally separated copies of a planar table of $O(b)$ segments with $O(b)$ strips and $\Omega(b\alpha(b))$ tests each. Give each its own horizontal interval containing its segments, entrances and test intervals. Use each segment in $y=0$ as the base of a triangle with third vertex at $y=1$ projecting to its midpoint in $(x,z)$. Small positive $y$ sections shorten segments arbitrarily little. Put $A=hb$ narrow reference triangles initially in $z=0$, with long edges crossing all the tables at distinct such $y_i$ and disjoint $y$ ranges. Each selected plane $P_i$ is $y=y_i$. The reference edges cross the floors and guards at separate points.

Ensure the planar supporting lines have no triple point and distinct zeroes. Obstacle planes within one table have no triple point and any pair intersection is at nonzero height. Move the reference triangles to distinct horizontal levels sufficiently near zero. No triple intersection occurs. In the working box split at the horizontal interval boundaries. Use only the $p=O(b)$ obstacle planes of the relevant table and the $A$ reference planes in each slab. Their arrangement there has size $O(1+A+p+Ap+p^2)$ since reference planes are pairwise disjoint and there are no triple points. On each plane the induced lines have no crossings in the slab. Cone the convex cells independently. This costs $O(n^2)$ in total. The disjointness conditions are stable in the bounded closed slabs, so a small general-position perturbation can in particular make the designated lines pairwise skew.

### Adaptive choices

Root order, endpoint exclusion, coverage of $I_g$, transverse intersections, clearance and all strict chord tests persist in a neighborhood of the $z$ direction in the edge coordinates, allowing further small perturbations. Other reference triangles stay off each tested section. A wider column on the left certifies the tail condition.

As in [445 §4](445_quadratic_barrier_for_fractional_walls_in_bent_accessible_gaps.md#english), take $2k+1$ groups in separate boxes with unit axes any three of which are independent. By compactness some $\gamma>0$ makes every unit vector have absolute dot product below $\gamma$ with at most two axes. Compress each group sufficiently along its own axis. For any $k$ directions some group then pulls all of them back into the required neighborhood, with slack. No outside input reaches the protected open bands in that box. External endpoint fences toward them first hit a local floor or guard. The exterior of the fixed number of boxes uses only constantly many planes. Affine changes preserve in-column fractions.

At least $h$ tables per designated edge have no internal division point. Group them by direction and apply the displayed charge bound in each plane. There are $\Omega(hb\alpha(b))$ tests and $O(hb)$ strips per edge. Distinct designated edges give distinct planes since their lines are skew. Each plane for one edge is counted at most $k$ times. A tetrahedron has only four faces. This gives $\Omega_k(Ahb\alpha(b))$. Finally refine each cell with up to $s$ conflicts by those supporting planes and cone. This keeps all the original boundaries and increases size by only a factor depending on $s$. $\square$

This argument tests the raw crossed channels. The effect of stopping at earlier walls as in [268](268_cuttings_from_the_channels_met_by_input_edges.md#first) is addressed separately.
