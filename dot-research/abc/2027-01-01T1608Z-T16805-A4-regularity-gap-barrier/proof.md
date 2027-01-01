# A4 — uniform gap separation under finite-scale diffuse regularity

This is a robust compactness corollary of A4-fixed-K-trivial-gap-dimension-phase, A4-critical-gap-hyperplane-null-limit-rigidity, and A4-cofacial-affine-stratified-sharpness. It concerns finite weighted inverted supports with true missed-row caps, not a new worst-case numerical constant. In particular it translates the limiting geometric carrier theorem into a uniform obstruction for finite atomic samples whose regularity is required only above a specified small scale.

## 1. Two uniform obstructions

Fix r≥1 and d≥2r, K=r+1. Let μ be a finite probability measure supported in the closed unit ball of R^d. Assume that every nonempty subset of at most r positive support points is contained in a closed affine halfspace of μ-mass at most β. This property is obtained from every feasible fractional cover of a true unit-price same-site single-source strict navigation instance with integer optimum K by inversion and normalization: β=1−1/W, as proved in the earlier phase packet. It also holds after any invertible affine normalization or restriction to a subset of fractional support of original mass ≥a>0, with cap-mass bound increased at most to β/a. The following assertions are framed for normalized μ and apply directly to these settings.

**Diffuse anti-concentration obstruction.** Fix s>d−2r+1, α>0 and C<∞. There exist β₀>0 and ρ₀>0 depending only on d,r,s,α,C such that no such finite μ can simultaneously satisfy β<β₀ and, at some scale cutoff 0<ρ≤ρ₀,

    μ(B(x,t))≤C t^s  for every x and every ρ≤t≤1,
    μ({x:dist(x,H)≤t})≤C t^α
         for every affine hyperplane H and every ρ≤t≤1.

**Full-affine-span obstruction.** Fix instead s>d−r, C<∞, and κ>0. There exist β₁,ρ₁>0 depending only on d,r,s,C,κ forbidding β<β₁ and the ball bound above at scales ρ≤t≤1 when ρ≤ρ₁, if the covariance matrix of μ has least eigenvalue ≥κ. No slab anti-concentration is required.

For true fractional covers before any mass restriction these are gap separations K/W≤K(1−β₀) or K(1−β₁) under the stated geometric regularity of the appropriately affine-normalized inverted support. For a positive-mass restriction whose original mass is at least a, the corresponding β separation on the restricted measure implies β_original≥a β₀ or a β₁. No explicit quantitative rate for β₀ or ρ₀ is claimed here. These are uniform-existence constants, not a result about one selected limiting law. No requirement is made of a finite atomic measure at radii below the stated cutoff.

## 2. Proof by compactness and the structural rigidity theorems

If the first assertion were false, choose finite measures μ_n in the closed unit ball with β_n→0 and cutoff ρ_n→0 obeying all the uniform bounds. By compactness of probability measures on a compact metric space, pass to a weak limit μ. For every fixed positive radius t the relevant bounds hold for all sufficiently large n. Portmanteau applied to an open ball (and then a slightly enlarged radius for a closed ball) gives μ(B(x,t))≤C t^s for all t∈(0,1). The same argument applies to open and closed slabs about every fixed H. Letting t↓0 proves μ(H)=0 for every affine hyperplane H. This conclusion holds for every H by applying the argument to it independently; no simultaneous random choice of H is involved.

The earlier weak-cap-limit lemma implies μ is r-wise cofacial: every r support points lie together on some proper supporting hyperplane of conv(supp μ). Its proof uses low-mass caps containing converging support points, normalized cap normals and bounded intercepts, and Portmanteau on the strict interior of a limiting cap. Hyperplane-nullity in particular implies full affine span. The earlier critical-gap hyperplane-null rigidity theorem then gives a full-measure carrier of Hausdorff dimension ≤d−2r+1. In contrast, the ball bound is a Frostman bound: any set of Hausdorff dimension less than s has zero μ mass (cover by sufficiently small balls and sum the given ball bounds). These conclusions contradict s>d−2r+1.

For the second assertion perform the same compactness and ball-bound argument. Covariance matrices converge because all first and second moment functions are continuous and bounded on the unit ball, and the uniform least-eigenvalue lower bound is retained. Hence μ has full ambient affine span. The cofacial limit property with the general affine-stratified theorem gives a full-measure carrier of Hausdorff dimension ≤d−r, contradicting s>d−r. This proves both assertions with the exact uniform quantifiers: if no constants existed, use cutoffs and cap masses below 1/n to generate the offending sequence. No numerical rate follows from this compactness argument.

## 3. Sharpness of the diffuse regularity exponent by actual LP supports

The hyperplane-null exponent threshold s=d−2r+1 cannot be lowered even for actual same-site fixed-K near-max LP stock families that satisfy a uniform positive slab power bound above vanishing mesh scales. We use the previous product-moment realization, not merely an abstract cofacial measure.

Put c=d−2r and D=2r. On [0,1]×[0,1]^c use the uniform product probability and map

    (t,y) ↦ (t,t²,...,t^D,y).

The first coordinate and the last c recover the parameters, and the polynomial map is Lipschitz on the compact parameter box. Thus its pushforward has ball Frostman exponent c+1 (a ball of radius t in the image pulls back into a parameter ball of at most that radius), and carrier dimension exactly c+1.

Moreover this pushforward satisfies a uniform slab anti-concentration bound of the form C_d τ^(1/D). To show it, normalize any hyperplane's Euclidean normal to length one, and write its score as

    P(t)+b·y = a₀+Σ_{ℓ=1}^D a_ℓ t^ℓ + b·y.

If c>0 and ||b||≥1/2, some box coordinate coefficient has magnitude ≥1/(2sqrt(c)), so conditioning on all other parameters bounds the interval length in that coordinate for score lying in [−τ,τ] by 4sqrt(c) τ. If ||b||<1/2 (or c=0), at least one nonconstant polynomial coefficient has absolute value at least sqrt(3)/(2sqrt(D)). Conditional on y, only the constant term varies. For the set E⊂[0,1] where a real degree-at-most-D polynomial with such a coefficient obeys |P(t)|≤τ, let ℓ be its Lebesgue measure. If ℓ>0, greedily choose D+1 points of E pairwise separated by at least ℓ/(2(D+1)): each of the first D choices removes at most ℓ/(D+1) length. Lagrange interpolation at these points bounds every coefficient of P in absolute value by

    (D+1) 2^D τ [2(D+1)/ℓ]^D,

since numerator coefficients of each Lagrange product on [0,1] are bounded by 2^D and each denominator product has absolute value at least [ℓ/(2(D+1))]^D. The fixed nonconstant coefficient lower bound therefore gives ℓ≤C_D τ^(1/D), uniformly in the constant term. Conditioning and integrating proves the claimed slab estimate (for τ≤1 the linear bound in the first case is no larger than this power up to constants).

Approximate the parameter box by equal-volume regular grids of mesh h→0, with rationally distinct time coordinates by tiny jitters within the corresponding cells. Every image of one parameter cell lies within O_d(h) of its corresponding image grid point, by the same Lipschitz bound. A ball or slab of width τ containing grid points therefore has their combined empirical mass bounded by the continuous product measure in the enlarged width τ+O_d(h). For all τ≥h, the same uniform Frostman exponent c+1 and slab exponent 1/D follow with a new dimension-dependent constant. An additional common affine scaling places these bounded normalized supports in the unit ball without changing the cap property, and only adjusts constants.

The previous A4-cofacial-affine-stratified-sharpness actual moment-table construction realizes exactly these arbitrary distinct finite time parameters and auxiliary box coordinates in dimension d as the affinely normalized inverted core positions of true shared-site Euclidean (and scaled hyperbolic) stocks. For N≥2r core labels their exact optimum is K=r+1 and fractional optimum W=(N+1)/(N−r+1)→1, with a known optimal solution having normalized core mass N/(N+1) and one extra target label of mass 1/(N+1). Restricting that exact optimal normalized measure to its core labels is a positive-mass bounded-below restriction and gives exactly the grid probabilities above. Alternatively weight the core sites alone uniformly 1/(N−r) to obtain a feasible, not necessarily optimal, fractional cover with cost N/(N−r)→1 and no outlying normalized target mass; the actual LP optimum still lies between one and this cost. Thus these are genuine fixed-K near-maximizer sequences, not merely arbitrary abstract cofacial measures. They meet the diffuse finite-scale regularity assumptions at the equality exponent s=d−2r+1 and slab exponent α=1/(2r), showing that the strict dimension inequality in the first obstruction is essential.

## 4. Sharpness of the abstract full-affine-span Frostman threshold

There is also an abstract cofacial full-span measure with the exact Frostman exponent d−r, improving the earlier face-plus-edges model to one whose entire mass has the same dimensional exponent. Let the d+1 vertices of a d-simplex be partitioned into a common set C of d−r vertices and tips w₁,...,w_(r+1). On each face

    F_i=conv(C ∪ {w_i}),

place normalized (d−r)-dimensional Lebesgue volume, and average these r+1 probabilities. Every chosen r support points belong to faces of at most r distinct tip labels; all their barycentric vertex supports therefore use at most (d−r)+r=d simplex vertices. They lie on a common proper facet. The union of the faces spans the full simplex, so covariance is positive definite. A ball of radius τ intersects each face in volume at most a dimension-dependent constant times τ^(d−r); after normalization the finite mixture satisfies the exact Frostman exponent d−r and has mass on faces of that full dimension. The degenerate d=r case is the simplex vertex measure with dimension zero.

This sharpness is a statement about the abstract cofacial measure class. We have not shown that this multi-face volume mixture is itself the weak limit of actual near-max shared-site LP stocks. Thus it demonstrates that the stratified carrier theorem cannot be improved solely from the stated cofacial and full-span hypotheses, while the exact full-span robust threshold for realizable LP sequences might admit further structure.

## 5. Scope and prior results

The preceding structural carrier theorems and R15M moment table supply the main analytic content; this supplement adds the finite-scale uniform regularity transfer and exact regularity/sharpness mechanisms. The deterministic rational native controls verify the coordinate box grid and polynomial interpolation inequality, as independent controls on the finite numerical ingredients; the uniform β₀,ρ₀ existence proof is compactness, not a finite experiment. No explicit numerical separation is given, no statement about higher hierarchies is added, and the original three-dimensional numerical A4 constant remains unchanged.
