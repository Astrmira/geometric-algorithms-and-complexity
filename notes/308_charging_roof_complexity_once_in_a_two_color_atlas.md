# 308　两色图册中只有底面边数需要乘对数

2026-12-17 · [English proof](#english) · [低度顶点的局部替换](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#main) · [按总规模计费](217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md#upper) · [三维应用](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)

<a id="main"></a>

## 1　分开底面和屋面的复杂度

取 [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#main) 的凸多边形图册、红边、固定点、凹上界 $u$ 与各格的凸下界 $l_D$。这次不预设屋面三角剖分。在每个 $D$ 内用上界的最大仿射面划分。内部折线染蓝，在红边上同步两侧分点。投影多边形的边数仍按同步普通横穿**以前**计算。记

- $R=1+\sum_D|\partial D|$，只计红边，包含一开始指定的分点。
- $X$ 为普通红蓝横穿数。此处红边直通，两侧配对，一条真正的蓝折线直穿，四个角在一张平面图上围成一圈，两边使用同一对仿射函数取小。固定点都不计入普通横穿。
- $H$ 为 $R$ 加上所有非普通点处的多边形角出现总数，保留直行角。某些普通点也可改记为非普通点。

**定理 1。** 可以把上界降低成各 $D$ 内的连续凹折面 $v_D$，满足 $l_D\le v_D\le u|_D$。最后的各格上界仿射片数与所有取出体积所用四面体数，合计为
$$
                     O\left(H+R\log(2+X/R)\right).              \tag{1}
$$
取出部分指 $v_D\le z\le u|_D$ 中正厚部分的闭包，允许跨过指定配对边来填。相邻底格在最后一步后允许取不同的单侧上界。在空间中取原各片开内部相互不交的情形，填入的四面体也内点两两不交。结论不计算剩余下界 $l_D$ 自己的面数。

原先对 [217](217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md#upper) 一类图册可付 $O(H(1+\log(1+X/H)))$。若红边很少而屋面内有很多分支，(1) 将这些分支移到对数以外。例如 $H/R\to\infty$ 且 $X/H$ 随之增长时，两种费用可能差无界倍数。证明先把屋面三角化，允许跨过配对的底格，再消去大量非固定顶点。直接在每只底格内部作第一步会预先切断所有普通横穿。

<a id="mesh"></a>

## 2　初始屋面可以有线性多片，交叠总数也受控

**引理 2。** 有符合 307 定理 1 输入要求的屋面三角剖分，使
$$
                   F=O(H),\qquad Y=O(H+X).                    \tag{2}
$$

**证明。** 取 $s=\max(2,\lceil X/H\rceil)$。沿每条穿过普通点直行的蓝色直链，每隔 $s$ 个横穿把一个横穿改记为特殊。每条直链只在图册内沿同一平面直线向前，不会在有限图中形成环。总共新记 $O(X/s)$ 个点，特殊角数仍为 $O(H)$，各蓝链在相邻特殊点间至多有 $s$ 个普通横穿。

由 [192 §2 的角计数](192_rectangular_patches_in_two_overlaid_subdivisions.md#result)，不是四边形或有特殊角的例外面，其边数之和为 $O(H)$。其余好四边形的红蓝边交替。只在好面之间撤去公共红边，保留全部蓝边和例外面的边。每一片连通好面按一条链依次相接。沿两侧的蓝边都在原蓝直线上严格前进，故不会闭合，且每一链长至多 $s+1$。两条蓝侧边各自直通，端头是两条红边。相接的四边形都是凸的，公共红边两端的角各补成平角。由此整条链投影为一个凸四边形。

详述最后一点。若已拼出的凸四边形还要沿一条红端边加一只好四边形，两块分处这条边的两侧，内部不能相遇。两个端点各变成直行点，外界仍是简单多边形，其余四角仍凸。这同时证明了在该链上投影单射。过普通横穿时两侧仿射面相同，故整片四边形只有一个仿射公式。每条链都有一条与例外面相邻的红端边，因为未配对边的端点不能是普通点。因此链总数也是 $O(H)$。

现在的图块是这些长四边形与例外面。沿其公共边把全部端点同步，**不保留**仅表示两边都直通的旧普通横穿。界上无需复原与内部红线的每次接触。端点均来自例外面或长四边形的角，每个非原顶点的端点在一个平坦邻域内只有常数个局部方向。原顶点按原角数收费。故同步后图块的总边数为 $O(H)$。未配对红边上的折点在本步属于特殊点。全部保留为剖分顶点，后续只须保护一开始指定的红角。

各图块在投影内部取一点，向同步后的各边作扇形三角化。所得三角形数为 $O(H)$。例外面内部没有红边。一片长四边形内只有 $O(s)$ 条原红弦。每只扇形三角形与每条弦相交至多一段。在边界上的正长重合也按同步分点计。于是 $Y=O((1+s)H)=O(H+X)$。$\square$

<a id="overlay"></a>

## 3　删点以后重新数特殊角

先用 307 定理 1，从 (2) 得到一份新上界 $w$，只取出 $O(H)$ 只四面体。新三角形数为 $O(R)$，它们与红边的交叠量满足
$$
         Y'\le C(H+X)(1+H/R)^c .                             \tag{3}
$$
现在分别在各 $D$ 内画 $w$ 的最大仿射面。只有真折线计为蓝边，三角化的多余边全部撤去。

**断言。** 新的特殊角数为 $O(R)$，普通横穿数为 $O(Y')$。

看避开两张图全部顶点的开边。若配对红边横穿一条真折线，折线是三角剖分的一条边，沿红边两侧的凹性保证使用同一对平面取小，故这是普通横穿。若红边与剖分边共线重合，在重合段内不产生新的横穿或分点。其端点已是两图之一的顶点。不遇折线的红边内点也无需分点。未配对边上剩下的折点只能是剖分顶点，先在这些位置细分红边，仍只有 $O(R)$ 段，且每小段仿射。这就把所有特殊角定位在原固定点或新剖分顶点，按两图次数之和计，总数 $O(R)$。普通横穿则令红边在剖分中换片，由 (3) 支付。

<a id="finish"></a>

## 4　只对剩余横穿使用分层

对新图册用 [203 单向延长](203_one_sided_slits_and_nested_rectangular_grids.md#levels) 和 [204 相邻两轮填充](204_nested_roofs_for_exact_spatial_subdivisions.md#step)。若普通横穿数为 $X'$，取 $q=\max(2,\lceil X'/R\rceil)$，沿两色直链每隔 $q$ 次另作标记。例外面边数、相邻轮次公共块数与末轮红带数合计
$$
                    O\left(R(1+\log(2+X'/R))\right).
$$
该步骤只需局部凹性、在普通横穿处贯通的两片仿射公式和固定的凸下界。在一只完整交叉块上取四个顶点原高度的上凸壳。两条蓝色外边上高度不变，故每条红带的四角处都压得住 $l_D$。由凹凸性在整条带上仍成立，见 [193 式 (5)](193_filling_rectangular_patches_and_exact_cuttings.md#chord)。相邻两轮之间的层按新对角线分开，按公共块数的常数倍三角化。每个底格内改后的上界仍凹，因为在带间接缝处等于改动前高度，且两侧都只降低。最终仿射片数按红带及例外边付费。沿避开全部界线的一般竖线检查可知各步取出的高度区间内部不交，取闭包即得所需覆盖。

将 (3) 代回，额外的 $O(R\log(1+H/R))$ 被 $O(H)$ 吸收。这给出 (1)。$\square$

<a id="english"></a>

## 5　An asymmetric bound for two overlaid subdivisions

Use the glued convex polygons, red edges, protected points, upper function $u$ and convex lower bounds $l_D$ of [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#main). No triangulation is given. Draw the maximal affine pieces of $u$ in each $D$, color their internal creases blue and synchronize the boundary subdivisions on both sides of each paired red edge. Count $R=1+\sum_D|\partial D|$ before this synchronization, including the original designated subdivisions. An ordinary crossing is a straight red seam crossed by a single straight crease, with four sectors making one planar neighborhood and the same minimum of two affine functions on the two sides. All protected points are special. Write $X$ for the number of ordinary crossings and $H$ for $R$ plus all corner occurrences at the other points, including straight angles. Additional crossings may be designated special.

**Theorem 1.** The upper bounds can be lowered to continuous concave polyhedral functions $v_D$ on the respective polygons with $l_D\le v_D\le u|_D$. The combined count of their affine pieces and the tetrahedra filling the extracted material is
$$
                  O\big(H+R\log(2+X/R)\big).
$$
The extracted material is the closure of the positive-thickness part between the bounds $v_D$ and $u$. Filling can cross paired seams. The final one-sided values on a seam may differ. Interior disjointness in space is preserved when it holds for the original solids. This count excludes the complexity of the lower bounds themselves.

In the [earlier atlas estimate](217_sharp_atlas_bound_in_terms_of_ordinary_crossings.md#upper) the logarithmic factor could multiply all $H$ features. Here it multiplies only the base complexity. The distinction matters when there are many internal junctions of creases.

### An initial mesh

Take $s=\max(2,\lceil X/H\rceil)$. On each straight blue chain continuing through ordinary crossings make every $s$-th crossing special. The chains cannot close since they project strictly forward on a line. This adds $O(X/s)$ points and leaves $O(H)$ special corners. Each remaining blue chain has at most $s$ ordinary crossings.

By the [angle count in 192](192_rectangular_patches_in_two_overlaid_subdivisions.md#result), exceptional faces, namely nonquadrilaterals and faces with special corners, have total degree $O(H)$. The other quadrilaterals have alternating colors. Glue good quadrilaterals along shared red edges only. They form chains along straight blue sides and cannot cycle. Each has length at most $s+1$. The projected union of each chain is a convex quadrilateral. Indeed, adjoining a quadrilateral to a red end puts its interior in the opposite halfplane, changes both angles at the seam to straight angles and leaves a simple boundary with four convex corners. This also proves injectivity on each chain. Its roof is one affine function by the ordinary crossing rule. Each chain ends at an exceptional face since an unpaired red edge cannot have ordinary endpoints. The number of chains is therefore $O(H)$.

The new patches are these quadrilaterals and the exceptional faces. Synchronize their endpoints on common edges, forgetting old ordinary crossings at which both new boundaries continue straight. All endpoints come from patch corners. Away from original vertices these meet only a bounded number of local sectors, and original vertex incidences are charged by degree. Total degree after subdivision is $O(H)$. Breakpoints on unpaired edges are special here. Keep all of them as mesh vertices, protecting only the originally designated red corners.

Fan each patch from an interior point to the subdivided boundary. This produces $F=O(H)$ triangles. An exceptional face has no interior red edge. In a long quadrilateral each fan triangle meets each of its $O(s)$ old red chords in at most one interval. Boundary contacts are counted using the synchronized endpoints. Thus the interaction measure of 307 satisfies $Y=O((1+s)H)=O(H+X)$.

### Removing vertices and filling the rest

Apply 307, taking out $O(H)$ tetrahedra. The new roof $w$ has a mesh with $O(R)$ triangles and with
$$
                 Y'\le C(H+X)(1+H/R)^c .
$$
Draw its maximal affine pieces separately on the original polygons, discarding artificial diagonals. Away from the vertices of both subdivisions a transverse crossing of a red seam with a genuine mesh crease is ordinary by local concavity. Collinear overlaps cause no extra subdivision except at endpoints, which are vertices of one of the two subdivisions. Split unglued edges at any remaining bends, all mesh vertices. This leaves $O(R)$ affine subedges. The total special degree is therefore at most the sum of degrees at red and mesh vertices up to a constant, hence $O(R)$. Each ordinary crossing changes the mesh triangle along a red edge. Their number $X'$ is $O(Y')$.

Use [203](203_one_sided_slits_and_nested_rectangular_grids.md#levels) and [204](204_nested_roofs_for_exact_spatial_subdivisions.md#step) with $q=\max(2,\lceil X'/R\rceil)$, marking every $q$-th crossing along chains of both colors. The exceptional degrees, successive common block counts and final red strip count sum to $O(R(1+\log(2+X'/R)))$. For clarity, the upper hull of the four lifted corners in a complete block retains its heights along the two outer blue sides. Thus it dominates $l_D$ at the four corners of every red strip and by concavity and convexity throughout that strip, as in [193, (5)](193_filling_rectangular_patches_and_exact_cuttings.md#chord). Split each intervening layer along the new diagonal and charge its triangulation to the common blocks. Within a base polygon the new roof remains concave since the heights agree with the original ones on the joining seams and only decrease on either side. Charge the final affine pieces to the remaining red strips and the exceptional edges. Generic vertical lines show disjointness of all extracted intervals, and closure supplies their boundaries.

The extra cost $O(R\log(1+H/R))$ from the polynomial growth of $Y'$ is absorbed by $O(H)$. This proves the theorem. $\square$
