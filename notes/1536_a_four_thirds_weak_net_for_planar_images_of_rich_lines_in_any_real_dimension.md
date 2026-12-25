# 1536　任意维实空间中重直线的平面像，凸包弱网有 $O(R^{4/3})$ 上界

2026-12-25 UTC · 手册第 2 问 · [带权点块](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#main) · [平面二参数族](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main) · [平面直线的像](502_semialgebraic_images_of_lines_and_a_necessary_jet_dimension.md#main) · [有理子列](1533_weak_nets_for_heavy_flats_in_high_dimensional_rational_encodings.md#main) · [English proof](#english)

<a id="main"></a>
## 1　不要求有理坐标或等距

设有限支撑概率分布在任意维实空间。每个支撑点给定一个固定的平面像。对每个至多二维的仿射空间，只要求其上的支撑点所用的映射能延拓为复杂度至多 $D$ 的半代数映射，可以只在一个半代数子域上有定义。$D$ 是固定常数。例子包括任意实系数的同一个有界次多项式或有理映射，允许源空间维数任意大。

**定理。** 对每个 $R\ge2$，有至多
$$
                              C_D R^{4/3}
$$
个平面点，同时刺中每份符合下述条件的点列的像的凸包。原点列在某一条源直线上，质量至少 $1/R$。可以逐次另选直线、略去在线的其他标号，允许任意重数和间距。特别地，任意平面凸集只要包含一份这样的像就被刺中。

当原点最大质量至多 $w\le 1/(256R)$ 时，对任意固定 $0<\eta\le1$ 另有
$$
                         O_{D,\eta}(R^{1+\eta}+w^2R^4).
$$
例如对 $n$ 个互异等权点，门槛 $k=n/R$，第二项是 $R^2/k^2$。当 $k\ge\sqrt R$ 时，得到 $R^{1+o(1)}$。最坏情形的 $4/3$ 没有附加对数。

[多对数位的共同有理编码](1533_weak_nets_for_heavy_flats_in_high_dimensional_rational_encodings.md#main) 可得到更接近线性的上界，并允许每份查询在各自更高维的仿射空间中。本篇用点线关联取代了有理性。适用面只要求在每个平面上能使用[二参数曲线定理](502_semialgebraic_images_of_lines_and_a_necessary_jet_dimension.md#main)。任意平面重凸集未必含有足够多来自同一条源直线的点，因而一般弱网的紧阶仍开放。

<a id="english"></a>
# A four-thirds weak net for planar images of rich lines in any real dimension

**Abstract.** Give a weighted set in an arbitrary real affine space a fixed map to the plane, semialgebraic of bounded complexity when restricted to each source plane. A single set of $O(R^{4/3})$ points pierces the convex hulls of the images of all collinear selections of mass at least $1/R$. No height or spacing bound is needed. If every source atom has mass $O(R^{-3/2})$, the exponent drops to $1+o(1)$.

## 1. Statement

Let $P$ be a finite set in $\mathbb R^M$, with positive masses summing to one. Let $F:P\to\mathbb R^2$. On each affine subspace of dimension at most two assume that the given images agree with a single-valued semialgebraic map of format at most $D$ in affine coordinates on that subspace. The domain can be any semialgebraic subset containing the relevant source points. Format bounds the number and degrees of polynomial tests in a description of the graph. The coefficients can be arbitrary real numbers, and the extensions on different planes need only respect the prescribed values.

**Theorem 1.** For $R\ge2$ one set of $O_D(R^{4/3})$ planar points pierces all hulls
$$
       \operatorname{conv}F(S),\qquad S\subseteq P,\quad
               \mu(S)\ge1/R,\quad \dim\operatorname{aff}S\le1 .      \tag{1}
$$
If $\max_p\mu_p\le w\le1/(256R)$ then, for each fixed $0<\alpha\le1$, another bound is
$$
                           O_{D,\alpha}(R^{1+\alpha}+w^2 R^4).        \tag{2}
$$
Both estimates are uniform in $M$. The same holds for labelled lists with repetitions at a source point carrying the same image.

For uniform mass on $n$ distinct points put $k=n/R$. For $k\ge256$ the second term in (2) is $R^2/k^2$. In particular $k\ge\sqrt R$ gives $R^{1+o(1)}$. Arbitrary real polynomial maps of bounded degree, and rational maps defined at the source points with bounded numerator and denominator degrees, satisfy the hypothesis by restriction to planes.

## 2. A local estimate

We use the [two-parameter curve theorem](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#english) and its [application to maps on a plane](502_semialgebraic_images_of_lines_and_a_necessary_jet_dimension.md#english). For a finite list in a single affine plane, all convex hulls of images of collinear sublists of size at least a fraction $1/r$ have a common piercing set of size
$$
     O_D\left(r\exp\sqrt{(\log 2)\log(2r)}(\log(2r))^{C_D}\right)
                             =O_{D,\alpha}(r^{1+\alpha}),\qquad r\ge1 .
$$
Indeed the lines have two parameters, and their images under the fixed map form a family of dimension at most one per fiber, of bounded semialgebraic format after elimination. Lines on which the map is partially defined cause no change. This also works in lower dimensions.

For a block of mass $m\ge a>0$ use $r=m/a$. To transfer to positive masses, normalize in the block, approximate by rational masses in total variation less than $1/(2r)$, and replicate with a common denominator. Every original selection of mass at least $a$ now has normalized mass at least $1/(2r)$. The local estimate at $2r$ applies to the same images. If labels coincide in source, merging them before the proof can only increase the mass available at that site in a specified hull.

## 3. The global bound

Put $\delta=1/(4R)$. Under the atom bound in (2), apply [the weighted line decomposition](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#english) with exponent $\alpha$. Use the local estimate at **absolute** threshold $\delta$ on each of its plane blocks $B_j$ and each private sublist $E_\ell$. Skip lists below threshold.

Any selection in (1) lies on a line of mass at least $4\delta$. Its mass outside the two assigned lists is below $\delta$. Thus within at least one of these lists it has mass at least $\delta$, still on the same source line, and the corresponding smaller hull lies in the requested hull.

By disjointness of the plane blocks,
$$
                 \sum_j(\mu(B_j)/\delta)^{1+\alpha}
                    \le \delta^{-1-\alpha}.
$$
The sum for the private lists is $O(\delta^{-1-\alpha}+w^2/\delta^4)$ by the decomposition. Adding proves (2). Only total mass at most one is needed in this argument.

For arbitrary weights, first include the images of all atoms of mass greater than $w=R^{-4/3}/256$. There are at most $256 R^{4/3}$ such atoms. A missed hull in (1) uses none of them. For the remaining mass apply (2) with $\alpha=1/3$. Both terms are $O(R^{4/3})$. A source space of dimension zero needs just one point. This proves the theorem. $\square$

## 4. Scope for unrestricted weak nets

For any given planar point list with such a representation, suppose every convex set of mass at least $1/R$ contains images of collinear selections of source mass at least $R^{-1-\theta}$. Applying Theorem 1 with parameter $R^{1+\theta}$ gives a bound of order $R^{4(1+\theta)/3}$, strictly below the power $3/2$ when $\theta<1/8$. Equivalently a family needing $R^{3/2-o(1)}$ points must, in every such representation of fixed format, have a heavy convex set excluding every such selection for each fixed $\theta<1/8$.

This deals with an obstruction to lower-bound constructions using originally collinear points. The hypothesis on the selections is not available for arbitrary convex sets in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21). The [rational encoding bound](1533_weak_nets_for_heavy_flats_in_high_dimensional_rational_encodings.md#english) can be stronger under a size bound on source coordinates and also handles higher-dimensional source flats.
