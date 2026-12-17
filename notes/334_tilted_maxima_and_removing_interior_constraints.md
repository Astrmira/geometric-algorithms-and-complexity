# 334　减去仿射函数后的严格极大点，哪些内部约束可以不保护

2026-12-17 · [English proof](#english) · [内部顶点的费用](331_sharp_filling_cost_in_terms_of_interior_vertices.md#main) · [真实切片的双侧选择](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [局部删点](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star)

<a id="main"></a>

## 1　局部极大点检验

一张带边界的有限曲面有一份红色三角剖分。每个三角形有自己的非退化平面投影，粘合时公共边重合、两侧相反，内点有一圈平面邻域。整体投影允许重叠。给定红色剖分上的连续逐片仿射函数 $b$。对内部顶点 $p$ 记邻点为 $q$，按实际星形邻域取值。点及其投影用同一个字母。写
$$
 \begin{aligned}
 \mathcal L(p)&=\{\lambda_q\ge0:\ \sum_q\lambda_q=1,\
                                    \sum_q\lambda_q q=p\},\\
 F_p(b)&=\max_{\lambda\in\mathcal L(p)}\sum_q\lambda_q b(q).
 \end{aligned}
$$
邻点围住 $p$，故集合非空，且最大值只需至多三个邻点。称 $b(p)>F_p(b)$ 的内部点为严格极大点，这里允许**先减去任意仿射函数**。确实，上述条件等价于存在仿射函数 $a$ 使 $b(p)-a(p)>b(q)-a(q)$ 对所有邻点成立。可分离抬高的点与抬高邻点凸包向下的竖直延伸，反向直接作凸组合。这是对给定剖分的局部检验。

**定理 1。** 取任意由闭红三角形组成的子片 $Q$，允许沿红边切开，扇区分开。给连续函数 $w$，在 $Q$ 内部的平面邻域上局部凹，在每条保留的边上凹。若在 $Q$ 的全部边界顶点及仍处于内部的严格极大点都有 $w\ge b$，则整个 $Q$ 上成立。

**证明。** 若在某内部顶点处 $b-w$ 有正最大值，在全部最大点中取一般线性函数达到最大的顶点 $p$。这里的最大值先只在红顶点中取。$p$ 有一组权重给出 $b(p)\le\sum_q\lambda_q b(q)$。$w$ 在 $p$ 的局部上支撑沿每条射线 $pq$ 由凹性保持为上界，因此 $w(p)\ge\sum_q\lambda_q w(q)$。所有正权邻点都同为最大点。但它们的重心是 $p$，其中至少一个让一般线性函数严格增大，矛盾。对每只红三角形，$w$ 凹，$b$ 仿射，故顶点比较已足够。$\square$

这一步没有假设非凸子片上的一张支撑平面在全域有效。没有要求邻点在整个曲面的投影中可见，只用星形邻域内的各条边。

<a id="simplify"></a>

## 2　只保护必要的点，缩小凹上界

给一张连续、分片仿射、内部局部凹的屋面 $u\ge b$，沿边界的每条红色小边也凹。记 $a$ 为 $Q$ 的边界小边数，$s$ 为内部严格极大点数，$g=\beta_1(Q)$。在 $Q$ 内允许再指定若干内部保护点，并把它们算入 $s$。假设各分支都有非空边界。

**引理 2。** 存在另一张连续、内部局部凹的分片仿射屋面 $w$，使
$$
                  b\le w\le u,\qquad
         \#\{\text{剖分三角形}\}=O(a+s+g).                       \tag{1}
$$
它在全部边界顶点、严格极大点和指定点处取 $u$ 的值。三角剖分不需其他顶点，因而沿每条边界小边取原两端高度的弦。这里暂不估计填满 $w,u$ 之间的费用。

**证明。** 可先用两图公共细分三角化 $u$，把上述点全固定。不固定的边界点都在一条直边内部，且局部是半圈。按 [307 §2](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) 逐个消去所有非固定点。每次仅须有一个有限度数的星，在这一存在性证明中不限制它的度。具体地，在星形多边形内部换成抬高邻点的上凸壳。原来每个三角形的仿射式在星心处局部支撑，沿射线比较后支撑全部邻点。故新面不升，星外围不动。删去直边内点时在边界上取两个邻点的弦。沿未动的边，降低一侧保持局部凹。沿边界同一直线的凹性也保留。星中不产生新的顶点，故过程终止。

终态只有保护点，按定理 1 压得住 $b$，即使已经删除了许多原红顶点。欧拉公式给三角形数 $a+2s-2\chi(Q)$，得到 (1)。低维相接处一直按扇区计。$\square$

**切开后的使用。** 若再沿原红边把 $Q$ 分成更小的片，每片都可用现有 $w$ 重做引理 2。所有新边界小边改用原端点的弦，在各侧均不低于 $b$。同一边在两侧端点值相同就会得到同一条弦。这里仅要求各新片内部的局部凹性，不保证跨新接缝继续凹。若旧高度在沿新边界的直段上有多个拐点，删点时只须在两相邻固定点之间使用半星。

<a id="cost"></a>

## 3　从一张屋面到下一张的实际费用

设原屋面 $u$ 有 $J$ 只相合三角形，所有内部顶点数为 $j$。把 $Q$ 沿至多 $D$ 条原红色小边切成若干子片，按引理 2 合计生成 $J'$ 只三角形，记拼起来的高度为 $w'$。边界取共同的端点弦。于是 $J'=O(a+s+g+D)$，因为沿一条边切开至多增加一个独立回路、两条边界小边，不会增加内部保护点数。

**定理 3。** 从 $u$ 降到 $w'$ 的正厚区域能用
$$
          O\big(J+J'+(g+j+s+D)\log(2+J+J')\big)                 \tag{2}
$$
只内点不交四面体填充。在投影有重叠时逐张图计体积，若原区域在空间中开内部互不重叠，则填充也如此。

**证明。** 把新的三角剖分当作 [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 的红底格。共同红边全部按母片粘合，旧屋面用作蓝图，底面为 $w'$。旧图在新增直边上方局部凹。两套三角形的相交分支按实际相遇来数。每对开三角形相交至多一块。若在一点同片，两个投影的交为凸集，沿此交中的任何线段由局部坐标的唯一延拓，两份提升始终一致。沿重合边的分点按顶点记录。于是交叠中普通横穿 $O(JJ')$，特殊角 $O(J+J')$，内部特殊点至多 $j+s+2D$。由 [332 式 (1)–(2)](332_paths_between_marks_and_the_remaining_homology_rank.md#main)，剩余秩至多 $g+j+s+2D$。代入 330，余下在每只红三角形上按末态上界取锥，即得 (2)。$\square$

这里的 $j$ 包含原屋面剖分的内部顶点。凸域上原屋面全局凹时可先取只用保护点高度的上壳，利用两凸体间的线性填充消去第一步的 $j$，见 [331 §3](331_sharp_filling_cost_in_terms_of_interior_vertices.md#upper)。若反复分片，仍须控制所有片上 (2) 的和。

<a id="english"></a>

## English proof

**Local test.** On a triangulated surface with boundary use consistent planar coordinates across glued edges, with nondegenerate triangles, opposite sides at a gluing and a full ordinary chart at interior points. Projections may overlap globally. Let $b$ be continuous and affine on each red triangle. For an interior vertex $p$ define
$$
 \mathcal L(p)=\{\lambda_q\ge0:\ \sum_q\lambda_q=1,\ \sum_q\lambda_q q=p\},
 \qquad F_p(b)=\max_{\lambda\in\mathcal L(p)}\sum_q\lambda_q b(q),
$$
using its neighbors in the star. This compact set is nonempty and three neighbors suffice at an optimum. Call $p$ a strict maximum after an affine tilt if $b(p)>F_p(b)$. Equivalently some affine function subtracted from $b$ makes $p$ strictly higher than every neighbor. Separate the lift of $p$ from the downward closure of the convex hull of the lifted neighbors. The converse follows by averaging.

**Maximum principle.** In any piece $Q$ formed from whole red triangles, possibly cut along red edges with sectors separated, take a continuous roof $w$, locally concave in the interior and concave on individual edges. If $w\ge b$ at boundary vertices and at strict tilted maxima still in the interior, then $w\ge b$ everywhere.

Indeed if the maximum of $b-w$ on red vertices is positive, take a maximizing vertex $p$ furthest in a generic linear direction. It is interior with weights giving $b(p)\le\sum\lambda_qb(q)$. A local upper support of $w$ at $p$ extends as an upper bound along each incident straight edge by concavity. Thus $w(p)\ge\sum\lambda_qw(q)$. Every positive-weight neighbor must also maximize the difference. One lies further in the chosen direction since their barycenter is $p$, a contradiction. Concavity on each triangle finishes the proof. No global support on a nonconvex domain has been assumed.

**Reducing the roof.** Let $u\ge b$ be continuous, piecewise affine, locally concave in the interior and concave along each straight boundary edge. Write $a$ for the number of boundary edges of $Q$, $s$ for its interior tilted maxima together with any additional protected interior vertices, and $g=\beta_1(Q)$. Each component has boundary. There is a locally concave continuous piecewise affine $b\le w\le u$ with only the protected interior vertices and boundary vertices in its triangulation. It agrees with $u$ at those vertices and therefore interpolates along each boundary edge. It has $O(a+s+g)$ triangles.

Start from a common refinement and fix the stated vertices. Apply the star removal of [307 §2](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) to all others without a degree bound. On the star polygon use the upper hull of the lifted neighbors. Each old incident formula supports all neighbors by local support at the center and comparison on the radii. Heights only decrease, with equality on the surrounding edges. For a point inside a straight boundary edge take the chord between boundary neighbors. Local concavity persists by the slope comparison across unchanged edges. There are no new vertices. The maximum principle protects $b$ on termination. Euler's formula gives $a+2s-2\chi(Q)$ triangles. This existence argument does not use the volume cost of high-degree removals.

One may cut again along original red edges and repeat on each piece using $w$ as the new ceiling. The chords of the new boundary edges dominate $b$ and agree from matching sides. Local concavity is only required within each new piece.

**Transition cost.** Suppose the parent roof $u$ has $J$ conforming triangles and $j$ interior vertices. Cut along $D$ red unit edges and reduce on the children as above. The combined new roof $w'$ has $J'=O(a+s+g+D)$ triangles. Each cut adds at most one independent cycle and two boundary edges, without increasing the number of interior protected vertices. The intervening layer fills at cost
$$
                   O(J+J'+(g+j+s+D)\log(2+J+J')).
$$
Use the new triangles as red base cells of [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main), glued according to the parent, with affine floors $w'$. The old roof provides the blue triangles. Two open triangles of the two maps meet in at most one piece. If their lifts agree at one point, uniqueness of continuation along lines in the convex intersection of the projections gives agreement throughout that intersection. Split coincident edges at endpoints. This gives $O(JJ')$ ordinary crossings and $O(J+J')$ special corners. At most $j+s+2D$ special vertices are interior. By [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main) the rank is at most $g+j+s+2D$. Apply 330 and cone on each residual red triangle. As usual spatial disjointness holds when the original spatial interiors are disjoint. For a global concave roof on a convex domain the first reduction can also use the upper hull of the protected lifts and linear filling between nested convex bodies as in [331](331_sharp_filling_cost_in_terms_of_interior_vertices.md#upper). Recursive use still requires summing the transition costs. $\square$
