# C7: the all-positive projective plus Möbius exclusion is false

For the exact fixed 550-trace C7 reference geometry, an explicit **positive-denominator canonical projective chart followed by one Euclidean inversion** introduces the previously absent target **(53,80,107)** as a strict interior ball trace. This is a counterexample to extending the known 71-missing-trace exclusion to the whole positive chart with a Möbius post-map. It does not prove 551: preservation of the prior 550 is a distinct requirement. A pure projective (without a Möbius post-map) counterexample is not claimed.

The chart uses the same tetrahedral anchor set (0,26,108,134) and origin at its centroid. In centered coordinates the map is p↦p/(1+b·B(p)), where B(p) is the previous affine difference of barycentric coordinates. The exact three rational parameters are in WITNESS.json. The smallest of the 135 denominators is **2⁻⁵⁶**, positive and far outside the denominator ≥2⁻¹⁶ exclusion; it is not an infinite point or a singular map. The sphere center coordinates are only integer multiples of 2⁵².

Using the original exact integer sites and denominators, not a rounded transformed geometry, every one of the other 132 points is strictly inside the witness sphere and the three target points strictly outside. The relative squared-distance separation between these classes is between 3·10⁻³⁹ and 4·10⁻³⁹. This is deliberately an exact near-pole geometry finding, not a well-conditioned or floating-device result. Inverting about the sphere center sends every noncentral point p to (p−c)/||p−c||²; each squared radius becomes the reciprocal of its old squared distance. The three outsiders become exactly the strict inside set of the reciprocal-radius ball at zero. All 135 points stay finite and distinct. Strict inequalities also imply a nonempty open neighborhood of the exhibited parameters, without any claim of a uniform-width neighborhood.

Replay:

    python -B verify.py ../c7-550-affine-anisotropy/SITES.json ../c7-550-affine-anisotropy/BLOCKERS.json ../c7-550-full-both/FAST.jsonl | diff - CHECK.txt

The old 550-layout record and its bounded-chart exclusion remain unchanged by this counterexample.
