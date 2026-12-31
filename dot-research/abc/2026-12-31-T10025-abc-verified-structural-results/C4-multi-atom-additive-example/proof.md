# Two concentric circular atoms give exact additive leading coefficient (strictly above maximum)

## Result

There exists a fixed C∞ strictly positive-curvature oval with exactly two positive-arclength conic atoms, both concentric circles of distinct radii, for which the full physical iid pair palette has the exact leading coefficient equal to the sum of their individual coefficients. In particular if c₁,c₂>0 denote the retained-circle constants under uniform arclength sampling on this oval, then

    E(P_n)/n^(6/5) → c₁+c₂ in probability,
    E[(E(P_n)/n^(6/5))^u] → (c₁+c₂)^u for every fixed u>0.

This is strictly greater than max(c₁,c₂). Together with c4_multi_atom_strict_nonadditivity_final/proof.md (actual positive leading saving for two rotated ellipse atoms), it shows that neither always-additive nor always-maximum leading coefficient is universal. The interaction depends on how actual scalar atom indices are coupled by a global physical shape, not just their individual constants.

In this construction the obstruction to sharing is an EXACT scalar incompatibility for all SPD matrices, independent of eccentricity and actual outsider constraints. We do not claim equality for arbitrary concentric circle atoms with overlapping doubled-axis ranges.

## 1. Construct exactly two circular atom arcs with separated index ranges

Use polar coordinates about the origin. Pick two tiny disjoint angular plateaus, one near θ=0 and the other near θ=π/2 (angles in radians), such that their doubled sum-angle ranges modulo 2π are strictly disjoint and each plateau has angular width <π/4. Choose a C∞ bump χ(θ) supported near the second plateau, identically one on it, with two real-analytic-interior flat transitions; elsewhere χ=0. For small fixed ε>0, the radial function

    r(θ)=1+ε χ(θ)

gives a C∞ strictly positively curved simple closed oval (C² small perturbation of unit circle). Keep a tiny arc of the original r=1 region near θ=0 for C₁, and the plateau r=1+ε near θ=π/2 for C₂. Their circle radii differ and centers coincide. Modify every other remaining r=1 open interval of the curve by a sufficiently C²-small positive real-analytic-interior bump flat at its endpoints, preserving positive curvature. Retain the original two transitions. There are finitely many pieces; all matching endpoints and derivatives are smooth.

The two kept arcs give positive circle intersection mass. Any modified r=1 interval is analytic and differs from the circle. If a conic polynomial vanished on a positive-length subset, analytic uniqueness would make it vanish identically there and, by the full flat endpoint agreement, identically on the analytic original unit circle. It would then be that circle, contradiction to the positive nonzero radial bump. The two transition intervals have the same argument at their χ=0 endpoints and differ from radius1 in their interiors. Thus every other open piece has zero intersection arclength with every fixed conic. A distinct conic meets the kept circles finitely many points. The finitely many remaining boundaries are null. Hence the oval has exactly these two positive-arclength conic atoms, supported on their respective tiny arcs up to null coincidence points.

## 2. A single global physical axis index for both circles

Translation by the circle center and uniform radial scaling carry ANY physical SPD Q on either circle to a positive scalar multiple, retaining its eigenvectors. In the exact physical circular nonadjacent pair-window criterion, the scalar index of a nonround Q is its doubled larger-eigenvalue axis direction in the SAME global angular reference for both circles. A round Q serves no nonadjacent guarded pair. Each retained circle pair's feasible index window is the open sum of its two actual angular Voronoi intervals (using only retained conic stock; any full-stock selector must satisfy this as a necessary restriction).

For each retained stock on the small circular arc discard the at most two angular extremes (as possible selected endpoints) and the adjacent selected pairs. This removes O(n_i) requests for n_i retained points, where n_i≤n. The remaining bulk pair windows have both Voronoi intervals wholly within the same kept angular arc; their sum lies wholly within that atom's doubled sum range on the index circle. Those two ranges are disjoint by construction (choose angular lift of each small arc, reduce sums mod2π). Therefore **no physical SPD shape can serve one of these first atom bulk requests and one of the second atom bulk requests**, even if tested only against their corresponding retained outsiders. Full outsider constraints cannot relax that impossibility.

Let E_{C_i}(P) be its exact retained palette minimum, and let E_i^bulk(P) be the minimum only for its remaining bulk requests. Every bulk palette can be extended to retained all-pair palette by one shape per discarded request, so E_i^bulk≥E_{C_i}−C n_i. For any full palette, the sets of its shapes serving at least one bulk request of each circle are disjoint by the index incompatibility. Their sizes are separately at least E_i^bulk, since restricting full selectors to an atom preserves selection when other outsiders removed. Hence deterministically

    E(P) ≥ E_{C₁}(P)+E_{C₂}(P)−C n.

This lower is valid even allowing arbitrary SPD shapes approaching singular or round matrices, and even if some requests or entire atom stocks absent; small-stock conventions alter only constants.

## 3. Exact leading sum using the previous full-outsider decomposition

For this fixed oval with finitely many positive conic atoms, c4_conic_atom_leading_decomposition_final proves

    || (E(P_n)−E_{C₁}(P_n)−E_{C₂}(P_n))_+ ||_u
       = o(n^(6/5))

for every fixed u>0 (cross-atom pairs cost little-o and within-atom full outsider cost differs from its retained cost by little-o). The just-proved pointwise lower shows the other direction's excess is at most C n=o(n^(6/5)). Combining with the earlier exact retained renewal constants (bounded densities, here small circles' uniform subprobability coordinate laws) proves the claimed probability and all moment limits with sum c₁+c₂.

For a concrete expression with uniform arclength original law, let m_i be the arclength mass fractions of the two kept arcs. On each circle angular parameter is uniform over its interval, so the retained subprobability density is uniform of total mass m_i on that interval. Since it is short enough that its doubled-sum interval has no self-overlap modulo the period, the triangular line convolution calculation from c4_line_conic_renewal_single_atom_constant_final applies. Thus

    c_i = (5/3) c_* m_i^(6/5),
    c_* = 1/[15^(1/5) Γ(6/5)].

Both m_i strictly positive and the total coefficient explicitly (5/3)c_* (m₁^(6/5)+m₂^(6/5)). It is strictly above the largest individual component.

This establishes one class with no leading sharing, complementing the rotated-ellipse example with actual transverse interior shape sharing and strict reduction. Both are fixed C∞ actual ovals; the distinction is not due to approximate shape tuning or n-dependent geometry.

Dependencies: c4_conic_atom_leading_decomposition_final/proof.md (full outsider and cross-atom reduction); c4_line_conic_renewal_single_atom_constant_final/proof.md (retained constants); c4_uniform_circle_all_moments_final/proof.md and its exact circular window dependency (larger-axis necessary condition); c4_multi_atom_strict_nonadditivity_final/proof.md (opposite coupling example). New here is the disjoint shared-index construction and deterministic bulk no-sharing inequality.
