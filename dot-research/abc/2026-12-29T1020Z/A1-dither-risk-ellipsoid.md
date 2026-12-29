# A1 | Shared-query scalar quantization: a comparison-risk ellipsoid, not just PCA, and a distinct zero-error review geometry

Independent extension of v5 A1 ("从预采样协方差选旋转、位宽和精确复核门槛"). Current main docs/frontiers.md and notes/132_research_frontiers.md checked 2026-12-29. This is a finite, calibrated shared Gaussian query model with independent subtractive dithers, not a claim about arbitrary learned embeddings, arbitrary fixed quantizers, or the global NP/B2 line. It follows the separate active-rank and Gaussian exact-observation packages. The latter did not justify a model of rounded observations; this package analyzes a specified actual quantizer.

## 1. Quantizer and exact per-comparison risk

Let a physical query be q = μ + P g, where g is standard r-dimensional Gaussian and P is a linear factor; the latent space has already been restricted to the span of nonconstant active comparison normals. Euclidean squared-score differences are c + aᵀg. Exclude a=0 comparisons (their fixed sign or deterministic tie is preserved). Normalize each comparison to X_i = c_i + u_iᵀg with ||u_i||₂=1. Let w_i>0 be fixed weights on the finite comparison list; they may be occurrence counts or exogenous start weights, but are not assumed to be actual path probabilities.

Choose an orthonormal matrix R=(r_1,...,r_r) and positive steps d_j. Write y=Rᵀg. Choose independent U_j uniform on [0,1), independent of g, shared between encoder and decoder. Given a range parameter L, set k_j=floor((y_j+L)/d_j+U_j) and yhat_j=-L+d_j(k_j+1/2-U_j). In the unbounded mathematical quantizer the error yhat_j-y_j=d_j(1/2-frac((y_j+L)/d_j+U_j)) is uniform on [-d_j/2,d_j/2], mutually independent and independent of g: condition on any g and translation preserves uniform fractional parts. Thus the actual normalized comparison error is E_i=Σ_j d_j(u_iᵀr_j)V_j for independent V_j uniform [-1/2,1/2]. Define T=R diag(d_j)Rᵀ (positive definite). Its row standard deviation satisfies v_i=Var(E_i)=||Tu_i||₂²/12.

The error is symmetric and independent of X_i. Except null-probability ties, its flip probability is
p_i(c_i) = (1/2) E[Pr{|c_i+Z|<|E_i| | E_i}], Z~N(0,1).
Indeed for positive error e, only X in (-e,0) flips, and the negative case is the reflected interval. A symmetric centered interval has maximal Gaussian mass at c_i=0 (differentiate its two CDF endpoints, or use the decreasing density). Consequently p_i(c_i) ≤ p_i(0)=E[Φ(|E_i|)-1/2]. This explicitly accounts for both directions, not two unrelated score noises per endpoint.

Writing φ0=1/sqrt(2π), integration of 1-t²/2≤exp(-t²/2)≤1 gives
φ0(E|E_i|-E|E_i|³/6) ≤ p_i(0) ≤ φ0 E|E_i|.
The uniform-sum moments obey E[E_i⁴] ≤3 v_i²: each centered uniform variable has fourth moment 9/5 times its own variance squared, and cross terms contribute 6 times products of individual variances. Hölder/log-convex moments gives E|E_i| ≥ v_i^(3/2)/(E E_i⁴)^(1/2) ≥sqrt(v_i/3), while Cauchy gives E|E_i|≤sqrt(v_i). Also E|E_i|³≤3^(3/4)v_i^(3/2). In particular, for v_i≤1/4,
φ0 sqrt(v_i)/(2sqrt(3)) ≤ p_i(0) ≤ φ0 sqrt(v_i).
All constants are absolute. Large steps need the exact probability expression; the lower bound just quoted is only the high-resolution regime.

With fixed row weights consider
F(T)=Σ_i w_i ||Tu_i||₂.
The worst-intercept expected weighted flip count is bounded by φ0 F(T)/sqrt(12), and if every row has v_i≤1/4 and every intercept is zero, it is at least φ0 F(T)/12 (equivalently φ0/(2sqrt(36)) F(T)). More generally the worst-intercept sum has the same lower bound, because the c_i=0 maximum for each row is simultaneous in the algebraic bound; a given physical stock may not permit simultaneous zero intercepts, so do not infer that lower bound for arbitrary fixed sites. For a single physical query the row errors are correlated by the common dither. Linearity of expectation needs no independence across rows; the probability of a first path divergence is at most the union over all comparisons at possibly encountered states (or exogenous start-specific comparison lists averaged over the start distribution). One must not multiply unconditional per-row risk by history-dependent path visitation frequencies without a fresh conditional analysis. No claim of exact path-loss optimization in general.

## 2. An intrinsically comparison-aware resolution allocation

Fix the product of quantizer steps det(T)=D>0. This equals a fixed sum of real-valued resolution bits for a common range. The following convex program minimizes F exactly:
minimize Σ_i w_i ||T u_i||₂
subject to T=Tᵀ positive definite, log det T ≥ log D.
The feasible set is convex by concavity of log det; the objective is a sum of norms of linear images and hence convex. If the u_i span the active latent space, the optimum exists and is unique. To see existence, let v be a top unit eigenvector of T. Then F(T)≥||T||op Σ_i w_i |vᵀu_i|≥α||T||op with α>0 by spanning and compactness of the unit sphere. A bounded sublevel with det≥D therefore has all eigenvalues bounded above and away from zero. Positive homogeneity forces det=D at the optimum. If distinct optimal T_1,T_2 existed, strict concavity of log det would give det((T_1+T_2)/2)>D. Convexity followed by scaling down gives a strictly smaller positive objective, contradiction.

In E=T² coordinates the first-order isotropy equation is
Σ_i [w_i u_i u_iᵀ / sqrt(u_iᵀ E u_i)] = (F(T)/r) E^(-1).
Derivation: differentiate F(E)=Σw_i sqrt(u_iᵀ E u_i) on SPD matrices under log det E=2 log D. The multiplier is found by multiplying by E and tracing. Conversely, the equation induces the convex T-program KKT condition ∇F(T)=(F(T)/r)T^(-1) by the chain differential dE=T dT+dT T, so the condition characterizes the unique optimizer. This is a Lewis-type weighted isotropic ellipsoid; the weights in isotropy depend on the optimizer, unlike ordinary fixed covariance rotation. No efficiency claim for computing the exact algebraic optimum is needed for this theorem. The convex problem permits numerical approximation with explicit budget checks.

For comparison, the normalized-comparison Gram quadratic certificate is
H = Σ_i w_i u_i u_iᵀ, G_2(T)=tr(H T²).
With det fixed its optimum is unique T²=γ H^(-1), γ=(det(H)D²)^(1/r): apply arithmetic-geometric mean to the eigenvalues of H^(1/2)T²H^(1/2). This minimizes a second-moment objective, not F. Section 4 shows an unbounded separation for actual terminal error in a tiny true strictly navigable geometry.

Finite storage and range: choose nonnegative integers b_j, d_j=2L 2^(-b_j), with total resolution budget B=Σ b_j. Check at the encoder whether every exact y_j is in [-L,L]. On the in-range event k_j is one of 0,...,2^b_j (encode with b_j+1 bits for a fixed-length word, including guard). Handle overflow explicitly, e.g. invoke an exact fallback; the overflow event has probability at most 2r exp(-L²/2) by the Gaussian Chernoff bound and a union bound. The fallback incurs work, not quantization error. The error of finite quantizer with exact overflow fallback is bounded above by unbounded dither error, and differs from it by at most W times overflow probability for weighted risk W=Σw_i. We do not condition a Gaussian posterior on a quantizer bin and still call it Gaussian.

For a fixed finite range and integer B, continuous steps solve the same determinant problem with det T=(2L)^r 2^(-B) and the additional convex cap T≼2L I. Then real b_j≥0. Round each b_j down and distribute the leftover integer bits arbitrarily until sum B. Every final step is at most twice its continuous value and at most 2L, in the same eigenbasis. Hence F(final T)≤2F(continuous T) and likewise for the linear review objective below. This respects the exact integer resolution budget (plus r guard bits, not silently counted as resolution). Lower comparison-risk estimates require small steps and/or centered comparisons as above. Rotations, dither seed communication, numerical implementation, data-vector quantization, and empirical held-out evaluation are other costs not included here.

## 3. Exact deterministic review and a different optimal geometry

From an actual finite code and its known dither, each true coordinate lies in the decoder-centered interval yhat_j ± d_j/2, aside from its endpoint convention and possible clipping by the known range. Therefore the normalized score error is bounded absolutely by
L_i(T,R)= 1/2 Σ_j d_j |u_iᵀ r_j|.
If the decoded comparison margin |c_i+u_iᵀ R yhat|>L_i, its sign is certified for every possible true query in the cell. At equality one can use exact endpoint/priority logic or review conservatively. If both halfspaces intersect the interior of the full cell (strict reverse inequality), neither sign can be certified solely from that row and the cell. Other observations, range truncation, and geometric redundancies can remove uncertainty; the rule is not asserted optimal for a whole adaptive path.

A zero-error navigation policy is: at each actual state, choose the decoded favorite; certify its comparisons against all relevant competitors, including the current state for the scalar strict-stop policy; if one cannot certify, compute that exact comparison or review all necessary scores. Carry exact observations forward. No committed local action differs because exact checks and strict sign certificates use the same full query and tie rule. Overflow can review exactly; the policy has no pathwise error, but review cost can be large. This is a different policy from the previous probabilistic one.

In the unbounded quantizer, conditioning on independent E_i, the probability of the review condition |X_i+E_i|≤L_i is at most 2φ0 L_i, since the shifted Gaussian density is bounded by φ0. At centered intercept the ratio to 2φ0 L_i tends to 1 as L_i→0: E_i lies in [-L_i,L_i], and the relevant Gaussian density everywhere over the shifted interval lies between φ(2L_i) and φ0. Again no per-path conditional multiplicity claim. Hence a natural review-count certificate, and actual first-order centered per-row review count, is proportional to
G_1(R,d)=Σ_i w_i Σ_j d_j |u_iᵀr_j| = Σ_j d_j A_j(R),
A_j(R)=Σ_i w_i|u_iᵀr_j|.
The F risk objective differs from this absolute worst-cell support objective. F≤G_1≤sqrt(r)F, rowwise.

For any fixed R and determinant D with no step cap, AM-GM gives min G_1=r(D∏ A_j)^(1/r), attained when d_j A_j equal. A_j are widths up to a factor two of the centrally symmetric zonotope Z=Σ_i w_i[-u_i,u_i] in the coordinate directions. Thus optimizing the basis for pure per-comparison deterministic reviews is a minimum-volume orthogonal bounding box orientation problem for this zonotope (not the F ellipsoid problem). With a range cap the fixed-basis optimization in log-step variables is convex; we do not claim global orthogonal-box optimization complexity.

## 4. Unbounded failure of fixed Gram trace allocation for actual terminal error

Take r=2, u_1=e_1, u_2=e_2, weights w_1=1,w_2=k^(-4) for k=2^t. For every T, Hadamard determinant and AM-GM give
Σ_i w_i ||Te_i|| ≥ 2 sqrt(w_1 w_2 det T),
with equality for orthogonal columns and equal weighted lengths. Since T is SPD, the optimal T is diagonal. Fixed trace Gram likewise has diagonal T with w_i||Te_i||² equal. With common range L=k and total real/integer resolution budget B=8t, both continuous optimizers have positive integer bits and the same determinant:
F optimum bits (6t,2t), d=(2k^(-5),2k^(-1));
Gram trace optimum bits (5t,3t), d=(2k^(-4),2k^(-2)).
Both feasible, even when overflows are counted separately. The ratio of their F objectives (Gram over F) is (k+k^(-1))/2, unbounded.

This is not only an abstract comparison inventory. Use five actual sites in R⁴:
a_+=(1,0,-H,0), a_-=(-1,0,-H,0),
b_+=(0,1,H,0), b_-=(0,-1,H,0),
z=(0,0,0,3H/2), H=4.
Graph edges are both within-pair edges and the four spokes to z, all undirected. It is connected and strictly navigable for all ordered distinct site targets. For a source and target in the same pair, or when either is z, there is a direct edge. For distinct pairs the distance squared from a source to the target is 4H²+2 while via z it strictly decreases to (13/4)H²+1. This verifies every target row.

The actual Gaussian query lives on the affine plane q=(g_1,g_2,0,0). At either a start, the minimum score among pair/current plus hub is always a pair site: the best pair squared-score after dropping query norm is H²+1-2|g_1|≤H²+1, strictly smaller than the hub score 9H²/4. Same for b with g_2. The strict scalar greedy walk therefore terminates at the appropriate sign site in its own pair, with ties at zero resolved by strict stopping (null event). These formulas remain valid for any decoded real coordinates. Starting a_- with probability 1/(1+k^(-4)) and b_- with probability k^(-4)/(1+k^(-4)), independently of query and dithers, actual terminal error equals normalized weighted centered comparison risk, with hub rows deterministically dominated. The specified weight inventory concerns these actual relevant comparisons, not every formal adjacency pair.

For an axis aligned centered comparison and step d, E|E|=d/4, E|E|³=d³/32, so
φ0(d/4)(1-d²/48) ≤ p(d) ≤ φ0 d/4.
All four steps tend to zero for k→∞. Thus the actual unbounded-quantizer terminal-error ratio (Gram trace over the displayed F allocation) is asymptotic to (k+k^(-1))/2. In finite range L=k with exact overflow fallback both individual errors differ from infinite errors by at most 4exp(-k²/2), negligible compared with k^(-5). Integer budget and strictly all-pairs navigable stock therefore do not rescue the Gram trace allocation. This argument compares one trace-optimal choice against one valid better design; it does not claim that the F optimizer exactly minimizes true dither risk for every orientation.

## 5. Risk and zero-error review generally prefer different bases

Let r=2 and two equal-weight normalized directions u,v with acute angle θ∈(0,π/2). Under det(T)=D, Hadamard and AM-GM give
||Tu||+||Tv|| ≥ 2 sqrt(D sin θ).
Equality requires orthogonal equal-length images. In the orthogonal sum/difference bisectors e_+∥u+v,e_-∥u-v choose d_+/d_-=tan(θ/2), d_+d_-=D; this attains equality, hence is the unique F-optimal T. Its unequal eigenvalues make the basis itself unique up to signs and interchanging axes.

For the review objective choose an axis at angle φ from u, modulo π/2. Then A_1A_2=(|cos φ|+|cos(θ−φ)|)(|sin φ|+|sin(θ−φ)|). On 0≤φ≤θ this equals 2 sinθ cos²(φ−θ/2), whose minima are endpoints. On θ≤φ≤π/2 it equals 2 cos²(θ/2) sin(2φ−θ), again minimum at endpoints. Minimum is (1+cosθ)sinθ, strictly smaller than the bisector value 2sinθ. With optimal steps in each basis, the ratio of minimized G_1 at the F-optimal basis to the overall G_1 optimum is sqrt(2/(1+cosθ))=1/cos(θ/2)>1. The minimizing review axis aligns with a generator. At θ=π/2 F is spherical, so the distinct-basis assertion deliberately excludes that endpoint.

Rational control directions u=(4/5,3/5), v=(4/5,-3/5) have cosθ=7/25, sinθ=24/25. Use D=12 with steps 3,4 in either respective optimal basis. G_1 at the F optimum is 48/5, the review optimum 192/25, ratio 5/4. Common proportional shrinking of all steps retains the ratio and reaches the actual centered per-row first-order review regime. Thus minimizing a useful risk certificate and minimizing conservative exact-review frequency are geometrically different questions, even in dimension two. No claim that their respective objectives are exact global full-path losses.

## 6. Independent exact replay

The companion dither-replay JS has no stochastic Gaussian probability estimate. It independently computes E|E| for rational uniform-sum widths by (i) inclusion-exclusion truncated powers, (ii) dynamic piecewise-polynomial CDF convolution and exact integration using rational arithmetic. For S=sum of uniforms [0,l_j], M=sum l_j/2, E|S-M|=2 E[(M-S)_+]=2/( (k+1)! ∏l_j) Σ_{J⊂[k]}(-1)^|J|(M−Σ_{j∈J}l_j)_+^(k+1). The other route propagates the CDF polynomial on all endpoint intervals from the atom S=0, checking continuity and endpoints; its exact integral up to M gives the absolute moment. Test 168 nonzero-width banks, dimensions 1..7, 7,393 polynomial pieces, 504 exact variance/fourth/absolute moment inequalities. Discrete modular dither on aligned rational lattices tests 165,534 finite code/error values and 7,909 residue multiset identities (the continuous independence proof is analytical, not inferred from these grids). True geometry checks 20 ordered station-target rows and 900 exact terminal sign controls. Sixteen dyadic bit-allocation controls extend k=2..65,536 with exact budget, optimality identities, risk-proxy ratio and Taylor bound. Five rational two-direction controls verify the review/risk basis distinction. See data JSON output.

New theorem at this stage: determinant-constrained comparison-normal risk ellipsoid and fixed-range/subtractive-dither bounds, a true navigation family with unbounded actual terminal-risk loss of Gram-trace bit allocation, and a distinct worst-cell review zonotope. Bits here are scalar query resolution bits, not the monograph's earlier exact-distance query-call accounting. Later experiments should freeze distributions, graph, start law, quantizer, range and error/review metrics before choosing and evaluating a rotation. Real ANN data, beam/reranking policies, approximate covariance calibration, adaptively quantized observations and rigorous conditional review budgets remain separate.
