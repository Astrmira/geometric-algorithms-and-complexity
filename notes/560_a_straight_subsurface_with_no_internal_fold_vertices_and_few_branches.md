# 560　只连标记段，得到没有内部折点且分叉很少的直边子曲面

2026-12-18 · [English proof](#english) · [岸数不等式](559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#main) · [四边形合并](533_contracting_the_quadrilateral_faces_between_marked_seams.md#count) · [原来的回填](542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#fill)

<a id="main"></a>

## 1　直接用一张图表示子曲面

用 559 的 $D=B_k+v_*$ 和 542 的 $g$ 条标记段。仍用 540 的叶室选定横穿，遗漏 $E$ 个。写 $N=1+n^2+m$。对两端分别取以下图，数目取两端之和。

**定理 1。** 在 [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) 的意义下有直边子曲面 $Q$，包含全部选定横穿于其内部，满足
$$
  H+P=O(g+D),\qquad J+V=O(N+E).
$$
$Q$ 的全部真正折棱恰为这 $g$ 条互不相交的直段。每条段两端都到达边界，内部没有折棱顶点。可以让这 $g$ 条段作多重图 $G$ 的顶点，在同一张平面片内用直的四边形连接两个标记段就给一条边。每个连通分支对应 $Q$ 的一个连通分支，第一同调秩相同。并且
$$
      \boxed{\displaystyle\sum_{x\in V(G)}(\deg_G(x)-2)_+=O(D).}  \tag{1}
$$
因此去掉 $O(D)$ 条边后，只余路径、孤点和圈。特别地
$$
          e(Q)=\sum_{U\in\pi_0(Q)}(\beta_1(U)-1)_+=O(D).
$$
即使有很多混合三重交也成立。这里没有先将图上选出的边真的切断，沿着一条这样的边可能有很多条墙通过。

<a id="region"></a>

## 2　逐片连线

按 542 第 4 节，在每条活跃折棱上遇所有三重交就打断，每个有选定横穿的开段只取一个较短的闭标记段，使全部选定横穿仍在其相对内部。两侧同时选取。按 559 把每张活跃板拆成平面片并切开被动截痕，每个标记段在所属两片各给一岸。只计这些岸。

仍取 [534 第 2 节](534_removing_the_boundary_multiplier_from_the_two_partition_cutting_bound.md#red) 的红小段中两端选定、并由 [540 第 1 节](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) 保证全段在一只叶室的那些。每一条的开部在一张平面片的开内部，两端接在不同岸的内部，接点互异，直段两两不交。它们是连线。设一片有 $d$ 条岸，第一同调秩为 $h$。

**只有两岸的盘。** 把全部连线按第一岸上的接点顺序排。若至少有两条，首尾两条和两岸相应子段围成一个凸四边形，它包含其余连线。确实，盘上两条不交连线的端点不交替。两条直岸的子段和首尾连线围成简单圈，四个内角在使用岸的一侧，都小于 $\pi$。这个圈在抽象闭盘中围出一块盘，内部映入原平面片开部，投影恰为所说的四边形。也可由平面 Jordan 曲线定理看出，投影开部单射且边界就是上述简单圈。平面片的其他边界在这只盘之外。若连线只有一条，保住两端，不保其内部。因而该片至多给一条图边，至多有两条连线失去内部保证。只有零或一岸的片根本没有连线。

**其他片。** 只画这 $d$ 条直岸及本片连线，用 [533 第 2、4 节](533_contracting_the_quadrilateral_faces_between_marked_seams.md#bands) 的平面计数，去掉至多 $10d$ 个连线侧后，余下候选面是四边形。每个候选圈由两条岸的内部子段和两条连线组成，各角内侧都在本片。若其开内部并非全部在本片，则该圈不能在片内界出盘。可把这些圈推到片的开部，取互不相交的内缩圈，每一只在其内部留下一个片外点。不同候选面开部不交。这些圈在片的第一同调中独立，因为对每个片外点取绕数模二，所得矩阵为单位阵。故另去掉的面至多 $h$ 个。

对这一推入步骤，沿两岸子段向片内推很短的一段，连线开部已在片内，四角都有同侧邻域。若内部有片外点，先固定每面一个，再使推入后的圈仍包围它。可直接对凸四边形向内作充分小的平行偏移。即使片外点只是一道裂缝上的点也适用。计算绕数时在开片中作同调，曲面内部与带边界曲面同伦等价。

余下四边形沿共同连线合并成极大排。沿任一排两条岸不变，接点单调，故每排并成一个凸四边形。由 533 计数，这一片至多贡献 $O(d+h)$ 条图边，至多 $O(d+h)$ 条连线失去内部保证。由 [559](559_passive_plane_cuts_do_not_increase_total_branching_on_active_plates.md#spatial)，这类片的 $\sum(d+h)=O(D)$。

<a id="graph"></a>

## 3　用窄带和桥得到图

每条岸加一只充分窄的单侧矩形带，沿标记段把两岸接回。它是图顶点对应的一只盘，左右两半不在同一个空间平面上也无妨。每只合并四边形是一座桥。选择足够小的带宽，使各带除沿同一标记段的预定接合外互不相交，每座桥只在两个分开的端部碰到相应带。各桥在同岸上的附着区间两两分开，这是由于沿共同连线的相邻四边形都已合并，且每个接点只属于一条连线。有限个互不关联闭集的距离为正。

这就给出由盘和条带组成的紧直边曲面。桥与端盘的重叠可沿带的内侧长边截平，故每座桥相当于沿两段不交区间粘一只矩形。取适配分片的三角化，或从每只顶点盘向各附着段取一棵星，即得曲面与图同伦等价。所保留的开片均处于各自的原屋面，折棱只在标记段上，所有端点都在边界。没有额外穿过三重交。

每条标记段刚好有两岸。只由两岸盘提供的桥使每个图顶点至多有两条入射边，其余桥一共 $O(D)$ 条，故 (1) 成立。对每个连通图有 $2(\beta_1-1)=\sum(\deg-2)$，得到 $e(Q)$ 估计。

共有 $O(g+D)$ 只带和桥，边界和相容三角化只付同阶。每个原始标记段内部的横穿都在曲面内部。失去保证的连线共 $O(g+D)$ 条。由 542 有 $g=O(D+t)$、$t\le m$，又 $D=O(N)$。加上 190 的特殊角、540 的例外红小段以及遗漏横穿，得 $J+V=O(N+E)$。$\square$

## 4　仍有的费用

上述 $Q$ 在每个平面部分可只用边界顶点作与真实高度相容的三角化。确实每部分是直边平面区域，按扇区记录边界，折棱也是以边界点为端的直段。无需为红横穿增设内部蓝点。这一性质只指真实屋面，在插入保护点或重画两图后不自动保留。

这个构造给出了 [542](542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#main) 的回路结论的另一条证明，还控制了分叉数。它仍允许一条路径上有很多标记段，也允许四边形桥内部有红图顶点。第一同调秩为零的路径并不直接消掉所有边界费用。

<a id="english"></a>

## English proof

Use $D=B_k+v_*$ from 559, the $g$ marked intervals of 542, $N=1+n^2+m$ and the number $E$ of omitted ordinary switches in 540. Work at both ends separately and add the estimates.

**Theorem.** There is a straight subsurface $Q$ as in 463 with all selected switches in its interior and
$$
              H+P=O(g+D),\qquad J+V=O(N+E).
$$
Its genuine folds are precisely the $g$ disjoint marks, each with both ends on the boundary. There is no interior fold vertex. A multigraph $G$ on the marks has the homotopy type of $Q$ component by component. Its edges are quadrilateral bridges in flat pieces, and
$$
                \sum_{x\in V(G)}(\deg_G(x)-2)_+=O(D).
$$
In particular $e(Q)=\sum_{U\in\pi_0(Q)}(\beta_1(U)-1)_+=O(D)$. Deleting $O(D)$ graph edges would leave only paths, isolated vertices and cycles. This last statement is combinatorial. Cutting an actual bridge could interrupt many walls.

Subdivide the active folds at all true triple points. Take one closed mark strictly inside each open piece supporting selected switches, with all these switches in its relative interior, simultaneously on the two sides. On the separate flat patches of 559 after passive cuts, count just the banks given by these marks. Use the original elementary red edges of 534 §2 with both endpoints selected and with the guarantee of 540 that the entire edge is in one leaf. Their open parts are inside single open flat patches. Each such link joins interior points of two different banks. The links are disjoint with distinct contacts, all approaching their banks from the prescribed side.

For a patch of first Betti number $h$ with $d$ banks, there is nothing to join if $d<2$. If $d=2$ and the patch is a disk, order the links on the first bank. When there are at least two, the first and last links together with the intervening bank intervals enclose a convex quadrilateral containing all other links. Indeed disjoint links in the abstract disk cannot have alternating endpoints. The subdisk between the extreme links projects onto the bounded side of the simple polygon, by injectivity on the open patch and the Jordan curve theorem. At each contact the angle is on the patch side of the bank and strictly less than $\pi$. Thus the quadrilateral is usable in full. If there is a single link protect only the contacts. This case of a disk with two banks gives at most one bridge and at most two links without a guarantee on their interiors.

In any remaining patch with $d\ge2$, draw only the marked segments and links. The planar count of 533 §§2,4 excludes at most $10d$ link sides and leaves bounded quadrilateral faces. Each uses two links and subintervals strictly inside two banks. There are at most $h$ such faces whose open interiors fail to lie wholly inside the open patch. To see this, in each failing face choose a point outside the open patch and offset the polygon slightly inwards, keeping that point inside. The new simple loop is in the open patch. This uses the inward neighborhoods of the bank subintervals, the open links and the sectors at the four contacts. It even works for a missing point on a slit. These loops have the identity matrix of mod-two winding numbers about the chosen points, since the open faces are disjoint. Hence they are independent in the first homology of the open patch, which has the same homotopy type as the patch with its boundary.

Merge the good quadrilaterals across common links into maximal runs. The same two banks are used along a run, with strictly monotone contacts. Each run is a single convex quadrilateral, and each of its two ends adjoins an excluded link side. Thus there are $O(d+h)$ bridges and $O(d+h)$ unprotected links. Over the patches with $d\ge3$ or $h>0$, the sum of $d+h$ is $O(D)$ by 559.

Place sufficiently narrow rectangular collars along all marked banks and glue the collars of each mark together along it. This gives a disk per mark. A merged quadrilateral meets only its two prescribed collars near its two ends. The attachment intervals are separated even on the same bank since faces sharing a link were merged and contacts are distinct. This choice uses finiteness and separation of nonincident compact sets. Truncating overlaps along the inner long sides of the collars exhibits the union as vertex disks joined by bands. It has the homotopy type of the asserted graph. Only the marks are genuine folds, and all their endpoints are boundary points.

Each vertex gets at most two incident bridges from two-bank disks, one per bank. All other bridges together number $O(D)$. This proves the degree estimate. Use $2(\beta_1-1)=\sum(\deg-2)$ on each connected graph to obtain the excess-rank bound. There are $O(g+D)$ collars and bridges, with linear boundary and compatible triangulation size. The marked switches have full interior neighborhoods. Only $O(g+D)$ links lose protection. Now $g=O(D+t)$, $t\le m$ and $D=O(N)$. Adding the special corners of 190, the exceptional red edges of 540 and the omitted switches gives the stated $J+V$ bound. $\square$

The true flat regions admit triangulations using boundary vertices alone, with the marks retained. This assertion precedes the insertion of protected points or a redraw of the two graphs. The construction recovers the excess-rank estimate of 542 without filling complementary components and also controls branching. A path can still use many marks and contain interior red vertices in its bridges. Its zero first Betti number alone does not remove the full boundary cost.
