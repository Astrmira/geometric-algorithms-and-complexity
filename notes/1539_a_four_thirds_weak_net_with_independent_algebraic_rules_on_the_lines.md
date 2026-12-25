# 1539　每条直线可各自选代数方程，平面像的凸包弱网仍为 $O(R^{4/3})$

2026-12-25 UTC · 手册第 2 问 · [先前的平面兼容条件](1536_a_four_thirds_weak_net_for_planar_images_of_rich_lines_in_any_real_dimension.md#main) · [空间曲线分解](1538_a_weighted_decomposition_for_rich_space_curves_with_bounded_pair_multiplicity.md#main) · [二参数族](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main) · [English proof](#english)

<a id="main"></a>
## 1　只在共用的点上要求一致

任意维实空间中的有限点集带有概率质量，每点有一个固定的平面像 $(u,v)$。给出任意多条不同的源直线，每条指定一批在线的点。选本线的仿射参数 $t$，在指定点上要求
$$
                     P_\ell(t,u)=Q_\ell(t,v)=0
$$
其中两式是各自非零、总次数不超过 $D$ 的实多项式。次数固定，系数、根、分支都可自由选。不要求不同直线的方程来自一个曲面。只要同一点在不同行上出场，给它的平面像必须相同。

**定理。** 只用 $O_D(R^{4/3})$ 个平面点就能刺中下列全部凸包。在任意一行的指定点内任选质量至少 $1/R$ 的子列，取其平面像的凸包。

这允许每条直线各自选任意有界次有理映射，以及在代数方程的不同实根之间逐点切换。在最大原子质量 $w\le c_D/R$ 时，对任意固定 $0<\alpha\le1$ 还有
$$
                        O_{D,\alpha}(R^{1+\alpha}+w^2R^4).
$$
若所有点等权，门槛 $k=n/R$，第二项就是 $R^2/k^2$。

先把源直线一般投影到平面。对每个像坐标，把它当作第三个坐标，用[曲线分解](1538_a_weighted_decomposition_for_rich_space_curves_with_bounded_pair_multiplicity.md#main)。点上发生很多次关联时，有限阶展开迫使一大批标号共用同一个低次方程。两次分解后得到的点块两两不交，块内两份方程把所有原直线的像都放进一个二参数曲线族。单独登记的部分只需按各自质量的 $1+\alpha$ 次幂付费。

**范围。** 下文还允许更一般的二参数源曲线族。一般凸集问题没有给出这样的源关联表。若试图用任意维实空间的直线表逐行作低次代数变形，单靠这些行的像的凸包不能达到 $R^{3/2-o(1)}$。

<a id="english"></a>
# A four-thirds weak net with independent algebraic rules on the lines

**Abstract.** Start with weighted points in an arbitrary real dimension, with one fixed planar image per point. On each prescribed line the two image coordinates satisfy bounded-degree algebraic equations in a line parameter. The equations may be different on every line, and the roots can be chosen point by point. We obtain a single piercing set of size $O(R^{4/3})$ for all convex hulls of images of collinear selections of mass at least $1/R$. A more general result allows a two-parameter family of source curves.

## 1. The line theorem

Let $P$ be a finite set in real affine space with positive masses summing to one. Give each point a planar image $(u_p,v_p)$. On each of finitely many distinct source lines $\ell$ designate any subset $S_\ell$ of the points there. With $t$ an affine parameter on that line suppose there are two nonzero real polynomials of total degree at most $D$ such that
$$
                   P_\ell(t,u_p)=Q_\ell(t,v_p)=0
                         \qquad (p\in S_\ell).                      \tag{1}
$$
The polynomials need not be compatible away from the prescribed images.

**Theorem 1.** All hulls of images of subsets of any one $S_\ell$ of mass at least $1/R$, $R\ge2$, admit a common piercing set of size $O_D(R^{4/3})$. For maximum atom $w\le c_D/R$ and each fixed $0<\alpha\le1$, another upper bound is
$$
                         O_{D,\alpha}(R^{1+\alpha}+w^2R^4).          \tag{2}
$$
The estimates are independent of the ambient dimension and the number of lines. They allow repeated source labels carrying the same image by merging masses.

## 2. A general form with source curves

Here are hypotheses for a more general result. The base labels are distinct real points $(x_p,y_p)$ in a plane. The designated rows $S_i$ have pair multiplicity at most $L$, meaning any two different labels appear together in at most $L$ rows. On each row the base positions lie in one member of a common semialgebraic family of planar sets of dimension at most one, with parameter dimension at most two and bounded format. In addition assume the following.

* Each row has an irreducible complex base curve $C_i$ containing its positions. At any one label at most one incident row has any given base curve.
* For each of the two image coordinates $z=u,v$ separately, all $(x_p,y_p,z_p)$ on the row lie at smooth points of an irreducible complex space curve of degree at most $D$. Its projection to the base plane is dense in $C_i$ in the algebraic sense.

**Theorem 2.** Under these hypotheses the conclusions of Theorem 1 hold with constants also depending on $L$ and the format of the family.

We use the [two-parameter curve theorem of Note 501](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#english). In a planar list of mass $m\ge a$ it costs $O_\alpha((m/a)^{1+\alpha})$ points to pierce all hulls of sublists of mass $a$ or more on a single member of a fixed semialgebraic family as above. The constant can also depend on the format. Positive masses follow by rational approximation and replication at half the normalized threshold, as in [Note 1536](1536_a_four_thirds_weak_net_for_planar_images_of_rich_lines_in_any_real_dimension.md#english). We use this estimate for two kinds of lists.

**Private sublists.** Each row's planar images lie in a set of dimension at most one of uniformly bounded semialgebraic format. To see this, take a linear coordinate $t$ on the base nonconstant on $C_i$. For each of the space curves choose a nonzero polynomial in $t,z$ of degree at most $2D+1$ vanishing on it. Indeed the number of monomials exceeds $D(2D+1)+1$. Impose zero values at $D(2D+1)+1$ distinct complex curve points, and use Bézout. The polynomial can have complex coefficients. Divide out the common factor in $t$ of its coefficients in $z$. The remaining relation still holds on the irreducible curve since $t$ is nonconstant. Multiplication by its conjugate gives a real equation still having finite fibers at every real $t$. For both coordinates together and variable $t$, projection to the image plane now gives the claimed set, by semialgebraic elimination and the finite fibers. The local estimate applies even to this single set.

**Blocks with common equations.** Suppose on a block each of the two image coordinates satisfies a common nonzero real equation $H(x,y,z)=0$ of degree at most $B=16D^2$, one equation per coordinate. At every block point suppose this equation holds identically on at least $DB+2$ lifted curves through it having distinct base curves. Then at most $O_D(1)$ base points of the block need separate attention. Indeed write $H=h(x,y)H_0$ with $H_0$ primitive as a polynomial in $z$. The factor $h$ vanishes identically on at most $B$ different irreducible base curves. At each block point there is a lifted curve not annihilated by $h$, so $H_0$ vanishes at the point. In particular $H_0$ must depend on $z$ for a nonempty block. The common zero set of its coefficients is finite with $O_D(1)$ points. To see this over the complex numbers take any nonzero coefficient and a linear combination of the coefficients sharing none of its irreducible factors. Such a choice exists by primitivity, also over the complex numbers by conjugation. Apply Bézout, with the constant case immediate.

Include the actual images of the exceptional base points for the two equations. Off these points the two equations have finite fibers. For each parameter of the original family take the corresponding planar base set, restrict to nonexceptional fibers, impose the two equations and project to the image plane. The dimension of each resulting set is at most one and the parameter dimension is still at most two. These facts use the usual semialgebraic dimension and projection properties, as in [the planar application](502_semialgebraic_images_of_lines_and_a_necessary_jet_dimension.md#english). The format is uniformly bounded. The local estimate thus handles all the row selections in this block together.

## 3. Two successive decompositions

Take $\delta=1/(8R)$ and assume the atom bound with a sufficiently small constant. Apply the [weighted space curve decomposition](1538_a_weighted_decomposition_for_rich_space_curves_with_bounded_pair_multiplicity.md#english) to the first lift $(x,y,u)$. The base condition ensures distinct incident lifted curves at each label. For each of its disjoint blocks restrict to that block the rows assigned to it and apply the decomposition to $(x,y,v)$ with the **same absolute** $\delta$. Pair multiplicity and the curve hypotheses persist. The final blocks are disjoint. Their inherited first equations remain valid, including the witnesses by curves at each point from the first stage. Those witnesses need not remain rows at the second stage.

A given row is now covered except for mass less than $2\delta$ by at most two private lists and one final block. Every selection of mass at least $1/R$ in it therefore uses mass at least $\delta$ in some one of these three lists. Apply the preceding local estimates at threshold $\delta$, skipping lists of smaller mass. The sum of $(m/\delta)^{1+\alpha}$ over final blocks is at most $\delta^{-1-\alpha}$ by disjointness. The corresponding sum over private lists of both stages is
$$
                         O_{D,L}(\delta^{-1-\alpha}+w^2/\delta^4).
$$
This uses the linear dependence on total input mass in the decomposition, since the first-stage blocks are disjoint. The bounded extra cost per used block is absorbed. These estimates prove (2) in the general setting.

For arbitrary atoms include images of all points of mass greater than $c R^{-4/3}$, with small fixed $c$. This costs $O(R^{4/3})$ points. A missed selection contains no such point. Apply (2) to the remaining mass at $\alpha=1/3$, which proves the first bound. This argument only needs total mass at most one. $\square$

## 4. From lines to the general form

It suffices first to prove the small-atom estimate for (1). Project the source generically to a plane, preserving distinct points and distinct lines containing at least two prescribed points each. This avoids finitely many proper rank conditions. On each such line $t$ remains an affine parameter. Lines with fewer points have mass below threshold.

Factor each polynomial of (1) over the complex numbers, ignoring repeated factors. Factors depending only on $t$ account for at most $D$ positions per equation. For the other irreducible factors $Q(t,z)$, omit points where $Q=Q_z=0$. There are at most $O_D(1)$ such positions per row by Bézout. On the remaining positions choose one vanishing factor for each coordinate. This splits the row into at most $D^2$ disjoint subrows. The lifted curve given by an irreducible factor over the source line is smooth at the remaining entries and has degree at most $D$. Its projection is dense in the line. The subrows at any given label still use distinct source lines, and any two labels occur together in at most one subrow.

With sufficiently small $c_D$, the discarded positions have mass below $1/(2R)$ per row. A desired selection retains at least $1/(2D^2 R)$ mass in a single subrow. The base lines form a two-parameter family, so Theorem 2 gives (2) after a constant change of $R$ and a further decrease of $c_D$. The arbitrary-atom argument from Section 3 now proves Theorem 1. $\square$

These bounds concern the prescribed row selections. Arbitrary planar convex sets need not carry a heavy subset on any such row. In particular this does not give an unrestricted four-thirds bound for [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
