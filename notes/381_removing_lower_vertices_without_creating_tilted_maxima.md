# 381　从下面删点时也能保住全部严格极大点的预算

2026-12-17 · [English proof](#english) · [上面删点](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) · [倾斜后的极值](334_tilted_maxima_and_removing_interior_constraints.md#main) · [两层分隔](336_separator_hierarchies_below_a_concave_roof.md#main)

<a id="main"></a>

## 1　切开算高度，接回以后仍然没有新峰

沿用 334 的带边界曲面。内点有整圈平面邻域，各直边三角形投影非退化，公共边两侧投影相反，远处可以重叠。给红色三角剖分上的连续分片仿射函数 $b$，及连续分片仿射的上界 $u\ge b$。要求 $u$ 在内部局部凹，在边界各红边上也凹。指定内部红顶点集合 $Z$，包括 $b$ 减去任一仿射函数后能成为严格局部极大值的全部内点。称这样的点为峰。峰只可能是顶点，在顶点检查所有邻点就够。

沿任意一批红边切开，各个扇区分别记录。假设各片都有边界。记 $V$ 为各片边界顶点和 $Z$ 在原曲面上的并集。下文的高度在同一点的所有副本上相等。

**定理 1。** 存在原曲面上的连续分片仿射函数 $w$，满足

1. $b\le w\le u$。在原边界各红顶点和 $Z$ 上取 $u$ 的值。
2. 在每个切开片内部局部凹，有只用该片边界顶点和片内 $Z$ 的三角剖分。沿每条切口小边仿射。
3. **接回原曲面后，$w$ 的峰全在 $Z$。** 不要求跨切口局部凹。

若原边界上有若干冗余点，在该点的扇区是半圈，$u$ 沿合并直边仿射，且没有切口终止于此，则可在上述剖分中略去这些点。原边界高度条件不变。

这里允许抬高切口的端点。把端点全部固定在原上界会妨碍第 3 条。仅在删点的星内重剖、把其余所有顶点都钉在旧下界，也缺少可行性保证。

<a id="min"></a>

## 2　在所有切口端点中一起选高度

先只要求第 1、2 条。可行集非空。各片用 [334 引理 2](334_tilted_maxima_and_removing_interior_constraints.md#simplify)，先在全部 $V$ 处取 $u$。切口两岸都是端点弦，能接回。冗余点可按同一引理的半星步骤删掉，直边上的 $u$ 原已仿射。

在所有可行解中，取使 $\sum_{p\in V}w(p)$ 最小者。极小值存在。给定顶点集上可用的直边三角形只有有限多个。即使投影重叠，起点扇区和终点投影给定后，直边起始方向已定，在内部延拓唯一，遇到别的指定顶点则先截断。三角形同理由内侧扇区唯一延拓。固定剖分下，各点高度落在紧区间内，边的凹性及上下界比较均为闭条件。可取有限并。略去的冗余点不作为变量。

<a id="shave"></a>

## 3　消去一个新峰

假设极小解在内部的 $p\notin Z$ 有峰。必有 $w(p)>b(p)$，否则同一仿射倾斜也使 $b$ 在这里成峰。由第 2 条，$p$ 是保留的切口顶点。在原曲面的小平面邻域内，取仿射函数 $a$，使 $w(p)=a(p)$ 而在所有充分近的其他点上 $w<a$。

取足够小的闭圆盘，只遇 $p$ 的入射扇区，且不含其他保留点。在盘内令
$$
                     f=\min(w,a-\delta).
$$
取 $\delta>0$ 充分小，盘边附近 $f=w$，$f(p)>b(p)$。盘外仍取 $w$。这是连续分片仿射函数。因为各片内局部凹函数的最小值仍局部凹，$f$ 在每片内局部凹。沿每条切口小边也凹。原来仿射的小边只可能在近端被一张更低的平面截去一角。

现在逐片把 $f$ 当作屋面，保住本片的原边界顶点和内部指定点在 $f$ 上的高度。把新增折点及其余非指定点全部删掉。这里用 [307 §2](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) 的整星及半星替换，固定点以外的星心依次换成邻点上凸壳，不升高屋面。删点只用于证明可行，暂不计过程费用。沿切口两岸都恢复为端点弦，故新函数 $w'$ 仍连续。原外边界上省掉的直行分点取值不变。

**下界核对。** 在每个切开片的边界红顶点及其内部的 $Z$ 上仍有 $w'\ge b$，因为唯一降低的保留值是 $p$，且没有降到 $b(p)$ 以下。片内的原红顶点只要不在 $Z$，仍有原来的整圈红星，故不会是 $b$ 的峰。$w'$ 在各红边上凹，在片内局部凹。由 [334 定理 1](334_tilted_maxima_and_removing_interior_constraints.md#main) 逐片得到 $w'\ge b$。这一步允许星形域非凸，无需把一张支撑平面延至域外。

于是 $w'$ 满足前两条，总和却少了 $\delta$，矛盾。证明完成。$\square$

<a id="star"></a>

## 4　一轮删去互不相邻的星心

取一批不在 $Z$ 的内点，允许再取可省的原边界点。要求任意两点不共红三角形，边界点另要求 $u$ 在相邻两条边的并上仿射。每个所选顶点的闭星单作一片，余下三角形各自成片。也就是只保留星内的辐条不切。内点星是一只平面星形多边形，半星也一样，取它自己的副本，见 307。对半星把中心作为冗余边界点略去。

由定理 1，新下层不再使用这些星心。原有的 $Z$ 全部保留。新旧下层之间可以只用与原红三角形数成线性的四面体填满，**不要求所选点有常数度**。

为证此项，在度为 $d$ 的星内，用新下层作凹屋面，用旧下层三角形作底格。两份图各有 $O(d)$ 片，内部特殊点至多一个，普通交点数 $O(d^2)$。该域为圆盘，[332 式 (1)–(2)](332_paths_between_marks_and_the_remaining_homology_rank.md#main) 给剩余秩至多一。用 [330 定理 1](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 后在每个底格取锥，费用为 $O(d+\log(2+d))=O(d)$。半星也只需这个量。单独留下的红三角形上下各一片，费用常数。各片只共边界，相加即得。这里填的是两张最终指定的图之间的体积，毋须照着极小化的证明操作。$\square$

<a id="notch"></a>

## 5　一只必须动邻点的六边形

取 $d>2$，外三角形为 $A=(d,0),B=(0,d),C=(-d,-d)$。在三边内侧分别放
$$
               x=(1,1),\qquad y=(-1,0),\qquad z=(0,-1).
$$
从 $o=(0,0)$ 连向按 $A,x,B,y,C,z$ 排列的六个点，在星外补三只耳。下层在 $A,B,C,o$ 取零，在 $x,y,z$ 各取任意负数。上层取外三角形上的凹帐篷，在 $x$ 取一，在三条外边取零，由 $x$ 连向三个外顶点。原下层没有峰。在 $o$ 用 $A,B,C$ 的均值，在 $x,y,z$ 各用所在外耳的两外顶点与 $o$ 的凸组合。上、下界在外边界相等。

删除 $o$。若六个邻点高度全不动，任何重剖在 $o$ 都严格低于零，因为没有一条外三角形的边是该星内的对角线，而 $o$ 不在任一外顶点。若把所有邻点都钉在上界，则 $x$ 是唯一最高点，出现新峰。

事实上在第 1 节要求下只能把三个凹角都抬到零。若新下层有正值，取一般的充分小仿射倾斜后会在内部取得严格最大值。故全图非正。在 $o$ 附近由旧下层的三条零射线和新下层在星内的局部凹性，它必须恒为零。该星的内部对角线只有三条凹角间连线及 $Ay,Bz,Cx$ 三条过心线可选。若没用过心线，中心落在 $xyz$ 内。若用了其中一条，例如 $Ay$，则它两侧的相邻三角形为 $Axy,Ayz$。两种情形都迫使三个凹角高度为零。这一选择确实可行。

[有理数复算](../experiments/verify_lower_star_heights_and_coarsening.py)独立枚举 52 组数据的 208 份星形重剖和 936 个接缝高度多面体极点，逐个检查新旧交叠剖分的高度次序。另查 4,704 组三角形与星的接触，含 169 次重剖后相交对数增加。有限核验不代替一般证明。

<a id="english"></a>

## English proof

**Coarsening the lower surface.** Use the flat charts of [334](334_tilted_maxima_and_removing_interior_constraints.md#main). Let $b$ be continuous and affine on a red triangulation. Let its continuous piecewise affine majorant $u$ be locally concave in the interior and concave on every red boundary edge. A peak is an interior point that is a strict local maximum after some affine function is subtracted. Fix a set $Z$ of interior red vertices containing every peak of $b$.

Cut on red edges, separating sectors, with boundary in every piece. Let $V$ be the union of $Z$ and the boundary vertices of all pieces, counted on the original surface. There is a continuous piecewise affine $w$ with $b\le w\le u$, equal to $u$ at $Z$ and the original red boundary vertices. It is locally concave inside each piece and triangulated there using only the boundary vertices and interior points of $Z$. It is affine on every cut edge. **After regluing, all peaks of $w$ belong to $Z$.** Straight subdivisions of the original boundary can be omitted where the sector is a half-plane, $u$ is affine through the subdivision and no cut ends there.

First impose all requirements except the last peak condition. Lemma 2 of 334 applied on each piece, fixing $u$ at $V$, gives a feasible choice. Every cut receives the same endpoint chord on both banks. An omitted subdivision receives the prescribed value by linearity.

Minimize the sum of retained vertex heights, counted once per original vertex. There are finitely many triangulations on these vertices. Even with overlapping projections a straight edge is determined by its initial sector and endpoint coordinates, by unique continuation in the interior and subdivision at intervening retained vertices. A triangle likewise continues uniquely from its incident sector. The heights for each triangulation are bounded and subject to closed conditions, so a minimum exists.

Suppose a minimizing $w$ has a peak at $p\notin Z$. Then $w(p)>b(p)$, since equality transfers the same strict maximum to $b$. This vertex is interior to the original surface and lies on the cuts. Choose an affine function $a$ through its height, strictly above the punctured graph near $p$. Inside a small coordinate disk containing no other retained vertex replace $w$ by
$$
                          f=\min(w,a-\delta)
$$
for $\delta>0$ small. The change is confined to the interior of the disk and $f(p)>b(p)$. Keep $w$ elsewhere. On each cut piece this operation preserves local concavity, and the restriction to each individual cut edge remains concave.

On each piece keep the $f$-heights at its prescribed vertices. Remove all other vertices of a compatible triangulation by the star and half-star operations of [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star). These operations only lower the graph and restore endpoint chords on the cuts. The pieces thus agree. On the original red boundary vertices of each piece and at its interior protected vertices the resulting height is still at least $b$. A red vertex interior to a piece retains its full red neighborhood. The maximum principle of 334 therefore gives the comparison with $b$ everywhere on the piece. All requirements of the minimization hold while the objective decreases by $\delta$, a contradiction.

**Independent stars.** Select nonadjacent interior vertices outside $Z$ and optionally redundant boundary vertices as above. Take each selected star as one piece and all remaining triangles as individual pieces. The selected half-star centers can be suppressed on their straight boundary. The new graph omits every selected center and introduces no peak outside $Z$.

The slab removed from the bottom costs linearly many tetrahedra in the original red size, even for unbounded degrees. Inside a star of $d$ triangles the new graph is locally concave. The old and new graphs have $O(d)$ faces each, at most one interior special vertex in all, and $O(d^2)$ ordinary crossings. The star is a disk, so [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main) bounds the residual rank by one. Apply [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) and cone within the old triangles at cost $O(d+\log(2+d))=O(d)$. The same bound holds on a half-star. Each remaining triangle costs a constant. Only the final pair of graphs enters the filling count. $\square$

**Why the neighbors can matter.** In the outer triangle $A=(d,0),B=(0,d),C=(-d,-d)$ with $d>2$, take the star at the origin $o$ with link
$$
                   A,\ x=(1,1),\ B,\ y=(-1,0),\ C,\ z=(0,-1).
$$
Complete it by the three outer ears. The old lower graph is zero at $o,A,B,C$ and negative at $x,y,z$. There is no peak, by barycentric comparison with the three outer vertices at $o$, and with the origin and the two corresponding outer vertices at each notch. The roof is the concave tent of height one at $x$, zero along the outer boundary.

Removing $o$ while retaining all six heights gives a negative value at the origin because no outer edge is a diagonal inside the star. Fixing all six at the upper values gives a new peak at $x$. In fact the only peak-free solution is flat at zero. A positive value would yield a strict interior maximum after a generic small tilt. The old three radial zeros and concavity force a flat neighborhood of $o$. Either it is inside $xyz$, or a diameter such as $Ay$ has incident triangles $Axy,Ayz$. Both possibilities force all three notch heights to be zero.

[Exact finite checks](../experiments/verify_lower_star_heights_and_coarsening.py) enumerate the four triangulations on 52 instances and 936 height-polytope vertices. A separate check on 4,704 triangle-star pairs includes 169 increases in the number of intersecting pairs.
