# 1601　每份重子表各自落在一维半代数集上，任意固定环境维数均有低于 $5/3$ 的上界主幂

2026-12-25 UTC · 手册第 2 问 · [每个重凸包有自己的支撑](1592_weak_nets_when_each_target_has_its_own_low_dimensional_semialgebraic_support.md#main) · [曲线族的关联转换](1597_one_fixed_polynomial_map_realizes_the_balanced_incidence_exponent_of_a_plane_curve_family.md#main) · [圆上的测试](1600_the_unit_distance_exponent_is_equivalent_to_a_five_dimensional_weak_net_exponent.md#main) · [English proof](#english)

<a id="main"></a>
## 1　结论

固定任意环境维数 $d$ 和半代数描述复杂度上限 $D$。给 $\mathbb R^d$ 中有限支撑概率质量。每份质量至少 $1/R$ 的子集只要落在某个维数至多一、复杂度至多 $D$ 的半代数集上，就要刺中其凸包。允许随每个子集另选集合。

**定理。** 存在 $\delta(d,D)>0$，一张 $O_{d,D}(R^{5/3-\delta})$ 的弱网同时适用。与第 1592 篇相比，一维支撑的结论现在有独立于环境维数的统一主幂上限。这里的节省量仍与维数和复杂度有关。

## 2　关键点

把每个见证支撑在有限样本上拆成常数条复代数曲线和常数个孤立点。合并所有见证中相同的不可约曲线。曲线有限但数目可以很大；选一次一般投影到平面，保持它们互不重合，再用 [Sharir–Zahl 的关联定理](https://arxiv.org/pdf/1604.07877#page=14)。单条曲线内部只用一参数半代数弱网。孤立点按原质量收费，不能把每个见证的孤立点数直接相加。

<a id="english"></a>
# A bound below five thirds for weak nets on individually chosen curves

**Abstract.** In every fixed ambient dimension, a single set of $O(R^{5/3-\delta})$ points hits all heavy sublist hulls whose defining points lie on a semialgebraic set of dimension at most one and bounded complexity. Supports vary with the sublist. The saving depends only on the dimension and complexity. We use a finite reduction to distinct algebraic curves and a balanced incidence bound in the plane.

## 1. Statement and an algebraic version

Fix $d\ge2$. Give a finite set in $\mathbb R^d$ probability weights. Consider the hulls of all subsets of mass at least $1/R$ lying on an individually chosen real semialgebraic set of dimension at most one, defined by a Boolean combination of at most $D$ polynomial signs of degrees at most $D$.

**Theorem 1.** These hulls admit a common transversal of size $O_{d,D}(R^{5/3-\delta})$ for some $\delta=\delta(d,D)>0$.

We first bound the cost on any finite family of distinct irreducible complex affine curves of degrees at most $B$, using only their real points. With
$$
                   s=\binom{B+2}2-1,\qquad
                   p_B=\frac{5s-4}{3s-2}<\frac53 ,
$$
the bound is $O_{d,B,\xi}(R^{p_B+\xi})$ for every fixed $\xi>0$. For lines the factor $R^\xi$ can be omitted by Szemerédi–Trotter. This upper bound on lines need not be sharp for the identity map.

A curve not invariant under complex conjugation has at most $B^2$ real points, by intersecting it with its distinct conjugate. Any heavy subset on such a curve includes a point of mass at least $1/(B^2 R)$, so include all such heavy atoms once. For algebraic degree facts one can use the cumulative Bézout inequality, for example [Section 2.1, inequality (1)](https://arxiv.org/pdf/1307.1633#page=3), taking projective closures. We treat the remaining curves as real-defined complex irreducible curves.

## 2. One plane for counting and one parameter on each row

A generic real linear projection to the plane takes the finitely many curves to distinct irreducible plane curves after Zariski closure, without increasing their degrees. We recall the details to account for possible overlaps of the given supports. In projective coordinates use $[X_0:L_1(X):L_2(X)]$ with $L_1,L_2$ real linear forms in the affine coordinates. Avoid the finitely many points of the projective curves at infinity with the projection center. The restrictions are morphisms with closed images, and are nonconstant for a generic choice. Each image is irreducible. Intersecting with a general line and pulling it back to a hyperplane shows the degree bound. See also [Sharir and Solomon, the projection argument and footnote 5](https://arxiv.org/pdf/2007.04081#page=14).

For each ordered pair of different curves $C,C'$ fix an affine complex point $a$ of $C$ outside $C'$. The bad pairs of forms for which some $y\in C'$ has both $L_j(y-a)=0$ have Zariski closure of dimension at most $2d-1$ over $\mathbb C$: for each $y$ these are two independent linear conditions, with $y$ varying in dimension one. Points at infinity cannot map to the finite image of $a$. Avoiding the finitely many proper exceptional sets, and keeping the given input points distinct, is possible over the reals by Zariski density. Thus no two plane images coincide. Real-defined curves have real-defined image closures. Only preservation of true incidences is needed for the upper bound.

The balanced incidence number on any subtable is consequently at most
$$
                    O_{B,\eta}\big(N^{(7s-6)/(5s-4)+\eta}\big)      \tag{1}
$$
by [Sharir and Zahl, Theorem 1.3](https://arxiv.org/pdf/1604.07877#page=14) with the full projective coefficient space of dimension $s$. The ordinary $N^{4/3}$ term is absorbed. Any extra incidences under projection only enlarge the upper bound.

For the individual row cost choose a real linear parameter $t$ nonconstant on the curve. The closure of each map to $(t,x_j)$ is an irreducible plane curve of degree at most $B$, or a line. Its equation has positive degree in $x_j$ and cannot vanish identically as a polynomial in $x_j$ at a fixed $t$, since otherwise it has a factor $t-t_0$. Thus the real points of the original curve satisfy a bounded collection of finite-valued algebraic coordinate prescriptions over one real parameter. Extra possible tuples are harmless. The argument in [Note 1597, Section 2](1597_one_fixed_polynomial_map_realizes_the_balanced_incidence_exponent_of_a_plane_curve_family.md#english) gives a single-row bound $O(t_0\log^C(2t_0))$ at reciprocal threshold $t_0$.

Apply the upper implication of [Note 1595](1595_balanced_incidences_and_weighted_row_cost_determine_each_others_power_bounds.md#english) to (1) and sum by [Note 1596, Lemma 1](1596_a_universal_lift_for_the_weak_net_exponents_of_tables_with_bounded_row_intersections.md#english). Taking $\eta$ small enough gives the claimed $p_B+\xi$, since
$$
                  2-\frac{7s-6}{5s-4}=\frac{3s-2}{5s-4}.
$$
No projection of a piercing point back from the plane is involved. The plane is used only for the incidence table.

## 3. From arbitrary semialgebraic supports to curves

Choose one witnessing support for each qualified sublist, a finite collection. As in [Note 1592, Sections 2 and 3](1592_weak_nets_when_each_target_has_its_own_low_dimensional_semialgebraic_support.md#english), choose a common real linear functional $t$ with finite fibers on each witness at each required point. For a given witness $V$, eliminate the original variables to describe the possible pairs $(t(y),y_j)$ for $y\in V$, for each coordinate $j$. The number and degrees of the resulting test polynomials are bounded only in terms of $d,D$.

At any required label each coordinate is a root of one of these polynomials which does not specialize identically to zero at that label's value of $t$. Factor over $\mathbb C$ and select a vanishing irreducible factor $Q_j(T,Y)$ of positive $Y$-degree. Such a factor exists because the specialized polynomial is nonzero. For each of the boundedly many choices of factors consider the affine algebraic set
$$
              Q_j(T,X_j)=0\ (1\le j\le d),\qquad T=t(X).
$$
For each complex $T$ all the univariate polynomials remain nonzero by irreducibility and positive $Y$-degree. The fibers over $T$ are finite. Thus every component has dimension at most one. Equivalently, on a component where $T$ varies, each $X_j$ is algebraic over $\mathbb C(T)$, and a fixed $T$ gives only finitely many points. Iterated Bézout bounds the sum of the degrees of the components by a constant. The graph hyperplane $T=t(X)$ identifies them with points and curves in the original complex affine space.

Consequently the required labels on any witness lie in at most $J=J(d,D)$ pieces, each either a singleton or a curve of degree at most $B=B(d,D)$. Collect all the curves from all the witnesses, removing duplicates. If a singleton supplies mass at least $1/(JR)$ hit it directly, at total cost at most $JR$ over the whole input. Otherwise at least one curve supplies mass at least $1/(JR)$ on the given sublist. Apply the algebraic bound at parameter $JR$ to all collected curves simultaneously. Taking $\xi=(5/3-p_B)/2$ proves Theorem 1. $\square$

The argument concerns the defining labels of each hull, and arbitrary extra labels elsewhere are permitted. In particular it also hits any convex set with mass at least $1/R$ on a bounded-complexity one-dimensional support, by using just its supported portion.
