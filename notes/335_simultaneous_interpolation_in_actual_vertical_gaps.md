# 335　真实竖直空隙的双侧插值，仅原始顶点可能留下严格极值

2026-12-17 · [English proof](#english) · [局部极值检验](334_tilted_maxima_and_removing_interior_constraints.md#main) · [两端图册](191_gluing_caps_after_shortening_vertical_walls.md#sides) · [缩去轮廓](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#caps)

<a id="main"></a>

## 1　同时选两张中间面

给一般位置的 $n$ 张真实三角形及包围它们的大四面体。按 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的次序加墙。每个凸格 $C$ 在投影 $D_C$ 上有下、上界 $l_C,u_C$。按 [191 §2](191_gluing_caps_after_shortening_vertical_walls.md#sides) 在墙边同步分点。可以用全体 $D_C$，也可用 [309 §2](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#caps) 缩过的 $P_C$，无墙边格及外片另按该文处理。只沿保留的墙边配对。轮廓边、截去外片的弦都不配对。

每个底格用保留的边界顶点及分点作一份红三角剖分。可先剖分真正的凸多边形，再逐一从邻接三角形的对顶点接入直边上的分点。上、下图册使用**同一格的同一份红剖分**，格间按上端、下端各自配对。同一投影点在两张图册中的顶点类可以不同。每张图册只按相邻扇区粘合。所用红三角形总数在全图上为 $O(1+n^2+m)$，缩过后为 $O(1+n^2)$。

**定理 1。** 存在上图册上的连续逐红三角形仿射函数 $a$ 与下图册上的连续逐红三角形仿射函数 $b$，对每个底格有
$$
                       l_C\le b\le a\le u_C.                  \tag{1}
$$
$a$ 在上图册边界顶点取原上端值，$b$ 在下图册边界顶点取原下端值。除两图合计 $O(1+n)$ 个内部顶点外，都有
$$
           a(p)=\max_{\lambda\in\mathcal L_+(p)}\sum_q\lambda_q a(q),
 \qquad    b(p)=\min_{\lambda\in\mathcal L_-(p)}\sum_q\lambda_q b(q). \tag{2}
$$
各式使用本图册的邻点与 [334](334_tilted_maxima_and_removing_interior_constraints.md#main) 的重心权重，只在各自图册的内部要求。例外可全部取在输入原顶点或外框顶点实际接触的格上。因此 $a$ 和 $-b$ 的内部严格极大点总数只有 $O(1+n)$，允许逐点任选仿射倾斜。没有要求两者的仿射片数也降到这个数。

中间的 $b\le z\le a$ 每只红三角形上是常复杂度凸体。上方剩 $a\le z\le u_C$，下方翻转后剩 $-b\le -z\le-l_C$。两份子问题均有 334 的局部极值性质，互不借用对方尚未填入的空间。

<a id="links"></a>

## 2　内点的竖截面

把外框各面也看作真面。在上图册顶点 $p$ 写
$$
                  U(p)=u_C(p),\qquad I(p)=\max_{C\ni p} l_C(p).
$$
共同上端由配对保证，最大值只遍历属于此顶点类的格角。在下图册写
$$
                  L(p)=l_C(p),\qquad J(p)=\min_{C\ni p} u_C(p).
$$
共同下端同理。下文比较两图时，同一个格角的两个副本记作 $p_+,p_-$。

**内点有正厚度。** 若一个格角处 $l_C=u_C$，其投影至少一侧在未配对边上。确实，这里有上下两个不同非竖直支撑相等。沿竖线取到单点还须有下、上两侧约束。若两条不同竖墙也同时约束它，会有四个共点支撑，一般位置排除。局部若有一张竖墙，投影由这张墙与上下两平面的比较截成角域，后二者的等值线给出一条轮廓边。只有非竖直支撑时，过该点的投影界边都来自轮廓。若截去相邻的轮廓链，则它由未配对弦代替。直边内的分点在正厚度墙段内部也不会成为零厚度点。故上图册内部 $I<U$，下图册内部 $L<J$。

**只绕一周。** 在上图册内部点取略低于 $U(p)$ 而高于 $I(p)$ 的水平截面。所有入射扇区在足够小的邻域内都含这一高度。因此两个扇区在平面开部不能重叠，否则两个开凸格相交。围成一圈时恰覆盖一个小圆盘。下端同理。各自的原屋面 $u_C,-l_C$ 在整圈上局部凹，因为配对边相对内部有这个性质，跨顶点的线段可由避开顶点的线段取极限。

**固定点。** 两图各自固定自己的全部边界顶点。若上图册内点处某个入射格的下端是实际真面的原顶点，再固定这个内点。下图册反向规定。这里要求在空间中确实是那个原顶点。每个这样的空间点只遇有界个实际支撑、格与扇区，由 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的一般位置及原边端点的强制关联得到。故新增固定点为 $O(1+n)$。

<a id="obstacle"></a>

## 3　相对一端给出的障碍能作重心比较

用 $F$ 表示 (2) 中的最大算子，$G$ 表示最小算子。只在相应的非固定顶点使用。由原屋面的局部凹性和沿邻边的凹性，
$$
                     F_p(U)\le U(p),\qquad G_p(L)\ge L(p).
$$
关键是另一侧的比较
$$
                     F_p(I)\ge I(p),\qquad G_p(J)\le J(p).     \tag{3}
$$

证明第一式。设 $h=I(p)$，在某个入射格下端取一张到达 $h$ 的真面 $T$。$T$ 包含这个空间点，因未固定，它不是 $T$ 的原顶点。因此在投影中有一条过 $p$ 的短直径 $p\pm td$ 落在 $T$ 内，必要时沿真边走。记 $T$ 的仿射高度为 $H$。

两条半径各自在上图册的某只入射红三角形中，有
$$
                 l_C(p\pm td)\ge H(p\pm td)
                    \quad(0<t\text{ 充分小}).                   \tag{4}
$$
确实，所有这些扇区的上端都严格高于附近的 $H$。在 $T$ 的投影内部，真面不能进入任何格的开内部，所以所经格的下端至少是 $H$。若半径沿分界，在 $T$ 内部从一侧逼近，用那一侧的闭格。局部只有有限条从 $p$ 出发的直边，可为每条半径固定一只红三角形。由 (4) 和最大值定义，这两只格在 $p$ 的下端都恰为 $h$。

将 $I$ 在各红三角形内仿射插值。它支配该格的凸下端。把两个半径上的点按相应红三角形写成重心坐标，再各乘一半相加。投影重心为 $p$，插值高度的平均不低于 $H(p)=h$。去掉中心 $p$ 本身的权重并归一化，剩余权重非零，给出 (3)。第二式翻转高度证明。$\square$

<a id="joint"></a>

## 4　两张图同时更新仍不交叉

初值 $a_0=U,\ b_0=L$。在各自固定点保持原值，其余点作
$$
                     a_{i+1}=F(a_i),\qquad b_{i+1}=G(b_i).
$$
每个算子单调。初值比较及 (3) 给出
$$
            I\le a_{i+1}\le a_i\le U,\qquad
            L\le b_i\le b_{i+1}\le J .                          \tag{5}
$$

逐轮证明每个原格角都有 $b_i(p_-)\le a_i(p_+)$。初值成立。只要其中一端固定，(5) 即可。其余分两种情形。

**开间隔内有真面。** 取该投影竖线在 $L(p_-)$ 与 $U(p_+)$ 严格之间的任一真面高度 $z$，真边上的点也算。上图册在投影处覆盖整圆盘，且各上端严格高于 $z$。从该真面内部趋近，如 (4) 可见至少一个入射格下端不低于 $z$。下图册反向同理。因此
$$
                  J(p_-)\le z\le I(p_+).
$$
用 (5) 就足够。这里允许真面只碰当前闭格的侧面。

**开间隔内没有真面。** 此时上图册各入射格下端都不高于 $L(p_-)$，否则会有真面在间隔内。下图册各入射格上端都不低于 $U(p_+)$。取两端之间同一水平高度，两圈星形邻域均在足够小的投影圆盘上含此高度。两个正面积扇区若相交，就属于同一原格，因为不同开格在空间不交。各底格在上下使用同一红剖分。故两圈的格及红三角形一一对应，邻点的投影与重心权重集合相同。取其中任一组权重，按相应邻点格角处的归纳假设，
$$
    b_{i+1}(p_-)\le\sum_q\lambda_q b_i(q_-)
        \le\sum_q\lambda_q a_i(q_+)\le a_{i+1}(p_+).
$$

各顶点值单调有界。由算子连续性取极限得到 (2) 和逐角次序。将两个极限分别在每只原红三角形上插值。借助 $l_C$ 凸、$u_C$ 凹即得 (1)。这证明存在性，没有给出迭代达到极限的有限步数。$\square$

<a id="lp"></a>

## 5　极限也能由两份有限线性规划给出

每个内点的重心权重多面体只有有限多个顶点。列出全部支撑在至多三个仿射无关邻点上的可行权重即可。对上图固定原指定值，加上全部约束 $a(p)\ge\sum\lambda_q a(q)$，最小化顶点值之和。下图反向，加 $b(p)\le\sum\lambda_q b(q)$，最大化顶点值之和。无需列出跨两图的不等式。

事实上，任一上图可行解 $v$ 都逐点不小于 (2) 的解 $a$。若 $a-v$ 有正最大值，在最大点中取一般线性函数最大的一个 $p$。用 $a$ 在该点取等的权重比较，所有正权邻点仍是最大点，和 334 的证明一样得到矛盾。下图同理。因此两份规划都有唯一最优解，§4 证明了它们相互有序。对于给定有理剖分和有理固定高度，约束数及系数位长对输入表长为多项式，唯一最优解也是多项式位长的有理数。此处只说插值表的计算。

<a id="limit"></a>

## 6　余下的费用

这把真实切片中可能有二次多个的内部顶点分成两类。对其中除 $O(1+n)$ 个外的顶点，只要仍在一片的内部，就可用 [334 的最大值原理](334_tilted_maxima_and_removing_interior_constraints.md#main) 一并保护。切开以后落到新边界的点又会计费。原曲面本身的孔及把手也没有随严格极大点一起消失。故不能在 [331](331_sharp_filling_cost_in_terms_of_interior_vertices.md#main) 的计费式里直接把全部内部顶点数换为严格极大点数。

[有理核验](../experiments/verify_coupled_roof_heights.py)枚举 2,401 份六扇区数据，在 1,740 个存在中间真面的格角及 833 个共享空隙格角核对单轮次序。另用 96 份随机对角线格点图，核对 7,324 条重心约束，解出 1,185 份有理方程组。它们只检验局部更新和有限方程。

<a id="english"></a>

## English proof

**Simultaneous interpolation.** In general position use the true triangles, an enclosing tetrahedron, and the ordered vertical walls of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result). On the projection of each resulting cell $C$ let $l_C,u_C$ denote its convex lower and concave upper endpoints. Synchronize wall subdivisions as in [191](191_gluing_caps_after_shortening_vertical_walls.md#sides). Use either the full projections or the trimmed polygons of [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#caps), handling exterior pieces and wall-free cells there. Pair only along retained wall intervals. Contours and new clipping chords remain unpaired.

Triangulate each projected polygon on its boundary vertices and prescribed subdivisions, inserting collinear points by splitting the adjacent triangles. Use the **same** triangulation of a given polygon in both atlases, but the respective upper and lower identifications between polygons. Separate sectors according to those identifications. The total red triangle count is $O(1+n^2+m)$ or $O(1+n^2)$ after trimming.

There exist continuous functions $a$ on the upper atlas and $b$ on the lower atlas, affine on each red triangle, satisfying on every cell
$$
                        l_C\le b\le a\le u_C .
$$
Each takes its original endpoint values at its own boundary vertices. With at most $O(1+n)$ interior exceptions in total,
$$
              a(p)=\max_{\lambda\in\mathcal L_+(p)}\sum_q\lambda_q a(q),
       \qquad b(p)=\min_{\lambda\in\mathcal L_-(p)}\sum_q\lambda_q b(q).
$$
The weights are those of [334](334_tilted_maxima_and_removing_interior_constraints.md#main) on the respective vertex stars. The exceptional vertices are incident to actual original vertices in space. Thus $a$ and $-b$ have only $O(1+n)$ interior strict maxima after arbitrary affine tilts. The middle layer between $a$ and $b$ takes constant cost per red triangle. The upper and reflected lower remaining layers separately have the local maximum property.

**Stars.** Include the outer facets among true faces. At an upper vertex let $U=u_C$ be the common upper height and $I=\max_C l_C$ over incident sectors. At a lower vertex put $L=l_C$ and $J=\min_C u_C$. Use $p_+,p_-$ for the two copies of a given cell corner.

Zero thickness forces an unpaired boundary edge at that sector. There must be two distinct nonvertical supports, one on each side. Two additional vertical supports would violate general position. With one wall the equality of the upper and lower supports gives an incident contour edge, and without a wall the projected sides there are contours. Trimming can replace the incident contour chain by an unpaired chord. Subdivision points inside positive wall intervals cannot have zero thickness. Thus $I<U$ at upper interior vertices and $L<J$ at lower ones.

At an upper interior vertex a horizontal slice strictly between $I$ and $U$ lies in all incident sectors locally. Overlap of open sectors would give overlapping spatial cells, so the star covers a small disk exactly once. The lower case is symmetric. The original ceilings $u_C$ and $-l_C$ are locally concave there by the paired-edge condition and limits of lines avoiding the vertex.

Fix the boundary vertices in each atlas. Also fix an upper interior vertex if the lower endpoint of any incident sector is a true original vertex, and symmetrically for lower interior vertices. Actual spatial contact is required. Only boundedly many supports and sectors occur at any such point by general position including the forced incidences at original endpoints. This adds $O(1+n)$ fixed vertices.

**Opposite obstacles.** Write $F,G$ for the maximum and minimum operators in the statement. At nonfixed points local support gives $F(U)\le U$ and $G(L)\ge L$. We claim
$$
                            F(I)\ge I,\qquad G(J)\le J .
$$
Let $h=I(p)$ and take a true face $T$ attaining that height at the lower endpoint of an incident sector. The spatial point is not a vertex of $T$. Thus a short projected diameter $p\pm td$ lies in $T$, possibly along its edge. Write $H$ for its affine height.

On each of the two radii choose an incident red triangle with $l_C(p\pm td)\ge H(p\pm td)$ for all sufficiently small positive $t$. Indeed all upper endpoints are strictly above $H$ locally. Inside the projection of $T$ the true face cannot enter an open cell. At a shared edge take the limit from inside $T$. The finitely many straight rays through $p$ allow a fixed incident triangle on each side. Their lower endpoints at $p$ equal $h$ by maximality.

The red affine interpolation of $I$ dominates each convex lower endpoint. Write the two opposite points in barycentric coordinates in their respective triangles and average the weights. The barycenter is $p$ and the average interpolated height is at least $H(p)=h$. Remove the weight at $p$ and renormalize, leaving a nonempty combination of neighbors. This proves the first inequality and reflection proves the second.

**Coupled update.** Start with $a_0=U,b_0=L$. Keep each fixed value unchanged, updating the others simultaneously by $a_{i+1}=F(a_i), b_{i+1}=G(b_i)$. Monotonicity and the two comparisons give
$$
            I\le a_{i+1}\le a_i\le U,\qquad
            L\le b_i\le b_{i+1}\le J .
$$
Induct on the ordering $b_i(p_-)\le a_i(p_+)$ at every original cell corner. The initial and fixed-endpoint cases follow immediately. For two nonfixed endpoints consider the open interval from $L(p_-)$ to $U(p_+)$.

If it contains a true face height $z$, including an edge contact, then $J(p_-)\le z\le I(p_+)$. Indeed on the upper side the sectors cover a full disk and have upper endpoints strictly above $z$. Approach the point from inside that face to obtain a lower endpoint at least $z$. Reflect for the other side. The monotone bounds now suffice.

If no true face meets the open interval, every incident lower endpoint on the upper star is at most $L(p_-)$ and every upper endpoint on the lower star is at least $U(p_+)$. A common intermediate horizontal slice therefore belongs locally to both stars. Overlapping open sectors on this slice must be the same spatial cell. Since each polygon uses the same red triangulation on both sides, the two stars have corresponding sectors, neighbors and barycentric weights. For any common feasible weights the inductive ordering at the corresponding neighbor corners gives
$$
    b_{i+1}(p_-)\le\sum_q\lambda_q b_i(q_-)
             \le\sum_q\lambda_q a_i(q_+)\le a_{i+1}(p_+).
$$
Take monotone bounded limits using continuity of the operators. Affine interpolation and convexity of $l_C$, concavity of $u_C$ give the claimed order throughout each triangle. No finite termination bound is required. $\square$

**Finite linear programs.** Enumerate feasible weights supported on at most three affinely independent neighbors. With fixed values prescribed, minimize the sum of upper values subject to $a(p)\ge\sum\lambda_q a(q)$ for all such weights, and independently maximize the sum of lower values with the reversed inequalities. Any feasible upper vector $v$ dominates the fixed point $a$. At a positive maximum of $a-v$, weights attaining equality for $a$ force every positively weighted neighbor to tie. Maximizing a generic linear function among ties gives the same contradiction as in 334. Reverse signs below. Hence each optimum is unique, and the preceding proof orders them across the two surfaces. Rational mesh and fixed data give polynomially many inequalities of polynomial bit length, hence rational solutions of polynomial bit length in the table size.

Interior vertices other than these exceptions can remain unprotected in the maximum principle of 334 as long as they stay interior. Cutting exposes additional vertices, and intrinsic holes or handles remain. The internal vertex budget in [331](331_sharp_filling_cost_in_terms_of_interior_vertices.md#main) cannot simply be replaced by the strict maxima count on the basis of this argument.
