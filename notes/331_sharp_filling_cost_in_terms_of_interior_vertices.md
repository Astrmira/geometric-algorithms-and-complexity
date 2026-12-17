# 331　凹屋面与任意下地形之间，只有内部顶点数乘对数，且阶最优

2026-12-17 · [English proof](#english) · [此前的紧界](225_sharp_cost_between_a_concave_roof_and_a_terrain.md#result) · [分隔平面与阻挡](224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#result) · [逐层剥离](330_opening_exceptional_faces_without_paying_for_every_hole.md#main)

<a id="main"></a>

## 1　四个参数

在凸多边形 $D$ 上给两张连续分段仿射地形 $b\le u$，上界 $u$ 凹。上下两份平面三角剖分分别有 $U,V$ 只三角形，各自相合，彼此可以不同。记下层剖分在 $D$ **内部**的顶点数为 $k$，外边上有多少分点都不算在 $k$ 内。用 [222](222_turning_two_terrains_into_disjoint_triangle_cuttings.md#result) 的记号，$P$ 是正厚部分的闭包，$H(P),D(P)$ 分别为四面体覆盖数和内点不交的填充数，允许任意附加点。

记 $c$ 为 $b$ 的最小凹上界。$\pi$ 是上地形上能取的两两阻挡点的最大数目，两个点互相阻挡指连线有一点严格低于 $c$。记 $\lambda$ 为满足 $b\le\min_{j\le\lambda}f_j\le u$ 的最少仿射函数数目。由 [224 定理 1](224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#result)，$\pi\le\lambda\le C\pi$ 且 $\lambda\le U$。

**定理 1。** 每份输入满足
$$
  H(P)\le D(P)\le
       C'\big(U+V+k\log(2+\min\{k,U,\pi\})\big).                 \tag{1}
$$
对所有整数 $U_0,V_0\ge2$、$k_0\ge0$、$p_0\ge1$，令 $K=\min(k_0,V_0)$。在 $U\le U_0,V\le V_0,k\le k_0,\pi\le p_0$ 的四项预算下，$H(P),D(P)$ 的最坏阶都是
$$
     \boxed{\Theta\big(U_0+V_0+K\log(2+\min\{K,U_0,p_0\})\big)} .  \tag{2}
$$
下界只用矩形，且可要求 $b<u$ 处处成立。不指定 $p_0$ 就从最小值中删去它。

特别地，若下层只用边界顶点，则对**任意**复杂度的凹屋面都只付线性费用。上下各有 $O(s)$ 片时，哪怕两图有 $\Theta(s^2)$ 个交点，只要下层内点数 $O(s/\log(2+s))$，费用仍线性。反之若费用达到 $\Omega(s\log s)$，则下层内点有 $\Omega(s)$ 个，且上层有 $s^{\Omega(1)}$ 个两两阻挡点。

**后续。** [344](344_sharp_cost_for_roofs_with_only_boundary_vertices.md#main) 将两图的顶点全部限制在边界，并允许曲面有孔或把手，得到只给独立回路计对数的紧阶。

<a id="holes"></a>

## 2　一个平面计数

在 $D$ 内叠加下层三角剖分和一张上层凸剖分。上层可有多边形面。把两图的所有顶点、全部边界顶点指定为特殊点。重合边只画一次，遇到任一顶点就打断。其余交点是两条直边内部的正常横穿。两图顶点数和边数之和若为 $M$，特殊角数为 $O(M)$。在某图顶点处，另一图若没有顶点就至多有一条边直穿，若也有顶点则次数相加即可。

设内部特殊点共有 $q$ 个。则 [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 的 $h$ 满足
$$
                                h\le q .                         \tag{3}
$$
确实，删去特殊顶点得到的平面复形之补集的每个分支，要么与外部相通，要么含一个内部特殊点。任何被删面或边的相对内点都可在这个面或边内走到使它被删的顶点，最后一点也已删除。全部边界属于外部分支。由平面欧拉公式，保留复形的第一同调维数恰是有界补集分支数。这也给出更灵活的计费。凡被一批总长 $O(M)$ 的交叠小边接通的特殊顶点可先视为一组，按不通外边界的组数代替 $q$。

<a id="upper"></a>

## 3　选择中间凹面

在 $b,u$ 之间选一个凹折面 $w$。从 $w$ 到 $u$ 之间的部分可按两面总复杂度线性填充。取同一足够低的平面作底，所得两个凸体嵌套，用 [Chazelle–Shouraboura 定理 2.1](https://link.springer.com/content/pdf/10.1007/BF02570716.pdf#page=6)。允许相接时先把内体向内点收缩再取极限，详见 [225 §2](225_sharp_cost_between_a_concave_roof_and_a_terrain.md#upper)。以下两种 $w$ 都只需 $O(U+V)$ 的这一步费用。

**首先取 $w=c$。** 它是下层所有抬高顶点凸包的上边界，全部真顶点来自下层，故 $M=O(V)$，$q=k$。共面时可以保留一个多边形面。交叉数至多 $O(V^2)$。用 330 处理 $w$，底格取下层三角形，下界取各自的 $b$。最后在每只底格内，上界凹而下界仿射，取锥的总费用线性于末态片数加 $V$。从而总计
$$
                    O\big(U+V+k\log(2+V^2/k)\big).
$$
$k=0$ 时不计末项。$1\le k\le V$ 时，$V^2/k=k(V/k)^2$ 且 $k\log(V/k)\le V$，于是末项可换为 $k\log(2+k)$，多出的 $O(V)$ 已有预算。

**若 $\lambda\le k$，另取 $w=\min_{j\le\lambda} f_j$。** 这些平面在全平面上的下包络有 $O(\lambda)$ 条折线和顶点。可先用一个含 $D$ 的大三角形裁剪，向下截到低平面后按凸多胞体计边。限制到 $D$ 后，外界可增加 $O(V+\lambda)$ 条边，内部顶点仍只有 $O(\lambda)$ 个。于是 $M=O(V)$，$q=O(k)$，真正的内部折线和下层边只有 $O(V\lambda)$ 个交叉。这里保留上层的多边形面，避免额外对角线。按 330，总费用为
$$
                 O\big(U+V+k\log(2+V\lambda/k)\big)
                      =O\big(U+V+k\log(2+\lambda)\big).
$$
合并两种选择，用 $\pi\le\lambda\le C\pi$ 和 $\lambda\le U$ 得 (1)。两层及余下凸体可在一般竖线上逐段检查，满维块的开内部不重叠，取闭包即覆盖。$\square$

<a id="lower"></a>

## 4　同一组预算下的下界

在矩形上取严格为正的分条凹上界和零下界，沿条带的分界线只在外边上产生剖分顶点，得 $\Omega(U_0)$。也可取常数上界和有不同支撑的下条带得 $\Omega(V_0)$。每张不同的外露平面上有相对开片，必须由某个四面体面覆盖正面积。这两例均可取 $k=0,\pi=1$。

令 $z=\min\{K,U_0,p_0\}$。$z$ 有界时上两例已经够。否则取充分小的绝对常数 $a>0$，令 $s$ 为不超过 $az$ 的最大二的幂。取 [216](216_superlinear_cover_below_a_concave_roof.md#result) 的 $s$ 规模矩形，上界只依赖纵坐标。按 [225 §3](225_sharp_cost_between_a_concave_roof_and_a_terrain.md#lower) 并排放 $j=\lfloor K/(C_0s)\rfloor$ 份下层，$C_0$ 足以同时控制每份三角形数和全部顶点数。选 $a$ 保证 $j\ge K/(2C_0s)$。接缝剖分相同，原来在边界而现在落入内部的点也已计入**所有**顶点数。因此 $k\le K$，$V\le K$。共同上层只用 $2(s+1)$ 个三角形，$\pi\le\lambda\le s+1$。

接缝上间隙为零，满维四面体开内部不能跨过，故允许交叠的覆盖也至少需
$$
                    j s \log_2 s/28=\Omega(K\log z).
$$
若要求处处正厚，将下层降一个充分小的常数。阻挡数不会增加。若任意小下降都允许更小的覆盖，取有界顶点子列极限，保留满维四面体，原有开间隙在略去低维集后仍被覆盖，取闭包即与原下界矛盾。三个下界取大得到 (2)。$\square$

<a id="english"></a>

## English proof

**Sharp bound.** Let $b\le u$ be continuous piecewise affine terrains on a convex polygon, with $u$ concave. Their two individually conforming triangulations need not agree. Let $U,V$ count the upper and lower triangles and $k$ the **interior** vertices of the lower triangulation. Let $P$ be the closure of the positive-thickness part. As in [222](222_turning_two_terrains_into_disjoint_triangle_cuttings.md#result), $H(P)$ and $D(P)$ are its tetrahedral cover and interior-disjoint filling numbers, with arbitrary Steiner points.

Write $c$ for the least concave majorant of $b$, $\pi$ for the largest number of points on the upper terrain with every joining chord dipping strictly below $c$, and $\lambda$ for the minimum number of affine functions with $b\le\min_j f_j\le u$. By [224](224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#result), $\pi\le\lambda\le C\pi$ and $\lambda\le U$. Then
$$
 H(P)\le D(P)=O\big(U+V+k\log(2+\min\{k,U,\pi\})\big).
$$
Under budgets $U_0,V_0\ge2$, $k_0\ge0$, $p_0\ge1$ for $U,V,k,\pi$ respectively, set $K=\min(k_0,V_0)$. Both worst cases have order
$$
                  U_0+V_0+K\log(2+\min\{K,U_0,p_0\}).
$$
Rectangles suffice for the lower bound, even with a strictly positive gap. Omit $p_0$ from the minimum when unrestricted. In particular lower triangulations using only boundary vertices admit linear filling for any concave roof. With $O(s)$ triangles per terrain, a cost of $\Omega(s\log s)$ requires both $\Omega(s)$ interior lower vertices and $s^{\Omega(1)}$ mutually obstructed upper points.

**Planar count.** Overlay the lower triangulation and a convex upper subdivision, keeping polygonal upper faces. Mark all vertices of both subdivisions and the boundary vertices as special, splitting overlaps at all endpoints. All remaining vertices are ordinary crossings. For total subdivision size $M$ the special corner count is $O(M)$, since at a vertex of one map the other contributes at most a straight edge or its own vertex degree. With $q$ interior special vertices, the parameter $h$ of [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) satisfies $h\le q$. Indeed each deleted edge or face can be followed inside it to the deleted vertex that caused its removal. All boundary vertices are in the unbounded complementary component. Euler's formula identifies $h$ with the number of bounded complementary components. One can also join special vertices by $O(M)$ overlay edges before this count and pay only for groups disconnected from the boundary.

**Intermediate roofs.** For a concave $b\le w\le u$, the layer between $w$ and $u$ fills at cost linear in their combined complexity. Truncate both hypographs at a common low plane and use [Chazelle–Shouraboura, Theorem 2.1](https://link.springer.com/content/pdf/10.1007/BF02570716.pdf#page=6). Shrink the inner body towards an interior point and pass to a limit for touching boundaries, as in [225 §2](225_sharp_cost_between_a_concave_roof_and_a_terrain.md#upper). Both choices below cost $O(U+V)$ here.

First choose $w=c$. Its graph is the upper boundary of the convex hull of the lifted lower vertices, so $M=O(V)$ and $q=k$. The overlay has $O(V^2)$ crossings. Apply 330 with lower triangles as base cells and their affine floors. Cone in each convex residual cell at cost linear in the remaining facet count plus $V$. This gives
$$
                        O(U+V+k\log(2+V^2/k)),
$$
with the last term zero when $k=0$. Otherwise $V^2/k=k(V/k)^2$ and $k\log(V/k)\le V$, so the logarithm can be reduced to $\log(2+k)$.

If $\lambda\le k$, take $w=\min_{j\le\lambda}f_j$ instead. Within a large enclosing triangle this envelope has $O(\lambda)$ edges and vertices by counting the edges of its truncated convex hypograph. Clipping to the domain gives $O(V+\lambda)$ boundary complexity and only $O(\lambda)$ interior vertices. Thus $M=O(V)$ and $q=O(k)$. True internal folds give $O(V\lambda)$ crossings. Keeping polygonal faces avoids introducing extra diagonals. The cost becomes
$$
                      O(U+V+k\log(2+\lambda)),
$$
again absorbing $k\log(V/k)$. The relations between $\pi,\lambda,U$ give the claimed upper bound. Fiberwise gluing followed by closure gives disjoint interiors and coverage.

**Matching examples.** A positive concave upper strip function over a zero floor forces $\Omega(U_0)$ different exposed support planes. A constant high roof over a lower strip function similarly forces $\Omega(V_0)$. In either example $k=0,\pi=1$. Each relatively open planar patch needs a tetrahedral face on its plane.

Put $z=\min(K,U_0,p_0)$. Bounded $z$ is already handled. Otherwise choose the largest power of two $s\le az$ for a sufficiently small absolute $a>0$. Use [216](216_superlinear_cover_below_a_concave_roof.md#result) and place $j=\lfloor K/(C_0s)\rfloor$ copies of its lower terrain side by side as in [225 §3](225_sharp_cost_between_a_concave_roof_and_a_terrain.md#lower). Choose $C_0$ to bound both triangles and **all** vertices per copy by $C_0s$, including boundary points that become interior along a seam. The subdivisions match on seams and $k,V\le K$. We have $j\ge K/(2C_0s)$. A single shared roof depending only on the vertical coordinate in the base uses $2(s+1)$ triangles and $\pi\le\lambda\le s+1$.

No full-dimensional tetrahedron can cross a zero-thickness seam in its interior. Thus even covers cost at least $js\log_2 s/28=\Omega(K\log z)$. Lowering the whole floor by a sufficiently small positive constant preserves this bound and cannot increase $\pi$. Otherwise take a convergent subsequence of the bounded tetrahedral vertices as the constant tends to zero. The limiting full-dimensional tetrahedra cover the open gap off a lower-dimensional set, hence its closure, a contradiction. Taking the maximum of the three bounds proves sharpness. $\square$
