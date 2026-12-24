# 1175　按直线穿越数控制共同细分，每降两维只付一次单元总数

2026-12-24 UTC · [两岸判别的共同细分](1161_inside_and_outside_hierarchies_for_the_join_of_two_three_dimensional_bodies.md#overlay) · [固定维数的直线界](1169_remembering_ancestor_sections_gives_polylogarithmic_line_stabbing_in_every_fixed_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　共同细分的单元数

固定环境维数 $d\ge1$、族数 $a\ge1$ 以及每只多胞体的面数上界 $c$。有 $a$ 族满维闭有界凸多胞体。各族内部开部两两不交，不要求共形，不要求盖住同一范围。第 $i$ 族有至多 $n_i$ 只体，设 $n_i\ge1$。每条直线在任一族中均至多遇到 $L$ 只开体，$L\ge1$。把 $n_i$ 降序排列记为 $n_{(i)}$，不足的位置补 $1$。

**定理 1。** 在每族各选一只，开部有公共点的元组总数至多
$$
    \boxed{\displaystyle C_{d,a,c}\,
        L^{\lceil d/2\rceil}\prod_{i=1}^{\lfloor d/2\rfloor}n_{(i)} .}     \tag{1}
$$
若只在固定 $k$ 维仿射平面上数有公共开点的元组，用 $k$ 代 $d$ 即可。共形与否不会改变这个估计。

因此，在三维中，常数份大小至多 $n$、直线穿越至多 $L$ 的单形划分，取共同细分后只需 $O(nL^2)$ 只单形。四维则为 $O(n^2 L^2)$。开穿越数在两种情形均为 $O(L)$。常数可依赖划分份数。

<a id="position"></a>

## 2　适当的一般位置

若有空族，元组数为零。对每个原有元组固定一个公共开点。对每一族独立作充分小的刚性运动，整族一起移动。全部固定开点仍在原元组开部内，各族自身的两项界不变。可以使不同族的任意一组面（每族至多取一张，面允许任意维数）的仿射包，若有公共点便按余维相加相交。这由先取一般旋转使法空间之和有最大维数，再取一般平移避开余维和过大的交集得到，所需条件只有有限条。故只需证明一般位置的元组界。

在固定截面上先把各族限制到截面，只保留与环境开部相交者。它们给出的相对开部就是原开部的限制，面数不增，仍有原来的直线界。故在较小维数证明同一结论即可。不必预设截面与各族相对一般。

<a id="induction"></a>

## 3　按交块顶点分类

对维数归纳。零维应用时按至多一个元组计。一维中每族只有 $L$ 个相交的开区间，按端点数相加即得。对 $d\ge2$，每个开交块的闭包是各所选闭体的交，满维有界，取其任一顶点 $x$。在第 $i$ 只体中含 $x$ 的最小面余维记为 $b_i$。由一般位置和顶点性，
$$
                           \sum_i b_i=d.
$$
这里不要求每只体简单。若相应仿射包交集还有正维，沿其中一个非零方向前后略走仍在所有最小面的相对内部，不能是顶点。

**有一项 $b_i\ge2$。** 固定该族、该体及此最小面 $F$。其他体在 $\operatorname{aff}F$ 上有共同的相对开点。事实上各个有紧约束的族的法空间是直和。在其余每只体中选择一个向内方向，规定所求向量在该体法空间上的正交投影等于这个向内方向的投影，在第 $i$ 族的法空间上的投影为零。直和保证这些内积条件可以同时求解。从 $x$ 沿该向量稍走就满足所需的严格不等式。没有其他紧约束时直接用 $x$。

固定第 $i$ 族的选择至多花 $O_{d,c}(n_i)$。对其余族在维数 $d-b_i$ 上用归纳，得到的乘积再乘 $n_i$，来自至多 $\lfloor d/2\rfloor$ 个**不同**族。$L$ 的指数至多 $\lceil(d-2)/2\rceil$。这证明本类所需的界，并且在只有至多 $d-1$ 个族时已经计完全部元组。

**所有正项都等于一。** 恰有 $d$ 族在 $x$ 处有紧面。固定这 $d$ 族的编号，并留出其中一族。前 $d-1$ 族所取的体有公共开点，可直接按上一类刚证得的至多 $d-1$ 族的界计数。给每只体指定紧面只要常数种选择。它们的支撑交成一条直线。最后一族所取的体必在该直线上有开点，因为其面与这条线横截。因此至多再付 $L$ 种选择。各支撑唯一确定 $x$，其余各族要求 $x$ 本身在开部，故各自至多一只体。这样 $L$ 指数为
$$
                      1+\lceil(d-2)/2\rceil=\lceil d/2\rceil .
$$
对固定的族号、面号选择相加即得 (1)。原有元组在扰动后仍在，故无须把扰动后的公共细分再取极限。$\square$

<a id="triangulate"></a>

## 4　单形化和边界

每只交块仅由至多 $ac$ 张面限制，单形化只付常数。在任一直线上，每个开交块占据的非空开区间由所用各族区间的端点确定，故共有 $O_a(L)$ 个。上述单形化只乘常数。若原来是在同一大单形上的判别划分，则开交块盖住除有限面以外的所有点，闭包盖住全体。

这个计数只用于共同细分。在一个需要 $a$ 个单独判别的结点，可以用它来限制总规模。对 $a$ 随输入增长的情形，不把 $C_{d,a,c}$ 当成绝对常数。

<a id="english"></a>

## English proof

Take independent small rigid motions of the families, preserving one open witness for every original tuple. Faces of different families now meet with additive codimensions whenever they meet at all. At a vertex of a full intersection the codimensions of its minimal faces sum to $d$.

If one codimension is at least two, choose that polytope and face, then restrict all other families to its affine span. There is a common open point on the span. The direct sum of active normal spaces allows a tangent displacement strictly inward for every other polytope. Apply induction in at most $d-2$ dimensions. This case alone bounds the overlay of any $d-1$ families with exponent at most $\lceil(d-2)/2\rceil$ on $L$.

Otherwise exactly $d$ families contribute one facet each. Use that preceding estimate for the first $d-1$ and choose their facets. Their supports meet in a line entering the last active polytope, leaving at most $L$ choices. The vertex is now fixed and the remaining open memberships are unique. This proves (1). Open intervals on a line add, and each intersection has bounded description complexity, giving the triangulated version as well.
