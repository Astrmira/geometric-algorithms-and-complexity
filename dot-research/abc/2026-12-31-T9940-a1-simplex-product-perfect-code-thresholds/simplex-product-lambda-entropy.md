# Exact high-dimensional external λ-sink degree rate for every regular-simplex product alphabet

This is the original external λ-sink local degree (central source), not the separate open arbitrary-alphabet rank-contracting library conjecture.

Fix alphabet size s≥2 and λ>1. Let v_0,...,v_{s−1} be the unit regular (s−1)-simplex vertices. In R^{(s−1)d} take the full normalized Cartesian product Y_d of d simplex copies, of cardinality n=s^d, with source 0. Every product vertex has unit norm. Write D_{s,d}(λ) for the minimum number of actual neighbors selected so every truly λ-bad real external query has a selected strict improving neighbor. Put

κ=(1+1/λ)/2,   ρ=(s−1)(1−1/λ)/(2s).

Then

**lim_{d→∞} log₂ D_{s,d}(λ)/d = log₂ s − H(ρ) − ρ log₂(s−1),**

where H is binary entropy. This is a sharp exponential rate on this stock, not an upper on unrestricted dimension-(s−1)d extremal configurations. The normalized exponent in n is the rate divided by log₂ s. For s=2 it is exactly the centered binary cube result.

## Lower bound

The exact radial support criterion for unit stock, proved in proof.md, requires h_S(u)≥κ at every stock direction u (h_Y=1 there). Two product vertices differing in j coordinates have dot product 1−s j/[(s−1)d]. Thus every unselected or selected target corner direction must be covered by some selected corner at Hamming distance ≤ρd. A Hamming ball of this radius contains at most sum_{j≤floor(ρd)} C(d,j)(s−1)^j corners. Since 0<ρ<(s−1)/(2s) is strictly below the typical mismatch fraction (s−1)/s, the standard binomial/type estimate for its volume exponent is H(ρ)+ρ log₂(s−1): individual layer exponents H(a)+a log₂(s−1) increase up to a=(s−1)/s, and there are only d+1 terms. Cover all s^d corner directions to obtain the claimed lower rate, with exact floor ensuring ties at the corner threshold are included.

## Upper: arbitrary unequal real alternative gains

The stronger centered support approximation h_S(u)≥κ h_Y(u) for all u suffices for true λ-sink admissibility, by proof.md: for active directions h=h_Y(u)>sqrt(1−λ^{-2}), the ratio [h+sqrt(h²−(1−λ^{-2}))]/(2h)≤κ because h≤1. We show that this stronger property can be obtained with the same rate.

For any external score direction, select one maximizing product word x (one maximizing label per coordinate). For each coordinate i and each other label j let a_{i,j}≥0 be its score loss relative to the maximizing label. The regular simplex scores sum to zero, so if W=sum of all these losses then h_Y(u)=W/sqrt(d)/s when u is already a unit direction (the coordinate scores are before the common product factor 1/√d). If W=0 the direction has no positive support/bad query, trivial. Otherwise choosing a word with total loss C relative to x gives selected score ratio h_y/h_Y=1−s C/W. It suffices to have C≤(1−κ)W/s = ρ W/(s−1).

Fix ε∈(0,ρ) and f=floor((ρ−ε)d). Choose a uniformly random f-subset of coordinate positions and, independently at each changed coordinate, a uniformly random one of its s−1 non-source labels. The expected total loss is (f/d)W/(s−1)≤(ρ−ε)W/(s−1) for ANY actual unequal coordinate/alternative losses, including zeros. By Markov, a fraction at least ε/ρ of these C(d,f)(s−1)^f distinct words has total loss at most ρ W/(s−1), hence meets the stronger support condition. Thus a fully uniform random product-stock vertex is acceptable for this direction with probability at least

(ε/ρ) · C(d,f)(s−1)^f / s^d.

There are only exp(O_s(d²)) distinct affine-halfspace traces of the finite product stock Y_d in its fixed-alphabet growing ambient dimension (hyperplane arrangement in (s−1)d+1 affine threshold parameters, with ties safely threshold-shifted). Draw a polynomial-in-d multiple of the reciprocal of this hit probability; union bound those traces and deduplicate. One actual selected set satisfies every external linear support demand. The elementary layer entropy asymptotic yields upper rate log₂s−H(ρ−ε)−(ρ−ε)log₂(s−1); let ε decrease to zero. This matches the corner lower exactly in exponential order.

The upper is stronger than the original λ-dependent condition, while the matching lower uses actual original bad-ray geometry at real corner directions; thus no conjecture about general rank-halving alphabet entropy or unrestricted spherical-code extremality enters. This is an existential cardinality result, not necessarily a practical code/low-latency ANN construction. The finite perfect-code thresholds in the other supplements refine this same family at particular d and λ where small-radius coding structure matters.
