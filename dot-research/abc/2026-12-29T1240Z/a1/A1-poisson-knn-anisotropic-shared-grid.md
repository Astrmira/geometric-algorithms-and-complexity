# A1 | Shared anisotropic scalar grid: diffuse-bit universality and a true rectangular lattice-volume bound

Extension of A1-poisson-knn-shared-grid-highdim from equal coordinate steps to unequal coordinate steps (actual scalar bit allocation), still using one common random phase across all data labels. It also improves the robustness statement for upper bounds, covering every anisotropy without any diffuse-variance assumption. The point process remains a homogeneous isotropic PPP, so this is not a general theorem that covariance-aware bit allocation is unnecessary on structured real embeddings.

Let h_{d,l}>0 be the coordinate grid steps. The entire database uses one independent random coordinate phase U_l uniform [-1/2,1/2), shared across labels. Relative to rounded Palm source 0, coordinate l becomes h_{d,l} round(x_l/h_{d,l}+U_l). Quantized distance ties use fixed independent priorities and exclude source label. Define per-vector RMS scale and weights
δ²=Σ_l h_{d,l}²/12,   w_l=h_{d,l}²/(12δ²),  Σ w_l=1.
R=(k/(λ v_d))^(1/d) typical neighbor radius. Suppose max_l w_l→0 (diffuse total variance), with arbitrary unequal steps and no need for a particular width ratio. Then for any d,k→∞ and fixed a≥0:
- bulk δ/R=a/sqrt(d): actual rebuilt neighbor fraction D/k→ 2Φ(a/sqrt(2))−1 in L¹;
- local δ/R=a/(k sqrt(d)): D converges in law and mean to the preceding local two-sided Poisson rank model with iid Gaussian shifts variance 2a².
The limits coincide with independent subtractive scalar quantizers of the same diffuse steps, though rounding errors in the present model are not independent across labels. For all d,k,δ and all anisotropies (even nondiffuse), absolute-constant upper bounds
Pr(D>0)≤C min(1,sqrt(d) kδ/R),   E D≤C min(k,sqrt(d) kδ/R)
also hold. A matching finite-parameter lower bound for arbitrary common-grid anisotropy is not asserted.

## 1. Weighted sphere averages at differing frequencies

Rescale R=1 for derivations where convenient. Given x=rW with W uniform unit sphere, write Z_l=sqrt(d)W_l, f_l=frac(x_l/h_l)=frac(ω_l Z_l), ω_l=r/(sqrt(d)h_l). The shared phase identity of the preceding equal-grid proof holds exactly coordinatewise: B_l(f,U)=1{U_l≥1/2−f}−f, and conditional mean zero, variance η(f)=f(1−f), range length one. For two labels with fractions f,g at the same coordinate, covariance K(f,g)=min(f,g)−fg.

The previous marginal density argument gives total-variation convergence of each fixed one- or two-coordinate scaled sphere marginal to iid standard Gaussian, also across distinct independent directions. For bounded periodic functions of fractional parts with any distinct coordinate frequencies tending to infinity, rectangular period tiling against approximating compact step-function densities gives product periodic averaging. Polynomially weighted versions follow by truncating using uniform even sphere moments, as already proved in the equal-grid package. This convergence is uniform once *all* frequencies involved exceed a threshold (full rectangular period cells plus vanishing boundary remainder); frequencies need not be equal. The same holds conditional on random radii independent of directions, as long as minimum frequency→∞ in probability.

Thus whenever max w_l→0 and min_l ω_l→∞, with another independent direction Z' and its fractions g_l likewise, the following weighted versions converge in L² (or probability, sufficient):
Σ_l w_l η(f_l) →1/6,
Σ_l w_l Z_l² η(f_l) →1/6,
Σ_l w_l Z_l Z'_l K(f_l,g_l) →0.
Proof: for each index, expectation convergence is uniform by the minimum frequency, and for every pair of distinct indices the joint weighted moment tends uniformly to the corresponding independent Gaussian product. The Gaussian expectation of Z Z' is zero in the cross expression. Diagonal terms in second moments now bounded by C Σ w_l²≤C max w_l→0; off-diagonal sums are weighted by Σ_{i≠j}w_iw_j≤1. Uniform moments control tails. This is exactly where diffuseness replaces the unweighted 1/d averaging in the equal-grid proof. Also max_l sqrt(w_l)|Z_l|→0 in probability: its fourth power is at most Σw_l² Z_l^4 of expectation at most 3 Σw_l². These facts will provide a bounded triangular-array conditional central limit theorem rather than treating shared-site errors as iid.

At bulk δ=a/sqrt(d), steps h_l= sqrt(12) a sqrt(w_l/d), so ω_l=r/(sqrt(12)a sqrt(w_l)) and min freq→∞ for r→1, a>0. At local δ=a/(k sqrt(d)) the minimum frequency grows even faster. If a=0 outcomes are unchanged; no infinite-frequency assertion there is needed.

## 2. The bulk radial CLT and conditional phase concentration

At bulk, error e_l=h_l B_l. Given x=rW, conditional phase coordinates are independent and centered. The score linear term is
d xᵀe = sqrt(12) a r Σ_l sqrt(w_l) Z_l B_l.
Its conditional variance tends to 12a²·(1/6)=2a² for r→1. For any second point its cross covariance tends to zero by the third weighted average, and the same pairwise statement for any fixed finite collection. Maximum coordinate coefficient tends to zero by the fourth-moment max bound. Therefore the conditional characteristic-function expansion proves independent limiting N(0,2a²) linear terms, jointly with any limiting radii: for each fixed linear combination, sum of third absolute summand moments bounded by max amplitude times sum of second moments→0, with conditional Gaussian limit deterministic.

Squared error term d||e||²=12a² Σ w_l B_l² tends to 2a². Its conditional mean uses the first weighted average; conditional variance at most (12a²)² Σw²→0. For fixed radial coordinate r=1+t/d this yields
d(||Q_h(x)||²−1) → 2t+2σ Z+σ², σ=sqrt(2)a.
For random old-ball point r=B^(1/d), B uniform [0,1], replace t by −T with T~Exp(1), independent of limiting radial Gaussian. For two independent old-ball points with the SAME phase, limiting radial Gaussians and radii are independent by the joint conditional CLT. This will give phase-concentration of overlap probabilities.

## 3. Rectangular lattice count via phase integral: why the tail remains uniform

At R=1 the true grid count m_d = (∏h_l) #{n∈Z^d:Σ h_l² n_l²≤1}/v_d is the volume ratio of the preimage of the quantized radius-one ball, independent of phase. Averaging phase and integrating original radius as before gives
m_d =∫_{−d}∞ (1+t/d)^(d−1) Pr_{W,U}(||Q_h((1+t/d)W)||≤1) dt.
To justify limit for anisotropic steps, the simple equal-grid Hoeffding denominator is no longer constant. Define the weighted sphere quadratic form Q=Σ w_l Z_l². For any θ≥0 with 2θ max w<1,
E exp(θQ) ≤ ∏_l (1−2θw_l)^(-1/2).
Indeed for standard Gaussian G=||G||W, independent length/sphere, moments satisfy E Q^m = [d^m/E||G||^(2m)] E(Σ w_l G_l²)^m ≤ E(Σ w_l G_l²)^m. Sum the nonnegative exponential series, using the elementary product Gaussian-square mgf. In particular for every fixed θ, diffuseness guarantees for all large d, E exp(θQ)≤exp(2θ), by −log(1−x)≤2x for x≤1/2.

For t≥0, r=1+t/d, ball event requires d xᵀe/r ≤−t/2, since (r²−1)/r≥t/d and squared error nonnegative. Conditional on true x, the centered phase summands in d xᵀe/r have range lengths d h_l |W_l|; sum of squared lengths =12a² Q. Hoeffding mgf at fixed negative parameter s gives E exp(−s d xᵀe/r | x)≤exp((12a² s²/8)Q). Choose s=4. The preceding sphere mgf bound with fixed θ=24a² and diffuseness makes the unconditional factor uniformly bounded for all large d. Therefore Pr(ball event)≤C_a e^(−2t), and multiplied by radial factor ≤e^t is integrable. Negative t radial factor ≤e^(t/2) for d≥2 as before. For each fixed t the radial CLT gives probability Pr(t+σ Z+σ²/2≤0) in the limit. Dominated convergence and Tonelli yield
m_d→∫_R e^t Pr(t+σ Z+σ²/2≤0)dt=E e^(−σZ−σ²/2)=1.
Thus the true rectangular lattice volume count is asymptotic to the continuous ball volume, for arbitrary diffuse unequal steps in this high-dimensional bulk scaling. We did not replace the rounded process by a continuous PPP.

Now old fixed-radius count is Poisson(k), new count conditional phase Poisson(k m_d), and fixed-ball overlap conditional phase Poisson(k h_d(U)) with h_d(U)=probability over a true uniform-ball x of its quantized score ≤1. The same deterministic nesting and variance argument gives
E|D/k−(1−h_d(U))|≤(2+sqrt(m_d))/sqrt(k)+|m_d−1|.
The random-radius CLT yields E h_d→2Φ(−σ/2); the two-label conditional CLT with shared phase gives E h_d²→[2Φ(−σ/2)]², since old independent T=−ln B~Exp(1) and limiting independent Z give independent indicators of T≥σ Z+σ²/2. Thus h_d concentrates in L², and we obtain the asserted joint k,d bulk L¹ limit with σ=sqrt(2)a.

## 4. Local shifted rank model and uniform far-inversion bound for general unequal steps

At local δ=aR/(k sqrt(d)), step h_l=sqrt(12) a R sqrt(w_l)/(k sqrt(d)). The old local radial-volume model is unchanged: T_i=r_i^d in λv_d=1 units center at T_k, fixed neighboring gaps iid exponentials with two-sided PPP+anchor limit as k→∞; T_i/k→1, r_i/R→1. For a finite block, frequencies diverge and the same weighted triangular-array CLT gives iid Gaussian radial-linear normalized shifts; when expanding
\tilde r_i^d−r_i^d = T_i d (U_iᵀ e_i)/r_i + o_p(1)
the independent limiting shifts have variance 2a² (the displayed coefficient equals (T_i/k)(R/r_i) sqrt(12)a Σ sqrt(w_l) Z_il B_il). Quadratic jitter term at most O_p(1/k) because ||e_i||²≤Σ h_l²=12δ². Log-exp expansion holds as before; complete finite-box score ties vanish against the continuous limiting marks. This is the local marked Poisson model with sigma=sqrt(2)a.

Here is uniform pair control used for localization and the separate general upper bound. For any step widths and ANY d, let Q_U=d Σ w_l U_l². The mgf inequality above with θ=12 s² (for small fixed s, e.g. 1/16) gives a uniform bound since max w≤1. For true original directions U,W of a candidate pair, conditional on them the linear relative ranking error Uᵀe−Wᵀe' sums independent centered phase terms. The range-length squares are at most
Σ h_l² (|U_l|+|W_l|)² ≤ 24 δ² (Q_U+Q_W)/d.
Conditional Hoeffding applied to this difference divided by δ/sqrt(d) gives a fixed exponential moment bounded by exp(3 s²(Q_U+Q_W)). Average over independent original sphere directions, use the weighted mgf (or Cauchy if necessary), obtaining an absolute K and c>0 such that
Pr(linear difference ≥ z δ/sqrt(d) | original radii) ≤ K exp(−c z), z≥0.
Critically this tail does not require diffuse weights, only direction independence and bounded independent coordinate common phase. The shared phase is allowed across the two labels.

Relative error norm ≤sqrt(12)δ gives deterministic old reversal gap at most 2sqrt(12)δ. For r≥C sqrt(d)δ, nearby candidate radii ≥r/2 and the elementary nonnegative radial correction bounded by ||e||²/r_i≤24δ²/r. Difference of corrections is thus O(δ²/r), relative to δ/sqrt(d) at most C sqrt(d)δ/r. Hence reversal including priority ties, conditional on original radii, is bounded by K' exp(−c' gap sqrt(d)/δ) on this good-r range, with absolute constants (take C large enough). Integrate radial densities using gap scale δ/sqrt(d): interior prefactor (k−1)d/r · δ/sqrt(d), exterior ≤d r^(d−1) exp(d gap/r) with growth slope δ sqrt(d)/r made smaller than c'/2 by C. For local scale δ=aR/(k sqrt(d)) these prefactors are O(a) on T_k∈[k/2,2k], and the pair inversion double integral has exponential tail in sum of scaled gaps, uniformly for large k,d. A far old-volume offset>L requires corresponding scaled gap>L/(C'a) for large k (same radial-volume inequalities as previous local proof), so expected far cross inversions→0 as L→∞. Bad Gamma event has probability O(e^(−c k)). Therefore D_loc localization in expectation and distribution follows by the previous deterministic inversion bound D−D_loc≤2 far inversions and k·bad-probability→0. The limiting Poisson-rank distribution, actual integer D and mean thus converge with variance 2a², even though shared coordinate widths are not equal.

For the all-parameter upper, use the moved-old-kth-label rank threshold: D≤max(number of old insiders now ordered after that label, number of old outsiders ordered before it). On good r≥C sqrt(d)δ, integrate the above single-candidate tail, giving E[D|r]≤C' sqrt(d)δ[(k−1)/r+r^(d−1)]. On bad r use D≤k and the uniform negative Gamma moment E(1/r)≤C/R except d=k=1, controlled by deterministic shell. Hence E D≤C'' min(k,sqrt(d) kδ/R), and probability upper by E D and 1. This argument applies to every set of coordinate weights including concentrated ones; no matching lower is implied.

## 5. Exact and synthetic controls

Companion replay computes exact rational weighted Gaussian moments by independent multinomial convolution and verifies weighted sphere moment formula/dominance in 24 unequal-weight banks (168 checks), dimensions through 128. This directly audits the mgf domination used for both radial-tail steps. Independent exact weighted lattice counts for 21 choices d=2..64, alternating integer weights 1,2, and a=.5,1,2 use DP on Σ t_l m_l² with threshold floor(d Σt_l/(12a²)); six independent tiny brute force counts match. Ratios of exact integer count times cell volume over sphere volume are displayed floating, not certified intervals. For d64 they are about 1.00783,1.03157,1.13004 respectively approaching the analytical regime; no limit inferred solely from these numbers.

Seeded direct floating simulations of shared anisotropic grid overlap round two independent true uniform-ball directions with identical random phase. Linear weights and alternating weights, d=8,32,128,256, a=.5,1,2, 3,000 trials per setting. They report marginal retention, pair-indicator covariance, empirical radial covariance and squared-error drift; e.g. d256 alternating weights,a=1 target .47950, observed .46167/.48400 (sampling noise), paired covariance .00355; expected squared-error drift2, observed2.00143. These are direct true quantizer synthetic probes, not iid mark simulations or certified probabilities.

This finishes the actual diffuse anisotropic shared-grid transfer at both high-dimensional degree scales and an all-parameter dimension-uniform upper. It uses independent phases across coordinates, common across labels, and the isotropic homogeneous PPP geometry. Finite clipped grid ranges, position-dependent nonuniform precision, nondiffuse-rank limiting lower curves, deterministic fixed phase, and real embedding distributions remain open separately.
