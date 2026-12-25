# 1546　空间曲线的平面像若逼近 $3/2$ 次幂，必有一个低次曲面单独承受同阶困难

2026-12-25 UTC · 手册第 2 问 · [带权分块](1544_weighted_curve_blocks_with_bounded_multiplicity_only_on_larger_tuples.md#main) · [高次块的弱网](1545_two_parameter_weak_nets_on_surfaces_above_the_half_degree_threshold.md#main) · [一般平面上界](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="main"></a>
## 1　一个上界和它的逆命题

三维实空间中给定带概率质量的互异点及每点的固定平面像。每一行在一条次数至多 $D$ 的不可约曲线上指定若干点，曲线两两不同。像由各行自行选取的有界复杂度有限纤维半代数关系给出。每 $s$ 个不同点至多同时被 $L$ 行指定。总可取 $s=D^2+1$ 和 $L=1$。

记 $R=1/\varepsilon$，$\lambda$ 为次数至多 $\lfloor D^2/2\rfloor$ 的单个实定义复不可约曲面可以承载的最大点质量，$D=1$ 时取零。每一行内任选质量至少 $1/R$ 的子列，求其像凸包的共同弱网。

**上界。** 对固定的次数、复杂度和重数参数，网大小至多
$$
              O\!\left(R^{(3s-2)/(2s-1)}
                    +\sqrt{\lambda}\,R^{3/2}\log^2(2R)\right).
$$
若每个这种低次曲面至多包含一条给定曲线，则可直接删去第二项。若最大点质量不超过 $O(R^{-3/2})$ 且每个这种曲面所含的给定曲线数有界，则为 $R^{1+o(1)}$。

**逆命题。** 若族内的最小网大小为 $R^{3/2-o(1)}$，则有一个次数至多 $\lfloor D^2/2\rfloor$ 的曲面，单独留在该曲面上的子问题仍需 $R^{3/2-o(1)}$ 个点，允许把门槛减至原来的四分之一。该子问题可只用最大质量 $R^{-3/2+o(1)}$ 以下的点，点质量之和至少 $R^{-o(1)}$，且需要至少
$$
                       R^{\,5/4+1/(4s-4)-o(1)}
$$
条给定曲线。点对重数有界时，所需曲线数至少为 $R^{3/2-o(1)}$。

例如 $D=2$ 时，即使允许任意多条来自不同平面的圆锥曲线，若这条路线能达到 $3/2$ 的幂次，平面或二次曲面中的一块就能达到。一般凸集不自带这里要求的空间曲线表示。

<a id="english"></a>
# Low-degree surfaces required for large weak nets on images of space curves

**Abstract.** Consider planar images of selections on distinct algebraic space curves of degree at most $D$. The map may satisfy a different bounded-format finite-fiber correspondence on each curve. We obtain a fixed power improvement on the general planar weak-net exponent unless the input concentrates on a surface of degree at most $D^2/2$. Along any sequence attaining the exponent $3/2$, a single such surface already carries a subproblem of the same exponent. We also bound from below the number of curves it must contain.

## 1. Statements

Let $P$ be finitely many distinct real points in three-space carrying a probability $\mu$. Each point has a fixed image in the plane. There is one designated row $S_i$ on each of finitely many distinct irreducible complex curves $C_i$ of degree at most $D$. Allow arbitrary subsets of the points on each curve. On row $i$ the point-image pairs must belong to a semialgebraic relation of format at most $A$ with finite fibers over the source curve, as in [Note 1545](1545_two_parameter_weak_nets_on_surfaces_above_the_half_degree_threshold.md#english). The relations are chosen independently. Suppose every $s$ distinct points occur together in at most $L$ designated rows. Taking $s=D^2+1$ and $L=1$ always works by Bézout.

For $R\ge2$ consider all convex hulls of images of sublists of one row of mass at least $1/R$. Write $\tau$ for the minimum number of points in the plane piercing all these hulls. Let $\lambda$ be the maximum $\mu$-mass on one irreducible surface defined over the reals of degree at most $\lfloor D^2/2\rfloor$, with zero for an empty class. All implicit constants may depend on $D,A,s,L$.

**Theorem 1.** Put $\beta=(3s-2)/(2s-1)$. Then
$$
          \tau=O\left(R^\beta+
                        \sqrt\lambda\,R^{3/2}\log^2(2R)\right).       \tag{1}
$$
If each surface in the definition of $\lambda$ contains at most a fixed number of the given curves, the second term may be omitted, with constants depending also on this number. In that case, if every atom has mass $O(R^{-3/2})$, we have $\tau=O_\xi(R^{1+\xi})$ for every fixed $\xi>0$.

**Theorem 2.** Suppose along a sequence $R\to\infty$ we have $\tau\ge R^{3/2-o(1)}$. There is a surface as in the definition of $\lambda$, a subset of points on it of mass $M\ge R^{-o(1)}$, and rows supported on curves contained in it, with the following properties.

* The retained points have individual original mass at most $R^{-3/2+o(1)}$.
* At the absolute threshold $1/(4R)$, the hulls from the restricted rows and points require at least $R^{3/2-o(1)}$ piercing points.
* At least $R^{5/4+1/(4s-4)-o(1)}$ distinct curves support these rows with mass at least the new threshold.

Normalizing the retained mass gives parameter $4RM=R^{1+o(1)}$. In particular the exponent is preserved. For $s=2$ the number of curves is at least $R^{3/2-o(1)}$.

## 2. Separating the costs

Write $\delta=1/(4R)$. First include images of atoms above a cap $w\le c\delta$ with $c$ sufficiently small. This costs at most $1/w$ points, or nothing if the assumption on atom size already holds. A missed selection does not use any of these points.

We can remove singular points of each curve from its own row, losing less than $\delta$ per row. Indeed there are $O_D(1)$ singularities. One verification uses a generic plane projection, finite and birational on an irreducible curve, injective on its finite singular set. Birationality follows by counting secants, since a general center belongs to at most finitely many secants from distinct points. A singular point cannot map to a smooth point by a finite birational map to a normal neighborhood. The plane bound follows by intersecting with a nonzero partial derivative. Curves distinct from their conjugates have only $D^2$ or fewer real points and can likewise be set aside.

Use the [weighted decomposition of Note 1544](1544_weighted_curve_blocks_with_bounded_multiplicity_only_on_larger_tuples.md#english) at $\delta$. It leaves less than $\delta$ additional mass uncovered per row. A missed selection must therefore have mass at least $\delta$ in one of its private sublist or its assigned block. We can pierce these two types of lists separately.

Fix $0<\xi\le1/3$. On a private sublist of mass $m\ge\delta$ use $O_\xi((m/\delta)^{1+\xi})$ points by [the two-parameter theorem](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#english) for a single set. The whole image of the relation on one curve has bounded format and dimension at most one, by finite fibers. The total cost of the private sublists is
$$
                      O_\xi(R^{1+\xi}+w^{2s-2}R^{3s-2}).            \tag{2}
$$

On a block of mass $m\ge\delta$ whose surface has degree greater than $D^2/2$, [Theorem 1 of Note 1545](1545_two_parameter_weak_nets_on_surfaces_above_the_half_degree_threshold.md#english) costs $O((m/\delta)^{4/3})$. We can also use
$$
                  O_\xi\left((m/\delta)^{1+\xi}
                                     + w^2m^2/\delta^4\right).        \tag{3}
$$
Indeed after normalization the atom bound is $w/m$ and the parameter is $m/\delta$. Use the small-atom estimate of [Theorem 2 of Note 1539](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#english) in Section 3 of Note 1545. The losses there are boundedly many points per row and a constant multiplier of the parameter. Choosing $c$ small enough meets the atom requirement, and the finitely many exceptional curves have single-set cost. If $m/\delta<2$, use a constant-size net. Disjointness gives a total bound $O(R^{4/3})$, or $O_\xi(R^{1+\xi}+w^2 R^4)$.

For a block of degree at most $D^2/2$ with only boundedly many given curves, sum the single-set cost over those curves. Otherwise the [general planar estimate](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english) costs at most $O((m/\delta)^{3/2}\log^2(2R))$ after normalizing the block. Since $m\le\lambda$ and the masses sum to at most one, the latter costs sum to $O(\sqrt\lambda R^{3/2}\log^2(2R))$.

Take $w=c' R^{-\beta}$ with small fixed $c'>0$. Then $w^{2s-2}R^{3s-2}=O(R^\beta)$ and $\beta\ge4/3$. This proves (1). For the final assertion of Theorem 1 use the given cap without including heavy atoms. Both $w^{2s-2}R^{3s-2}$ and $w^2 R^4$ are $O(R)$. This proves the theorem. $\square$

## 3. One block carries the exponent

Suppose $\tau\ge R^{3/2-\epsilon_R}$ with $\epsilon_R\ge0$ tending to zero. In Section 2 instead use
$$
         w=R^{-3/2+\eta_R},\qquad
         \eta_R=2\epsilon_R+1/\sqrt{\log R}.
$$
The number of initial points is $o(\tau)$, and (2) with $\xi=1/4$ and the $O(R^{4/3})$ bound on the higher degree blocks are also $o(\tau)$. For every remaining block write $\tau_B$ for its actual cost at threshold $\delta$, with just the assigned rows. Thus $\sum_B\tau_B\ge\tau/2$ eventually. Since $\sum_B m_B\le1$, some block has $\tau_B\ge m_B\tau/2$. Use a positive-mass block having maximum cost per unit mass.

Comparing with the general planar estimate on this block gives $m_B\ge R^{-o(1)}$. Hence $\tau_B\ge R^{3/2-o(1)}$. Rows with mass below $\delta$ in this block have no effect and can be dropped.

## 4. How many curves remain

We give the needed incidence estimate to allow arbitrary designated sublists. For $n$ unweighted sites and $q$ distinct curves as above, the number of designated incidences satisfies
$$
             I=O\left(n^{s/(2s-1)}q^{(2s-2)/(2s-1)}+n+q\right).      \tag{4}
$$
Project generically to the plane, preserving distinct sites and curves as in Note 1545. The multiplicity condition concerns only the retained incidences. If $n>q^2$ use $I\le n+O_D(q^2)$ by pairwise curve intersection. If $n^s\le q$ count $s$-tuples on rows to get $O_{s,L}(q)$. Otherwise use a [plane polynomial partition](https://arxiv.org/pdf/1410.8871#page=1) of degree at most $t=\lceil(n^s/q)^{1/(2s-1)}\rceil$, with $1\le t\le q$.

The complementary cells have size $O(n/t^2)$. The total number of curve visits is $O_D(qt)$. In a cell with $n_U$ sites and $q_U$ curves, counting $s$-tuples and using the power mean inequality gives $O(q_U+n_U q_U^{1-1/s})$ incidences. Summing by Hölder gives
$$
                   O\left(qt+n(q/t)^{1-1/s}\right).
$$
On the zero set noncontained curves cost $O_D(qt)$ by Bézout. At most $t$ distinct irreducible curves are contained and cost $O_D(n+t^2)$ by pairwise intersection. This proves (4).

Let $q$ now count the rows of the chosen block after dropping small rows, and write $m_i$ for their masses there. Sample each point independently with probability $\mu_v/w$. Apply (4) and concavity to obtain
$$
           \sum_i m_i\le C\left(
                 w^{(s-1)/(2s-1)}q^{(2s-2)/(2s-1)}
                    +1+wq\right),                                    \tag{5}
$$
since total mass is at most one. The single-set nets at threshold $\delta$ give, for every fixed $\xi>0$,
$$
              \tau_B\le C_\xi \sum_i(m_i/\delta)^{1+\xi}
                           \le C'_\xi R^{1+\xi}\sum_i m_i .
$$
Thus $\sum_i m_i\ge R^{1/2-o(1)}$ by first fixing $\xi$ arbitrarily small. With $w=R^{-3/2+o(1)}$, either $wq\ge R^{1/2-o(1)}$ and $q\ge R^{2-o(1)}$, or the first term of (5) gives
$$
             q\ge R^{\,3/4+(2s-1)/(4s-4)-o(1)}
                 =R^{\,5/4+1/(4s-4)-o(1)} .
$$
This proves Theorem 2. $\square$

For conics this locates any such obstruction on a single plane or quadric. For lines there is no lower degree block. A general heavy convex set is not assumed to contain any bounded-degree curve selection, so the unrestricted exponent of [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) is unchanged.
