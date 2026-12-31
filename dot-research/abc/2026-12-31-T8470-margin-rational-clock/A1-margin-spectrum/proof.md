# A1: full hierarchy of query-relative near-tie margins from actual simplex face normals

This gives a geometric explanation for the multiway ambiguity probability used in the intrinsic precision-ellipsoid theorem. Instead of only the top-two decision margin or a rough union of pair slabs, the whole small-margin spectrum has exact coefficients determined by normal-face measures and transverse face Gram volumes.

## 1. Setting and theorem

Let P=(p_1,...,p_n) be distinct true unit vectors in R^d, d≥2, whose convex hull is full-dimensional and simplicial. In particular every actual proper face is a simplex. Query q ranges over the full unit sphere with uniform probability μ (the same proof allows a continuous density g with respect to this uniform measure).

Let s_(1)(q)≥s_(2)(q)≥... be descending dot-product scores. For each integer r≥2 define the top-r ambiguity margin probability

    M_r(t)= μ { q : s_(1)(q) − s_(r)(q) ≤ t },  t≥0.

For 2≤r≤d, take every actual (r−1)-dimensional simplex face F with its r vertex labels. Let V_F=span(F−F) (dimension r−1), and write its exposed normal-cell interface Γ_F as the set of unit directions y in V_F^⊥ exposing exactly F (relative interior of the normal cone on that sphere). Let

    ν_F = H^{d−r}(Γ_F)/H^{d−1}(S^{d−1}).

For d=r, Γ_F is the unique outward unit facet normal, so H^0 counts one point. Choose any reference vertex p_0 of F and enumerate its other r−1 vertices p_j. Let

    J_F = sqrt(det G_F),    (G_F)_{jk}=(p_j−p_0)·(p_k−p_0).

This is the (r−1)-parallelotope volume of true face differences, equal to (r−1)! times the simplex face volume, and independent of reference/order. It is strictly positive.

Then the exact leading asymptotic is

    M_r(t) = r t^{r−1} Σ_{dim F=r−1} ν_F/J_F + o(t^{r−1})    as t↓0.

For a continuous query density g, use ∫_{Γ_F} g(y) dH^{d−r}(y)/H^{d−1}(S^{d−1}) instead of ν_F. For r>d (and r≤n), M_r(t)=0 for all sufficiently small positive t on this fixed full-dimensional simplicial stock.

In particular top-two margin is linear with the exact exposed-edge length reciprocal coefficient, the multiway margin M_3 relevant to our finite-scale precision theorem is quadratic with true triangular face Gram areas, and higher competing label strata have successively higher powers. No uniform remainder over changing dimensions or nearly degenerate stocks is claimed.

## 2. Nonface near-tie label sets are eventually excluded

For any fixed actual subset I of r distinct labels, consider queries whose top r labels are exactly I and whose maximum-minus-minimum score gap within I is ≤t. Ties between any two distinct label vectors occur on sphere sets of μ measure zero, so the top-r label set is unique almost everywhere.

If such queries exist for arbitrarily small t for a given I, take a sequence t→0 and extract a limit q0 on the compact sphere. At the limit every vertex in I ties at the global maximum (all outside scores no greater). The exposed face of P at q0 is a proper face because P is full-dimensional and q0 nonzero. By simpliciality every subset of vertices of that simplex is itself an actual face of P. Thus I must be an actual (r−1)-face. There are finitely many I. Consequently for sufficiently small t every possible near-tied top-r subset must be an actual simplex face. If r>d no proper face has r vertices, proving the zero conclusion there.

For the remaining proof fix an actual face F of dimension r−1.

## 3. Exact transverse score-range polytope

Set s=r−1. Orthogonally split a query into its face-tangent coordinates z∈V_F and a normal point y on the unit sphere of V_F^⊥:

    q = z + sqrt(1−||z||²) y.

The parameter domain has ||z||<1 except a surface null boundary. Since y is orthogonal to all F differences, the scores relative to p_0 among the F vertices are exactly

    a_j = z·(p_j−p_0),   j=1,...,s.

This is an invertible linear map z↦a on the s-dimensional tangent space, whose absolute Jacobian is J_F. Thus the within-F highest-minus-lowest gap is ≤t exactly when

    a ∈ t H_s,
    H_s={a∈R^s : max(0,a_1,...,a_s) − min(0,a_1,...,a_s) ≤1}.

This polytope has exact volume s+1=r. Partition by which of the s+1 entries (including zero) realizes the minimum, with ties null. If zero is minimum, all a_j∈[0,1], volume one. If coordinate j is the minimum, let a_j=u∈[-1,0]; all other a_k lie in [u,u+1], an (s−1)-dimensional box of volume one. Integrate over u of length one. Each minimum case contributes one, giving r total. For r=3 this is the familiar hexagonal area 3. The exact Ehrhart integer version is

    | Z^s ∩ tH_s | = (t+1)^(s+1) − t^(s+1)   for integer t≥0,

by counting nonnegative vectors plus possible distinct negative minima; its leading term is the same volume.

## 4. Actual top-r normal-face limit and sphere measure

The full-sphere normalized area measure in these coordinates is

    (1−||z||²)^((d−r−1)/2) dz
       · dH^{d−r}(y)/H^{d−1}(S^{d−1}).

The denominator is the full sphere area, not the normal fiber sphere area. For r=d this exponent is −1/2 and the normal fiber is S^0; the formula is still valid near z=0. Since we only use bounded z of order t, there is no singular endpoint issue.

Transform a=t a′ with a′∈H_s (a fixed bounded polytope). Then z=t L_F^{-1}a′, where L_F is the actual face tangent score-difference map. Its Jacobian is t^s/J_F. The measure density factor above tends uniformly to one on this bounded rescaled transverse domain.

At a normal direction y in Γ_F, the F vertices tie strictly above every outside vertex. For each fixed bounded a′, the perturbed q(t) tends to y, so F is its actual top-r set for all sufficiently small t. At a direction y outside the closed F normal cone, an outside score is strictly higher than the tied F scores at y, and F cannot be the top-r set for all sufficiently small t. The boundary directions of Γ_F in its normal sphere are contained in finitely many proper linear tie hyperplanes: an outside vertex cannot lie in the affine span of F, since otherwise it would always tie with F in its exposing directions, contradicting the existence of a strict exposing normal. Therefore outside projections are nonzero. These boundary directions have lower-dimensional measure zero. At r=d the normal sphere S^0 has two points, precisely the outward normal exposes the facet, and the other cannot tie the same proper facet as maximum; there is no relative boundary to discard.

Consequently the indicator that F is the actual top-r set at q(t) converges for almost every y to 1{y∈Γ_F}, while a′ stays in a fixed bounded polytope and the transformed density stays bounded. Dominated convergence yields

    lim_{t↓0} [ probability(F is top-r and its gap≤t) / t^s ]
           = vol(H_s) · ν_F / J_F
           = r ν_F/J_F.

For continuous query density g multiply the integrand by g(q(t))→g(y), which gives the weighted version. Finite sum over actual r-vertex faces proves the theorem.

This derivation uses true Euclidean unit score geometry. It is independent of ANN graph/search behavior; the coefficients describe actual query-relative competition and therefore give geometric input to the earlier semantic certificate and precision/entropy models.

## 5. Exact finite illustration: regular unit tetrahedron

Take the true regular tetrahedron on S² with pairwise dot product −1/3 (e.g. the four sign-parity vectors of norm sqrt 3, normalized). Each triangular facet has score difference Gram matrix with diagonal 8/3 and off-diagonal 4/3, so

    J_F = 4sqrt(3)/3.

There are four outward facet normals, each ν_F=1/(4π). Thus

    M_3(t) ∼ 9/(4π sqrt(3)) · t².

There is also a finite bound for 0<t≤1 in this stock. Its inverse Gram is [[1/2,−1/4],[−1/4,1/2]], and on the transverse hexagon tH_2 the maximum squared ||z||² is t²/2 (convex quadratic maximized at a hexagon vertex). For a given facet, the outward normal is the negative of the missing vertex p_l; its base F score gap above missing is 4/3. The tangent component of each F vertex has norm sqrt(8)/3; p_l has zero tangent component. The gap under q=z+sqrt(1−||z||²)y is at least

    (4/3)sqrt(1−t²/2) − (2/3)t > 0   for t≤1.

At the inward opposite normal the missing score instead strictly exceeds the F vertices by the same bound. Thus the whole outward transverse hexagon and no inward copy gives the actual F top-three event. Integrating its exact surface density (1−||z||²)^(-1/2) between 1 and (1−t²/2)^(-1/2), and summing actual disjoint top-three subsets, yields

    [9/(4πsqrt(3))] t²
       ≤ M_3(t)
       ≤ [9/(4πsqrt(3))] t² / sqrt(1−t²/2),    0<t≤1.

The leading constant and this finite bracket are actual regular tetrahedron results, not a universal numerical margin approximation.

## 6. Relation to margin-aware index precision

The previous finite-scale intrinsic ellipsoid theorem charges unresolved nonlinear competition to M_3(64R/l). For any fixed generic normalized stock and shrinking R, the present formula supplies its exact leading coefficient, rather than a loose union bound across all label triples. It is a true convex-face-normal invariant. More generally the hierarchy M_r records the query measure of strata where at least r labels are close competitors, with exact codimension powers.

This suggests (but does not prove) a natural hierarchy for precision charts below the M_3 threshold: three-way competitions occupy transverse 2D hexagons, four-way higher range polytopes, etc., each weighted by its own reciprocal Gram volume and actual normal-face area. The stronger finite atlas conjecture remains open; the spectrum alone is not a proof of an all-scale entropy/coding bound for changing stocks, especially when face Gram determinants or separations degenerate with the scale. Nor does it directly imply Recall@k or measured performance.

## 7. Native exact controls

The verifier independently enumerates integer points in small transverse range polytopes and matches their exact Ehrhart counts. It constructs real rational normalized simplicial unit stocks, computes actual convex hull facets, actual exposed simplex subfaces of all dimensions through ambient d=6, and strict exposing normals by sums of incident facet normals. It computes each true positive Gram determinant and exact inverse Gram solutions for integer transverse score differences, then builds actual sphere query directions with those transverse perturbations and sufficiently large normal coefficient. Every such query has the chosen face vertices as its actual top-r labels, and its exact normalized score range condition agrees with the stated transverse polytope. The regular tetrahedron inverse Gram vertex maximum and finite positive margin are checked in exact integer/rational units.

MATCH:
- 20 exact Ehrhart lattice banks, 90,304 enumerated integer tuples.
- 55 true normalized simplicial stocks, 3,570 actual exposed simplex faces (962 pair, 988 triple, 843 quadruple, 513 five-label, 264 six-label), all with positive Gram and exact strict face normals.
- 28,560 actual top-r transverse sphere query controls; 11,792 inside the range polytope and 16,768 outside, exact score-gap identity and face membership.
- 1,000 actual regular tetrahedron finite-gap rational controls.
- 1,316,065 exact assertions MATCH. The limit formula uses the analytic dominated-convergence proof; the finite controls verify real geometry and exact transverse identities, not an estimate of the global asymptotic coefficient.
