# A strict rank-one tangent-pair graph is K3,3-free and has O(m^{3/2}) edges

This is a new restriction on a fixed-macro, rank-one first-order blow-up mechanism for the inscribed four-dimensional C6 problem. It is not a universal bound on its facet hypergraph or on independent sets. In particular, it does not bound the ordinary nondegenerate two-macro support pairs, or several macro labels sharing a weak limiting support. The order of magnitude here is a bound on a **degenerate strict macro-pair graph**, not the entire Delaunay edge graph.

## 1. Definition and relevance

Let distinct macro points \(p_1,\ldots,p_m\) be on the unit sphere \(S^3\subset\mathbb R^4\). Equip every macro with a nonzero tangent vector \(v_i\perp p_i\) and its full real affine tangent line \(\ell_i=p_i+\mathbb R v_i\). These lines are distinct: a line tangent to the unit sphere contains exactly one sphere point.

Use the graph \(G\) on the macro labels whose edge \(ij\) requires BOTH:

* the two tangent lines are coplanar (intersect or are parallel), equivalently \(\operatorname{rank}(v_i,v_j,p_j-p_i)\le 2\);
* there is an actual affine supporting hyperplane of the macro stock containing both lines, contacting exactly \(p_i,p_j\), with strict inequality at every other macro. Equivalently some nonzero \(n\in\mathbb R^4\) satisfies
\[
 n\cdot v_i=n\cdot v_j=n\cdot(p_i-p_j)=0,\qquad
 n\cdot(p_i-p_l)>0\quad(l\notin\{i,j\}).
\]

The exact rank in the first condition is two, since rank one would give two distinct sphere points on the same tangent line. Normalization by a positive scale leaves a one-dimensional projective family of potential normals in this rank-two case. In the standard strict two-macro rank-one cluster limit the support containing two actual local labels in each of these clusters annihilates both limiting tangent directions and the macro difference. The degenerate case considered here is precisely where these three vectors fail to be independent; it retains a further normal freedom compared with the generic rank-three case. The proof uses just their literal geometric constraints, independent of all higher-order perturbation choices.

We prove that \(G\) contains no \(K_{3,3}\) subgraph and
\[
 |E(G)|\le \frac m4\bigl(1+\sqrt{1+32(m-1)}\bigr)
            =\sqrt2\,m^{3/2}+O(m).
\]
The assertions remain valid on every subset of macro labels or every selected subfamily of qualifying edges (the proofs require only the supports of edges that are counted).

## 2. Any common three-flat has maximum internal degree two

Take any family of at least three of the tangent lines all contained in one affine three-dimensional flat \(S\). This need not be a supporting flat of the macro hull. Consider its induced qualifying graph. Fix line \(\ell_i\) and quotient \(S\) by its one-dimensional direction, obtaining an affine plane. Let \(P_i\) be the image of \(p_i\). No other macro point projects to \(P_i\): it would lie on the same tangent line \(\ell_i\), contradicting unit-sphere tangency.

An edge \(ij\) in this subfamily has a strict supporting hyperplane containing \(\ell_i,\ell_j\). Its restriction to \(S\) cannot vanish identically as an affine score, since otherwise all the at least three subfamily macro points would be contacts. The restriction is a nonconstant affine functional, and since it annihilates the direction of \(\ell_i\), it descends to a nonconstant affine functional on the quotient plane. Its zero line strictly supports the projected subfamily at exactly the two labeled points \(P_i,P_j\). These are distinct; if another projected macro were \(P_j\), that would violate the original strict sign. Thus in a two-dimensional projected hull this side is an actual edge incident to \(P_i\). Its endpoints are exactly \(P_i,P_j\), so \(P_i\) is an extreme vertex whenever at least one qualifying edge exists. At a polygon vertex there are only two incident edges, and two different qualifying neighbors cannot use the same edge because the signs are strict.

If the projected hull is a segment, a zero line through two distinct projected points contains the entire segment and all projected labels, contradicting strictness with at least three labels. A projected point hull is impossible as no other label projects to \(P_i\). Thus lower-dimensional cases do not increase the degree. For subfamilies of only one or two lines the degree bound is immediate.

It follows that **every tangent-line subfamily contained in any common three-flat has qualifying maximum degree at most two**. This is stronger than a planar graph bound for such a subfamily.

## 3. Two endpoints not coplanar have at most two common neighbors

Call two lines skew if they are not in any affine plane. Their directions are not parallel, and they do not meet. Their affine span is a three-flat \(S\).

Any third line \(L\) coplanar with each of the two skew lines lies in \(S\). Indeed, if it intersects both, those two intersection points are distinct and lie in \(S\). If it is parallel to one, it is not parallel to the other and consequently intersects the latter; its point and direction both belong to \(S\). Those alternatives exhaust coplanarity of distinct real affine lines. In particular every common qualifying neighbor of the two skew endpoints has its entire line contained in \(S\).

Apply the preceding degree bound to the two endpoints and all their common neighbors. Each endpoint has at most two qualifying neighbors within that subfamily. This gives the claimed codegree bound. It does not require a generic triple, any lower bound on angles or radii, or even that the spans for different skew pairs be distinct.

## 4. Coplanar endpoint common neighbors belong to one pencil

Every pair of distinct coplanar tangent lines has a unique class of one of the following two kinds: a pencil of all lines through their unique intersection point \(z\), or the class of all lines parallel to their common direction \(v\). Include in the class inventory every pencil with at least two lines and every parallel class with at least two lines. Two different classes cannot share two distinct lines, and every coplanar pair is assigned exactly once.

If two endpoint lines intersect at \(z\), they span a plane \(\Pi\). A third line coplanar with each of them, but not passing through \(z\), lies in \(\Pi\): if it meets both, the intersection points differ, and if parallel to one, it must meet the other with both direction and point in \(\Pi\). If the two endpoint lines are parallel and a third line coplanar with each is not parallel to them, it meets both at distinct points and again lies in their common plane \(\Pi\).

A common graph neighbor in either of these exceptional planar alternatives is impossible. Its supporting hyperplane together with the first endpoint contains two distinct coplanar lines spanning \(\Pi\) and therefore contains the second endpoint's macro point, contrary to the strict two-label condition. Thus any common graph neighbor lies in the **same single pencil or parallel class** as both endpoints.

For a concurrent class at \(z\), the unit tangent condition gives \(z\cdot p_i=1\) for each of its macros. The intersection point has norm strictly above one for a class with at least two distinct tangent lines: if it had norm one it would be their common tangent point, which is excluded by distinct labels. Hence the macro points in this class lie in the affine three-flat \(z\cdot x=1\). For a parallel class, they all lie in the linear three-flat \(v\cdot x=0\). In contrast to section 2, the tangent lines themselves need not lie in these latter flats.

The class's qualifying graph is planar. Every edge has a true strict support of the class macro points, so the edge segment is an exposed edge of their convex hull. For at least three class labels, the restriction cannot be identically zero on their affine hull. All class points are extreme by the strict convexity of the sphere, and their affine hull has dimension at most three. The edge graph of a three-dimensional convex polytope embeds on its boundary sphere, and dimensions two or one give planar graphs as well. Classes of two labels are trivially planar.

This also proves the global \(K_{3,3}\) obstruction. If its three labels on one side included a skew pair, section 3 would forbid three common neighbors. Otherwise any two of these labels are coplanar. Take the first pair and its unique pencil or parallel class: all three common neighbors belong to that class. The class of the first and the third label would contain the same three neighbors. Since two classes share at most one line, the two classes must be identical. All six labels then belong to one planar graph, impossible for \(K_{3,3}\).

## 5. Counting all wedges

For a graph with \(m\) vertices and \(e\) edges, put
\[
 W=\sum_{i=1}^m\binom{d_i}{2},
\]
the number of unordered endpoint length-two paths (a wedge specifies its center). Separate by whether the endpoints are skew or coplanar.

The skew contribution is at most \(2\binom m2\) by section 3. Every wedge with coplanar endpoints belongs entirely to the unique class of those endpoints, by section 4, so is counted among the class graph wedges. For a class of \(s\ge2\) lines and its planar graph with \(e_C\) edges, degrees at most \(s-1\) give
\[
 W_C\le (s-2)e_C\le 3s(s-2)\le6\binom s2 .
\]
Here \(e_C\le3s-6\) for \(s\ge3\), and the displayed weaker bound also holds for \(s=2\). No unbounded multiplicity of classes has been hidden: each unordered pair of distinct lines belongs to at most one class, so
\[
 \sum_C\binom{s_C}{2}\le \binom m2.
\]
Consequently \(W\le8\binom m2=4m(m-1)\). On the other hand the degree sum \(2e\) and Cauchy–Schwarz give
\[
 W=\tfrac12\sum d_i^2-e\ge2e^2/m-e.
\]
Solving this quadratic gives the claimed bound. This is a self-contained geometric proof and uses no theorem about general line intersection graph coloring.

## 6. Physical controls: both local alternatives genuinely occur

**Opposite skew endpoints can have two common neighbors, even in a family of physical inscribed tetrahedral facets.** Take the regular tetrahedron with vertices \((1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)\) in the first three coordinates. Its four cyclic edges have tangent lines to the unit sphere at their midpoints. The midpoint is the unique unit tangent point on each line. Adjacent cyclic lines are contained in the affine plane of one tetrahedron face, which strictly supports the four midpoints at exactly that pair: each other midpoint lies in the relative interior of an edge joining the fourth tetrahedron vertex to a vertex of that face. Opposite cycle lines are skew. Therefore the strict rank-one graph on the four macros is exactly a cycle, and opposite labels attain codegree two.

For an actual small four-dimensional cluster around macro i, let \(v_i\) be the half edge direction of its carrier tetrahedron edge, so that \(\|v_i\|^2=2\), and set
\[
 w_{i,\pm}=\pm\epsilon v_i+\epsilon^2 a_i e_4,\qquad
 P_{i,\pm}=\frac{(1-\|w_{i,\pm}\|^2)p_i+2w_{i,\pm}}
                  {1+\|w_{i,\pm}\|^2}
\]
with distinct positive rational \(a_i\). All these sites are exactly on \(S^3\); the displayed stereographic tangent formula follows by expanding the squared norm with \(w\perp p\). Within each pair, its difference is a nonzero multiple of \(v_i\). For two adjacent macros, these directions are linearly independent in the first three dimensions, and their mean difference has a nonzero fourth component of order \(\epsilon^2\) because the \(a_i\) differ. Hence the four sites are affinely independent for small positive \(\epsilon\). The support normal must annihilate the two local directions; its projection on the first three coordinates is proportional to the old outward tetrahedron face normal. The two mean first-three-coordinate components differ from the old common support score only through their unequal radial factors, at order \(O(\epsilon^4)\), whereas their fourth-component difference is \(\Theta(\epsilon^2)\). Choosing its fourth-coordinate correction accordingly gives a normal converging to the strict old face normal. The other macro clusters retain strict signs. The literal rational check below verifies actual full-dimensional inscribed hulls and all four true tetrahedral facets, not merely first-order tie conditions.

**Coplanar endpoints can have arbitrarily many common neighbors, also with true physical tetrahedral facets.** Use any m-point rational unit circle stock in the first two coordinates surrounding the origin, and two poles \(p_\pm=(0,0,\pm1,0)\). Equip every macro with tangent direction \(e_4\). The lines are parallel, and the macro graph is the convex three-dimensional bipyramid edge graph: every pole–equator pair and consecutive equator pair is strictly supported; no poles pair, and no nonconsecutive equator pair. In particular the two poles have m common neighbors.

Set \(J(x,y,z,0)=(-y,x,0,0)\), and take for each macro
\[
 w_{i,\pm}=\pm(\epsilon e_4+\epsilon^2 Jp_i), \qquad
 P_{i,\pm}=\frac{(1-\|w_{i,\pm}\|^2)p_i+2w_{i,\pm}}{1+\|w_{i,\pm}\|^2}.
\]
The local difference direction of either pole is \(e_4\); at an equator point it is \(e_4+\epsilon Jp_i\). For a specific pole/equator pair, the normal \(n\) with no fourth component, horizontal part \(p_i\) and signed third component equal to the ratio of the equator's positive radial factor to the pole's positive radial factor is orthogonal to both local difference directions. The two affine mean scores tie. All other equator macro clone pairs are strictly below because their horizontal dot products with \(p_i\) are strictly below one; the other pole has opposite mean score. More precisely, the clone difference score for any other equator contributes an \(O(\epsilon^2)|p_i\cdot Jp_j|\) term, so for fixed finite stock the strict sign remains true for sufficiently small \(\epsilon>0\). Distinct pole/equator pair directions span \(e_4,Jp_i\); their mean difference has nonzero third coordinate and is independent of this span. All four contact sites are therefore affinely independent. The checker selects \(\epsilon\) after the stock and directly computes every signed facet witness by exact rational affine cofactors, testing every real site. This gives an unbounded codegree example in a parallel class, with every one of its designated physical \(2+2\) tetrahedra.

These controls also clarify why a blanket \(K_{2,3}\)-free claim is false and why the split into skew and coplanar endpoint classes is necessary.

## 7. Independent replay

The standalone checker first enumerates all macro pair conditions by actual rational rank calculation and solves the remaining strict homogeneous linear inequalities in a two-dimensional nullspace, using the exhaustive cases \(a=1,a=-1,a=0\) with exact one-variable open interval bounds. For the cycle and bipyramids this reconstructs the entire intended qualifying graph. It independently enumerates the exact class inventory, verifies all skew-codegrees and the wedge count on those finite stocks, and tests true inscribed four-dimensional tetrahedral facet signs using literal five-coordinate affine cofactors on rational tangent lifts. No numerical tolerance is used.

The theorem is not a polynomial C6 independent-set construction. It shows that the straightforward idea of using an arbitrary dense high-chromatic line-intersection graph as a programmable degenerate macro-pair normal bank cannot simply ignore strict supporting geometry. In particular, a dense complete or near-quadratic bank of these special pairs is impossible. Sparse high-chromatic graphs and nonstrict multi-macro support architectures remain separate questions.
