# 1598　任意带权点线表的三坐标二次提升，及最小目标维数

2026-12-25 UTC · 手册第 2 问 · [删点代价](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#main) · [固定映射](1597_one_fixed_polynomial_map_realizes_the_balanced_incidence_exponent_of_a_plane_curve_family.md#main) · [平面像](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#main) · [English proof](#english)

<a id="main"></a>
## 1　一张简单的映射

沿用 [Bhore、Browne 和 Zheng 第 2.2 节](https://arxiv.org/pdf/2610.40982#page=7) 的二次映射，把选平移量的结论从格子推广到任意有限点线表。给定有限平面点集和有限条互异直线。对一般的原点 $o$，写
$$
                (u,v)=p-o,\qquad \Psi_o(p)=(u^2,uv,v^2).
$$
每条直线上的任意子集都可做一次测试。给这些子集的像凸包作刺穿，与保留第一矩和第二矩时相比，至多损失因子三。不同于第 1597 篇的一般矩阵，这里只有两个平移参数。

**原因。** 一个公共刺点 $Z$ 给出每个相关方向的二次矩。四条不同方向的线都经过这样的刺点，一般平移迫使四线在原平面共点。此时 $Z$ 只能是共点的像，所有被刺中的子集必须包含那个点。

## 2　目标维数的严格分离

对所有平面点线输入取最坏值。三维目标中单用 $\Psi_0$ 已达到 $\Theta(R^{3/2})$。即使每条线能另选有界复杂度半代数映射，像空间为任意固定维数，上界仍为 $O(R^{3/2})$。但目标维数至多二时，第 1539 篇把上界降为 $O(R^{4/3})$。因此上述映射类中要达到点线关联的完整主幂，目标维数至少为三。这个结论不限制其他类型的平面弱网下界。

<a id="english"></a>
# A translated quadratic lift for every weighted point-line table

**Abstract.** Bhore, Browne and Zheng use the map $(x,y)\mapsto(x^2,xy,y^2)$ on a translated grid. We show that for any finite planar point-line table, a generic translation preserves the transversal number for the full first and second moment map within a factor of three. We also identify the minimum target dimension for attaining the balanced line-incidence exponent under bounded-complexity maps on individual lines.

## 1. Three coordinates instead of five

Fix a finite set $X\subset\mathbb R^2$ and a finite set of distinct lines. Select any family of tests, each test being a nonempty subset of the points of a single line. The same line may supply many tests. Consider the full moment map and its translated second moment part
$$
     M(p)=(p,pp^\top),\qquad \Psi_o(p)=(p-o)(p-o)^\top .
$$
We identify a symmetric two by two matrix with its three upper triangular entries. Write $\tau(M)$ and $\tau(\Psi_o)$ for the transversal numbers of the respective test hulls.

**Theorem 1.** Outside an algebraic exception set of origins, simultaneously for all test families,
$$
                    \tau(\Psi_o)\le\tau(M)\le 3\tau(\Psi_o).       \tag{1}
$$
The projection here has a restricted form. We use the quadratic map from [Bhore, Browne and Zheng, Section 2.2](https://arxiv.org/pdf/2610.40982#page=7), whose construction gives a three-dimensional lower bound on a particular grid.

**Proof.** Write a line as $a_i^\top p=b_i$ and $h_i=b_i-a_i^\top o$. Avoid all the lines when choosing $o$. For parallel pairs normalize their normals equally and exclude origins giving equal squared offsets. If $Z$ hits the hull for a test on row $i$, then
$$
                   a_i^\top Z a_i=h_i^2.                           \tag{2}
$$
Thus any lines hit at $Z$ have distinct directions. For a fixed such line the translated first moment of every representation on it is $Z a_i/h_i$, by multiplying the matrix representation by $a_i$. Hence all the tests hit on that line lift to a single point in the full moment space. This suffices when at most three lines are used.

Consider any four lines in distinct directions. Any three matrices $a_i a_i^\top$ are linearly independent, by quadratic interpolation on the projective line. Take a nonzero relation $\sum_i c_i a_i a_i^\top=0$ on the four. If
$$
                       \sum_i c_i (b_i-a_i^\top o)^2                \tag{3}
$$
is not the zero polynomial, exclude its zero set. There are only finitely many such exclusions. If (2) holds on all four lines for an allowed origin, (3) must vanish identically. Consequently the symmetric squares of the augmented vectors $(a_i,-b_i)$ are linearly dependent.

Four distinct projective points in the plane have linearly independent quadratic evaluations unless all four are collinear. Indeed for any specified one of four noncollinear points, a line through two of the others can be chosen to avoid it. Multiply that equation by a line through the last point avoiding the specified point. This separates its evaluation. Applying the assertion to the augmented vectors shows that the four original lines are concurrent in the projective plane. Their directions are distinct, so the common point $p_*$ is finite.

Every further line used at $Z$ passes through the same point, by keeping three of the first four. The first three equations (2) uniquely determine $Z$, so $Z=\Psi_o(p_*)$. For every representation on a used line the translated first moment is then $p_*-o$. The covariance vanishes, and every point carrying positive weight equals $p_*$. Thus one full lift suffices in this case. This proves the second inequality of (1). The first holds because $\Psi_o$ is an affine function of $M$. $\square$

The additional exception sets in this proof are affine lines or empty: quadratic terms cancel in (3). With $m$ given lines, an integer origin can be chosen in a square of side $O((1+m)^4)$, by counting grid points on the excluded lines. One may avoid coincidences of point images as well by excluding finitely many midpoints, without needing this for (1).

## 2. A comparison on every weighted input

Use the tests of all subsets of mass at least $1/R$ on a single line, with arbitrary probability weights on the input points. The full map $M$ exposes rows by squared line equations, and a pair of lines shares at most one point. From (1) and [Note 1594](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#english), on this input
$$
                           H(R)\le9\tau_R(\Psi_o).                   \tag{4}
$$
In particular the same $o$ works at every threshold. Combined with [Note 1596, Lemma 1](1596_a_universal_lift_for_the_weak_net_exponents_of_tables_with_bounded_row_intersections.md#english), this compares the cost under any other map with inexpensive nets on individual rows to the costs of this translated map on the same configuration at dyadic thresholds.

## 3. The target dimension for all lines

The balanced maximum for lines is $\Theta(N^{4/3})$, by the [Szemerédi–Trotter theorem and tight examples](https://arxiv.org/pdf/2612.39750#page=1). For the lower bound one may take $q^3$ lines $y=ax+b$ with $a\in[q]$, $b\in[q^2]$ against $[q]\times[2q^2]$. Each line has $q$ incidences. Use [Note 1595, Theorem 2](1595_balanced_incidences_and_weighted_row_cost_determine_each_others_power_bounds.md#english) with $p=3/2$. Since the family of all lines is translation invariant, the supremum over configurations under $\Psi_0$ includes the cost in (4) for any configuration and any chosen shift. Therefore this fixed map gives worst-case $\Theta(R^{3/2})$. The matching upper bound holds under all the finite-valued semialgebraic rules of [Note 1597](1597_one_fixed_polynomial_map_realizes_the_balanced_incidence_exponent_of_a_plane_curve_family.md#english), in any fixed physical dimension. In particular it applies to all inputs for the quadratic map, not just the grid. The unrestricted lower bound of order $R^{3/2}$ in dimension three is due to Bhore, Browne and Zheng.

For planar physical images, [Note 1539, Theorem 1](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#english) gives $O(R^{4/3})$ for this class. Indeed consider one output coordinate together with a line parameter. The relation for these two coordinates is semialgebraic of bounded complexity with finite output fibers. Its graph has empty interior, so after discarding identically zero tests each point lies on the zero set of at least one of the remaining polynomials. Taking their product gives a nonzero bivariate equation of bounded degree. This is the hypothesis used there. One-dimensional images can be included in the plane. Thus three is the smallest target dimension attaining the order $R^{3/2}$ by these line-supported tests with such maps. This does not restrict unrestricted planar convex-set examples.
