# Locality-weight phase transition and noncommuting arity limits

This varies a single neighbor weight in the physical additive sum-window model, and changes the exponential arity rate discontinuously. The result is about real-line Minkowski sum interval packings and their ordered iid motif coefficient, not a high-dimensional ellipsoid identity.

For 0≤λ≤1 and an increasing k-site motif x_0<...<x_(k−1), define
  W_i^λ=((1−λ)x_(i−1)+λ x_i, (1−λ)x_i+λ x_(i+1)),
  1≤i≤k−2.
These are consecutive open guard intervals. Their widths are a_i=(1−λ)g_(i−1)+λg_i for positive site gaps. At λ=1/2 they are half the original double-coordinate intervals, an irrelevant common positive scaling.

For d axes with the same λ, let b_{d,λ} be the maximum disjoint open Minkowski sum-window pack, and G_{d,λ}(k) the supremum of its expected value divided by k^d over iid draws of d k-site motifs from a common finite distribution. The previous general-arity replication and padding proof is unchanged (both endpoints are translation-equivariant and use only immediate neighbors). Thus Γ_d(λ)=lim_k G_{d,λ}(k)=sup_k G_{d,λ}(k) exists and G≤Γ≤[k/(k−2)]^d G. We do not assert computability for noncomputable real λ; finite rational/algebraic λ admit the same exact arrangement method.

**Arity one:** for every λ, including endpoints, all k−2 consecutive open intervals are disjoint and Γ_1(λ)=1. All exponential-rate and endpoint formulas below concern d≥2.

**Theorem A (interior-vs-endpoint arity exponent).**
For every fixed 0<λ<1 and d≥2,
  1/(2·3^(d−1)) ≤ Γ_d(λ) ≤ min{2^(−d), B_λ/3^(d−1)},
  B_λ=ceil(1/min(λ,1−λ))−1.
At the endpoints Γ_d(0)=Γ_d(1)=2^(−d), d≥2. In particular
  lim_(d→∞) −log Γ_d(λ)/d =
    log 3 for fixed λ∈(0,1),
    log 2 for λ∈{0,1}.
For every fixed d≥2, Γ_d(λ)→2^(−d) as λ→0 or λ→1 from the interior. Consequently the limits do **not** commute:
  lim_(λ↓0) lim_(d→∞) −log Γ_d(λ)/d = log 3,
  lim_(d→∞) lim_(λ↓0) −log Γ_d(λ)/d = log 2.
The same holds at the right endpoint.

**Theorem B (rigorous joint-limit bounds).** For λ_d∈(0,1/2] with −log λ_d=o(d), the arity rate tends to log 3. If −log λ_d/(d log d)→∞, it tends to log 2. More explicitly, for λ_d=(1/2)e^(−τd), τ≥0, let F_d=−log Γ_d(λ_d)/d. Then
  max(log 2,log 3−τ) ≤ liminf F_d ≤ limsup F_d ≤ log 3.
For any integer m≥1 and real c>1 with c log(2m+1)<τ, the additional constructive bound is
  limsup F_d ≤ log((2m+1)/m)+1+(c−1)log(1−1/c).       (1)
In particular this limsup envelope approaches log 2 as τ→∞. These are partial crossover bounds, not an exact formula.

The discontinuity concerns arity exponent, not the fixed-d coefficient. It comes from neighbor reservation in packings, not a change in a distance norm.

## 1. Weighted width-debt gives a two-slice separator

Sum lengths in any contiguous d-box of disjoint selected open windows:
  Σ_j Σ_i (r_(j,i)−1) a_i^(j) ≤0,
where r are slice counts. Expanding a_i=(1−λ)g_(i−1)+λg_i on an axis with index range p,...,q gives coefficients
  (1−λ)(r_p−1),
  λ(r_i−1)+(1−λ)(r_(i+1)−1), p≤i<q,
  λ(r_q−1).
For interior λ both boundary multipliers are positive. If every coefficient across all axes is nonnegative, their weighted sum forces all to vanish. On each axis r_p=1 by the boundary condition; each vanishing internal coefficient then gives r_(i+1)=1 by recurrence. Thus all slice counts are one and the pack a matching of equal side lengths.

Otherwise a negative boundary coefficient gives an empty outer slice. A negative internal coefficient implies
  min(λ,1−λ)(r_i+r_(i+1)) ≤ λr_i+(1−λ)r_(i+1) <1,
so the integer total of these two slices is at most B_λ. Thus every nonmatching box has a physical two-line guillotine separator, now with budget B_λ rather than one. At λ=1/2, B=1. The exact coefficient depends on λ; mere simultaneous positivity of both weights yields this separator-width conclusion.

## 2. Interior finite upper by arity induction

Fix interior λ and B=B_λ≥1. Put
  V_d(m) = [B/3^(d−1)] ∏_j(m_j+2) − B.
For original dimensions m_j≥2 we prove b_{d,λ}≤V_d(m) for all d≥1. The d=1 base is the actual pack m_1, at most B(m_1+1). Induct in arity and size, stopping as soon as any dimension is 0 or1.

Empty-axis terminal: no requests and padded volume at least 2·4^(d−1), making V_d≥0. One-axis terminal: suppress the fixed axis. Projection injects because the omitted dimension has one value; windows are projected intervals translated and expanded by the same positive interval, so projected windows remain disjoint. In d=2 this uses the correct d=1 bound m, not a bound on touching. Other lengths stay≥2. Apply arity induction:
  b≤[B/3^(d−2)] ∏_(others)(m_j+2)−B=V_d,
since the suppressed padded factor is three.

A matching of size t has every side t. Then V_d=B[(t+2)^d/3^(d−1)−1]≥B(t+1)≥t. Remove a boundary empty slice and use monotonicity; or remove two consecutive separator slices and split into two contiguous smaller boxes. Their padded products sum exactly to the parent's because the child lengths m′+m″=m−2 imply (m′+2)+(m″+2)=m+2. The two child bounds subtract 2B and at most B requests are added, giving the desired −B. All cases close induction.

For k≥4 every interior dimension is k−2, so divide by k^d and take the iid expectation and limit: Γ_d(λ)≤B_λ/3^(d−1). This is a deliberately coarse finite bound with a uniform arity factor, not the strongest constant at symmetric λ.

## 3. Hierarchical triple lower for every λ

For fixed d≥2 and m≥2 put k=3m. For finite type labels j=1,...,r choose δ_j=(100d)^(−j), R_j=(100dk)^j, and motif triples
  (tR_j,tR_j+δ_j,tR_j+2δ_j), 0≤t<m.
For any d distinct labels choose the least j_1 as broad axis and every other interior site along it; choose the middle site of every triple along each of the remaining axes.

A broad guard at i ends at (1−λ)x_i+λx_(i+1), and the one at i+2 begins at (1−λ)x_(i+1)+λx_(i+2). The separation is
  (1−λ)(x_(i+1)−x_i)+λ(x_(i+2)−x_(i+1)) ≥ δ_(j_1)
because each successive gap is at least that δ. A narrow middle interval in triple t of another label is (tR_j+λδ_j,tR_j+(1+λ)δ_j), width δ_j, independently of λ. Sum of narrow widths is smaller than δ_(j_1). Thus each chosen narrow combination preserves broad strict separations.

Different narrow triple-index tuples have distinct center sums. Their difference is dominated by the largest scale R where a triple index differs; ratio 100dk makes this difference exceed the full broad stock diameter plus all narrow widths. Hence packs for different narrow choices are mutually disjoint as well. The count is floor((k−1)/2)m^(d−1). With iid uniform labels the probability all d labels are distinct tends to one as the finite support grows at each fixed d,m. Then let m→∞ to obtain Γ_d(λ)≥1/(2·3^(d−1)) for every λ. The d≥2 selection is intentional: the added positive widths would turn consecutive touching broad intervals into overlaps. For arity one no such addition exists. Together with §2 this proves the interior exponent.

## 4. Endpoint arbitrary-width finite upper, starting at d=2

At λ=0 each used width is g_(i−1); at λ=1 it is g_i. The one unused boundary gap is arbitrary, so these are arbitrary positive consecutive interval partitions. For such partitions prove for d≥2
  b_d ≤ 2^(−d) ∏_j(m_j+1).

The d=2 base is the earlier diagonal-run square injection, valid without the two-gap constraint. Merge maximal consecutive main diagonal runs of ℓ selected cells. Their real open hull interiors are disjoint; their ℓ-by-ℓ closed index squares must be disjoint, because intersecting index rectangles imply intersecting real sum hull interiors except a common upper/lower corner (then consecutive diagonal runs coincide). Enlarge each square by one half unit on all sides; disjoint interiors fit in the padded index rectangle of area (m_1+1)(m_2+1). Each enlarged area (ℓ+1)^2 ≥4ℓ. This proves the base also when one dimension equals one. There is no erroneous arity-one half bound.

For d≥3, induct in arity and size, stopping at empty- or one-axis leaves. At an empty axis zero pack is valid. At a one-axis leaf project by dropping the fixed interval; pack cardinality stays the same and projected intervals remain disjoint. Inductive (d−1)-axis bound is exactly the desired bound because omitted padded factor is two.

For an internal all-dimensions≥2 box, debt is simply Σ_jΣ_i(r_(j,i)−1)a_i≤0. If every slice count≥1, positivity forces every count to be one. The result is a matching of size t with all side lengths t, bounded by (t+1)^d/2^d≥t from the d2 inequality. Otherwise some slice is empty. Cut out that *single* slice, splitting the axis into child lengths m′+m″=m−1. Their padded products with +1 sum exactly to the parent's. No request is removed. Inductive child bounds therefore sum to the desired parent bound. Empty boundary case is included by a zero child. Thus the finite arbitrary-width bound holds for all d≥2, and also upper-bounds every interior λ because its widths are a special arbitrary positive partition. Normalize to Γ_d(λ)≤2^(−d) uniformly.

## 5. Endpoint lower with strict separation

For d≥2, m≥2, choose k=2m+1. At λ=0 the used gaps g_0,...,g_(2m−2) consist of m narrow gaps δ alternating with m−1 large gaps R_j (type label j). The unused final boundary gap equals one. At λ=1 put that unused gap one first and use the same alternating list in g_1,...,g_(2m−1). The m chosen narrow guards have indices 1,3,...,2m−1 and starts constant+t(R_j+δ), 0≤t<m, widths δ.

For many label values choose R_j=B_0^j with B_0>2m and δ=1/(100dm). For any d distinct labels choose all combinations of these narrow intervals. Two different index tuples have R-part difference dominated by largest differing label ℓ: the magnitude is ≥R_ℓ−(m−1)Σ_(j<ℓ)R_j >R_ℓ/2. The extra δ-part change has magnitude at most d(m−1)δ<1/100; full summed width dδ≤1/(100m). Consequently the m^d real open sum windows are separated by strict positive gaps. This uses actual endpoint guard coordinates and correct unused-gap placement at both λ orientations.

With iid labels let the finite support grow at fixed d,m to make distinct-label probability tend to one, then m→∞. Density (m/(2m+1))^d→2^(−d). The arbitrary-width upper gives equality at both endpoints d≥2.

## 6. Fixed-d continuity and noncommuting limits

At fixed d choose a finite endpoint construction from §5 with m,r large enough to approximate 2^(−d) to any desired tolerance. Across its finitely many distinct-label tuples all chosen window families have strict disjointness margins. Holding sites fixed, every endpoint varies continuously and affinely with λ. The exact same windows remain disjoint simultaneously for all sufficiently small λ>0. Their expected normalized count under this same finite motif distribution is unchanged. By the established variational supremum,
  liminf_(λ↓0) Γ_d(λ) ≥2^(−d).
The uniform arbitrary-width upper gives equality. At λ↑1 apply the other endpoint construction (or reverse orientation). Importantly we hold m,r finite before perturbing; this is not an unchecked infinite uniform margin interchange.

Every fixed interior λ nevertheless has arity rate log3 by §§2–3, since B_λ is finite independent of d. Endpoints have rate log2. Taking the limits in the two stipulated orders proves the noncommutation theorem. Arity one equals one throughout and is not subject to the endpoint formula for d≥2.

## 7. Rigorous joint-limit regimes and double-scaling estimate

For λ_d∈(0,1/2], B_λ≤1/λ. The interior bounds imply
  (log3)(d−1)/d − (log B_λd)/d ≤ −log Γ_d(λ_d)/d
    ≤ (log3)(d−1)/d + (log2)/d,
and the arbitrary-width bound gives the additional lower log2. If −log λ_d=o(d) the rate thus tends to log3. For λ_d=(1/2)e^(−τd), log B_λd ≤τd+log2, giving the stated max lower and log3 upper.

For quantitative endpoint approximation across growing d use the strict endpoint construction of §5 with labels and motif length depending on d. On changing λ from zero to λ_d while keeping sites fixed, each endpoint of a guard shifts by at most λ_d times its larger neighboring gap, at most R_r=B_0^r. A summed endpoint shifts by at most d λ_d R_r. The endpoint packs in §5 have strict separation at least a fixed positive fraction of R_1=B_0, so if d λ_d R_r→0, every distinct-label selected pack remains disjoint at positive λ_d. This is a simultaneous estimate even as the label count grows, rather than applying fixed-d continuity with no uniform quantitative control.

For L_d=−log λ_d/(d log d)→∞ choose m=d, B_0=2d+1, r=ceil(d sqrt(L_d)) for sufficiently large d. Then log R_r=O(d sqrt(L_d) log d), while −log λ_d=d L_d log d, giving d λ_d R_r→0. Distinct-label probability satisfies
  log Pr = Σ_(i=0)^(d−1) log(1−i/r) ≥ −d²/(r−d)
by log(1−x)≥−x/(1−x). Its log divided by d tends to zero because r/d→∞. The normalized successful pack is (m/(2m+1))^d with m→∞. Thus the limsup rate is at most log2, attaining the general arbitrary-width rate lower. This proves the super-d-log-d regime.

For λ_d=(1/2)e^(−τd) and any fixed integer m≥1 and real c>1 satisfying c log(2m+1)<τ, choose r=ceil(cd), B_0=2m+1. Then d λ_d R_r→0 exponentially, preserving the strict endpoint packs. Now
  (log Pr)/d→∫_0^1 log(1−x/c) dx =−1−(c−1)log(1−1/c)
by ordinary Riemann sums, continuous integrand since c>1. The successful normalized pack is (m/(2m+1))^d. Taking negative logs proves (1). As τ→∞ one can make both c,m→∞ while c log(2m+1)<τ, so the right side approaches log2. This supplies a constructive upper bound for the limsup rate, not a claim of an exact finite-τ crossover or of limit existence throughout the intermediate regime.

## 8. Exact native controls and scope

The checker evaluates 672 actual rational weighted stocks across λ=0,1,1/100,99/100,1/3,2/3,1/2 and d=2,3,4. It verifies exact weighted positive-gap debt expansions and separator cases on 13,440 contiguous boxes, the finite upper including arbitrary-width endpoint bound, and seven separate d=1 controls selecting every open guard. It verifies the strict hierarchical d3/d4 lower at four weights, including 1/100000 from either endpoint. For endpoint d=2,3,4,5 it constructs strict all-narrow packs, checks positive separation and exact disjointness, and tests preservation under explicit small rational perturbations toward the interior (16,64,256,1024 requests), in both orientations. These are reproducibility controls of the analytic arguments.

The noncommuting limits are theorems. The stronger double-scaling conjecture is separate; we do not claim an exact fixed-interior Γ_d(λ), arbitrary noncomputable λ effectiveness, or identification with high-dimensional ellipsoid palettes. No external priority claim.
