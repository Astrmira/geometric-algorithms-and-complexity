# A1 | Shared-grid high-dimensional kNN limits: actual lattice counts, stochastic-rounding covariance and both precision scales

New A1 result after the independent scalar-dither universality theorem and the exact d=1 shared-grid counterexample. All labels use **one common randomly translated scalar grid**, not independent dithers. Their errors are dependent and the rounded PPP is a lattice-valued process with possible collisions. Nevertheless in the joint high-degree/high-dimensional limit at both relevant scales the actual rebuilt adjacency laws equal those of independent diffuse scalar dithers. This is a genuinely shared-grid theorem in the homogeneous Poisson model, not a general statement for fixed vector indices or real corpora. It also gives an auxiliary high-dimensional lattice-ball volume asymptotic by phase integration.

## 1. Definitions and main conclusions

Homogeneous PPP of intensity λ, distinguished Palm source at zero, v_d unit-ball volume, k≥1 and R=(k/(λ v_d))^(1/d). Give the entire corpus one independent random grid phase U=(U_l), U_l iid uniform [-1/2,1/2). Scalar nearest rounding with step h is applied to all data and source. Relative to the rounded source, a point x becomes
Q_h(x)=h round(x/h+U)
coordinatewise (source rounds to grid index zero in this representation). Ties in quantized distances use fixed independent continuous label ranks, and source label is excluded. D=number of old nearest-k labels replaced.

For fixed a≥0, along ANY sequences d→∞ and k→∞:
1. **Bulk scale h=a R/d:** D/k→2Φ(a/(2sqrt(6)))−1 in L¹.
2. **Local scale h=a R/(k d):** D converges in distribution and mean to the two-sided marked Poisson rank-crossing count from the earlier local-rank-limit package with iid Gaussian marks of variance σ²=a²/6. Thus exact tail/no-change integral, small-a slope a/sqrt(6π) and large-a D_a/a→1/sqrt(12π) follow from that model. Probability of any list change also converges.

These equal the earlier independent scalar dither limits at the same physical step h: total one-vector RMS h sqrt(d/12), and moving source gives relative projection variance factor 2. But this agreement is proven here under DEPENDENT common rounding; it does not follow from iid-uniform perturbations. For d=1 the earlier package computed a different infinitesimal coefficient and oscillating bulk slope. No finite-dimensional common-grid equivalence is asserted.

Additionally, for all d,k,h, there are absolute-constant **upper** bounds Pr(D>0)≤C min(1,d k h/R) and E D≤C min(k,d k h/R). A finite-parameter uniform matching lower bound for common-grid rounding is not claimed here; the sharp two joint limits are the stated asymptotic lower information.

## 2. Shared phase is conditionally zero-mean stochastic rounding, with explicit covariance

For a fixed true coordinate x, write x/h=m+f, m integer and f∈[0,1). Its relative rounding error divided by h is
B(f,U_l)=1{U_l≥1/2−f}−f.
Consequently conditional on x, B has mean zero, values −f and 1−f, variance f(1−f), range length one. Across *coordinates* the errors are independent conditional on the true point; across different labels at the same coordinate they are not. For fractions f,g of two true labels rounded with the same phase coordinate,
E[B(f,U_l) B(g,U_l)] = K(f,g)=min(f,g)−fg.
This exact conditional formula includes source motion relative to both other labels. It is not a product of independent scalar errors. Because B bounded absolutely by one, the full relative error e=Q_h(x)−x has ||e||≤h sqrt(d). All half-bin endpoint conventions are null in continuous phase draws.

## 3. Uniform high-dimensional fractional-coordinate averages

We need a genuine equidistribution statement, since fractional phases depend on the true point; replacing them with iid uniform marks is not sufficient. Let W be a uniform direction on S^(d−1), Z_l=sqrt(d) W_l. For any fixed m, the joint law of the first m scaled coordinates tends in **total variation** to iid standard normals. One proof uses its density
Γ(d/2)/[π^(m/2) Γ((d−m)/2) d^(m/2)] (1−||z||²/d)_+^((d−m−2)/2)
for d>m+2. By the gamma ratio and elementary exponential limit this tends pointwise to the standard Gaussian density; both densities integrate to one, so L¹ convergence follows (Scheffé or integrating the minima). Fixed-coordinate moments are uniformly bounded to any fixed order, by even sphere moments E Z_l^(2p)≤(2p−1)!! from the Gaussian polar representation. 

We will use this for up to four coordinates across independent sphere directions. Elementary periodic averaging: if P is bounded periodic on the unit rectangular torus, Riemann integrable (here continuous except a null set of period seams), and w(z) is a polynomial weight times standard Gaussian density, then
∫ w(z) P(frac(ω_i z_i)_i) dz → (∫ w)(∫_[0,1]^m P)
whenever min_i |ω_i|→∞. Approximate the integrable signed weight w by compact rectangular step functions in L¹, and partition each such rectangle into full periods and an edge remainder of vanishing volume. Thus the convergence holds uniformly once the minimum frequency is sufficiently large, with no rational-independence assumption on different frequencies; the variables of integration are distinct coordinates. For bounded functions, marginal total variation transfers this limit to Z. For polynomial-weighted functions, truncate and use uniform higher coordinate moments to control tails, including products by Cauchy. This is why ordinary weak convergence alone was not used for high-frequency frac.

Let f_l=frac(ω Z_l), g_l=frac(ω' Z'_l), where Z,Z' come from two independent sphere directions and both frequencies→∞. Write η(f)=f(1−f). The following converge in L² (or probability, which is enough):
d^(-1)Σ_l η(f_l) →1/6,
d^(-1)Σ_l Z_l² η(f_l) →1/6,
d^(-1)Σ_l Z_l Z'_l K(f_l,g_l) →0.
For the first two, expectation from one-coordinate marginal and periodic averaging equals in limit respectively ∫η=1/6 and E Gaussian² times that same mean. For the second moment of each average, diagonal terms divided by d vanish by uniform moments; distinct-coordinate terms tend to square of its mean via the two-coordinate TV/equidistribution with independent limiting Gaussians. For the last, one term's limiting expectation is E[G G']∫K=0; distinct-coordinate products again tend to zero using the joint law of two coordinates from each independent direction and periodic averaging in four variables. Uniform moments control tails. Frequencies can depend on radii independently of directions, provided their minimum diverges in probability; condition on the radii and use the above convergence uniformly above a deterministic frequency threshold. Also max_l|W_l|→0 in probability by EΣ W_l^4=3/(d+2). 

These statements supply the needed actual de-correlation of the shared grid across independent high-dimensional directions, not an assumption that errors at different labels are independent.

## 4. Joint conditional radial CLT

Scale R=1 temporarily. For x=rW with r→1 (including fixed radial r=1+t/d or uniform-ball random radii), step h depending on d with frequency ω=r/(h sqrt(d))→∞, fractional parts are frac(ω Z_l). The linear radial error normalized by h is WᵀB (or xᵀB when r→1). Conditional on x, sum independent zero-mean coordinate terms W_l B_l. Its variance Σ W_l² η(f_l)→1/6 by Section 3. For a second independent direction, conditional covariance Σ W_l W'_l K(f_l,g_l)→0. For any fixed finite number of independent directions and any fixed linear combination, diagonal variance tends to the corresponding sum times 1/6, off-diagonal covariances vanish. Maximum coordinate coefficient tends to zero for each direction; coordinate summands are uniformly bounded by that maximum times fixed combination coefficients. Conditional characteristic-function expansion (or the bounded triangular-array Lindeberg proof) gives convergence to independent centered Gaussians N(0,1/6). For an explicit remainder, for fixed characteristic argument the sum of third absolute moments is at most the largest summand bound times the sum of second moments, tending to zero. Conditional characteristic functions converge in probability to deterministic Gaussian ones, so this convergence is joint with any limiting radial variables (condition first on all true directions/radii). This addresses common phase shared across labels rather than treating them iid before the limit.

For bulk h=a/d fixed a>0, the score expansion uses
d xᵀe = a xᵀB → N(0,a²/6),
d||e||² = (a²/d)Σ B_l² → a²/6.
The latter conditional mean tends to a²/6 by the first fractional average; its conditional variance is at most a⁴/d. For finitely many labels each such squared term converges jointly to its constant. Write σ=a/sqrt(6). At fixed shell radial coordinate r=1+t/d, d(r²−1)→2t, so
d(||Q_h(x)||²−1) → 2t + 2σ Z + σ²,
with Z standard normal. The same coefficient holds at random radii with their own limiting t values and joint independent radial-normal fluctuations. a=0 is trivial, no rounding.

## 5. Actual lattice ball volume: no continuous displaced-PPP assumption

Rounded points can collide, and the quantized list is NOT a continuous PPP. We need the actual number of grid cells whose centers fall in the radius-R ball. With R=1, h=a/d, let
m_d = h^d #{n∈Z^d:||h n||≤1}/v_d.
We prove m_d→1 for fixed a>0. This also gives the exact-count auxiliary asymptotic #{n:||n||≤d/a}∼v_d(d/a)^d.

For any common phase U, the preimage {x:||Q_h(x)||≤1} consists of all grid cells of volume h^d whose relative center index is admissible; its volume is independent of phase and equals v_d m_d. Average over phase and integrate in polar coordinates:
m_d = ∫_{−d}^∞ (1+t/d)^(d−1) · Pr_{W,U}(||Q_h((1+t/d)W)||≤1) dt.
For each fixed t the pointwise probability tends by Section 4 to Pr(t+σ Z+σ²/2≤0). We need a tail bound to exchange integral and limit. For t≥0, r=1+t/d≥1. The in-ball event forces xᵀe≤−(r²−1)/2, because ||e||²≥0. Conditional on fixed x, x_l e_l independent centered with range length h|x_l|. Hoeffding gives
Pr(inside | x) ≤ exp(−(r²−1)²/(2h² r²)) ≤ exp(−t²/(2a²)),
where (r²−1)/r≥r−1=t/d. This follows also from the usual bounded-variable exponential moment proof of Hoeffding. The radial factor for positive t is ≤e^t. For negative t≥−d, the radial factor is ≤e^(t/2) at d≥2 and probability ≤1. Extend integrand by zero for t<−d. These are integrable domination independently of d. Thus
lim m_d = ∫_R e^t Pr(t+σ Z+σ²/2≤0) dt
= E exp(−σ Z−σ²/2)=1
by Tonelli and normal moment generating function. This proof controls lattice volume without falsely identifying the quantized process as a homogeneous continuous Poisson process.

The same integral restricted to t≤0 is the average overlap probability of an original uniform ball point with the quantized radius-one ball. It tends to E exp[−(σ Z+σ²/2)_+]=2Φ(−σ/2), by splitting the normal integral as in the earlier bulk lemma.

## 6. Bulk actual kNN replacement fraction

Let A be labels in old deterministic radius R, B labels whose rounded distance relative to rounded source is ≤R. K,A are nested in exact distance order; K',B are nested in quantized-distance order including fixed random priority ties. Thus
||K∩K'|−|A∩B||≤||A|−k|+||B|−k|.
Conditional on common phase (and rescale R=1, λ v_d=k), |A| is Poisson(k), |B| is Poisson(k m_d), not continuous-displacement PPP count. Their conditional law follows directly from the original PPP counts of their geometric preimages. The overlap count |A∩B| is Poisson(k h_d(U)), h_d(U)=Pr_{X uniform unit ball}(||Q_h(X)||≤1 | U). These counts can be dependent; their individual first/second moments suffice. Consequently
E |D/k−(1−h_d(U))| ≤ (2+sqrt(m_d))/sqrt(k)+|m_d−1|.
The previous section gives m_d→1 and E h_d(U)→2Φ(−σ/2).

To get the actual retention fraction, not only its mean, take two independent old uniform-ball points X,Y rounded using SAME phase U. Their radial coordinates satisfy d(||X||²−1)→−2T, d(||Y||²−1)→−2T' with independent T,T'~Exp(1) (uniform ball radius B^(1/d)). The joint conditional CLT of Section 4 and the squared-error constants yield independent limiting overlap events −2T+2σZ+σ²≤0 and −2T'+2σZ'+σ²≤0. Boundaries have probability zero. Thus E h_d(U)², which is the joint overlap probability, tends to [2Φ(−σ/2)]². This proves conditional overlap concentration h_d(U)→2Φ(−σ/2) in L², despite common phase. Together with the finite-k bound and m_d→1, along any joint k,d→∞ we obtain D/k→1−2Φ(−σ/2), in L¹, σ=a/sqrt(6). Endpoint ties in the quantized radius selection cannot invalidate nesting; coincident labels remain separate labels with fixed priority.

## 7. Local first critical scale and full count limit

In λv_d=1 units set R=k^(1/d), h=aR/(kd), fixed a>0. Let original radial volumes T_i=r_i^d centered at T_k. Local old points converge to independent rate-one negative/positive Poisson processes plus anchor, as previously proved via independent exponential gaps. On any finite local block of adjacent ranks, T_i/k→1 and r_i/R→1. Frequencies r_i/(h sqrt(d))→∞; Section 4's conditional joint CLT gives U_iᵀB_i→iid N(0,1/6) across these labels, independent of local old radial gaps. The phase is shared but cross covariance vanishes by the proved fraction-direction average.

For e_i=h B_i, ||e_i||²≤dh². New radius squared r_i²+2h r_i U_iᵀB_i+h²||B_i||². The same log expansion as in the previous local-rank theorem yields
\tilde r_i^d−r_i^d = T_i (d h/r_i) U_iᵀB_i + o_p(1)
→ iid centered normal shifts with variance a²/6.
Indeed U_iᵀB_i=O_p(1), h/r_i=O(1/(kd)) and ||B_i||²≤d. Put L_i=2h U_iᵀB_i/r_i+h²||B_i||²/r_i²=O_p(1/(kd)). The quadratic jitter term in T_i(d/2)L_i is at most T_i d²h²/(2r_i²)=O_p(1/k). Also dL_i=O_p(1/k), d L_i²=O_p(1/(k²d)), so logarithm/exponential expansion leaves the displayed linear term with o_p(1) remainder. The limiting shifts independent of the old local gaps are continuous, hence any finite-local-block quantized score ties have probability tending to zero. The finite-block crossing counts converge just as before.

We still need uniform far-localization, especially since actual deterministic bounds involve h sqrt(d) and grid ties could occur. Given two true points x=r_i U_i and y=r_j W_i, the radial linear error difference U_iᵀe_i−W_iᵀe_j is a sum over independent phase coordinates, each centered and of range length ≤h(|U_{il}|+|W_{il}|). Hoeffding with sum of squared ranges ≤4h² yields
Pr(radial-linear-difference ≥ h b | true points)≤exp(−b²/2), b≥0.
The signs fit whichever inside/outside pair is under consideration. The errors are not presumed independent across points. In particular even perfect score ties are included by the weak reversal necessary condition.

On typical old kth r^d∈[k/2,2k], r comparable to R; for large k, any pair reversal can only involve old gap g+h_gap≤2 h sqrt(d) by error norm bound, hence both radii≥r/2. The nonnegative radial correction after linear projection is ≤||e||²/r_i≤d h²/r_i by the elementary norm identity used earlier, since r_i≥2 h sqrt(d). For a crossing or tie-preference between old insider and outsider, conditional on their true positions the old gap g+h_gap satisfies a tail
Pr(reverse preference) ≤ exp[-(( (g+h_gap)/h −1 )_+)²/2]
for all sufficiently large k (because correction/h≤C d h/r=O(a/k)); outside possible shell it is zero. 
Now integrate pair inversions conditional on r. Inside density at most (k−1)d/r, outside intensity d(r+h_gap)^(d−1). Scale gaps by h. Their prefactors (k−1)d h/r and d r^(d−1)h are O(a); outside growth ≤ exp(d h ·v/r)=exp(O(a/k)v). Thus exactly the previous local-rank localization argument applies with h replacing Δ/sqrt(d), Gaussian tail above replacing the iid-ball tail, and a changed absolute constant. For clarity, if inside volume offset >L, its scaled gap >L/(C a) since r^d−(r−g)^d≤d r^(d−1)g. For old outside volume >L, whenever scaled gap v≤L/(C'a) with fixed L, large k gives (r+h_gap)^d−r^d≤r^d(exp(d h v/r)−1)≤L, contradiction with appropriate absolute C'. Hence expected far cross inversions are bounded by tails of integrable one- and double-sided Gaussian-gap integrals and vanish as L→∞ uniformly for large k,d. The exceptional r^d event has Gamma exponential tail, so k times its probability tends to zero. This argument counts total-order inversions including priority ties; if a far label is actually lost or gained there is at least one far crossing, and D−D_loc≤2 far inversions still holds. Therefore localization in expectation and distribution follows precisely as in the earlier local-rank proof. The limiting marked Poisson crossing count with σ=a/sqrt(6) has all the earlier one-dimensional tail integrals. This avoids an unjustified finite-window assertion about an infinite rounded lattice list.

## 8. Additional uniform upper for common grid (all scales)

The moved-old-kth-label threshold argument is deterministic for total order (including priority ties): D≤max(I,O), where I counts old insiders ordered after moved kth and O outsiders ordered before it. With the conditional Hoeffding linear bound above, choose good r≥16 d h (in particular r≫h sqrt(d)), so the correction/h≤1/8 and outside growth factor exp(d h ·v/r)≤exp(v/16). Integrate reversal probabilities for I and O as above, now at arbitrary h, on good r to get E[D|r]≤C d h[(k−1)/r+r^(d−1)]. Bad r contributes at most k·Pr(r<16 d h)≤16 k d h E(1/r), with the uniform negative Gamma moment bound from the previous theorem (d=k=1 use bounded shell directly). Jensen for E r^(d−1) then gives E D≤C d k h/R. Cap by k and probability by 1. This is only an upper when simultaneously varying d,k,h beyond the sharp local and bulk limits; a uniform matching constant lower for common rounding is a separate question.

## 9. Independent arithmetic controls and clearly marked synthetic traces

Companion replay verifies the conditional Bernoulli fraction means, variances and common-phase covariance min(f,g)−fg by exact piecewise-interval integration for rational fraction grids: 6,780 rational identities, 3,886 phase pieces. Independent integer DP counts full standard-lattice ball points N_d(L) for 20 (d,a) choices up to d=64, L=d/a integer; 5 small (d≤4) exact brute-force checks. Ratio N/(v_d L^d) is displayed using floating π, not a certified rational volume. For d=64 the ratios a=1,2,4 are approximately 1.00391,1.01570,1.06376, compatible with proved limit but not its proof.

Separately, seeded floating direct shared-grid overlap simulations: d=8,16,32,64,128 and a=.5,1,2,4, 4,000 phases each; two independent true uniform-ball labels rounded using same phase, actual coordinate rounding evaluated. Checks report observed retention, simultaneous overlap covariance, empirical radial covariance and squared error drift; e.g. d128,a=1 target .83826, observed .84525/.83775, paired covariance .00114, squared error drift .16669 vs 1/6. Additional actual finite first-scale PPP rank simulations on 5 (d,k) choices and a=.5,1,2 (220 each), using one common phase for all vectors, nearest integer-distance ordering with independent priority ties and deterministic bounded-error outsider cutoff old r+2h sqrt(d). Counts include actual rank-cutoff tie frequencies. These are explicit finite numerical experiments, not certified probabilities. High-dimensional marginal, conditional CLT, phase-volume integral and inversion-localization proofs above are independent.

Scope: this closes the two sharp joint high-d,k limits for the concrete common-grid nearest rounding in isotropic PPP, despite its different d=1 behavior and actual lattice-valued output. Anisotropic common grids with diffuse nonuniform precision, arbitrary fixed learned embeddings, real graph policies and deterministic nonrandom grid alignment are other questions. No new claim about universal search runtime or arbitrary corpus quantization follows.
