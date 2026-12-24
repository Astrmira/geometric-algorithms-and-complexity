# 1290　取整超平面的任意仿射投影，最坏横截数与对数增益的逆定理

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [完整矩与平方损失](1280_rounded_hyperplanes_and_the_dimension_of_weak_net_lower_bounds.md#english) · [完整英文证明](#english)

<a id="main"></a>

## 结论及适用范围

令 $d_i=i(i+3)/2-1$，$R=1/\varepsilon$。之前用 $k-1$ 个横坐标的取整超平面，在 $d_k$ 维得到一般凸集弱网下界 $\Omega(R^k)$。把这些点任意线性混合后投到更低维，原来的测试还能保留多大的下界？答案由下文定理 1 给出。

* 对于固定 $k$，取 $t=\max\{i\le k:d_i\le d\}$。投影到 $d$ 维，指定测试的最坏横截数是 $\Theta(M^t)$，唯独 $t<k$ 且 $d=d_{t+1}-1$ 时是 $\Theta(M^t\log M)$。上界允许投影随网格分辨率 $M$ 而变。固定投影能否获得这个对数，还由缺少哪个平方以及参数空间在边界处的方向决定。这里测试取每个取整图上任意固定正比例点的凸包。
* 取 $M$ 为 $R$ 的一个固定小常数倍，得到七、十二、十八维一般凸集弱网下界 $\Omega(R^2\log R)$、$\Omega(R^3\log R)$、$\Omega(R^4\log R)$。也可把样本放到一个球面上并要求一般位置。**上界只对上述测试成立。** 即使保持原点集，允许测试为所有重子集的凸包也超出定理范围。

中文分步推导见[新增对数](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#main)、[取整直线](1282_a_uniform_tetrahedron_or_a_bounded_denominator_for_every_dense_rounded_line.md#main)、[斜率倍增分档](1283_one_linear_cost_per_occupied_dyadic_band_is_sharp_for_the_missing_square_lift.md#main)、[降秩集合](1284_a_rank_locus_for_spaces_of_affine_gradients_and_its_equality_case.md#bound)、[一致覆盖](1285_uniform_linear_scale_coverings_of_the_small_singular_value_sets.md#main)、[重子表归一化](1286_uniform_thickness_of_normalized_moment_hulls_for_every_dense_sublist_of_a_rounded_graph.md#main)、[局部刺穿](1287_a_local_piercing_bound_from_the_singular_values_of_the_lost_moments.md#local)、[分类](1288_the_exact_dimension_law_for_all_affine_projections_of_rounded_hyperplane_tests.md#main)及[固定投影的充要条件](1289_which_fixed_projections_gain_a_logarithm_an_inverse_theorem_including_boundary_slopes.md#main)。另有[小规模精确计算](../experiments/handbook_20261223/projected_moments.py)。

<a id="english"></a>

# Piercing affine projections of rounded hyperplanes

**Abstract.** We determine the worst piercing number of the convex hulls of dense parts of rounded hyperplanes after arbitrary affine projections of their first and second moments, with the squared height omitted. In target dimension $d$ the answer increases by a full power of the mesh resolution at each of the dimensions $4,8,13,19,\ldots$ and by a logarithm one dimension before each increase. We characterize the fixed projections that attain the logarithm. This gives new lower bounds for weak nets for arbitrary convex sets in the latter dimensions. The upper bounds concern only the specified hulls.

## 1. Statements

Write $[m]_0=\{0,\ldots,m-1\}$. Fix integers $k\ge2$, $d\ge1$ and a density $0<\delta<1$. At resolution $M\ge2$ set $\eta=1/M$. Use all positions
$$
    j\in[M]_0^{k-1},\quad u=(1,j/M),\qquad y\in[kM]_0/M.
$$
The lift consists of the moments
$$
                     S=uu^\top,\qquad v=uy.
$$
Use indices starting at zero. The containing affine space $S=S^\top$, $S_{00}=1$ has dimension $d_k$ in the notation
$$
                d_i=i(i+3)/2-1,\qquad t=\max\{i\le k:d_i\le d\}.
$$
Choose any affine map $\pi$ to $\mathbb R^d$. Each $p$ in the cube $P=[0,1]^k$ specifies the row
$$
                 y=\eta\lfloor M p^\top u\rfloor.                 \tag{1}
$$
A test is the convex hull of the $\pi(S,v)$ at any set of at least $\delta M^{k-1}$ positions of one row. We count positions before projection, allowing coincident images. Write $\tau_\pi(M)$ for the least number of points anywhere in $\mathbb R^d$ meeting all tests. The same results hold for just the rows indexed by $[M]_0^k/M$.

**Theorem 1.** With constants depending only on $k,\delta$,
$$
 \sup_\pi\tau_\pi(M)=
 \begin{cases}
   \Theta(M^t\log M),&t<k,\ d=d_{t+1}-1,\\
   \Theta(M^t),&\text{otherwise}.
 \end{cases}                                                     \tag{2}
$$
The map may depend on $M$. The same orders hold when maps must have maximal rank and be injective on the full finite sample.

**Theorem 2.** Fix $\pi$ in the normalized coordinates above. Suppose $t<k$, $d=d_{t+1}-1$, and put $r=k-t$. The estimate $\tau_\pi(M)=O_\pi(M^t)$ fails exactly under the following three conditions together. In that event $\tau_\pi(M)=\Theta_\pi(M^t\log M)$.

1. For orthogonal spaces $T,J\subset\mathbb R^k$ of dimensions $t,r-1$, with $e_0\in T$, and some $p_*$, the kernel of the linear part is
$$
       K=\{(H,h): H=H^\top,\ H(T)\subseteq J,\ h-Hp_*\in J\}.   \tag{3}
$$
2. The section $F=(p_*+T)\cap P$ has dimension $t$.
3. At a relative interior point $q$ of $F$ one of the two unit directions $w$ in $T^\perp\cap J^\perp$ satisfies $q+\epsilon w\in P$ for all sufficiently small $\epsilon>0$.

Condition 3 allows tangency and is independent of the relative interior point. In coordinates with $T$ first, then $w$, then $J$, (3) means that we retain the second moments on $T\oplus\mathbb Rw$ except for the square along $w$, and the products of those coordinates with $y-p_*^\top u$.

**Corollary 3.** For fixed $t\ge1$ and $d\ge d_{t+1}-1$, weak $1/R$-nets for arbitrary convex sets in $\mathbb R^d$ can require $\Omega_t(R^t\log R)$ points. For $t\ge2$ we can require that the input lie on one sphere in general position. The first three such dimensions for $t\ge2$ are $7,12,18$.

We first prove the upper bounds, including the necessity in Theorem 2. The lower bounds use a common marking argument in Sections 7 and 8. Section 9 gives the transfer to weak nets.

## 2. Uniform thickness at the rounding scale

All norms use the Euclidean and Frobenius inner products. By a ball in moment coordinates we mean a ball relative to the indicated affine space. There are $B\ge1$, $\rho>0$ depending only on $k,\delta$ with the following property. Except when
$$
 \exists\,q\in\{1,\ldots,B\},\quad b\in\{0,\ldots,q\}^{k-1},\qquad
          \max_{1\le i<k}|qMp_i-Mb_i|\le B,                     \tag{4}
$$
every test before projection contains a ball of radius $\rho$ after the affine change
$$
                  (S,v)\longmapsto (S,(v-Sp)/\eta).              \tag{5}
$$
All the exceptional tests together can be hit by $O_{k,\delta}(M)$ points even before projection.

To prove the ball assertion, suppose there are counterexamples with $B\to\infty$ and $\rho\to0$. Then $M\to\infty$. For each fixed nonzero integer $h$, the maximum over $i\ge1$ of $\operatorname{dist}(hMp_i,M\mathbb Z)$ tends to infinity. On any rectangular box of positions the sum of $\exp(2\pi\mathrm i h M p^\top u)$ divided by $M^{k-1}$ tends to zero. Indeed, in a maximizing coordinate the geometric series divided by $M$ is bounded in absolute value by the reciprocal of twice that distance. Approximation by trigonometric polynomials on fixed boxes now gives joint equidistribution of $j/M$ and $e=(y-p^\top u)/\eta$ in $[0,1]^{k-1}\times[-1,0]$. Cutting the circle at zero changes no limiting mass.

Give every selected position mass $M^{-(k-1)}$. A subsequential weak limit has mass at least $\delta$ and is dominated by volume. Under (5) the monomials in $(uu^\top,ue)$, including the constant and removing duplicates, are distinct. A nonzero polynomial has zero set of volume zero. Thus the image of the limit spans the affine space in (5). Choose an affine basis in its support. By continuity of barycentric coordinates, small open neighborhoods of its members have the property that any simplex with one vertex in each contains a common positive-radius ball. Eventually each neighborhood contains a selected point, a contradiction.

For (4), split $j$ into residue classes modulo $q$. On each class the number $My-b^\top j/q$ has a fixed fractional part and varies over an interval of length at most $2(k-1)B+1$. It lies in $[-2kM,2kM]$. Thus each test includes a fixed positive fraction of all positions on one of $O_{k,\delta}(M)$ lists given by $q,b$, the class, and this number. On each list $y$ is affine in $u$, so $(S,v)$ is a linear image of $S$. Every fixed positive fraction of the grid has an $S$-hull containing a fixed-radius ball for large $M$, by the same limit argument using just the horizontal monomials. A constant mesh on a bounded box, mapped separately for each list, suffices. For bounded $M$ take the whole finite sample. This proves both assertions.

## 3. The dimension of the rank locus

Let $\mathcal H_k$ be the difference space of the moment coordinates, consisting of $(H,h)$ with $H=H^\top$, $H_{00}=0$, $h\in\mathbb R^k$. For a subspace $K$ of $\mathcal H_k$ put
$$
           W_p:K\to\mathbb R^k,\qquad W_p(H,h)=h-Hp .
$$
Suppose $1\le r<k$, $t=k-r$ and
$$
                 \dim K\ge d_k-d_{t+1}+1.                        \tag{6}
$$
Then $Z=\{p:\operatorname{rank} W_p<r\}$ has dimension at most $t$, strictly less if (6) is strict. If $\dim Z=t$, the space $K$ has form (3), with equality in (6), and $Z=p_*+T$.

Indeed, if $\dim Z\ge m$, choose a smooth $m$-dimensional piece with constant rank $j<r$ and tangent space $T$ at $p_*$. Such pieces exist by semialgebraic cell decomposition. Put $J=\operatorname{im} W_{p_*}$. Each $(H,h)$ in the kernel at $p_*$ has $h=Hp_*$ and $H(T)\subseteq J$. For the latter assertion divide $h-Hp$ along a curve by its curve parameter. The image spaces vary continuously at constant rank, as seen by fixing $j$ independent images locally. The restriction $H|_T$ has at most $mj$ free coordinates. Two symmetric extensions differ by a symmetric block on $T^\perp$. Thus
$$
             \dim K\le (m+1)j+(k-m)(k-m+1)/2 .                   \tag{7}
$$
At $m=t+1$ and $m=t$ the respective maxima are $d_k-d_{t+1}$ and $d_k-d_{t+1}+1$.

When $\dim Z=t$, equality holds throughout for $m=t$. Thus $j=r-1$, every map $T\to J$ is possible as a restriction, and the whole symmetric block on $T^\perp$ is free already in the kernel at $p_*$. Taking the orthogonal projector onto $T^\perp$ gives $e_0\in T$ since $H_{00}=0$. Varying $He_0$ gives $e_0\perp J$. If $t\ge2$, for any nonzero $a\in T$ choose a nonzero orthogonal $b\in T$ and prescribe $Ha=0$, $Hb$ arbitrary in $J$. Symmetry gives $a\perp J$. Hence $T\perp J$ in every case.

For $p$ outside $p_*+T$ the free symmetric block already gives an image of dimension at least $r$. Hence $Z\subseteq p_*+T$, and the smooth piece contains a relatively open neighborhood in that affine space. At every other point of this neighborhood the arbitrary restrictions give an image containing $J$, so the rank forces equality. For every $(H,h)\in K$ the affine vector $h-Hp$ therefore lies in $J$ on all of $p_*+T$. This proves $Z=p_*+T$ and the inclusion in (3). Counting free entries gives equality of the spaces. Conversely (3) has the stated dimension and rank locus by the same calculation. Restrict $S$ to $J^\perp=T\oplus\mathbb R w$, omit the $ww$ entry, and retain $P_{J^\perp}(v-Sp_*)$. This map has exactly kernel (3), proving the coordinate description after Theorem 2.

## 4. A scale-uniform covering estimate

Let $\sigma(p)$ be the $r$-th largest singular value of $W_p$, padded by zeros. Set $u_*=t$, or $u_*=t-1$ if (6) is strict. For any fixed bounded closed box $P$ and $0<\lambda\le L\le1$, the set
$$
       \{p\in P\cap\overline B(a,L):\sigma(p)\le\lambda\}
                                                                    \tag{8}
$$
has a cover by $O_{k,P}((L/\lambda)^{u_*})$ balls of radius $\lambda$, uniformly in $K$ and $a$. We give the details because the uniformity in the subspace is important.

We use the basic semialgebraic facts of smooth cell decomposition, dimension under projection, and the strict dimension drop from a nonempty set $A$ to $\overline A\setminus A$. See [Starchenko, Proposition 2.24, Theorem 3.6, Claim 3.9 and Theorem 5.10](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf). In any fixed semialgebraic family we can partition each fiber into a uniformly bounded number of graphs over open coordinate domains with uniformly bounded first derivatives, counting points as pieces of dimension zero. Indeed, on each smooth cell choose a maximal absolute coordinate minor on the tangent space. The projection is locally invertible and the tangent graph has entries of magnitude at most one by Cramer's rule. Partition by this choice, put the chosen coordinates first after the parameters and decompose again. The fibers over those coordinates are discrete and semialgebraic, hence finite. The pieces of full cell dimension are graphs, and lower dimensions follow by induction. All choices can be made semialgebraically with parameters first.

In a bounded box this gives a covering bound $O(\lambda^{-b})$ for any member of such a family of dimension at most $b$. For a graph over $b$ coordinates, take cubes of side $\lambda$ meeting the part of its domain at distance greater than $2\sqrt b\,\lambda$ from the complement. Each such cube is inside the domain and has graph of diameter $O(\lambda)$. From any remaining domain point take a shortest segment to the complement. The open segment stays inside the domain, so the graph point lies within $O(\lambda)$ of the lower-dimensional set obtained by taking the closure of the graph and removing the graph. Induct on dimension. All these sets belong fiberwise to fixed semialgebraic families. A constant enlargement of a ball costs a bounded factor in the number of balls.

Consider first the small singular value set on the whole box, a closed semialgebraic family with an orthonormal basis of $K$ among the parameters. No graph of dimension $b>u_*$ in the preceding decomposition can have a domain ball of radius $l$ with $l/\lambda$ arbitrarily large. Otherwise along such a sequence let $p_0$ be the point above its center and use the rescaling
$$
        A(H,h)=(H,(h-Hp_0)/l),\qquad \widetilde K=A K.
$$
The inverse $(H,g)\mapsto(H,lg+Hp_0)$ has bounded norm since $p_0,l$ are bounded. With superscripts indicating the domain subspace, we have
$$
 W^{\widetilde K}_q=l^{-1}W^K_{p_0+l q}(A|_K)^{-1},\qquad
 \sigma_r(W^{\widetilde K}_q)\le(C/l)\sigma_r(W^K_{p_0+l q}).       \tag{9}
$$
The inequality follows by approximation with operators of rank below $r$.

Pass to a subsequence with the same coordinate choice and convergent orthonormal bases of the transformed subspaces, of fixed dimension. Over any point in the open unit ball of base coordinates the rescaled graph points stay bounded by the derivative bound along the radius. By (9) every limit point lies in the exact rank locus of the same limiting subspace. The projection of this locus contains a $b$-dimensional ball, contradicting Section 3. The subsequence for the graph points need not be common to the different base points.

All pieces of dimension greater than $u_*$ can now be moved within distance $O(\lambda)$ to their lower-dimensional frontiers by the shortest segments above. The frontiers lie in the same closed set. Apply the same argument to the new families at most $k$ times, then use the dimension covering bound. This gives the whole-box cost $O(\lambda^{-u_*})$. Applying (9) with $p_0=a$, $l=L$ proves (8) by scaling back, since $a$ stays bounded for nonempty intersections. Fixed changes of scale cost bounded factors.

For a fixed $K$ there is a useful improvement. If the exact rank locus in $P$ has dimension below $u_*$, then on the whole box the cost is $O_K(\lambda^{-u_*+\alpha})$ for some $\alpha>0$. For an empty locus use compactness. Otherwise the largest distance $b(\lambda)$ of the small singular value set in $P$ to the exact locus in $P$ is semialgebraic and tends to zero. Its graph is contained in finitely many polynomial zero sets by quantifier elimination and empty interior. Multiply the nonzero polynomials and remove powers of $\lambda$, obtaining $G(\lambda,b)=0$ with $G(0,\cdot)$ nonzero. If its vanishing order at zero is $m$, then $b^m=O(|G(0,b)|)=O(\lambda)$. Cover the exact locus by $O(L^{-(u_*-1)})$ balls of radius $L=C\lambda^\alpha$ with $0<\alpha<1$ sufficiently small. Applying (8) on doubled balls gives the improvement.

## 5. A local piercing bound

Assume (5) contains a ball of radius $\rho$. All such centers have bounded norm. Choose a fixed finite mesh of pairs $(S_*,e_*)$, $(S_*)_{00}=1$, within $\rho/4$ of every possible center. For a pair close to the given center, each $(S_*-H,e_*+\xi)$ with $(H,h)\in K$ of norm at most $\gamma$ and $\|\xi\|\le\gamma$, $\gamma\le\rho/4$, belongs to this ball. Undo (5) and add $(H,h)$ to obtain points in the projected test of the form
$$
             \pi(S_*,S_*p+\eta e_*+W_p(H,h)+\eta\xi).              \tag{10}
$$

For any $1\le j\le k$, assume $\eta\le L\le C_0$ and $\sigma_j(W_{p_0})\ge cL$. Then the projected tests under consideration with $\|p-p_0\|\le c_1L$ need $O((L/\eta)^{k-j})$ points for sufficiently small fixed $c_1>0$. The constants may depend on $c,C_0,k,\delta$. Let $A,U$ be leading right and left singular spaces of dimension $j$ at $p_0$. Since $\|W_p-W_{p_0}\|\le\|p-p_0\|$, the map $P_U W_p|_A$ has inverse norm at most $2/(cL)$ for $c_1<c/2$. Solve for $z\in A$ such that
$$
                  w=S_*(p-p_0)+W_p z\in U^\perp.
$$
We have $\|z\|\le2\|S_*\|c_1/c\le\gamma$. Since $P_{U^\perp}W_{p_0}z=0$, we have $\|w\|\le c_1 L(\|S_*\|+\gamma)$ independently of the largest singular value.

For each mesh pair cover this last ball in $U^\perp$ at radius $\gamma\eta$. Each center $w'$ gives the point $\pi(S_*,S_*p_0+\eta e_*+w')$. Equation (10) proves a hit by taking $\xi=(w'-w)/\eta$ for the nearest center. In a parameter ball of radius $O(\eta)$ only a constant number of points is needed without any singular value condition, by setting $z=0$ and using a mesh in all $k$ dimensions.

## 6. Upper bounds and the boundary of the parameter cube

For $d\ge d_k$ take the full sample. Otherwise $r=k-t\ge1$ and the projection kernel satisfies (6). Pay $O(M)$ for all exceptions by Section 2. By Section 4, the region $\sigma(p)\le\eta$ needs $O(\eta^{-u_*})$ balls of radius $\eta$, each of constant cost by Section 5. Split the remainder into bands $L<\sigma(p)\le2L$, $L=2^i\eta$, $i\ge0$. All scales are bounded above. For each band take $O(L^{-u_*})$ balls of radius $c_1L$ centered on the band by Section 4, subdividing and recentering a bounded number of times. Each costs $O((L/\eta)^t)$ by Section 5. Thus the total cost is bounded by a constant times
$$
                    M+\eta^{-u_*}+\eta^{-t}\sum_L L^{t-u_*}.       \tag{11}
$$
The sum is bounded if $u_*<t$ and costs at most one logarithm otherwise. This proves the upper bound in Theorem 1. For fixed $K$ the last part of Section 4 allows $u_*$ in (11) to be decreased by a positive amount if the rank locus has smaller dimension in the cube. Section 3 now gives the necessity of conditions 1 and 2 in Theorem 2.

Assume these two conditions. Replace $p_*$ in (3) by a relative interior point $q$ of $F$. The active faces at $q$ contain $F$, and their normals annihilate $T$. Thus every displacement $n=P_{T^\perp}(p-q)$ for $p\in P$ belongs to the closed cone $\Gamma$ in $T^\perp$ respecting those faces. The cone is independent of $q$. If neither sign of $w$ lies in $\Gamma$, compactness gives $\|P_J n\|\ge\kappa\|n\|$ for some $\kappa>0$.

For $p-q=x+n$, $x\in T$, $n\ne0$, we construct a right inverse of $W_p$ of norm $O_\pi(1/\|n\|)$. For a target $a\in T$, take the rank-one block $B:J\to T$ given by $B=-a(P_J n)^\top/\|P_J n\|^2$, its transpose, and zeros elsewhere in $H$. Put $h=Hq+B^\top x$. For a target $b\in T^\perp$ use the symmetric operator
$$
       H=-\frac{bn^\top+nb^\top}{\|n\|^2}
                       +\frac{(b^\top n)nn^\top}{\|n\|^4},
       \qquad h=Hq .
$$
These choices belong to (3) and map to $a,b$ respectively. Hence $\sigma_k(W_p)\ge c_\pi\|n\|$.

The tube $\|n\|\le\eta$ has a cover by $O(\eta^{-t})$ parameter balls of radius $\eta$. Each band $L<\|n\|\le2L$ as above has a cover by $O_\pi(L^{-t})$ balls of radius $c_1L$ centered on it, by boundedness in the $t$ tangential directions and thickness $O(L)$ normally. By Section 5 with all $k$ directions each ball costs only a constant. Summation gives $O_\pi(M^t)$, proving the necessity of condition 3.

## 7. The full moments

We detail the complementary width calculation. First retain the full moments on the first $t-1$ horizontal coordinates and set all unused slopes to zero. Each position of this smaller grid is repeated equally often in the large grid. Take all copies of any chosen position. It suffices to treat $k=t$ with the full moments. For $t=1$ take the $M$ different constant rows.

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
                         C_t M^{t-1}/\prod_i(1+\sigma_i).          \tag{12}
$$
Mark every position within $\sqrt{t-1}\,\sigma_i$ of the mean in each eigenvector direction. Every represented support contains a mark by the expectation of the sum of the standardized squares, with constant directions exact. The same unit cube argument bounds the marks on each row by $C_t\prod_i(1+\sigma_i)$. Each piercing point therefore contributes $O_t(M^{t-1})$ marks in total.

On any row at least $(1-\delta)M^{t-1}$ positions must be marked by the piercing set. Otherwise an unmarked dense sublist gives a test missed by all points. Since there are $M^t$ rows, this proves the lower bound $\Omega_{t,\delta}(M^t)$.

## 8. One missing square and the logarithmic gain

Suppose the three conditions in Theorem 2 hold. Choose a feasible $w$ and complete $e_0$ to an orthonormal basis $e_0,v_1,\ldots,v_{t-1}$ of $T$. For sufficiently small fixed $\alpha\in(0,1]$ all parameters
$$
             p'=q+M^{-1}\left(b e_0+\sum_i a_i v_i+c w\right),
             \qquad 0\le b,a_i,c\le\alpha M                         \tag{13}
$$
lie in the cube. Indeed, the active faces constrain only the sign of $w$ and the remaining coordinates have positive slack. Take $b,a_i$ integers, and $c$ a power of two starting at one. Round each coordinate of $p'$ to an allowed grid value within $1/M$. Count with multiplicities even if rows coincide.

Resolve $(0,j)$ into coordinates $X,Z,V'$ along the $v_i$, $w$ and an orthonormal basis of $J$. Set $Y=M(y-q^\top u)$. Section 3 gives exactly the retained coordinates
$$
                   X,Z,Y,XX^\top,XZ,XY,ZY                         \tag{14}
$$
up to affine equivalence and rescaling. The two roundings give
$$
             Y=b+a^\top X/M+cZ/M+e,\qquad |e|\le k+1 .            \tag{15}
$$
For a participating point all representations agree on the means of (14). For fixed $c$, repeating the argument of (12) with $\operatorname{Cov}(X,Y)-c\operatorname{Cov}(X,Z)/M$ gives at most $C_k M^{t-1}/\prod_i(1+\sigma_i)$ choices of $(a,b)$. Here $V=\operatorname{Cov}(X)$ and $V$ has eigenvalues $\sigma_i^2$. The bound is valid also for $t=1$ with the empty product.

The missing variance of $Z$ requires a different count. Use the regularized predictor and residual
$$
 A=(V+I)^{-1}\operatorname{Cov}(X,Z),\qquad
 U=Z-\mathbb E Z-A^\top(X-\mathbb E X).
$$
Then $\operatorname{Cov}(X,U)=A$ and
$$
 S'=\operatorname{Cov}(U,Z)=\mathbb E U^2+\|A\|^2
                           =\operatorname{Var}Z-A^\top(V+I)A .
$$
Though $S'$ may vary, $D'=\operatorname{Cov}(U,Y)$ is fixed. Taking covariance in (15) gives
$$
 |D'-cS'/M|\le(\|a\|/M)\|A\|+(k+1)\sqrt{\mathbb E U^2}
                \le C_k\sqrt{S'} .                                \tag{16}
$$
At the smallest participating $c_0\ge1$ this gives $D'\le C'_k c_0 M$ since $\sqrt{S'}=O_k(M)$. Substituting back into (16) gives
$$
                 \sqrt{S'}\le B_c=C''_k M\sqrt{c_0/c}
$$
at every participating slope. Thus $\sum_c(1+B_c)=O_k(M)$ over the powers of two in use.

Mark positions within $\sqrt t\,\sigma_i$ of the mean along each eigenvector and satisfying $|U|\le\sqrt t\,B_c$. Every represented support contains one by taking the expectation of the sum of standardized squares, scaling the last one by $B_c^2$. Place disjoint unit cubes at the marked original lattice points. In the rotated coordinates their union has widths $O_k(1+\sigma_i)$ along the eigenvectors and $O_k(M)$ along each axis of $J$. Replacing $Z$ by $U$ preserves volume and gives width $O_k(1+B_c)$ because $\|A\|\le B_c$. This last control on the shear explains the use of regularization. The number of marks per row is at most
$$
                   C_k M^{r-1}(1+B_c)\prod_i(1+\sigma_i).
$$
Multiplying by the count of $(a,b)$ and summing over $c$ gives $O_k(M^{k-1})$ marks per point. Each of the $\Omega_\pi(M^t\log M)$ index tuples requires at least $(1-\delta)M^{k-1}$ marks. This proves sufficiency in Theorem 2. The coordinate example with $T$ the first $t$ axes, $w$ the next axis, $J$ the remaining axes and $p_*=0$ meets all three conditions. This finishes the orders in Theorem 1.

For a fixed $M$ there are only finitely many tests, even with real parameters. Any empty intersection of a subfamily remains empty for sufficiently small changes of all the samples. Otherwise a convergent subsequence of common points, which stay bounded, gives an old common point. A single tolerance works for all subfamilies. Thus every new piercing point that hits some tests can be replaced by an old point hitting their originals. The original lift separates labels. A small perturbation of the affine map can avoid all label collisions and achieve maximal rank, since the forbidden maps lie in a finite union of proper algebraic subsets. This proves the last assertion of Theorem 1.

## 9. Weak nets and spherical samples

A weak $1/R$-net must meet the convex hull of each subset containing at least a fraction $1/R$ of an input point set. This is the setting of [Problem 2 in Section 47.6 of the Handbook survey by Mustafa and Varadarajan](https://arxiv.org/pdf/1702.03676#page=21). Use $k=t+1$, $\delta=1/2$ and $M=\lfloor R/(2k)\rfloor$. The coordinate example at the end of Section 8 retains all the first moments. Its $kM^k$ samples are distinct. Each test contains at least $M^{k-1}/2$ of them and hence is heavy. Theorem 2 gives the claimed lower bound. Embedding in a larger affine space does not reduce this piercing requirement.

For $t\ge2$ the retained coordinates include $X$ and the trace $\|X\|^2$ of $XX^\top$, with $X$ nonempty. By a change of coordinates, and padding if needed, write the input as $(X,V,\|X\|^2)$ in the chosen dimension. For $s>0$ put $z=(sX/2,s^2V/2)$ and take unit points
$$
                    P(z)=\frac{(2z,1-\|z\|^2)}{1+\|z\|^2}.
$$
Dividing the first two blocks by $s,s^2$ respectively and taking twice one minus the final coordinate divided by $s^2$ gives
$$
             \frac{(X,V,\|X\|^2+s^2\|V\|^2)}{1+\|z\|^2}.
$$
This is an invertible affine change applied to the unit points. The result tends to the original list for fixed $M$ as $s\to0$. By Section 8 the lower bound persists. We may perturb the unit points still less on the sphere to impose general position, since no nonempty open spherical patch lies in an affine hyperplane. This proves Corollary 3.

The matching upper bound in (2) only prices tests selected by (1). The full family of all heavy subset hulls, even on the same sample, need not have that description.
