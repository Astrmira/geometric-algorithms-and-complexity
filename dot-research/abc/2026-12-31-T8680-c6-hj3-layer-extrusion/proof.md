# C6: exact 64-point spatial embedding of 52 of the 61 HJ(4,3) lines

**Substantive partial extension.** Starting from the earlier direct saddle realization of \(HJ(4,2)\), there is an explicit rational configuration of all 64 labeled vertices of \(HJ(4,3)\) in \(\mathbb R^3\) such that 52 prescribed four-sets are full-dimensional geometric tetrahedra intersecting pairwise exactly in their common faces:
- all nine \(HJ(4,2)\) lines inside each of the four fixed-third-coordinate slices (36 lines);
- all 16 one-coordinate lines varying the third coordinate (vertical fibers).

The only missing Hales–Jewett lines are those varying the third coordinate together with one other coordinate (eight lines), or all three coordinates (one line). This is an exact geometric embedding of the specified subhypergraph on all its vertices, not the full 61-line cube, not a claim of regularity/Delaunay or four-dimensional facet realizability, and not a nonembeddability claim for the remaining nine.

The construction is a geometric **extrusion lemma** in three dimensions, using first-order tangent-separating planes combined with a previously non-affine base stock. Unlike clustering an existing exposed simplex facet in four dimensions (which has a single transversal obstruction), it preserves all the old slice tetrahedra together with full tetrahedra along the new fibers.

## 1. A sufficient extrusion geometry

Let \(p_i\in\mathbb R^3\), \(i=1,\ldots,N\), be a finite geometric tetrahedral family \(\mathcal F\), whose distinct tetrahedra intersect only in their common vertex sets (in this application at most one vertex). Choose a nonzero \(v\in\mathbb R^3\) and a rank-two linear projection \(\Pi:\mathbb R^3\to\mathbb R^2\) with kernel \(\mathbb R v\). Assume projected labels are distinct and:

- For each tetrahedron \(F\in\mathcal F\), its projected vertices form a convex quadrilateral, containing none of the other projected labels, even on its boundary.
- For each base vertex \(i\) choose a nonzero projected direction \(d_i^\perp\) such that for every incident tetrahedron \(F\ni i\) there is a plane-normal functional \(w_{Fi}\) on \(\mathbb R^2\) with
\[
 w_{Fi}\cdot(\Pi p_j-\Pi p_i)>0\quad(j\in F\setminus\{i\}),
 \qquad w_{Fi}\cdot d_i^\perp<0.
\]
Equivalently, this direction lies strictly outside each incident projected tangent cone, with a strict separating functional. The direction must work simultaneously for all incident tetrahedra, a stronger condition than individual projected convexity.

Choose any lifts \(d_i,e_i\in\mathbb R^3\) such that \(\Pi d_i=d_i^\perp\) and \(v,d_i,e_i\) are independent. Fix \(H>0\) sufficiently large that the finite base stock in four slices shifted by \(Hkv\), \(k=0,1,2,3\), is separated by a linear functional nonzero on \(v\). Define
\[
            p_{i,k}=p_i+H k v+\epsilon k^2 d_i+\epsilon^2 k^3 e_i .
\]
For all sufficiently small \(\epsilon>0\), every original tetrahedron in every layer \(k\), and every vertical four-set \(\{p_{i,k}:k=0,1,2,3\}\), is simultaneously a genuine geometrically compatible full-dimensional tetrahedron.

**Proof.**
1. In each layer, all base tetrahedra persist in dimension by continuity. Their contact relationships persist if each base pair had a strict separating affine plane putting exclusive vertices on opposite sides, through the common point if there was one: for a shared point translate the plane to the perturbed point; every finite strict inequality continues to hold. The base family in our application has exactly such planes (the saddle embedding). For disjoint pairs the same positive gap persists. This lemma is stated with that strict-separator condition on the base, as satisfied here; for shared singletons it also follows from the positive-cone separation lemma in the previous C6 packet.
2. Different slice layers stay disjoint by the large translation along \(v\). Distinct vertical tetrahedra project into shrinking neighborhoods of their distinct base projected points, so are disjoint for small \(\epsilon\).
3. Every vertical four-set is full-dimensional: its four parameters \(k\) give the cubic moment-parameter vectors \((k,k^2,k^3)\), followed by the independent linear vectors \(Hv,\epsilon d_i,\epsilon^2 e_i\) and a translation. If a slice tetrahedron's base \(F\) does not contain \(i\), its projection has a strict linear separation from \(\Pi p_i\) by the empty projected-quadrilateral condition. This persists between the perturbed projected tetrahedron and the projected vertical four-set.
4. Suppose \(i\in F\) in layer \(k\). Let \(n_0=\Pi^T w_{Fi}\) be its base separator normal, with \(n_0\cdot v=0\), \(n_0\cdot d_i<0\). Let \(t=Hv+2\epsilon k d_i+3\epsilon^2 k^2 e_i\) denote the vertical cubic's tangent derivative at \(k\). Adjust the separator to annihilate this tangent by
\[
       n_\epsilon=n_0-\frac{n_0\cdot t}{v\cdot t}v .
\]
For small \(\epsilon\) the denominator is positive and \(n_\epsilon\to n_0\). Through the shared point \(p_{i,k}\), its value on the other vertices of the slice tetrahedron remains strictly positive. For every other vertical parameter \(\ell\ne k\), the exact Taylor expansion gives
\[
\begin{split}
n_\epsilon\cdot(p_{i,\ell}-p_{i,k})
 &= (\ell-k)^2\left[\epsilon\, n_\epsilon\cdot d_i+
       \epsilon^2(\ell+2k)n_\epsilon\cdot e_i\right]<0
\end{split}
\]
for small positive \(\epsilon\), due to the strict wedge inequality. Thus this plane separates the two full tetrahedra with precisely their shared vertex on it.

The lemma gives exact geometric compatibility for sufficiently small parameter but not a numerical threshold in general. The application below fixes explicit rational parameters and proves every required inequality directly, so no infinitesimal assumption is used in the final geometry. The same proof handles any finite number of vertical layers (and any four-point vertical strings chosen from them), but vertical tetrahedra on overlapping sets of the same fiber cannot all be included indiscriminately; here there is just one per fiber.

## 2. Actual HJ(4,3) subhypergraph

Use the previous 16-point independent saddle base stock with matching \([1,0,3,2]\); it is a true geometric family of nine tetrahedra, with all 36 pair strict separators already verified. Its row and column labeling identifies the matched line with the standard HJ diagonal by the fixed column permutation.

A rational projection direction \(v\) close to \((-0.858128,0.503033,-0.102833)\) was found and rationalized. Use projection
\[
          \Pi(x,y,z)=(v_y x-v_x y,\,v_z x-v_x z)
\]
with \(v_x\ne0\). Explicit projected direction and separator data are in data.json as integers, not floating-point angles. There are 16 projected free directions \(d_i^\perp\), with a separate \(w_{Fi}\) for each of the 36 vertex/tetrahedron incidences. The checker verifies all these exact incident inequalities and the nonincident projection separation conditions; they are not presumed from a rendered projection. It uses explicit lifts \(d_i=(0,d^x_i,d^y_i)\), \(e_i=(0,-d^y_i,d^x_i)\) with appropriate common scale, whose projected directions have the required positive scaling since \(v_x<0\). All determinants \(\det(v,d_i,e_i)\) are nonzero.

Use \(H=20\) and \(\epsilon=10^{-10}\), with all direction coefficients normalized by the fixed positive scale \(10^{10}\) in the explicit formula. The base stock, direction vectors, and all normals are rational. The 64 coordinate triples have a common integer denominator, and all 52 tetrahedral volume determinants are nonzero. Each horizontal slice contains exactly the nine desired base-family lines, and the 16 vertical tetrahedron labels correspond to fixed first two word coordinates and varying third symbol. Column permutation relabeling within every slice restores the ordinary HJ diagonal.

## 3. Sharp limitation of the single-axis layered architecture

For a fixed choice of vertical fibers (all lines varying the third coordinate), one can permute its four layer labels arbitrarily and independently for each fiber. This may allow some originally mixed lines to become horizontal, at the cost of others. But within the architecture in which every realized **nonvertical** HJ line is placed entirely in one of these layers, no more than 52 lines can be realized. This is a combinatorial counting bound on that architecture, not a general geometric upper bound.

Indeed each nonvertical line projects to one of the nine HJ(4,2) base lines. For each base line, exactly five HJ(4,3) lines project to it: the four copies at constant third symbol, and the one synchronized-variable copy with the third symbol varying according to that base line's variable. If all four constant-symbol copies were horizontal, the four independent layer permutations for its four base vertices would agree at every third symbol, hence coincide. The synchronized copy would then put its four vertices into four distinct layers (each time uses a different symbol), so could not also be horizontal. Therefore at most four of the five projecting lines can be placed horizontally for each base line. This gives at most \(9\cdot4=36\) horizontal lines plus 16 vertical lines, and the actual geometry attains 52. Realizing the missing nine will require a different model, cross-layer tetrahedra, or genuinely different fiber organization, rather than merely independently permuting slice labels along the present fibers.

## 4. Exact replay

Run `node check.mjs data.json (no dependencies). It constructs all points using exact integer homogeneous coordinates, checks every tetra volume and explicitly chooses a strict affine separating plane for **all 1,326 distinct tetrahedron pairs**. For any shared vertex the plane passes exactly through that perturbed shared point, with all exclusive vertices on strict opposite sides. For disjoint tetrahedra there is a positive separating gap; an affine threshold can be placed strictly between the two score intervals. Thus the pairwise geometric embedding condition is fully certified, not inferred from the limiting lemma.

The pair inventory:
- 144 same-slice pairs, using exact base normals shifted to the perturbed common vertex when necessary;
- 486 different-slice pairs;
- 120 pairs of different vertical tetrahedra;
- 432 nonincident slice/vertical pairs, using explicit projected supporting polygon-edge separation;
- 144 incident slice/vertical pairs, corrected normals orthogonal to the exact vertical cubic tangent as displayed.

All 52 nonzero volumes, projection/wedge signs, separators and margins pass, 3,206 exact assertions. The complete 64 integer coordinate triples, 52 tetrahedron index sets, volume determinants and full exact 1,326 normal/margin certificates are archived; the result slices are only for convenient storage. No approximate projection direction, angle search or optimization tolerance remains in the final bank.

The theorem is a new constructive partial extension of the prior \(n=2\) actual HJ result. It is still far from the density-Hales–Jewett all-lines family needed for the C6 asymptotic four-polytope/transversal question; the additional nine lines and regular realization for this stock are not established.
