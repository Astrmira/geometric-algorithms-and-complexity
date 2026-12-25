# 1597　一张固定多项式映射与平面曲线等量关联问题等价

2026-12-25 UTC · 手册第 2 问 · [无对数损耗的来回转换](1595_balanced_incidences_and_weighted_row_cost_determine_each_others_power_bounds.md#main) · [逐行汇总](1596_a_universal_lift_for_the_weak_net_exponents_of_tables_with_bounded_row_intersections.md#main) · [English proof](#english)

<a id="main"></a>
## 1　把关联问题写成凸包弱网问题

固定 $D$，取任意一族次数至多 $D$ 的实平面代数曲线，不同成员无共同复不可约分支。$I(N)$ 是至多 $N$ 个点与至多 $N$ 条曲线的最大关联数。存在**一张固定的**次数至多 $2D$ 的多项式映射
$$
       \Phi:\mathbb R^2\longrightarrow\mathbb R^{\,d_D},
       \qquad d_D=\binom{2D+2}2-\binom{D+2}2
                    =3D(D+1)/2 .
$$
给源平面上任意有限概率点表。每个测试可另选一条曲线，在其上任取质量至少 $1/R$ 的子表，取像的凸包。记这些测试所需刺穿数的最坏值为 $F_\Phi(R)$。固定 $p>1$ 和 $\beta\in\mathbb R$，则
$$
 \begin{split}
 I(N)&=O\big(N^{2-1/p}\log^\beta(2N)\big)\\
 &\hspace{8mm}\Longleftrightarrow
 F_\Phi(R)=O\big(R^p\log^{p\beta}(2R)\big).
 \end{split}
$$
小 $o$ 和紧阶的对应也成立。即使每条曲线上的物理像可以自选有界复杂度的半代数规则，同一源点处保持一致，取这些映射的最坏情形也得到同一等价关系。这里物理维数和规则复杂度上限要足够容纳 $\Phi$。

## 2　维数

每张表首先用所有次数至多 $2D$ 的单项式。第 $i$ 行的方程平方暴露本行。行内方程乘任何次数至多 $D$ 的多项式都为零，因而该行的秩比总维数少至少 $\binom{D+2}2$。用第 1593 篇按行投影。为使投影不随输入和权重改变，只需每种有限零一表选一个代表，可数次避开例外集即可。

若每种表都能在实代数数上实现，例如全体直线或全体圆，还可用第 1593 篇命题 3 给出同一张显式矩阵。可以直接使用更小的函数空间。直线只需三维。圆只需五维。这个等价定理针对同一曲线上的重子表，并未把所有物理凸集都化成这种测试。

<a id="english"></a>
# One fixed polynomial map for the incidence exponent of a plane curve family

**Abstract.** For a fixed family of pairwise coprime plane curves of bounded degree we construct one polynomial map. Weak nets for images of heavy sublists on individual curves under this map have an upper power bound precisely when the corresponding balanced point-curve incidence bound holds. Any logarithmic correction is preserved under the exponent conversion. One projection works for a countable collection of representatives of all finite incidence tables.

## 1. The two extremal functions

Fix a family $\mathcal C$ of real plane curves given by nonconstant real polynomials of degrees at most $D$. Require that different members have no common irreducible component over $\mathbb C$. Finite subfamilies suffice. Write $I_{\mathcal C}(N)$ for the largest incidence count of at most $N$ distinct real points and at most $N$ distinct curves of $\mathcal C$.

Give a finite set of distinct points in the plane any probability weights. Choose a finite subfamily. For each chosen curve take all subsets of these points lying on the curve with total weight at least $1/R$. Given a map $\Phi$, the tests are the convex hulls of the images of those subsets. Write $F_\Phi(R)$ for the supremum of their minimum piercing number over all such inputs. One may use the entire family of curves on a finite input, since there are only finitely many traces. Distinct curve indices with identical traces are allowed. Repeated source points with a common image can be merged.

**Theorem 1.** Put
$$
       N_j=\binom{j+2}2,\qquad
       d_D=N_{2D}-N_D=3D(D+1)/2 .
$$
For almost every linear map $P$ from $\mathbb R^{N_{2D}}$ to $\mathbb R^{d_D}$ the single polynomial map
$$
                  \Phi(x,y)=P\big((x^a y^b)_{a+b\le 2D}\big)
$$
has the following property. For every $p>1$ and $\beta\in\mathbb R$,
$$
 \begin{aligned}
 I_{\mathcal C}(N)&=O\big(N^{2-1/p}\log^\beta(2N)\big)\\
        &\quad\Longleftrightarrow\quad
 F_\Phi(R)=O\big(R^p\log^{p\beta}(2R)\big).
 \end{aligned}\tag{1}
$$
One may simultaneously replace the two upper bounds by tight bounds or by small-order estimates. The full-measure set of projections can depend on $\mathcal C$, but not on $p,\beta$, the table sizes or weights.

## 2. Individual rows

Here and below a bounded-complexity semialgebraic relation has a description using a bounded number of polynomial sign tests of bounded degrees, including arbitrary real coefficients. Each row may have a different relation between plane points and images in some fixed $\mathbb R^d$. Assume for the moment that over each point of the curve the set of images given by the relation is finite, possibly empty. The actual image at an incident label must be one of these images, consistent over all its occurrences.

With arbitrary weights, one row has cost $O(t\log^C(2t))$ at reciprocal threshold $t$. Here is a direct verification of the one-parameter hypothesis in [Note 1596, Section 3](1596_a_universal_lift_for_the_weak_net_exponents_of_tables_with_bounded_row_intersections.md#english). Choose linear coordinates $(s,u)$ in the plane so that the leading homogeneous part of the curve equation does not vanish on the $u$-axis. For every $s$ there are at most $D$ choices of $u$. The possible physical images over each $s$ form a finite semialgebraic set of uniformly bounded size. To check uniformity, project separately onto each scalar output coordinate by eliminating the other variables. There are boundedly many polynomials of bounded degrees in the description, by quantifier elimination with coefficients as parameters. At a fixed $s$ each possible coordinate value is a root of at least one specialized polynomial that is not identically zero, since otherwise its fiber would contain an interval. Thus the number of possibilities is bounded also for the full output tuple.

Order the possible tuples lexicographically. The map selecting the $j$-th tuple, on the domain where it exists, has bounded semialgebraic complexity: express that exactly $j-1$ distinct smaller tuples exist, then eliminate quantifiers. Assign labels to these finitely many pieces. This proves the cost using [Note 1523](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english). In particular, the polynomial maps in Theorem 1 have this property. The cost is $O_a(t^a)$ for any fixed $a>1$.

## 3. Choosing a single map

Use all finite incidence tables of the family. This class is closed under restrictions. Two distinct rows share at most $D^2$ labels by Bézout's theorem. Lift first by the full vector of monomials of degree at most $2D$, including the constant one. This is injective. If $Q_i$ is the defining polynomial of row $i$, the linear functional for $Q_i^2$ exposes exactly that row.

On row $i$ all polynomials $Q_i T$ vanish for $\deg T\le D$. They form a space of dimension $N_D$ because multiplication by $Q_i$ is injective on the polynomial ring. Thus the evaluation rank on this row is at most $d_D$, and its affine dimension at most $d_D-1$ by the constant entry. By [Note 1594](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#english), on any fixed finite table a generic projection bounds its deletion cost by $d_D\max(D^2,3)$ times the projected transversal number.

There are only countably many finite zero-one tables up to indexing. For each realizable one choose a single representative configuration of points and curves. Avoid the exceptional algebraic sets for all these representatives, which together have Lebesgue measure zero. This gives one map $\Phi$ and controls the deletion cost for every table and every weight assignment, since that cost is determined by the abstract table and its weights. No genericity is asserted on every realization of a fixed table.

There is also a formula for the coefficients. Let $K$ be the subfield generated by the point coordinates of the chosen representatives. It is countable, and the flats spanned by rows of the full monomial lift have bases over $K$. Use the matrix in [Note 1593, Proposition 3](1593_generic_projection_preserves_transversal_numbers_of_sets_in_flats_up_to_a_sharp_factor.md#english) with $d=d_D$, $k=d-1$ and any $t$ transcendental over $K$. If every realizable table has a representative with real algebraic coordinates, $t=e$ suffices. For example this holds for lines or circles by the transfer principle for real closed fields: each finite prescribed pattern of incidences, nonincidences and distinctness is an existential formula with integer coefficients. It holds directly for all curve families parametrized by a fixed semialgebraic condition over real algebraic numbers. The same choice works for the smaller lifts in Section 4 with the corresponding dimensions.

Apply [Note 1596, Theorem 2](1596_a_universal_lift_for_the_weak_net_exponents_of_tables_with_bounded_row_intersections.md#english) with $1<a<p$. For each abstract table include the representative just chosen as the comparison map, and include all its realizations under $\Phi$. This proves (1) in all three forms. One can further include all row-dependent finite-valued semialgebraic rules in Section 2 with fixed bounds, provided the bounds and dimension also admit the comparison map, allowing an affine inclusion in larger dimension. The equivalences hold for the supremum over this enlarged class too. $\square$

## 4. Using fewer coordinates

It suffices to have an injective finite vector of functions including one, with the squares of the defining equations in its span, and with the restrictions to each curve having rank at most $d$. Assuming the one-row cost, the same proof uses target dimension $d$.

For lines the monomials of degree at most two give $d=3$. For circles put $s=x^2+y^2$ and use
$$
                       (1,x,y,x^2,xy,y^2,xs,ys,s^2).
$$
The square of $s+a x+b y+c$ is in the span. On its zero set the four products of this equation with $1,x,y,s$ vanish and are linearly independent as polynomials. The rank is thus at most five, so $d=5$ suffices. These dimension statements are sufficient bounds. Minimal target dimension is a separate question.

The tests in (1) are restricted to sublists on a single curve. Their piercing numbers are lower bounds for the unrestricted weak-net function in the target dimension. An upper bound for these tests alone does not give an upper bound for arbitrary convex sets.
