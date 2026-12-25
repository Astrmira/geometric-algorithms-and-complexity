# 1624　富直线统一切片，平面与三维空间计数只按最大线重付费

2026-12-25 UTC · 手册第 2 问 · [小线重的三维计数](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md#main) · [残余质量](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [English proof](#english)

<a id="main"></a>
## 1　比逐条删除更省的估计

总质量至多一，最大点重 $\alpha$，最大直线质量 $\ell$。设 $u>0$，$\alpha\le c u^3$，$\ell\le c u$，其中 $c$ 是小常数。则质量至少 $u$ 的平面数为
$$
                         O(u^{-1}+\ell u^{-3}).
$$
质量至少 $u$ 且任意平面至多承载一半的三维空间数为
$$
                         O(u^{-2}+\ell u^{-4}).
$$
所以当最大线重从 $u^2$ 逐步增加到 $u$ 时，可以保留与 $\ell$ 成正比的代价。证明先把重直线上的质量逐条分出，再用同一张一般位置超平面切遍这些直线。一个三维空间若主要靠自身包含的直线变重，切片后就产生一个重平面。

## 2　三点落入某个富三维空间的概率

记 $L$ 为任一三维空间的最大质量。取三个独立点，三点同属某个质量至少 $u$ 的三维空间的概率是 $O(L+\ell/u)$。即使三点本身只张成一个平面，也能统一控制所有可能延拓。这个概率界将用于带权关联表的列侧。

<a id="english"></a>
# Cutting off rich lines in planes and three-flats

**Abstract.** We count real planes and three-flats when the heaviest line may have mass between the square of the richness threshold and the threshold itself. Assigning disjoint masses to rich lines and taking one generic section gives an estimate linear in the heaviest line mass. We deduce a bound on the probability that three samples extend to a rich three-flat.

## 1. Two counts

Give finitely many distinct points of real projective space a total mass at most one. Write $\alpha$ for an upper bound on point masses and $\ell$ for an upper bound on line masses. We can enlarge the ambient space if necessary. We use affine bounds on finite projective lists by taking a chart that contains all the input points and meets all relevant flats.

**Theorem 1.** There is an absolute $c>0$ with the following property. Let $0<u\le1$, $\alpha\le c u^3$ and $\ell\le c u$. Write $N_2(u)$ for the number of planes of mass at least $u$. Write $N_3(u)$ for the number of three-flats of mass at least $u$ with at most half their mass on any plane. Then
$$
       N_2(u)\ll u^{-1}+\ell u^{-3},\qquad
       N_3(u)\ll u^{-2}+\ell u^{-4}.                                \tag{1}
$$

Without loss of generality take $c$ small enough that every plane in the count is spanned by the points. Every counted three-flat is also spanned. All lists in the argument are finite.

## 2. Separating and slicing lines

Choose a small absolute $a>0$ before choosing $c$. While a line carries remaining mass at least $a u^2$, remove all its remaining mass and assign that mass to the line. There are at most $1/(a u^2)$ selected lines. The remaining measure $\lambda$ gives less than $a u^2$ to every line. For any flat $F$ write $p(F)$ for the sum of the assigned weights of lines **contained** in $F$. Then
$$
       \lambda(F)+p(F)\le\mu(F)
            \le \lambda(F)+p(F)+\alpha/(a u^2),                     \tag{2}
$$
since every other selected line meets $F$ in at most one point. We take $c$ small enough that the error is at most $u/16$.

Cut the selected lines by one generic projective hyperplane, putting the assigned weights on the section points. These points are distinct and have masses at most $\ell$. The planes and three-flats in (1) have distinct sections within each dimension, of dimension one less. The section point of a line outside one of these flats misses its section. These facts follow by avoiding finitely many proper algebraic conditions, or by taking the expected section dimensions of each listed flat and of every pairwise intersection.

We also require that if three of the section points are collinear, the three original lines are coplanar. To see this, take three distinct lines outside a common plane, meaning that no plane contains all three. Choose general points $p_i$ on the three lines $L_i$. They are noncollinear, and their span contains none of the $L_i$. Indeed, for general $p_j\in L_j$ the plane spanned by $L_i,p_j$ cannot contain $L_k$ for the remaining index $k$. If it did for general $p_j$, the plane spanned by $L_i,L_k$ would contain $L_j$ as well. Thus a general $p_k$ avoids that plane. A hyperplane through the three points can now be taken to contain none of their lines. This proves that the unwanted collinearity is a proper algebraic condition. The finitely many conditions can be avoided together.

## 3. Planes

Prove the plane count also at any threshold $v$ between $u/8$ and $u$, with the same order in $u$. For a plane of mass at least $v$, (2) gives either $\lambda(F)\ge u/32$ or $p(F)\ge u/32$. In the latter case the section line has at least this mass. By the weighted rich-line bound of [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) there are $O(u^{-1}+\ell u^{-3})$ such lines, since a single section point has mass at most $\ell\le c u$.

In the first case, two distinct planes intersect in at most a line of $\lambda$-mass at most $a u^2$. For $M$ such planes of total $\lambda$-mass $Z$ counted with repetitions, Cauchy–Schwarz gives
$$
               Z^2\le Z+M^2 a u^2,\qquad Z\ge Mu/32.
$$
For $a$ sufficiently small this implies $Z\le2$ and $M\ll1/u$. This proves the first count including the reduced thresholds.

## 4. Three-flats

First charge any counted three-flat containing a plane of mass at least $u/8$ to such a plane. Outside that plane the three-flat has mass at least $u/2$. The extensions of a fixed plane have disjoint parts outside it, so this costs at most $2N_2(u/8)/u$, of the required order.

Consider the remaining three-flats $F$. By (2) either $\lambda(F)\ge u/4$ or $p(F)\ge u/4$. In the first case restrict $\lambda$ to $F$ and scale down proportionally to mass $u/4$. Every plane gets at most half of this mass and each line gets at most $a u^2\le (u/4)^2/16$. Apply [Note 1615, Theorem 1](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md) to get at most
$$
                       C(u^{-2}+\alpha u^{-5})\ll u^{-2}
$$
such three-flats.

If $p(F)\ge u/4$, its section plane has at least that much mass. A line of the section carrying at least three section points of $F$ corresponds to coplanar selected lines. Indeed every triple is coplanar and the first two such lines determine the plane. Their total assigned weight is at most the mass of this original plane inside $F$, less than $u/8$. One or two section points weigh at most $2\ell\le u/8$. Hence the section plane has residual mass at least $u/8$ after deleting any line. By [Note 1602](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) there are $O(u^{-2}+\ell u^{-4})$ such section planes. This proves (1). $\square$

## 5. The extension event

**Corollary 2.** Suppose the measure is a probability, $\alpha\le c u^3$, and let $L$ be its largest mass in a three-flat. For three independent samples the probability that some three-flat of mass at least $u$ contains them all is
$$
                             O(L+\ell/u).                            \tag{3}
$$

If $\ell>cu$, increase the implicit constant and use probability one. Otherwise consider three-flats of mass between $v$ and $2v$, for the doubling sequence starting at $u$ and ending at or below $L$. Those with at most half on a plane cost $O(v^3 N_3(v))=O(v+\ell/v)$ at this level, by (1). Sum the geometric series.

For a three-flat $H$ with more than half its mass on a plane $J$, put $z=\mu(J)\ge u/2$. At fixed $J$, either all three samples are in $J$, or at least one belongs to $H\setminus J$. The latter parts are disjoint for different extensions $H$, and $\mu(H)\le2z$. Thus the cost at this $J$ is at most $z^3+3(2z)^2$. Summing over planes of mass at least $u/2$ by doubling levels gives $O(L+\ell/u)$ by the first count, choosing the constants in the corollary small enough also at threshold $u/2$. This proves (3). $\square$
