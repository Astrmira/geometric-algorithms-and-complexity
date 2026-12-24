# 1301　有理提升的维数断点与一般凸集的弱网下界，完整英文证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [固定仿射投影的逆定理](1290_piercing_affine_projections_of_rounded_hyperplanes.md#english) · [English proof](#english)

<a id="main"></a>

## 结论及读法

取整超平面给一般凸集的弱网提供了一批下界。同一批测试在投影中能保住多大的横截数？这份证明允许映射对每个分辨率重新选择，也可以先任意分片，在每片上使用独立的定次有理函数。结论是，二次多项式已经在所有目标维数取得这一类提升的最坏阶。精确的公式为下文定理 1。只有下界适用于所有凸集的最坏情形。

* 第 2、3 节给出下界，分别用到 [互补宽度](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) 和 [缺少的平方](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#main)，球面一般位置见 [1275](1275_the_rounded_lower_bounds_on_a_single_sphere_and_for_hadwiger_debrunner_numbers.md#main)。第 4、5 节把 [共同因子](1297_exceptional_linear_factors_in_an_arbitrary_linear_system_of_forms.md#main) 和 [射影限制](1298_restricting_forms_at_a_regular_direction_forces_an_extra_dimension.md#main) 两个维数定理单独提出。
* 第 6、7 节用 [截断的锥](1299_local_piercing_for_bounded_degree_rational_maps_via_a_full_dimensional_cone.md#main) 解决任意小分母、符号变化及局部刺穿。第 8、9 节的 [半代数分片求和](1295_packing_moving_semialgebraic_graphs_by_excluding_a_smaller_scale_projected_ball.md#main) 不使用多项式分解或取整分布。第 10 节将它们合起来证明 [完整分类](1300_the_exact_dimension_thresholds_for_all_bounded_degree_piecewise_rational_lifts.md#main)。
* 二次情形另有直接的对称矩阵证明，见 [双尺度](1291_quadratic_lifts_with_a_squared_height_two_scales_and_two_exceptional_sets.md#main)、[额外秩](1292_a_rank_bound_and_a_transverse_quadratic_span_at_the_zero_height_locus.md#main)、[二次精度](1293_local_piercing_after_eliminating_the_squared_height_at_quadratic_accuracy.md#main)、[局部覆盖](1294_a_uniform_covering_bound_for_the_two_quadratic_exceptions.md#main) 和 [求和](1296_the_sharp_dimension_law_survives_all_quadratic_lifts_of_rounded_hyperplanes.md#proof)。小规模复算见[整数与有理数程序](../experiments/handbook_20261223/rational_lifts.py)。

<a id="english"></a>

# Dimension thresholds for rational images of rounded hyperplanes

**Abstract.** We determine the largest piercing number of dense parts of rounded hyperplanes under piecewise rational maps of fixed degree with a bounded number of pieces. The partitions of the finite sample are arbitrary. Quadratic polynomials already attain the worst order in every target dimension. The growth is a power of the grid resolution, with one extra logarithm just below each dimension where the power increases. For the upper bound we count exceptional linear factors in spaces of forms and prove a summation lemma for moving semialgebraic graphs. The lower bound gives examples for weak nets for arbitrary convex sets. Only the upper bound requires the specified family of tests.

## 1. The problem and the dimension thresholds

For an integer $M\ge2$ write $[M]_0=\{0,\ldots,M-1\}$. Fix $k\ge2$, $d\ge1$, a degree bound $h\ge2$, a piece bound $m\ge1$ and $0<\delta<1$. Take the full sample
$$
        j\in[M]_0^{k-1},\qquad u=(1,j/M),\qquad y\in[kM]_0/M.
$$
For $p\in[0,1]^k$ a row consists of the positions with $y=\lfloor Mp^\top u\rfloor/M$. A map $\Phi$ into $\mathbb R^d$ may partition the sample arbitrarily into at most $m$ pieces. On each piece each coordinate is a rational function of $j/M,y$, with numerator and denominator degrees at most $h$. Denominators need only be nonzero on the piece where used. All choices may depend on $M$.

Test the image of a row by taking convex hulls of any of its sublists of at least $\delta M^{k-1}$ positions. Count positions before mapping. Let $\tau_\Phi(M)$ be the fewest points anywhere in $\mathbb R^d$ needed to meet all these tests over all rows. Write
$$
           d_i=i(i+3)/2-1,\qquad t=\max\{i\le k:d_i\le d\}.
$$

**Theorem 1.** With constants depending only on $k,h,m,\delta$,
$$
 \sup_\Phi\tau_\Phi(M)=
 \begin{cases}
    \Theta(M^t\log M),&t<k,\ d=d_{t+1}-1,\\
    \Theta(M^t),&\text{otherwise}.
 \end{cases}                                                       \tag{1}
$$
The same orders hold with just the discrete row parameters $[M]_0^k/M$. For the lower bounds it suffices to use a single quadratic polynomial map injective on the sample.

**Corollary 2.** For fixed $t\ge1$, weak $1/R$-nets for arbitrary convex sets can require $\Omega_t(R^t)$ points in dimension $d_t$ and $\Omega_t(R^t\log R)$ points in dimension $d_{t+1}-1$, and hence in larger dimensions respectively. For $t\ge2$ one may require the input to lie in general position on a single sphere. The two dimension sequences for $t\ge2$ start with $4,8,13,19$ and $7,12,18,25$.

We prove the lower bounds first. The upper bound has two independent ingredients. A simple dimension estimate controls exceptional hyperplane directions where polynomial evaluations lose rank or vanish to order two. A covering argument counts scales at which an exceptional region could charge a full power of the resolution. The critical dimension arises when a system can accommodate both a large exceptional set and a regular direction with enough independent multiples of its linear form.

## 2. A lower bound from complementary widths

First retain the full list of moments
$$
                        X,Y,XX^\top,XY
$$
in integer sample units on the first $t-1$ horizontal coordinates $X$ and the height $Y$, setting all unused slopes to zero. With no duplications this takes $d_t$ coordinates. Scaling by $M$ is allowed. Each position of this smaller grid is repeated equally often in the large grid. Take all copies of any chosen position. It suffices to treat $k=t$ with the full moments. For $t=1$ take the $M$ different constant rows.

Use integer units $X=j$, $Y=My$ and parameters $a\in[M]_0^{t-1}$, $b\in[M]_0$. Then
$$
                     Y=b+a^\top X/M+e,\qquad |e|\le1 .
$$
Fix one piercing point. Say a row participates if the point lies in at least one of its tests. A convex representation on such a test gives a probability law on its positions. All representations agree on the means of $X,Y$, the covariance matrix $V$ of $X$, and $D=\operatorname{Cov}(X,Y)$. Let $V$ have eigenvalues $\sigma_i^2$, where $\sigma_i=O_t(M)$. In the corresponding orthonormal coordinates,
$$
                 |D_i-\sigma_i^2 a_i/M|\le\sigma_i .
$$
Here and below a slope component in the eigenbasis need not be integral. Together with the bounded slope box, this gives widths $O_t(M/(1+\sigma_i))$. Thicken the integer slopes in their original coordinates by disjoint unit cubes. Since all the indicated widths have upper bounds at least a fixed positive constant after adjusting constants, rotation and thickening cost only a constant factor in the product of the bounds. The mean equation leaves a bounded number of integer intercepts per slope. Thus the number of participating rows is at most
$$
                         C_t M^{t-1}/\prod_i(1+\sigma_i).          \tag{2}
$$
Mark every position within $\sqrt{t-1}\,\sigma_i$ of the mean in each eigenvector direction. Every represented support contains a mark by the expectation of the sum of the standardized squares, with constant directions exact. The same unit cube argument bounds the marks on each row by $C_t\prod_i(1+\sigma_i)$. Each piercing point therefore contributes $O_t(M^{t-1})$ marks in total.

On any row at least $(1-\delta)M^{t-1}$ positions must be marked by the piercing set. Otherwise an unmarked dense sublist gives a test missed by all points. Since there are $M^t$ rows, this proves the lower bound $\Omega_{t,\delta}(M^t)$.

## 3. Dropping one square

For the logarithmic lower bound use the case $k=t+1$, using equal repetitions as before for larger $k$. In integer units write the horizontal grid as $(X,Z)$ with $X\in[M]_0^{t-1}$ and $Z\in[M]_0$. Retain
$$
                     X,Z,Y,XX^\top,XZ,XY,ZY,
$$
a total of $d_{t+1}-1$ distinct coordinates. Use $a\in[M]_0^{t-1}$, $b\in[M]_0$ and $c$ a power of two with $1\le c<M$. The row satisfies
$$
                   Y=b+a^\top X/M+cZ/M+e,\quad -1<e\le0 .
$$
All representations of a piercing point agree on the means of the retained coordinates. In particular for fixed $c$ the argument of (2), with $D$ replaced by $\operatorname{Cov}(X,Y)-c\operatorname{Cov}(X,Z)/M$, gives at most $C_t M^{t-1}/\prod_i(1+\sigma_i)$ choices of $(a,b)$. When $t=1$ use the empty product.

The variance of $Z$ is missing. Choose $v$ with $Vv=\operatorname{Cov}(X,Z)$, possible because a vector in the kernel of $V$ gives a constant linear form in $X$. Fix the same choice for all representations. Put $U=Z-\mathbb E Z-v^\top(X-\mathbb E X)$. Then $\operatorname{Cov}(X,U)=0$ and $J=\operatorname{Cov}(U,Y)$ is fixed. Though $s^2=\mathbb E U^2$ may vary, it equals $\operatorname{Cov}(U,Z)$ and is at most $M^2$. Thus
$$
                          |J-cs^2/M|\le s .
$$
At the least participating value $c_0$ this gives $J\le(c_0+1)M$. Substitution at every other $c$ gives $s\le B_c=M\sqrt{(c_0+2)/c}$. In particular $\sum_c(1+B_c)=O(M)$ over participating powers of two.

Mark the positions satisfying the eigenvector bounds of Section 2 with $\sqrt t$ in place of $\sqrt{t-1}$ and also $|U|\le\sqrt t\,B_c$. Every represented support contains a mark by the sum of standardized squares, using $B_c$ in the last direction. At each marked horizontal $X$ at most $1+2\sqrt t\,B_c$ integers $Z$ are possible, irrespective of the size of $v$. Multiplying by the count of $(a,b)$ and summing over $c$ gives $O_t(M^t)$ marks per piercing point. Each of the $\Theta(M^t\log M)$ parameter tuples requires at least $(1-\delta)M^t$ marks on its row. This proves the other lower bound in (1).

If extra coordinates or repeated labels were used, make all images distinct by a sufficiently small generic linear perturbation of the map. For fixed $M$ there are finitely many tests, even for the full parameter cube. Every empty intersection of a subfamily stays empty under small changes of the samples, by taking subsequences of hypothetical common points in a bounded set. A common tolerance works for all subfamilies. Every new piercing point hitting some tests thus has an old replacement hitting their originals.

For Corollary 2 use the smaller samples with no repetitions, $\delta=1/2$ and $M=\lfloor R/(2k)\rfloor$. Every test contains at least a fraction $1/(2kM)\ge1/R$ of the distinct samples. It must therefore be hit by a weak net in the sense of [Handbook Section 47.6, Problem 2](https://arxiv.org/pdf/1702.03676#page=21). For $t=1$ in dimension one take the distinct heights directly. Embedding in higher dimension preserves the lower bound. For $t\ge2$ the retained horizontal squares allow us to write the input after an affine change as $(X,V',\|X\|^2)$ with $X$ nonempty. Put $z=(sX/2,s^2V'/2)$ and use the unit point $(2z,1-\|z\|^2)/(1+\|z\|^2)$. An invertible affine change of this point gives
$$
             (X,V',\|X\|^2+s^2\|V'\|^2)/(1+\|z\|^2).
$$
Divide the first two blocks by $s,s^2$ and take twice one minus the final coordinate divided by $s^2$. For fixed $M$ the result tends to the input as $s\to0$. Empty intersections persist, and a still smaller perturbation on the sphere gives general position since every open spherical patch affinely spans the ambient space. This proves Corollary 2.

## 4. Counting exceptional linear factors

Let $U$ be a finite dimensional space of real linear forms and write $\mathcal P_H(U)=\operatorname{Sym}^H U$ for homogeneous polynomials of degree $H\ge1$. Let $V\subseteq\mathcal P_H(U)$ be any subspace. For a linear form $\ell\ne0$, let $V_\ell$ be the subspace of members divisible by $\ell$. In projective space set
$$
 \begin{aligned}
 G(V)&=\{[\ell]:\ell^2\text{ divides a nonzero member of }V\},\\
 E_t(V)&=G(V)\cup\{[\ell]:\dim V_\ell\ge t+1\}.
 \end{aligned}
$$
These are algebraic conditions. Indeed, take minors of multiplication by $\ell^j$ on forms of degree $H-j$ followed by passage to the quotient by $V$. For $j>H$ the corresponding divisible subspace is zero. Dimensions of sets below are real semialgebraic dimensions. We use smooth cell decomposition and the usual dimension properties, recalled in Section 8.

**Lemma 3.** If $\dim E_t(V)\ge t$ then $\dim V\ge\binom{t+2}2$. If $\dim E_t(V)\ge t+1$ then $\dim V\ge d_{t+1}+1$.

First suppose $\dim G(V)\ge m'$. Choose a smooth $m'$-dimensional patch on which the greatest possible multiplicity $j\ge2$ is constant. Locally choose representatives $\ell(x)$ and a section
$$
                  F(x)=\ell(x)^j B(x)\in V,\quad F(0)\ne0,
                  \qquad x\in\mathbb R^{m'}.
$$
After stratifying by ranks one can solve the polynomial coefficient equations using a fixed nonzero minor. All differentiability needed here is of finite order at most $H$. Modulo $\ell=\ell(0)$ the polynomial $B(0)$ is nonzero and the linear forms $\partial_i\ell(0)$ are independent, by maximal multiplicity and the use of projective coordinates of full tangent rank.

For $|\beta|=q\le j$, differentiation gives
$$
 \partial^\beta F(0)
  \equiv \frac{j!}{(j-q)!}\ell^{j-q}B(0)
           \prod_i(\partial_i\ell(0))^{\beta_i}
                                    \pmod{\ell^{j-q+1}}.            \tag{3}
$$
Exactly $q$ different factors must be differentiated to reach the lowest possible divisibility. Divide by $\ell^{j-q}$ and reduce modulo $\ell$. At fixed $q$ the resulting leading terms are independent by independence of monomials and the integral domain property. Proceeding by increasing divisibility gives $\binom{m'+j}j$ independent members of $V$. This suffices in the two cases $m'=t,t+1$.

Next take a smooth $m'$-dimensional patch in $E_t(V)\setminus G(V)$. Choose $b=t+1$ independent sections $F_s(x)=\ell(x)B_s(x)$ by the same rank argument. The $B_s(0)$ are independent modulo $\ell$, since otherwise a nonzero combination of the $F_s(0)$ is divisible by $\ell^2$. The first derivatives of $F_s$ modulo $\ell$ give products of these polynomials with $m'$ independent linear forms.

Make the latter coordinate variables $X_i$. Row reduce the polynomials for a monomial order to have distinct leading monomials $M_s$. Among the $m'b$ products $X_i M_s$ any pair $s\ne s'$ causes at most one coincidence, since the quotient must be a ratio of two different variables. Hence at least $m'b-\binom b2$ distinct leading monomials occur. This many products are independent. Add the $b$ original independent members, all zero modulo $\ell$. We obtain
$$
                         \dim V\ge b+m'b-\binom b2.
$$
At $m'=t,t+1$ this gives $\binom{t+2}2$ and $d_{t+1}+1$ respectively. The dimension of a finite union is the maximum of the dimensions, proving Lemma 3.

## 5. Restricting at a regular direction

**Lemma 4.** If $\dim E_t(V)\ge t$ and there is $[\ell_0]\notin E_t(V)$ with $\dim V_{\ell_0}=t$, then $\dim V\ge d_{t+1}$.

Write $V_{\ell_0}=\ell_0 W$, $\dim W=t$. Restrict the forms of $V$ to $\ell_0=0$, obtaining $V'$ in the variables $U/\mathbb R\ell_0$. We have $\dim V'=\dim V-t$. The directions dividing any nonzero member of $W$ form a set of dimension at most $t-1$. Indeed, the incidence over $\mathbb P(W)$ has finite fibers by unique factorization. Remove these directions from $E_t(V)$.

For every remaining direction $[\ell]$, restriction is injective on $V_\ell$. Otherwise some nonzero $\ell_0 F$ for $F\in W$ is divisible by $\ell$, forcing $\ell$ to divide $F$. Both types of exceptions therefore persist after restriction. In particular a member divisible by a square stays nonzero. Projecting from $[\ell_0]$ has finite fibers on $E_t(V)$ since this algebraic set omits the center and each fiber lies on a projective line through it. Thus $\dim E_t(V')\ge t$. Lemma 3 gives $\dim V'\ge\binom{t+2}2$, so $\dim V\ge t+\binom{t+2}2=d_{t+1}$, proving Lemma 4.

## 6. Truncated cones and the rounding error

We may take all $kM^k$ samples if $d\ge d_k$. Henceforth assume $d<d_k$. Work on one piece of a map. Clear denominators and homogenize with $X_0=1$ to degree $H=dh$. Write $X=(X_0,\ldots,X_{k-1})$ and let $Y$ be the height variable. Use $U$ spanned by $X,Y$. Choose an $n=d+1$ dimensional space $V\subseteq\mathcal P_H(U)$ containing the numerators $F_i$ and common denominator $D$. There is room since $H\ge2$. Use the Euclidean inner product with monomials orthonormal, also on the dual.

Within any selected sublist one piece and denominator sign occur on at least $\delta' M^{k-1}$ positions, where $\delta'=\delta/(2m)$. For this set of positions $I$ consider the following truncated cone of evaluation functionals.
$$
 \mathcal C_I=\left\{\sum_{j\in I} a_j\operatorname{ev}(u_j,y_j):
          a_j\ge0,\quad 1/2\le\sum_{j\in I} a_j\le3/2\right\}.
$$
For every $z\in\mathcal C_I|_V$ we have $z(D)\ne0$ and
$$
                 \frac{(z(F_1),\ldots,z(F_d))}{z(D)}
                            \in\operatorname{conv}\Phi(I)
$$
by the weights $a_jD(u_j,y_j)/z(D)$. Thus on each piece it suffices to pierce all the truncated cones at density $\delta'$ restricted to $V$, even taking all positions in the original grid when constructing this larger family. Discard candidates with zero denominator. We need no uniform lower bound on its magnitude.

Write $\eta=1/M$ and $e=(y-p^\top u)/\eta$. There are $B,\rho>0$ depending only on $k,H,\delta'$ such that except when
$$
 \exists\,q\in\{1,\ldots,B\},\quad b\in\{0,\ldots,q\}^{k-1},\qquad
          \max_{1\le i<k}|qMp_i-Mb_i|\le B,                     \tag{4}
$$
each truncated cone evaluated at the normalized positions $(u,e)$ contains a full ball of radius $\rho$ in $\mathcal P_H(U)^*$. The centers have bounded norms. All rows in (4) together cost $O(M)$ points in the original evaluation coordinates.

Indeed, suppose the ball assertion fails along a sequence with $B\to\infty$, $\rho\to0$. Necessarily $M\to\infty$. For each fixed nonzero integer $l$, the maximum over $i\ge1$ of $\operatorname{dist}(lMp_i,M\mathbb Z)$ tends to infinity. On any rectangular box of positions the sum of $\exp(2\pi\mathrm i l M p^\top u)$ divided by $M^{k-1}$ tends to zero. In a maximizing coordinate the geometric series divided by $M$ is bounded in magnitude by the reciprocal of twice that distance. Approximation by trigonometric polynomials on fixed boxes gives joint equidistribution of $j/M,e$ in $[0,1]^{k-1}\times[-1,0]$. Cutting the circle at zero changes no limiting mass.

Give every selected position mass $M^{-(k-1)}$. A subsequential limit has mass at least $\delta'$ and is dominated by volume. At $X_0=1$, the homogeneous monomials become all distinct monomials through degree $H$. A nonzero polynomial vanishes only on a set of volume zero. The image support thus contains a linear basis. A positive linear combination with sum one has slack in all the coefficient constraints defining the truncated cone. By continuity of the inverse matrix, bases from sufficiently small neighborhoods of these basis elements give a common positive-radius ball. Each neighborhood eventually contains a selected point, a contradiction.

For (4), split $j$ by residue class modulo $q$. Within a class, $My-b^\top j/q$ has fixed fractional part and varies over an interval of length at most $2(k-1)B+1$. It lies in $[-2kM,2kM]$. Thus some list determined by $q,b$, the class and this value contains a fixed positive fraction of the grid as selected positions. There are only $O(M)$ such lists in total. On each, $y$ is affine in $u$, so evaluation is a linear image of the horizontal monomials. The horizontal version of the same limit argument gives a fixed-radius ball in a bounded box in the truncated cone for every fixed positive fraction of the grid for sufficiently large $M$. Use the image of a constant mesh separately on each list. For bounded $M$ take the sample. This proves both assertions.

## 7. Local piercing by linear algebra

For $L>0$ put
$$
      T_{p,L}F=F(X,p^\top X+L Y),\qquad V(p,L)=T_{p,L}V .
$$
We have $T_{q,l}T_{p,L}=T_{p+Lq,Ll}$. The truncated cone of the normalized samples in Section 6 maps to the original one under $T_{p,\eta}^*$. Write $P_0,P_{\le1}$ for orthogonal projections to monomials with $Y$ degree zero and at most one. For any $n$-space $W$ put
$$
         s_j(W)=\sigma_j(P_0|_W),\qquad
         g(W)=\sigma_n(P_{\le1}|_W).
$$
Take singular values in decreasing order, padded by zeros to the dimension of the domain.

**Lemma 5.** Suppose $\eta\le L\le1$ and $W=V(p_*,L)$ satisfies $g(W),s_j(W)\ge a>0$. For sufficiently small fixed $c>0$ the nonexceptional parameters with $\|p-p_*\|\le cL$ cost $O((L/\eta)^{n-j})$ points. All constants can depend on $k,H,\delta',a$. A parameter ball of radius $\eta$ costs a constant without any singular value hypotheses.

Work in $W^*$ before mapping back to $V^*$ by the dual of $T_{p_*,L}|_V$. Set $q=(p-p_*)/L$, $\lambda=\eta/L$ and $B=T_{q,\lambda}|_W$. The desired sets contain the images under $B^*$ of the balls from Section 6. Let $J\subseteq W$ be a leading $j$-dimensional right singular space for $P_0|_W$. The operator $T_{q,1}$ is uniformly close to the identity for small $q$, after which height layer $i$ is multiplied by $\lambda^i$. It follows that
$$
        \|Bv\|\ge(a/2)\|v\|\quad(v\in J),\qquad
        \|Bv\|\ge(a\lambda/2)\|v\|\quad(v\in W).
$$
In addition $\|B\|$ is uniformly bounded.

Identify $W$ with $W^*$. Move each image center to a sufficiently fine constant mesh in its $J$ coordinates by moving its preimage at most $\rho/4$. This is possible since $P_J B^*=(B|_J)^*$ has a right inverse of norm at most $2/a$. A remaining preimage ball of radius $\rho/2$ maps onto a set containing a ball of radius $\rho a\lambda/4$ about the new center. A mesh at this last radius in the $n-j$ complementary directions suffices. Both meshes cover fixed bounded boxes and are common to all the parameters in the ball. At $L=\eta$ and $\|q\|\le1$, the inverse of $T_{q,1}$ is uniformly bounded, giving the unconditional constant cost.

## 8. Covering bad parameter sets

We use the basic semialgebraic facts of smooth cell decomposition, dimension under projection, and the strict dimension drop from a nonempty set $A$ to $\overline A\setminus A$. See [Starchenko, Proposition 2.24, Theorem 3.6, Claim 3.9 and Theorem 5.10](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf). In any fixed semialgebraic family we can partition each fiber into a uniformly bounded number of graphs over open coordinate domains with uniformly bounded first derivatives, counting points as pieces of dimension zero. Indeed, on each smooth cell choose a maximal absolute coordinate minor on the tangent space. The projection is locally invertible and the tangent graph has entries of magnitude at most one by Cramer's rule. Partition by this choice, put the chosen coordinates first after the parameters and decompose again. The fibers over those coordinates are discrete and semialgebraic, hence finite. The pieces of full cell dimension are graphs, and lower dimensions follow by induction. All choices can be made semialgebraically with parameters first.

In a bounded box this gives a covering bound $O(\lambda^{-b})$ for any member of such a family of dimension at most $b$. For a graph over $b$ coordinates, take cubes of side $\lambda$ meeting the part of its domain at distance greater than $2\sqrt b\,\lambda$ from the complement. Each such cube is inside the domain and has graph of diameter $O(\lambda)$. From any remaining domain point take a shortest segment to the complement. The open segment stays inside the domain, so the graph point lies within $O(\lambda)$ of the lower-dimensional set obtained by taking the closure of the graph and removing the graph. Induct on dimension. All these sets belong fiberwise to fixed semialgebraic families. A constant enlargement of a ball costs a bounded factor in the number of balls.

Put $j_0=n-t$, $a=1/4$. In a fixed bounded closed box $P$, let
$$
 \mathcal B_V(L)=\{p\in P:\min(g(V(p,L)),s_{j_0}(V(p,L)))\le a\}.
$$
These are closed fibers of a fixed semialgebraic family, using orthonormal bases for the subspaces. When increasing a scale $l$ to $L$, the coefficients of height degree $i$ are multiplied by $(L/l)^i$. The ratio of the degree zero layer to all higher layers and the ratio of the first two layers to all higher layers decrease by a factor at least $L/l$ when finite, taking the norms of the respective blocks. By the min-max characterization of $s_{j_0}$ on subspaces of codimension at most $j_0-1$, and the minimum over unit vectors for $g$, both singular values decrease weakly with the scale. If either is at most $a$ at scale $l$, that singular value is at most
$$
                         \frac{a}{\sqrt{1-a^2}}\frac lL             \tag{5}
$$
at scale $L$. In particular the bad sets increase with $L$.

Write $\ell_p=Y-p^\top X$. At scale one the vanishing of $g$ means that a nonzero member of $V$ is divisible by $\ell_p^2$. The vanishing of $s_{j_0}$ means that $\dim V_{\ell_p}\ge t+1$. Consequently, if $V_i\to W$, $p_i\to p$, $L_i\to0$ and $p_i\in\mathcal B_{V_i}(L_i)$, then $[\ell_p]\in E_t(W)$ by (5) and continuity at scale one. The same implication needs only the two singular value conditions, without membership in any specific box.

Write $N_L$ for the minimum number of radius-$L$ balls covering a set. We claim the following uniform local estimate for all centers $p_*$ and $0<L\le s\le1$.
$$
          N_L(\mathcal B_V(2L)\cap\overline B(p_*,s))
                                    \le C(s/L)^t .                 \tag{6}
$$
Indeed, $\dim V=n=d+1\le d_{t+1}$, so by Lemma 3, $\dim E_t(V)\le t$ for all such spaces. Consider first the whole box. A bounded derivative graph of dimension $b>t$ in this bad set cannot have a base ball of radius $s_i$ with $s_i/L_i\to\infty$ along any sequence. Otherwise let $p_i$ be the graph point above the base center. Pass to a subsequence with the same coordinate choice and convergent subspaces $W_i=V_i(p_i,s_i)\to W$. Over every fixed point of the open unit base ball the rescaled graph points $q_i$ stay bounded by the derivative bound along the radius. By
$$
           V_i(p_i+s_i q_i,2L_i)=W_i(q_i,2L_i/s_i)
$$
and (5), every limit point $q$ satisfies $[\ell_q]\in E_t(W)$. This would put a $b$-dimensional ball in a coordinate projection of that locus, a contradiction. The limit $W$ is fixed even though the graph points for different base coordinates may use different subsequences.

Move every graph of dimension greater than $t$ within distance $O(L)$ to its lower-dimensional frontier by the shortest base segments. The frontiers are in the same closed set. Decompose them and repeat at most $k$ times. The whole-box bound $O(L^{-t})$ now follows from the dimension covering estimate. Rescaling at $p_*,s$ by the same composition law and applying the whole-box bound on the unit box gives (6).

## 9. Summing moving graphs across scales

The following lemma applies to any fixed semialgebraic families with the stated metric property. We give its sequential form to allow thresholds among the parameters.

**Lemma 6.** Let $A_\theta(L)\subseteq E_\theta(L)$ be bounded closed fibers of fixed semialgebraic families in a fixed box in $\mathbb R^k$, $0<L\le1$. Assume $E_\theta(L)$ increases with $L$ and satisfies (6) in place of $\mathcal B_V(2L)$ for $1\le t<k$. Suppose along a sequence of parameters
$$
              \sum_{L=1,1/2,1/4,\ldots} L^t N_L(A_{\theta_i}(L))
                                      \longrightarrow\infty .
$$
Then on a subsequence there are $L_i\to0$, $l_i/L_i\to0$ and $p_i\in A_{\theta_i}(L_i)$ such that for some fixed coordinate projection $\Pi$ onto $t$ coordinates and some fixed $D_0<\infty$,
$$
         B_t(0,1)\subseteq
         \Pi\left(\frac{E_{\theta_i}(l_i)-p_i}{L_i}
                                    \cap B_k(0,D_0)\right).         \tag{7}
$$

Use the graph decompositions in Section 8 for the $A$ sets, with $\theta,L$ first and functions continuous on their parameter and base cells. A graph of dimension $b>t$ has base inradius $O(L)$ by the metric assumption. A base ball of radius $s'$ maps into a ball of comparable radius, but needs at least $(s'/L)^b$ balls by projection. Cap $s'$ at a small fixed constant in applying (6). Move high-dimensional graphs within $O(L)$ to their frontiers and iterate using closedness of $A$. Graphs of dimension less than $t$ cost $O(L^{1-t})$, summable with the weight $L^t$.

For each remaining graph $f_{\theta,L}$ on an open base domain $D_{\theta,L}\subseteq\mathbb R^t$ suppress $\theta$ and write $D_L^-$ for points at distance at least $\sqrt L$ from the complement of $D_L$. With volume in the base,
$$
           L^t N_L(\operatorname{graph} f_L)
                              \le C_1\big(\sqrt L+|D_L^-|\big).     \tag{8}
$$
The part within base distance $2\sqrt t\,L$ of the complement lies within $O(L)$ of the lower-dimensional graph frontier. Cover the rest by cubes of side $L$ lying in the domain. Their graphs have diameter $O(L)$. Cubes not contained in $D_L^-$ are within $O(\sqrt L)$ of the base boundary, a uniformly semialgebraic set of dimension at most $t-1$. The dimension covering estimate at radius $\sqrt L$ bounds this neighborhood volume by $O(\sqrt L)$. Disjoint cube interiors give (8).

Fix $\theta,x$ and any interval $I\subseteq[s/2,s]$ where $x\in D_L^-$ throughout. For small $s$ we have
$$
                       \operatorname{diam}\{f_L(x):L\in I\}
                                                    \le C_2 s.     \tag{9}
$$
No derivative bound in the scale variable is assumed. Otherwise, for a large fixed $A_0$, take a continuous subpath ending when displacement first reaches $A_0s$. Some height coordinate changes by at least $A_0s/\sqrt k$. The base ball of radius $\gamma A_0s$ about $x$ stays in every domain along the subpath since $\gamma A_0s<\sqrt{s/2}$ for sufficiently small $s$. Choose $\gamma>0$ fixed so that the bounded base derivatives keep each of the two endpoint heights within $A_0s/(8\sqrt k)$ of its value at $x$. By continuity in $L$, projection onto the base and this extra coordinate contains a common cylinder of base radius $\gamma A_0s$ and height at least $A_0s/(2\sqrt k)$. The relevant points stay within a ball of radius $O(A_0s)$ and belong to $E_\theta(s)$ by nesting. The projection thus requires $\Omega(A_0^{t+1})$ balls of radius $s$, contrary to (6) for large fixed $A_0$.

By (8) along a subsequence one graph family has divergent sums of interior base volumes. Integration over the fixed box gives base points $x_i$ in unboundedly many dyadic interiors. For fixed $\theta_i,x_i$ the real scales with $x_i\in D_L^-$ form uniformly boundedly many intervals and points by semialgebraicity. Choose an interval containing arbitrarily many dyadic scales. Taking $L_i$ about halfway down this list and $l_i$ halfway through the remaining smaller scales gives $L_i\to0$, $l_i/L_i\to0$ and $l_i\ge L_i^2$. One may truncate intervals extending to zero first.

Summing (9) over consecutive bands from $L_i$ to $l_i$ puts the two graph points at distance $O(L_i)$. At the smaller scale the domain contains the open ball of radius $L_i$ about $x_i$ since $\sqrt{l_i}\ge L_i$. The entire graph over that ball stays within a fixed multiple of $L_i$ of the point at the larger scale by the base derivative bound. This proves (7) and Lemma 6.

## 10. Completing the upper bound

Use $P=[0,1]^k$. Start at scale one and halve down to the last $L\ge\eta$. For every nonexceptional row of Section 6 take the first scale where $g,s_{j_0}$ both exceed $a$. Finest failures cost $O(M^t)$ by (6) and the unconditional part of Lemma 5. The first scale costs $O(M^t)$ directly. On each later successful scale the relevant parameters are in $E_V(L)=\mathcal B_V(2L)$. Cover by $O(L^{-t})$ balls of small constant times $L$ by (6), subdividing a bounded number of times and recentering on the relevant part. Lemma 5 with $j=j_0$ costs $O((L/\eta)^t)$ per ball. This gives the upper bound $O(M^t\log M)$, as needed for $d=d_{t+1}-1$.

Assume now $n\le d_{t+1}-1$. For $0<b<a$ take the closed subfamily
$$
 A_{V,b}(L)=\{p\in E_V(L):g(V(p,L)),s_{j_0}(V(p,L))\ge a,\
                                 s_{j_0+1}(V(p,L))\le b\}.
$$
There is a fixed $b>0$ for which
$$
                   \sup_V\sum_{L=1,1/2,\ldots}
                                 L^t N_L(A_{V,b}(L))<\infty .      \tag{10}
$$
Otherwise choose $b_i\to0$ and $V_i$ with sums tending to infinity. Apply Lemma 6 with parameters $(V_i,b_i)$. At the resulting points and scales take a subsequential limit $W_i=V_i(p_i,L_i)\to W$. By construction,
$$
                   g(W),s_{j_0}(W)\ge a,\qquad s_{j_0+1}(W)=0.
$$
Thus $[Y]\notin E_t(W)$ and $\dim W_Y=t$. For each base point in (7) take bounded preimages $q_i$. We have $p_i+L_i q_i\in E_{V_i}(l_i)$ and
$$
                  V_i(p_i+L_i q_i,2l_i)=W_i(q_i,2l_i/L_i).
$$
The relative scales tend to zero. By (5), every limit point $q$ satisfies $[\ell_q]\in E_t(W)$. The projection in (7) gives $\dim E_t(W)\ge t$. Lemma 4 now forces $\dim W\ge d_{t+1}$, a contradiction proving (10).

On the part in (10), use Lemma 5 with $j=j_0$ for a total cost $O(M^t)$. On the other successes use $j=j_0+1$ and the fixed threshold $b$. The total cost there is
$$
             O\left(\sum_{L\ge\eta} L^{-t}(L/\eta)^{t-1}\right)
                                       =O(M^t)
$$
over dyadic scales. Combining the pieces and applying Section 6 proves Theorem 1.

The constants may depend on degree and number of pieces. The theorem imposes no upper bound of this order on all heavy subset hulls of the image sample. Its upper bound concerns precisely the tests selected by rounded hyperplanes at fixed density.
