# A1: homothetic support formulation and sharp one-dimensional/circular spread law for metric gap contraction

For a finite stock P⊂R^d and source p, let e_p(q)=||q−p||²−min_{x∈P}||q−x||² be the squared-distance excess to a true nearest site. Fix τ∈(0,1). A selected outgoing neighborhood S must supply a true neighbor y with e_y(q)<(1−τ)e_p(q) for every query where ||q−p||>λ min_x||q−x||, with any λ≥1. Thus λ=1 imposes the condition at every non-nearest query; λ>1 only at bad approximate-NN queries. The weak version uses ≤. Exact algebraic tests and planar minimum-edge PTAS were established separately. Here we identify the convex formulation and a sharp degree-space obstruction, independent of a production graph or latency model.

## 1. General weak all-non-nearest gap as an anchored homothetic hull

If all stock sites have a common norm (e.g. unit vectors), squared-distance ordering is exactly q·x ordering. The gain from p to y is 2q·(y−p); full available gain is 2[h_conv(P)(q)−q·p]. For weak all-non-nearest gap contraction (λ=1), adding the source as a zero-gain option and dividing by two gives the support inequality

h_conv({0}∪{y−p:y∈S})(q) ≥ τ h_conv(P−p)(q)

for every q: at nearest-source queries both positive-gap sides are zero, since the source is already a maximizer. By the support-function characterization of inclusion, this is equivalent to the true-site homothetic hull condition

**p+τ(conv(P)−p) ⊂ conv({p}∪S).**

This is not a bound merely on radial distance from source. It is position-anchored convex approximation, involving all support directions, exactly equivalent to weak score-gap contraction. In particular every true incident exposed hull edge of p is still mandatory if p is a hull vertex: its scaled nontrivial segment lies in the same exposed edge face; achieving it by selected vertices requires at least one other site on that edge, and if the stock has only its two extreme endpoints on that edge, the opposite endpoint itself is mandatory. Do not assume no sites in the edge interior unless stated. For the cube (all stock points vertices), this recovers the half-inner-cube theorem and the strong degree exponent proved elsewhere. In the common-norm case the condition is sufficient but not in general necessary if only λ>1 bad queries need contraction.

For non-equal norms define the paraboloid lift x↦v(x)=(x,||x||²). Let A=conv({v(x)−v(p):x∈P}) and K=conv({0}∪{v(y)−v(p):y∈S}) in R^{d+1}. The gain is the lifted linear functional (2q,−1)·(v(y)−v(p)). Weak all-query contraction is exactly h_K(u)≥τh_A(u) for u=(2q,−1), with the zero case as above. By positive scaling this covers all u with last coordinate<0 and by continuity also =0. Add the upward ray R_+e_{d+1} to K: its support is h_K(u) for nonpositive last coordinate, and +∞ otherwise. Hence weak all-non-nearest gap contraction is exactly

**τ A ⊂ K+R_+e_{d+1}.**

The Minkowski sum is closed and convex (compact K plus a closed ray), so the usual separating-hyperplane support characterization applies. This is the correct “lower support” inclusion for Euclidean sources of arbitrary norms; ordinary full lifted hull containment would impose extra unsupported constraints. Strict inequalities are not silently identified with weak inclusion, and no uniform gap margin for arbitrary near-tie directions is assumed.

## 2. Sharp metric gap graph edge count in fixed low dimension with spread

For a stock with n≥2 distinct sites, define spread Δ(P)=diam(P)/min_{x≠y}||x−y||. Fix τ∈(0,1) and any λ≥1. Over real collinear stocks of n sites and spread at most Δ, where Δ≥n−1, the worst-case minimum total directed edge number satisfying the strict metric gap condition is

**Θ_τ(n · min(n, log(2+Δ))).**

The same conclusion holds for planar stocks on a common circle (including unit-circle stocks embedded in S² or higher space), under the same stated spread bound Δ≥n−1. Constants are independent of n, Δ and λ. The lower uses queries equal to actual target sites (nearest distance zero), so even requiring the guarantee only at λ-bad queries, λ>1 arbitrary, cannot avoid it. The upper guarantees all non-nearest queries (λ=1). Weak and strict forms have the same order.

In particular even in dimension one or on a common circle, allowed exponential spread can force Ω(n²) actual directed graph edges for uniform true distance-gap contraction. This sharply differs from the Θ(n log n) worst-case rank-halving graph bound in these stock classes. The equivalence between rank halving and weak half-gap is special to the cube geometry; it is not a universal equivalence for nearest-neighbor progress metrics.

### Collinear upper bound: one nearest source representative per geometric bin

Translate source p to 0, and split into the two rays. Let 1<R<1/τ be fixed. On each ray bin positive distances into geometric intervals [sR^j,sR^{j+1}) using any common minimum separation s of the stock. Select the nearest-to-p site of each nonempty bin on each ray. There are O_τ(1+log Δ) choices per source, also at most n−1 distinct sites.

Given any query, project onto the stock line and let t be the signed coordinate of a true nearest site that strictly improves p (the case no such site is already nearest). Reflect if needed so t>0. Write q for the scalar projection. Its improvement is g(t)=2qt−t²>0. The representative y of its bin obeys y=c t with c∈(1/R,1], hence c>τ. Direct calculation gives

g(y)=2qct−c²t² = c g(t)+c(1−c)t² ≥ c g(t)>τ g(t).

Thus the selected neighbor strictly reduces more than the τ fraction of the exact gap. Orthogonal query components cancel from all squared distances, so no assumption about the external ambient q is needed. This proves the all-query upper.

### Common-circle upper bound: two endpoints per chord scale and side

Translate/scale the circle to unit radius and measure signed shortest arc angles relative to p. Split into positive and negative sides with angular lengths in (0,π], assigning the antipode to either side if present. Let s be the stock's minimum positive chord distance, and choose any fixed 1<R<1/√τ. On each side partition the chord distances from p into bins [sR^j,sR^{j+1}), selecting the minimum and maximum angular (equivalently chord length) endpoints of every nonempty bin. Per source this is O_τ(1+log Δ) choices, capped at n−1. Squared chord distances can be binned exactly using geometric squared thresholds on rational stocks, without measuring angles numerically.

For a query not already nearest at p, orthogonally project q into the circle plane. If it projects to zero, all scores tie and p is nearest; otherwise take the angular orientation where the improving true nearest target has angle θ∈(0,π]. Let φ∈[0,2π) be the projected query angle. Divide out its positive amplitude:

g(θ)=cos(φ−θ)−cos φ = 2 sin(θ/2) sin(φ−θ/2)>0.

Put h=φ−θ/2, which lies in (0,π) since φ∈[0,2π), θ/2∈(0,π/2] and sin h>0. If h≤π/2, take the bin minimum ψ≤θ and set δ=(θ−ψ)/2. We have c=sin(ψ/2)/sin(θ/2)>1/R from the chord bin. The identity sin(ψ/2)=sin(θ/2)cosδ−cos(θ/2)sinδ≤sin(θ/2)cosδ gives cosδ≥c. Also sin(h+δ)=sin h cosδ+cos h sinδ≥sin h cosδ. Therefore

g(ψ)/g(θ) ≥ c cosδ ≥ c² > 1/R² > τ.

If h≥π/2, take the bin maximum ψ≥θ, still ≤π on this side. Now δ=(ψ−θ)/2 and c=sin(θ/2)/sin(ψ/2)∈(1/R,1]. The same identity gives cosδ≥c, while sin(h−δ)=sin h cosδ−cos h sinδ≥sin h cosδ. The score-gain ratio is at least (1/c)cosδ≥1>τ. These inequalities include exact endpoint/tie bearings and the antipodal θ=π case; δ is always in [0,π/2). Thus both sides of the gain extremum use actual bucket endpoints and no approximate angular discretization.

Query components perpendicular to the plane and the common circle norm do not affect the score order/gap fraction.

### Lower bound A: uniform stocks need n log n

Let b=√(1−τ)∈(0,1). For P={1,...,n} on a line, take each p≤floor(n/2). Query at q=p+t with positive integer t≤floor(n/4); the true nearest distance is zero and a weak satisfying neighbor must lie in the closed interval [p+(1−b)t,p+(1+b)t]. Choose t=R_0^j with integer R_0>(1+b)/(1−b), so these intervals are pairwise disjoint, all queries belong to the stock, and there are Ω_τ(log(2+n)) choices per such source for n sufficiently large. Thus Ω_τ(n log(2+n)) directed edges are required. For bounded n every nontrivial source must have an outgoing edge. The uniform stock's spread is n−1≤Δ.

For the circle variant, choose equally spaced short-arc positions whose total arc length is less than a fixed ε<π so small that every pair in the arc has chord length at least c times its angular separation, with b<c<1. A satisfying chord inequality then implies the angular interval using the enlarged constant b'=b/c<1 (because source-target chord is at most angular separation). Apply the same disjoint interval argument with b'. Equal-angle stock has chord spread ≤n−1 by the triangle inequality along consecutive arcs. Thus the same lower applies within the allowed Δ.

### Lower bound B: packed sources and separated scales need n log(Δ/n), capped by n²

For the line, choose fixed R_1>2 and A≥R_1 large enough that each of 1−1/R_1, 1−1/A and R_1−1 exceeds b. Take n−m sources at consecutive integers 0,1,...,n−m−1, and m targets T_j=A n R_1^j, j=0,...,m−1. Use at most floor(n/2) targets; therefore the cluster has at least two sites for n≥3 and minimum separation one. With source p in the cluster and query q=T_j, the distance ||q−p||≤T_j, while any other site y has distance >b T_j from q: a previous geometric target is separated by ≥(1−1/R_1)T_j, a later target by ≥(R_1−1)T_j, and any cluster site by ≥(1−1/A)T_j. All are excluded even under the weak condition. The only accepted neighbor is T_j itself, forcing every one of the (n−m)m distinct forward arcs.

Choose m=min(floor(n/2), max(0,1+floor(log_{R_1}(Δ/(A n))))) when Δ is large enough for a positive value (otherwise use uniform lower A). This ensures spread T_{m−1}≤Δ, and gives Ω_τ(n min(n,log(Δ/n))) edges up to harmless constants for Δ≥a sufficiently large constant times n. For the circle lower, use b'=b/c as above, choose A,R_1 using b', and scale the entire line construction to a short angular arc with chord-to-angle factor ≥c. The mandatory forward comparisons still follow from the angular separation inequalities. Its chord spread is at most the line spread divided by c, so choose the line spread budget cΔ. This only changes the constants; when Δ is within a fixed factor of n use lower A instead.

Combine lower A (n log n) with lower B (n min(n,log(Δ/n))) to obtain Ω_τ(n min(n,log(2+Δ))) whenever Δ≥n−1: below any fixed large multiple of n, log Δ=Θ(log n), and beyond it, max(log n, log(Δ/n))≥(log Δ)/2, including the cap n. This matches the upper. The same lower and upper constants work for any λ≥1 because query at an actual destination has nonzero source distance and zero nearest distance.

## Practical distinction

A directed graph optimized only for exact or approximate greedy existence may be sparse even while imposing uniform strict per-hop distance-gap shrink makes it necessarily much larger. Rank shrink behaves differently in the above fixed-dimensional examples, and the previous binary-product theorem shows a distinct geometry where weak half-gap and rank-halving actually coincide. These are properties of specified exact all-query semantics, not predictions about Recall@k, HNSW search latency, physical cache behavior, or a particular vector dataset. Choosing a progress requirement should account for both geometry/scale and the actual query workload.
