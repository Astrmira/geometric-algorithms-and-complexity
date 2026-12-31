# Open neighborhoods of genuine unrestricted arithmetic counterexamples

The earlier exact physical upper counterexamples at μ=8/5 and μ=11/7 are robust not only to nearby INTEGER sequences tending to the SAME ratio, but to all limiting ratios in some open neighborhood of each. Thus the false historical uniform arithmetic value is not an isolated point phenomenon.

For example there exists a fixed ε>0 such that for every μ' with |μ'−8/5|<ε, and every integer sequence r/K→1/μ' with fixed h≥1,

    limsup c_min(K,h,r) h²/(4Kr) ≤ C_* < μ'/e(μ'),

where one may take C_*=617/500 for the stronger four-table counterexample (its fixed normalized cost is strictly greater than the proved physical upper865056/701563, and strictly less than 100/81). There is a similar neighborhood of μ0=11/7 with C_*=12333/10000. We prove existence of ε; no claim of a practically large explicit interval in μ' is made. The earlier continuous margin family was at fixed μ and is independent.

## 1. Preserve the BASELINE type Gram up to a uniform O(|Δ|) mixed-entry perturbation

For definiteness use the exact stronger fair pattern at μ0=8/5, three types of counts fractions 2/5,1/5,2/5, margin vector m0, fair energy e0=701563/540660 and strictly positive type-centered spectral deficit. Let T be the smallest multiple of five ≥r+3; using r'=T−3 saves at least the requested r and r'/r→1. Form the original genuine population of M0=μ0 T rows, same margins m0, type-permuted repeated base blocks. Its centered population covariance H0 on T labels has the exact decomposition and uniform positive spectrum/strict type deficit already proved.

For actual M=K+h let Δ=(M−M0)/T→μ'−μ0, which is now a possibly NONZERO small constant. Use the exact row-count repair of all-sequences-type-competitor-upper.md: if Δ≥0 append M−M0 rows with entries 1/T; if Δ<0 remove M0−M rows, trim columns above m'_i=m0_i+Δ and fill row/column deficits. All real transformed tables have exactly M row-one rows, same fixed type margins m'_i>0 for |Δ| small. All type-diagonal and aggregate cross-product changes, relative to the initial M0-row tables, are bounded in absolute value by constant·|Δ|T by the same row-l1 estimates, without requiring Δ=o(1).

Type symmetrize the transformed tables before sampling. Since each type contains a fixed positive fraction of T labels, the resulting population raw Gram entries differ from the old population by O(|Δ|) on diagonals (type aggregate divided by T_a) and O(|Δ|/T) on offs (aggregate ordered off pairs divided by T_aT_b or T_a(T_a−1)). Within-type off changes use type total square minus diagonal totals, both O(|Δ|T). Centering subtracts m' m'^T/M rather than m0 m0^T/M0; the entrywise difference here is O(|Δ|/T) uniformly near μ0. Thus the NEW centered population covariance differs from the fixed-ratio reference H0 by

    ||H_population,new−H0||mix ≤ B |Δ|,

where mixed norm=maxdiag+T maxoff, B a fixed constant. This bound controls every entry, not merely spectra.

Fix θ as in the strict certificate at μ0 (e.g. 9999/10000 for C_*=617/500). Choose c even ~4 C_* K r'/h² and S=hδθ/(2sqrt b). Then e_K=b/(cS²)→μ'/(C_* θ²) close to the strict value at μ0, so α_K=√(e_K/e0) stays uniformly in a compact subinterval of (0,1) for |μ'−μ0| sufficiently small. The margin m'_i stay bounded and bounded below. Sample c/2 independent modified tables and duplicate each. Scalar Bernstein+union bound with c=Θ(T²) and bounded off expectation O(1/T) (from actual type-permuted row-one tables of bounded margins) gives empirical H with ||H−H_population,new||mix=o(1), exactly as before. Consequently

    ||H−H0||mix ≤ B |Δ|+o(1).

## 2. Keep the old fixed-type spectral target and extra PSD deficit

Use the actual new heights s_i=S m'_i/M, actual N=K−T, common t_i=(δ+sqrt b s_i)/v_low with v_low²=(h+T)δ/N, and pre-target Gpre as in the exact physical counterexample. Since heights remain type-constant, Ps∈Wtype. Choose desired P old block as

    Gperp=e_K Σ_a P_a + α_K² H_W,old,

using the ORIGINAL type-space population block of H0, not requiring the modified population to retain exact fair diagonal or gap. Then extra physical free Gram on Wtype divided by cS² is

    F_norm = α_K²(e0P_W−H_W,old) − ζ(Ps)(Ps)ᵀ,

where ζ=(1+b/v_low²)/(cS²). Strict original type deficit min eig bounded below, new height correction O(T^−2). Thus F_norm remains PSD rank2 for all sufficiently large T uniformly near μ0, and G=Gpre−F_norm has uniform P positivity and positive u-block Schur from fixed θ<1. Take actual centered extra type vectors in two dimensions, as before.

Now Ghat=Gperp+e_K uuᵀ differs from α_K²(H0+e0 uuᵀ) by O(1/T) mixed norm, because within-type λ_a of OLD H0 equal e0+O(1/T) and type space exactly agrees. The modified empirical extension Hhat=H+e0 uuᵀ differs from original reference M0 by B|Δ|+o(1). 

The nonscalar type-resolvent proof in fair-type-free-geometric-counterexample.md is quantitative: on a fixed positive spectrum and fixed type proportions, reference resolvents have mixed bounds O((1+t)^−1); for sufficiently small ||E||mix the resolvent difference has bound C||E||mix/(1+t)^2 by Neumann. Inverse-square-root integration and multiplication therefore give

    R=Hhat^(−1/2) Ghat^(1/2)
      = α_K I + F_R,   ||F_R||mix ≤ B'|Δ|+o(1),

with B' fixed uniformly near μ0. If |Δ| is small enough the empirical extension is positive definite by the same Neumann bound. We emphasize the quantitative mixed bound and not just spectral continuity. As before R preserves u, and B_l=A_l R (A_l centered with the NEW m'/M) yields exact desired old P covariance. Complete u block by paired ±f and Schur w,σ as in the original proof, giving addition O(T^−3/2) per entry.

## 3. Uniform positivity and actual realization throughout the neighborhood

Because α_K is uniformly bounded below a positive constant and above 1−c0 for some fixed c0>0, and m'_i/M≥c1/T uniformly near μ0, choose the neighborhood so small that B'|Δ|<min(c0/4, α_min/4, c0 c1/8) eventually. Then

    (α_K+(F_R)_ii) U_lji ≥0,
    (1−α_K−(F_R)_ii) m'_i/M ≥ c0 c1/(2T),

while the magnitude of the off error is ≤2 max_off|F_R| ≤ 2B'|Δ|/T+o(1/T)<c0 c1/(4T)+o(1/T), using true row l1 centered bound ≤2. The u addition o(1/T) cannot break positivity. All corrected Vhat columns have EXACT m'_i and entries nonnegative. Original actual tight-frame mapping, high free t_i g+v_i, perpendicular low simplex, unit and within pair equalities, old across lower, and mean bound are IDENTICAL to the previous exact physical construction with this actual M. Free dimension N+2=K−1−r'≤K−1−r. Therefore C_* is feasible in the limit along the entire sequence r/K→1/μ', since r'/r→1.

Finally μ/e(μ) is continuous for μ>1 and C_*<μ0/e(μ0) strictly. Shrink the same neighborhood so C_*<μ'/e(μ') for all its μ'. This proves an open interval around μ0 of actual unrestricted strict improvements over the historic uniform arithmetic formula.

For the second certificate μ0=11/7, the original type deficit is PSD with a zero centered eigenmode. Simply use the already-proved dominated-fair ρ_T correction (or take target old type block α_K²[H_W,old−T^−1 P_W]), so F_norm=α_K²(D_W+T^−1P_W)−ζ(Ps)(Ps)ᵀ PSD rank2 for large T. The additional target perturbation is small mixed norm and leaves all bounds unchanged. Original type covariance itself has strict positive lower spectrum, C_*=12333/10000 strictly below uniform value and strictly above its physical candidate with θ suitably fixed. T rounded to multiple seven. The identical perturbation proof gives its own open neighborhood.

This is a stability theorem for the constructed finite-type physical counterexamples, not a global continuity or exact-value theorem for the unrestricted optimum. It applies equally to any later dominated-fair physical pattern with fixed slack using the same type-symmetric population and type-deficit correction.