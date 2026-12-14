# The full C7 projective cube, with arbitrarily large permitted displacement

For the exact pinned 550-trace, 135-site C7 layout, all 71 missing traces remain impossible under every projective chart in the full **|b_i|≤1/3** cube for which all site denominators are positive. This includes the entire open cube. Any further Möbius recharting defined at the transformed sites is also allowed. No restriction on reassigned ball centers or radii is used. This is not a bound for arbitrary Euclidean point placements and does not give 551 traces.

Use the same tetrahedron (labels 0,26,108,134), centroid o, and projectivity p↦o+(p−o)/d(p). The four barycentric denominators are 1+b₀,1+b₁,1+b₂,1−b₀−b₁−b₂. The exact site slope cap is 3, so all denominators are positive in the open cube. Along b₀=b₁=b₂=1/3−ε, ε>0 sufficiently small, label 134 has denominator 3ε, and its y-displacement is (147/4)(1/(3ε)−1), unbounded as ε tends to zero. A chart with any actual zero denominator is not part of this statement.

## Exact cover with two exterior witnesses

A signed five-point affine dependence c_i reweights to c_i d_i, and its lifted ball-separation gap has sign given by the degree-at-most-four polynomial Σ_i c_i ||p_i−o||²∏_{j≠i}d_j. This uses positivity of the actual denominators; the polynomial itself is defined on the closed parameter cube. Tensor multidegree-(4,4,4) Bernstein coefficient positivity proves every one of the 71 inside obstructions on the entire cube. The coefficients are recomputed by converting each monomial after b=a+(b−a)z, using the exact degree-four Bernstein coefficients for z^j. No numerical minimum search participates.

For 70 missing targets, the established sparse exterior convex certificates survive any chart with positive denominators: barycentric weights reweight by the same positive ratios. The last target (53,80,107) needs a **nine-cell exact cover** of the full cube and two different exterior signed witnesses, with outside pair (8,68) or (26,134). The verifier checks all cell bounds, pairwise disjoint interiors, and exact equality of total cell volume with the volume of the whole closed cube; since the union is closed, this certifies no uncovered boundary points either. Both exterior circuit polynomials are independently regenerated from coordinates and have strictly positive Bernstein coefficients wherever selected. The alternative support uses site 134 to remain valid near the singular corner; using the first support alone fails even at definite cube corners.

A strict halfspace trace would be realizable by a sufficiently large finite Euclidean ball on these finitely many sites. Inside, exterior and halfspace traces are therefore all blocked. Since Möbius maps pull back a ball to one of these generalized spherical sides, the allowed additional Möbius stage cannot add a missing trace either.

Replay:

    python -B verify.py ../c7-550-affine-anisotropy ../c7-550-full-both/FAST.jsonl ../c7-550-no-inversion/OUTSIDE.json | diff - CHECK.txt

The intermediate ±21/64 calculation is subsumed, not a premise. No finite, unverified 551-point construction or limit at a chart pole is claimed.
