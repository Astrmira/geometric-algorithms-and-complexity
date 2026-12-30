# C6: exact near-cospherical radial transfer and the visible-triangle history of positive regular heights

## Statement and scope

Let \(u_1,\ldots,u_n\) be distinct points of the unit sphere \(S^2\subset\mathbb R^3\), every four affinely independent. Assign arbitrary real heights \(w_i\) such that every five lifted rows \((u_i,w_i,1)\) are linearly independent. Write \(\mathcal T_w\) for the ordinary lower regular tetrahedralization of the convex hull of the \(u_i\) from those lifts; there are no nonvertex sites, since all directions lie on the sphere.

For sufficiently small \(\epsilon>0\), the real physical points
\[
 P_i=(1+\epsilon w_i)u_i
\]
have *exactly* \(\mathcal T_w\) as their unweighted Euclidean Delaunay tetrahedralization, and exactly the original direction-stock hull triangles as their physical supporting hull triangles. Inverse stereographic projection of the \(P_i\) to \(S^3\), with the pole added, thus realizes all those regular tetrahedra as true inscribed four-dimensional facets, with exactly the pole-cones over the direction-stock hull triangles as the other facets. Their physical radial spread may be made arbitrarily small, including considerably smaller than any inverse polynomial. For rational direction/height inputs of at most \(B\) bits per coordinate, a rational dyadic \(\epsilon=2^{-O(B)}\) suffices for the strict facet equivalence; imposing any smaller spread requires only the additional requested precision. The finite support sign conditions do not scale with the number of potential facets except through the coordinate bound.

This is a comparable-radii transfer, not the previously studied **radially extremely separated lexicographic physical radii**. Heights \(w_i\) may be highly separated while the actual radii \(1+\epsilon w_i\) remain arbitrarily close to each other. The transfer opens the concrete problem of large facet transversals for regular tetrahedralizations of spherical direction stocks. It does not yet prove a polynomial-saving construction or a universal independence lower bound for that regular model.

There is a further exact description for the subclass of *positive extreme regular heights*, where each newly inserted height is strictly above every affine height plane through four previous direction sites when evaluated at the new direction. Ordinary arbitrary increasing heights without this condition are not claimed to have that description. In this subclass:

* Its full physical tetrahedron inventory is the visible-triangle history of incremental insertion into the ordinary convex hull of the \(S^2\) direction sites: at each insertion, cone the new label to every then-visible old hull triangle. These tetrahedra persist.
* For a uniformly random insertion permutation of **any fixed spherical stock**, the expected number of those finite physical tetrahedra is exactly \(4n+10-12H_n\), where \(H_n=\sum_{j=1}^n1/j\), for \(n\ge4\). Consequently \(E\alpha(Q)\ge186n/625\), uniformly over the choices of admissible extreme heights after the order is chosen. In particular random order by itself is not a polynomial-saving mechanism in this model.
* For an adversarial monotone cyclic direction stock one can instead have \((n-3)(n-2)/2\) real tetrahedra, with the same arbitrarily small physical radial spread; nevertheless the alternating chronological labels are independent. Thus quadratic true facet density alone does not decide high transversality.

## 1. Exact transfer, including the physical outer hull

For the unweighted physical squared-norm lift use homogeneous rows
\[
 (P_i,\|P_i\|^2,1)=
 ((1+\epsilon w_i)u_i,1+2\epsilon w_i+\epsilon^2w_i^2,1).
\]
Subtract the constant column from the squared-norm column and factor a positive \(\epsilon\). A sorted five-row determinant divided by \(\epsilon\) is then the determinant of the rows
\[
 ((1+\epsilon w_i)u_i,\,2w_i+\epsilon w_i^2,\,1),
\]
which converges to twice the regular-height determinant of \((u_i,w_i,1)\). All these latter determinants are nonzero. Likewise every sorted physical four-row affine determinant converges to the corresponding nonzero affine determinant for the unperturbed direction stock. Since there are finitely many such tests, every affine and cospherical sign agrees with the sign required by the regular tetrahedralization when \(\epsilon\) is sufficiently small and positive.

More explicitly, for four affine-independent projected vertices the determinant on those four plus a fifth label, with the lift column fourth and constant column fifth, has sign equal to the **negative** product of the four-row affine orientation sign and the lifted-height residual at the fifth label, by subtracting the affine interpolation plane and expanding in the norm column. The corresponding regular-height test uses the same determinants with \(w_i\) in that column. Hence the coincidence of signs is precisely the equality of all Delaunay and regular tetrahedra. This preserves the full list, not just a designated subcollection of empty supports.

The affine orientation signs likewise determine all true supporting triangles of the physical hull and agree with the unperturbed sphere directions. Every direction was exposed as a vertex by its own radial linear functional; the strict gap \(\langle u_i,u_i-u_j\rangle=1-u_i\cdot u_j>0\) persists under sufficiently small radial perturbation, giving all sites as actual physical convex hull vertices. General position excludes degeneracies. Inverse stereographic projection with pole then identifies exactly the finite Delaunay tetrahedra and pole-plus-hull-triangle facets as claimed.

The determinant expressions after dividing by \(\epsilon\) are bounded-degree polynomials with rational coefficients in the rational-input case; each coefficient involves only a constant number of \(B\)-bit input values. Clearing the constant number of denominators in any test gives integer coefficients of magnitude \(2^{O(B)}\) with a nonzero constant coefficient. Choosing a dyadic \(\epsilon=2^{-CB}\) with a sufficiently large absolute \(C\) ensures that the constant term dominates the sum of the others, simultaneously for every test. The same bound ensures positive radii and preserves the vertex exposure gap. This gives the claimed precision; if a radial spread less than \(\rho>0\) is required, decrease \(\epsilon\) further so \(\epsilon\max_i|w_i|<\rho\). Thus no relative spread obstruction remains for a prescribed finite generic regular triangulation.

## 2. Positive extreme heights give exactly the conflict history of the direction hull

Take the spherical directions in any order. The new direction is always outside the convex hull of the earlier directions, because every distinct direction is strictly exposed by itself on the strictly convex sphere. Choose its lifted height so large that it lies strictly above every previous four-label affine interpolation plane evaluated at its direction. Such a choice always exists and can be rational for rational inputs; it also ensures the absence of all new lifted degeneracies.

All old regular tetrahedra remain lower regular tetrahedra, since their supporting planes remain strictly below the new height. No nonlower old four-tuple becomes lower when another label is added. The old regular triangulation fills the old 3D direction hull. Adding the new exterior direction expands it by the tetrahedral cones from that point to its visible old hull triangles, with disjoint interiors. Any new tetrahedron has the new vertex as its only new label; because all old tetrahedra remain, its base must be a visible old hull triangle. Conversely the entire expanded region must be filled by these incident cones. Thus the positive-extreme regular triangulation is precisely a placing tetrahedralization (the union over its entire insertion history of these cones).

This description is genuinely different from fixed-axis or finite-axis physical-height insertion: here the site directions are arbitrary on the sphere, extreme separation is in the auxiliary regular **weights**, and the resulting actual physical point radii can all be arbitrarily near one. In a planar stereographic chart on the direction sphere, the visible old hull triangles correspond to old empty spherical cap triangles whose caps contain the newly inserted direction, i.e. the ordinary conflict history of incremental planar Delaunay in that chart, including cap-to-exterior-circle cases. We need only the spatial hull description.

## 3. Random insertion: exact tetrahedron expectation on every stock

Let \(d_k\) be the degree of the newly inserted \(k\)-th direction in the 3D convex hull of the first \(k\) directions. A simplicial 3D convex hull on \(k\ge4\) spherical vertices has exactly \(2k-4\) triangular facets and \(3k-6\) edges by Euler. All those vertices remain extreme. The newly added hull triangles are exactly the \(d_k\) triangles incident to the new vertex, and all other retained hull triangles were already present. If \(v_k\) old triangles are visible and removed, the change in facet count therefore gives
\[
 d_k-v_k=(2k-4)-(2(k-1)-4)=2,
 \qquad v_k=d_k-2.
\]
Section 2 gives exactly this many new regular and physical tetrahedra. Initially \(k=4\) there is one tetrahedron, so total \(F_n=1+\sum_{k=5}^n(d_k-2)\).

For a uniformly random permutation of a fixed spherical stock, condition on the unordered set of the first \(k\) labels. Its last label is uniform in that set; the average degree in the hull graph on that set is \((6k-12)/k=6-12/k\). Thus exactly
\[
 E F_n=1+\sum_{k=5}^n(4-12/k)=4n+10-12H_n.
\]
No spatial probability distribution of directions is involved. This backward analysis is uniform over any subsequent choices of extreme heights realizing the same placing history.

For any realized facet inventory, choose each of its \(n\) physical labels independently with probability \(p=2/5\), omit the pole, and delete one selected label per entirely selected physical tetrahedron. The expected remaining independent-set size is at least \(pn-p^4F_n\). Taking first the bound for each fixed stock/order and then the random order expectation gives
\[
 E\alpha(Q)\ge \frac25 n-\left(\frac25\right)^4(4n+10-12H_n)
           \ge\frac{186}{625}n\quad(n\ge4).
\]
By Markov the number of tetrahedra is \(O(n\omega(n))\) with probability tending to one for any diverging \(\omega(n)\). Optimizing \(p\) in the same alteration bound then yields \(\alpha(Q)=\Omega(n/\omega(n)^{1/3})\) with probability tending to one. These statements concern a random insertion permutation, not an unrestricted arbitrary-height regular triangulation or an adversarial order.

## 4. Quadratically many tetrahedra with comparable radii are possible, still not high transversal

Take rational unit directions obtained by inverse stereography of the planar parabola \((t,t^2)\) with distinct strictly increasing positive rational parameters \(t\). The homogeneous direction rows are
\[
 (2t,2t^2,t^2+t^4-1,\ 1+t^2+t^4).
\]
By elementary column operations their 4-row orientation determinant is a nonzero fixed factor times \(\det(1,t,t^2,t^4)\). This alternant is the Vandermonde determinant times the sum of the four parameters: dividing by the Vandermonde leaves a symmetric homogeneous linear polynomial, and its coefficient is one by expansion. Thus every sorted four-tuple has the same nonzero affine orientation sign.

The old 3D convex hull of \(k\) such directions has supporting triangles exactly
\[
 \{1,i,i+1\}\ (2\le i\le k-1),\qquad
 \{i,i+1,k\}\ (1\le i\le k-2).
\]
Indeed for a triple \(a<b<c\), appending a fourth label changes the sign by the parity of the number of triple indices greater than it; all other labels yield the same sign exactly when either \(a=1,c=b+1\) or \(b=a+1,c=k\). This is the familiar cyclic 3-polytope description, here obtained directly.

Insert increasing \(t\) and choose positive extreme regular heights. The visible old hull triangles when inserting \(k\) are exactly \(\{i,i+1,k-1\}\) with \(1\le i\le k-3\). Thus the actual Delaunay tetrahedra after radial transfer are exactly
\[
 \{i,i+1,k-1,k\}\quad(4\le k\le n,\ 1\le i\le k-3).
\]
There are \((n-3)(n-2)/2\) of these, while every one contains a consecutive pair of chronological indices. Taking the alternating labels and omitting the pole gives an independent set of size at least \(\lceil n/2\rceil\). Unlike the random-order regime the actual physical Delaunay graph can here be nearly or fully dense, yet this does not force a small independent set of the facet hypergraph. This is a clean comparable-scale negative control, not a restriction on arbitrary cyclic direction regular heights.

## 5. Independent exact replay

The companion native Python script constructs 12 literal rational sphere direction stocks (110 physical points total), four with arbitrary generic integer regular heights, four with positive extreme heights on free directions, and four monotone cyclic-parabola stocks with positive extreme heights. It exactly solves old affine interpolation values to choose extreme weights when requested. For every bank it takes \(\epsilon\) small with actual radial variation strictly less than \(2^{-20}\). It compares all 2,043 affine and 2,542 lifted five-row signs, then independently enumerates all lower regular tetrahedra (12,710 support signs), all physical unweighted Delaunay tetrahedra (12,710 signs), both old and new spatial hull triangles (8,172 signs each), and all actual stereographic \(S^3\) facets including the pole (22,925 support signs), with exact integer homogeneous determinant arithmetic. All 215 regular tetrahedra and 387 actual sphere facets agree. In the eight extreme banks all 176 tetrahedra agree with the explicit placing history, checked by 392 old triangle visibility comparisons and exact degree accounting, including the quadratic cyclic formula and alternating independent sets. No floating approximate Delaunay computation is used.

A separate expectation replay enumerates every insertion permutation of four fixed spherical stocks (sizes 6,7,8,6) with cached exact convex hulls for every relevant prefix subset: 46,800 complete permutations and 6,080 prefix-hull support signs. The exact means \(23/5,241/35,657/70,23/5\) agree with \(4n+10-12H_n\). All controls passed native Python.

The exact transfer is general for arbitrary generic heights, while the placing history and random-order bound are specific to the positive-extreme regular-height construction. The major remaining question for this comparable-scale route is whether spherical direction stocks and non-extreme regular height bank choices can force a polynomially small independence set, or whether an additional uniform obstruction holds. No answer to that unrestricted question is asserted here.
