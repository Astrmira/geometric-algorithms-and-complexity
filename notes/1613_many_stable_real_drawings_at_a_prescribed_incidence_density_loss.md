# 1613　指定关联密度损失，同时保留线性多份互相分离的实射影画法

2026-12-25 UTC · 手册第 2 问 · [原构造](1418_arbitrarily_many_inequivalent_real_drawings_on_one_critical_incidence_graph.md#main) · [已有上界](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md#main) · [射影对齐](1612_the_sharp_agreement_exponent_for_projective_maps_between_embeddings.md#main) · [English proof](#english)

<a id="main"></a>
## 1　下界可以随密度损失增长

任取 $D\to\infty$，$D=o(\log m)$。可以在至多各 $m^3$ 个点和直线上取至少 $m^4 e^{-D}$ 次关联，取到
$$
                                k=\Theta(D)
$$
份实射影画法。这些画法来自同一个次数为 $k$ 的全实正规扩张。在任意至少 $m^2$ 个点上，任两份画法用任意一次复射影变换对齐到 $m^{-C}$ 精度，最多只能对上 $m^{3/2+o(1)}$ 个点。保留任意这么多点，用其中的射影标架归一化，所得共同坐标域仍为整个数域。因而抽临界子图也保留这些结论。

同一构造在每个固定的二幂 $t$ 上实现第 1608 篇的锐界。整个构造借用全实塔的有界根判别式，盒内计数只用平移平均和代数整数的范数。这里下界与第 1559 篇的一般上界仍有差距。它只构造第一张关联表，不能充当平面弱网下界所需的多尺度重复使用。

<a id="english"></a>
# Many stable real drawings at a prescribed incidence density loss

**Abstract.** For any divergent logarithmic density budget $D=o(\log m)$ we construct a point-line graph with at least $e^{-D}m^4$ flags on at most $m^3$ labels per side. It has $\Theta(D)$ specified real drawings, any two separated even on arbitrary sets of $m^2$ points. The field of any of these normalized drawings still has degree $\Theta(D)$ on every such subset. We use real field towers of bounded root discriminant.

## 1. A choice of fields

For every power of two $k$ there is a totally real Galois field $K$ of degree $k$ and root discriminant at most an absolute $R_0$. We recall the input to make the uniformity clear. Use [Sawin, Lemma 11(4)](https://arxiv.org/pdf/2605.20579#page=10) with no prescribed splitting primes and seven odd primes, exactly one of them congruent to $3$ modulo four. Its numerical condition is $8\le9$. The totally real unramified extensions of the indicated real quadratic field, Galois of two-power degree over that field, have infinite compositum.

Take arbitrarily large finite subcomposita and include their conjugates under the quadratic involution. The result is still totally real and unramified over the fixed quadratic base. It is Galois over the rationals with a finite two-group as Galois group. Unramifiedness gives the root discriminant of the base by the tower discriminant formula. A finite two-group has normal subgroups of every two-power index up to its order, by induction using a central subgroup of order two. The fixed fields are Galois and the root discriminant cannot increase on passing to subfields. This proves the input, including intermediate degrees. We use no estimate on splitting primes or unit distances.

## 2. The graph

The field grid is in the spirit of [Solymosi and Tidor](https://arxiv.org/abs/2612.39750) and [Note 1418](1418_arbitrarily_many_inequivalent_real_drawings_on_one_critical_incidence_graph.md). Let $H=m^{1/k}/8$ and use the box of [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md). For $u\ge1$,
$$
                  (u/\sqrt{R_0})^k\le|\mathcal B(u)|\le(4u+2)^k.     \tag{1}
$$
The two inequalities follow respectively from averaging a translated cube and from the norm bound on a difference. Choose the point and line labels
$$
 \begin{aligned}
       &(x,y)\in\mathcal B(H)\times\mathcal B(2H^2),\\
       &(s,c)\in\mathcal B(H)\times\mathcal B(H^2).
 \end{aligned}
$$
Specify $y=sx+c$, for every row and every $x\in\mathcal B(H)$. All such points belong to the indicated box. Every real embedding gives an injective point-line drawing. An incidence in any one of the drawings is a specified incidence, by field injectivity.

For $H\ge2$, each side size is at most $m^3$, since $(4H+2)(8H^2+2)<8^3 H^3$. The number of flags is $|\mathcal B(H)|^2|\mathcal B(H^2)|$, between $e^{-C_0 k}m^4$ and $e^{-c_0 k}m^4$ for absolute positive constants. The lower bound follows from (1), and for the upper bound $(4H+2)^2(4H^2+2)\le125 H^4<8^4 H^4$. Choose $k$ to be the largest power of two not exceeding $D/C_0$. Then $k=\Theta(D)$ and $H\to\infty$. The side sizes are $m^{3+o(1)}$, and the maximum degree is at most $m$: the first coordinate determines a neighbor on a row, and the slope determines a neighbor in a pencil.

These drawings have polynomially controlled scales. In every embedding the difference of distinct abscissae is at least $(2H)^{-(k-1)}$ by the integer norm, and likewise for slopes. All coordinates have absolute value at most $2H^2$. Thus no large conditioning parameter is needed in the original charts.

## 3. What survives restrictions

For a pair of distinct embeddings take the comparison in [Note 1612](1612_the_sharp_agreement_exponent_for_projective_maps_between_embeddings.md) with radii $H,2H^2$. The comparison order is $q\ge2$ and the pair orbit size is $k$. For a sufficiently large absolute $C$ the tolerance $m^{-C}$ is allowed since $(2H^2)^k\le m^2$. Every complex projectivity matches at most
$$
                    C_1^k(2H^3)^{k/q}\le m^{3/2+o(1)}               \tag{2}
$$
labels. Thus any subset of at least $m^2$ points retains all $k$ distinct classes. There is a projective frame in that subset. In fact each nonvertical line contains at most $|\mathcal B(H)|$ points and each vertical line at most $|\mathcal B(2H^2)|$. Three times the maximum of these numbers is less than $m^2$ for large indices by (1) and $k\to\infty$. A noncollinear triple and a point outside the three joining lines form the required frame.

Normalize by such a labelled frame and use ratios of homogeneous coordinates. All coordinates belong to the embedded copy of $K$. If their joint field were smaller, some nonidentity Galois automorphism would fix them all. Undoing the frame would give an exact projectivity between different embeddings on that subset, contradicting (2). Thus the normalized coordinate field has degree $k$ even for the points alone. In particular this applies after the graph selection of [Note 1559](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md) since that selection retains $m^{3+o(1)}$ point labels.

## 4. Sharp polynomial tests on the same rows

Fix $h\ge1$ and a power of two $t$. For all large indices the group of $K$ has a subgroup of order $t$. Take $S$ to be its embeddings, with fixed field $F$. On every row the $h$ ordered abscissae vary independently in $\mathcal B(H)$. A relative trace equation on the first abscissa passes on $m^{h-1/t+o(1)}$ tuples by (3) of [Note 1608](1608_a_sharp_exponent_for_polynomial_tests_on_conjugate_coordinates.md) and the matching upper bound. Indeed $H^k=m/8^k$ and $|\operatorname{disc}K|\le R_0^k$, so all exponential-in-$k$ constants are subpower in $m$. Summation over the rows gives $m^{3+h-1/t+o(1)}$ tests passed. This assertion is for the full grid. A restriction to arbitrary point sets preserves the upper bounds but may remove these examples of equality.

The construction shows that a field-degree or drawing-count bound for arbitrary large restrictions must permit at least order $D$ in this range. It does not attain the general upper bound in [Note 1559](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md), and it supplies no later history of strips for the unrestricted planar weak-net problem.
