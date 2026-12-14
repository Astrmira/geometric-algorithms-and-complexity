# Eighteen facet-center C7 sectors necessarily lose an old trace

For **18 of the 20 distinct facets** of the full positive projective denominator chart of the 550-trace reference layout, the exact vertex barycenter of that facet has an explicit 3D parameter-box neighborhood in which a previously achieved triple cannot be retained under **any** ensuing Möbius map. The two centers not certified by this package are 107 and 134. The chart is required to stay positive. The loss box includes charts approaching its pole arbitrarily closely, without any fixed lower denominator floor. This does not rule out arbitrary exchanges gaining and losing old triples, and is not a global upper bound on the number of traces.

Examples of exact box radii are 2⁻⁵ at face 26, 2⁻⁷ at faces 0 and 82, and 2⁻⁸ at face 56. PATCHES.json gives an original strict ball center, lost triple and signed source circuit for each of the 18 facets; all coordinates and signs are independently recomputed. When the old target includes a point strictly between two outsiders, exterior selection is impossible by projective convexity. The signed exterior blocker is used only where indicated. An interior-signed affine circuit also directly excludes any strict affine halfspace by cancellation.

The proof reconstructs the 36 rational chart vertices and identifies each facet's barycenter where only one site denominator is zero. Every required circuit omits that site. Write s_i=c_i||p_i−o||² for its signed source circuit and d_i(c)>0 for its denominators at the face center. Under an arbitrary parameter drift of at most ε per coordinate, |Δd_i|≤ε||A_i||₁. The certificates assert this stays below d_i(c)/2 on the circuit and its lower reciprocal-sum bound

    Σ_i s_i/d_i(c) − 2ε Σ_i |s_i| ||A_i||₁ / d_i(c)²

is strictly positive. This contradicts the desired strict spherical side. Möbius pullbacks of strict balls are generalized spherical sides, all excluded. Exact radial examples b=(1−t)c with 0<t≤ε/4 have d_p=t and stay inside the parameter box because the chart closure is inside [−1,3]³. This proves nonempty positive sectors reaching each pole, not just finite snapshots.

Replay:

    python -B verify.py ../c7-550-affine-anisotropy/SITES.json | diff - CHECK.txt
