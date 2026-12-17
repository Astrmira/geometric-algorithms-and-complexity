# 341　先在完整交叠上分片，填充时不再支付全部横穿

2026-12-17 · [English proof](#english) · [分隔树](336_separator_hierarchies_below_a_concave_roof.md#mesh) · [独立切口](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) · [三维应用](342_localizing_the_pair_term_to_inverse_ackermann_scales.md#main)

<a id="main"></a>

## 1　把分片图和最后填充的图分开

给一张如 [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) 的上图册，允许只取完整连通分支。假设各原仿射区域如 §3 是可在平面内三角化的单值片。采用以下记号。

- $R$ 为原凸多边形边数之和，含分点，$s$ 为原插值的内部严格极大点数。
- $H$ 为原屋面的一份内在三角剖分大小，包括外边界真正的拐点和高度折点。它不用保留外边界上的冗余直行分点。设外边界的真正端点都是原格顶点。
- $\beta,\gamma$ 分别为曲面的第一同调维数、可定向亏格，均按分支相加。
- $F$ 为一份完整交叠的三角形数。这份三角剖分尊重全部原格及格边分点、原屋面各仿射片。它不必尊重格内原插值的对角线或 $H$ 里另加的平直对角线。允许在片内添点。

给整数 $q\ge2$，写 $L_q=\log(2+q)$，$W_q=1+\log^*(2+q)$。这里的对数和迭代对数均用二进。

**定理 1。** 可沿交叠的 $D$ 条小边切开，取
$$
                 D=O\left(\sqrt{\gamma F}+F/\sqrt q\right).       \tag{1}
$$
执行 340 的抬高后，从屋面到新插值面的总填充费用，连同该侧对中间体积的费用，可以做到
$$
 \boxed{O\left(R+H+D+(H+D)W_q+
         (s+\beta+F/q+\sqrt{\gamma(R+H+D)})L_q\right).}          \tag{2}
$$
两端独立使用时把两份相加。若剖分规模按三角形数计，无需执行任何在空间中逐个画出 $F$ 个交叠面片的切割。

<a id="merge"></a>

## 2　大图上只取一批分隔边

取 [336 §2](336_separator_hierarchies_below_a_concave_roof.md#mesh) 的三角形对偶图分隔。由其式 (3)，可用 (1) 的预算把图分成连通块，每块至多 $q$ 个图顶点。先在各原分支内把这些块收缩成点，点权为所含三角形数。所得连通图最大度至多 $3q$，可用任意一棵有根生成树。

在树上自下而上处理。凑齐本点和各子树仍未交出的余块，总权至少 $q$ 就作为一组交出。每个子树余块若非空则连通、包含子树根、总权小于 $q$。所以每组总权不超过 $q+3q^2$。根最后可以留一个更小的组。只切开分属不同组的相邻三角形之间的边。仍至多用 (1) 条边。每组相连，三角形数 $O(q^2)$。以 $c,c'$ 记切开前后分支数，则
$$
                           c'-c\le F/q.                         \tag{3}
$$

**为何没有为每条切口再加一个孔。** 每条保留的切口两侧分属不同组。一个内部点若只接一条切口，则绕该点走其余邻接可从这条边的一侧走到另一侧，矛盾。记内部有切口的顶点数为 $v$，于是 $v\le D$。在接有 $d$ 条切口的内点增加 $d-1$ 个顶点副本，边界点增加 $d$ 个。合计顶点数增加 $2D-v$，边数增加 $D$，面数不变。故
$$
                 \chi'=\chi+D-v\ge\chi,\qquad
                 \beta'\le\beta+F/q.                          \tag{4}
$$
所有分支都有边界。切开后总亏格 $\gamma'$ 不会增加。例如，在每片内部取把手的标准成对横穿曲线，它们在原曲面上的交数矩阵仍有秩 $2\gamma'$，不超过 $2\gamma$。

<a id="small"></a>

## 3　小图上重新选择插值面

所有切口都是完整交叠的边，沿边上端仿射且不横穿任何格边。故可直接用 340。新下地形总大小 $O(R+D)$，内部严格极大点数至多 $s$。它的顶点只来自原格顶点和切口端点，都是完整交叠的顶点。在一片含 $v_i$ 只交叠三角形的组内，这份新下地形也只需 $O(v_i)$ 只三角形。确实其顶点是本片交叠顶点的子集，在切口处按同一扇区分开。边界和拓扑同样由该片交叠控制，代入欧拉公式即可。

**原屋面也要重画。** 在每组中保留切口边、真正的边界拐点和高度折点，以及原屋面的真折线。所有这些点都在本组的交叠中。总计只用 $O(H+D)$ 次。为使这一步不依赖任意辅助对角线的相交数，先在每个原仿射区域中撤掉全部无功能的内对角线。沿旧真折线相接且无分支的直行分点也可撤。切口内部不可能横穿真折线，新分点仅需计切口端点。旧外边界上被切口碰到的分点保留。

这里对仿射区域使用如下条件，真实图册自动满足。**每一片可以在平面内三角化的原仿射区域均来自一张单值平面片，允许孔、裂缝及分开的接点。** 在这种平面内补相合三角化，按约束边及顶点线性计费。对真实三角形，直接在 [337 §2](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue) 的真面内画入切口再补齐即可。故新屋面剖分的一组内也只要 $O(v_i)$ 只三角形，它总共只用 $O(H+D)$ 只。若用在多层重复投影的抽象平坦图册上，需另给具有上述两项规模保证的剖分。

<a id="cost"></a>

## 4　逐片应用局部极值上界

第 $i$ 组两图大小之和加二为 $M_i$。由上
$$
     \max_i M_i=O(q^2),\qquad \sum_i M_i=O(R+H+D).
$$
切口两岸现在都是高度仿射的直边。由 [339 §2](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#straight)，各组须反复保留的边界段数之和 $O(H+D)$。原有外边界上省略的格边分点在 334 比较时仍由原上界保证。对每组用 336 定理 1。所有对数至多 $O(L_q)$，迭代对数至多 $O(W_q)$。由 (4) 及
$$
             \sum_i\sqrt{\gamma_i M_i}
                  \le \sqrt{\gamma\sum_i M_i}
$$
得到 (2)。末了按 340 填中间层。$\square$

**两种复杂度。** $F$ 可以远大于 $R+H$。这里在 $F$ 张三角形上选分隔边，但没有把每个普通横穿都保留为小图中的一个点。尤其不能把 $F$ 直接放到 (2) 的首项。

<a id="english"></a>

## English proof

On one of the surfaces of [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#main) count polygon sides with subdivisions by $R$, original strict tilted maxima by $s$, intrinsic roof triangles by $H$, first Betti number by $\beta$ and total genus by $\gamma$. The intrinsic mesh includes genuine straight boundary endpoints and height bends, which are original polygon vertices. Assume the original flat patches admit planar triangulation as single-valued planar pieces, allowing holes, slits and separate sectors, as on actual triangles. Let $F$ count a triangulation respecting the polygon sides and all their marks, and the affine roof patches. It need not respect the old interpolation diagonals or auxiliary flat diagonals in the mesh of size $H$.

For integer $q\ge2$ there are $D=O(\sqrt{\gamma F}+F/\sqrt q)$ edge cuts on this overlay. After the change of floor in 340 the filling cost, including this side's share of the middle layer, is
$$
 O\left(R+H+D+(H+D)(1+\log^*(2+q))+
        (s+\beta+F/q+\sqrt{\gamma(R+H+D)})\log(2+q)\right).
$$

**Coalescing pieces.** By [336 §2](336_separator_hierarchies_below_a_concave_roof.md#mesh) divide the triangle dual graph into connected blocks of at most $q$ triangles with the stated edge budget. Contract the blocks, weighted by their sizes. The maximum degree is at most $3q$. Use a rooted spanning tree per component. Going upwards combine each node with the unassigned remainders of its children, passing it upwards if it weighs less than $q$ and outputting it otherwise. A nonempty remainder contains its root. Each group is connected and weighs at most $q+3q^2$. The original root can leave one smaller group. Cut only edges between distinct groups. The component increase is at most $F/q$.

An interior vertex incident to cuts must see at least two of them, since with just one the groups on either side would be connected around it. Let $v$ count such vertices. Then $v\le D$. A vertex incident to $d$ cuts gains $d-1$ copies in the interior and $d$ on the original boundary. The total vertex increase is $2D-v$, the edge increase $D$, and faces are unchanged. Thus $\chi'=\chi+D-v\ge\chi$ and the new total first Betti number is at most $\beta+F/q$. Total genus cannot increase, by taking standard intersecting handle pairs in the interiors of the pieces and using their unchanged intersection matrix in the original surface.

**Redrawing.** Every cut is an affine segment of the roof within a closed polygon. Apply 340 to obtain the new floor of total size $O(R+D)$ with at most $s$ interior strict maxima. Its vertices are overlay vertices, so in a group of $v_i$ overlay triangles the floor has $O(v_i)$ triangles by Euler's identity with the same sector convention.

Discard flat auxiliary diagonals of the old roof. Keep its true creases, genuine boundary vertices and the cuts. Cut interiors cannot cross a true crease transversely. Thus the combined number of required edge and vertex occurrences is $O(H+D)$. Triangulate each resulting planar patch. In the actual case draw the cuts on the true triangles slit as in [337 §2](337_the_intrinsic_surface_of_actual_triangle_intersections.md#glue). No extra vertices are needed, so this roof also has $O(v_i)$ triangles per group. For an abstract atlas with overlapping flat pieces one would need the two mesh bounds separately.

The combined sizes $M_i$ plus two per group satisfy $\max M_i=O(q^2)$ and $\sum M_i=O(R+H+D)$. The repeated boundary charge uses only $O(H+D)$ edges by [339 §2](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#straight). Apply 336 in each group and sum, using $\sum\sqrt{\gamma_i M_i}\le\sqrt{\gamma\sum M_i}$. Finish the middle as in 340. $\square$

The overlay is only used to choose cuts. Charging each of its $F$ triangles once in the final filling would lose the point of the estimate.
