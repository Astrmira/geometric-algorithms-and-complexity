# Exact external ANN degree on any affine circle in arbitrary ambient dimension

## Statement
Fix λ>1, k=λ⁻¹, δ=1−k². Consider finite inverted stocks W of equal norm, normalized to 1 by a common scaling. Suppose all points are on a single affine circle on the unit sphere, of radius r∈(0,1], with fixed perpendicular offset z (||z||²=1−r²). Write coordinates w=(r s,z) for unit planar directions s∈S¹. Define
    L_r=δ/[2r(r+k)] .
If L_r≥2, one selected neighbor suffices for every nonempty such stock and is the sharp worst minimum. If 0<L_r<2, set α_r=acos(1−L_r). Then the worst minimum admissible degree within this entire class is exactly
    ceil(2π/α_r)−1.
The result holds for an affine circle in any ambient dimension ≥2 (and trivial r=0 allows only one distinct point). It includes r=1, which recovers the equal-radius planar shell extremal, and gives a sharp continuous dependence on perpendicular circle offset. This does not assert the same bound for arbitrary non-circular stocks in higher dimensions.

## Dimension reduction through actual inverted balls
By double inversion, admissibility means coverage of all open balls B(w,k) by selected open balls B(w,1). Split inverted query x into horizontal component in the circle plane and perpendicular component. If its horizontal component vanishes, all centers have identical distance to x; any selected site covers every actual bad query there. Otherwise let its horizontal unit azimuth be u and its positive horizontal coordinate a. Let M=max_{all sites} u·s and S=max_{selected sites} u·s (nonempty selected). On this azimuth half-subspace (horizontal positive ray plus the entire perpendicular vector space), the nearest full neighbor among the actual centers is one with cosine M, since all other norm and perpendicular terms agree; the closest selected is similarly S. Thus every possible bad ball membership on this azimuth is contained in that of the target maximizing cosine M.

The intersections of the respective full balls with the linear subspace of azimuth u are actual balls (possibly empty), with centers
    p=(rM,z), q=(rS,z).
For the target small ball the squared residual radius is
    A²=r²M²+||z||²−δ.
If nonpositive, the open intersection is empty. If A>0 but rM+A≤0, the positive-horizontal part is empty as well. Otherwise the selected big ball has residual radius Q=√(r²S²+||z||²), and p−q=(r(M−S),0) points in the positive-horizontal direction. The supremum distance to q over the open target ball intersected with the positive half-space is therefore exactly r(M−S)+A: the farthest boundary point is in positive horizontal coordinate rM+A>0 and is approachable through interior points. Even when M=S, the same value holds by selecting the positive radial boundary direction. Consequently coverage on the azimuth is equivalent to
    r(M−S)+A ≤ Q
(including equality because the target ball is open). Squaring the two nonnegative sides and cancelling gives exactly
    2r(M−S)(rM+A) ≤ δ .
Since rM+A≤r+k (M≤1 and A≤k), the additive directional support loss condition
    M−S ≤ L_r
suffices uniformly for all azimuths and therefore all actual queries. At a target's own azimuth M=1, A=k, the exact local condition is precisely M−S≤L_r. This derivation uses genuine Euclidean intersections; it remains valid when the perpendicular space has dimension >1, rather than silently discarding perpendicular query components.

The same reduction applies when directions s range on S^{m−1} in an affine m-dimensional sphere cross-section: target angular support loss L_r suffices, and strict angular packing at acos(1−L_r) gives a lower bound. Here we solve the additive circle problem exactly.

## Exact additive support approximation on a finite unit circle
For any finite nonempty V⊂S¹ and 0<L<2, let α=acos(1−L)∈(0,π), M₀=2π/α, K=ceil M₀−1. We prove that some subset U⊂V of at most K points satisfies h_V(u)−h_U(u)≤L for every unit u. If L≥2 one point trivially suffices since projections lie in [−1,1]. A unit circle strict packing with separation >α gives the matching lower: at direction v of an omitted vertex, support loss exceeds 1−cosα=L.

A chord of two vertices covers all intermediate points on its oriented spherical arc of angular span γ≤2α, in the sense of distance ≤L to the chord. Indeed rotate so endpoints have angles ±γ/2. The perpendicular coordinate of any intermediate point differs from the chord line by no more than 1−cos(γ/2). If its perpendicular projection is on the chord this is the distance. Projection outside can occur only when γ>π, and then the angular distance to the nearer endpoint is at most γ−π: the out-of-segment points satisfy π−γ/2<|θ|≤γ/2. Their endpoint distance is at most 2sin((γ−π)/2)=−2cos(γ/2)≤1−cos(γ/2). Thus in all cases distance≤1−cos(γ/2)≤1−cosα=L. An actual adjacent pair has no intermediate points and is admissible regardless of its gap. If every original vertex is within distance L of some selected chord, then each is within L of the full selected convex hull, giving exactly the claimed support-loss bound.

### More than three angular packing periods (α<2π/3)
If |V|≤2 the result is immediate. Otherwise unfold its cyclic angle array with periodic increments r_i>0 and sum 2π. Define f(i) as the latest vertex strictly before one full circle for which angular span i→f(i)≤2α; if no such chord, use f(i)=i+1. A full loop has span 2π>2α, so f(i+N)=f(i)+N and i<f(i)<i+N (N=|V|), and the following arc i→f(i)+1 has span strictly >2α. All chosen chords and all their shortenings are admissible, except a fallback adjacency cannot be shortened strictly.

Use a periodic orbit of f with q distinct cyclic vertices and winding p≥1. Its q committed arcs tile p whole circles and its q first excluded arcs each add the one radial edge at the endpoint. Extra edges are distinct modulo N, hence their total angle is at most 2π. Summing gives
    q·2α < (p+1)2π.
If p=1 then q<M₀, so q≤K and the orbit itself gives the selection. If p≥2 then q/p<3 M₀/4. For M₀≥4, 3M₀/4≤M₀−1≤K; for 3<M₀<4, 3M₀/4<3=K. Thus Kp>q. As in the earlier planar weighted orbit proof, averaging all K-step advances over the periodic starts gives mean KpN/q>N. Some start covers a full loop in at most K chords by truncating its last chord at the repeated initial vertex, safe under monotone angular-span shortening. At most K distinct selected vertices cover all V.

### At most three angular periods (α≥2π/3)
Here K=2 for every α∈[2π/3,π). Put β=2π−2α∈(0,2π/3]. If V has a pair of unit points with minor angular separation ≥β, select this pair: both cyclic gaps have span at most 2α. All intermediate points are covered by the chord as above. If no pair has such separation, V must lie in an open semicircle: otherwise the origin is in its convex hull, and planar Carathéodory gives two antipodal points or three spanning the origin, whose three consecutive angular gaps are ≤π and sum 2π, hence some pair has separation ≥2π/3≥β, contradiction. Within an open semicircle the angular span between its two outermost V vertices is their minor angular separation <β≤2α; select these two (or one if V is singleton). Its complementary arc contains no original point, and the chosen chord covers the entire occupied arc. Thus K=2 always suffices. This resolves the possible cyclic rounding issue also at α=2π/3.

Combining with the packing lower shows exact circle additive support approximation cardinality for every tolerance, with strict angular packing endpoints.

## Sharp affine-circle result
Apply the circle additive-support theorem at L=L_r to the directions of the affine circle. The azimuth reduction proves whole-query coverage, so the upper is the stated strict packing count. For the lower choose on the same affine circle unit directions with strict separation >α_r. If any target is omitted, on its own azimuth M=1 and selected S<cosα_r=1−L_r; the actual residual small ball fails the exact containment condition (A=k), so there is a genuine bad query not covered by any selected ball. Every neighbor is individually mandatory on this shell, exactly realizing the count. If L_r≥2, every nonempty stock needs at least one due to its own target bad query and the one-site upper holds. Uniform in affine offset, degeneracy of angle placement, original dimension, and λ.
