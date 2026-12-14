# C7: no strict extension of the 550 roster anywhere in the positive canonical chart, even after Möbius postcomposition

For the fixed rational 135-site layout, write C for the closed denominator polytope in the four-anchor normalization (0,26,108,134). The canonical map sends a site p to o+(p−o)/d, with o the four-anchor centroid and d=1+A·b using the first three barycentric coordinates minus the fourth. We require every d strictly positive. Subsequent Möbius maps are arbitrary provided the sites stay finite.

**Outer-shell theorem.** If min d ≤ 1/65536, at least one of **nine** specific old strict three-site traces is impossible, even after any such post-map. This covers all approaches to the boundary, not just some pole sectors. The nine old labels are the keys in RECEIPT.json, verified by exact original ball centers and roster membership. Combining with the earlier 65535/65536 homothetic positive-chart exclusion (all 71 formerly missing traces remain impossible for min d ≥ 1/65536), no chart in this family can retain all 550 old labels while introducing any new prescribed label. The previously found near-pole gain is consistent with this theorem: a gain requires a loss. **Not** a count bound of 550: multiple gains might outweigh losses. This does not cover general affine postcomposition or arbitrary site changes.

## Exact shell cover

Reconstruct C from 21 halfspaces, bounded by the four anchors. All 36 vertices satisfy all 135 constraints. The origin is interior, so every shell parameter lies on a ray b=t v where v belongs to a closed facet and 65535/65536 ≤ t < 1 (min d=1−t). The 20 facets, 54 edges and their incidences are reconstructed from exact vertex membership. Triangulate each facet from its vertex mean to every edge; each internal node in the receipt splits its triangle by all three midsegments. Each of the resulting 237 triangles Q gives a solid frustum contained in the convex hull of the triangle vertices and their 65535/65536 multiples. Indeed the hull equals that frustum by convexity of Q. The check includes the entire convex hull; projected sites at d=0 are never evaluated.

## A one-sided perturbation avoids singularity cases

For each leaf use an affine dependence c on five original sites, positive on the desired insiders in its support and negative on the outsiders. In centered coordinates X=4(p−o), the transformed dependence has coefficients c_i d_i, summing to zero and annihilating X_i/d_i. Thus a strict interior ball separating those classes would give a **negative** sum of β_i/d_i with β_i=c_i‖X_i‖², by cancellation of the constant and linear terms of the sphere equation. The same dependence rules out strict affine halfspaces. The desired exterior side is impossible by an authenticated insider between two outsiders: positive projectivity preserves betweenness. These cases exhaust inverse images under Möbius post-maps.

At every hull point replace the denominator of term i by
d_i + sign(β_i) ‖A_i‖₁ 2⁻²⁰⁰.
The adjusted denominators are strictly positive at all six vertices and hence everywhere on the hull. For every strictly positive chart within sup-norm distance 2⁻²⁰⁰ of the hull the original reciprocal sum is **bounded below** by this adjusted sum at the nearby hull point, separately by sign. In particular the proof tolerates a favorable pole without pretending the original map is defined on the boundary.

Clear the five adjusted denominators. The homogeneous numerator in the six convex weights is a quartic sum of β_i times products of the other four adjusted forms. The verifier tests every four-element multiset of vertex indices. Summing over all permutations of five columns assigns the first four to the four listed rows and the fifth to β. This gives the monomial coefficient multiplied by a positive repeated-index factorial factor. All four-equal rows use the equivalent direct evaluation. Clearing denominators independently in each row multiplies this test by a positive common factor. Every test is strictly positive. No floating-point classifier is needed for replay.

    python -B verifier.py ../c7-550-affine-anisotropy/SITES.json ../c7-550-full-both/FAST.jsonl | diff -u CHECK.txt -
