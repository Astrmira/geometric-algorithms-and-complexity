# C6 — ellipsoid edge-transversal criteria, flat-cut obstruction and fixed matching nonuniversality

## Scope

The actual AG(2,3) polar transfer uses one ellipsoid intersecting relative interiors of twelve selected polar edges; this note abstracts its geometric feasibility. It gives (i) an exact semidefinite stress characterization of ellipsoid stabbing of a finite edge family, (ii) useful general sufficient cases, (iii) a genuine necessity of nonlinear curved sections for nonplanar co-owner triangle systems, and (iv) an obstruction showing an arbitrary fixed convex-polytope edge matching need not admit any ellipsoid transversal. These do not settle arbitrary degree-three Delaunay incidence and do not forbid re-realization of a fixed combinatorial type.

## 1. Semidefinite stress characterization, including transversality

Let E_1,...,E_m be nondegenerate line segments in R^d with pairwise disjoint relative interiors (in particular distinct edges of a convex d-polytope). For arbitrary lists of overlapping or repeated segments, the same stress criterion uses a list of representatives allowing repetitions, with the all-coincident case handled by any sufficiently small sphere through their common interior point transverse to all finitely many segment directions. An ellipsoid strictly pierces every segment if on each open segment its defining quadratic has a zero with opposite signs at nearby points; equivalently it has both signs at some two points of the open segment. A quadratic ellipsoid function is
    g(y)=y^T A y + b·y + c,    A positive definite,
with nonempty negative interior.

For each choice of one distinct representative y_i in the relative interior of each segment, define its affine-stress matrix space
    S(y) = { sum_i lambda_i y_i y_i^T :
             sum_i lambda_i =0, sum_i lambda_i y_i=0}.
Then a strict ellipsoid transversal exists iff there is such a choice with
    S(y) ∩ PSD_d = {0}.
(For one edge the theorem is immediate; the general proof assumes at least two distinct representatives.)

Proof of the linear-cone alternative used here: for a subspace S of symmetric matrices, S^perp contains a positive definite matrix iff S has no nonzero PSD matrix. Necessity: trace(A X)>0 for A positive definite and X nonzero PSD. For sufficiency let K be the compact convex set of trace-one PSD matrices; if K∩S is empty, its orthogonal projection to S^perp avoids 0 and is compact convex. Its closest point B to 0 satisfies <B,X>≥||B||²>0 for all X∈K, as follows by first-derivative of squared distance along the segment to each projected X. Since B∈S^perp, test this against rank-one unit-trace xx^T to conclude B is positive definite.

If S(y)∩PSD={0}, choose A positive definite in S(y)^perp. This says the vector (y_i^T A y_i)_i annihilates all affine dependencies of the representatives, so by finite-dimensional row-space/kernel duality there is an affine function −b·y−c agreeing with it on all y_i. Hence g(y_i)=0 for all i. Completing the square gives an ellipsoid (its radius squared positive, because at least two distinct points on its zero set). Along each segment g is strictly convex; since an interior point has value zero, at least one of its endpoints has strictly positive g (otherwise strict convexity would yield negative at that interior point). Replace g by g−epsilon for sufficiently small common epsilon>0. Every representative now has negative value and a point sufficiently close to a positive endpoint still has positive value strictly inside the segment. This produces the strict piercing simultaneously; on the crossing root, the one-variable derivative is nonzero because the quadratic has both signs.

Conversely a strict piercing ellipsoid supplies one interior root y_i on each segment. They are distinct when segments have disjoint relative interiors (as distinct edges of a convex polytope do). For their affine dependencies, the ellipsoid equation gives trace(A S)=0. By A positive definite this excludes nonzero PSD in S(y). This completes the characterization. For arbitrary segments with coincident unavoidable reps one can either retain repeated points or use the same common-root criterion on the list; the polar-edge application has distinct relative interiors.

For a fixed choice of rational inside point p_i and rational outside point q_i on each segment, a sufficient exact feasibility form is the strict linear inequalities A positive definite, g(p_i)<0, g(q_i)>0 in the quadratic coefficients. By uniform rescaling one can equivalently require A ⪰ I and negative/positive margins 1, a finite semidefinite feasibility problem. This is one route to exact certificates after selection of witness points. The original choice of representatives (or inside/outside points) is still a genuine geometric variable, not an automatic polynomial-time universal procedure.

## 2. General positive existence classes

### Convex position representatives with at most two overfull points

Any m points in convex position, of affine span dimension r, with m<=r+2, lie on some genuine ellipsoid (possibly first within that span and then extend its positive quadratic form to the ambient space). For m<=r+1 there is no affine dependency, so the stress condition trivial. For m=r+2 the affine-kernel space is exactly one-dimensional. Its nonzero vector lambda may have zero entries; its nonzero support is minimally affinely dependent. Convex position ensures the positive and negative supports both contain at least two points (a singleton side would express a point as convex combination of other points).

Normalize their total positive and negative weights to 1 and translate the common Radon convex-combination point to 0. The stress matrix is difference S=S_+−S_- of positive semidefinite covariance matrices on the direction spans of the two Radon support sets. Both spans nonzero, and intersect only at 0: the minimally dependent support has size p+q, affine dimension p+q−2, and the two positive/negative simplices of dimensions p−1,q−1 have affine hulls meeting at the common Radon point; their direction-space sum has the full dimension, hence their intersection zero. Thus choose a vector orthogonal to the negative span but not the positive one to get x^T S x>0, and vice versa to get x^T S x<0. The unique generating stress S is indefinite. Every nonzero multiple remains indefinite, so no nonzero PSD occurs. The criterion proves the claim.

For distinct edges of a convex polytope, any chosen relative-interior representatives are automatically in convex position: a strict supporting function exposing one edge is zero on its chosen point and strictly positive at every other chosen point. Thus whenever the chosen representatives have r≥m−2, an ellipsoid transversal exists. In particular at most d+2 such edges with representatives spanning enough affine dimension satisfy the condition. This is a small edge-family positive theorem, not an all-matchings theorem.

### Flat transversal and inscribed polar positives

If a single affine hyperplane strictly cuts all target edges (opposite signs at their endpoints), its affine defining function l gives an ellipsoid function g=l+epsilon||y||² for sufficiently small epsilon>0. All sign changes persist, and its Hessian is positive definite. Thus every robust flat edge transversal yields a curved one.

If all vertices of the polar polytope lie on some common ellipsoid, shrinking its level slightly pierces every positive-dimensional polar face in relative interior; see the circumscribed owner theorem in ../T12925-c6-circumscribed-owner-polar-transfer/proof.md. That theorem includes simultaneous true contact rank by small owner perturbations and is the non-catalog large family positive.

## 3. AG3 and Fano: a flat cut is impossible

Let K be a convex 4-polytope in normalized polar position, the owner inequalities its facets. Suppose the selected label triples correspond to genuine polar edges, each in exactly the three distinct indicated owner facets (as for the dual of a simplicial owner 4-polytope). If an affine hyperplane strictly pierces every such edge, its 3-dimensional section S=K∩H has a vertex at each edge crossing, with precisely those three owner constraints active there and independently restricted to H. To see rank: the three active gradients have rank3, their common direction is the edge direction, and strict crossing makes H transverse to that direction. Therefore their restrictions to H are an independent three-dimensional system. Locally the remaining inequalities are strict, so in S these three active inequalities define three true distinct 2-facets meeting at the simple section vertex. Each pair meets along a genuine 1-dimensional section edge. This forces the co-owner graph consisting of all owner pairs appearing in selected triples to be a subgraph of the facet adjacency graph of a convex 3-polytope. That graph is planar (dual to its spherical boundary graph). Therefore every nonplanar co-owner triple graph forbids a single strict flat cut.

For AG(2,3) the 12 Steiner triples cover every pair of nine owners, giving K9. For Fano seven triples cover K7. Both nonplanar, so no such hyperplane can cut all assigned dual edges in any convex 4-polytope realization of their strict triangular owner faces with simple edge adjacency. This is not a restriction on choosing a separate hyperplane per edge, nor on hyperplanes containing rather than transversely cutting target edges.

Thus the AG3 actual polar ellipsoid realization truly requires curved geometry; it cannot be reduced to one common flat/linear section. This is a structural reason why a curvature-free Schlegel normalization or an ellipsoid degenerating to a robust single hyperplane cut cannot solve that case. A degenerate limiting flat section may of course lose strict signs, so no uniform numerical curvature lower bound is asserted.

## 4. Counterexample to universal fixed matching stabbing

In R^d let N=(d+1)(d+2)/2 be the dimension of the real degree≤2 polynomial space. There exist N points in strict convex position with their evaluations unisolvent for that space (only zero polynomial vanishes on all of them). For d=4 an explicit integer bank is
    p(t)=(t,t³,t⁹,t²⁷), t=1,...,15.
Convex position holds already by the first two coordinates: the affine expression x_2−3t_i² x_1+2t_i³ evaluates to (t−t_i)²(t+2t_i)>0 at every t≠t_i and zero at t_i. The quadratic monomials evaluated on these points give the distinct exponents
    0,1,3,9,27,2,4,10,28,6,12,30,18,36,54
(in a suitable order). Their 15×15 generalized Vandermonde evaluation matrix is nonsingular; this is directly verified in the exact integer checker, or by the standard sign-change bound for a polynomial with 15 nonzero monomials and 15 distinct positive roots. The convex hull is full-dimensional (already the five distinct powers 0,1,3,9,27 have independent evaluations).

For each original vertex cut off a tiny corner by its strict exposing linear function above at positive level epsilon, small enough to keep the other original vertices outside the small clipped neighborhood. Simultaneous cuts at all vertices create pairwise separated small new (d−1)-facets. More precisely as epsilon→0, the compact cap of the original polytope cut by each exposing function at ≤epsilon shrinks uniformly to that one original vertex, by its unique minimum and compactness; distinct caps are disjoint for small epsilon. Since the original vertex tangent cone is full-dimensional, its new cut facet is positive-dimensional (d−1) and contains at least one actual polytope edge. Choose one such edge from each cut facet. These N target edges form a vertex-disjoint matching in the truncated convex d-polytope. Each entire edge tends to its original designated vertex as epsilon→0.

If arbitrarily small epsilon allowed an ellipsoid piercing all N edges, choose one actual intersection point on each edge. Their limiting locations are unisolvent original points. Normalize the coefficients of each ellipsoid's degree≤2 equation to Euclidean norm1; this normalization leaves its zero set unchanged. By compactness of the unit sphere in finite polynomial coefficient space, take a subsequence converging to a nonzero polynomial of degree≤2. Continuity implies it vanishes at all N original limiting points, contradicting unisolvence. This uses no uniform size/shape bound on ellipsoids and also excludes any nonzero varying quadratic equations meeting all these tiny edges for sufficiently small scale. Thus universal fixed matching ellipsoid stabbing is false, even for vertex-disjoint matching edges of genuine convex 4-polytopes (15 edges suffice). The AG3 matching has 12 edges and is not excluded by this theorem; nor does the obstruction constrain arbitrary re-realizations of the same truncated combinatorial pattern.

## 5. Exact small controls

The checker verifies:
- six convex-position points in R⁴ (two triangles in complementary coordinate two-planes, one scaled by2), their unique Radon stress positive/negative blocks indefinite, and an explicit positive-definite diagonal ellipsoid through them;
- five convex-position parabola points (t,t²), t=−2,−1,0,1,2 in R², whose stress from lambda=(1,−4,6,−4,1) is diag(0,24), nonzero PSD, forbidding any common ellipsoid through those five points (affine dimension2, m=5=r+3, showing the r+2 guarantee cannot extend by one without extra assumptions);
- the 15-point integer 4D unisolvent convex bank above, all exposing support signs strict, exact nonzero 15×15 quadratic evaluation determinant and 5×5 affine rank;
- the complete AG3/Fano owner co-graphs generated by their Steiner triple systems (36 and 21 distinct owner pairs), for the flat-cut contradiction.

None of the negative statements relies on a failed numerical ellipsoid search.
