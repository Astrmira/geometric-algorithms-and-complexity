# A1: quantitative irrational-grid averaging and fixed Liouville slow convergence

This strengthens A1-undithered-grid-phase-law. It concerns a fixed deterministic query quantizer grid and actual physical greedy path features, not database quantization or randomized comparison noise.

## 1. Exact two-dimensional rational phase coefficient (both nonzero integer components)
For a primitive planar integer normal m, take a=max(|m_1|,|m_2|), b=min(|m_1|,|m_2|)>0. Let U uniform on the unit square and let v(t)=Pr[m·U>|t|]. Its ordinary even tail is
 v(t)=1/2−|t|/a, if |t|≤(a−b)/2;
 v(t)=(a+b−2|t|)^2/(8ab), if (a−b)/2≤|t|≤(a+b)/2;
 v(t)=0 otherwise.
This follows by convolution of the two uniform intervals. The periodization S(ρ)=∑_{j∈Z}v(j−ρ) is continuous 1-periodic. In distributions,
 v''=−(2/a)δ_0+(1/(ab))1_{(a−b)/2<|t|<(a+b)/2}.
Each of the two outer intervals has integer length b. Periodizing its indicator gives b almost everywhere, hence S''=2/a−(2/a)∑_{j∈Z}δ_j. On (0,1), S''=2/a; periodic endpoint continuity forces S'(ρ)=(2ρ−1)/a. Its mean is ∫v=E|m·U|=a/4+b²/(12a), from the square-box calculation. Therefore
 S(ρ)= E|m·U| + (ρ²−ρ+1/6)/a                      (0≤ρ≤1).
For an active facet with ordinary matching-side tie convention, its actual deterministic leading coefficient is
 E|n·U| + B_2(ρ)/(a ||m||),    B_2(ρ)=ρ²−ρ+1/6, n=m/||m||.
An exceptional third tie label adds the separate spike from the preceding theorem at integer phase. The oscillation amplitude (max minus min) is exactly 1/(4a||m||). This formula excludes b=0 (primitive axis), whose piecewise linear phase coefficient was previously given. It gives the explicit arithmetic size of rational resonance, not only its existence.

## 2. Quantitative irrational averaging under continued fraction control
Fix an irrational grid normal n in R^d, d≥2. Suppose that after permuting grid axes and orienting n we have n_1>0 and α=n_2/n_1 irrational with continued-fraction convergent denominators q_j satisfying q_{j+1}≤C q_j^{1+ν} for fixed C,ν≥0. For this facet, the deterministic rounding contribution to actual feature loss equals its dithered leading term with error
                 O(σ^{1+1/(1+ν)} log(2+1/σ)),                       (3)
uniformly over arbitrary grid phase. For bounded type (bounded partial quotients, ν=0), this is O(σ² log(2+1/σ)). In a fixed finite arrangement the rational facets have the earlier O(σ²) error, and if each irrational direction satisfies such a condition with some grid-coordinate ratio, the worst stated rate bounds their sum. Constants depend on fixed geometry/base density and the denominator condition; no uniform bound across unrelated directions is implied.

### 2.1 Arithmetic discrepancy
For phase γ and a 1-periodic bounded-variation function W, let h_j=W(α j+γ)−mean W. For a convergent p/q the q rotation points are within circular distance 1/q of the equally spaced q-grid with the same phase, since |α−p/q|<1/q² and p coprime to q. For every circular interval their count differs from q times its length by ≤5 (grid count error at most one, points can change membership only within 1/q of the two endpoints; each such short one-sided boundary displacement has bounded number of grid points; a larger universal constant also suffices). Thus by the elementary one-dimensional BV discrepancy inequality, any block of q consecutive h_j has absolute sum bounded by a universal constant times Var(W), uniformly in initial integer and phase. The discrepancy inequality follows directly for step functions by summing their jumps against interval count errors, then approximating BV functions (or Stieltjes integration).

For arbitrary block length N, greedily decompose into largest convergent denominator blocks. With q_k≤N<q_{k+1}, the top block multiplicity N/q_k ≤C^{1/(1+ν)} N^{ν/(1+ν)}. Each lower block multiplicity is at most q_{j+1}/q_j, bounded by C^{1/(1+ν)} q_{j+1}^{ν/(1+ν)}≤C' N^{ν/(1+ν)}. The number of levels is O(log(2+N)) because q_{j+2}≥2q_j. Hence, writing p=ν/(1+ν), all block sums satisfy
               |∑_{j=j0}^{j0+N−1} h_j|≤C_W N^p log(2+N),          (4)
uniformly in j0,γ. No irrational-grid randomness is used.

### 2.2 Slicing the actual physical facet
Use the previous phase-law reduction to lattice centers in an O(σ) slab with Gaussian weight on their projection to H. Parameterize H as graph over coordinates (x_2,...,x_d)=r: x_1=(b−∑_{j≥2}n_j r_j)/n_1. For fixed grid indices k_2,...,k_d, the intersection of this vertical line with H differs from the orthogonal projection of any contributing center by O(σ). There are O(1) choices of k_1 per remaining grid tuple. Replacing projected facet weight by g(r)=f(H(r))1_F(H(r)) costs O(σ) in the normalized leading lattice sum: Gaussian derivative envelope as before, plus O(σ) tangential-boundary-tube mass for grid samples whose classification changes near the finite polyhedral facet boundaries.

Sum over k_1. For each fixed k_3,...,k_d the resulting kernel is the 1-periodic function
 W(ξ)=∑_{l∈Z} w_n(n_1(l+ξ)),
 ξ=α k_2−γ
where the phase γ contains the fixed other indices and the arbitrary grid shift/b. Its mean is E|n·U|/n_1, and it is continuous BV (periodized variation bounded by the variation of compact even monotone tail w_n). An exact-bisector tie spike contributes only O(σ) normalized: for fixed k_3,...,k_d the equation k_1+α k_2=γ has at most one integer pair, because α irrational. Its weighting sum is bounded by the Gaussian envelope over the remaining (d−2)-dimensional lattice.

For each slice v=(x_3,...,x_d), let g(t,v) be the corresponding tangential weight as function of x_2=t. Since f is Gaussian and H an affine graph, this is a Gaussian in t with fixed conditional variance and conditional mean m(v) affine in v, times an envelope A(v) bounded by a decaying Gaussian in v. The polyhedral convex facet restricts t to an interval (possibly empty or unbounded), so the total weighted variation
 ∫ (1+|t−m(v)|)^p log(2+|t−m(v)|) |d g(t,v)|
is at most const A(v); derivative and interval endpoint jumps both obey this bound by Gaussian decay.

Apply summation by parts to the k_2 sequence using (4), splitting on both sides of the lattice index nearest m(v). For a grid sample t at k_2 distance N from that index, the bound N^p log(2+N) is ≤const σ^{-p}(1+|t−m(v)|)^p (log(2+1/σ)+log(2+|t−m(v)|)). The sum of weighted consecutive variations is controlled by the displayed variation integral, uniformly in the shift. Thus the slice discrepancy is at most const A(v) σ^{-p} log(2+1/σ). Summing over all other grid v with ∑A(v)≤const σ^{−(d−2)} and multiplying by σ^{d−1} yields normalized coefficient error O(σ^{1−p} log(2+1/σ)). The mean term is an ordinary Riemann sum of Gaussian polyhedral weight with O(σ) error; its volume element dr=n_1 dS, so it equals E|n·U|∫_F f. Multiply final normalized error by σ (and include rank-two cell errors Oσ²) to prove (3). All phases and conditional-mean lattice shifts are uniform because (4) is uniform.

## 3. No power rate even for one fixed irrational normal: literal Liouville two-site model
Let α=∑_{j≥1}10^{-j!} and n=(1,α)/sqrt(1+α²), which is irrational. Take the two-site database {−n,+n} (complete graph, nearest-terminal feature); its physical boundary is n·x=0. Use standard planar Gaussian X and fixed unshifted square rounding. The preceding theorem ensures its scaled disagreement tends to L0=φ(0) E|n·U|. Nevertheless for this fixed instance the convergence is not O(σ^η) for any η>0.

Let α_k=p_k/q_k be its k-term rational approximation, q_k=10^{k!}. For k≥2 the numerator ends in 1, hence coprime to q_k. The tail is <2 q_k^{−(k+1)}. Put n_k=(q_k,p_k)/||(q_k,p_k)||, so ε_k=|n−n_k|≤const q_k^{−(k+1)}. For even k≥8 choose σ_k=q_k^{−k/2}.

We first give a quantitative comparison of actual rounded risks for n (irrational) and n'=(q,p)/||(q,p)|| (rational), phase zero, when their distance ε is small.
1. The true continuous sign labels differ with probability at most const ε: for standard isotropic Gaussian this is precisely the angle divided by π.
2. At any rational-normal **non-tied** grid center c=σ z with z integral, |n'·c|≥σ/||m||, m=(q,p). Thus discrepancy of rounded sign between n and n' forces |c|≥σ/(||m|| ε). Since |X−c|≤σ√2/2, the probability is bounded by a Gaussian tail O(exp(−c_0 σ²/(||m||² ε²))) whenever threshold is large (otherwise use trivial bound one).
3. At centers exactly on the rational hyperplane, allow their tie sign to be chosen individually to agree with n's sign. This changes the rational risk by only O(σ²) uniformly in rational normal: inside a cube centered on this plane, the rational true labels have equally large Lebesgue halves by central symmetry. Flipping the center's predicted side changes signed probability by at most the cube integral of |f(x)−f(center)|, an O(σ) times Gaussian envelope error. Sum these tied cube volumes over the plane tube; their envelope-weight is O(σ) uniformly by the general tube bound. 
After this matching tie choice, the difference in disagreement indicators is bounded by true-label discrepancy plus non-tied rounded-label discrepancy. Therefore
|L_n(σ)−L_{n'}(σ)| ≤ const [ε+σ²+exp(−c_0 σ²/(||m||² ε²))]
in the large-threshold regime, with constants uniform for nearby directions.

For rational n' through the origin, its unshifted integer-layer phase is exactly 0. At m=(q,p) with q≥p>0 the closed-form phase law of §1 yields
 L_{n'}(σ)/σ = φ(0)[E|n'·U|+1/(6q||m||)] + O(σ ||m||).          (5)
Here the uniform-in-direction error bound shown explicitly is needed, not just the fixed-normal O(σ) statement: tangent lattice spacing is ℓ=σ||m||, each layer's Gaussian Riemann-weight error after dividing by ||m|| is O(ℓ/||m||)=O(σ) by total variation on the line, uniformly in translate/direction; number contributing layers O(||m||). The density-replacement cell error is uniformly Oσ in the normalized ratio by the axis-independent Gaussian tube bound. There is no third tie label in a binary sign problem.

Apply the comparison estimate and (5) to n'=n_k and σ_k. Since α remains bounded, \|m_k\|=Θ(q_k). The comparison errors divided by σ_k are O(q_k^{-k/2-1}+q_k^{-k/2}) plus superexponential tail/σ_k, and the rational layer error is O(q_k^{1−k/2}); all are o(q_k^{-2}) along even k→∞. Also the dither projection expectation E|n·U| is Lipschitz in n by bounded U, so its differences are O(ε_k)=o(q_k^{-2}). Therefore
 L_n(σ_k)/σ_k − L0 = φ(0)/(6 q_k ||m_k||)+o(q_k^{-2}) ≥ c q_k^{-2}
eventually. For any fixed η>0, σ_k^η=q_k^{-kη/2}; their ratio tends to infinity since kη/2−2→∞. Thus no power-rate bound can hold on this fixed irrational instance. This is an actual deterministic two-site terminal disagreement; it is not a near-rational family changing the stock with σ.

## 4. Independent controls
The replay fully re-evaluates the exact phase coefficients stored by the prior polygon-clipping controls, comparing the Bernoulli formula for all 35 positive-two-component primitive direction banks and 26 phases each: 910 exact arithmetic identities. For α=√2 its Pell convergent denominators and integer-square-root floor produce exact quadratic-field rotation points for 120 denominator blocks (varied starts and phases). It checks 2880 interval discrepancies with the uniform constant-five bound on sample endpoints, as independent controls of the denominator-block argument. The Liouville subsequence exponent comparisons are explicitly recorded; its slow-convergence statement follows from the analytic estimates, not finite high-denominator simulation. The earlier phase replay of 310800 square-root strip offsets and actual grid path probability controls separately apply.
