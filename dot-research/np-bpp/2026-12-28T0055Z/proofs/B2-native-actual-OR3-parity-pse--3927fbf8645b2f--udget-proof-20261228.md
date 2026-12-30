# Gaussian Poisson second-moment covering improves the growing joint-rank pseudo barrier

2026-12-28. Separate stronger Euclidean lattice lemma and application to the verified OR3 parity pseudo-moments. Replaces the pointwise radius-one covering condition in the preceding Banaszczyk/nearest-plane proof by a uniform small discrete-Gaussian second moment. This improves touched source forest budget from O(t^4) to O(t^3) and direct joint-affine rank obstruction to Ω((log raw N)^(1/3)). Self-contained Gaussian Fourier and packing estimates; no full tight joint-hull, arbitrary adaptive virtual label, solver or NP lower. No new raw run.

## 1. Uniform Gaussian second-moment covering lemma

Let Λ be a full-rank Euclidean lattice in R^s, s≥1, and Λ* its ordinary dual lattice, with shortest nonzero dual length

    λ = λ_1(Λ*) ≥ 2 sqrt(s).

For ANY real center h and ANY PSD real s×s matrix Q, there exists x∈Λ such that

    (x−h)ᵀ Q(x−h) ≤ tr Q.

This is a simultaneous DIRECTIONAL second-moment covering argument; it does not assert one point is within Euclidean distance1 of h, nor one point satisfies all possible Q at once. Proof: use the true discrete Gaussian probability law on the shifted lattice, weights exp(−π||x−h||²). Its normalized second moment about h is bounded above by I in PSD order.

Fix any real unit vector v. Define Schwartz functions on ordinary Euclidean space

    F(y)=exp(−π||y||²),
    G_v(y)=(v·y)² exp(−π||y||²).

Fourier convention exp(−2π i ξ·y). Standard direct Gaussian transform and twice differentiating under its absolutely convergent integral give

    Fhat(ξ)=exp(−π||ξ||²),
    Ghat_v(ξ)=(1/(2π)−(v·ξ)²) exp(−π||ξ||²).

Indeed multiplication by (v·y)² equals −(1/(4π²))∂_v² on Fourier transform, producing exactly displayed coefficient. Poisson summation for the shifted lattice yields (derive via periodizing Schwartz function over a fundamental domain and computing its Fourier series coefficients on dual lattice; sums and derivative-weighted Gaussian sums absolutely convergent)

    Z(h) = Σ_{x∈Λ} F(x−h)
         = det(Λ)^−1 Σ_{ξ∈Λ*} exp(−π||ξ||²) exp(−2π i ξ·h),

    Z_v(h) = Σ_{x∈Λ} G_v(x−h)
         = det(Λ)^−1 Σ_{ξ∈Λ*} (1/(2π)−(v·ξ)²)
                               exp(−π||ξ||²) exp(−2π i ξ·h).

(The sign of the harmless shift phase follows from evaluating periodized F at −h; using opposite convention gives conjugate equal real sums.) Both actual lattice sums are real, positive Z; dual zero term respectively 1 and1/(2π). Uniformly in h, by triangle bound phases modulus1, the true directional second moment Z_v/Z is at most

    [1/(2π)+ Σ_{ξ≠0}(1/(2π)+||ξ||²) e^(−π||ξ||²)]
      / [1−Σ_{ξ≠0} e^(−π||ξ||²)],

provided denominator lower positive. Need a bound independent of center, lattice shape and s.

## 2. Packing shell bound, including dimension1

Let T=Σ_{ξ∈Λ*, ξ≠0}(1+||ξ||²)e^(−π||ξ||²). The number of dual lattice points of length <(j+1)λ, j≥1, is at most (2j+3)^s by disjoint interiors of radius λ/2 balls about them, all contained in radius (j+3/2)λ ball, volume ratio. This elementary packing argument works in s=1 as well. Every nonzero dual point in a shell jλ≤||ξ||<(j+1)λ with integer j≥1.

The function (1+r²)e^(−πr²) decreases for r≥0 (derivative 2r[1−π(1+r²)] e^(−πr²)≤0). As λ²≥4s, monotonicity bounds each shell weight by (1+4j²s)e^(−4π j²s). Thus

    T ≤ Σ_{j≥1} (2j+3)^s (1+4j²s) exp(−4π j²s)
      ≤ Σ_{j≥1} exp(−8 j²s)
      ≤ exp(−8)/(1−exp(−8)) < 1/1000.

For the second inequality use 2j+3≤5^j (integer j≥1, simple induction), 4π−ln 5>10, and ln(1+4x)≤2x for x≥1 (at x=1 ln5<2, derivative 4/(1+4x)≤4/5<2). With x=j²s≥1, j ln5≤j² ln5, giving the bound. Last comparison uses j²s≥j and e^8>1001 (e>2.5 suffices). No asymptotic approximation or hidden lattice minimum > threshold needed; λ=2sqrt(s) included.

Hence denominator in §1 positive uniform ≥1−T>0.999. Numerator ≤1/(2π)+T<1/6+0.001 because π>3. Ratio strictly less than1. Thus every unit directional second moment of the ACTUAL shifted discrete Gaussian law is ≤1 (indeed <0.169). The second moment matrix about h is PSD ≤I, not merely covariance after subtracting its mean. For PSD Q, expectation of (x−h)ᵀQ(x−h)≤tr Q. Some actual lattice point attains a value ≤ this bound since otherwise all positive probability terms would exceed it. This proves lemma for every shift and every PSD Q; no single simultaneous dominating lattice point needed.

Metric consequence: given SPD S on R^s, take Λ=S^−1/2 Z^s, whose true Euclidean dual is S^1/2 Z^s. If every nonzero d∈Z^s has sqrt(dᵀ S d)≥2sqrt(s), then for any real h in original w-coordinates and PSD Q_ww, use Euclidean target S^−1/2 h and metric Q'=S^1/2 Q_ww S^1/2. Obtain actual DIRECT integer w with

    (w−h)ᵀ Q_ww(w−h) ≤ tr(Q_ww S).

This is the only stronger covering inequality required, and elementary Poisson Gaussian proof above supplies it. No algorithm to find the point efficiently asserted.

## 3. Iterative projected dual selection with shorter threshold

Use previous exact joint barrier proof

B2-native-actual-OR3-parity-pseudomoment-growing-joint-rank-barrier-dual-projected-short-lattice-Babai-nearest-plane-Banaszczyk-covering-Schur-local-forest-proof-20261228.md.

The actual restricted joint-profile lattice of a current chart containing invariant L_* is normalized to Z^t by a true basis of its whole restricted integer image, preserving nonprimitive indices. Covariance C on t actual independent integer profile readouts SPD. Dual coefficient lattice Z^t carries Euclidean inner product C, squared norm bᵀCb = Var_E(bᵀu). The verified parity pseudo support count bound for ANY such integer-affine readout gives q+t_out≤24 Var, where q=number of active private split coeff and t_out=active clause groups outside those split gates; its evaluation needs at most q+t_out actual source clauses. Every union of fewer than source Berge girth g clauses is forest, with true local parity tree law and conditional splits realizing all first/second moments simultaneously. This is actual integer law on relevant parameters, arbitrary other integer parameters extend on L_*. No global Boolean law assumed.

Select independent integer dual vectors b_i iteratively as before. Let r selected, H_r their real span, s=t−r. H_r rational, its primitive full integer subgroup extends unimodularly, hence C-orthogonal projection Π_r(Z^t) is a discrete lattice of dimension s. Stop if s=0. If s≥1 and its shortest nonzero length λ_r≥2sqrt(s), STOP with residual complement (now use Gaussian lemma, not radius-one transference). Otherwise choose any integer lift of a nonzero projected vector with δ_{r+1}<2sqrt(s) (existence proof, no efficient arbitrary SVP assertion).

Size reduce by subtracting integer multiples of previous actual b_i using reverse Gram-Schmidt nearest plane. This leaves projection and independence unchanged and bounds every earlier orthogonalized coefficient in magnitude≤1/2. Let δ_i be actual Gram-Schmidt length, each δ_i²≤4t. The resulting integer b_j has

    ||b_j||_C² ≤ δ_j² + (1/4) Σ_{i<j} δ_i²
                ≤ 4t + (j−1)t.

This follows from exact C-orthogonality and nearest rounding earlier components, precisely as prior proof. Hence across at most t selections

    Σ_j ||b_j||_C² ≤ 4 t² + (t³−t²)/2 ≤ 4t² + t³/2.

Union of needed source clauses for ALL chosen readouts is at most 24 times this quantity,

    |T| ≤ 96t²+12t³ ≤108t³ <120t³    for t≥1.

We use conservative 120t³. Thus if g>120t³ every chosen short readout's needed source clauses jointly forest. All actual primitive-span coordinate first/second moments realized by a SINGLE true local forest law (they are linear combinations of chosen b_i values; primitive basis need not consist of short vectors itself). No covariance assumption beyond verified independent root/selector/split moment construction, and cancellation in active pair gate clause coefficient handled by prior q+t_out formula. Extra roots isolated as needed.

## 4. Completion and growing-rank affine barrier

If r=t, all normalized profile moments have true integer law and every quadratic nonnegative on actual integer image has E≥0. If stop with s>0, choose primitive basis of H∩Z^t and extend unimodularly to integer profile coordinates (v,w)∈Z^r×Z^s. Let S=C_ww−C_wv C_vv^-1 C_vw, use usual r0 convention. S SPD and is exact squared metric of projected dual complement lattice (minimize over REAL H in coefficient metric). Its dual min condition is precisely stop λ_r≥2sqrt(s). So by Gaussian lemma for EVERY center of w and PSD quadratic block, actual integer point with w-cost ≤tr(Q_ww S).

For a valid quadratic f(v,w)≥0 on full normalized integer lattice, leading symmetric part PSD by integer-direction scaling and density. For singular case use f_ε=f+ε|| (v,w)||², still nonnegative on lattice, prove result SPD and pass ε→0, finite moments. Thus assume positive definite leading part. Complete square:

    f(v,w)=f_red(v)+(w−h(v))ᵀQ_ww(w−h(v)), Q_ww SPD, h affine.

For each integer v, Gaussian lemma supplies some true integer w with second term≤tr(Q_ww S), so f_red(v)≥−tr(Q_ww S). Actual local forest law realizes full v first/second moments, integer values, hence E f_red≥−tr(Q_ww S). On pseudo moments, the covariance of w−h(v) is S plus a PSD term (Schur residual plus square of difference from optimal linear predictor), so E second term≥tr(Q_ww S) including nonnegative mean term. Sum E f≥0. This is identical rigorous completion of previous nearest-plane proof except the covering bound is expected Gaussian, no actual conditional profile law assumed for w.

Therefore for any verified direct joint projected affine lower on current physical integer chart containing invariant L_* (or repeated actual L_* on typed raw lift), its restriction to true L_* integer image has t≤claimed rank and E-valid whenever g>120t³. Nonprimitive restricted images handled exactly by genuine basis, no replacement by full ambient Z until normalized. All rank-t blocks valid simultaneously against SAME pseudo moment functional; PSD resource residuals also nonnegative. Raw binary energy radius E exact. On actual high-RAW-girth fixedgap OR3-selector NO with source Berge g=Ω(log N_raw), this yields growing direct affine lower rank obstruction t=Ω((log N_raw)^(1/3)), stronger than previous transference O(t^4) support threshold and rank≤5 Erdahl case. For example any integer t with 120t³<g qualifies.

## 5. Scope

This is a certificate-family theorem for direct joint quadratic-affine lower frames on the actual chart, with growing rank. No assertion of efficient SVP/nearest-lattice acquisition (existence proof), no joint minimizer integer-hull persistence, no arbitrary new parity-support virtual semantics, no high-degree pseudo-SOS or all-solver lower. Previous full adaptive Boolean-profile obstruction concerns a separate explicitly classified readout bank; do not automatically combine new tight joint hulls with it. Actual fixed physical gap and high RAW girth independently established by earlier typed theorem. No new numerical stock run.
