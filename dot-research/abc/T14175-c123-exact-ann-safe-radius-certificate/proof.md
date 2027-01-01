# 283. Exact maximal safe-radius certificates for same-site Delaunay dictionaries

Packets 281–282 construct, for each old site p, a fixed list of true finite/infinite empty Delaunay regions incident to p. Here is an independent query primitive that converts ANY such list into an exact geometric lower bound on the true nearest-neighbor distance. In particular it supplies a sound certificate of a candidate's approximate-nearest quality without first knowing whether that candidate is the exact nearest. An unsuccessful certificate is not a rejection of the candidate. The result is about a nearest-distance certificate, not a new ANN graph or measured search speed.

For a fixed dimension d, the maximal safe radius of the entire list, and a sublist of at most d regions proving that radius, can be found in expected O_d(A+1) exact geometric arithmetic/violation operations, where A is the list length. Every region in the list must actually be empty of old sites and touch the common p; the algebraic query primitive itself works for arbitrary open tangent balls and open halfspaces with this common point.

## 1. Exact reduction to a fractional problem in a convex polyhedron

Translate p to zero. A finite open tangent ball B(a,||a||) has relative center a!=0, and an infinite region is an open halfspace r·z>0 through zero with nonzero r. Let V be their finite open union and U=R^d without V the closed uncovered set. It contains zero. For any query y=x-p, with D=||y||>0, define

    L=dist(y,U).

This is the maximal radius of an open ball around y included in V, with the convention that radius zero is empty. Since zero∈U, 0<=L<=D. For genuine empty regions every old site lies in the corresponding U (after translation), so L is a sound lower bound on the actual nearest-site distance D_*.

Under inversion z=w/||w||² on nonzero points, the open tangent ball becomes a·w>1/2, and the open recession halfspace stays r·w>0. Thus U without zero corresponds exactly to K without zero, where

    K={w: a_j·w<=1/2 for every finite ball,
          r_l·w<=0 for every infinite region}.

K is a nonempty closed convex polyhedron containing zero. It need not be bounded or full-dimensional. The identity

    ||y-w/||w||²||² = D² - (2y·w-1)/||w||²

gives

    t*=max(0, sup_{w∈K, w!=0} (2y·w-1)/||w||²),
    L²=D²-t*.                                                       (1)

When K has no nonzero point the second supremum can be interpreted as minus infinity. The neutral value zero corresponds to the uncovered point zero. Equation (1) is exact even if the supremum of the fractional expression is nonpositive or unattained. In particular 0<=t*<=D² because the left-hand distance is nonnegative on every nonzero w.

For t>0, the superlevel set of the fraction is exactly the closed Euclidean ball described by

    G_t(w)=t||w||²-2y·w+1<=0,

with center y/t and squared radius D²/t²-1/t if t<=D². It excludes zero. This is the crucial convexity introduced by the common-site inversion.

## 2. Existence and uniqueness when the value is positive, and the zero branch

If t*>0, the fraction attains its maximum at a unique nonzero w*. Attainment follows since it is negative for sufficiently small ||w||, tends to zero uniformly as ||w|| tends to infinity (numerator grows at most linearly), and is continuous on the remaining compact annulus intersected with closed K. If two different points both realize positive t*, their midpoint lies in K and is strictly inside G_{t*}<=0 by strict convexity of the quadratic. Its fractional value exceeds t*, contradiction. The midpoint is not zero because G_{t*}(0)=1.

Equivalently w* minimizes the strictly convex quadratic G_{t*} over K, with minimum zero. If t*=0 there is no requirement that the fractional supremum be attained at a particular nonzero point. This case is exactly the linear dominance condition

    y·w<=1/2 for all w∈K.                                         (2)

All subset polyhedra considered below contain zero. If y=0, no query inversion or fractional solve is necessary: the actual candidate p is at the query with distance zero, and L=0 because zero∈U.

## 3. A common at-most-d certificate for the MAXIMAL radius

For positive t* the first-order normal condition says that the negative gradient of G_{t*} at w* belongs to the cone of active original halfspace normals. Conic Caratheodory expresses it by at most d of those normals with nonnegative coefficients. Keep only those constraints. The point w* is feasible for their intersection; for any other feasible w we have gradient dot (w-w*)>=0. The convex tangent inequality gives G_{t*}(w)>=0. Hence the fraction is at most t* on the enlarged nonzero feasible set, with equality at w*. The exact value t* and the exact safe radius L are unchanged by retaining these at most d constraints.

For t*=0 use (2). Because a nonempty polyhedron with finite linear supremum attains its finite maximum, there is a maximizer of y·w in K. Its supporting normal y likewise lies in the cone of its active original normals, so at most d suffice to bound y·w by that same maximum, at most 1/2. This preserves the neutral value zero. This argument includes lower-dimensional K and ties; equality constraints implied by the original inequalities need not be counted separately. It also includes the empty constraint family where (2) could hold only for y=0.

The retained constraints correspond exactly to the complementary halfspaces of at most d originally selected regions. Since their intersection has the same L, the union of these at most d regions covers the whole open ball B(y,L). The maximal safe radius, not merely a prescribed strict fraction of D, thus has a small witness. When L=0 this asserts no positive covered radius (a vacuous coverage certificate), and when L=D the open target still excludes its boundary point zero.

## 4. Exact constant-size basis solver by a quadratic scalar equation

In the positive branch take any maximal independent set E of active normals at an optimum w*. Let b be their right-hand sides. E w*=b gives the affine hull of the active face; small displacements both directions along its tangent space ker E remain feasible. Stationarity for G_{t*} implies t*w*-y is perpendicular to ker E.

Let w_0 be the minimum-Euclidean-norm point of this affine space, and v the orthogonal projection of y onto ker E. (With no active rows use w_0=0 and v=y.) Orthogonal decomposition yields

    w*=w_0+v/t*.

Substitute into G_{t*}(w*)=0, using w_0 perpendicular v and y·v=||v||², and multiply by t*:

    ||w_0||² t² + (1-2y·w_0)t - ||v||²=0.                         (3)

The polynomial in (3) has at most one strictly positive root. Its leading coefficient is nonnegative and its constant nonpositive; if the leading coefficient is zero then w_0=0 and the coefficient of t is one. If the constant is zero and the leading coefficient is positive there is at most one nonzero root. This also handles zero-dimensional faces. Reject if there is no positive root.

To solve any fixed-size subproblem, enumerate every set of at most d independent rows E, compute w_0 and v by fixed-size linear equations, find the positive root t of (3) if present, and check all original subproblem inequalities at w=w_0+v/t. Explicitly feasibility is a finite collection of linear sign tests

    (h·w_0-b_h)t + h·v <=0.

Every retained point has G_t(w)=0 and t>0, hence is nonzero and realizes fractional value t. The actual positive maximizer occurs among the candidates. Keep the greatest t, or the neutral value zero if no positive candidate exists. This avoids dependence on compactness of K or an arbitrary truncation in query space.

On rational data root comparisons and feasibility can be done without extracting numerical square roots. Represent the unique positive root by its rational polynomial with the sign convention in (3). To compare that root with a positive rational q, evaluate the polynomial at q: its sign is negative below the positive root and positive above, with zero at the root. Linear expressions in a root reduce to this comparison. To compare two roots, evaluate the first polynomial at the second; if the second has degree two reduce its square using its defining polynomial, leaving a linear expression at the second root; a linear defining polynomial gives a rational root directly. These are exact constant-degree field operations and sign tests. In particular (1) supplies an algebraic exact value for L², and any comparison of L with a rational threshold uses just a root-vs-rational comparison. No approximation changes soundness at equality. One can also report the physical witness w* in exact algebraic form if desired.

## 5. LP-type locality, dimension, and query time

For an optional subset H of the dictionary constraints let t(H) be (1)'s value on their intersection. All these intersections contain zero, so values are defined and between zero and D². Adding constraints cannot increase t. Use the abstract value -t(H) to fit LP-type minimization. If F⊂G and values agree positively, their unique optimizers agree because the G optimizer is feasible for F. Adding a constraint strictly reduces the positive value exactly when the old optimizer violates it: otherwise it persists, and equality of a positive new value would by uniqueness retain that optimizer. Thus the locality axiom holds. If t(F)=t(G)=0, neither can be reduced at all, so locality also holds in this absorbing branch without assuming an optimizer for the fraction.

Section 3 shows every subproblem value has an optional certificate of size at most d. An inclusion-minimal certificate cannot exceed d, by applying the same argument to it. The combinatorial dimension is at most d. The violation primitive uses the exact linear feasibility test on w_0+v/t from section 4, or returns no violation in the value-zero branch. A constant-size subproblem is solved by the exact face enumeration above. Therefore the same primary generalized LP-type/violator-space theorem as 282 (Gärtner–Matoušek–Rüst–Skovroň 2008, Theorem 27, https://arxiv.org/pdf/cs/0606087) finds a basis with expected O_d(A+1) such operations. Solve its small subproblem to obtain t*, its value and the at most d original dictionary indices. The complexity includes reading/scanning the list in the fixed-dimensional oracle model and resolving ties exactly. A separately chosen deterministic scan/enumeration also gives a finite exact algorithm but may take more work. Rational bit bounds of fixed-size geometric solves apply; no production throughput is asserted.

For the simpler task of testing whether one specified radius 0<t<D is covered, inversion maps the target into a genuine open ball with center g=y/(D²-t²) and radius rho=t/(D²-t²). Coverage is equivalent to dist(g,K)>=rho. Projecting g onto K is another LP-type problem with unique optimizer for every nonempty subset polyhedron, all containing zero. Conic Caratheodory applied to the quadratic nearest-point gradient gives at most d active constraints preserving its distance, and the reduced constant-size solve enumerates affine projections w=g-E^T(EE^T)^(-1)(Eg-b). Thus the same expected O_d(A+1) bound also follows for this fixed-threshold test, using only ordinary field operations even on irrational root-free coefficients. In both methods an open target allows exact equality of the distance threshold.

## 6. Candidate certification, exact-complete guarantee, and fallback

Build the per-site true empty-region dictionaries of 281/282 at a chosen construction parameter eta in (0,1). For an arbitrary candidate p distinct from query x compute its exact D=||x-p|| and L_p(x) by the preceding primitive. Since every old site is uncovered,

    L_p(x)<=D_*:=dist(x,P)<=D.

If L_p(x)>=eta D, then D<=D_*/eta, so this candidate has a SOUND 1/eta approximate-nearest certificate. No knowledge that it is the true nearest is needed. If p happens to be any exact nearest site, the geometric dictionary theorem guarantees L_p(x)>=eta D, so all genuine nearest sites pass the certificate, including ties. A zero-distance candidate is trivially exact.

One can use a stricter target approximation factor only if its threshold test actually passes, rather than assuming the construction parameter proves it. A useful search guard evaluates candidate sites in any chosen order, maintains D_best from their exact distances and the greatest certified lower bound L_best among their lists, and returns the best candidate once D_best<=L_best/eta_target. The certifying list need not belong to that best candidate: every individual bound is sound for the same nearest distance. Keep its at most d region indices as a checkable geometric witness. For eta_target<=eta, arrival at any true nearest candidate guarantees this guard succeeds. If a chosen ANN search cannot achieve the guard, invoke an independent exact nearest fallback (even a full scan) or report that the candidate is not certified. This yields a sound approximate output with an exact-complete fallback rule, not an unconditional speedup or a certificate of exact nearest unless the threshold is exact. The usual nearest or approximate graph search and the cost of obtaining actual query vectors remain separate. In fixed d and fixed eta each dictionary has a dimension/eta-only constant length, so the expected per-candidate certificate work is constant in stock size in the real-arithmetic model. The parameter dependence is O_d((1-eta)^(-(d-1)/2)).

## 7. Failing the test is not evidence that the candidate is bad

For every d>=2 take p=0 and the 2d sites ±e_i. Its relative ordinary Voronoi cell is the box [-1/2,1/2]^d. Every possible empty ball incident to p has a center a in this box, so every point it contains has norm <2||a||<=sqrt(d). The cell is bounded, hence no genuine nonzero recession halfspace incident to p exists. Even the union of ALL possible true tangent balls cannot contain a query y=R e_1 for R>sqrt(d). Thus any dictionary of these regions gives maximal safe radius L=0.

But the exact nearest is e_1, with distance R-1, whereas p has distance R. The approximation factor R/(R-1) tends to one. For any fixed eta<1 choose rational/integer R sufficiently large so that this is already a 1/eta approximation. If desired also add distant guards ±4R e_i. Their Voronoi bounds at p are weaker than the original box bounds, they are farther from y than e_1, and y lies strictly inside their convex hull. Thus this example can be made an interior query of a full-dimensional physical stock with arbitrarily good approximate candidate, yet the certificate fails maximally even using every same-site tangent ball.

This is a geometric limitation of the certificate family, not a hardness statement about ANN. It is exactly why a failed candidate test is not a rejection or a bound on that candidate's true approximation quality.

The native replay uses rational physical Voronoi vertex/hull regions, exact root comparisons with independent nearest-projection checks, exhaustive small optional-subset certificate/locality/violator controls, and the near-perfect-but-uncertifiable example. It does not benchmark a production ANN index.
