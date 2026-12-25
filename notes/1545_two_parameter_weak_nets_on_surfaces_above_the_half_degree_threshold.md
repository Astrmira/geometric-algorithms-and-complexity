# 1545　超过平方一半的曲面，逐条曲线独立指定平面像也有三分之四次弱网

2026-12-25 UTC · 手册第 2 问 · [任意两光滑点](1542_several_points_and_the_degree_cost_of_a_family_of_curves.md#main) · [逐行独立方程](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#main) · [二参数族](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main) · [English proof](#english)

<a id="main"></a>
## 1　次数分界怎样回到弱网

取实三维空间中一个复不可约曲面，次数 $e$ 满足 $D^2/2<e\le E$。每行在曲面中一条次数至多 $D$ 的不可约曲线上指定若干点，每条曲线至多使用一次。给所有点固定平面像。每行的像由一个有界复杂度的半代数关系给出，允许多值，要求每个源点的可选像有限。各行可独立选关系，只有共用点的实际像须一致。

**定理。** 给源点赋概率质量。所有在同一行内取质量至少 $1/R$ 的子列所得的像凸包，共用一张 $O(R^{4/3})$ 的网，常数仅依赖次数界及关系的复杂度。若有一个共同的有界复杂度半代数关系，界为 $R^{1+o(1)}$。若只要求质量之和为 $M$，则用 $MR$ 替代 $R$，低于门槛时不需点。

证明用两次同一个几何事实。超过平方的一半，则任何两个不同的曲面光滑点至多共用有界多条这样的曲线。数曲线上的点对，得到整族只有至多两个参数。再对行内分别给出的公式用[两次提升](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md)，其所需的点对重数界也已具备。

## 2　不能用对曲面的整体描述代替逐行条件

共同关系时，一次投影保持曲线族的参数维数。逐行另选公式一般会增加参数数目。证明先在源曲面上确定曲线族，再用重复关联控制独立公式。结论只涉及来自这些源曲线的查询。

<a id="english"></a>
# Weak nets on surfaces above half the maximum degree

**Abstract.** On an irreducible surface of degree greater than $D^2/2$ in three-space, the curves of degree at most $D$ that have real arcs off the singular locus admit a uniform semialgebraic description with at most two parameters. Their planar images give weak nets of size $O(R^{4/3})$ even when a different bounded-format correspondence is used on each curve. For a common correspondence the bound is $R^{1+o(1)}$.

## 1. Statement

Let $V$ be a complex irreducible surface in affine three-space defined over the reals, of degree $D^2/2<e\le E$. A finite set of distinct real points of $V$ has total positive mass $M$ distributed among its points. Each point has a fixed image in the plane. A row specifies a subset on an irreducible complex curve of degree at most $D$ contained in $V$. The underlying curves of different rows are distinct.

For each row assume a semialgebraic relation of format at most $A$ between its real curve and the plane, with finite fibers over the curve and containing the specified point-image pairs. Format bounds ambient dimensions and the number and degrees of the polynomial tests. The relation need not be a function and the coefficients can be arbitrary real numbers. Finite fibers are required on its whole domain, not just on the list. Empty fibers are allowed.

**Theorem 1.** For a threshold $a>0$ put $r=M/a$. If $r\ge1$, all convex hulls of images of row selections of mass at least $a$ have a common piercing set of size $O_{D,E,A}(r^{4/3})$. With a single bounded-format finite-fiber relation on the whole surface the bound is $O_{D,E,A,\xi}(r^{1+\xi})$ for every fixed $\xi>0$. When $r<1$ there is nothing to pierce.

We give a uniform description of the source curves first. The common-relation bound follows from that description alone. The independent-relation bound uses an additional argument in Section 3.

## 2. A bounded description with at most two parameters

Discard for the moment curves contained in the singular locus. There are at most $e(e-1)$ of these, by intersecting the surface with a nonzero first partial derivative and applying [Bézout](https://arxiv.org/pdf/1307.1633#page=3). For every other curve there are at most $D(e-1)$ points on the singular locus, by using a partial derivative not identically zero on the curve. Curves not defined over the reals have at most $D^2$ real points by intersection with their conjugates.

The real loci of the remaining real curves, restricted to the smooth locus of the surface and required to have real dimension one there, form a bounded-format semialgebraic family without repetitions. Here are details ensuring uniformity. In the real coefficient space of polynomials of degree at most $D$, encode a curve by the orthogonal projector onto the space of equations vanishing identically on it. Its complex zero set recovers the curve. Indeed any point outside the projective curve is separated from it by a cone equation of degree at most $D$, by projecting from a point on a disjoint line through the given point. For a real curve one can take real and imaginary parts.

The following describes the tests on the projector. Work over the complex numbers with real and imaginary parts as real variables. Require a real symmetric idempotent, and require its image to be exactly the real equations up to that degree vanishing on the complex common zero set. Test inclusion in $V$, irreducibility, dimension one and degree at most $D$ of this set. These are bounded-format conditions. To detail the last tests, the sum of degrees of all irreducible components of a common zero set of equations of degree at most $D$ in three-space is at most $D^3$. Starting with the ambient space, cut each component not yet contained in all equations by one equation not vanishing identically on it. Degrees increase by a factor at most $D$ per step by Bézout, and dimension drops along each branch. Each component is set-theoretically cut out by equations of degree at most its own degree, by the cone argument for curves, the defining polynomial for a surface and linear forms for a point. For a union use products, one equation from each component, taking a basis of the resulting span. Thus reducibility can be tested by asking for a union of two proper closed subsets given by equations of degree at most $D^3$. For an irreducible nonempty set, requiring a nonempty open set of complex affine hyperplanes meeting it in between one and $D$ distinct points tests dimension one and degree at most $D$, by general plane section. One may quantify a ball in the space of plane coefficients. Finally test real dimension one off the singular locus, for instance by asking for an interval in one of the real coordinate projections there.

These tests use only bounded numbers of variables and bounded degrees. Real quantifier elimination and semialgebraic dimension therefore give uniform format bounds, as in the [two-parameter curve theorem](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#english). Real zero-dimensional traces have uniformly bounded size.

For each accepted parameter mark two distinct real points of its curve on the smooth locus of $V$. The fiber has real dimension two. Conversely every such pair admits at most $32(D+1)^4 e$ curve parameters by [the two-point bound](1542_several_points_and_the_degree_cost_of_a_family_of_curves.md#english), applied to the projective closure. The set of ordered point pairs has dimension at most four. The dimension of the parameter set is thus at most two.

For a common relation take the image of each such trace. The parameter set has not changed and the individual image sets have dimension at most one by finite fibers. One can include the rest of each accepted real curve as well. Apply [Note 501](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#english), using rational approximation and replication as in [Note 1536](1536_a_four_thirds_weak_net_for_planar_images_of_rich_lines_in_any_real_dimension.md#english). Each curve in the singular locus is treated separately by the same result for a single bounded-format set of dimension at most one. For curves with only boundedly many real points, include the images of atoms of mass at least $a/C$ with a sufficiently large constant $C$. This proves the common-relation assertion.

## 3. Independent relations

Normalize masses to sum one. Put $R=\max(2,r)$. Include the images of all atoms of mass greater than $c/R$ with sufficiently small $c=c(D,E,A)>0$. Any missed selection of normalized mass at least $1/R$ loses none of its points. Curves in the surface singular locus still cost $O(R^{4/3})$ altogether by the single-set argument. Ignore curves with boundedly many points and omit the points on the surface singular locus from the remaining rows. We will discard only boundedly many points per row in total.

Project the source generically by linear coordinates $(x,y)$ to a plane. Keep distinct sites distinct and $x$ nonconstant on each curve. Distinct curves in the finite list can also be kept distinct under projection. For each ordered pair use a point of one projective curve outside the other. The direction of a line through this point meeting the other curve belongs to a proper algebraic set of directions. Use finite affine witness points and also avoid centers on any curve at infinity. The projected irreducible curves have degrees at most $D$. Their projected real traces are in a common bounded-format family with at most two parameters by Section 2. The pair multiplicity of the designated labels is still bounded by the two-point estimate.

Fix a row. Write $g(x,y)$ for the irreducible equation of its projected curve. For either image coordinate $z$, the projection of the relation to $(x,z)$ is semialgebraic of bounded format and of dimension at most one. It satisfies a nonzero polynomial equation of bounded degree. Indeed take the product of the nonzero polynomials in a quantifier-free description, since away from their zero sets all signs persist on an open set. Factor over $\mathbb C$. Factors only in $x$ cost boundedly many positions, since any fixed $x$ cuts the original curve in at most $D$ points. For any remaining factor $P(x,z)$, exclude positions where $P=P_z=0$, using Bézout and the same bound per abscissa. Also exclude $g=g_y=0$. These derivatives are nonzero polynomials by irreducibility and the choice of $x$.

At any remaining entry choose a vanishing factor $P$ for each coordinate. The two equations $g(x,y)=P(x,z)=0$ for that coordinate have independent gradients there and no common factor. The entry thus lies on a unique smooth local branch of one irreducible space curve of bounded degree. Its projection is dense in the base curve since locally $x$ varies freely. There are boundedly many components by Bézout. Split each row by these choices of factors and components for both coordinates. At any one label the new rows still have distinct incident base curves. Each pair of labels occurs together in at most the same number of rows as before.

Choose $c$ small enough that all omissions together have mass less than $1/(2R)$ per row. A selection retains mass at least $1/(2BR)$ on one new row, where $B$ bounds the number of pieces. All hypotheses of [Theorem 2 of Note 1539](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#english) hold with fixed constants. Applying it at this smaller threshold gives $O_{D,E,A}(R^{4/3})$ points. This proves the theorem. $\square$

A general convex set need not contain such a selection. The conclusion addresses all the specified row hulls, with no bound on the number of curves.
