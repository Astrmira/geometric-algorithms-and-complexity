# Tropical product-parabola and small-angle Clifford-torus obstruction

## Statement

Let \(p_i=(a_i,b_i)\), \(1\le i\le N\), be distinct real exponent pairs. Assume that every square assignment problem on four distinct rows and any four of the five columns, and every assignment problem on five rows and all five columns, of the array
\[
E_{ij}=(0,a_i,2a_i,b_i,2b_i)_j
\]
has a unique maximum-weight permutation. Also assume all coordinates in the finite fixed transformed planar stocks described in §4 are distinct within each coordinate. These are generic conditions: each forbidden equality is a nontrivial linear equation in the exponent coordinates.

For sufficiently large \(M\), the convex 4-polytope of the product-parabola stock
\[
X_i=(M^{a_i},M^{2a_i},M^{b_i},M^{2b_i})
\]
has a subset of at least \(N/\exp(O(\log N/\log\log N))\) labels containing no full facet. The same conclusion holds for any stock with the same oriented affine 5-minors, in particular the following inscribed stock for sufficiently small \(\lambda>0\):
\[
U_i=\left(
r_1\frac{1-\lambda^2M^{2a_i}}{1+\lambda^2M^{2a_i}},
r_1\frac{2\lambda M^{a_i}}{1+\lambda^2M^{2a_i}},
r_2\frac{1-\lambda^2M^{2b_i}}{1+\lambda^2M^{2b_i}},
r_2\frac{2\lambda M^{b_i}}{1+\lambda^2M^{2b_i}}
\right),
\quad r_1^2+r_2^2=1,\quad r_1,r_2>0 .
\]
For rational positive \(M,r_1,r_2,\lambda\) and integer exponents, this is an exact rational inscribed realization.

This proves that the generic tropical product-parabola architecture cannot give a facet-free number \(O(N^{1-\delta})\) for any fixed \(\delta>0\). It does not address all ordinary product-parabola stocks, all Clifford torus stocks, tropical ties, or general C6.

The only non-elementary ingredient is Chaya Keller, *Subpolynomial Coloring of Rectangle Delaunay Graphs*, arXiv:2612.09149v1 (2026-12-05), https://arxiv.org/abs/2612.09149, proving for every planar point stock an axis-parallel rectangle Delaunay chromatic number at most \(\exp(O(\log N/\log\log N))\). The reduction to a constant number of rectangle graphs below is independent of that bound; any upper bound on their chromatic number can instead be substituted.

## 1. Actual geometry and tropical dominance

Write the augmented affine row of \(X_i\) as \((M^{E_{i0}},\ldots,M^{E_{i4}})\). A determinant is a finite signed sum of powers of \(M\). If its assignment maximum is unique, its sign for sufficiently large \(M\) is the sign of that permutation. There are finitely many minors; choose one common \(M\). For integer exponents, \(M>120\) already suffices, since each smaller exponent is at least one less than the largest. Thus for \(N\ge5\) the stock is in affine general position. Every label is an exposed vertex: writing \(u_i=M^{a_i}\), the affine functional \(x_2-2u_i x_1+u_i^2\) is zero only at label \(i\) and strictly positive at every other label, as the \(a_i\) are distinct. Every facet contains exactly four labels.

Fix the ordered four rows \(I\) of a facet. Let \(A_j\) be the weight of the unique maximum matching of these four rows to all columns except \(j\). Let \(s_j=\pm1\) be the signed leading cofactor sign (\((-1)^j\) times that minor's leading permutation sign), all reversed together if necessary. The actual affine supporting equation is the cofactor linear functional; all outsiders have the same nonzero sign, which we choose positive. Define
\[
g_j(a,b)=A_j+v_j\cdot(a,b),\qquad
(v_0,v_1,v_2,v_3,v_4)=((0,0),(1,0),(2,0),(0,1),(0,2)).
\]
Each outsider has a unique dominant \(g_j\): two equal maximal values would give two maximizing assignments in its augmented five-row determinant. Its dominant node has \(s_j=+1\).

## 2. Tree lemma for four contact rows

For each contact row \(i\in I\), call a column \(j\) tight if \(g_j(p_i)=\max_k g_k(p_i)\). The bipartite tight graph of four rows and five columns is a tree with every row having degree two. Consequently contracting the four row vertices to edges yields a tree on the five monomial nodes.

Proof. Fix an omitted column \(k_0\) and its unique optimum assignment. Denote the column matched to row \(i\) by \(j_i\). On column vertices, form the directed exchange graph whose edge \(k\to j_i\), \(k\ne j_i\), has weight \(E_{ik}-E_{ij_i}\). No directed cycle has positive weight, as switching a cycle yields a better assignment with the same omitted column. (The root \(k_0\) has no incoming edges.) A directed simple path from \(k_0\) to \(k\) yields an assignment omitting \(k\), with gain equal to its total edge weight. Conversely the symmetric difference of a matching omitting \(k\) with the original matching consists of an alternating path from \(k_0\) to \(k\) and disjoint cycles, which have nonpositive gain. Therefore the maximum path gain is exactly \(A_k-A_{k_0}\); paths can be chosen simple by removing nonpositive cycles. Appending an edge gives
\[
A_{j_i}\ge A_k+E_{ik}-E_{ij_i}.
\]
In particular the original matched edges are tight, and for \(m_i=\max_j(A_j+E_{ij})\) we obtain
\[
\sum_i m_i=\sum_{j=0}^4 A_j.
\]
For *every* omitted column \(k\), its optimum matching likewise uses only tight edges: the sum of its matched values \(A_j+E_{ij}\) equals \(\sum_{j\ne k}A_j+A_k=\sum_i m_i\).

In the tight exchange graph every node is reachable from \(k_0\) (use one such optimum matching and its alternating path). Choose a rooted directed spanning tree. There can be no additional tight exchange edge \(u\to v\). If \(v\) is not an ancestor of \(u\), the tree path to \(u\) followed by this edge and the tree path to \(v\) are distinct simple root-to-\(v\) paths. Both switching operations yield optimum matchings omitting \(v\), since all tight weight differences telescope to \(A_v-A_{k_0}\). If \(v\) is an ancestor of \(u\), the extra edge produces a directed cycle, which has zero gain by tightness and gives a different optimum matching omitting \(k_0\). Both violate uniqueness. Thus exactly four exchange edges exist, in addition to the four original matching edges. Each row has at least two tight columns because the optimum assignment omitting its own matched column is tight and must use a different column for that row. Hence all rows have degree exactly two, and the resulting five-node graph is connected with four edges.

At each contact, the two tight nodes have opposite cofactor signs. To see this, append a duplicate of that contact row. The 5-row determinant is identically zero, but it has exactly two leading assignment summands: one for each tight appended-row choice, because all four-row omitted-column maxima are unique. Swapping the duplicate rows pairs the two leading permutations and reverses their signs. Equivalently, the dominant terms of the augmented cofactor expansion cancel with opposite signs. Thus the tree alternates positive and negative signed nodes across every edge.

## 3. Closed negative cells have no outsiders

For any negative node \(j\) let
\[
C_j=\{p:\ g_j(p)\ge g_\ell(p)\text{ for all }\ell\}.
\]
Every outsider has a unique positive maximizing node, so **even the closed cell** \(C_j\) contains no outsider. A contact edge incident to \(j\) lies on its boundary.

If some negative node has degree at least two, there are two distinct contacts in its cell. Section 4 proves that their closed rectangle in one of a fixed finite family of coordinate systems lies inside this cell. It may contain additional contacts but no outsiders. Within that rectangle choose two stock points whose induced rectangle (in those coordinates) is inclusion-minimal among nontrivial two-point induced rectangles. Since transformed coordinates are all distinct, any third stock point in the chosen rectangle would give a strictly smaller two-point rectangle with one endpoint. Thus this smaller rectangle contains exactly those two labels, and both are contacts of the facet. They form an edge of that entire stock's rectangle Delaunay graph.

If no negative node has degree at least two, all negative nodes are leaves. Connectivity then forces exactly one positive node, with degree four. The constant node cannot have degree four: its comparisons to the two x-nodes constrain x above by two bounds; only the tighter bound can be active, and if they coincide at a contact then that contact has three tight columns, impossible. Likewise the node \(2x\) has two lower bounds on x from the constant and x-node, and cannot be incident to both. The same argument excludes \(2y\). Thus the only possible center is the node \(x\) or \(y\). The center cell contains every stock point, including contacts and outsiders. For a center \(x\), its comparison to the constant is \(a\ge A_0-A_1\), whereas comparison to \(2x\) is \(a\le A_1-A_2\); both bounds are attained at contacts because all four edges exist. So the facet contains the labels realizing global minimum and maximum \(a\). The center \(y\) similarly contains both global \(b\) extrema.

Consequently removing at most four labels (global coordinate extrema) leaves only facets with a rectangle-Delaunay edge among their contacts.

## 4. Thirteen fixed planar coordinate systems suffice

For the constant cell, its two x-inequalities and two y-inequalities reduce to \(a\le L, b\le H\); the raw planar rectangle between any two points in the cell is contained in the cell.

For either x-node with exponent \(s a\) for \(s=1,2\), its cell has an x interval constraint and two inequalities
\[
b\le s a+c_1,\qquad b\le (s/2)a+c_2.
\]
The interval may be unbounded and is independent of b. In what follows put \(m_1=s\), \(m_2=s/2\). Fix two points \(p,q\) of this cell with \(p_a<q_a\) and chord slope \(d=(q_b-p_b)/(q_a-p_a)\).

* If \(d\le m_2\), use \((a,z)=(a,b-m_2a)\). The endpoints obey \(z_p\ge z_q\). Inside their rectangle, \(a\ge p_a\) and \(z\le z_p\). The inequality \(z\le c_2\) is satisfied, and the other inequality \(z\le(m_1-m_2)a+c_1\) holds by the endpoint \(p\) and monotonicity.
* If \(d\ge m_1\), use \((a,z)=(a,b-m_1a)\). Then \(z_p\le z_q\); the other comparison \(z\le(m_2-m_1)a+c_2\) follows from the endpoint \(q\), since every interior a is at most \(q_a\).
* If \(m_2<d<m_1\), use \((u,v)=(b-m_1a,b-m_2a)\). Then \(u_p>u_q\), \(v_p<v_q\). The box respects both constraints \(u\le c_1,v\le c_2\). Moreover \(a=(v-u)/(m_1-m_2)\) attains its minimum at \((u_p,v_p)\), maximum at \((u_q,v_q)\), so it remains within the endpoints' x interval.

The y-nodes follow by exchanging a and b. This uses at most \(1+4\cdot3=13\) fixed invertible planar coordinate systems, independent of the stock and of the facet. Ties in the case inequalities cause no difficulty, though the stated generic transformed-coordinate assumption actually prevents such slopes. One can multiply rational transformed coordinates by 2 for integer control.

## 5. Coloring and actual sphere transfer

For each of these at most 13 coordinate systems, properly color the rectangle Delaunay graph of **all** N labels, using Keller's bound on the number of colors. Combine these colors as a tuple and remove the at most four extrema. A largest common color class has size at least
\[
(N-4)/\exp(O(\log N/\log\log N)).
\]
It is facet-free: by §3 each remaining facet contains a forbidden monochromatic edge in some transformed graph. This proves the result, with absolute constants, for all sufficiently large N. For small N a nonempty facet-free set is enough, so the claimed asymptotic conclusion is unchanged.

The inscribed points \(U_i\) lie on the unit sphere by the rational Pythagorean parametrization of the two circles. Set their first two coordinates to the rescaled pair \((U_{i2}/(2r_1\lambda),(r_1-U_{i1})/(2r_1\lambda^2))\), likewise for the third/fourth. This is one invertible affine map (for every fixed positive \(\lambda\)); as \(\lambda\to0\) the transformed stock tends to \(X_i\). Every affine 5-minor of \(X_i\) is nonzero. Since there are finitely many, all signs remain exactly the same for sufficiently small \(\lambda\), up to the single orientation convention for the affine map. Hence facet incidences are identical. All labels stay extreme because distinct points on a sphere are exposed by their own radial normals. For each fixed integer-exponent stock, one can choose rational \(M>120\), rational \(r_1,r_2>0\) with \(r_1^2+r_2^2=1\), and sufficiently small rational \(\lambda>0\). No quantitative uniform lower bound on \(\lambda\) is required for the theorem.

## 6. What remains open

The tree proof depends on uniqueness of the tropical assignment optima, and the sign transfer depends on leading monomial dominance. A general numerical product parabola or Clifford torus need not have the same oriented signs. This is a genuine method obstruction, not a general C6 bound. It applies to arbitrary generic paired exponent order, not just two equal-spaced coordinate grids, and to all facets, not only designated ones. A non-tropical coupled scale, a cancellation regime with equal top assignments, or a non-product macro architecture remains possible.
