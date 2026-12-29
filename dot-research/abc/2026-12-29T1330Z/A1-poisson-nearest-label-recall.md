# A1 | True nearest-label recall after high-dimensional quantization: marked Poisson multiplicative limit and exact curve

This closes a synthetic **actual retrieval accuracy** question distinct from kNN adjacency overlap and original exact greedy progress. It connects independent data/query perturbation to the true nearest label from the unperturbed dataset. When rebuilt greedy graphs are in the previously proved supercritical degree regime, this is the actual greedy output recall relative to the original true nearest. Model: homogeneous isotropic Poisson data, independent position-independent bounded perturbation marks with relative norm concentration (including independent diffuse scalar subtractive dither, or iid isotropic ball jitter). A single COMMON-grid quantizer is not covered by this displaced-Poisson proof; that would require separate joint mark/local rank analysis.

Let q external fixed query, PPP intensity λ, v_d unit-ball volume, ℓ=(λv_d)^(-1/d) the true nearest-radius scale. Each original point p_i moves by δ V_i, query moves by δ J (possibly fixed J=0), preserving labels; V_i iid independent of J and of positions, ||V_i||,||J||≤C absolute. Assume relative norm ||V−J||→ρ (deterministic finite nonnegative) in probability as d→∞. Take δ=aℓ/sqrt(d) for fixed a≥0. Put σ=aρ. With original radial volume T_i=λv_d||p_i−q||^d, the original query's ranked labels correspond to rate-one Poisson arrival times. Let T'_i be the perturbed radial volumes about the perturbed query. Then the joint local ordered-label competition converges to the marked Poisson model
T_i original rate-one PPP on positive line,
T'_i=T_i W_i with W_i=e^(σ Z_i+σ²/2), Z_i iid N(0,1), independent of original times.
Both original and moved marginal volume processes in the limit are rate-one (E W^(-1)=1). We prove tail localization, so this is a limit for top-L labels, not only any finite original label list.

**Nearest-label retention curve:** probability that the original nearest label is still the nearest after independent perturbation tends to
r(σ)=E_{Z~N(0,1)} [1 / { Φ(−Z) + e^(σ Z+σ²/2) Φ(Z+σ) } ].
At σ=0 set r=1. It decreases strictly with σ>0. Small and large perturbation limits of the curve:
1−r(σ) = σ/sqrt(π)+O(σ²) as σ↓0,
r(σ) ∼ π φ(σ/2)/σ as σ→∞.
For uniform-ball errors with moving query ρ=sqrt(2), fixed query ρ=1; same values for independent diffuse scalar dithers with δ=total RMS displacement. Thus this is a density-scaled exact synthetic recall curve, not an adjacency-proxy error bar. Limits in σ are taken after the fixed-a relative-norm high-dimensional limit, not simultaneous unproved regimes.

## 1. Marked multiplicative radial limit and tail localization

Scale query to origin and ℓ=1 (λv_d=1), δ=a/sqrt(d). For any fixed finite number of original-ranked labels, radii r_i=T_i^(1/d)→1 in probability, independent uniform directions U_i. Marks relative to query M_i=V_i−J have bounded length and relative norm→ρ. Conditional on all marks, the direction projection sqrt(d) U_iᵀ M_i converges jointly to iid N(0,ρ²): each direction independent, projection has law ||M_i|| times scaled first sphere coordinate, converging to standard normal; finitely many norms jointly concentrate. Conditional characteristic functions converge to deterministic limiting ones, giving independence from radial volumes. The radial score expansion is now different from the local kNN degree-scale limit because there is no k in denominator:
\tilde r_i²/r_i² =1+ [2a/(r_i sqrt(d))] U_iᵀ M_i + [a²/(d r_i²)]||M_i||².
The bracket increment is O_p(1/d) for fixed labels. Thus
ln(\tilde r_i^d/r_i^d) = a r_i^(-1) sqrt(d) U_iᵀM_i+(a²/(2r_i²))||M_i||²+o_p(1)
→ σ Z_i+σ²/2 
using log expansion (d times squared increment=o_p(1)). Exponentiation proves finite-label marked convergence. This differs from the **additive** local rank-scale marks of the kNN adjacency theorem; using the latter for nearest external query would miss the multiplicative volume effect.

For arbitrary far original labels, we prove they cannot enter the finite-nearest competition with appreciable probability. Fix K≥1 and old volume t≥K. If new volume≤K then new radius≤K^(1/d) and r=t^(1/d)≥K^(1/d). Bounded relative marks imply r≤K^(1/d)+2Ca/sqrt(d), so log(t/K)≤2Ca sqrt(d) (using log(1+x)≤x). Outside that range the event is impossible. For candidates in it, put s=log(t/K)≥0; squared-distance inequality with nonnegative error norm term gives
sqrt(d) UᵀM ≤ −(d r/(2a))(1−exp(−2s/d)) ≤ −c s/a
for sufficiently large d (s/d≤1, r≥1, fixed a>0; use lower bound 1−e^(−2z)≥c z on [0,1]). Conditional on marks, projection of a uniform direction has the subgaussian moment bound from the dimension-uniform jitter proof: with ||M||≤2C, probability ≤exp(−c' s²/(a² C²)). Thus uniformly for large d the expected number of labels of old volume t>M entering new volume≤K is bounded by
∫_M∞ exp(−c' [ln(t/K)]²/(a² C²)) dt,
which tends to zero as M→∞ (for fixed a,C,K). This is an actual tail localization despite the bounded physical displacement allowing a potentially exponentially large radial-volume shift.

For fixed L, both original and perturbed L-th nearest volumes have Gamma(L,1) marginals: independent point displacement maps a homogeneous PPP to itself, conditional on query jitter (see standard displacement theorem and the prior PPP proof). Hence choose K large to make new volume cutoff >K negligible. Then pick M large for old outside entrants. Inside original t≤M there are Poisson(M) labels, a tight finite count; finite-rank marked convergence applies and ties are null in the limiting marks (σ=0 just preserves old order). This proves actual top-L original and new label overlap converges in distribution; it is bounded by L so also in mean. The limiting marked process itself has the same localization: expected count of marked volume below K from T>M equals E[(K/W−M)_+]→0 since E W^(−1)=1. The tail argument is analytical and independent of any finite corpus experiment. a=0 trivially unchanged.

## 2. Exact recall integrals in the lognormal marked PPP

The marked process on (t,w) has intensity dt times law(W). Mapping to t w yields homogeneous rate-one marginal by ∫ P(tW in S)dt = |S| E W^(-1)=|S|. For old volume t and mark w, the two sets of *other* labels ahead of it are {s<t} and {s W'<t w}. Their mean counts are t and t w respectively, and joint intersection mean
t B(w),  B(w)=E[min(1,w/W')].
Indeed for a fixed W' this intersection is original time in interval [0,t min(1,w/W')]; independent mark integration gives the formula. Thus old-only, new-only and shared preceding counts are independent Poisson variables with rates t A,t D,t B, where A=1−B, D=w−B, both nonnegative. Candidate lies in both old and new top-L iff shared count i plus either respective exclusive count j,k is ≤L−1.

By Campbell/Mecke first moment for the marked PPP, expected common-label count is integral over a candidate t,w of this event probability, with the other labels still independent PPP. Integrate t explicitly using gamma integral. The limiting expected common count is
E_W Σ_{i=0}^{L−1} Σ_{j=0}^{L−1−i} Σ_{k=0}^{L−1−i}
  [(i+j+k)!/(i!j!k!)] · B^i A^j D^k / (1+w−B)^(i+j+k+1).
Divide by L for expected recall@L. This formula is nonnegative and finite because it counts at most L original labels, even if individual mark integration tails are long; no interchange of signed sums is involved. Standard Campbell/Mecke and displacement facts referenced in the earlier PPP adjacency proof (Last–Penrose author copy https://stoch.math.kit.edu/img/Last/lastpenrose2017.pdf). The new formula follows from the explicit three-way Poisson split.

For L=1 the expression simplifies to E_W [1/(1+w−B(w))]. Equivalently conditional on old nearest arrival T_1 (unit exponential) and W=w, outsider arrivals s>T_1 whose moved time beats T_1 w have mean T_1 E[(w/W'−1)_+]=T_1(w−B(w)), giving survival exp(−T_1(w−B)); integrate exponential T_1. This is a second direct derivation.

Let W=e^(σZ+σ²/2). Then, writing z=(ln w−σ²/2)/σ,
B(w)= Pr(W'≤w)+w E[W'^(−1) 1{W'>w}]
= Φ(z)+w Φ(−z−σ),
because e^(−σZ'−σ²/2) times standard normal density is exactly the density shifted by −σ. If w comes from W then z=Z. Thus 1+w−B=Φ(−Z)+w Φ(Z+σ), giving the printed recall curve. At zero σ all marks equal one, top-L overlap is exact. For σ>0 couple W(σ)=e^(σZ+σ²/2) with fixed Z. Then A_*(Z,σ)=w−B(w)=E[(e^(σ(Z−Z'))−1)_+ |Z] increases strictly in σ at every finite Z (positive set Z'<Z), proving strict decrease of nearest retention. More generally overlap count for finite L is almost surely nonincreasing under this coupling: each order reversal of an earlier original time and later original time, once present, persists as σ increases because their log ratio is original log time difference plus σ times fixed Z difference (common drift cancels). If D labels were lost, every gained outside label is ahead of every lost inside label; these pair inversions persist, so at least those D labels-worth of replacements remain necessary by the min-count argument. This monotonicity is a property of this lognormal limit coupling, not a claim about arbitrary deterministic quantizer resolution sequences.

## 3. Analytic end regimes of the nearest recall curve

Small σ: conditional A_*(Z,σ)=E[(e^(σ(Z−Z'))−1)_+|Z]. For real x, difference between (e^(σx)−1)_+ and σ x_+ bounded by (σ² x²/2)e^(σ|x|). Gaussian difference Z−Z'~N(0,2) has finite such moments uniformly for small σ. Therefore E A_* = σ E[(Z−Z')_+] + O(σ²)=σ/sqrt(π)+O(σ²). Jensen gives E A_*²≤E[(e^(σ(Z−Z'))−1)_+²]=O(σ²) by the same exponential-moment bound. Since 1−r=E[A_*/(1+A_*)]=E A_*−E[A_*²/(1+A_*)], the small-noise coefficient follows.

Large σ: in the integral defining r set Z=−σ/2+y/σ, then w=e^y, φ(Z)=φ(σ/2) exp(y/2−y²/(2σ²)). The denominator Φ(−Z)+e^y Φ(Z+σ)→1+e^y for fixed y. For y≤0 the first term is at least 1/2, giving bound 2e^(y/2) on the normalized integrand; for y≥0 the second is at least e^y/2, giving bound 2e^(−y/2). Both integrable independent of σ. Thus dominated convergence gives
lim_{σ→∞} σ r(σ)/φ(σ/2)
=∫_R e^(y/2)/(1+e^y)dy =π,
the last integral by t=e^y and then t=u². These sharp curve regimes are ordered after the high-dimensional model limit; no uniform simultaneous δ,d remainder claimed.

## 4. Actual greedy retrieval, supercritical rebuilt kNN

Now take graph degree k_d with ln k_d/d→α>(ln2)/2 and fix C>e^(-α). Form exact directed kNN graph on original data and on all independently displaced data, preserving labels, and use original and displaced external query respectively. Both point processes are individually homogeneous PPP; the displaced one is homogeneous conditional on query jitter, which is independent of displacements/data. Therefore the previously proven supercritical all-entry greedy theorem applies to both (no need for their graph events to be independent). With probability→1 both greedy searches find their respective **true nearest label** in O(1) moves from every source originally within C R: after perturbation the corresponding entry lies within (C+o(1))R of moved query, since δ/R=a/(sqrt(d) k^(1/d))→0 and all marks bounded; use any fixed enlarged C in the displaced theorem. This also proves graph rebuild allowed in this specific independent-displacement stochastic model; no direct fixed-graph perturbation stability is assumed.

Hence original-output label equals original nearest and perturbed-output label equals perturbed nearest, except negligible failure probability. Actual perturbed greedy recall@1 relative to the true ORIGINAL nearest label therefore converges to r(aρ), not merely to a surrogate adjacency-change count. The old and new graph's marginal navigation success does not ensure unchanged label, as the explicit curve shows. The limiting k threshold plus quantization accuracy can now be kept distinct. This proof does not imply greedy returns a top-L list (only nearest); the top-L overlap formula above is the actual exact order-set overlap, relevant to reranking or other methods but not a claimed output of scalar descent.

For β critical window or subcritical α, graph success may also fail; the joint old/perturbed local ER graph and marked competition must be studied instead of simply multiplying independent success probabilities. Common-grid rounding is another different case because the displaced process is lattice-valued rather than continuous PPP. Real data, clipped finite encodings and fixed-index (not rebuilt) traversal remain distinct.

## 5. Independent exact and numerical controls

Companion replay uses 24 rational finite multiplier laws, normalized to E W^(-1)=1. For each candidate w and L≤9 it checks the three-Poisson gamma finite sum independently against a finite-state expected occupation time calculation: a superposed Poisson process with event types old-only A, new-only D, both B, and expected time to hit either count L from state (i,j). Recurrence E time=(1+A E_{i+1,j}+D E_{i,j+1}+B E_{i+1,j+1})/(A+D+B), zero at threshold, yields exact rational same answer. 756 such independent identities, 84 exact nearest denominator checks, 8,250 exact finite sorting comparisons for monotone overlap under increasing positive rank-multiplier exponent. These exercise the limiting count formula independent of any Gaussian approximation.

Separate floating one-dimensional normal integrals and seeded conditional Bernoulli simulations report nearest recall curve at σ=.01,.03,.1,.5,1,2,4,8 (24,000 draws each). These are approximate numeric evaluations, not certified integrals. Example σ=.01 loss/σ≈.56310 near analytical 1/sqrt(π)=.56419; σ=1 recall≈.53868, σ=2≈.25545, σ=8≈.00004911 vs large-σ asymptotic .00005256. The relative tail at very large σ has rare-event Monte Carlo variance, so quadrature/analytic limit are distinct from empirical fluctuations.

New result: exact high-dimensional nearest/top-L label retention curve for independent diffuse perturbations of Poisson data, its analytic small/large noise constants and an actual supercritical greedy-recall corollary for the rebuilt graph. This links query accuracy, graph correctness and precision under one clear stochastic model without conflating them.
