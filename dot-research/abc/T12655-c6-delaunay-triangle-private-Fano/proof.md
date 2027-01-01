# C6 — filling strict Delaunay triangles with private contacts: a genuinely degree-three Fano block

## Theorem

Let T be a finite linear 3-uniform hypergraph, each site degree at most three. Suppose its sites have a strict Delaunay-triangle realization in R^3: every triangle is noncollinear and admits a sphere through precisely its three labels whose closed ball excludes every other old site strictly. Add to each edge one new distinct private label. The resulting linear 4-uniform hypergraph is realized by actual strict empty-sphere tetrahedra in R^3, with rational/general-position coordinates if desired.

The assumption that T is already geometrically realizable by strict Delaunay triangles is essential to this theorem. We do not claim all linear degree-three triple systems can be so realized, nor arbitrary degree-three 4-uniform hypergraphs without a private site per edge. We give the actual finite Fano plane as a nontrivial verified base T. Its expanded tetrahedral hypergraph (7 shared labels of degree3, 7 private labels, 7 tetrahedra) has no site-articulation decomposition into degree-two blocks, so it is outside the preceding one-site wedge class. No arbitrary-acute conclusion is asserted.

## 1. Choosing actual empty spheres with independent incident normals

For edge e={p,p+a,p+b} with nonparallel a,b, write n=a×b. The set of centers of all finite spheres through those three sites is the affine line
    C=p+v+t n,
    v=[||a||²(b×n)+||b||²(n×a)]/(2||n||²).
The vector v satisfies v·a=||a||²/2, v·b=||b||²/2, v·n=0 and is nonzero. Every other old site's power for the corresponding sphere is affine in t; the specified strict Delaunay triangle condition means there is a nonempty open interval of feasible t values (possibly unbounded or all real). Consequently the relative center vectors of feasible spheres through e span the two-dimensional linear plane
    V_(p,e)=span(v,n)=(||b||² a−||a||² b)^perp.
These exact formulas are valid at any vertex p of the triangle. The span dimension is two because the affine line does not pass through the origin.

All old triangles remain strictly feasible under sufficiently small independent site perturbation: a strict empty sphere witness center has a parametrization as above, continuous in the three noncollinear contact coordinates at fixed t, and all nonincident powers depend continuously on those coordinates. There are finite strict constraints. Hence in this open coordinate set, make all old points rational and generic so that for every pair of distinct incident triangles at p, their two planes V_(p,e) are different. This generic condition is a nonzero polynomial condition on the coordinates: linearity implies their two other vertex sets are disjoint, so for each such pair one may independently vary the triangle vectors a,b and the other pair, obtaining nonparallel nonzero vectors ||b||²a−||a||²b. Thus no pair-plane-equality polynomial vanishes identically. All finite exceptional sets can be avoided.

Independently choose feasible t_e values. At any p there are at most three incident edges. For a single edge its relative center vector never vanishes. For two, the sets of allowable vectors each span dimension2, hence one can choose a linearly independent pair. For three, the two-dimensional distinct planes have sum dimension3; each subset of two spans dimension≥2. The elementary linear independent-representatives (Rado) criterion therefore gives three independent choices from the planes. Explicitly, choose a vector in the first plane outside the last, a second independent from its 2-plane, then a last outside their 2-span (which differs from the last plane). Multilinearity and the fact each feasible affine line segment spans its plane imply the determinant is not identically zero on the product of its feasible parameter intervals.

At each p, the relevant rank condition is therefore a nonidentically-zero polynomial condition in the independent edge parameters t_e (a determinant for three, or some cross-product minor for two). Even though one chosen t_e determines a sphere at all its sites, finitely many such nonzero polynomials cannot cover the open product of feasible intervals. Choose rational parameters outside their zero sets. Thus at every old site all its selected incident inward center vectors are linearly independent (degree<=3). Every selected old triangle retains an actual strictly empty sphere against all other old sites.

## 2. Each selected sphere has a private exposed patch

Fix any old vertex p in triangle e, the chosen sphere center C and inward vector c=C−p. Suppose other selected incident sphere vectors at p are c_1,...,c_k, k<=2. Their independence together with c ensures one can solve
    h·c=0, h·c_j=−1 (1<=j<=k)
for h in the tangent plane at p of sphere e; choose a nonzero tangent h, even if k=0. For k=1 or2 the negative-dot inequalities alone specify a nonempty relatively open tangent cone. Each other incident sphere's power has strictly positive first derivative along a smooth departure on sphere e in direction h, since its power at p+t h+O(t²) is −2t(c_j·h)+O(t²). Every nonincident sphere already excludes p strictly, hence excludes a small neighborhood. Consequently sphere e has a relatively open patch near p that is strictly outside every other selected sphere.

To keep rational coordinates, with rational sphere center and rational old vertex p choose rational tangent direction h satisfying the strict conditions as above (linear equations rational). A constructive nearby sphere point is obtained using a rational chord direction u=h+epsilon c:
    q=p+2(c·u)u/||u||².
For rational epsilon>0 tending to zero, q lies on sphere e exactly, and its displacement direction tends to h. Other incident powers strictly positive for sufficiently small epsilon because c_j·u<0 and c·u>0. Nonincident powers stay positive by continuity. In the nonzero tangent cone one may also perturb h to avoid any relevant plane. More generally a relatively open patch of a genuine sphere is not contained in the affine plane of the old triangle, and the sphere supports dense rational points by its standard chord parametrization through rational p. Choose q off that plane so the four contacts of e have nonzero tetra volume.

Choose one such private point for each e independently against all other selected old spheres. It differs from all earlier old sites and from private points of any other owner, since on sphere e it cannot equal a point strictly outside sphere e; it also differs from its three old triangle contacts by the nonzero volume. There is no induced cross-circumsphere change: the spheres were fixed and their four independent contacts now certify them as exact selected tetra circumspheres. Every other final label is strictly outside every selected sphere. Thus the result is a real strict-Delaunay expansion. An arbitrarily small rational perturbation of all final sites preserves the strict signs and volumes and can impose global general position, with spheres recomputed from their four contacts; no fixed-radius condition is being claimed. Standard inverse stereographic lifting gives selected actual tetrahedral facets.

## 3. Genuine Fano incidence, exact rational positive stock

Use old sites numbered 0,...,6 (coordinates divided by 1000):
    (343,-465,230)
    (66,-342,-548)
    (53,-273,-711)
    (-89,-168,182)
    (834,183,645)
    (306,279,668)
    (-775,-934,-105).

The seven triples, in the order used for the center formula, and rational t parameters are:
    016 : -1
    024 : 3
    035 : 1/4
    125 : 3/2
    134 : 1/2
    236 : -3/2
    456 : 120.

Every pair of old labels is on a unique listed triple (the Fano Steiner triple system). Hence each old label degree3; every pair of different triples shares one old label, and their one-site incidence-interaction structure does not decompose into a tree of degree2 blocks. More explicitly the owner intersection graph is K7; deleting any single shared label removes overlap edges of only its three owners, leaving the owner graph connected, so no split along one site exists.

For each triple compute v,n,C and squared radius exactly by the formulas in §1. Independently check all 7×7 old sphere signs and all seven shared-label determinant ranks. Select private point at p=first label of its triple by solving the exact 3×3 equations h·c=0,h·c_j=−1 for its other two incident owners. Take epsilon values in triple order
    1/10000, 1/10000, 1/1000, 1/100, 1/10, 1/100, 1/10.
The rational chord formula §2 gives the seven actual new sites, numbered 7,...,13. The selected tetrahedron list comprises the seven triples with its one matching private label 7+i appended.

The standalone checker uses exact BigInt rational arithmetic. It verifies all 49 old sphere signs, all seven triple normal determinants, then the seven private contact selections with nonzero volumes and strict missing sphere signs. From the final coordinates it recomputes each unique circumcenter by a separate Gaussian system and checks exactly the intended 7×14 power matrix. It also verifies every one of the C(14,4)=1001 affine determinant tests and C(14,5)=2002 lifted cosphere determinant tests is nonzero. Hence the finite stock itself already has global general position; no perturbation exists only in principle here.

This is a concrete genuinely entangled degree-three realization, not a proof of universal degree-three realizability, nor an all Fano/Steiner systems of higher order claim. It identifies a strong route for future general degree-three results: strict realizability of the lower-dimensional triangle system plus local empty-sphere normal independence, rather than making all sphere triple-contact points simultaneously from prescribed owner balls directly.
