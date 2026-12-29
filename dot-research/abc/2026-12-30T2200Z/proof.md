# Linear degree-three edges in noncyclic lexicographic complete Delaunay triangulations

This is a new C5 structural bound for the ordinary physical lexicographic lifting family, not the unrestricted triple leading coefficient. It expands beyond cyclic affine order types. A second, strictly scoped consequence concerns actual sphere stocks with the same affine order and only strong missing pairs.

## 1. An explicit true 3D lexicographic complete triangulation

Fix n>=4, a permutation s_i of 1,...,n, and arbitrary signs sigma_i in {-1,1}. The planar sites a_i=(s_i,s_i²) are all in strict convex position; every subset has its induced cyclic order. Set B=n², L=100000 B^4 and genuine integer 3D points
\[
p_i=(s_i,s_i^2,z_i),\quad z_i=0\ (i=1,2,3),\qquad
z_i=\sigma_i L^i\ (i\ge4).
\]
The projected strict exposure of each planar label makes every spatial label a hull vertex. Coordinates use O(n log n) bits.

The essential Delaunay-lifting operations use strict inequalities, so this is one explicit representative of the usual signed lexicographic Delaunay lifting of an arbitrary convex polygon (see Gonska–Padrol, *Many neighborly inscribed polytopes and Delaunay triangulations*, arXiv:1308.5798, DOI 10.46298/dmtcs.2389, on D-liftings). We give a separate elementary proof for these integer stocks.

A planar homogeneous three-minor over (1,x,y) is a nonzero integer of absolute value in [1,6B²]. An affine spatial four-minor with largest height magnitude Z=|z_t| has its term at that label of magnitude at least Z, and the sum of the other three terms has magnitude at most 18 B² Z/L. Thus |det|>=Z/2. This proves affine GP and gives the claimed height-dominance signs. For an older triple plane z=alpha x+beta y+gamma, Cramer with the planar matrix bounds each coefficient by 6B² max(B,Z), and its value at a new projected site by 18B³ max(B,Z). The newly inserted height has larger magnitude. Therefore a positive insertion sees precisely the upper hull facets of the preceding stock, a negative insertion the lower facets; no vertical facet exists (all projected triples noncollinear).

For each older nondegenerate tetrahedron its monic circumsphere has function
\[
f=x^2+y^2+z^2+c_x x+c_y y+c_z z+c_0.
\]
The Cramer determinant for c_z replaces the height column by -||p||² and has magnitude <=72B² Z², because every squared norm is <=3 Z². Divide by |det|>=Z/2 to get |c_z|<=144 B² Z. For the other three replacement columns the same termwise determinant bound with a height factor gives numerator <=72B² Z³ and |c_x|,|c_y|,|c_0|<=144B² Z². If the new absolute height is H>=LZ, then
\[
 f(p_{new})\ge H^2-144B^2 ZH-432B^3 Z^2>0.
\]
Consequently each new point is strictly outside every sphere through an older tetrahedron; all old empty tetrahedra remain empty, and no five-point cospherical degeneracy occurs. Every new tetrahedron is a cone from the new site over a visible older hull triangle: old tetrahedra already triangulate the old hull, so the new tetrahedra cover exactly the exterior region, which is triangulated uniquely by coning its visible facets. This can be seen directly by the central rays from the new exterior point; any segment from a new tetrahedron's interior to the new apex meets the old hull at its visible boundary triangle. Equivalently, no additional old-only tetrahedron can enter Delaunay since an older nonempty witness stays, and every tetra of the new triangulation containing the new point must adjoin a visible old boundary face. Thus this is the actual strict Delaunay triangulation, not an arbitrary lift.

The upper/lower hull triangulate the convex projected polygon. Inserting the new projected extreme splits one edge of its previous cyclic-order boundary. The visible surface is replaced by the fan from the new site over all old polygon edges except that split edge, and the opposite surface gains just the ear triangle over the split edge. This follows by coning the visible disk boundary, which is exactly the old planar polygon cycle. The exceptional cone face over the split edge projects outside the old polygon and belongs to the opposite surface; all other cone faces form the fan on the newly updated visible side.

Every old vertex belongs to the visible triangulation, hence the new apex connects to every old label in the actual Delaunay via cone tetrahedra. Induction from n=4 gives complete one-skeleton. Every new edge is initially a hull edge, as each old endpoint appears on the visible disk boundary.

The same combinatorial analysis holds for any signed lexicographic height placement having these visibility and strict older-sphere properties, and any strictly convex projected polygon. We use the displayed integer family for independent verification.

## 2. Exact ear charge

Let an interior edge e have final tetrahedron degree 3 in the complete triangulation. If e existed after the initial tetrahedron, charge it to one of its six edges. Otherwise e joins a newly added apex to an old vertex v. Its initial tetrahedron degree is the number of visible planar triangles incident with v. This is 1 exactly when v is an ear vertex of that visible planar triangulation.

An edge born on the physical hull can cease to be there only at the first later insertion seeing both hull triangles containing it. That insertion adds two incident tetrahedra. If one adjacent face is visible, one incident tetrahedron is added and the edge remains on the hull (one new cone face replaces its old visible face); if neither is visible, none is added. Once interior, the edge cannot lie on any later visible hull triangle, so its degree is fixed. Thus an interior final degree-3 edge not present at the first tetrahedron MUST have initial degree 1 at its birth; each such edge is indexed by its unique insertion and its ear vertex.

At four sites each hull side is a quadrilateral triangulation with two ears. An insertion seeing a given side resets that side to a fan on the new polygon, which has exactly two ears; an insertion seeing the opposite side merely appends one ear triangle, increasing the first side's ear count by at most one. (It creates one new ear and can destroy previous ears at the adjacent sites.) For one sign, between consecutive insertions of that sign, the number of opposite-sign insertions bounds the possible ear-count increase above two. Those intervening insertions are disjoint across the same-sign charges. Summing the ear count seen at all n−4 later insertions over both signs gives at most
\[
2(n-4)+(n-4)=3(n-4).
\]
Adding the six initial edges,
\[
\boxed{\#\{\text{interior degree-3 edges}\}\le 3n-6.}
\]
The bound requires no cyclic affine order. Our exact controls have up to 26 such edges for n=20 and include hulls with only one universal hull vertex.

## 3. Scope for arbitrary true ball stocks of this affine order

Let P' be any physical affine/lifted-GP realization of the same affine order type, with true ball pair graph G. Such an order type guarantees existence of a complete geometric triangulation: transfer the displayed complete triangulation by the orientation signs. More explicitly, each tetrahedron's orientations, pairwise simplex intersections (determined by minimal affine circuits), and hull incidences are unchanged, so the realized simplicial complex is embedded with the same boundary; it fills the convex hull. For an ordinary 3D triangulation, a complete one-skeleton uniquely determines the triangulation (Padrol–Philippe–Santos, *Many regular triangulations and many polytopes*, arXiv:2207.01985, Lemma 4.13), which can also be proved directly by the fact that a candidate tetrahedron in a GP convex stock is prohibited whenever one of its triangular faces is pierced by a segment between two outside labels (an affine 2/3 Radon circuit); any incompatible candidate tetra must have such a conflicting pair.

Assume EVERY missing pair in G is strong, i.e. it has exactly three single-label unlockers, equivalently one blocker triple. The previous simultaneous-flip theorem gives two actual Delaunay tetrahedra forming a convex bipyramid for each such pair. These bipyramids are tetrahedron-disjoint, and the replacement 2-to-3 flips can be made simultaneously, adding all missing edges. The resulting complete geometric triangulation must be the unique order-type-transferred lexicographic triangulation above. Each added edge is interior degree 3: its star consists of its three replacement tetrahedra, and none crosses the common boundary of its own bipyramid. By the ear charge there are at most 3n−6 strong missing pairs. All old labels remain hull vertices (affine order type); hence the exact triple formula gives
\[
\boxed{b_3(P')\le (n-2)^2+3n-6\quad\text{if all missing pairs are strong}.}
\]
No equivalent implication is currently proved when there are weak missing pairs. In particular, one must not transfer the degree-three edge bound to an arbitrary noncomplete triangulation. Nor do we assert this coefficient is sharp.

A related invariant, sometimes useful for weighted-face analysis: in a five-site affine circuit of this lexicographic order, the 2-label Radon side excludes the latest inserted old label. Indeed the four coefficients of earlier labels have alternating 2/2 signs from their projected convex quadrilateral planar affine dependence, all multiplied by the dominant latest height. The fifth coefficient has one of those signs and is necessarily on the 3 side. Thus for ANY physical or convex weighted realization with these affine signs, each newly inserted site is a true pair with every earlier label in that prefix: the local five-site forbidden pair can only be the Radon pair, which excludes the latest. This does not assert that earlier pairs remain true under arbitrary changes of lift weights.

## 4. Independent exact controls

The standalone replay constructs the physical integer coordinates, enumerates every affine four-minor using integer Bareiss, tests all old-power determinants (later point outside older sphere), checks actual visible hull signs, all 5-circuit latest-label Radon properties, and independently solves every physical four-contact sphere by integer Cramer. It compares the exact actual empty-tetrahedron catalogue with the separate combinatorial coning/ear construction, verifies physical hull faces by direct side tests, and counts every interior edge's incident tetrahedra. The total of ten controls is 13,518 physical affine minors, 177,760 physical strict powers, 54,072 exact contact zeroes, 1,292 strict visibility comparisons, 35,552 later-power sign tests, 35,552 Radon checks, 54,072 hull-side checks, 656 actual tetrahedra. The eight permutations plus two monotone-order controls have n=6,8,10,12,14,16,18,20,14,14; interior degree-three counts 2,4,8,8,14,19,21,26,10,10.
