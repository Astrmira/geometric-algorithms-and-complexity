# 1621　三维支撑计数的两项都不可删，任意先删一半标号也成立

2026-12-25 UTC · 手册第 2 问 · [计数上界](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md#main) · [分离良好的整数截面](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md#main) · [弱网上界](1618_weak_nets_on_varying_three_flats_and_the_mass_of_points_fixed_by_their_incident_flats.md#main) · [English proof](#english)

<a id="main"></a>
## 1　任意两种原子尺度间的紧阶

令 $t=1/R$。在总质量一、最大点权不超过 $\omega$ 的有限实点集上，数可以在内部各自取出质量 $t$、其中每张平面不超过 $t/2$ 且每条直线不超过 $t^2/16$ 的三维仿射空间。对
$$
                             0<\omega\le R^{-5/2},
$$
这个数的最坏阶**恰为**
$$
                             \Theta(R^2+\omega R^5).
$$
第 1615 篇给出上界。这里下界只用四维互异等权点，而且可以先任意删掉一半标号，不放大留下的质量。$\omega$ 很小时采用三维格点与一段离散直线的乘积，另一端采用带有正交短向量排除条件的四维格点截面。结论也适用于把直线阈值中的 $1/16$ 改为任意更小的固定正数。

这个紧阶是对**富支撑数**而言的。由它推出的 $O(R^{5/2})$ 凸包弱网上界没有随之成为紧阶。

<a id="english"></a>
# Sharpness of the three-flat count even after deleting half the points

**Abstract.** The weighted bound for three-flats with a cap on lines has two terms. We attain their sum up to absolute constants throughout the range of atom bounds up to $R^{-5/2}$. Both constructions use distinct equally weighted points in real four-space. An arbitrary half of the labels may be removed first. The result concerns support counting, independently of the geometry of piercing convex hulls on those supports.

## 1. The count

Fix $0<c\le1/16$, put $t=1/R$, and call a three-flat admissible if it supports a submeasure of the input of mass $t$ with at most $t/2$ on every plane and at most $c t^2$ on every line. The input has mass one before any deletions. Consider the supremum of the number of distinct admissible three-flats over all finite real point sets of maximum atom at most $\omega$.

**Theorem 1.** Uniformly for sufficiently large $R$ and $0<\omega\le R^{-5/2}$ this supremum is
$$
                         \Theta_c(R^2+\omega R^5).                   \tag{1}
$$
The order is unchanged if, before counting, up to half the total mass can be removed by deleting labels, without renormalizing. The examples use uniform weights in $\mathbb R^4$.

The upper bound is [Note 1615, Theorem 1](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md). For the lower bound use [Note 1619, Theorem 1](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md) in dimensions $d=3,4$. For either dimension and any subset of at least a quarter of $[M]^d$, that theorem gives $\gg ML^{d+1}$ hyperplanes, each with at least $b M^{d-1}/L$ retained points, for some absolute $b>0$. Within a slice each $j$-flat contains at most $C(M/L^{1/(d-1)})^j$ points. We will arrange $ML\le aR$ for a fixed $0<a<b/8$.

## 2. The term depending on atom size

Suppose $R^{-3}\le\omega\le R^{-5/2}$. Choose
$$
                 L=\lfloor\lambda R\omega^{1/4}\rfloor,\qquad
                 M=\lfloor aR/L\rfloor
$$
with a sufficiently small fixed $\lambda>0$ depending on $c$. Then $L$ tends to infinity uniformly, $aR/2\le ML\le aR$, and $M\ge\omega^{-1/4}$ when $\lambda<a/2$. Moreover
$$
            \frac{M}{L^{5/3}}\ge\frac{aR}{2L^{8/3}}
                                  \ge\frac{a}{2\lambda^{8/3}},
$$
since $L\le\lambda R^{3/8}$. This last constant may be made arbitrarily large.

Use $[M]^4$ with atom size $M^{-4}$. After deletion apply the slice construction to the surviving set. Each retained slice has original mass at least $b/(ML)>t$. In that slice planes and lines have masses at most
$$
                      \frac{C}{M^2 L^{2/3}},\qquad
                      \frac{C}{M^3 L^{1/3}},
$$
respectively. The ratio of the former to $t$ is at most $C' L^{1/3}/M=o(1)$. The ratio of the latter to $t^2$ is at most $C''L^{5/3}/M\le c$ by the choice of $\lambda$. Reduce the mass on the surviving portion of each slice proportionally to $t$. The number of distinct admissible slices is at least a constant times
$$
                        ML^5\asymp_c \omega R^5 .                   \tag{2}
$$

## 3. Arbitrarily small atoms

Now let $0<\omega\le R^{-3}$. Choose
$$
                    L=\lfloor\lambda R^{1/3}\rfloor,\qquad
                    M=\lfloor aR/L\rfloor
$$
with $\lambda>0$ sufficiently small depending on $c$. In particular $M^{-3}\le c t^2$ since $M\ge a R^{2/3}/(2\lambda)$. Take uniform weights on $[M]^3\times[K]$ with $K$ so large that
$$
                     (M^3K)^{-1}\le\omega,\qquad
                     M/(M^3K)\le ct^2,\qquad 1/K\le t/2 .
$$
After any allowed deletion at least a third of the base points retain at least $K/4$ labels on their vertical fibers. Otherwise fewer than half the labels remain, by bounding the two classes of fibers by $K$ and $K/4$.

Use the three-dimensional slice construction on these base points. For each resulting plane $P$, the three-flat $P\times\mathbb R$ carries surviving mass at least $b/(4ML)>t$. A vertical line has mass at most $M^{-3}\le ct^2$. A nonvertical line meets at most $M$ base fibers in a single point each, so its mass is at most $ct^2$ as well. A plane projecting injectively onto the base contains at most one point per fiber and hence mass at most $1/K$. Any other plane in the three-flat projects to a line in $P$. Such a line contains at most $CM/\sqrt L$ base points, giving mass at most $C/(M^2\sqrt L)=o(t)$ since $R\le 2ML/a$. Again reduce each row mass to $t$. We get at least a constant times
$$
                             ML^4\asymp_c R^2
$$
admissible three-flats. Together with (2) this proves (1). $\square$

The arbitrary deletion is on the original point labels. The submeasures of different surviving slices are still allowed to use the same labels. A lower bound on the number of admissible rows does not require a transversal to use separate points on those rows.
