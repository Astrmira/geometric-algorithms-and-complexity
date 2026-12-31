# C6 — Arbitrarily large mandatory same-macro selector cliques under generic second jets

## Geometric statement and exact scope

For every integer \(N\ge4\), there is a finite full-dimensional simplicial old polytope on rational unit \(S^3\) vertices, an old macro graph \(H\) with \(\chi(H)\le3\) hitting an edge of every old tetrahedral facet, and an actual rational analytic spherical refinement of just one macro into \(N\) distinct **collinear first-order velocity labels**, with generic second jets (in the sense of the second-jet sector-coloring theorem), with the following property.

For every unordered pair of the \(N\) velocity labels, and every sufficiently small positive common scale, there is a genuine strict four-vertex cross tetrahedral facet consisting of exactly that pair and two distinct other macros. The three involved macros contain **no** edge of the prescribed old hitting graph \(H\).

Consequently a purely same-macro selector strategy requiring a local selector edge inside every repeated-macro cross facet not already containing a macro \(H\)-edge must include **all** \(\binom N2\) pairs in its local graph. That selector graph has chromatic number \(N\), even though the macro hitting graph is 3-colorable and the only nontrivial first-order velocity stock is a line and has generic second jets. Our construction uses \(K=\binom N2+1\) projected support sectors, so this mechanism can require local selector chromatic number of order \(\sqrt K\). This is a genuine obstruction to dropping sector dependence from that local methodology. It is **not** a lower bound on the actual global weak chromatic number or independence number of these inscribed polytopes: macro colors may distinguish a facet even when its macro tripod does not contain an edge of \(H\). In fact the two other macros here are consecutive polygon labels and can receive distinct macro colors. No all-polytopes C6 closure is asserted.

## A support polygon engineered from all pairs

Place the special macro at \(p_0=e_0\) and write its tangent coordinates as \((e,f,g)\). Let the collinear velocity labels be \(u_s=s e\), where \(s\) ranges through \(s_i=16^i\), \(0\le i<N\). Initially choose the tangential second jets
\[
                           a_s=s^3 f+s^4 g .
\]
For every pair \(a<b\) in this label set put
\[
       x=2(a+b),\qquad h=2(a^2+4ab+b^2),\qquad
       \ell=2ab(a+b),\qquad v=x f-g .
\]
We want the old support normal at the special macro to be \(n_0=h p_0+v\) and its first-order tangential correction's \(e\)-component to be \(\ell\). Then the normalized second-order score in that cluster is exactly
\[
  \ell s+v\cdot a_s-\tfrac12h s^2
             =-(s-a)^2(s-b)^2+a^2b^2 ,
\]
which has precisely \(a,b\) as its maximizing labels with a strict gap to every other label.

The \(\binom N2\) points \((x,h)\) are distinct and, ordered by the larger value \(b\) and then smaller \(a\), lie on a strictly convex piecewise-linear chain (strictly increasing consecutive secant slopes). Here are explicit sufficient inequalities. Within any fixed \(b\) group, the consecutive secant slope is \(4b+a+a'\), strictly increasing as the smaller labels increase. Between groups \(b\) and \(b'=16b\), their consecutive smaller endpoints satisfy \(0<a,a'\le b/16\). The between-group slope lies strictly between \(15b\) and \(18b\): the numerator after cancelling the common factor two lies between
\[
 [256-(1+4/16+1/16^2)]b^2
 \quad\text{and}\quad [256+4+1/16^2]b^2,
\]
while the positive denominator \(b'+a'-b-a\) lies between \((16-1-1/16)b\) and \((16+1/16)b\). These cross-group slopes exceed \(4b+2b/16\) (the previous group's slopes) and are less than \(4b'=64b\) (the next group's slopes). If an end group contains only one pair, consecutive cross-group slopes are still strictly increasing by the factor 16. Thus the full list is strictly convex.

Let \(P=\binom N2\). Take its \(P-1\) consecutive secant lines, plus one affine line through each end point with strictly smaller, respectively strictly greater, slope than the adjacent secant (use minus/plus one). Write each line \(y=m_j x-b_j\). Their maximum interpolates every listed \((x,h)\) exactly, and at the \(j\)-th listed point exactly two consecutive lines attain the maximum; every other line is strictly lower. Let
\[
                    \widehat r_j=(m_j,b_j),\quad 1\le j\le P+1 .
\]
These are the planar projected old chord points. By construction
\(\max_j (x,-1)\cdot\widehat r_j=h\) at each pair's specified \(x\), with exactly two adjacent indices attaining it. They form a strictly convex chain in their own increasing first-coordinate order: consecutive secant slopes on \((m_j,b_j)\) are the strictly increasing intersection \(x\)-coordinates of those lines. In particular all their ordered triples have strictly positive affine orientation; each is exposed on the lower part of their convex hull by some direction \((x,-1)\) between consecutive intersection abscissae.

## Real sphere macros with a bounded-color facet hitting graph

Choose free positive rational or integer coordinates \(z_j\) in direction \(e\), and take the other old sphere macros as the inverse stereographic points for \(r_j=(z_j,m_j,b_j)\):
\[
           p_j=\left(
                 \frac{\|r_j\|^2-1}{\|r_j\|^2+1},\
                 \frac{2r_j}{\|r_j\|^2+1}
                 \right).
\]
For the macro \(p_0\), these have precisely the normalized tangent chords \(p_j^\perp/(1-p_{j0})=r_j\). Their projections on the plane perpendicular to \(e\) are the engineered \(\widehat r_j\), regardless of \(z_j\).

We choose the free \(z_j\) inductively large enough that, for every increasing index subset, both the ordered affine determinant on four chord points \(r_j\in\mathbb R^3\) and the ordered affine determinant on five paraboloid points \((r_j,\|r_j\|^2)\in\mathbb R^4\) have positive sign. Use row coordinates \((1,z,m,b)\) and \((1,z,m,b,\|r\|^2)\), respectively. As the newest \(z_j\to+\infty\), the first determinant is a linear polynomial with strictly positive leading coefficient from its earlier three projected points, and the second is a quadratic polynomial with strictly positive leading coefficient from its earlier four chord points. Expansion along the newest row proves both signs (zero-based row/column parities \(3+1\) and \(4+4\) are even). The projected triple signs are already strictly positive. Finitely many constraints are handled by choosing a sufficiently large **integer** at each step. This is a direct proof of the required moment-curve-like orientations, not an assumption that arbitrary points placed on a plane are cyclic.

The invertible linear homogeneous coordinate transform \((x_0,x_e,x_f,x_g,w)\mapsto(w-x_0,x_e,x_f,x_g,w+x_0)\) sends \(p_j\)'s homogeneous vectors to positive multiples of \((1,r_j,\|r_j\|^2)\), and sends \(p_0\) to a positive multiple of \((0,0,0,0,1)\). Thus every old five-vertex homogeneous determinant is nonzero: a subset not containing \(p_0\) uses the positive ordered-five determinant; a subset containing \(p_0\) reduces to an ordered-four chord determinant. The old polytope is full-dimensional and simplicial, and every distinct sphere position is a vertex.

An old facet containing \(p_0\) corresponds under this transform to a supporting triangle of the 3D chord stock (its homogeneous support form vanishes in the last coefficient); an old facet not containing \(p_0\) gives a supporting tetrahedron of the 4D paraboloid stock. Each such supported triangle or tetrahedron contains a **linearly consecutive pair** of base indices in their \(j\)-order. Indeed, for an ordered \(d\)-subset defining a support, inserting a missing ordered point into its determinant has sign determined by the parity of the number of selected points following it, because every ordered \((d+1)\)-determinant is positive. If none of the selected vertices is linearly consecutive, every interior gap between selected indices is occupied by a missing point. Two adjacent such gaps give opposite support signs, impossible. This elementary evenness argument applies for both \(d=3\) and \(4\).

Put an edge of \(H\) between base indices \(i,j\) if \(|i-j|>1\) and their residues modulo 3 differ; keep \(p_0\) isolated. This graph has at most three colors. Every old facet has at least three base vertices including a consecutive pair \(j,j+1\). A third distinct base vertex \(k\) is either nonconsecutive to both, in which case it differs in residue from at least one, or consecutive to one and at distance two from the other, which differs in residue. Thus \(H\) hits every old tetrahedral facet. However each engineered adjacent pair of other macros, together with \(p_0\), contains no \(H\)-edge.

## Generic second jets and actual strict cross tetrahedra

If needed, perturb the tangential jets \(a_s\) by arbitrarily small independent rational amounts in the \(f,g\) plane. For the finitely many sector lifts of the nominal line, the affine independence of any at most four lifted labels is a finite collection of nonzero polynomial conditions in these independent plane jets. Each projected plane coordinate can be prescribed independently, so those conditions define a dense open set. Thus one can choose the perturbations small and rational so that the second jets are generic in the previous theorem.

For each pair \(a,b\), adjust its coefficient \(\ell\) slightly to preserve equality of the two second-order scores: the difference varies with \(\ell\) by \(a-b\ne0\). All strict score gaps to the other labels persist by continuity and finiteness. The old normal \(n_0=h p_0+x f-g\) still has score \(h\) at precisely the special macro and the two corresponding consecutive other macros, and strict gaps to all other old macros, since its \(e\)-component is zero and the engineered support identities are unchanged.

Use the explicit actual sphere paths
\[
             X_s(\epsilon)=
       \frac{(1-\|y_s\|^2)p_0+2y_s}{1+\|y_s\|^2},
       \qquad y_s=\tfrac12(\epsilon s e+\epsilon^2 a_s).
\]
These satisfy exactly the prescribed first and second jets, with rational sphere coordinates for rational \(\epsilon\). For the two macros associated with the selected pair, choose a first-order normal correction \(n_1\) whose \(e\)-component is the adjusted \(\ell\) and which also satisfies
\[
                      n_1\cdot(p_j-p_0)=
                      n_1\cdot(p_{j+1}-p_0)=0.
\]
Such a choice is possible: dividing by \(1-p_{j0}>0\) expresses each old tie as its radial component equal to the tangent dot product with \(r_j\), and the two transverse projected chord points differ. The difference equation can therefore be satisfied by an appropriate \(f,g\) component while holding the \(e\) coefficient fixed, then choose the radial component. The leading normal \(n_0+\epsilon n_1\) gives equal pair scores through second order by construction. Its three old/fine tie errors are \(O(\epsilon^3)\) for the fine pair equality, \(O(\epsilon^2)\) for equality of one fine point with either other macro.

One can correct the normal exactly by \(O(\epsilon^2)\): impose the three linear orthogonality equations to the pair difference divided by \(\epsilon\), and the two fine-to-old macro difference vectors. Their coefficient matrix has rank three uniformly near zero. Indeed its limit rows are \((a-b)e\) and \(p_j-p_0,p_{j+1}-p_0\). The two old chords are independent, and \(e\) cannot be in their plane: any combination with vanishing radial coordinate would have tangent projection proportional to \(r_j-r_{j+1}\), whose transverse projection is nonzero. Use a fixed invertible three-column minor of this limit to solve for the correction. The scaled residuals are \(O(\epsilon^2)\), so the correcting normal exists with the stated size.

This changes fine within-macro score differences only by \(O(\epsilon^3)\), preserving the strict order-\(\epsilon^2\) gaps to all other fine labels; all other old macros retain their strict order-one gaps. The same rank argument gives affine independence of the four selected vertices, so the maximum set under this corrected actual support is a strict tetrahedral facet, not an abstract tied triple or an arbitrary four-subset of a nonsimplicial face. It contains just the pair \(X_a,X_b\) from the refined macro and its designated two consecutive unrefined macros. There are finitely many pairs for a fixed \(N\), hence all these facets exist simultaneously for every sufficiently small common positive scale. Each achieves the required absence of macro H edges.

## Independent exact replay

Run `node check.mjs` (Node 18+, no dependencies). It constructs the convex support lines with exact rational arithmetic, chooses integer \(z_j\) inductively by the determinant signs above, tests all old affine independence conditions and the actual old facet hitting graph, then chooses small rational independent second-jet perturbations and checks their sector lifts. Every designed pair's adjusted second-order gap is independently tested.

At each of two positive rational scales, the checker constructs all actual sphere points and computes the actual supporting hyperplane for **each** designed four-tuple by homogeneous integer cofactors, tests nonzero affine rank and exact equality of those four vertices, and verifies strict support inequalities for every other vertex. For \(N=4,5,6\) this gives 62 different pair-scale strict facets, with old macro sizes 8,12,17, old H chromatic upper bound three, and 17,711 exact assertions. The degree and bit sizes are intentionally large enough to resolve the genuine asymptotic gaps in exact arithmetic. These finite controls verify true sphere geometry, not abstract facet incidence or an unrealized perturbation system.
