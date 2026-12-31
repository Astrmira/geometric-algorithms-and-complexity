# Bold conjecture: exact spherical-code duality for local ANN degree

## Main conjecture (unverified for general d≥3)
For every integer d≥2 and every λ>1, the worst minimum external λ-sink outdegree obeys the exact finite-parameter identity
    D_d(λ) = Pack_{S^{d−1}}(acos((1+λ⁻¹)/2)).
The mathematical content is not only the previously conjectured asymptotic ratio as λ↓1: it predicts the entire integer step function of optimal local graph-degree bounds, including all critical λ thresholds and strict-vs-closed angular endpoints. Equivalently, for any family of balls each passing through a common origin and each shrunk about its center by factor k=λ⁻¹, the minimum number of original balls needed to cover the union of all smaller balls is bounded by the corresponding exact strict spherical code number. Equal-radius shells already attain the lower bound.

The conjecture would identify worst-case ANN sparsification capacity with spherical coding and the kissing number graph rather than merely compare their asymptotic exponents. It links finite convex geometry, discrete sphere packings, and robust navigation, irrespective of how steep, degenerate, or multiscale the actual stock is.

## Established, distinct results (not evidence substituting for a proof)
- Dimension two: full equality for every λ, proved by an exact weighted chord inequality and cyclic winding charge. This is an original finite result, not uniform over higher dimensions.
- Every dimension: the maximum number of individually mandatory neighbors equals the same strict spherical code number. The spherical midpoint embedding proof controls high-dimensional transverse components algebraically.
- Every fixed dimension: for λ sufficiently large, full collective degree equals the classical kissing number, by single-ball containment and compactness of spherical codes.
- Fixed smooth inversion hulls: the corresponding continuum small-scale complexity has a spherical extremal integral; arbitrary degenerating critical finite stocks cannot be replaced by that limit.
- A six-site genuine 3D stock exhibits a three-cycle collective requirement: three individually dispensable targets but two of them must be selected along with three mandatory guards. The three designated target/query midpoints are mutually closer than the code separation. This is a structural obstacle to a direct pairwise-private-witness proof, not a refutation of the conjecture.

## Stronger intrinsic conjecture (independent, speculative)
Let the finite stock have nonempty full-dimensional inversion hull K with the source origin in its interior. For every true nonzero extreme vertex w of K, define its admissible normal-midpoint patch
    M_w={ (w/||w|| + u)/||w/||w||+u|| : u is a unit outer support normal at w }.
Every such denominator is nonzero because the origin is interior. Let M(W)=∪_w M_w, a finite union of compact spherical patches. Conjecture:
    minimum collective external λ-sink degree on W
      ≤ strict α-packing number of M(W).
This is stronger than the global spherical-code duality and is not a reformulation: the code is restricted to midpoint patches of actual extreme vertices, excluding midpoint locations arising only from interpolated boundary features. For individually mandatory points it is already true, because their bad ray strictly exposes their own vertex. The conjecture for collective optima would assert a global redistribution of witness normals based only on the convex hull, even in directed cycle instances. It is possible that it is false even if the global code formula is true; the distinction is intentional.

## Further shape conjecture (unverified for changing stocks in d≥3)
If a sequence of finite stocks at λ→1 attains asymptotically the global spherical packing leading cardinality, then after inversion and normalization by maximal inverted radius the entire convex hull must approach the unit ball centered at the source. This is already proved rigorously in the plane from radial/normal budget saturation, and for fixed smooth shapes the sphere is the unique extremizer of the limiting integral. The higher-dimensional assertion would be a true quantitative rigidity law: critical finite, non-smooth and varying stocks cannot attain the full capacity with anisotropy or macroscopic radial defects. No smooth compactness assumption is included. It predicts geometric regularity of extremizers, not only their worst cardinality, and remains unproved.

These conjectures are naturally falsifiable, but neither ease of testing nor a partial proof is a criterion of value. The exact 3-cycle motif suggests that a successful general proof may require a collective/topological packing mechanism for normal patches rather than one midpoint per locally private query. Conversely a periodic arrangement of such motifs could be a plausible source of a true higher-dimensional counterexample.
