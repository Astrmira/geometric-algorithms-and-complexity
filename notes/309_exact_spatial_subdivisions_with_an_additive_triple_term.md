# 309　三维精确分割中，真实相交三元组只付一次

2026-12-17 · [English proof](#english) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#survival) · [删点](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#main) · [两色图册](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) · [先前的精确端](204_nested_roofs_for_exact_spatial_subdivisions.md#result) · [有理数复算](../experiments/verify_concave_star_simplification.py)

<a id="exact"></a>

## 1　结论

记 $A(n)=1+\alpha(n+2)$，$L(n)=1+\log(2+A(n))$，其中 $\alpha$ 为反 Ackermann 函数。给定三维空间中 $n$ 张闭三角形，$m$ 是有真实公共点的无序三元组数。

[图册紧阶与必要条件](310_sharp_cost_with_separate_base_and_roof_budgets.md#inverse)另行给出。

**定理 1。** 存在内部两两不交、覆盖整个空间、每只开内部完全避开输入的四面体分割，规模为
$$
                  \boxed{O\big(n^2 L(n)+m\big).}               \tag{1}
$$
更具体地，在一般位置下以 $X$ 记 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的同侧换面点数，有上界
$$
            O\big(m+n^2(1+\log(2+X/n^2))\big).                \tag{2}
$$
相对于 204，稀疏时仍是一个 $L(n)$。这里改进的是中等密度及统一的加法形式。特别地，当 $m\gtrsim n^2 L(n)$ 时，精确端达到手册目标。若 $n/r$ 有固定上界，(1) 也给 $O(r^2 L(r)+m(r/n)^3)$，常数可以依赖该上界。任意 $r$ 的问题还有抽样步骤。即使 $r=n$，也尚有无界的 $L(n)$ 需要消除。

**后续加强。** [333](333_a_topological_obstruction_for_exact_spatial_cuttings.md#main) 将对数损失细分为逐层尚存的独立回路数之和。其充分条件不要求普通横穿数线性。

## 2　先截去只接触轮廓的部分

在大四面体内作 [166 §2 第一步](166_three_stage_cutting_with_ordered_vertical_gaps.md#scheme)，取全部真面与按序立起的竖直墙。沿用 190 的一般位置。对每只所得凸格 $C$，投影为 $D_C$，竖截面写作 $[l_C,u_C]$，其中 $l_C$ 凸而 $u_C$ 凹。

$D_C$ 的侧边分两类。厚度 $u_C-l_C$ 在相对内部恒为零的称为轮廓边，其他称为墙边。前者高度沿边仿射，后者在边内部有正厚度并来自竖直侧面。分类由厚度非负且凹得到。**三真面顶点可能在投影中产生轮廓角点。** 因此不能直接把全部 $D_C$ 的边数估计为 $O(n^2)$。

由 [190 §4](190_extrema_and_the_projected_size_of_sliced_cells.md) 的计数，有以下三项。

1. 不由三张真实输入支撑给出的顶点，除同侧换面外共 $O(n^2)$ 个，按凸格计重。真三重顶点总共 $O(m)$ 个。
2. 墙边端点有格顶点投到该处，并且可取在相应的闭墙面上。确实，在投影方向取暴露该端点的线性函数，相应极值面为该处的点或竖直段。竖直侧面包含这个极值面。其顶点用到竖直支撑，不会是单纯的三真面顶点，同侧换面又不能给出角点。因此墙边总数是 $O(n^2)$。
3. 按 [191 §2](191_gluing_caps_after_shortening_vertical_walls.md#sides) 在墙边上做标记并传递，共 $O(n^2)$ 个标记。第一批只需墙端及落在实际闭墙上的指定点。三面内部的真三重交不在竖直墙上，由一般位置排除。含有原边或外壁的意外类型已在第一项的二次预算内。一次传递的重数仍有常数上界。

无墙边的格直接取锥，因其顶点均为三非竖直支撑所给，共付 $O(n^2+m)$。其余每格取墙边端点的凸包 $P_C$。若只有一条直线上的端点，就补入一个不在这条直线上的原投影角点再取凸包。于是在 $\partial P_C$ 上保留了全部墙边及其标记，且
$$
              \sum_C |\partial P_C|=O(n^2).                    \tag{3}
$$
各 $P_C$ 均有正面积。新边是在 $D_C$ 中连接原边界点的弦。每只多边形以外由这些弦切下的正面积部分是内部不交的凸片，各自由一条弦和一段旧边界围成。因为取凸包用的是按原周界顺序出现的点，未选的那串角点就在相应弦的外侧。沿原边重合的直段不切下体积。

<a id="caps"></a>

## 3　新弦上的折点可以多，但只付一次

在 $D_C$ 内分别看上、下两张高度图。对每张图取最大仿射片间的直折线段，在实际分支、转向、投影边界或端点处拆开。称两端均在墙边上的段为第一类，其余为第二类。

- 第一类整段都在 $P_C$ 内，因为两端都在其中。它不切入任何外片。若与新弦重合，沿重合处的高度本来仿射。相对内部的第一类段也不会横穿一条新弦后仍留在 $P_C$ 内。
- 第二类段至少有一个端点是内部屋面顶点或落在轮廓上。这些端点由三张非竖直支撑或已计的墙端给出。若是轮廓边内部，折线到达该处必有两张同侧和一张另一侧支撑同时取等。在简单位置下每个这样的端点只接着常数条段。这类段共 $O(n^2+m)$ 条。每段在凸包外至多两段，与凸包边界的孤立相遇至多两点。沿界重合的直段只须记录两端，弦端按 (3) 计。

因此，所有外片的边界数及上下界的片数合计 $O(n^2+m)$。这里也计了沿外片旧边界的轮廓角点，它们原本就在三非竖直顶点或墙端预算里。更具体地，每片上每个高度的仿射区数至多是一加片内折线段数，可按平面分割逐面相邻来数。原凸格在外片上方的部分是凸体，按上下仿射约束及投影侧边的总数在线性费用内取锥。无需叠加上下两张图。

同时，上下界限制到 $P_C$ 后，在新弦上产生的所有新折点总共 $O(n^2+m)$。这些折点在 308 中算特殊点，在 307 中是未配对直边上的**非固定**顶点。若把它们都保护起来，对数会重新乘到真实三重交上。

<a id="finish"></a>

## 4　先降上界，再升下界

在各 $P_C$ 上沿旧墙按 191 的上端规则粘合，弦和其余轮廓边不粘合。原配对段的上界未改变，因而仍局部凹。每个墙端都保留了从内侧靠近的正面积扇区。上界图册有
$$
                R=O(n^2),\qquad H=O(n^2+m).
$$
确实，除 190 的同侧换面外，原角点、分支和其余指定位置都在上述预算内。新弦已由 §3 计过。在未标记的墙边内部，普通换面仍跨墙直通。若特定换面已被对面同步的标记列为特殊，计入 (3)。于是普通横穿数至多 $O(X)$。

应用 308，取凸下界 $l_C$，得到新上界 $v_C$ 及取出的四面体。用原始下端配对对 $-l_C$ 再用 308，这次下界是刚刚得到的 $-v_C$，在每个 $P_C$ 内凸且不高于 $-l_C$。即使第一步后不同底格的单侧上界不匹配，第二步也只要求其各自凸。故得到新下界 $w_C$，满足
$$
                 l_C\le w_C\le v_C\le u_C .
$$
中间每格仍凸，按 (3) 和 308 的末态仿射片数取锥。若只有零厚度则略去。正厚度部分的闭包连同其余满维块覆盖原域。合计用 $x\log(2+y/x)$ 对 $x>0$ 的单调性即得 (2)。

各步的开内部不交可在一般竖线上检查。取出的四面体可以横过虚墙。它的开内部若遇真实三角形，必含该三角形的一个相对内部点，其投影避开全部平面分界线。这里用到输入非竖直。这个点在某个原开凸格内，矛盾。边界点由相对内部稠密处理。由 190 和 [166 §3 的平面相邻面界](166_three_stage_cutting_with_ordered_vertical_gaps.md#zone)，$X=O(n^2 A(n))$。代入并按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 补外部和取一般位置极限，即得 (1)。$\square$

<a id="english"></a>

## 5　Exact subdivisions with an additive triple term

Let $A(n)=1+\alpha(n+2)$ and $L(n)=1+\log(2+A(n))$, where $\alpha$ is the inverse Ackermann function.

**Theorem 1.** For $n$ closed triangles in three dimensions with $m$ unordered triples having a common point, there is a subdivision into
$$
                         O(n^2 L(n)+m)
$$
tetrahedra covering space with disjoint interiors and with no input meeting any open interior. In general position the more precise bound is
$$
            O\big(m+n^2(1+\log(2+X/n^2))\big),
$$
where $X$ counts same-side switches as in [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result).

This keeps the earlier sparse estimate and improves the dependence on intermediate densities. In particular it gives the requested order at the exact end for $m\gtrsim n^2L(n)$. It also gives $O(r^2 L(r)+m(r/n)^3)$ when $n/r$ is bounded, with the constant depending on that bound. Arbitrary sampling rates require an additional argument. Even at the exact end there is still an unbounded factor in the sparse case.

### Retaining only wall endpoints

Work in a bounding tetrahedron in general position. Apply [the first stage of 166](166_three_stage_cutting_with_ordered_vertical_gaps.md#scheme) with all triangles present. For every resulting convex cell $C$ write $D_C$ for its projection and $[l_C,u_C]$ for its vertical fiber, with convex lower and concave upper function. On the relative interior of each side the nonnegative concave thickness is either identically zero or positive throughout. The former sides are silhouette edges and have affine height. The latter are wall edges, coming from vertical facets. A triple of real faces can produce a projected silhouette corner. Counting all projected corners in a quadratic budget would therefore be unjustified.

By 190 the vertices other than same-side switches and vertices of three real input planes cost $O(n^2)$ with incidence multiplicity. Actual triple vertices cost $O(m)$. An endpoint of a wall edge is the projection of a vertex on that wall. A linear functional exposing the projected endpoint exposes a point or vertical segment in the closed wall facet. Its vertices use a vertical support. A same-side switch cannot give a projected corner. Thus there are only $O(n^2)$ wall edges. The [marks and propagation in 191](191_gluing_caps_after_shortening_vertical_walls.md#sides) on wall edges also cost $O(n^2)$. Only designated points on actual closed walls and the endpoints are needed as seeds. In general position triples of interior points of three triangles avoid vertical walls. Incidences involving an input edge or the outer boundary were already counted. Propagation has bounded multiplicity.

Cone the cells without wall edges directly. All their vertices use three nonvertical supports so this costs $O(n^2+m)$ in total. In every other cell take $P_C$ to be the convex hull of the wall endpoints. In the collinear case add one original projected corner off their line before taking the hull. The wall edges and all their marks are preserved, each $P_C$ has positive area and
$$
                         \sum_C|\partial P_C|=O(n^2).
$$
The new sides are chords between points of the old boundary. Since the selected points occur in cyclic order, each chord cutting off positive area removes a convex cap bounded by the chord and the intervening boundary chain. The open caps are pairwise disjoint.

### Paying for the new unglued sides

Consider the two height diagrams on $D_C$ separately. Take their genuine straight creases, split at branches, turns, endpoints and the projection boundary. A crease with both endpoints on wall edges stays entirely within $P_C$ by convexity. It cannot enter an open cap or properly cross a new chord. In case of coincidence the height is affine along the shared segment.

Every other crease has an endpoint at an interior terrain vertex or on the silhouette. These endpoints are given by three nonvertical supports or the wall endpoints already counted. A crease ending in the interior of a silhouette edge requires two supports on one side and a third on the other to be simultaneously tight. Each endpoint is incident with only constantly many creases by simplicity. There are $O(n^2+m)$ creases of this second kind. Each has at most two pieces outside the convex hull and at most two isolated boundary intersections. Coincidences require only endpoints and the already counted chord ends.

It follows that the cap boundaries and the affine pieces on both sides over all caps have total size $O(n^2+m)$. This includes silhouette corners on the old boundary. On each positive-area cap the number of pieces of either terrain is at most one plus its number of internal crease segments by face adjacency. The solid over the cap in $C$ is convex and can be coned at linear cost in the number of affine constraints and projected sides, without overlaying the two terrains.

On the retained polygons the new chords carry only $O(n^2+m)$ breakpoints in total. These are special for [308](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) and unprotected vertices on straight unpaired edges for [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star). Protecting them all could restore the logarithmic multiplier on the triple term.

### Lowering the tops and raising the bottoms

Glue the polygons $P_C$ along the old walls by the upper-end rule of 191. Chords and remaining silhouette edges stay unpaired. The roof across a glued interval has not changed, so it is still locally concave. Every retained polygon has a positive-area sector at each wall endpoint. We have $R=O(n^2)$ and $H=O(n^2+m)$ in 308. Indeed, the original corners, junctions and designated positions other than ordinary switches were counted above, as were the new chord breakpoints. An unmarked same-side switch continues straight across its wall. Any switch additionally made special by a synchronized mark is paid by the mark count. The number of ordinary crossings is $O(X)$.

Apply 308 with lower bound $l_C$, obtaining new upper bounds $v_C$. Use the original bottom gluings to apply 308 to $-l_C$ with convex lower bounds $-v_C$. These are allowed to differ on adjacent base polygons. The new lower bounds $w_C$ satisfy
$$
                    l_C\le w_C\le v_C\le u_C.
$$
The middle bodies are convex. Cone them at cost proportional to the number of remaining pieces and projected sides. Drop zero-volume parts, taking the closures of the full-dimensional pieces. Monotonicity of $x\log(2+y/x)$ in $x>0$ gives the stated bound in terms of $X$.

Generic vertical lines verify interior disjointness. A tetrahedron can span a virtual wall. If its open interior met a real triangle, it would contain a point in the relative interior of that triangle projecting off all subdivision lines, since the triangle is nonvertical. Such a point would be in an original open cell, a contradiction. By 190 and [the planar zone estimate in 166](166_three_stage_cutting_with_ordered_vertical_gaps.md#zone), $X=O(n^2 A(n))$. Finally use [151](151_handbook47_cuttings_and_exact_subdivisions.md#general) for the exterior and general-position limits. $\square$
