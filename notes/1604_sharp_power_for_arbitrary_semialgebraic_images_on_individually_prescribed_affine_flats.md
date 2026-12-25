# 1604　逐个仿射空间指定半代数映射，弱网主幂在维数二起等于参数维数

2026-12-25 UTC · 手册第 2 问 · [富空间的剩余质量矩](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [逐目标支撑](1603_a_common_projection_and_a_bound_one_power_above_the_individual_support_dimension.md#main) · [同一映射的紧主幂](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#main) · [直线的例外](1598_one_translated_quadratic_lift_works_for_every_weighted_point_line_table.md#main) · [English proof](#english)

<a id="main"></a>
## 1　从单张图到任意多张图

在任意维实仿射空间取有限个互异标号点并给概率权。每个标号有固定的 $d$ 维物理像。给任意多张互不相同的 $k$ 维仿射空间 $F$，在每个 $F$ 中指定一批标号。要求这些标号的物理像在 $F$ 的仿射参数上满足一个有界复杂度、有限输出纤维的半代数关系。不同的 $F$ 可用不同关系，允许在同一个关系的不同分支之间选择。只要求同一标号的物理像始终一致。

在任一行内取任意质量至少 $1/R$ 的子集，刺中物理像的凸包。对每个固定 $k\ge2$，一张网的大小至多
$$
                             O(R^k\log^C(2R)).
$$
在 $d\ge\binom{k+2}2-2$ 且允许二次映射时，下界为 $\Omega(R^k)$。上界不依赖源空间的维数或行数。直线 $k=1$ 的对应最坏主幂为 $3/2$，需要至少三维物理空间。

## 2　另一个无对数的结论

若 $k=2$ 且行内函数是仿射的，或行内物理点都落在一张二维平面上，能把上界改为 $O(R^2)$。这项上界不附带匹配下界的声明。对任意二维参数二次映射，确定的是主幂，仍有多对数差距。

<a id="english"></a>
# The sharp power for maps prescribed separately on affine flats

**Abstract.** A different bounded-complexity semialgebraic rule may be prescribed on each of arbitrarily many distinct affine $k$-flats, on designated subsets of the input. Physical images must agree at repeated labels. For $k\ge2$ we obtain a weak-net exponent of $k$, matching the lower bound for one map in sufficiently large target dimension. The source dimension does not enter. We also give a log-free upper bound for planar images on each source plane.

## 1. Model and result

Fix $k\ge2$, a target dimension $d$ and a complexity bound $D$. Let $X$ be a finite set of distinct points in an arbitrary real affine space with probability weights. Assign each label $x$ a point $y_x\in\mathbb R^d$. Each of finitely many distinct affine $k$-flats $F$ designates a subset $E_F\subseteq F\cap X$. In affine coordinates on $F$, require the pairs $(x,y_x)$ for $x\in E_F$ to belong to a semialgebraic relation of complexity at most $D$ with finite fibers over the source coordinates. The relation is allowed to depend on $F$. There is no prescription on unused labels. A test is the hull of the images of any subset of one $E_F$ with mass at least $1/R$.

**Theorem 1.** There is a transversal of size $O_{k,d,D}(R^k\log^C(2R))$ for $R\ge2$, with $C$ depending only on the indicated parameters. For $d\ge\binom{k+2}2-2$ the exponent is attained already by one quadratic map, allowing its fixed complexity. For $k=2$ the upper bound improves to $O_{d,D}(R^2)$ if the designated physical images on each row lie in an affine plane.

The hypothesis specifies at most one designated row per $k$-flat. Subsets of that row may be chosen arbitrarily for the tests. For comparison, the unrestricted number of distinct lines with independent rules has upper exponent $3/2$, attained in target dimension three by [Note 1598](1598_one_translated_quadratic_lift_works_for_every_weighted_point_line_table.md#english) and the ordinary line-incidence bound after a generic projection of the source to the plane.

## 2. Removing one lower flat

Include the images of all labels of mass greater than $1/R^2$. This costs at most $R^2$. Discard the corresponding labels, keeping the absolute threshold $1/R$. Write $w$ for the resulting subprobability.

For each $F$ choose a heaviest $(k-1)$-flat $G_F$ inside $F$, using **all** labels of $X$ with the remaining weights, including undesignated ones. Let $\sigma(F)=w(F\setminus G_F)$. Every unhit test has mass at least $1/(2R)$ either on $F\setminus G_F$ or on $G_F$ among its defining labels.

On the first portion the designated labels have total mass at most $\sigma(F)$. Their physical images lie on one fixed semialgebraic set of dimension at most $k$ and bounded complexity, namely the output projection of the row relation. Dimension follows from the finite fibers and complexity from elimination in the fixed-dimensional row coordinates. Use [Note 1603, Lemma 2](1603_a_common_projection_and_a_bound_one_power_above_the_individual_support_dimension.md#english) on that one set at reciprocal threshold at most $2R\sigma(F)$, for each $F$ with $\sigma(F)\ge1/(2R)$. If $k\ge d$ one may use the physical coordinates themselves as codes, padding with zeros as needed. The total cost is bounded by
$$
            O\left(R^k\log^C(2R)
                \sum_{\sigma(F)\ge 1/(2R)}\sigma(F)^k\right)
                             =O(R^k\log^C(2R)).                    \tag{1}
$$
Indeed [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#english) bounds the sum by a constant since the atom cap is $1/R^2$. A hit on this portion is also a hit on the original hull.

## 3. The discarded portions

The prescribed relation restricted to $G_F$ has output of semialgebraic dimension at most $k-1$ and uniformly bounded complexity. Thus all tests from the second portion are covered at once by [Note 1603, Theorem 3](1603_a_common_projection_and_a_bound_one_power_above_the_individual_support_dimension.md#english) with $e=k-1$ at reciprocal threshold $2R$. Merge labels of identical physical image, which can only increase the available mass on a given subset of the physical points. A subprobability can be normalized, since this too increases the mass. If $k-1\ge d$, use the common physical coordinates as codes instead.

This application is needed even when different source flats have the same $G_F$: their restrictions there may give completely different rules on different designated subsets. No compatibility outside those subsets is used. The second cost is at most $O(R^k\log^C(2R))$, proving the upper bound.

For $k=2$ with physically planar rows, use the general planar bound of [Note 1472](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) on each first portion. In particular the cost at parameter $t\ge1$ is $O(t^2)$, so (1) has no logarithmic factor. On the lower portions use the strictly subquadratic bound of [Note 1601](1601_a_uniform_sub_five_thirds_bound_when_each_heavy_sublist_lies_on_its_own_curve.md#english) on one-dimensional supports, or a one-dimensional net if $d=1$. The initial cost is also $O(R^2)$.

The matching lower exponent in the stated large dimensions follows from [Note 1523, Theorem 2](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english) by taking the whole source to be one $k$-flat. Its quadratic map satisfies the hypotheses. This proves Theorem 1. $\square$

## 4. A quantitative separation of costs

More generally, if every individual row at reciprocal threshold $t$ and after any restriction admits a net of size at most $t^k L(t)$ for a nondecreasing $L\ge1$, the first portion costs $O_k(R^k L(2R))$. In particular there is no additional logarithmic loss in summing over the different masses. The separate lower-dimensional term is the cost of the supported-sublist problem at dimension $k-1$ in physical space. Any bound $O(R^k)$ for that problem removes this additional source of logarithms as well.
