# Ellipse shape summand order as hyperbolic spacetime causal order

This geometry supplies a unified arbitrary-rotation version of the C4 shape-law threshold, and a robust point-net upper bound controlled by integrated excess shape motion rather than number of shapes. It uses the previously proved Minkowski singleton order and approximate-curvature chain repair.

Write an ellipse support matrix S=e^{2g}M with det M=1 and g=log(sqrt(ab)), where a,b are its semiaxes. Put time coordinate τ=2g/3. The normalized shape lies in the positive-definite determinant-one symmetric matrices, identified with the hyperbolic plane. Its distance is
    d(M,N)=arcosh(tr(M^{-1}N)/2)
          = log λ_max(M^{-1}N),
since the two positive relative eigenvalues multiply to one. Then the directed Minkowski summand shape order is exactly
    K_i≼K_j iff τ_j−τ_i ≥ d(M_i,M_j).                             (1)
Thus the shape poset is the causal order of the product of a real time coordinate and a hyperbolic shape plane, with speed bound one. The earlier singleton implication, sharp four-site failure witness, and antichain-width strong-net theorem apply in this geometry.

Proof: curvature matrix C=S/(det S)^(2/3)=e^{-τ}M. By the pointwise curvature criterion, K_i≼K_j iff C_i⪰C_j. Congruence by M_i^-1/2 gives e^{τ_j−τ_i}≥λ_max(M_i^-1 M_j), which is (1). This derivation includes arbitrary rotations. For the geometry of d, write
    M=[[x0+x1,x2],[x2,x0−x1]], x0>0, x0²−x1²−x2²=1.
Then tr(M^-1 N)/2=x0y0−x1y1−x2y2, the standard hyperboloid inner product giving hyperbolic distance. The induced metric is dx1²+dx2²−dx0².

## Exact differential criterion including orientation change

Parameterize a differentiable shape path by a real parameter t, log geometric-mean size g(t), signed half-log aspect s(t), and axis orientation θ(t):
    M=R(θ) diag(e^{2s},e^{-2s}) R(θ)^T.
Its hyperboloid coordinates are
    x0=cosh(2s), x1=sinh(2s)cos(2θ), x2=sinh(2s)sin(2θ).
Therefore its speed is
    v(t)=2 sqrt(s'(t)^2+sinh²(2s(t)) θ'(t)^2).
For a piecewise C¹ path, the natural parameter-ordered collection is an increasing Minkowski summand chain if and only if
    τ'(t)≥v(t) almost everywhere,
    equivalently g'(t)≥3 sqrt(s'(t)^2+sinh²(2s(t)) θ'(t)^2).        (2)
Necessity follows by dividing (1) for adjacent parameters by their difference and taking the metric-speed derivative. Sufficiency: hyperbolic endpoint distance is bounded by the intervening path length ∫v; under (2) this is bounded by the net increase in τ. Reversing parameter order gives the decreasing case. At orientations where s=0 the rotation term vanishes, as it should because the circle has no distinguished axes. One can use the intrinsic hyperbolic speed if a chosen orientation chart is singular.

For coaxial M, d=2|s_j−s_i|, so (1) becomes g_j−g_i≥3|s_j−s_i| and the affine-law critical slope is exactly ±3. For *rotating constant-aspect* s=s0, the required size rate is 3|θ'|sinh(2|s0|), i.e. the shape turning-rate cost grows exponentially in eccentricity. This is an exact comparison/chain threshold, not a claim that every superluminal path has the hardest possible net behavior.

If at a C¹ point v>|τ'| strictly, then a sufficiently small neighboring interval contains an infinite antichain of distinct shapes: by continuity choose a local chart and fixed directional derivative component close to v at that point; over a short interval every pair has hyperbolic separation per unit parameter > the uniform bound on |τ'|. This follows equally from the local metric bilipschitz comparison in a normal coordinate chart. Hence (1) fails in both directions for any distinct pair in that interval. The absolute sign condition is important if the time coordinate decreases. This local incomparability is about exact width; it does not force superlinear nets for each particular family.

## Approximate causal order and integrated defect bound for relatively robust traces

An all-pairs η-approximate curvature comparison r_i≤(1+η) r_j is equivalent to
    τ_j−τ_i +(2/3)ln(1+η) ≥ d(M_i,M_j),                           (3)
by the same positive-definite congruence. This removes any need for a single axis-coordinate rounding when orientations rotate.

For a given piecewise C¹ oriented path define its total positive causal defect
    E=∫ (v(t)−τ'(t))_+ dt,
possibly infinite. On any subinterval [u,v] we have
    d(M(u),M(v)) − (τ(v)−τ(u))
         ≤ ∫_u^v (shape_speed−τ') ≤ ∫_u^v (shape_speed−τ')_+ .
For η>0 partition the parameter order by the cumulative nonnegative defect into bins of width h=(2/3)ln(1+η). Any two points from the same bin satisfy (3), with natural order. Consequently any finite restricted shape stock from that path admits at most
    1+ceil(E/h)
approximate chains, independent of the parameter span. If the domain is unbounded and E finite, take the cumulative integral from the initial end (including −∞); the inequality holds for all sampled points. E=0 gives a true chain. The same argument may be applied to the reversed orientation if preferable.

For primal traces with relative outside clearance δ>η (as explicitly defined in c4-relative-clearance-approximate-chain-theorem.md), these approximate chains repair by the pointwise curvature-radius running maximum to true chains without changing the traces. The sharp width theorem then implies the actual robust point-net upper
    O(R log(2+min(R, 1+ceil(E/h)))).
In particular E=O(δ) and η a suitable constant fraction of δ gives linear robust nets; this applies even to a shape curve of infinite size range and infinite total shape length if its total *excess* is finite. This is an upper bound under the clearance model, not a matching lower for any fixed superluminal curve. The near-critical affine cap repair earlier yields a stronger infinite-span bound for that special law by exploiting its geometry.

All finite comparisons admit the already-proved radical-free rational test. The companion replay checks the hyperboloid trace and metric-speed identities symbolically, and independently compares exact causal generalized-eigenvalue inequalities (also with a rational tolerance shift) against the cubic polynomial shape-order test on a bank of actual rotating ellipses at varied scales. It exhibits a true rotating chain, equal-time antichain, and crossing threshold control. For the differential relation the speed formula is exact and no numerical derivatives are used.
