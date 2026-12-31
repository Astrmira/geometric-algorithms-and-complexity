# Effective finite SDP approximation of the exact unrestricted A5 invariant

The unrestricted proportional A5 constant is μ/D(μ) (unrestricted-singleton-dominated-fair-variational-closure.md). The earlier fragment-pattern theorem identifies D(μ), for rational μ, with a countable supremum of explicit finite SDPs, but did not provide a uniform cutoff. This supplement gives a computable finite cutoff for ANY prescribed accuracy. Constants are deliberately enormous. This is an effective two-sided numerical characterization, not an efficient solver or a claim that a small fixed pattern attains the optimum.

**Theorem.** For every rational μ>1 and rational tolerance 0<ε<1/4, one can compute explicit finite bounds on the number of types, type proportion denominators, margins and margin denominators, and the grid d, such that among finitely many fragment-pattern SDPs there is one with value≥D(μ)−ε/2. Every such value≤D(μ). Consequently D(μ) is uniformly computable to arbitrary prescribed accuracy for rational μ, by finite rational real-algebraic decision if necessary. For a computable real μ>1, the same conclusion follows by monotonicity and continuity. No uniform polynomial time, practical complexity, or exact closed elementary evaluation is asserted.

## 1. Uniform finite-type compression with controlled discarded count

We first strengthen the finite-type approximation of the unrestricted closure to explicit bounds independent of the original pattern. We can start with any attainable finite singleton dominated-fair pattern at μ with energy e≥1/2 (patterns near the true supremum meet this since D≥E≥1). Its positive limiting margins m_i (types repeated in proportions) are all ≥e by column energy≤mass. The symmetrized actual tables have uniformly near-e diagonals and full centered covariance≤e+o(1): within-type contrast eigenvalues are at most the raw diagonals by nonnegative raw off-diagonal entries. Thus the NearFair conditions of the original compression apply. Here original type count and margins may be arbitrarily large, but for each given pattern the finite type limits themselves are exact.

Put

    ρ=δ=ε/[100(μ+1)],       ℓ0=1/4,
    ℓ_a=ℓ0(1+δ)^a, a≥0.

Use these geometric margin bins. The bin proportion p_a is the sum of original type proportions in the bin, and t_a=μ^−1 Σ_{m in bin} π m is its row-mass fraction. Exact Σp=Σt=1 (the arguments also permit ≤1 for mass escape). Every m≥1/2 belongs to a bin.

Choose an integer U0 so large that

    μ Σ_{ℓ_a≥U0} 1/ℓ_a ≤ ρ/64,

e.g. U0≥64 μ(1+δ)/(ρδ)+1. The inverse geometric tail verifies this bound. Let N be the finite number of bins with ℓ_a<U0. Set

    κ=min{1/2, ρℓ0/[128 μ(N+1)]},
    τ_j=(1/4)κ^j for j=0,...,N,
    τ_min=(1/4)κ^N>0.

The N+1 half-open bands [κ τ_j, τ_j) are disjoint. At most N positive low-bin mass numbers t_a can hit them, so there exists j for which that band contains NONE of these low-bin numbers. Select its τ=τ_j≥τ_min. Every discarded low bin with t_a<τ then has t_a<κτ (if t_a=0 its count is zero). Consequently its total count loss is

    p_low ≤ μΣ_{low, t<τ} t_a/ℓ_a
          ≤ μ N κ τ/ℓ0 ≤ ρτ/128.

This finite threshold-ladder argument is the key to a UNIFORM positive τ lower bound even if some individual low bin has arbitrarily tiny positive mass. The earlier existence proof could choose τ below all positive low masses and hence did not bound it in advance.

Choose a second integer cutoff

    U1≥max{U0, 128 μ/(ρ τ_min)}.

Keep precisely the bins with ℓ_a<U1 and t_a≥τ. Discard all other bins, including every far bin ℓ_a≥U1 irrespective of its possibly large mass. Discarded high-but-not-far bins with t_a<τ satisfy p_high≤ρτ/64 by the inverse tail bound. Discarded far column count satisfies p_far≤μ/U1≤ρτ_min/128≤ρτ/128 by the first moment bound. Thus total discarded COLUMN proportion

    p≤ρτ/32.                                          (TailUniform)

No assumption on maximum original margins or on tail mass/count comparability is made. The far bins may hold significant mass; uniform filling handles it. The retained number of bins is ≤1/τ_min, each retained row-mass fraction is ≥τ_min, each retained original m is <(1+δ)U1≤2U1, and each retained column proportion is ≥ μτ_min/(2U1)≥τ_min/(2U1).

Apply the actual discard/fill, affine margin equalization, proportional column expansion back to ratio μ, and extra type damping of the unrestricted singleton closure, Sections3.2–3.4. All steps are real row-one table transforms, with same exact fixed margins in every resulting table and legitimate type symmetry:
- discarded row mass is distributed uniformly over kept columns; the centered covariance cap does not increase, raw diagonals stay e+o(1) because the retained margins are now uniformly bounded; their new margins add at most μ/(1−p)≤2μ;
- within each geometric bin, margin ratio≤1+δ even after the added uniform mass; shrink centered scores by (1−2δ) and add exact bin-mean margins uniformly across rows, so covariance and diagonal energy scale by (1−2δ)^2;
- restore the original μ by expanding every type by factor 1/s with s=1−p, scaling retained columns and filling added columns within each row TYPE. Type covariance upper scales s, diagonal lower scales s³. Row-type mean masses stay at least τ;
- use the exact additional type damping with ρ'=ρ(1−τ/2). TailUniform implies p≤ρ[p+τ/2−pτ/2], so its type covariance upper≤new diagonal lower. Independently average within types to attain a common limiting energy exactly.

The resulting genuine finite singleton type pattern at μ attains energy

    e1=(1−ρ')² (1−p)³ (1−2δ)² e
       ≥ e−7 μ ρ.                                    (Energy1)

For the last bound, all factors in [0,1], use Bernoulli and product lower by one minus sum of losses: 2ρ+3p+4δ≤7ρ. The final type proportions are the old kept proportions divided by (1−p) because expansion was proportional, and hence not smaller than original kept proportions. Final margins are bin-mean post-fill margins times s, positive and bounded.

For later use choose the computable conservative constants

    K0=ceil(1/τ_min),
    π0=τ_min/(4U1),
    m0=1/16,
    B0=4(U1+μ+1).

Then every output of this compression has k≤K0, every type proportion≥2π0, every limiting margin≥2m0 and ≤B0. Indeed original margins≥ℓ0 and uniform addition nonnegative, s≥1/2 gives margin≥ℓ0/2=1/8=2m0; upper≤2U1+2μ. The minimum output energy e1≥1/4 for e≥1/2 and these choices. All these bounds depend ONLY on μ and requested ε, not on the input type data.

## 2. Uniform stability of finite patterns under rational type approximation

We give explicit bounds for changing finitely many type proportions and margins at fixed ratio μ. Suppose a genuine output pattern as above has energy e1, type proportions π_a and margins m_a in the stated bounds. Choose positive rational approximations π_a', m_a' at the same exact mean Σπ'_a m'_a=μ, Σπ'_a=1, with

    max_a{|π'_a−π_a|,|m'_a−m_a|}≤η,
    π'_a≥π0,  m'_a≥m0,  m'_a≤B:=2B0.

We will specify computable η and denominator bounds below. At large admissible T with M=μT and target π'_a T integral, use the already-proved block padding to get actual original bank close to its limiting finite type data at exactly these dimensions. Adjust type column counts from π_a T+o(T) to π'_a T by deleting the surplus and adding zero columns within each type; retain other columns of their same type. Then assign the exact rational target margins m'_a, trim any retained excess and fill all matching row/column deficits. This is a genuine row-one same-fixed-margin bank.

Compare old/new arrays on their union labels, pairing retained columns within each type, using zero coordinates for removed/added columns. Removed old column mass≤B kη T+o(T), because old column margins eventually≤B. Additional trimming of retained columns≤ηT+o(T), since margins changed by at most η in limit. Total fill mass equals removal+trim (new total target mass M equals original). Therefore full entry ℓ1 change obeys

    entry mass change ≤ A η T+o(T),      A=2(BK0+1).     (MassChange)

This bound is uniform over every actual table in the bank.

A squared entry difference between two values in [0,1] is ≤2 their absolute difference. Thus each type's raw total squared energy changes by at most 2AηT+o(T). Dividing by new type count≥π0 T and allowing its count normalization change (original limiting average e1≤μ), every new per-type diagonal limit differs from e1 by at most L_diagη, where

    L_diag=(2A+μ+1)/π0.

For clarity also bound the full type covariance change, not just trace. Let B_ab=(1/T)Σ_rows a_{ja}a_{jb} be the raw type row-mass Gram, where each a_{ja}∈[0,1]. Any product change ≤|Δa_a|+|Δa_b|. Summing gives |ΔB_ab|≤2Aη+o(1). For row-mass totals p_a=π_a m_a, p'_a=π'_a m'_a, each ≤μ, so |p'_a−p_a|≤(B+1)η and |Δ(p_ap_b/μ)|≤2(B+1)η. The normalized centered type entries are

    K_ab=(B_ab−p_ap_b/μ)/√(π_aπ_b).

All old/new π≥π0, and |B_ab−p_ap_b/μ|≤2μ. The derivative bound for x^−1/2 gives |π'^{-1/2}−π^{-1/2}|≤η/(2π0^(3/2)); hence product normalizers change by at most η/π0². It follows each K entry changes by at most

    [(2A+2B+2)/π0 + 2μ/π0²]η+o(1).

Since k≤K0, operator difference bounded by L_typeη with

    L_type=K0[(2A+2B+2)/π0+2μ/π0²]+1.
    L=max{1,L_diag,L_type}.

The rational target patterns therefore have limiting per-type diagonal≥e1−Lη and full type covariance upper≤e1+Lη on the type-coordinate space. The new null direction is exact by row-one margins; we need not assume unchanged centered quotient. All constants are explicit in the previously bounded data.

## 3. Strict slack, bounded rational denominators and a uniform grid

Use one more arbitrarily small type damping to overcome the rationalization errors with strict spectral slack. Set σ=ρ, t_*=π0 m0/μ>0, σ'=σ(1−t_*). Every rational type's exact mean row mass π'_a m'_a/μ≥t_*. Choose

    η=min{ π0/4, m0/4, σ t_*/(32L), 1/16 }.

After the Damp transform (unrestricted closure Section3.4), the limiting type covariance upper is

    U=(1−σ)²(e1+Lη),

and every limiting type diagonal is at least

    V=(1−σ')²(e1−Lη).

Since e1≥1/4, σ≤1/4, and

    (1−σ')²−(1−σ)²
      =σ t_* (2−σ−σ') ≥ σ t_*,

we have V−U ≥σ t_*/4−2Lη ≥3σ t_*/16. Set a conservative positive gap g=σ t_*/8≤V−U. Take target energy e2=(U+V)/2; its gap to each bound≥g/2, and e2≥e1−2μσ−Lη≥1/8. Thus additional energy loss≤2μρ+Lη.

### 3.1. Explicit finite rational choices

All π',m' approximations above can be chosen from a finite computable grid exactly respecting the mean. Write μ with denominator d_μ. To choose proportions, let

    η_π=η π0/[16 K0 B],
    N_π=ceil(2 K0/η_π).

Round the first k−1 proportions to multiples of 1/N_π, choose the last to make sum one. Their errors≤K0/N_π≤η_π, all positive and ≥π0. For k=1 this just gives proportion1. Choose integer P a multiple of d_μ and

    P≥16 K0/(ηπ0).

Round the first k−1 margins to multiples of 1/P (errors≤1/P), and determine the last exactly from Σπ'_a m'_a=μ. Its error is at most

    [K0 B0 η_π +1/P]/π0 ≤η,

by comparing original and new weighted means and the positive last proportion. All margins therefore remain≥m0 and ≤B. If π'_a=n_a/N_π, the adjusted last margin is

    m'_last = [μ N_π P−Σ_{a<k} n_a (P m'_a)]/(P n_last),

whose numerator is an integer because P multiple of d_μ. Thus every possible margin denominator divides

    L_0=P·lcm(1,2,...,N_π),

a huge but computable common multiple. The rational family is finite: k=1,...,K0, proportions n_a/N_π with positive counts summing N_π and lower π0, first k−1 margins chosen from multiples of 1/P in [m0,B], last determined by mean and accepted only if in [m0,B].

### 3.2. Uniform grid resolution for the exact fragment SDP

Use the simultaneous integral flow rounding and conditional same-row-type unit-slot alternative of finite-fragment-sdp-for-dominated-fair-value.md. Their error bounds are explicit:
- raw type per-column diagonal changes by at most 2B/d;
- each normalized type covariance entry changes by at most 2B/(d π0), because all exact π≥π0 and margins≤B; hence operator change ≤2K0 B/(dπ0).
- on the grid the low-energy same-row-type unit-slot alternative has per-column energy m'_a/d≤B/d.

Choose integer d_0 satisfying

    d_0≥max{64 K0 B/(π0 g), 16B/g, 16B, 1},

and take the common grid denominator

    d=L_0 ceil(d_0/L_0).

Every rational margin in the finite family is compatible with this d. For the near-optimal rationalized+damped pattern constructed above, flow rounding preserves its strict gap to target e2: errors much smaller than g/2 (diagonal≤g/8 and operator≤g/32). Conditional unit-slot alternatives are below target (B/d≤1/16<e2). Vary each type's replacement mixture to achieve EXACT common target e2, without changing type covariance. As already proved in the fragment theorem, these are genuine on-grid row-one fixed-margin banks and yield a feasible point of the finite fragment SDP for this exact rational type choice at the common d. We do not need any uniform bound on the large T used in the realization or rounding, because the finite SDP moment extraction is exact in the limiting invariant.

## 4. Finite certified approximation and computability

Given any attainable e≥1/2, the first compression loses at most 7μρ by Energy1. The bounded rational adjustment and strict damping/grid target lose at most 2μρ+Lη more. Hence some program in the EXPLICIT finite family just described has feasible energy

    e2≥e−9μρ−Lη≥e−10(μ+1)ρ=e−ε/10.

Choose e≥D(μ)−ε/4, possible by definition (and e≥1/2). Thus the maximum D_fin of this finite family satisfies

    D(μ)−ε/2 ≤ D_fin ≤ D(μ).

The upper follows from the exact fragment realization theorem for EVERY feasible SDP, not from a numerical relaxation. This proves the stated cutoff. Notice its bounds depend on μ and ε alone, despite the original supremum's arbitrary real finite type data and potentially unbounded margins.

Every program has finitely many variables, rational coefficients and an affine PSD condition. Feasibility with e≥a proposed rational threshold is a finite real semialgebraic decision: impose all principal minors of its symmetric affine matrix nonnegative (or any equivalent exact PSD formulation), together with the finite linear conditions. Standard real quantifier elimination decides the resulting existential formula. It may be astronomically expensive but is terminating. Bisect on a rational energy interval [0,μ] for the maximum across this finite family, deciding whether any program reaches each threshold, to an interval of width ≤ε/4. The finite cutoff adds at most ε/2 to its upper endpoint; this gives a certified D(μ) interval of width <ε. All finite family enumeration and rational calculations terminate. No oracle for the original geometric problem is needed.

For a computable real μ>1 (with rational enclosure access), use proved monotonicity and continuity from dominated-fair-continuity-integer-cusp.md. Rational brackets μ_-≤μ≤μ_+ within (1,∞) yield D(μ_-)≤D(μ)≤D(μ_+). Compute certified rational-ratio energy intervals for increasingly close brackets and shrinking tolerance until their outer interval width reaches the desired precision. Continuity guarantees termination; no a priori effective continuity modulus is required for this search. Thus D is computable uniformly on computable real ratios, and so is μ/D(μ) since D≥1.

The effective approximation is not in contradiction with the earlier countable-supremum formulation: the new uniform threshold ladder and two-stage tail cutoff are what make the type/margin search FINITE at prescribed accuracy. We explicitly do not claim any practical bound, much less efficient complexity; the geometric bin ladder and common denominator lcm are exceptionally coarse. Determining sharp much smaller programs, exact values at natural ratios and the global function's shape remain interesting separate research questions.