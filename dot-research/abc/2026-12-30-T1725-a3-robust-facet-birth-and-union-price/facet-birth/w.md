# A3/A1. Exact birth decision and robust union for full Voronoi-facet edges under independent disk perturbations

## 1. Pair-occurrence theorem

Let p_i be distinct nominal planar sites. Independently allow each actual site in its closed disk of radius r_i=delta*w_i, with nonnegative weights. Fix a pair s,t whose two movement disks are disjoint, i.e. r_s+r_t<||p_s-p_t||. Write d_i(c)=||c-p_i||. There exists a realization of distinct sites in which s,t are genuine full-facet Voronoi neighbors if and only if some finite center c satisfies
```
|d_s(c)-d_t(c)| <= r_s+r_t,
d_s(c)-d_j(c) < r_s+r_j, and d_t(c)-d_j(c) < r_t+r_j
                       for every j different from s,t.       (1)
```
The first inequality is weak, all the other comparisons are strict. Full-facet adjacency is the exact external-query requirement, not weak Delaunay adjacency (a mere empty cocircular diagonal may not be a full facet).

Proof: such adjacency is equivalent to a circle through the two actual sites and strictly containing no other actual site in its interior or on its boundary (a center in the relative interior of the Voronoi facet). If its radius is R, any adjusted endpoint can be at distance R only if R lies in its nominal radial interval [d_i-r_i,d_i+r_i]. An actual other site strictly outside requires d_j+r_j>R. Their simultaneous necessity gives (1). Conversely the disjoint endpoint disks imply max(d_s-r_s,d_t-r_t)>0, since no center is in both disks. Set R to this maximum. The mutual weak inequality makes R no greater than either endpoint's upper radial bound, so choose one actual endpoint on the circle from each disk; they are distinct because their disks are disjoint. The strict other inequalities give R<d_j+r_j, so each other disk contains some actual point strictly outside the circle. Distinctness is possible even if those other disks overlap: a positively sized disk with a strictly exterior point has infinitely many such points and can avoid the finite other positions; zero-radius sites remain distinct nominal labels and cannot equal the boundary endpoints. This produces the strict empty circle.

When *all* movement disks are pairwise disjoint, test (1) for every pair. Their union G_delta is precisely the set of edges required for exact external-query navigation simultaneously at all realizations: necessity follows from the individual full-facet characterization, and sufficiency because every realized facet is in the union. For nonnegative costs it is the unique inclusion-minimal robust exact graph (without plane restrictions). Both directions are required in the directed version. Within a stable order-type cell, G_delta gives a common plane exact graph iff it is plane at the nominal stock, since proper crossing relations are invariant. This complements the earlier local Delaunay flip radius theorem; it also computes the required union beyond that radius whenever pairwise disks remain disjoint, without claiming plane feasibility across order-type degeneracies.

For positive weights an edge birth infimum is equivalently
```
tau_st = inf_c max(0, |d_s-d_t|/(w_s+w_t),
                    max_{j!=s,t} (d_s-d_j)/(w_s+w_j),
                    max_{j!=s,t} (d_t-d_j)/(w_t+w_j)).
```
At delta<tau_st the facet cannot appear; at delta>tau_st in the disjoint-disk regime it can (choose c with the maximum strictly below delta). At delta=tau_st, strict comparisons and finite-center attainment matter; use (1) and the exact decision below. Zero weights are covered by (1) directly.

## 2. Convert (1) to rational Boolean quadratic signs

For sites a,b and threshold K>=0, set d=p_a-p_b, D2=||d||^2>0, m=(p_a+p_b)/2, X=d.(c-m), Y=perp(d).(c-m). The previous weighted-annulus theorem shows that for 0<K<sqrt(D2),
```
F(c)=4(D2-K^2)X^2-4K^2Y^2-K^2(D2-K^2)D2 <=0
```
is exactly |d_a(c)-d_b(c)|<=K, with strict inequality equivalently F<0. Also X>=0 exactly when d_a<=d_b. Hence one-sided strict difference d_a-d_b<K is exactly (X>=0 OR F<0) for 0<K<sqrt(D2). At K=0 it is simply X>0; for the mutual weak comparison K=0 it is X=0. For K>sqrt(D2) the strict comparison is automatic. At K=sqrt(D2) the triangle-equality exception is exactly the ray beyond b away from a, i.e. Y=0 and X<=-D2/2: here the strict comparison is (Y!=0 OR X>-D2/2). Mutual weak comparison is automatic at and above K=sqrt(D2). Thus (1) is a Boolean expression of signs of O(n) rational affine functions and nondegenerate hyperbolic quadratic functions. The branch/ray equalities are not silently rounded.

## 3. Exact finite planar sign arrangement method

If there are no nonconstant boundary curves, test the constant formula (the origin suffices). Otherwise its truth is fixed on every sign cell of the arrangement of these lines and hyperbolas. For every boundary curve enumerate all its intersection-root points and intervening open smooth arcs, and test their signs. This also suffices to test neighboring two-dimensional cells by infinitesimal displacements normal to each sampled open arc.

The enumeration is elementary using the preceding conic-Sturm annulus method. A line has a rational affine parameter. Each nondegenerate hyperbola has a rational-function parameter covering both branches over one real quadratic field except a separately tested vertex. Substitution of every sign polynomial, multiplying by the square of the parameter denominator (positive where defined), gives degree at most four univariate polynomials over that field. For linear signs this uses the numerator times the denominator, not merely its numerator, to preserve the sign on both denominator branches. Isolate the union of all roots exactly by the joint squarefree-Sturm and common-root gcd method. Test each root (except denominator zeros) with its exact active-polynomial list, and one rational parameter in each open parameter interval. A polynomial identically zero along a curve remains zero there; coincident curves pose no problem. The separately omitted hyperbola vertex is tested directly. This exhausts every finite point or arc of each boundary.

At an open-arc sample q let n be the nonzero gradient normal of its defining boundary. For each quadratic or linear polynomial H, the signs at q+epsilon n and q-epsilon n for sufficiently small positive epsilon are determined exactly by the first nonzero coefficients of its expansion
```
H(q) + epsilon * gradient(H)(q).n + epsilon^2 * Q_H(n),
```
and the analogous sign-flipped linear coefficient. All coefficients lie in the same quadratic field as q. A formula that is true on these infinitesimal signs has a true finite nearby witness: choose a sufficiently small rational epsilon preserving that finite sign vector. The replay halves epsilon until it verifies the actual signs, then directly checks the original distance inequalities. This handles open cells even when no boundary point itself satisfies the strict conditions.

Every two-dimensional arrangement cell is represented by such side samples or the initial origin test. Indeed from an interior point, choose a segment to some boundary curve with a regular endpoint so that it avoids the finitely many isolated intersections of different noncoincident curves; its first encountered boundary is a smooth open-arc point. This cell has a side along that arc. Along an open arc, signs of nonvanishing polynomials are constant, and any coincident line/hyperbola has nonzero gradient normal with constant relative orientation, so the two neighboring side sign vectors are the same along its connected arc. Thus the side test at any sample in the arc detects that cell. This proves exhaustiveness without numerical perturbation assumptions. One-dimensional and zero-dimensional sign cells were already covered by the boundary enumeration/roots (including separately tested vertices). If feasibility is witnessed only at an algebraic intersection, the exact root interval and active list certify it without constructing numerical coordinates.

There are O(n) sign curves for a fixed pair, degree at most two, and O(n) univariate polynomials of degree at most four in each parametrization. Pairwise gcd/Sturm root counts at fixed degree, balanced rational isolation and sign evaluations use polynomial bit time in the rational input. Side perturbations need only separation of finite constant-degree algebraic signs, likewise polynomial bit lengths (an explicit small coefficient bound can replace halving). Thus the pair-occurrence decision and the entire robust union graph over O(n^2) pairs admit an elementary exact polynomial-time algorithm. This is a decision at a given disk scale, not a closed formula for all tau_st infima.

## 4. Exact controls

The implementation extends the already exact quadratic-field Sturm annulus engine to Boolean strict/non-strict signs, both curve sides, and degenerate threshold cases. It has 49 pair-occurrence banks:
- analytic asymmetric weighted diamonds below, at, above the exact local-flip radius, confirming the new horizontal facet is absent at equality and present strictly above, while the existing vertical facet remains possible;
- nominal cocircular square diagonals absent at zero and possible at positive radius as small as 2^-128;
- fixed endpoints with movable competitors, all-fixed square, a deliberate strict K=D ray-equality case, triangle facets, and random stocks with zero and positive radii.
Of the 49, 32 are feasible (9 at the origin, 18 open-arc witnesses, 5 separate hyperbola vertices). Every explicit finite witness is independently checked against the original radial distance-difference inequalities, not just the polynomial signs. The replay additionally compares all 19 nominal zero-radius results with a separate direct strict Voronoi-bisector line feasibility check, samples 588 actual in-disk realizations and verifies their 314 observed facets are always predicted possible, and tests 980 rational centers against the original inequalities and formula. Across the pair banks there are 140 boundary attempts, 10,751 Sturm isolation nodes, 1,377 distinct isolated roots, 1,498 open-arc tests, 2,960 side tests and 1,131 root tests. Two extra generic sign-arrangement controls force an open-square side-only witness and a point-intersection root-only witness, independently exercising those paths even though no pair bank needed to return them. All checks use exact rational/quadratic arithmetic and Sturm signs, not approximate centers.

Files: A3-robust-Voronoi-facet-birth-decision-replay.js, A3-robust-Voronoi-facet-birth-decision-data.json. Dependencies: A1-external-query-local-cell-factor.md (strict empty-circle/facet characterization), A3-robust-external-Delaunay-annulus-threshold.md, A3-weighted-annulus-conic-Sturm-decision.md (hyperbolic signs/parametrization and exact Sturm method).
