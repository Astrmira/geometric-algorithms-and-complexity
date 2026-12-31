# Full λ range: exact planar optimum equals the strict circle packing number

## Statement
For every λ>1 (no near-one restriction), let k=λ⁻¹, δ=1−k², α=acos((1+k)/2), M=2π/α. For arbitrary finite distinct Euclidean planar stocks and one source, external λ-sink admissibility requires a strictly improving outgoing neighbor at every query whose distance to the source is strictly greater than λ times global nearest distance. Then the worst over stocks of the minimum admissible outdegree is exactly
    D₂(λ)=ceil(M)−1.
This remains valid at parameters M∈ℤ: strict packing uses M−1, not M. It does not assert exact nearest-neighbor ranking, HNSW performance, or any higher-dimensional analogue. This supplement extends both the weighted chord lemma and the cyclic winding proof to full λ. No additional hypotheses on inversion hull shape or finite sampling are introduced.

## The charge threshold is strictly below π
Set B=(3+k)α. For 0<k<1, α∈(0,π/3) and
    B'(k)=α−(3+k)/(2 sin α)<π/3−3/2<0 .
Since B(0)=π, it follows that B<π throughout k∈(0,1). In particular M/(3+k)=2π/B>2. This exact inequality is the only needed range relation in the revised cyclic counting.

## Weighted safe-chord lemma without small-angle restrictions
On the nonzero convex hull chain (after excluding any origin-containing edges as in the main theorem), consider a chord with radial span A, normal span T, and charge A+(1+k)T≤B. Suppose it is not safe, i.e. there is an original target on this angular subarc and a query in its open bad disk while both chord endpoints are local-sink constraints. Project the target radially outward to boundary point p. Positive homogeneity of its bad-ray threshold gives for the same unit query direction u that both endpoint projections are strictly below g_p(u)≤u·p; hence u·p exceeds both endpoints. Since T≤A+T≤B<π, the same increasing-normal argument gives u within the normal interval from first edge normal u_L to last edge normal u_R. Define a_l,a_r,t_l,t_r by the two angular subdivisions about p and u as in the main proof. All are nonnegative, and a_l+a_r+t_l+t_r=A+T<π. Let b=angle(u)−angle(p) in (−π/2,π/2), c=cos b>√δ, s=sin b, ρ_p=(1+sqrt(1−δ/c²))/2, K₀=1−ρ_p.

For each side the support-det identity remains strictly valid, even when a or t exceeds π/2. Indeed for the left set P=u·p>0, Q=u_L·L>0 (nonzero chain edges have strictly positive support distance), X=u·L<ρ_p P and Y=u_L·p≤Q. If X≥0 then XY≤XQ<ρ_p P Q. If X<0, we must have Y≥0: X<0 means cos(b+a_l)<0, or b+a_l>π/2 because b+a_l∈(−π/2,3π/2); Y<0 would mean b−t_l<−π/2 because b−t_l∈(−3π/2,π/2). Together they force a_l+t_l>π, impossible. Hence XY≤0<ρ_p P Q. The reflected argument holds on the right. Accordingly the two exact determinant inequalities are
    sin a_l sin t_l > K₀ c cos(b+a_l−t_l),
    sin a_r sin t_r > K₀ c cos(b−a_r+t_r).
There is no division by cos(a) or cos(t), so crossing π/2 causes no problem.

For each side x=a+t, y=a−t, these become
    cos x_l < k cos(y_l−φ),   cos x_r < k cos(y_r+φ).
Here φ is the argument of (v,w)=(1−2K₀c², 2K₀cs), which has norm k as previously derived. In addition
    2K₀c² = δ/(1+sqrt(1−δ/c²)) ≤ δ,
hence v≥1−δ=k², so cos φ=v/k≥k and |φ|≤acos k<π/2. Since x_l+x_r=A+T<π, each x lies in [0,π) and consequently
    x_l > f(z_l),   x_r > f(z_r),
    f(z)=acos(k cos z),   z_l=y_l−φ, z_r=y_r+φ.

## The phase cannot cross ±π
We show z_l,z_r∈[−π,π] under the assumed charge bound, even if one radial angle is large. By symmetry let φ≥0. The possibilities z_l>π and z_r<−π are excluded immediately by |y_i|≤x_i<π and the respective signs of the shifts.
If z_r>π, then y_r>π−φ, so x_r≥y_r>π−φ; since x_l+x_r<π, x_l<φ. Therefore z_l=y_l−φ lies strictly between −2φ and 0, with |z_l|≥φ−x_l. As 2φ<π, the even function f is nondecreasing in |z| there, giving x_l>f(z_l)≥f(φ−x_l). The arccos relation implies cos x_l < k cos(φ−x_l). But x_l<φ<π/2 yields
    k cos(φ−x_l)/cos x_l
       = k(cos φ+sin φ tan x_l)
       ≤ k(cos φ+sin φ tan φ)
       = k/cos φ ≤ 1,
contradiction. The case z_l<−π is identical with sides exchanged and signs reflected (then x_r<φ and z_r∈(0,2φ)). If φ<0, exchange left/right; no other case remains. If φ=0 both z are already in (−π,π). This proves the required global bound without any assumption on c away from its bad-ray tangent √δ.

Apply the exact global tangent inequality from finite-angle-gap-one.md:
    (2+k) f(z)−k z ≥ (3+k)α   for all z∈[−π,π].
For completeness it follows from convexity on [0,π/2], exact tangent at α/2, evenness, and checking the concave tail at π (difference G(k)>0 via derivative as previously established). Since x_i>f(z_i), adding the two inequalities and cancelling opposite phase shifts gives
    A+(1+k)T = Σ_i ((2+k)x_i−k y_i)/2 > (3+k)α=B .
This contradicts the assumed charge ≤B. We have thus proved, for every λ>1, the sufficient local chord criterion c≤B⇒safe, including threshold equality. Equivalently every genuine failure arc has strict charge >B: for any arc with charge already >B this is tautological; all potentially contrary arcs were handled above.

## Full-range cyclic and boundary counts
The periodic weighted successor construction and its orbit charge proof in proof.md apply without change now. A full loop has radial cost 2π>B. For a periodic orbit with q distinct vertices and winding p≥1,
    qB < p(2+k)2π+2π .
If p=1, q<M immediately. If p≥2,
    q/p < M (2+k+1/p)/(3+k)
        ≤ M−M/(2(3+k)) = M−π/B < M−1 ≤ ceil(M)−1 .
The same periodic mean-advance argument gives a start with ≤Pack safe chords covering a full cycle, possibly truncating the last; monotone weighted length guarantees the truncated chord safe, and fallback adjacent steps cannot truncate strictly. No approximation of M or argument angle is needed in the theorem, including its integer thresholds.
If origin is on boundary, unfold the nonzero hull chain as before; every first failure consumes strict charge >B by the just-proved full-range criterion. Its radial total is at most π, so ΣA≤2π. Normal turns charge at most once, ΣT≤2π. The number m of actual greedy failures satisfies m<(2+k)M/(3+k)=M−2π/B<M−2. Counting at most m+2 selected endpoints gives strictly fewer than M, hence ≤ceil(M)−1. If m=0 or dimension≤1 the trivial endpoint counts also suffice because M>6.
The lower bound is the previously proven strict equal-radius packing size ceil(M)−1. Thus the entire original finite range λ>1 is exact.

## Alternative exact finite-stock construction
The weighted successor is one constructive proof using actual angles. If a pure rational implementation is preferred for rational original sites and rational λ, define the successor as the largest *initial consecutive* safe prefix of chords from each extreme vertex: test original targets in each chord's radial arc by exact pair-polyhedron / open Apollonius disk intersection; stop at the first failed chord. Adjacency is safe. If all chords up to the repeated initial vertex are safe, that repeated endpoint alone is a global one-neighbor solution. Otherwise the successor is < one full circle, every smaller chord has actually been tested, and every first failed arc has strict charge >B by the theorem above. Therefore the identical orbit charge / truncation proof applies without computing any transcendental weighted comparisons. This gives a finite exact rational (naive polynomial) implementation; the weighted-threshold variant may instead use certified angle intervals, as in the replay. No practical index build-time or latency claim is made.
