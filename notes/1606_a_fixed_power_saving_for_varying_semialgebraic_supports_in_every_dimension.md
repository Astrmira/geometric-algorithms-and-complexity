# 1606　任意维数逐目标更换半代数支撑，都能把多付的一次幂严格降下来

2026-12-25 UTC · 手册第 2 问 · [原来的多一次幂](1603_a_common_projection_and_a_bound_one_power_above_the_individual_support_dimension.md#main) · [局部剩余矩与分块](1605_a_transfer_from_partition_crossings_and_local_residual_moments_to_hull_transversals.md#main) · [曲线情形](1601_a_uniform_sub_five_thirds_bound_when_each_heavy_sublist_lies_on_its_own_curve.md#main) · [English proof](#english)

<a id="main"></a>
## 1　所有固定的半代数格式

给 $d>e\ge1$ 和格式上限 $D$。任意 $\mathbb R^d$ 有限概率点表，每一份质量至少 $1/R$ 的子集，若各自包含在一个维数至多 $e$、格式至多 $D$ 的半代数集里，取其凸包作测试。允许每次独立选择支撑。

**定理。** 存在 $\delta=\delta(d,e,D)>0$，这些凸包可用 $O_{d,e,D}(R^{e+1-\delta})$ 个点同时刺中。

对 $e\ge2$，若已给出次数至多 $B$、维数至多 $e$ 的复代数支撑，令 $k=\binom{e+1+B}{B}-2$。上界为
$$
                 R^{e+1-e/k}\exp(O(\sqrt{\log(2R)})).
$$
任意有界格式半代数集对有限输入都可分成常数份并放到此类代数支撑中，$B$ 会变大。例子是任意固定高维中可随重子表变动的二次曲面，指定复维数二、次数二时 $k=8$，主幂至多 $11/4$。仿射支撑可直接用第 1604 篇更精细的结论。

## 2　用同一份投影做两件事

将所有需要的维数 $e$ 的不可约分支同时投影到 $e+1$ 维，避开额外标号、保持不同分支的像不重合。每个像是不可约超曲面。按像方程的实际次数分组，用投影坐标分块，再用其全部非常数单项式作特征。行内任何真仿射子空间再给出一条独立方程，它在该行上不能恒成立。因此它在原输入中只留下至多 $e-1$ 维的支撑。这一维的下降，正好允许第 1605 篇把剩余质量跨块加总。

<a id="english"></a>
# A fixed power saving for varying semialgebraic supports in every dimension

**Abstract.** Every heavy sublist may lie on its own bounded-complexity semialgebraic support of dimension at most $e$. We save a fixed power over $e+1$ in all fixed ambient dimensions. For algebraic supports the saving is expressed in terms of degree and support dimension. A common projection is used both to partition the labels and to represent their traces by flats in a monomial space.

## 1. Result

Fix integers $d>e\ge1$. Consider a finite probability distribution in $\mathbb R^d$ and test the convex hulls of subsets of mass at least $1/R$, each contained in some semialgebraic set of dimension at most $e$ given by a Boolean combination of at most $D$ polynomial sign tests of degrees at most $D$.

**Theorem 1.** There is a $\delta=\delta(d,e,D)>0$ for which these tests have a common transversal of size $O_{d,e,D}(R^{e+1-\delta})$.

For $e\ge2$ suppose each support is the real locus of an affine complex algebraic set of dimension at most $e$ and cumulative degree at most $B$. Define
$$
                 k_B=\binom{e+1+B}B-2 .
$$
Then one may use
$$
             R^{e+1-e/k_B}\exp(O_{d,e,B}(\sqrt{\log(2R)}))         \tag{1}
$$
points. The statement for semialgebraic sets follows with a degree bound depending on $d,e,D$. The case $e=1$ is covered more sharply by [Note 1601](1601_a_uniform_sub_five_thirds_bound_when_each_heavy_sublist_lies_on_its_own_curve.md#english).

## 2. Degree and a simultaneous projection

We give details of the algebraic reductions. Use complex Zariski closures and the sum of degrees of the irreducible components, of any dimension. The cumulative Bézout inequality bounds the degree of an intersection by the product of the degrees. See, for example, [Section 2.1, inequality (1)](https://arxiv.org/pdf/1307.1633#page=3). Passing to affine parts can only discard components. A linear projection followed by closure does not increase degree. For an irreducible component, intersect the image closure with general affine hyperplanes down to points. These points lie in the image on the open set of typical fiber dimension. Pull the hyperplanes back and slice those fibers further by general hyperplanes to obtain at least one point over each. The resulting number of isolated points is bounded by the original degree. Summing gives the assertion for a union.

For finitely many distinct irreducible affine varieties $V_i$ of dimension exactly $e$, there is a real linear projection $\pi$ to $\mathbb C^{e+1}$ which is injective on the finite label set and satisfies the following:

* The images are closed irreducible hypersurfaces of degree at most the respective input degrees.
* They are distinct, and $\pi x\in\pi V_i$ at any input point implies $x\in V_i$.

Indeed take the projective map given by the homogenizing coordinate and $e+1$ linear forms. Its center may be chosen disjoint from all the projective closures, since their loci at infinity have dimension at most $e-1$. The maps on these closures are morphisms with closed images. A fiber is finite: within the linear space mapping to an image point the center is a hyperplane, which any positive-dimensional projective fiber would meet. If the center is empty the map is already injective. This proves dimension preservation. A finite image point has only affine preimages.

For a prescribed $x\notin V_i$ the incidence of matrices $\pi$ and $y\in V_i$ with $\pi(y-x)=0$ has dimension at most $(e+1)d-1$, by solving for one column. Avoid the closure of its projection to the matrix coordinate. Use this also for a chosen affine point of each $V_j\setminus V_i$ for $j\ne i$. There are only finitely many exclusions, and the real matrices are Zariski dense. This proves the claims.

We also use that a complex algebraic set of bounded degree in fixed dimension admits a bounded number of defining equations of bounded degree, set-theoretically. For an irreducible component and each point outside it, apply the preceding projection argument with the component's dimension in place of $e$. Pull back the equation of the image hypersurface to separate that point. These polynomials have degree at most the degree of the component. A basis of their linear span suffices for all points outside the component. Take the union over components, using real and imaginary parts on the real locus. The real dimension of that locus is at most the complex dimension: a coordinate projection with real interior would be Zariski dense in the corresponding complex coordinate space, which bounds the possible dimension by that of the complex variety.

## 3. Using two spaces of coordinates

We need only finitely many supports since the input is finite. Break each algebraic support into at most $B$ components, decreasing the required mass by a factor $B$. Components of dimension below $e$ are covered by [Note 1603, Theorem 3](1603_a_common_projection_and_a_bound_one_power_above_the_individual_support_dimension.md#english) with support dimension $e-1$, costing $O(R^e\log^C(2R))$. The real locus of a component not invariant under conjugation lies in its intersection with the distinct conjugate, also of smaller dimension and bounded degree. Remove duplicates among the remaining components.

Choose the simultaneous projection of Section 2. Group the components by the actual degree $j$ of the projected hypersurfaces. In a group the irreducible defining equations $Q_i$ can be taken real since their zero sets are conjugation invariant. Use $\pi x$ as the code. Polynomial sign partitioning in $e+1$ variables, as in [Note 1523, Section 1](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english), gives parts of size at most $\lceil C N/v^{e+1}\rceil$ and at most $C v^e$ mixed parts per row. When $v^{e+1}>N$ use singletons. The projections preserve the required traces exactly.

Use all nonconstant monomials of degrees at most $j$ on these codes as features, in dimension $k_j+1$. The full trace of each component is now cut out by its own $k_j$-flat, the hyperplane corresponding to $Q_i=0$. They are distinct and features are injective on the labels. The row cost at parameter $t$ is $O(t^e\log^C(2t))$ by Note 1603, Lemma 2, since the points of this row lie on one fixed support.

A proper affine subflat of this row satisfies an additional equation corresponding to a polynomial $T$ of degree at most $j$ independent of $Q_i$. It cannot vanish on the entire projected hypersurface: its prime ideal is generated by $Q_i$, whose degree is exactly $j$. Pulling back shows that the extra equation cuts a proper algebraic subset on the original component. Its dimension is at most $e-1$ and its degree is bounded by Bézout. Therefore all such restrictions together have cost $O(t^e\log^C(2t))$ by Note 1603, Theorem 3. The choice of the actual degree in each group matters here.

Apply [Note 1605, Theorem 1](1605_a_transfer_from_partition_crossings_and_local_residual_moments_to_hull_transversals.md#english) with $k=k_j\ge e$ and $b=e$. It gives (1) for this group since $k_j\le k_B$. Summing over the bounded number of groups and adjusting the mass by the bounded factor proves the algebraic assertion.

## 4. From semialgebraic to algebraic supports

For each witness $V$ choose a linear map $T$ to $\mathbb R^e$ whose fibers in $V$ at the relevant labels are finite, as in [Note 1592](1592_weak_nets_when_each_target_has_its_own_low_dimensional_semialgebraic_support.md#english). For each physical coordinate $X_i$ eliminate the other variables in the relation $u=TX$, $X\in V$ to obtain a bounded-complexity formula in $(u,X_i)$. At a required label choose one of its test polynomials $P_i(u,X_i)$ vanishing there and nonzero as a univariate polynomial at this $u$. Such a polynomial exists by finiteness of the coordinate fiber and local constancy of nonvanishing signs. Choose a coefficient $c_i(u)$ nonzero there. There are boundedly many choices of all these polynomials and coefficients.

For each choice form the complex affine algebraic set in $(u,X,z)$ given by
$$
          u=TX,\qquad P_i(u,X_i)=0\ (1\le i\le d),\qquad
                               z\prod_i c_i(u)=1.
$$
The last equation ensures that all coordinate equations remain nonzero over every occurring $u$. On each component all $X_i$ are algebraic over the field of the $u$-coordinates and $z$ is determined. Thus the dimension is at most $e$. Iterated Bézout gives bounded cumulative degree. The closure of the projection to $X$ has the same upper bounds on dimension and degree. The union over the boundedly many choices covers all required labels of $V$. Applying (1) with this new bound $B(d,e,D)$ proves the semialgebraic assertion, for example with $\delta=e/(2k_B)$ when $e\ge2$. $\square$

The exponent in (1) is a sufficient bound. A single quadratic image from $e$ parameters can already force $\Omega(R^e)$ in sufficiently large physical dimension by Note 1523. The theorem leaves the gap between $e$ and $e+1-e/k_B$ for the general moving-support class.
