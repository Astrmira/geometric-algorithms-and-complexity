# C6: A scale-filter obstruction for independent crossed-quadratic macro palettes

This theorem removes the common-time reflection and comparable-radius assumptions from the earlier architecture barrier. Different macro groups may use wholly different crossed quadratic palettes, arbitrary prescribed local abscissae, sizes, and arbitrary nonconstant affine maps of the partner time. Under the separated-parameter construction and generic partner times, even this broader one-level crossed-palette mechanism has a positive universal independent ratio for the FULL actual facet hypergraph.

## 1. General weighted dyadic mutual-activation filter

Let u_i be arbitrary distinct real group positions. There may be multiple labels at each group. Give each label b in group i a finite set K_ib of dyadic scale exponents (integers), and a nonnegative weight w_ib. Independently for each exponent k in the finite union of these sets choose a uniform residue c_k in {0,1,2}. Retain label b of group i exactly when
    floor(u_i/2^k) mod 3 = c_k for every k∈K_ib.
Then its retention probability is 3^(−|K_ib|), regardless of which scales it uses. If a pair of groups i≠j has distance in [2^k,2^(k+1)), and some label in each group requires scale k, those two labels cannot both be retained. Indeed their floor quotients differ by 1 or 2 (same cell would give distance<2^k; difference at least 3 gives distance>2^(k+1)). Thus their residues modulo 3 differ. This argument works even for widely separated scales, arbitrary group-dependent scale sets, and negative positions.

In particular, any forbidden hyperedge with labels in two groups has been excluded if it contains a distinguished label in each group and the distance scale of those groups belongs to both distinguished labels' sets K. No need to filter all labels that can ever weakly minimize — it suffices to assign mandatory witnesses to the forbidden configurations. The expected retained weight is exactly
    Σ_ib w_ib 3^(−|K_ib|).
A deterministic assignment achieving at least this weight is obtained by conditional expectation: expose the scales successively, for each residue compute the expected total weight of all remaining label constraints, and choose a maximum. All probabilities are finite rational values. This is a simple auxiliary combinatorial theorem independent of geometry. For example, if K_i comprises all scales at which some retained-local label could expose in group i, taking the largest weighted pure-local independent set S_i and filtering entire groups gives actual macro independence at least Σ_i |S_i|3^(−|K_i|). By Jensen, where Σ_i|S_i| is a constant fraction of total labels, polynomial suppression would require an average Ω(log N) number of active distance scales in any such groupwise estimate.

## 2. Every nonadjacent edge in the reciprocal palette has a mandatory high endpoint in a narrow time window

Fix any strictly ordered local abscissae x_0<...<x_{k−1}, W=max(1,range), δ=min(1,min positive gap). In the prescribed-abscissa reciprocal palette write
    H_b(t)=x_b²t²−K z_b t+z_b²,
where K≥1 and z_{b+1}=S z_b>0, with S arbitrarily large. Assume Sδ>W and S²≥8W/δ, among the other optional strict-exposure and cyclic-stock requirements. Define
    η=δ²/[8(K+1)], R=4K W/δ .
Then any weak lower-hull edge a<h with h≥a+2 must have positive t and
    z_h/R < t < z_h/η.
In particular the high-index label h is a mandatory endpoint of the edge, with a time window depending only on h. No assertion is made about edges with adjacent indices.

Proof. For t≤0 the profile is a nonnegative combination of the functions x², z, z² evaluated at this ordered stock, with positive coefficient on z². All three are strictly convex sequences in x: the adjacent secant slopes for z (and similarly z²) increase since consecutive z ratios equal S and any gap ratio is at most W/δ, whereas x² is strictly convex directly. Therefore no nonadjacent pair can weakly support the lower chain.

For t>0 divide by t². Write r_b=z_b/t increasing geometrically and P_b=r_b²−K r_b. Above the affine interpolant through a,h, the baseline x_b² has exact residual −(x_b−x_a)(x_h−x_b)≤−δ² at any intermediate b. If r_h≤η, then for all labels ≤h, |P_b|≤(K+1)η=δ²/8. Its perturbation of any intermediate residual is bounded by δ²/4, leaving a strictly negative residual and excluding the pair.

If r_h≥R≥2K, then P_h≥r_h²/2, while for an intermediate b<h, P_b≤r_h²/S² and P_a≥−K²/4. With θ=(x_b−x_a)/(x_h−x_a)≥δ/W, its perturbation residual is at most
    P_b−(1−θ)P_a−θ P_h
      ≤ r_h²/S²+K²/4−δ r_h²/(2W)
      ≤ K²/4−3δ r_h²/(8W)<0.
Thus the intermediate point again lies strictly below the chord. Necessarily η<r_h<R, which is the claimed time window. This is exact, holds for all real t, and includes weak supporting lines.

Upon scaling time by μ>0 as in the arbitrary-abscissa theorem, the profile becomes x_b²t²−μ K z_b t+μ²z_b² and the mandatory window is
    μ z_h/R < t < μ z_h/η.
We can (and will) choose μ so every such window lies within (0,ε) for any specified ε>0. This does not affect the genuine complete local pair palette nor the cyclic coefficient-stock oriented matroid.

## 3. Arbitrary independent crossed groups and the mandatory local label property

For each macro group i independently fix two ordered abscissa sets x_a,y_b with distinct sums X_ab=x_a+y_b; they may differ between groups, with m_i,k_i≥8. Take the two local reciprocal palettes as above, using sufficiently large geometric separation for strict pair exposure and the local cyclic-stock proof. Let δ_i be the minimum positive gap in either abscissa set, truncated at 1. Choose their time scales sufficiently small that all mandatory windows for both palettes lie in (0,δ_i/100). Construct the crossed quadratic profile
    H^cross_ab(d)=h^Y_b(d−L_i−x_a)+h^X_a(d−y_b)−x_a² y_b²−2L_i(d−L_i)d x_a
with sufficiently large L_i. Prescribe at this macro group its independent partner functions by ANY nonconstant affine time map
    H^i_ab(v)=H^cross_ab(α_i v+β_i),  α_i≠0.
The macro groups' maps, abscissae, local scales, coefficients, and L_i need not agree.

Choose alternate interior row indices A0 (1,3,... up to m_i−2 in zero-based indexing), and similarly B0. This pure local selection has no weak local four-support by the product-parabola and cyclic-row/column proof from the full crossed architecture barrier. That proof does not depend on time reflection or any other group's data.

The full-real-time localization lemma from that proof also applies separately to each such crossed profile: a weakly exposed label interior in both coordinates can only occur within a fixed bounded neighborhood of d=0 or d=L_i, for all sufficiently large L_i. Near d=L_i, its row index must lie in the nearest-x Voronoi cells up to an error tending to zero. Near d=0, the analogous statement holds for the column index and nearest-y Voronoi cells. The Voronoi cells of distinct alternate interior rows are separated by a positive gap (at least one omitted row), as are the selected column cells. Consequently, for large L_i, two weakly exposed labels of A0×B0 at the SAME d necessarily belong to the same row when d is near L_i, and to the same column when d is near 0. This applies to every possible actual lower edge between selected labels, not merely the marked pair list.

If a selected pair lies in row a and columns b<h, those columns are nonadjacent in the full local y order. Restricting its actual line support to the row, and removing the affine leakage from the X profile and the gate, leaves exactly the reciprocal Y profile at t=d−L_i−x_a with the same weak lower pair. Section 2 forces the mandatory endpoint (a,h) to have d in the narrow window
    L_i+x_a+ (μ_Y z_h^Y/R_Y, μ_Y z_h^Y/η_Y) ⊂ L_i+x_a+(0,δ_i/100).
Similarly a nonadjacent selected pair within a column has its high-row endpoint mandatory, in a window contained in y_b+(0,δ_i/100). Thus each individual local label (a,b), when used as the mandatory high endpoint of ANY selected lower pair, can act only in at most two narrow time windows centered at L_i+x_a and y_b. This conclusion holds regardless of the partner-time affine transformation or where its own group coordinate maps.

## 4. Each retained label needs at most four dyadic scales

At group i write d_i^0=α_i u_i+β_i. Remove a row a if |L_i+x_a−d_i^0|<δ_i/4, and a column b if |y_b−d_i^0|<δ_i/4. At most one row and one column can be removed, because each family has minimum gap≥δ_i. Let S_i be the remaining alternate interior Cartesian subgrid, with
    |S_i|≥(m_i−4)(k_i−4)/4≥m_i k_i/16.
(The ceiling in alternate counts only improves the bound.)

For any retained label's mandatory window, its time distance to d_i^0 lies between D−δ_i/100 and D+δ_i/100, with D≥δ_i/4. This is a positive distance interval whose endpoint ratio is <2. After affine conversion to partner v, the actual distance |v−u_i| is the same divided by |α_i|, still ratio<2. Such an interval meets at most two dyadic scale buckets. Each retained label has only its two possible mandatory windows, hence its set K_ib of possible mandatory distance scales has size≤4. There is no restriction on the distance between those scales, on d_i^0 relative to the two bands, or on the different groups' maps.

Apply the labelwise scale filter of Section 1 to all S_i with unit weights. It gives a common selection of at least
    3^−4 Σ_i |S_i| ≥ Σ_i m_i k_i /1296
raw labels, with the specified mutual-mandatory exclusion.

## 5. Actual full four-polytope consequence

Use the arbitrary-partner quadratic macro lift at arbitrary distinct positive macro coordinates u_i, M≥3, and sufficiently small λ after all local data and L_i are fixed. Assume the finite generic condition that at every partner value u_j no three local profile points of group i are collinear (the exact inverse macro theorem). Then any actual mixed facet all of whose labels are interior in local X is exactly 2+2, with the two local pairs strict lower-hull edges at the other group's parameter. All of our selected labels are interior in both x,y, hence in X.

If an actual mixed facet were fully selected, its two local pairs would each contain a mandatory high endpoint from Section 3. Their macro distance scale belongs to both of those labels' K sets from Section 4. The residue filter excludes keeping those two endpoints simultaneously, contradiction. A pure-group facet among the selected labels is impossible by the earlier pure local coefficient-stock independence proof, since the local selection is a subset of the alternate subgrid, and the affine macro coefficient conversion and time transformation preserve weak-support nonincidence. Thus every selected four-label set avoids the full actual facet hypergraph.

We have proved that for this independently assigned crossed-quadratic architecture, the full actual independent set has size at least N/1296 provided all N raw original labels are actual vertices. As before this actual-vertex condition can be guaranteed by the positive-time exposure/helper-then-delete mechanism: every crossed palette has each label on a strict designated pair at a finite real d, and under its invertible affine map at some finite v. A sufficiently large common translation of all macro coordinates, with corresponding adjustment of the local maps, makes those v positive without changing any partner profiles or distances. Helpers can then be added during construction and deleted. The final full-support arguments are on the original groups and hold after deletion for sufficiently small λ. Alternatively the theorem may be read conditional on known original vertexhood; it does not count non-extreme raw labels as vertices.

The finite generic no-three condition is achievable within this architecture: the local coefficient stocks have all labels extreme by the strict pair construction, so no three distinct coefficient points are affinely collinear. For distinct X coordinates, every local triple chord determinant is a nonzero polynomial in d of degree≤2 (if identically zero, all three coefficient features would satisfy the same affine chord relation). Perturbing each β_i slightly avoids the finitely many roots evaluated at the other fixed macro coordinates, preserving the general architecture. This proof assumes that generic condition, rather than claiming all possible exact partner-time ties are harmless.

## Scope and implication

This is an actual full-facet obstruction for the entire family of independent crossed palettes built from the specific reciprocal single-high-endpoint profiles, with their separation scales chosen in the stated order and groupwise affine partner maps. It is NOT a general upper limitation on arbitrary quadratic partner palettes, nor a limitation on arbitrary actual four-polytopes or inscribed geometry. It directly identifies the remaining missing mechanism in this route to original C6: a useful local partner palette must allow large selected subsets whose possible mutually active edges cannot be assigned one mandatory endpoint with only a bounded number of narrow distance-scale windows. Arbitrary per-group shifts, rescalings, different gate locations, or large disparity between the two bands alone do not suffice.
