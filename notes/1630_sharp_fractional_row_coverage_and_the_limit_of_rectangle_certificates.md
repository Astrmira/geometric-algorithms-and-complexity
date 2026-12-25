# 1630　逐行剩余质量的分数覆盖紧阶，以及完整矩形证书的极限

2026-12-25 UTC · 手册第 2 问 · [零位任意赋权](1629_arbitrary_entry_weights_on_the_zeros_of_a_real_rank_seven_matrix.md#main) · [凸包证书](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#main) · [等权构造](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md#main) · [English proof](#english)

<a id="main"></a>
## 1　逐行覆盖，逐项扣除费用

给实秩至多 $p$ 的矩阵，列带概率权。用全零矩形覆盖零位，每张矩形权重计入费用，零位的未覆盖比例为一减覆盖总权后取正部。要求每一行未覆盖的零位质量都不超过 $1/R$。

**定理。** 对 $3\le p\le7$，最坏最小分数费用为 $\Theta_p(R^{p/2})$。若只能整张矩形取用，给定行概率、只约束平均剩余质量时的最坏阶也为 $\Theta_p(R^{p/2})$。整张取用又要求逐行过关时，本篇只给出 $O_p(R^{p/2}\log(2R))$ 和匹配的主幂。

## 2　与凸包问题的关系

若每一行对应一张支撑超平面，恰好在零位标号上取得等号，那么刺点可以转成全零矩形。分数覆盖的对偶允许逐行、逐零位任意选择权重。因此，对固定秩的表，单靠这种加权证书能证明的最大下界也已经确定。这个上限约束的是证书本身。一张全零矩形中可能同时出现许多互不相交的测试凸包。

<a id="english"></a>
# Sharp fractional row coverage and the limit of rectangle certificates

**Abstract.** We determine the worst fractional cost of covering the zeros of a real matrix, allowing an error in each row measured by one column probability. For rank at most $p$ between three and seven, the sharp power of the reciprocal error is $p/2$. This also determines the largest lower bound for exposed convex-hull tests obtainable from the corresponding packing dual. Integral coverage with an average error has the same order.

## 1. Three costs

Give the columns $x$ of a real matrix a probability measure $\mu$. Write $E$ for its set of zero entries and $\mathcal B$ for all rectangles contained in $E$. A family of nonnegative weights $z_B$ on these rectangles has cost $\sum_B z_B$. In row $i$ the remaining mass is
$$
             e_i(z)=\sum_{x:\,(i,x)\in E}\mu_x
                    \left(1-\sum_{B\ni(i,x)} z_B\right)_+ .
$$
The fractional problem requires $e_i(z)\le 1/R$ for every row. Its integral counterpart chooses a set of rectangles. In the average integral problem a row probability $\nu$ is also specified and the requirement is $\sum_i\nu_i e_i(z)\le 1/R$.

**Theorem 1.** Take the supremum of the respective minimum costs over all finite real matrices of rank at most $p$ and all the probabilities allowed in each problem, for $3\le p\le7$. For $R\ge2$, the fractional and average integral suprema are both $\Theta_p(R^{p/2})$. For integral coverage in every row the supremum is between $c_p R^{p/2}$ and $C_p R^{p/2}\log(2R)$.

## 2. Arbitrary dual weights

Write $q=1+p/2$. The fractional problem is a finite linear program by introducing one nonnegative shortage variable for each zero. Its dual is
$$
 \begin{aligned}
    \text{maximize}\quad &\sum_{(i,x)\in E} u_{ix}-R^{-1}\sum_i v_i,\\
    \text{subject to}\quad
       &0\le u_{ix}\le v_i\mu_x,\qquad v_i\ge0,\\
       &\sum_{(i,x)\in B}u_{ix}\le1\qquad(B\in\mathcal B).
 \end{aligned}                                                       \tag{1}
$$
If $V=\sum_i v_i>0$, take row weights $v_i/V$ and entry coefficients $u_{ix}/(v_i\mu_x)$, setting a zero denominator to coefficient zero. Put $t=\sum u_{ix}/V$. By [Note 1629, Corollary 2](1629_arbitrary_entry_weights_on_the_zeros_of_a_real_rank_seven_matrix.md) some rectangle collects at least $c_p V t^q$ of the variables $u_{ix}$. Consequently the objective, if positive, is at most
$$
                  V(t-1/R)\le C_p(t-1/R)/t^q\le C_p R^{q-1}.
$$
The case $V=0$ is immediate. Strong duality proves the fractional upper bound.

## 3. Integral coverage

For the average problem use the fixed row and column measures, marking only uncovered zero entries. If their mass is $s$, a single rectangle removes at least $c_p s^q$ by Note 1629. In a doubling band $u<s\le2u$ at most $O_p(u^{1-q})$ steps are needed. Summing from $u=1/R$ proves the upper bound.

For the simultaneous problem take a fractional solution for $2R$ of cost $D=O_p(R^{q-1})$. Enlarge each rectangle to one specified by a vector subspace $U$ of $\mathbb R^p$: for a factorization by row vectors $a_i$ and column vectors $b_x$, take $U$ to be the span of its columns, and include every $b_x\in U$ and every $a_i\in U^\perp$. This is still a zero rectangle. A zero entry that receives less than $1/2$ unit of coverage has shortage at least $1/2$. Such entries together have column mass at most $1/R$ on each row. It suffices to hit, in the space of these subspaces, all ranges
$$
                   \{U:b_x\in U,\ a_i\in U^\perp\}
$$
of rectangle weight at least $1/2$. If $D<1/2$ nothing is required. Otherwise normalize the weights by $D$.

These ranges have bounded VC dimension. Represent $U$ by its orthogonal projection matrix $P_U$ and impose $P_U b_x=b_x$ and $P_U a_i=0$. Each trace is the restriction of an affine flat in $\mathbb R^{p^2}$. Affine flats have VC dimension at most $p^2+1$, since an affinely dependent list cannot be shattered. The strong epsilon-net theorem at threshold $1/(2D)$ gives $O_p(D\log(2+D))$ rectangles. This proves the asserted upper bound.

## 4. Lower bound and interpretation

Use the uniform table of [Note 1619](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md) in dimension $d=p-1$, encoded by evaluations of affine equations. For $R$ sufficiently large choose a scale comparable to $R$ with zero density $s\ge2/R$, using the bounded ratios between successive scales. Its largest rectangle has mass at most $C_p R^{-q}$. Even the average requirement needs coverage of at least $1/R$ of the product measure, and every unit of fractional cost can cover at most $C_p R^{-q}$. This proves all lower bounds. A matrix with a single zero suffices for bounded $R$. $\square$

Suppose there is one physical image of each column and the rows are exposed: for every $i$ an affine function is nonnegative on the images and vanishes exactly at the columns of its zero set. In each row take the convex hull of every subset of its zero columns of mass at least $1/R$. Any transversal gives an integral cover of the above kind. For a used point take the rows in which it pierces a test and their common zero columns. Every representation of the point by the physical images uses only those common columns, by nonnegativity. Thus every hit test contains a column covered by the associated rectangle. Uncovered mass on a row must be strictly less than $1/R$. This is the rectangle argument of [Note 1594](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md) with the shortages retained separately.

Consequently (1) gives valid lower certificates for these transversals. Theorem 1 determines the optimal order of such certificates even with arbitrary weights at individual entries. It does not upper bound the transversal itself: taking a zero rectangle does not supply a point common to all the hulls that use its columns. The constructions of [Note 1622](1622_linear_affine_transversals_and_maximal_quadratic_cost_on_the_same_lattice_table.md) illustrate the role of the physical realization.
