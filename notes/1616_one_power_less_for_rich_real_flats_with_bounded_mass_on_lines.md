# 1616　只限制直线上的质量，把高维富空间计数少算一个主幂

2026-12-25 UTC · 手册第 2 问 · [余维一](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md#main) · [三维起点](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md#main) · [English proof](#english)

<a id="main"></a>
## 1　任意环境维数下的计数定理

固定 $k\ge2$，记 $\lambda_k=1+\lceil k/2\rceil$。在总量至多一的有限点测度中，考虑能在其内部各自分出质量 $t$ 的互异 $k$ 维仿射空间。只要求分给这个空间的质量满足两条限制：

* 每个真仿射子空间至多拿到 $t/2$。
* 每条仿射直线至多拿到 $c_k t^{\lambda_k}$，其中 $c_k$ 是充分小的正常数。

**定理。** 空间数至多 $C_k t^{1-k}$。两常数与环境维数无关。每个空间可以重复使用别的空间已用的标号。若全部的点权相同，空间内至少有 $s$ 个点，可以各自选出 $s$ 个满足上述条件的点，则数量至多 $C_k(n/s)^{k-1}$。此时直线上选点数的限制为 $c_k s^{\lambda_k}/n^{\lambda_k-1}$。

关键在于把两空间的共同质量降到一个内部不再集中的交集上。若维数下降至少二，就可以在第一个空间的归一化测度上用归纳假设。由于 $\lambda_j+1\le\lambda_k$ 对 $j\le k-2$ 成立，直线上的限制始终够用。维数只下降一时，由对偶富直线界给出同样节省。

<a id="english"></a>
# One power less for rich real flats with bounded mass on lines

**Abstract.** For every fixed $k\ge2$ we bound the number of real affine $k$-flats supporting mass $t$ with at most half on a proper subflat and at most $c_k t^{1+\lceil k/2\rceil}$ on any line. From a common measure of mass at most one, at most $O_k(t^{1-k})$ such flats can be obtained. Each flat may use its own submeasure. The argument combines an incidence estimate for intersections of codimension one with an induction on the dimension of the common mass.

## 1. Statement

Let $X$ be a finite set in any real affine space with a measure $\mu$ of total mass at most one. For $k\ge2$ put
$$
                       \lambda_k=1+\lceil k/2\rceil .
$$
Consider distinct affine $k$-flats $A$, each carrying a submeasure $\nu_A\le\mu$ supported on $X\cap A$, of mass $0<t\le1$.

**Theorem 1.** There are constants $c_k,C_k>0$ such that the conditions
$$
 \begin{aligned}
       \nu_A(J)&\le t/2                 &&\text{for all proper subflats of }A,\\
       \nu_A(\ell)&\le c_k t^{\lambda_k}&&\text{for all lines}
 \end{aligned}                                                               \tag{1}
$$
imply
$$
                          N=\#\{A\}\le C_k t^{1-k}.                    \tag{2}
$$
There is no cap on the sum of the submeasures. In counting form, if $s$ of $n$ distinct points can be chosen in each flat with at most $s/2$ in a proper subflat and at most $c_k s^{\lambda_k}/n^{\lambda_k-1}$ on any line, then $N\le C_k(n/s)^{k-1}$. The hypotheses need only hold for the $s$ chosen points in each flat.

The weighted residual count in [Note 1602](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) gives order $t^{-k}$ under (1). To gain the extra power we use actual overlaps of the chosen measures.

## 2. Bases of the induction

For submeasures of a probability or subprobability, the sum of the masses of their pairwise overlaps, using the product of their densities as in [Note 1614](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md), including diagonal terms, is at least the square of the sum of their masses. Two distinct planes meet in at most a line. For $k=2$, taking $c_2\le1/2$ gives $N^2t^2\le Nt+N^2t^2/2$, proving (2). For $k=3$, choose $c_3\le1/16$. The atom cap is then at most $t^3$. Use [Note 1615](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md) to conclude.

## 3. Recording the common mass

Fix $k\ge4$ and assume the theorem in lower dimensions. Use $w_{AB}$ and $\nu_{AB}$ as defined in [Note 1614](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md). The diagonal terms total at most $Nt$ and the off-diagonal pairs with $w_{AB}<t^2/4$ cost at most $N^2t^2/4$. The pairs with $w_{AB}\ge t^2/4$ for which no $(k-2)$-flat carries more than half the overlap cost at most
$$
                         C_k'(N+N^{3/2}t^{(5-k)/2})                  \tag{3}
$$
by Theorem 1 of that note, since $\lambda_k\ge3$ and the atom bound is at most $t^3$.

For every remaining ordered pair choose a flat of dimension at most $k-2$ inside $A\cap B$ carrying more than half the overlap. Such a flat results by intersecting a witnessing $(k-2)$-flat with $A\cap B$. Pass to a proper subflat whenever it carries more than half the current mass of $\nu_{AB}$. At termination obtain a flat $E$ of dimension $j\le k-2$ with
$$
        v=\nu_{AB}(E)\ge 2^{-k}w_{AB},\qquad
        \nu_{AB}(J)\le v/2\quad(J\subsetneq E\ \text{a subflat}).    \tag{4}
$$
The process takes at most $k-2$ further steps. Neither $j=0$ nor $j=1$ is possible if $c_k<2^{-k-2}$, by the line bound and $w_{AB}\ge t^2/4$.

## 4. Intersections of dimensions three through $k-2$

Fix $A$ and $j\ge3$. On the level $u\le w_{AB}<2u$ with $u\ge t^2/4$, put $s=2^{-k}u/t$. Every recorded $E$ has a submeasure of $\nu_A/t$ of mass $s$ with at most $s/2$ in a proper subflat. Indeed restrict $\nu_{AB}/t$ and reduce it proportionally, by (4). Its mass on any line is at most
$$
             c_k t^{\lambda_k-1}\le c_j s^{\lambda_j},
$$
since $s\ge 2^{-k-2}t$, $\lambda_k-1\ge\lambda_j$, and we may choose $c_k\le c_j 2^{-(k+2)\lambda_j}$ for all required $j$. Select one such measure per distinct $E$. The inductive bound counts $O_k((t/u)^{j-1})$ choices.

Each $E$ lies in at most $(2/t)^{k-j}$ members $B$ by the independent extension bound in [Note 1614, (1)](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md). Thus for fixed $A,j$ the sum of these pair weights is at most
$$
             C_k'' t^{-(k-j)}\sum_u u (t/u)^{j-1}
                              \ll_k t^{3-k}.                         \tag{5}
$$
The sum uses the doubling sequence starting at $t^2/4$ and ending at or below $t$. It is dominated by its first term for $j\ge3$.

## 5. All planes at once

For $j=2$ fix $A$ and collect the distinct recorded planes $E$, without separating the scales. Each has $\nu_A(E)\ge a t^2$ for $a=2^{-k-2}$. Let their number be $M$ and let $Z=\sum_E\nu_A(E)$. Their pairwise intersections have mass at most $c_k t^3$ by (1). Cauchy–Schwarz on the number of planes through a random label gives
$$
        Z^2\le t(Z+c_k t^3 M^2)\le tZ+(c_k/a^2)Z^2.
$$
Take $c_k\le a^2/2$ to obtain $Z\le2t$. By (4) and the extension bound the total pair weight for these planes at $A$ is at most $2^k(2/t)^{k-2}Z=O_k(t^{3-k})$. This avoids a logarithm in (5) at $j=2$.

Combining all parts yields
$$
       N^2t^2\ll_k N t^{3-k}+N^{3/2}t^{(5-k)/2}.
$$
Either term alone, if at least half of the right side, gives (2) after division. This completes the induction. $\square$

The theorem controls the number of supports admitting the specified submeasures. The extra hypothesis on lines matters for its use in weak nets. In particular, imposing the line cap by a net on arbitrary images of lines would have a different cost from imposing it on their affine images.
