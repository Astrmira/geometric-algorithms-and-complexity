# 1620　只指定关联密度时，实点与超平面最大完整矩形的紧阶，二至五维

2026-12-25 UTC · 手册第 2 问 · [匹配构造](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md#main) · [余维一重叠](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md#main) · [有权残余矩](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [English proof](#english)

<a id="main"></a>
## 1　把两侧规模也放进取极值的范围

给实 $d$ 维中有限点集与超平面族，两侧各自给概率权。独立抽一个点和一个超平面，二者关联的概率记作 $\rho$。在所有每点都属于每个超平面的子表上，取两边总概率的乘积的最大值 $B$。

**定理。** 对 $2\le d\le5$，
$$
                             B\ge c_d\rho^{(d+3)/2}.
$$
只要求密度至少为指定的 $\rho$，允许两边规模变化，即使两边分别等权，这个下界也精确到常数。四维得到 $7/2$，五维得到 $4$。等价地，在实秩至多 $r=3,4,5,6$ 的矩阵中，若零位密度为 $\rho$，总有占比至少 $c_r\rho^{1+r/2}$ 的全零矩形，主幂不可改小。

这没有确定给定 $m,n,I$ 三者时所有密度区间的答案。特别是 [Do 的定理 4、5](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v27i1p12/pdf#page=3) 在足够稠密的情形给出更低的幂次并带有对数损失。这里允许两侧同时缩到约 $\rho^{-(d+1)/2}$，第 1619 篇就在这个尺度达到下界。

## 2　从两行的公共部分看

先把两边任一单点的权重压到 $O(B/\rho)$。让每个超平面保留恰好 $t\asymp\rho$ 的一份点权。两行共有的质量若集中到余维至少三，就在一行内计数，并用矩形上限限制另一个超平面的总权重。其余部分在对偶空间里形成直线。用有权富直线数与每行自己的富子空间数作平衡。两种损失能在第五维同时控制住。

<a id="english"></a>
# The sharp density-only rectangle bound for real point-hyperplane incidences through dimension five

**Abstract.** Let a finite set of real points and a finite set of hyperplanes carry two probability measures. At incidence density $\rho$, there is an all-incidence rectangle of product measure at least $c_d\rho^{(d+3)/2}$ for $2\le d\le5$. When the two cardinalities are free this is sharp even for uniform measures. Equivalently the sharp power for zero rectangles in real matrices of rank at most $r$ is $1+r/2$ for $3\le r\le6$. We use weighted counts of flats in a row and a second count on the dual lines.

## 1. The extremal quantity

Write $\mu,\nu$ for the point and hyperplane probabilities and define
$$
  \rho=\sum_A \nu(A)\mu(A),\qquad
  B=\max_U \mu(U)\,\nu\{A:U\subseteq A\},
$$
where $\mu(A)$ is the point mass in hyperplane $A$, $\nu(A)$ its individual weight, and $U$ ranges over nonempty affine subspaces. This maximum equals the largest rectangle mass by taking the affine span of its points.

**Theorem 1.** For $2\le d\le5$ in real affine $d$-space, $B\ge c_d\rho^q$ with $q=(d+3)/2$. For every $0<\eta\le1$, the infimum of $B$ over tables of density at least $\eta$ is $\Theta_d(\eta^q)$, with or without the restriction to uniform weights.

The upper example is [Note 1619, Theorem 1](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md). Choose its scale $R$ comparable to $1/\eta$ with incidence density at least $\eta$, using the bounded ratios of successive scales and the lower constant in that theorem. A single incidence suffices for $\eta$ bounded below.

The cardinalities are free in this sharpness assertion. The problem of bounding the largest complete bipartite subgraph for prescribed sizes and incidence count has additional regimes. In particular [Do, Theorems 4 and 5](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v27i1p12/pdf#page=3) gives stronger powers of density with logarithmic losses under high-density hypotheses in dimensions four and five. The arbitrary-field extremum in [Milojević, Sudakov and Tomon, Theorem 1.3](https://arxiv.org/pdf/2401.06670#page=4) also has different quantifiers. We use real point-flat estimates.

## 2. Restricting the measures

Assume positive density. Among pairs of subfamilies of positive masses $a,b$, maximize their unnormalized incidence mass divided by $(ab)^{1-1/q}$. Restrict and normalize. If $\rho',B'$ are the resulting parameters, then
$$
                     \rho'\ge\rho(ab)^{-1/q},\qquad B'\le B/(ab).
$$
It suffices to prove the lower bound after this operation. Every remaining vertex of positive weight has conditional degree at least $(1-1/q)\rho'$. Indeed deleting a vertex with relative weight $x<1$ and smaller degree would increase the maximized quotient, since $(1-x)^{1-1/q}\le1-(1-1/q)x$. A vertex of weight one has degree $\rho'$.

Drop the primes and put $t=\rho/2$. By taking stars, both the largest point weight $\omega$ and the largest hyperplane weight $\alpha$ are at most $B/t$. Suppose for a contradiction that
$$
                      B\le \delta t^q,\qquad
         \alpha,\omega\le \delta t^{(d+1)/2},                        \tag{1}
$$
where $\delta>0$ will be sufficiently small. Merge repeated points and hyperplanes beforehand. All constants below may depend on the fixed dimension.

In dimension two each hyperplane is a line of mass at least $t$, with residual mass at least $t/2$ after one point is removed. By [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md), there are at most $C t^{-1}(1+\omega/t^2)$ such lines. Their total weight is at most $C\alpha t^{-1}(1+\omega/t^2)\le C(\delta+\delta^2)$, a contradiction. Henceforth $3\le d\le5$.

## 3. Overlap and concentration in smaller flats

On each hyperplane $A$ choose a submeasure $\lambda_A\le\mu$ of mass $t$ supported on $A$. Use
$$
        \lambda_{AC}(x)=\lambda_A(x)\lambda_C(x)/\mu(x),\qquad
        w_{AC}=\sum_x\lambda_{AC}(x),
$$
omitting zero-mass points. The overlap measure is bounded by each of the two submeasures. Cauchy–Schwarz gives
$$
                     \sum_{A,C}\nu(A)\nu(C) w_{AC}\ge t^2.
$$
Indeed integrate the square of the average density. The diagonal contributes at most $\alpha t$, and terms below $t^2/4$ at most $t^2/4$. Split distinct pairs with $w_{AC}\ge t^2/4$ into levels $u\le w_{AC}<2u$ for $u=2^a t^2/4\le t$, $a\ge0$ integral.

First take pairs for which some $(d-3)$-flat has more than half the overlap. Intersect it with $A\cap C$, then pass to a proper subflat whenever that subflat carries more than half the current overlap. This records an affine flat $E\subseteq A\cap C$ of dimension $0\le j\le d-3$ with overlap at least $c_d u$, of which no proper subflat carries more than half.

Fix $A$. For $j\ge1$, each recorded $E$ has residual mass at least $c_d u/2$ under $\lambda_A$. Thus the number of possible $E$ at that dimension and level is
$$
                 O_d\big((t/u)^j(1+\omega t/u^2)\big)                \tag{2}
$$
by Note 1602 on $\lambda_A/t$. For $j=0$ the count is at most $C_d t/u$. The $\nu$-weight of all $C$ containing any one $E$ is at most $B/\mu(E)\le C_d B/u$. Multiply these bounds by $2u$, average over $A$, and sum the geometric series. The entire contribution in this case is at most
$$
                  C_d B\left[t^{-1}+
                     \sum_{j=1}^{d-3}t^{-j}(1+\omega/t^3)\right].    \tag{3}
$$
The sum is empty when $d=3$. With (1), (3) is $O_d((\delta+\delta^2)t^2)$: for $d=4$ the last term uses $B\omega t^{-4}$, and for $d=5$ it uses $B\omega t^{-5}$.

## 4. The codimension two intersections

In the remaining pairs $D=A\cap C$ is a $(d-2)$-flat of residual $\lambda_A$-mass at least $u/2$. Write
$$
                J=(t/u)^{d-2}(1+\omega t/u^2),\qquad
                b_D=\nu\{A:D\subset A\}.
$$
For each $A$ the number of possibilities is at most $C_d J$ as in (2). Also $b_D\le B/u$ since $\mu(D)\ge u$. For $s\ge2\alpha$, the number of distinct such $D$ with $b_D\ge s$ is at most
$$
                          C(s^{-1}+\alpha s^{-3}).                  \tag{4}
$$
Indeed their projective duals are distinct lines on the dual point configuration of the hyperplanes, in a common affine chart containing these finitely many dual points. Each line has residual mass at least $s/2$ after deleting its heaviest point, so Note 1602 applies in dimension one.

For $b_D<s$, the total pair weight $\sum\nu(A)\nu(C)$ at this level is at most $C_d J s$. For $b_D\ge s$, sum $b_D^2$ using (4) at doubling scales from $s$ to $B/u$. This costs $O(\alpha/s+B/u)$. Choosing $s=\sqrt{\alpha/J}$ gives pair weight at most
$$
                              C_d(\sqrt{\alpha J}+B/u).
$$
If this choice is smaller than $2\alpha$, use the trivial bound one since then $\sqrt{\alpha J}>1/2$.

Multiply by $2u$ and sum the levels. The result is at most
$$
 C_d\left[B\log(2/t)+\sqrt{\alpha}
       \left(F_d(t)+\sqrt{\omega}\,t^{(3-d)/2}\right)\right],
 \quad
 F_d(t)=
 \begin{cases}
       t,&d=3,\\
       t\log(2/t),&d=4,\\
       t^{1/2},&d=5 .
 \end{cases}                                                        \tag{5}
$$
Indeed $F_d$ bounds the sum of $u(t/u)^{(d-2)/2}$. The other sum is bounded by $C_d\sqrt{\omega t}\,(1/t)^{(d-2)/2}$. By (1), the product involving $\sqrt{\alpha\omega}$ is at most $\delta t^2$. The term $\sqrt\alpha F_d(t)$ is $O(\sqrt\delta\,t^2)$ in all three dimensions, using boundedness of $t^{1/4}\log(2/t)$ in dimension four. The logarithmic term with $B$ costs $O_d(\delta t^2)$.

Combining (3), (5), the diagonal and small overlaps contradicts the lower bound $t^2$ for sufficiently small $\delta$. This proves Theorem 1. $\square$

## 5. Zero rectangles

**Corollary 2.** For real matrices of rank at most $r$, $3\le r\le6$, give the two index sets probability measures. If a random entry has probability $\rho$ of being zero then a zero rectangle has product measure at least $c_r\rho^{1+r/2}$. The exponent is best possible.

Factor the matrix as scalar products in $\mathbb R^r$. All-zero rows or columns of mass at least $\rho/4$ suffice on their own. Otherwise discard them and normalize, losing at most half the original zero mass. Choose an affine chart for the nonzero column vectors viewed as projective points that contains all these points. For positive incidence it may also be chosen with no row hyperplane at infinity, since only finitely many hyperplanes are involved. Merge coincident points and hyperplanes, adding their weights. Apply Theorem 1 with $d=r-1$ and restore the discarded masses. The converse encoding uses the values of affine hyperplane equations at the points of Note 1619, a matrix of rank at most $d+1$. $\square$
