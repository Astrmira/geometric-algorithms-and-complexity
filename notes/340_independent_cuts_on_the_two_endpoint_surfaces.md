# 340　两端可以独立选切口，格内的对角线不必保留

2026-12-17 · [English proof](#english) · [有序高度](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [局部极大点](334_tilted_maxima_and_removing_interior_constraints.md#main) · [先切交叠](341_separating_the_full_overlay_before_filling.md#main)

<a id="main"></a>

## 1　允许穿过原插值对角线

用 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 的格 $C$、投影凸多边形 $D_C$、共用红三角剖分及有序高度 $l_C\le b\le a\le u_C$。原始多边形的墙边和轮廓边按配对分点，称为格边。红三角形的内部对角线不算格边。

在上图册上给出一批嵌入的切口小边。每条在一个闭格 $D_C$ 内，端点可以在内部。沿小边 $u_C$ 必为仿射函数。遇到格边、原格顶点、相交端点时先分段。可以沿格边走。下图册独立给一批这样的切口，仿射条件用 $l_C$。每张图内是一张无交叉直线图，允许共同端点，**两张图之间完全不用对齐**。将两套小边总数记为 $D$，原多边形边数之和为 $R$，含分点。内对角线与切口的交点不计入 $D$。

**定理 1。** 可在每个格上取新高度 $v_C,w_C$，满足

1. $l_C\le w_C\le b\le a\le v_C\le u_C$。$v_C$ 凹，$w_C$ 凸，均逐片仿射。上、下图册分别连续，沿各自切口等于原上、下端。
2. 各自存在适配格边及该侧全部切口的三角剖分，总大小 $O(R+D)$。内点指按本侧切口切开后仍在曲面内部的顶点。$v_C$ 和 $-w_C$ 的内部严格极大点总数不超过原来 $a,-b$ 的总数，允许先减去任一仿射函数。
3. 两端之间 $w_C\le z\le v_C$ 按原格直接取锥，总费用 $O(R+D)$。切开后的上、下剩余区域可各自填充。两批切口在同一 $D_C$ 内有二次多个投影横穿也不另外收费。

<a id="raise"></a>

## 2　先处理沿直边的抬高

只说上端。把新切口的端点加到格内或格边，格边两岸同步。旧格顶点取初值 $a$，所有切口端点取 $u$，重合时后者优先。这里沿原格边的中间新点也按切口端点处理。图册上相邻扇区使用同一个值。每个多边形的每条直边上，要求各个连续三点处中间值不低于首尾线性插值。允许同一个点在另一格是真拐角。将所有这些不等式一起解，要求不低于初值、不高于原上界，令全部点的值之和最小。$u$ 的点值本身可行，故存在最优解 $h$。

若一处点值严格高于初值，则必在某条以它为中点的不等式中取等，这里中点指次序在中间，不要求距离相等。否则略降这个值，只会放宽用它作端点的不等式，与最优性矛盾。于是每个抬高的旧点都在两条相反的格边射线上有一条过该点的等高插值线。已经指定原上端的点不可能再升。

<a id="hull"></a>

## 3　逐格取上壳

在每个 $D_C$ 内，把处理后的格顶点及本格内切口端点按 $h$ 抬到空间。令 $v_C$ 为这些点的凸包上壳。由 $u_C$ 凹，$v_C\le u_C$。原红三角形的三个顶点都只升不降，故 $v_C\ge a$。沿原多边形的一条支撑边，只有这条边上的点能参加重心表示。由 §2 的凹性，所得上壳恰为逐小边的线性插值，故各格在上图册连续。切口小边两端已固定为 $u_C$。由夹在弦和 $u_C$ 之间，$v_C$ 沿整条小边都等于 $u_C$。

凸包上壳的真折线不能横穿一条高度仿射的切口内部。在边界相遇、沿折线重叠时保留已有分点。上壳顶点只来自给定点，所有给定点都在上壳上，故在每个平坦面内可以沿切口及面边作相合三角化，不加新顶点。平面边数界给出总大小 $O(R+D)$。位于格边的新增分点只在相邻两岸登记，已有的高次数旧点本来已按格计。若若干切口只在一个旧点会合，所增加的扇区数至多为新增边端数。

<a id="max"></a>

## 4　检查极大点及中间体积

切口端点在切开后都属于边界，单独终止的裂缝尖端也如此。对仍在曲面内部的顶点 $p$ 分类。

- 若新值等于原 $a(p)$，因 $v\ge a$，使 $v$ 在 $p$ 成为严格局部极大值的仿射倾斜，也使 $a$ 在该点成为严格局部极大值。这里直接比较邻域中的函数，剖分已经可以改变。
- 若新值严格更大，则 §2 给出的两条射线上，$v$ 与一条仿射线相同。无论怎样倾斜都不能在 $p$ 取得严格局部极大值。

逐片仿射函数的严格局部极大检验与 [334 §1](334_tilted_maxima_and_removing_interior_constraints.md#main) 的邻点检验相同。切开过程不会产生新的内部副本。下端把高度取负，完全独立地作同一构造。

对每个原格，中间部分是凸体。侧面在每条原边的竖直支撑上，上下各有其逐片仿射面。面的总数 $O(R+D)$，三维凸体的顶点及边数有同阶上界，故直接取锥即可。两端剩余区和中间体积在一般投影竖线上顺次相接。对顶点间断的零厚度部分按闭包解释。$\square$

**要点。** 若对所有上端切口和下端切口先作共同细分，或保留穿过每条旧红内对角线的横穿，就失去了上述费用界。两端的次序由原有 $b\le a$ 保证。原来的内对角线只在这次比较中用到。

[有限核验](../experiments/verify_independent_roof_cuts.py)核对 70 个自由点，其中 26 个十字接头、26 个间接抬高点。另核对 192 个凸壳、655 张支撑平面和 96 次上下切口横穿。对 [341](341_separating_the_full_overlay_before_filling.md#merge) 的切口计数，另取 240 份曲面数据，涉及 4,827 组、18,600 条保留切边和 13,681 个内部切口点。这部分只核对分组后的拓扑恒等式。

<a id="english"></a>

## English proof

**Statement.** Use the polygons $D_C$, original common red triangulation and ordered heights $l_C\le b\le a\le u_C$ of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main). Count the original polygon sides with subdivisions by $R$, excluding triangulation diagonals. On the upper atlas prescribe an embedded graph of segments on which $u$ is affine. Split at contacts with original sides and their vertices and at junctions, allowing overlap with sides. A segment can end in a polygon interior. Prescribe another such graph independently below using $l$. Let $D$ count the two sets of resulting edges. Crossings between the two graphs and crossings with the discarded internal diagonals are free.

There are concave $v_C$ on the upper atlas and convex $w_C$ on the lower, continuous on their respective surfaces, with
$$
                        l_C\le w_C\le b\le a\le v_C\le u_C .
$$
They agree with the corresponding original heights on their own cuts. Each admits a triangulation respecting its cuts and the polygon sides, of total size $O(R+D)$. The number of interior strict maxima after arbitrary affine tilts of $v,-w$ on the cut surfaces is bounded by the original count for $a,-b$. The middle layer costs $O(R+D)$ tetrahedra.

**Proof.** Treat the upper atlas. Insert the cut endpoints, synchronizing common sides. Start at value $a$ on old vertices and $u$ at all cut endpoints, with the latter taking precedence. Impose concavity for every three consecutive vertices of a straight polygon side, so the middle value dominates the chord. Use one variable per vertex of the original glued surface. Minimize the sum of values between these initial values and $u$. Feasibility follows from $u$ itself.

If a value increases above its initial value, some constraint using it as the middle point is tight. Otherwise lowering it slightly preserves feasibility since this relaxes all constraints using it as an endpoint. The raised vertex therefore has a line of equality along opposite rays of some side.

Take the upper hull of the lifted vertices and interior cut endpoints separately over each polygon. Concavity of $u_C$ places this hull below $u_C$. The old red triangles give $v_C\ge a$ since their corner values did not decrease. Along a supporting side only points of that side occur in barycentric representations, so the imposed concavity gives exactly the linear interpolation on each subedge. Hence heights agree across all matched sides. The endpoints of each cut have the original roof values. Concavity and the affine roof on the segment force equality there.

No genuine hull crease can cross the interior of such a segment transversely. All given points are on the hull, and all hull vertices come from them. Triangulate each flat face respecting cuts and retained subdivisions without additional vertices. The planar edge bound gives $O(R+D)$ triangles in total. New points on open sides have bounded multiplicity, while the sectors at old vertices were already counted and splitting links adds at most the number of new edge ends.

Every cut endpoint is on the new boundary, including a slit tip. At a surviving interior vertex with unchanged value, a strict tilted maximum of $v$ would also be one of $a$ by pointwise domination with equality there. At a raised vertex equality along opposite rays precludes such a maximum. This local property agrees with the neighbor test of [334](334_tilted_maxima_and_removing_interior_constraints.md#main) in either triangulation. Reverse height for the independent lower construction.

Within each original polygon the middle layer is convex. Its facets lie on the planes of the upper and lower patches and the vertical side planes. The combined number of facets, hence also of edges and vertices, is $O(R+D)$. Cone each such body and fill the two remaining layers independently. Their ordering follows from the original common interpolation. $\square$
