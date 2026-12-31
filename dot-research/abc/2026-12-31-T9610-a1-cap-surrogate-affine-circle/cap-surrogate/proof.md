# Unbounded irredundant equal-cap covers: why full-sphere support is a false ANN surrogate

## Exact counterexample
For every fixed ρ∈(1/2,1/√2), or cap radius α=acos ρ∈(π/4,π/3), there exist irredundant covers of S² by arbitrarily many equal open spherical caps {u:u·w>ρ} with unit centers w. Hence a minimum-size cover chosen from a given feasible family, and even an inclusion-minimal family, can be arbitrarily large at this fixed α. This is in contrast with the true external λ-sink degree D₃(λ), where λ=1/(2ρ−1)>1, which is uniformly finite by the origin-tangent ball containment bound. In particular a requirement that the selected inverted unit vertices still enclose the entire ball ρB³ is a strictly stronger and potentially unbounded surrogate for actual ANN query coverage. It must not be substituted for the target-dependent bad-ray envelope.

## Bipyramid construction
Take the two poles (0,0,±1) and N equally spaced points on a horizontal unit-sphere latitude z<0, horizontal radius r=sqrt(1−z²). The convex hull is a nondegenerate bipyramid. For a top-pole triangle using a latitude edge of angular gap 2t, the supporting plane's distance from the origin is
    F(z,cos t)= r cos t / sqrt((1−z)²+r² cos² t),
    F(z,c)²=(1+z)c²/[(1−z)+(1+z)c²].
For a bottom-pole triangle replace z by −z. With z<0 the lower facets have greater support distance than the corresponding upper facets.

Fix N large so c=cos(π/N)>c'=cos(2π/N)>0. The root in z of F(z,c)=ρ is
    z(c)=[ρ²−(1−ρ²)c²]/[ρ²+(1−ρ²)c²].
It is strictly smaller than z(c') and both converge to 2ρ²−1∈(−1/2,0). Since 2ρ²−1>−ρ for ρ>1/2, for all sufficiently large N there exists z satisfying
    −ρ < z(c) < z < z(c') < 0.
Then F(z,c)>ρ while F(z,c')<ρ. All original upper/lower facets have support distance strictly exceeding ρ. Therefore the entire ball ρB³ is strictly inside the bipyramid and its exposed support in every unit direction is >ρ: the N+2 open caps cover all S².
If any latitude vertex is removed, the two adjacent latitude edges merge into an edge of twice the angular gap. The corresponding top-pole triangle is a true facet of the new hull and has support distance F(z,c')<ρ. Its outer normal is an uncovered direction; therefore every latitude cap is indispensable. If the top pole is removed, maximal z is the negative latitude z, so the north direction is uncovered; if the bottom pole is removed, minimal z is z>−ρ, so the south direction is uncovered. Thus all N+2 caps are indispensable. The number is unbounded with ρ fixed.

The use of open caps is deliberate: original facet distances are strictly larger than ρ, deletion distances strictly smaller. This is not an artifact of an equality or a tangent boundary.

## Why no contradiction with ANN
For unit inverted stock W, true bad-ray threshold at u is
    g(u)=max_{w∈W:u·w>sqrtδ} (u·w+sqrt((u·w)²−δ))/2,
not the constant ρ over the whole sphere. The constant ρ is an upper bound, attained when u equals a site direction. In the bipyramid the normal directions of near-tangent top facets are far from many site directions; the target-specific g can be much lower or vacuous there. Requiring max selected support>ρ for *all* u invents extra constraints. In the actual inversion-ball model, a norm-ordered single-ball selector gives at most Pack_{S²}(β(k)) retained neighbors for fixed k=2ρ−1. Thus our unbounded irredundant cap cover is a negative example for the proposed global-full-support surrogate, not for spherical-code duality itself.
