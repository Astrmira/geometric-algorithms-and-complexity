# 1618　每份凸包可另选三维仿射支撑，统一弱网上界为 $O(R^{5/2})$

2026-12-25 UTC · 手册第 2 问 · [三维富空间计数](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md#main) · [每行一份公共权重](1617_one_weight_per_row_from_packing_duality_for_all_the_surviving_tests.md#main) · [固定三维空间](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english) · [English proof](#english)

<a id="main"></a>
## 1　任意环境维数中的一张网

在任意实仿射空间给有限点集概率权重，$R\ge2$。每份质量至少 $1/R$ 且张成维数至多三的子表，取其凸包作测试。不同子表完全可以用不同的仿射空间。

**定理。** 一张 $O(R^{5/2})$ 的弱网同时适用。更精确地，若最大点权为 $\omega$，上界还可取
$$
                   R^2\exp(C\sqrt{\log(2R)})+C\omega R^5 .
$$
点权相同且有至少 $R^3$ 个互异点时，已经恢复单个三维空间的近二次上界。两条估计均不依赖环境维数。对单个支撑没有少算主幂，$5/2$ 在多支撑问题上也没有匹配下界。

## 2　只有不能沿公共直线分散的重原子要单独付费

可以只要求命中给定的一族测试。为每份测试选一个三维支撑。在每个标号处，取所有用到它的测试的支撑交。如果交集含直线，把此点沿线拆成任意多份邻近点，仍然保留全部相关测试的三维支撑。令 $J(v)$ 为质量大于 $v$ 且交集恰为单点的标号数。进一步有
$$
          \tau_R \le J(v)+ R^2\exp(C\sqrt{\log(2R)}) + C v R^5
                            \qquad (0<v\le1).
$$
因此若真要用到常数倍 $R^{5/2}$ 个刺点，无论怎样选择支撑，都必须有同阶数量的点在至多四个过它的支撑相交时就已被固定，而且它们的权重在常数因子内等于 $R^{-5/2}$。

<a id="english"></a>
# Weak nets on varying three-flats and the mass of points fixed by their incident flats

**Abstract.** On a finite weighted set in any real affine space, take all heavy subsets of affine dimension at most three. At threshold $1/R$ a common transversal of their convex hulls has size $O(R^{5/2})$. If every point has mass at most $R^{-3}$, the bound is nearly quadratic. More generally, only heavy atoms fixed by the intersection of their incident support flats have to be counted separately. The constants are absolute.

## 1. Statement

Let $X$ be a finite set of distinct points of a real affine space and $\mu$ a nonnegative measure of mass at most one. Put $t=1/R$ for $R\ge2$. A test is the hull of a subset $T$ of mass at least $t$ and affine dimension at most three. We may restrict the family to any subcollection $\mathcal T$ of such subsets. Write $\tau_R$ for the transversal number of their hulls. Embed the given space in dimension at least three if necessary. Choose any affine three-flat $A_T$ containing each $T$.

For each used label $x$ define
$$
                F_x=\bigcap_{T\in\mathcal T:\,x\in T} A_T,\qquad
                J(v)=|\{x:\ F_x=\{x\},\ \mu(x)>v\}|.
$$
Unused labels have no cost in this definition. Only the rows in whose chosen subsets $x$ actually occurs count towards the intersection.

**Theorem 1.** For every such choice and every $0<v\le1$,
$$
                 \tau_R\le J(v)+R^2\exp(C\sqrt{\log(2R)})+C v R^5 .   \tag{1}
$$
In particular $\tau_R=O(R^{5/2})$ by using $v=R^{-5/2}$ and $J(v)\le1/v$. If all atoms have mass at most $\omega$ we can take $v=\omega$ and omit $J(v)$. This includes a nearly quadratic bound for $n\ge R^3$ distinct points of equal mass $1/n$.

For a single three-flat the nearly quadratic bound of [Note 1256](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english) requires no atom restriction. [Note 1393](1393_one_net_for_queries_supported_on_different_flats_in_an_arbitrary_real_vector_space.md#main) treats varying affine support of dimension four and up by a different method. Theorem 1 makes no assertion of optimality for the power $5/2$.

## 2. Auxiliary nets in lines and planes

Segments in any real affine space have VC dimension at most two. No noncollinear triple belongs to a single segment, and a collinear triple cannot be cut out just at its endpoints. The strong epsilon-net theorem thus supplies a simultaneous transversal of cost $O(q\log(2q))$ for every hull of a collinear subset of mass at least $1/q$, for $q\ge1$.

For planar subsets at threshold $1/q$ the cost is $O(q^2)$, independently of ambient dimension. Here is the specialization of [Note 1604, Section 3](1604_sharp_power_for_arbitrary_semialgebraic_images_on_individually_prescribed_affine_flats.md) that only needs affine lines in the auxiliary step. Take every atom heavier than $q^{-2}$ and remove it. A surviving planar subset lies in a plane $P$ in which we delete a heaviest line for the remaining measure. Either the tested subset had mass at least $1/(2q)$ on this line, dealt with by the segment net, or at least $1/(2q)$ remains off the line. Write $\sigma(P)$ for total remaining mass in the plane off this line. In each plane with $\sigma(P)\ge1/(2q)$, take a net on this portion at reciprocal threshold $2q\sigma(P)$. The [planar bound of Note 1472](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md) is in particular $O((2q\sigma(P))^2)$, also for bounded parameters and finite weights. By [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md), the sum of these squared masses is $O(1)$ under the atom cap. This proves the claim.

## 3. Bounded atoms

First suppose the largest atom is at most $v$. Use distinct flats among the $A_T$ as rows, with the identity map on all points of $X$ in each row. In the notation of [Note 1617, Theorem 1](1617_one_weight_per_row_from_packing_duality_for_all_the_surviving_tests.md), impose two cap types at mass $u$:
$$
                       h_{\rm plane}(u)=u/2,\qquad
                       h_{\rm line}(u)=u^2/16 .
$$
They apply inside each row to all planes and all lines respectively. The two preliminary nets at thresholds $t/16$ and $t^2/128$ cost $O(R^2\log(2R))$ by Section 2. The number of rows admitting the specified submeasures is at most
$$
                            N(u)\ll u^{-2}+v u^{-5}                  \tag{2}
$$
by [Note 1615, Theorem 1](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md). Any submeasure still satisfies the atom bound $v$. On a single row [Note 1256](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english) supplies
$$
                        H(w)\le w^2\exp(C_0\sqrt{\log(2w)})
$$
after increasing $C_0$ at bounded parameters. The cost over the dyadic levels $u=2^a/R\le1$ in Note 1617 is at most
$$
                C_1\sum_{0\le a\le\log_2 R}
                     (R^2+vR^5 2^{-3a})\exp(C_2\sqrt{1+a}).
$$
The first term sums to at most $R^2\exp(C\sqrt{\log(2R)})$ and the series multiplying $vR^5$ is summable with an absolute bound. This proves (1) without the first term for measures with the asserted atom cap.

## 4. Separating the movable labels

Take the $J(v)$ prescribed points. Discard every test they meet. Remove unused labels. Every remaining atom of mass greater than $v$ can be split into distinct points of mass at most $v$ along a line through it in $F_x$. Choose the points within distance $\delta$ of the original label, avoiding coincidences. We may use a finite-dimensional Euclidean realization of the span of the finitely many support flats. In each remaining subset replace each split label by all its copies. The mass stays unchanged, and the copied subset stays in the original $A_T$.

There is a uniform bound from Section 3 for the number of hits on the copied tests. To pass to the limit, each nonempty hit class has a common point in its perturbed hulls. For every subfamily with empty intersection of its original hulls this remains impossible for all sufficiently small $\delta$. Otherwise along a sequence $\delta\to0$ the common points have a convergent subsequence in a bounded closed ball, and their limit belongs to every original hull, since the perturbed hulls are within distance $\delta$ of them. There are finitely many tests, so one $\delta$ works throughout. Replace each used hit by a common point of the corresponding original hulls. These points lie in the original ambient space. This proves (1). $\square$

**Corollary 2.** For fixed $\eta>0$ and all sufficiently large $R$, if $\tau_R\ge\eta R^{5/2}$, then for every choice of the support flats, at least $c_\eta R^{5/2}$ labels have masses between $c_\eta R^{-5/2}$ and $C_\eta R^{-5/2}$ and are the single intersection point of at most four of their incident flats.

Indeed take $v=cR^{-5/2}$ with $Cc\le\eta/4$ in (1). Then $J(v)\ge\eta R^{5/2}/2$. Fewer than $\eta R^{5/2}/4$ labels have mass above $4R^{-5/2}/\eta$. For each remaining label begin with one of its incident flats and intersect with another whenever the dimension can drop. If the full intersection is a singleton, at most three such drops are needed. $\square$
