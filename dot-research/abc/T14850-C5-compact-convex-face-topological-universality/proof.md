# Homotopy universality of compact face spaces of genuine convex bodies

## Theorem
Let X be any nonempty finite geometric polyhedron embedded in R^m, m≥1. There exists a full-dimensional compact convex body K⊂R^{m+1}, of the particularly simple form
   K = closed unit ball ∩ finitely many closed affine halfspaces,
such that:
- Every dimensional Hausdorff face space F_i(K) is compact.
- Every positive-dimensional face space (proper or full) is finite.
- The extreme-point space F_0(K) has a clopen subset C that is homotopy equivalent to X. If X is connected, C is a connected component; in general it is a union of connected components corresponding to X's components. The other extreme points, if any, are finitely many isolated points.

Consequently for any finite q-dimensional simplicial complex a suitable such K exists in dimension 2q+2 (for q≥1) by PL embedding into R^{2q+1}. Every finite connected homotopy type occurs as a connected component of the compact extreme-point space of a convex body, with the other face spaces compact as well. Taking products with a k-dimensional simplex gives the same homotopy type as a clopen union of components of F_k in ambient dimension m+1+k. This is genuine convex-face topology, not a Delaunay realization space or a ball occupancy center set.

As a sharp consequence, the least ambient dimension of a convex body with all face spaces compact whose F_0 has any integral H_j torsion (j≥1) is exactly j+4. Thus H_1 torsion first occurs in ambient dimension 5, not 4. This least-dimension assertion concerns existence of some torsion, not all possible torsion groups at the first dimension.

This demonstrates that the automatic finite-homology/tameness in the earlier continuous face Euler theorem does not force elementary face-space homotopy types or torsion-freeness. We make no priority claim and do not assert that every given nonmanifold X is homeomorphic, rather than homotopy equivalent, to an entire extreme-point component.

## 1. Smooth domain in the sphere with the desired homotopy type

There is a smooth compact full-dimensional domain N₀⊂R^m, with smooth boundary, strongly deformation retracting onto X. We invoke the explicit construction in section 3 of the earlier C5 exact ambient occupancy homotopy-types and torsion proof: choose a finite ambient box triangulation with X a full subcomplex; assign PL function value zero at its vertices and one at the remaining vertices. The normalized two barycentric endpoint groups on mixed simplices give radial segments with derivative of that function equal to one. A sufficiently small smooth mollification preserves strict increase on a middle band; a regular sublevel gives a compact smooth domain where radial contraction gives the desired retraction. This is a direct ambient smoothing construction, not an assumption that an abstract PL manifold is smoothable.

Apply inverse stereographic projection to embed this compact smooth domain into the unit sphere S^m⊂R^{m+1}; denote the image N. It is a proper compact full-dimensional smooth domain in S^m with smooth boundary and N≃X. (It is proper because it avoids the stereographic pole.) All arguments below use the standard spherical metric.

## 2. Carve a finite union of spherical caps from the ambient sphere

There is a positive tubular radius τ for the smooth compact hypersurface ∂N in S^m. For p∈∂N let n_p be its outward unit normal tangent to S^m; in a tubular collar the signed geodesic distance coordinate is t, with
   γ_p(t)=cos(t)p+sin(t)n_p,
negative t inside N and positive t outside. In this collar the signed distance is smooth; its ambient extension near the sphere via radial projection is smooth with gradient n_p at p and uniformly bounded second derivatives on a sufficiently small neighborhood of the compact boundary.

Choose δ>0 sufficiently small compared to τ and these uniform derivative bounds, with 2δ<π/2. We will remove finitely many open spherical caps of angular radius 2δ, with center vectors v∈S^m outside N and geodesic distance dist(v,N)≥δ.

Such caps cover the compact set of sphere points outside N at distance ≥δ/4 from N. Indeed for a point at distance at least δ, use itself as center. For a point at distance t∈[δ/4,δ) use the normal collar center γ_p(δ), whose distance to it is δ−t<2δ and whose distance to N is δ. Thus the allowed caps give an open cover of this compact outer set; take a finite subcover with centers v_1,…,v_s. Define
   C = S^m \ ⋃_{i=1}^s {x∈S^m : v_i·x > cos(2δ)}.
It is compact and lies in N together with at most the outer collar of signed distance <δ/4.

C contains every point of the inward core N_{−δ}={x∈N:dist(x,∂N)≥δ}: any geodesic to an allowed center outside N meets ∂N, so its length is at least dist(x,∂N)+dist(v,N)≥2δ. Therefore a point of the core is outside each open cap.

We now prove C deformation retracts to this core, not merely that their Hausdorff positions are close.

Fix p and a center v of one of the allowed caps, and examine the cap score in the normal interval −δ≤t≤δ/4:
   h(t)=v·γ_p(t)−cos(2δ).
Whenever h(t)≥0, the spherical distance of v from γ_p(t) is at most 2δ, so the distance of v from p is at most 3δ. In particular v is in the tubular/ambient signed-distance neighborhood of p. Taylor expansion of the ambient extension s of signed distance at p gives
   s(v)=n_p·(v−p)+O(||v−p||²)
with uniform error bound C₁δ², since ||v−p||≤3δ. Here s(v)=dist(v,N)≥δ. As n_p·p=0, it follows that
   n_p·v ≥ δ−C₁δ².
Take δ sufficiently small that this is at least 3δ/4 and cos(3δ)>0. The derivative
   h'(t)=−sin(t) v·p + cos(t) v·n_p
is then uniformly greater than δ/3 at every point of the interval where h(t)≥0: for t≤0 the first term is nonnegative because v·p>0, while for 0≤t≤δ/4 it is bounded below by −δ/4, and the second term remains close to at least 3δ/4. All estimates are uniform over centers, p and this interval.

It follows that if a ray point is in the open cap, every later (more outward) point of the ray up to t=δ/4 is also in the cap. Otherwise the first subsequent zero of h would have derivative ≤0, contrary to the strict positive derivative there; at any exact zero the derivative also points into the cap outward. Equivalently membership in the complement of this cap along the collar is an initial interval, possibly empty. Intersecting these complement conditions over the finite cap family preserves the initial-interval property. Therefore any point of C in the collar stays in C as it is pushed inward along its normal ray to t=−δ.

Define the contraction of the collar portion of C by t↦(1−s)t−sδ, s∈[0,1], and fix the deeper N_{−δ}. It is continuous at t=−δ and elsewhere by uniqueness of tubular coordinates. It is a strong deformation retraction of C onto N_{−δ}. The latter is a smaller collar-trimmed smooth domain homotopy equivalent to N (normal collar push). Hence C≃N≃X. This also shows the connected components of C correspond to those of X: each point of C is connected by a path to its core, and N and its core are smooth domains with path-connected components.

No approximation to a convex body's face space is involved: C is the actual closed complement of a finite family of explicit spherical caps, chosen by a finite subcover with uniform geometric guards.

## 3. C is exactly the spherical portion of the extreme set of a convex body

In R^{m+1} set
   P={x : v_i·x≤cos(2δ) for each i=1,…,s},
   K=P∩{||x||≤1}.
Since cos(2δ)>0, the origin is interior to P and to K, so K is a full-dimensional compact convex body. Its sphere part is K∩S^m=C.

Every y∈C is extreme in K, because y lies on the unit sphere and that sphere's points are extreme in the strictly convex ball. Conversely at a point x∈K with ||x||<1, let I(x) be the set of active linear inequalities of P. The intersection
   A(x)=K ∩ ⋂_{i∈I(x)} {y:v_i·y=cos(2δ)}
is a face of K (intersection of exposed faces for active constraints; if I empty it is K). Its relative interior contains x: all inactive inequalities are strict at x, x is strictly inside the ball, and a sufficiently small neighborhood of x within the active-equality affine flat therefore lies in K. Thus the elementary unique-minimal-face property shows A(x) is the minimal face of x.

Consequently every point of the extreme set strictly inside the sphere has active equalities defining a zero-dimensional affine flat; there are only finitely many such points since there are finitely many subsets of inequalities. These are precisely the feasible vertices of the underlying polyhedron P strictly inside the sphere. They all are extreme in K for the same local face argument.

For every nonempty positive-dimensional face A of K, any relative interior point x cannot lie on the unit sphere (it would be extreme), hence lies strictly inside it. The previous argument identifies A as A(x), obtained from a finite subset of the active hyperplanes. Therefore only finitely many positive-dimensional faces of K exist. This includes exposed and non-exposed faces and does not presume a priori that all faces are exposed. (In fact every positive-dimensional face in this particular construction is an intersection of active exposed faces.)

Thus all positive-dimensional face spaces are finite compact sets. The space F_0(K), with point-face Hausdorff topology, is exactly C together with finitely many points of norm strictly less than one. These are separated from C by positive distance; each is isolated. It follows that F_0(K) is compact and C a clopen union of its connected components. If X is connected, C is path connected by the previous deformation-retraction construction and is a single component. All other dimensional face spaces are compact, establishing the claimed compact-face-space topology universality.

## 4. Higher-dimensional face families

For k≥0 let Q be any fixed k-dimensional simplex (a point for k=0). Use the product convex body K×Q in R^{m+1+k}. Every nonempty closed face of a Cartesian product of compact convex bodies is the product of two faces: the product of faces is a face, and the relative interior of the product of the minimal faces at (x,y) contains that point, hence is its minimal face by uniqueness. Every face is obtained by taking one of its relative interior points. Dimensions add.

For any fixed t the t-face space is consequently the finite disjoint union, over i+j=t, of the product spaces F_i(K)×F_j(Q) under (A,B)↦A×B. Each map is continuous in the Hausdorff metric (and injective); its compact source means it is a homeomorphism onto its compact image. Distinct dimension splits are disjoint; a finite union of these compact sets is compact and each split is clopen in that union. In particular F_k(K×Q) contains as a clopen summand F_0(K)×{Q}. The portion C×{Q} is a union of its connected components and has the original homotopy type X. All dimensional face spaces of the product are compact.

For every finite q-dimensional simplicial complex, geometric PL embedding into R^{2q+1} is obtained by placing its vertices in affine general position (the union of two q-simplices has at most 2q+2 vertices); convex intersections are then exactly shared subfaces. Thus when q≥1 dimensions 2q+2, and 2q+2+k for the higher face family, suffice in the preceding statements. Connected zero-dimensional types are points and can be realized trivially; the statement for finite disjoint sets also holds by using a finite polytope.

## 5. Exact least ambient dimension for torsion in compact extreme spaces

Let j≥1 and suppose K⊂R^d has all dimensional face spaces Hausdorff compact. The extreme space F_0(K), identified with its extreme points, is a compact subset of ∂K≅S^{d−1}. By the preceding compact-face Euler theorem it is a Euclidean neighborhood retract and has finitely generated integral homology. If d−1≤j+2, view it as a locally contractible compact subset of S^{j+2} (via an equatorial inclusion if needed). Integral Alexander duality gives
   H^{j+1}(F_0(K);Z) ≅ reduced H_0(S^{j+2}\F_0(K);Z)
in the degrees at issue, which is torsion-free. The universal coefficient theorem and finite generation then imply H_j(F_0(K);Z) has no torsion, since Ext(H_j,Z) (its torsion subgroup up to isomorphism) injects into H^{j+1}. Thus d≥j+4 is necessary for any such torsion.

For sufficiency at that exact dimension, an embedded compact finite polyhedron of homotopy type RP² in R4 was established in the earlier C5 exact ambient occupancy homotopy-types and torsion proof (§§2,5): the explicit smooth RP² embedding into R4 and the smooth-tube/finite-net construction give a homotopy-equivalent finite polyhedral model embedded in R4 by truncating the finite unions of convex polyhedra. Equivalently one may use a standard ambient PL approximation of the smooth embedding. Take its geometric suspension j−1 times by joining the equatorial polyhedron to two apices on opposite sides of its affine hyperplane. This places a finite geometric polyhedron in R^{j+3} with reduced integral H_j=Z/2. The construction in §§1–3 now produces K in ambient R^{j+4} whose extreme space has a clopen component of this homotopy type, hence its H_j contains Z/2. This proves exact least ambient dimension j+4. It is an existence threshold for some torsion, not all torsion groups.

## Boundary and significance

The construction supplies full compact face-space geometry, including actual non-exposed faces and continuity of all dimensional face spaces as sets in the Hausdorff metric. It does not assert any homeomorphic universal realization of singular polyhedra, nor a bound on the number of halfspace cuts needed. It demonstrates that the ordinary Euler relation from compactness is compatible with essentially arbitrary homotopy complexity of individual face-space components, not only with smooth families or finite combinatorial polytope face posets. This is independent of the original low-dimensional H(16,3) finite-trace problem.
