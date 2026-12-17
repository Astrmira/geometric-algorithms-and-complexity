# 463　永久切口可以多次经过同一小段，只需固定两次

2026-12-18 · [English proof](#english) · [两端独立抬高](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) · [格内分隔](383_controlling_both_interpolation_meshes_before_coarsening.md#main) · [两侧删点](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)

<a id="main"></a>

## 1　只在选定子曲面上留下待填体积

取 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的三维一般位置分割和 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 的完整投影多边形。$N=1+n^2+m$，$X$ 为两端普通换面总数，记
$$
       A=2+X/N,\qquad L=\log_2(2+A),\qquad W=1+\log^*(2+L).
$$
每端按 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) 取真实曲面 $S$，下端翻转，记屋面高度为 $u$。红色为原格边，蓝色为真实折棱。先按特殊点和普通横穿把红边切成小段，每条小段上 $u$ 仿射。**不画格内的插值对角线。**

在每端留下有限多边形子曲面 $Q$，可切开已有的自接缝，各扇区分别记录。具体允许在真面内画无横穿的直线图，在真折棱及真顶点处分段，再选择部分二维片和部分原有粘合。只保留选中开片的闭包，内点在 $S$ 中仍有完整开邻域，各片内点在 $S$ 中不重叠，不另识别点。边界按切开记录，含与弃片的分界及保留两岸但不再接合的缝。用 $Q^\circ$ 表映到 $S$ 上的内部。沿 $Q$ 的边界，每条直段必须在一张真面上，遇到横切的真折棱先分开。取两端以下各数之和。

* $H$ 是 $Q$ 内一份与真实高度相容的三角剖分规模，保留指定的边界直段和折棱，无须服从原红图。$P$ 是这些边界直段数，$\beta$ 为 $Q$ 的第一同调秩。
* $J$ 是红小段中闭段遇到 $S\setminus Q^\circ$ 的条数。一条红小段无论遇到多少条切口，只计一次。
* $V$ 是不在 $Q^\circ$ 内的原交叠顶点角次数。普通横穿每个只计常数次。原图册边界点也在此项中。

**定理 1。** 以 $M_0=N+H+J+V$ 记账，三维自由零冲突分割满足
$$
                 \boxed{\tau_0=O(M_0+P W+\beta L).}                 \tag{1}
$$
尤其没有把永久切口与红小段的相遇总次数放入 $M_0$。

<a id="pin"></a>

## 2　用少量指定点保证整片相等

先对一端操作。记 $B=S\setminus Q^\circ$，它是闭集。指定如下位置达到真实高度。

1. $B$ 内全部原交叠顶点。
2. $Q$ 的所有边界角和边界分段点。
3. 每个遇 $B$ 的闭红小段上，沿直线取其与 $B$ 相交的最早和最晚两点。

原图册同一个点只指定一次，在原红格边上同步。总指定次数连同所涉及的原格数为 $O(M_0)$。高次数原顶点按角计，其他点在开格或开格边上只有常数个原格。在原格内部和边上都允许指定孤立点。按 [340 第 2、3 节](340_independent_cuts_on_the_two_endpoint_surfaces.md#raise) 作抬高时，将新边点加入边序列，将指定点以真实高度加入上凸壳。指定点在原上界上，不会被严格越过。

所取新高度 $v$ 在每只原格上凹，$v\le u$。在红小段上，第三批的两点间由弦不等式必有 $v=u$，故红边上全部 $B$ 已等高。再把一只格中真屋面的每块最大仿射片分别考虑。这是一个凸多边形，在其上 $u$ 是同一仿射式。限定到这里，$B$ 的多边形块和线段的顶点，除原交叠顶点及指定边界点外，只可能是边界与红边的接触，或边界与真折棱的接触。前者已经等高，后者按第 1 节分段，沿棱重合也只看两端。片内若有多条切口共端，在该处先分段。于是每块均含在已等高点的凸包中。由凹性，
$$
                              v=u\quad\text{在 }B\text{ 上}.       \tag{2}
$$
这一步不需要将一条红边上的所有交点写入上凸壳。

<a id="separate"></a>

## 3　短暂分隔和严格极大点

以上指定点与 [383 第 2 节](383_controlling_both_interpolation_meshes_before_coarsening.md#split) 的临时切口**同时**使用。临时切口在加指定点前的原交叠上选，每只格内分组大小至多 $q=\lceil A^6\rceil$，临时小边总数 $O(N/A^2)$。取两端的抬高及翻转后的抬高，仍在每只原格内独立取壳。各格侧边同步线性插值，凸壳夹住原插值且达到指定点。临时切口的两端也达真实高度，整条亦然。沿临时切口作剖分只须保留原有端点及其上的新增点，不必把永久切口画到这份剖分中。所有格内新红三角形与中间体积的四面体总数为 $O(M_0)$。两端指定点在投影中互相穿越不另计费。

在 $Q^\circ$ 中，新高度内部严格极大点按 [334](334_tilted_maxima_and_removing_interior_constraints.md#main) 允许减去任一仿射函数。第 2 节的三批点都在 $B$，故仍有
$$
                      s=O(n+1+N/A^2).                              \tag{3}
$$
确实，旧点未升高时极大性传回原插值。未指定的旧点若升高，在直边约束取最小和时必有某一对向弦取等，不能成峰。新增且不属于第 2 节三批的点只有临时切口端点。这与 [383 第 3 节](383_controlling_both_interpolation_meshes_before_coarsening.md#lift) 相同。

<a id="zero"></a>

## 4　重画等高部分，避免为交点再付一次

新红三角形上 $u-v$ 凹且非负。若在开内部一点为零，将该点写成任意给定点与另一点的严格凸组合，便知整只三角形等高。故有正厚度的红开三角形全部落在 $Q^\circ$ 内，沿任一开边厚度也或者恒零，或者处处为正。开边若有正厚度，必在 $Q^\circ$ 内且两侧红三角形都保留。于是可以把所有正厚度红开三角形在 $Q$ 中原样保留，沿缝只分开必要的副本。

在 $Q$ 内余下的二维部分，直接按真实高度重画两图共用的三角剖分。说明为何规模只有 $O(M_0)$。

* 保留三角形与等高部分的分界由等高直边组成。它们不能横穿开部的真折棱，因为横穿会使沿边的真实高度改变斜率。接触真折棱的端点或沿棱重合时，只保留必要端点。剖分 $H$ 中平坦区的辅助对角线全部先撤去。
* 一条保留三角形的边在 $Q$ 中已有一侧的完整三角形。$Q$ 的边界不能横穿这条边再进入该开三角形。边界沿此边走或恰好终止时只加必要分点。按曲面扇区计，在一条直边的开部，保留三角形在一侧占半圈，不能在同侧叠出许多份。故全部新增分点及顶点周围的扇区数为 $O(M_0)$。相接的剖分若需补点，在相应保留三角形内扇形补分，仍用原高度。
* 等高部分只剩这些分界、$Q$ 的边界及其内部真折棱。按每张平面片补成三角形。若有互不相接的边界圈，照普通带孔直线图三角化。按顶点和边数计规模为 $O(M_0)$。在同一直边上仅由已经撤掉的旧零厚度三角形制造的分点不再保留。

由此有大小 $O(M_0)$ 的新红剖分。在正厚部分，每只新红开三角形仍留在一个临时组，故与真实折棱的横穿合计 $O(M_0 q)$。等高部分没有这种横穿。用 [383 第 4 节](383_controlling_both_interpolation_meshes_before_coarsening.md#blue) 的小蓝图，得两图总规模 $M=O(M_0)$，开三角形相遇对数加 $M$ 至多 $O(M_0 q)$。这时只在 $Q$ 上用 [387 定理 1](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)。若 $M<M_0$，对数中多出的 $\log_2(M_0/M)$ 乘 $O(M)$ 可由 $O(M_0)$ 吸收，迭代对数也可如此处理。由 $sL=O(N)$ 得 (1)。中间层及两端在一般竖直线上的顺序与 [339 第 3 节](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly) 一致。$\square$

<a id="english"></a>

## English proof

Use the complete projected polygons of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main), with the walls of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result). Put $N=1+n^2+m$, $A=2+X/N$ for the ordinary crossing count $X$, $L=\log_2(2+A)$ and $W=1+\log^*(2+L)$. Work on each true endpoint surface $S$ of [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue), reflecting the lower one. Split original red polygon edges at special points and ordinary crossings into small edges on which the roof $u$ is affine. No interpolation diagonals are used yet.

Keep a polygonal subsurface $Q$, allowing cuts and retaining the original sector convention at vertices. Its interior embeds as an open subset of $S$. Use a noncrossing graph on the true faces split at fold contacts and genuine vertices. Select pieces and a subset of the original gluings without new identifications. Keep only closures of two-dimensional pieces. Let $B=S\setminus Q^\circ$, including both discarded parts and cuts. Sum these quantities over both ends.

* $H$ is the size of a roof triangulation of $Q$ respecting the $P$ specified boundary segments and the true folds, independent of the red graph. Put $\beta=\beta_1(Q)$.
* $J$ counts closed small red edges meeting $B$, once each, regardless of the number of contacts. $V$ counts original overlay corners at vertices in $B$ with incidences.

For $M_0=N+H+J+V$ the conflict-free subdivision has size
$$
                           O(M_0+P W+\beta L).
$$

Prescribe equality with $u$ at all overlay vertices in $B$, all endpoints of the specified boundary segments, and the first and last points of contact with $B$ on each affected small red edge. This costs $O(M_0)$ incidences. Use [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) with these additional points, inserting boundary points into the order along polygon edges and interior points into the upper hull. Isolated prescribed points are allowed. Concavity of the new height $v\le u$ forces equality between the two extreme contacts on an affine small edge. Within an original maximal affine roof face in a polygon, the vertices of the discarded parts and cuts are original vertices, boundary vertices or contacts with red edges or true folds. Fold contacts were split on the boundary. All these positions attain $u$. On each such face the convex hull of these positions also attains $u$, so $v=u$ on $B$.

Simultaneously use the temporary cuts of [383](383_controlling_both_interpolation_meshes_before_coarsening.md#split), selected on the original overlay with group size $q=\lceil A^6\rceil$ and total size $O(N/A^2)$. They are affine on the roof and fixed at their endpoints. Triangulate along these temporary cuts, splitting at any additional prescribed points. Do not yet draw the permanent cuts. The red mesh and the tetrahedra in the middle have total size $O(M_0)$, independently of intersections of the projections of the two sets of cuts. In $Q^\circ$ the number of peaks after arbitrary affine tilts is $O(1+n+N/A^2)$. Indeed, all permanent prescriptions lie in $B$. An unchanged peak was already a peak before raising. An old vertex raised without prescription attains equality on an opposite chord by minimality in the edge constraints. Only temporary endpoints can add peaks.

In any new red triangle the nonnegative concave function $u-v$ either vanishes identically or is positive throughout the open triangle. The same dichotomy holds on each open edge. Consequently every positive open triangle lies in $Q^\circ$, and any positive open edge is internal with both adjacent triangles retained. Keep the positive triangles and retriangulate the remaining two-dimensional zero set in $Q$ directly on the true faces.

The interface consists of affine contact edges. No such edge crosses an open true fold transversely since the roof slope along it would change. Discard the flat diagonals of the triangulation counted in $H$. A boundary of $Q$ cannot cross a retained edge into a positive open triangle. For coincidence or termination one inserts only the necessary endpoints. At an interior point of an edge a retained triangle occupies a half-plane on one side, with disjoint sectors counted separately. Hence the total number of new subdivisions and corner incidences is $O(M_0)$. Split positive triangles along their subdivided sides if needed. The remaining planar zero faces bounded by the interface, true folds and boundary of $Q$ admit a common triangulation for both heights of size $O(M_0)$. Red vertices coming solely from the old zero triangles are unnecessary.

Each positive open triangle stays in a single temporary group. Therefore the red graph crosses true folds $O(M_0 q)$ times in total. The equal-height part adds no transverse crossings. The small blue mesh of [383 §4](383_controlling_both_interpolation_meshes_before_coarsening.md#blue) gives total size $M=O(M_0)$ and at most $O(M_0q)$ for $M$ plus the number of intersecting open triangle pairs. Apply [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) on $Q$. If $M<M_0$, the extra $O(M\log(M_0/M))$ is absorbed by $O(M_0)$, also for the iterated logarithm. The peak contribution is $O(N)$. The assembly follows [339 §3](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly).
