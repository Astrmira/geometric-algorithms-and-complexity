# C1/C2/C3. A fixed smooth circular-cylinder area law: real free-ball iid phase and a one-sided radius transition at its curvature radius

## Results

Let
       F(x,θ)=(x,cos θ,sin θ),
       (x,θ)∈[0,1/4]×[0,1].
Take the fixed law μ which is the image of independent uniform x and θ. This is exactly uniform two-dimensional surface area on a compact patch of a smooth unit circular cylinder. The same conclusions hold for uniform stereographic t∈[-1/4,1/4] in place of θ, a fixed smooth law with bounded positive area density on a comparable cylinder patch. All lower witness queries below are **actual free ordinary three-dimensional open Euclidean balls**, not planar ellipses in a surrogate model.

1. For iid observations of this fixed smooth law, at k=C ln N with C sufficiently large, almost surely eventually the strong free-ball net cost is Θ(R ln ln R), R=N/k. More generally there is a genuine Ω(R log(U)) lower with U comparable to ln R/ln(e k) when U→∞, so on the same sample sequence all subpolynomial thresholds k=N^{o(1)}, k≥C ln N, require an unbounded multiple of R. At every fixed polynomial window k≥N^a, the actual iid cost is O_a(R), uniformly eventually including polynomial offsets and fixed logarithmic erasures. The upper near logarithmic thresholds is O(R ln ln R). No full R ln R lower profile is claimed.
2. The lower witnesses have a common fixed interior point on the cylinder axis, and **each witness radius is strictly below 1 and converges to 1** as 1−O(R^{-1/2}), uniformly over the witness family at each threshold. Thus the lower holds even if the permitted radii lie in any fixed interval (1−δ,1), eventually. It is not a fixed-unit-radius lower.
3. There is a genuine radius-side contrast on this law. For a fixed bounded nonempty radius family S with
       S⊂(0,1−δ] ∪ [1,r_max]                               (A)
   for some δ>0, the iid actual strong-ball net cost is O_{δ,r_max}(R) for **all** k≥C ln N, including the logarithmic regime. A matching Ω(R) holds along R→∞ since any one fixed allowed positive radius already supplies it. In particular this includes unit balls, every fixed finite radius set, and any bounded continuum of radii starting at 1. In contrast the intervals approaching 1 from strictly below contain the real lower witness families of item 2. This does not classify every arbitrary sparse radius set accumulating at 1 from below.
4. For a wider class of arbitrary compact product doubling marginals in x and angle on this patch, every actual ball admits a finite paired latent-box outer cover and comparable inner boxes. Consequently the previous capped digital O_a(R) polynomial-window result, the ideal-law O(R), one explicit deterministic nested CRT stock O(R) at all thresholds, and the precision-free O(R ln R) low-overlap bank bound (times λ for point-pair codegree) also hold for these cylinder product laws. This is not an arbitrary-stock or arbitrary-law assertion.

The almost sure statements are also valid simultaneously for any fixed polynomial bound on consecutive-block offsets; erasure-robust upper statements have their same fixed O(log N) deletion budgets as the preceding box occupancy packet. The lower bounds remain true after such deletions if the initial heavy-box margin constants are increased as described below.

The preceding `c1_c4_iid_axis_ellipse_shape_transition` packet proves the independent canonical switch lower; the present proof supplies an exact 3D circular-cylinder ball transfer, a compatible uniform upper, and the fixed/bounded radius phase. Main's previously documented fixed-law double-log construction uses a different specially designed non-atomic law for all its thresholds, and the documented nonumbilic local maximum profile permits the stock to change. The result here is about one ordinary smooth area law, a logarithmic/subpolynomial divergence versus polynomial linear phase, and a one-sided bounded-radius condition. Original C1's full-log over a whole window and unrestricted C2 stay open.

## 1. Exact cylinder power and true balls within canonical rectangles

Write the center of any ordinary 3D ball in cylindrical coordinates as c=(a,ρ cos b,ρ sin b), with ρ≥0, and its positive radius as r_B. For F(x,θ) its squared distance is exactly
       (x−a)² + (ρ−1)² + 2ρ(1−cos(θ−b)).
Thus the actual hit condition is
       (x−a)² + 2ρ(1−cos(θ−b)) < H,
       H=r_B²−(ρ−1)².                                     (1)
When ρ=0 there is no angular term. The parameter identities are exact in R³; we will neither replace them by an asymptotic parabola nor treat angular scores as artificial ranges.

Take any canonical latent rectangle on the product patch, centered at (a,b) with positive halfwidths A,B in x,θ. Its halfwidths are at most 1/8 and 1/2 respectively. Choose
       ρ=4 A²/B²,      r_B²=(1−ρ)²+A².                     (2)
On our angular interval of length one, |θ−b|≤1 and
       (θ−b)²/2 ≤ 2(1−cos(θ−b)) ≤ (θ−b)².
The lower bound follows for example from the Taylor bound on cos, the upper from the elementary sine inequality; constants are deliberately slack. A hit of (1) with (2) must have |x−a|<A and |θ−b|<B, since outside either bound the nonnegative score is at least A² (indeed at least 2 A² for the angular condition). It is therefore contained in the corresponding **actual** canonical rectangle. Conversely throughout its inner rectangle of halfwidths A/4,B/4 the score is at most 5 A²/16<A². Hence this true ball includes a fixed 1/16 fraction of the box's area and has no hits outside it. The open ball excludes the box's boundary where the first coordinate alone reaches equality. Every such ball is physical with positive r_B².

A rational version convenient for exact controls uses t∈[-1/4,1/4] and V(t)=((1−t²)/(1+t²),2t/(1+t²)). The chord power is
       2(1−V(t)·V(b))=4(t−b)²/[(1+t²)(1+b²)].
On the indicated patch it lies between 3(t−b)² and 4(t−b)². For an x,t canonical box, choose ρ=A²/B² (rather than the constant multiple in (2)) and the same r_B². The identical true outer box and inner-quarter box conclusion follows, with exact rational centers/radii squared. This is a fixed cylinder patch too, with uniform t giving a smooth area density bounded above and below. The two variants are proved separately by these elementary inequalities, not by approximating a transcendental coordinate law in finite precision.

## 2. Real iid lower and radii approaching 1 strictly from below

Set L=2^m and N=Lh. Use the previous independent-switch lower with latent canonical rectangle layers l_x+l_angle=m, but keep only
       ceil(5m/8)≤l_x≤m.
There are s=m−ceil(5m/8)=Ω(m) consecutive transitions. Each rectangle has μ mass 1/L. Its physical axial/angle halfwidth ratio is
       A/B=(1/4) 2^{m−2l_x}
for the uniform-angle patch. Thus in (2)
       0<ρ≤(1/4) L^{-1/2},     A²/ρ=B²/4≤1/16.
It follows that, for large m,
       r_B²−1=−2ρ+ρ²+A²<0,    r_B>1−ρ,
so **all** these radii lie in (1−O(L^{-1/2}),1). The same radial bound holds in the rational uniform-t variant because A/B=(1/2)2^{m−2l_x} and its formula is ρ=A²/B², also with A²/ρ≤1/16. All centers have a∈[0,1/4]. Their distance to the fixed actual axial point (1/8,0,0) is at most sqrt(1/64+ρ²), strictly below r_B for these radial bounds. Thus every witness contains that point strictly, and the common point need not be a stock label.

Each of the actual balls contains the inner-quarter box and hence has μ mass at least 1/(16L). If h≥C m with a sufficiently large C, binomial lower tails and a union bound over at most (m+1)L witnesses give simultaneously at least k=floor(h/32) actual labels in every ball with summably small failure. The ball family is specified in advance by the deterministic rectangles. Any strong net for these k-heavy true balls hits all their containing canonical boxes.

Use the exact conditional fresh-bit switch lower of the companion packet: for any fixed t=cL sample indices, the probability they hit all these canonical boxes is at most exp(−s L 2^{-2c}); the number of choices is at most exp(c L ln(eh/c)). Thus for U=s/ln(eh)→∞ the cover has at least
       (L/2)[log₂ U−O(log₂(2+log₂ U))]
labels, with high probability. Since here s≈3m/8 and R=Θ(L), logarithmic h=Θ(m) gives Ω(R ln ln R) true sphere cost. More generally choose for an arbitrary threshold k≥C ln N a dyadic L≤N/(32k) maximal, with h=N/L=Θ(k); then m=log₂L and all the stated ball witnesses are k-heavy. Along any subpolynomial k with R→∞, U grows unbounded, giving the divergence. The same summability/offset argument as in that packet applies: union over the finite integer m and thresholds, and polynomially many blocks, choose C sufficiently large. When U is large, L is a fixed positive power of N, so the first moment failure is summable. If arbitrary fixed O(log N) deletions are allowed, increase the expected occupancy constant to make every witness initially have >k plus the deletion budget; a net after any deletion is still a subset of the original labels and still covers the same canonical boxes, so the lower proof remains valid.

For any δ>0, eventually all witnesses lie in the allowed interval (1−δ,1). This geometric containment is much stronger than only having some unrestricted varying radii; however r_B≠1 and the balls do not witness a fixed unit-radius lower bound. The ability to tune the small surplus H=A² independently of ρ is precisely what would be lost by imposing r_B=1 in (1).

## 3. Uniform product-law upper for every real ball

The same cylinder supports the following general upper mechanism. Let the x and θ coordinates have arbitrary compact doubling probability marginals on the indicated intervals, independent of each other. In fact the argument works on any angular arc of length <2π with a fixed finite bound on the number of monotone pieces. Use closed intervals in the doubling comparisons, as in the previous product theorem.

For any actual ball use (1). If H≤0 it has no hit. Otherwise partition the axial interval at a if necessary, into at most two monotone pieces of (x−a)². Partition the angular interval at the points b+jπ lying inside it, into at most two nondegenerate pieces on our length-one patch. On each such angular piece, circular distance to b, denoted d_c(θ,b)=min_{k∈Z}|θ−b+2πk|∈[0,π], is monotone affine with slope ±1 (unless ρ=0, in which case angular cost is constant and any single choice suffices). Closed branch endpoints may overlap harmlessly. They cover every actual support point, including branch boundaries.

For a product branch with actual hits, choose p_x in its compact marginal support nearest to a, and p_θ in its compact angular support minimizing circular distance to b on the branch. These are actual support endpoints in the indicated directions. On the branch every feasible coordinate is farther in the same monotone direction, so the cost increments at a displacement t≥0 from these baseline points have the forms
       g_x(t)=2d_x t+t²,  d_x=|p_x−a|,
       g_θ(t)=2ρ∫_0^t sin(t₀+z) dz,  t₀=d_c(p_θ,b),
with 0≤t₀+t≤π. Set Δ=H minus the baseline axial and angular costs. It is positive for every branch containing a strict hit.

Let w_x,w_θ be the farthest allowed real branch widths from p_x,p_θ for which the respective increment is ≤Δ, clipped at the far actual branch endpoint; if the cost is constant or never reaches Δ within the branch, take its full width. Every support hit in this branch then lies in the centered latent outer box
       O=[p_x−w_x,p_x+w_x]×[p_θ−w_θ,p_θ+w_θ].
Define I by shrinking both centered radii by α=1/8. It may cross back out of the original monotone branch. This is safe:
* The axial distance obeys |x−a|≤d_x+αw_x for any x in its inner interval. Its cost increase is at most g_x(αw_x)≤α g_x(w_x)≤αΔ.
* Circular distance is 1-Lipschitz in the real angle, so for any θ in the inner interval it is at most t₀+αw_θ≤π. The angular increment is at most g_θ(αw_θ). On [0,w_θ], sin(t₀+t) is nonnegative concave, so its integral is at least half the interval length times its maximum (integrate the two straight segments to the maximum). The initial α-fraction's integral is at most α times the full length times that maximum. Hence g_θ(αw_θ)≤2α g_θ(w_θ)≤2αΔ. For constant cost the bound is zero. 
The sum of extra costs is ≤3αΔ<Δ. Thus the entire inner parameter box maps inside the true ball. The comparison is pointwise even if outer or inner boxes extend beyond the support, or if p is a gap endpoint. A zero width can simply be taken as the same singleton in both boxes; it has identical marginal mass in the two.

Both centers are real marginal support points, so doubling gives μ(preimage I)≥c μ(preimage O) with a fixed positive c. There are at most four such paired branches, covering every support hit. In particular any μ-heavy real ball contains a latent box of comparable mass. This also proves a stronger actual cover assertion: if the observed ball has ≥k actual labels, some outer box contains ≥k/4 of them, and its paired box is wholly inside the actual query. Uniform relative axis-box concentration alone gives its true outer mass, and its inner mass follows; there is no need to estimate ball mass separately.

If using t rather than θ, the map θ=2 arctan t has derivative bounded above and below on the compact patch. In the uniform-t case, the angular intervals created above have comparable lengths after mapping to t, hence their mass comparison with clipped support remains by fixed constants. The uniform-t law analytic lower and upper are therefore both valid. For arbitrary doubling t marginals the pushforward under this bi-Lipschitz monotone map is also doubling on its compact angular support (iterate the original doubling a fixed number of times), so the same result holds.

Apply the preceding box/capped digital arguments in latent quantile coordinates:
* Ideal strong nets O(R) for every mass threshold.
* Actual iid O_a(R) for k≥N^a, with nesting if desired.
* At every k≥C ln N, the real inner latent box contains Ω(k) actual surviving labels almost surely eventually, by uniform elementary-box binomial occupancy, so the established planar axis-box upper O(R ln ln R) gives the required upper for real balls. In particular it matches section 2 at logarithmic thresholds. This uses the Aronov–Ezra–Sharir strong rectangle-net theorem for actual points in the latent plane.
* The same elementary box count gives O(R(1+ln R)) distinct rows in a low-overlap bank at logarithmic thresholds, with factor λ for point-pair codegree, as in the product packet. This is a precision-free cylinder product-law C2 subclass.
* The explicit digital sample of degree <n polynomials, mapped coordinatewise by the marginal quantiles and then F, has O(R) actual strong nets on one nested prefix order at **all** integer thresholds, by its deterministic axis-box upper count and its true contained degree-<m CRT subnets. Distinct labels follow if the physical cylinder product law is atomless and the angle is in an injective patch; in particular for the stated smooth area law.

These conclusions have no restriction on the true sphere radii. The randomness vs deterministic stock difference at logarithmic thresholds is genuine.

## 4. A one-sided bounded-radius phase for the smooth area law

We now restrict to uniform x,θ (or uniform stereographic t, with equivalent constants) on this compact patch, and a radius family satisfying (A). We construct actual linear-size nets for all its balls at k≥C ln N. All constants may depend on δ and r_max, but not on the centers or N,k.

### Anchored branches when a center coordinate is outside the patch

If a is outside the axial interval, then all used x branches have nearest endpoint at one of its two fixed global boundaries. If b has no representative in the angular interval, every circular-distance monotone branch has its minimum at a global angular endpoint: any interior split can only occur at a circular-distance **maximum** (the antipode), not at its minimum. Thus when either center coordinate lies outside, every outer/inner pair from section 3, clipped to the patch, has an inner box anchored on a fixed physical boundary in at least one coordinate. For full uniform interval support the paired mass comparison persists after clipping, since mass already concerns only the patch. This argument also works when the opposite coordinate is unrestricted and the angular center is far away.

All such anchored latent rectangles have linear actual strong nets at a threshold t: for example, y anchored to upper domain endpoint, sort actual labels by x and split into consecutive blocks of floor(t/2) labels (at least one label when t is sufficiently large). In each block select a label with largest y. A t-heavy y-upper-anchored rectangle corresponds to an interval of x-ranks. Its at most two partially included edge blocks account for fewer than t hit labels. So at least one full block within the x interval contains a hit, and its max-y representative is also hit. Cost O(N/t). The analogous four choices of coordinate and endpoint treat all single-boundary-anchored boxes; full strips are handled by the same argument (or ordinary interval ranks). This is a deterministic label-selection argument on any finite data and does not presume that the actual hits fill the rectangle.

At k≥C ln N the relative axis-box concentration, the paired cover in section 3, and its inner elementary-box occupancy imply that some relevant anchored inner rectangle has Ω(k) actual labels. The four rank-block nets at this reduced threshold hit every ball of these branches, with total O(R). Center coordinates on the boundary are allowed in the inside case below instead; no discontinuous tie issue arises.

### Centers inside both coordinate intervals

Write H from (1); assume H>0, and now a lies in [0,1/4] and the angle b (modulo 2π) lies in [0,1].

If ρ=0, the query is an axial strip with unrestricted angle, handled already. For r_B≥1 and 0<ρ≤1, we have
       H=r_B²−(ρ−1)² ≥ ρ(2−ρ) ≥ρ.
Throughout our angular patch, |θ−b|≤1, so
       2ρ(1−cos(θ−b))≤γρ≤γH,   γ=2(1−cos1)<1.
Consequently the real ball contains the full angular patch times the clipped axial interval |x−a|≤c√H with any fixed c²<1−γ. The true outer box with axial interval |x−a|≤√H and the full angular patch contains all hits. Their mass ratio is at least a fixed positive constant (clipped interval centered inside a fixed domain). Thus some actual Ω(k)-heavy full-angular strip lies inside the ball, by the same concentration, and the rank-strip net applies.

All remaining inside-center cases have ρ bounded above and below by positive constants. Indeed, if r_B≤1−δ then H>0 implies |ρ−1|<r_B, hence ρ>δ and ρ<2. If r_B≥1 and ρ>1, then 1<ρ<1+r_max. Thus in all remaining cases c_*≤ρ≤C_* with c_*=min(δ,1)>0 and C_*=max(2,1+r_max).

Let w=√H. The entire true ball on the patch is contained in the clipped box
       |x−a|≤w,   |θ−b|≤√(2/c_*) w,
using the angular quadratic lower bound on |θ−b|≤1. Conversely, with c'>0 sufficiently small depending C_*, the clipped box
       |x−a|≤c' w,   |θ−b|≤c' w
lies strictly inside the ball by the angular quadratic upper bound and (1). Both centers lie inside their fixed intervals; each clipped length is bounded above and below by constant multiples of the corresponding min(w,domain length). The inner mass is therefore a fixed proportion of the outer mass. The inner rectangle also has **bounded aspect ratio**: the two domain lengths are fixed positive constants and the inner halfwidths before clipping are equal. In the rational t parametrization of the patch the angular coordinate lengths are changed by bounded factors, so it remains fat.

Hence any such actual k-heavy query contains a fat true inner latent box with mass ≥c''k/N. Its two side lengths are each at least a constant times sqrt(k/N), in normalized uniform coordinates. In the full uniform parameter rectangle choose a fixed square grid of dyadic cell side between c'''sqrt(k/N)/4 and c'''sqrt(k/N)/2 with a sufficiently small constant. There are O(R) cells; any fat inner rectangle of the stated minimum sizes contains a whole grid cell. Every such cell has expected actual occupancy Ω(k), so for k≥C ln N all needed cells (at all integer thresholds and polynomial offsets) contain surviving actual sample labels eventually almost surely. Select one actual label from each cell. These O(R) labels hit every fat case.

Combining the constant number of anchored/strip rank nets and this grid net proves the actual O(R) upper for radius family (A), including unit balls, all bounded radii ≥1, radii bounded away below1, and every fixed finite positive radius set. Conditional clipping/boundary cases were covered by genuine inner boxes and not by assuming an arbitrary stock follows uniform mass.

### Matching Ω(R) for any fixed allowed positive radius

Let r₀ be any one fixed permitted radius. For H>0 small set ρ=1+sqrt(r₀²−H), so the actual r₀-ball centered at (a,ρ V(b)) has precisely the surplus H in (1). Its parameter cap about an inside center (a,b) contains a box of halfwidth c(r₀)√H in both coordinates and is contained in a box of halfwidth C(r₀)√H (quadratic angular bounds and ρ bounded away from zero give both). Pack such centers in a fixed interior subrectangle with spacing >2C(r₀)√H. There are Ω(1/H) such centers and the actual ball traces are disjoint. With H=A k/N, A a sufficiently large fixed constant, each has true mass at least 4k/N, so eventually all are k-heavy with high probability at k≥C ln N. The union bound over O(R) queries, thresholds and polynomial offsets is summable by increasing constants. Along R→∞, H indeed tends to zero and the packing is valid. Hence every nonempty fixed radius family satisfying (A) has matching Θ(R) on the smooth area law in the specified regime (for unbounded R). This proof does not require those witness radii to exhaust the allowed family.

The contrast with section 2 is therefore on the same ordinary fixed law: exactly unit balls, or a whole bounded one-sided range r≥1, or all bounded radii with a fixed gap just below1, are linear in these thresholds; allowing continuous radii approaching1 from below admits the genuine loglog lower. No claim is made about every sparse below-1 radius spectrum or the unbounded-above case.

## 5. Exact physical controls

The replay uses the genuine rational-cylinder parametrization V(t) and evaluates real 3D balls, with separate full Euclidean coordinate checks on top of the exact chord-power formula.

Lower banks: depths m=4,8,10, 32/1,024/4,096 actual canonical ball queries on respectively 1,600/40,960/184,320 distinct pseudorandom finite-grid cylinder samples. There are 904,320 exact integer reduced-power signs and 20,688 separate full physical 3D sphere signs on the sampled/inner-corner checks. Every one of the 5,152 queries strictly contains the same real axis midpoint; all tested radius layers have r²<1 with r>1−ρ, and radial ρ maxima 1/64,1/64,1/1024. The 20,608 exact inner-corner tests ensure the intended small rectangle is truly captured. Minimum actual ball occupancies in these finite pseudorandom controls are 29,42,43. They verify real geometry and heaviness, not the large asymptotic set-cover lower (which is analytic from the previous switch proof).

Upper controls: 214 genuine arbitrary-radius rational center queries with the same cylinder patch, including extreme small-surplus levels down to powers 2^-177, far radial angles, and 14 nonempty zero-radial-coordinate examples. Among 125 nonempty queries, the exact replay gives 47,294 full physical vs reduced-power signs, 23,499 actual hit-to-outer-box cover checks, 1,348 strict real inner-corner checks, and 337 paired parameter-box mass comparisons, with at most four pairs. The rational root-width bisection chooses comparable upper/inner widths without assuming exact square roots. A separate 57 nonempty queries from the radius-phase family exercise 31 true anchored cases, 17 full-angular strips and 9 fat cases, with 104 real phase-specific strict inner corners and actual hit covers.

All the stated proofs use the continuous area law and exact elementary geometry; the rational t controls are independent actual smooth-density cylinder tests rather than pretending the uniform-angle area law is itself a rational finite grid.
