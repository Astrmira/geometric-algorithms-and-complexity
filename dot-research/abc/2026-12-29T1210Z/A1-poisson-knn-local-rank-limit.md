# A1 | First kNN precision scale: joint high-degree/high-dimensional local rank-change distribution

Completes the natural counterpart to the PPP bulk-retention curve and the previous uniform two-scale law. Same synthetic model of homogeneous Palm Poisson data with independent uniform-ball jitter of all site labels including source (or source fixed variant). The new statement describes the *integer-valued count of replaced labels*, not merely its order or probability, at the first precision scale. No claim about ANN recall or arbitrary data/quantizer laws.

Let R=(k/(λ v_d))^(1/d), take δ/R=a/(k sqrt(d)) for fixed a≥0, and let d,k→∞ along any joint sequence. The number of replaced old top-k labels D converges in distribution and expectation to D_a, defined by the following explicit marked Poisson rank model:
- two independent rate-one PPPs on (−∞,0) and (0,∞), and an additional distinguished point 0 on the left (“old selected”);
- add independent centered Gaussian shifts ξ of variance σ²=2a² to every point, including anchor 0. If source is fixed, σ²=a² instead;
- let b_m be the m-th largest shifted position among the left PPP plus anchor, and c_m the m-th smallest shifted position among the right PPP. Then D_a is the largest m≥1 for which c_m<b_m, or zero if none.
This rank crossing count is finite almost surely. The convergence includes Pr(D>0)→Pr(D_a>0). For a=0 this is identically zero.

For a moving source, small and large a in this limiting family satisfy
Pr(D_a>0)=sqrt(2/π) a+O(a²), E D_a=sqrt(2/π) a+O(a²) as a↓0,
D_a/a → 1/sqrt(π) in L¹ as a→∞.
For fixed source replace the small-a factor by 1/sqrt(π) and large-a factor by 1/sqrt(2π). The small-a derivative matches the prior fixed-k, fixed-d first-order formula in the sequential limit; the large-a slope matches the first derivative of the bulk-retention curve at zero. These are ordered limits of this local distribution, not a claimed simultaneous uniform asymptotic for a growing with d,k.

## 1. Local radius marks

As before rescale λv_d=1, R=k^(1/d), Δ=aR/(k sqrt(d)). The radial volumes T_i=r_i^d are the ordered arrival times of a rate-one PPP on the positive half-line, i.e. partial sums of iid unit exponentials. Center them at T_k, writing x_i=T_i−T_k. Exactly for every fixed number m<k of adjacent ranks, the backward gaps E_k,E_{k−1},... and forward gaps E_{k+1},... are mutually independent exponentials. In the local limit k→∞ these form the independent negative and positive one-sided Poisson processes centered at the anchor. The distance to the original left endpoint T_k→∞ in probability. Thus for any fixed window [−L,L] the point process converges to the two-sided model plus anchor; local counts are uniformly dominated by 1+Poisson(2L) in a natural backward/forward gap coupling. Also T_k/k→1 in probability by Gamma variance.

Each point of old radius r_i and direction U_i has jitter ΔV_i, with common source jitter ΔJ. For any fixed finite set of adjacent indices (equivalently eventually a fixed finite local window),
r_i/R→1, T_i/k→1.
When d→∞, the marks Z_i=sqrt(d) U_iᵀ(V_i−J) converge jointly to iid N(0,2) if source moves (N(0,1) if fixed). Indeed, conditional on J, the pairs U_i,V_i are independent across labels and of radial volumes. As in the bulk calculation, for any deterministic sequence j_d with ||j_d||→1, ||V_i−j_d||²→2 in probability and the sphere projection times sqrt(d)→N(0,1), hence the conditional law of each Z_i→N(0,2). J radius tends to one in probability; conditional characteristic functions converge to the same constants (use the deterministic-sequence criterion and boundedness), proving finite product-law convergence. With fixed source set j=0. Conditional directions/marks thus become independent Gaussian shifts despite the original common source movement.

The moved radius satisfies
\tilde r_i²=r_i²+2Δ r_i U_iᵀ(V_i−J)+Δ²||V_i−J||².
Set L_i=2Δ U_iᵀ(V_i−J)/r_i+Δ²||V_i−J||²/r_i². For a finite local set, L_i=O_p(1/(kd)) and d L_i=O_p(1/k). Expanding (1+L_i)^(d/2) via log around zero,
\tilde r_i^d−T_i = T_i (d/2)L_i + o_p(1)
= a (T_i/k)(R/r_i) Z_i + o_p(1).
For detail, d|L_i|²=O_p(1/(k²d)), squared exponent O_p(1/k²), and T_i=O_p(k); the quadratic jitter term T_i d Δ²/r_i²=O_p(1/k). All remainders vanish jointly without a relative d/k assumption. Hence the centered new local radial volumes converge to x_i+independent Gaussian shift of variance σ². For any fixed old-volume window, its truncated rank replacement count converges in distribution: restrict to a fixed m-neighbor block with failure probability tending to zero as m increases by exponential arrivals; within that block the limit has no tied shifted scores or point exactly at the window endpoints (for a>0; a=0 trivial). Sorting then gives convergence of the finite rank functional. Counts are dominated by the local Poisson count, so expectations also converge at this fixed window.

## 2. Tail localization, including convergence of expectations

A local mark limit alone does not permit sorting an infinite perturbed list. We prove a uniform localization statement using pair inversions and the dimension-uniform projection bound.

Condition on the old typical event T_k in [k/2,2k]. Its complement has probability O(exp(−c k)) by the Gamma Chernoff bound (e.g. mgf at ±1/2 or −1; E exp(tT_k)=(1−t)^(-k)). Write r=r_k; then R/2≤r≤2R. Any original insider radius r−g (g≥0, anchor g=0) and outsider radius r+h (h>0) can reverse their new order only if g+h≤4Δ by bounded displacement. For sufficiently large k, r≥16 sqrt(d) Δ, so both such radii are ≥r/2. The earlier uniform-jitter proof gives the conditional reversal tail for any fixed directions/positions
Pr(reverse) ≤ exp[-((sqrt(d)(g+h)/Δ−1/2)_+)²/12],
from uniform-ball subgaussian projection mgfs and second-order radial correction ≤8Δ²/r. This also bounds all pairs outside the possible shell since their reversal probability is zero.

For inside (other than anchor), conditional on r the radial point-intensity density is at most (k−1)d/r (conditional previous radial volumes uniform). Outside the intensity is d(r+h)^(d−1)≤d r^(d−1) exp(dh/r). Inner, outer original point processes are independent given r; jitter correlations do not hurt first moment of inversion indicators. With s=sqrt(d)g/Δ, v=sqrt(d)h/Δ, the inside and outside scaled intensity prefactors are at most 2a and 4a respectively:
(k−1)d/r · Δ/sqrt(d)≤2a,
d r^(d−1)·Δ/sqrt(d)= a (R/r)(T_k/k)≤4a.
For k≥32a, exp(dh/r)≤exp(v/16). Thus a bound for the expected number of reversed pairs from nonanchor insides and outside is a constant times
a² ∫_{s,v≥0} exp(v/16) exp[-((s+v−1/2)_+)²/12] ds dv.
The analogous anchor/outside bound is a one-dimensional integral with prefactor O(a). Both finite.

A far inversion is one involving a point with old centered volume |x_i|>L. For an inner point, T_k−(r−g)^d≤d r^(d−1)g≤4a s. Thus far implies s>L/(4a). For an exterior point with v≤B, the old volume gap satisfies
(r+h)^d−r^d ≤ T_k (exp(dh/r)−1) ≤2k(exp(2a B/k)−1)≤8aB
for k sufficiently large relative to fixed B. Choose B=L/(8a). Then a far exterior point implies v>B for large enough k. Consequently for fixed a>0 the expected number of far inversions conditional on the typical r event is bounded by the tails of the above integrable one- and two-dimensional integrals, tending to zero as L→∞ uniformly for all sufficiently large k,d. No reliance on a deterministic shell volume cutoff growing exponentially with dimension.

Let D_loc be the replacement count from just the old-volume window [−L,L], selecting from it as many smallest new labels as the number of old selected labels in it. For any finite list, define m-th smallest new outsider and m-th largest new old-insider. D is exactly the largest m for which the former is below the latter. Necessity follows because all genuinely gained labels are closer than every genuinely lost label; sufficiency follows since at least m mutually crossing inside/outside choices cannot fit without at least m replacements. Adding outside-window labels can only decrease the m-th outsider and increase the m-th largest insider, so D_loc≤D. If D full replaces labels, call its D gained and D lost labels. Every such gained label reverses relative to every lost label. Drop the far changed labels and keep equal-sized subsets of the remaining two groups. All their cross inequalities persist, so
0≤D−D_loc≤#far changed labels ≤2·(#far inversions).
(The last inequality is vacuous for D=0, and otherwise each far changed label has at least one opposite changed label and contributes to a far inversion.) In particular if no far inversion the counts match exactly. Off the typical event the difference at most k gives expectation o(1). On the typical event the uniform far-inversion tail bound above controls E|D−D_loc| arbitrarily small by increasing L.

In the limiting infinite marked PPP model there are also only finitely many cross inversions almost surely: expectation for nonanchor pairs is ∫∫ Pr(ξ'−ξ>s+t) dsdt finite by Gaussian tail, and the anchor adds ∫ Pr(ξ'−ξ>t)dt finite. Tail expected far inversions vanish as L increases. Hence D_a is well-defined and its truncated version differs by an expected amount tending to zero by the same rank argument. Combine with fixed-window distribution/expectation convergence in Section 1 and uniform far-tail approximation to obtain both D⇒D_a and E D→E D_a. Integer-valued convergence gives Pr(D>0)→Pr(D_a>0). This proves the joint limit rather than only a finite-dimensional heuristic.

## 3. Exact limiting distribution formulas

For a>0 write F and f for the centered Gaussian CDF and density of ξ with variance σ² (moving source σ=sqrt(2)a; fixed σ=a). Define
m_+(t)=E[(t−ξ)_+],   m_−(t)=E[(ξ−t)_+].
Independent marking/displacement of the two one-sided PPPs gives:
- number of right shifted scores ≤t is Poisson(m_+(t)), with intensity density F(t);
- number of left (nonanchor) shifted scores >t is Poisson(m_−(t)), with intensity density 1−F(t).
They are independent; the anchor contributes an independent Bernoulli(1−F(t)) to the second count. These claims follow by integrating the independent marking probabilities over x>0 and x<0 respectively; disjoint target intervals yield independent thinned/projected Poisson counts.

Let N_m be the m-th smallest right score and M_m the m-th largest left score including anchor. The density of N_m is
g_m(t)=e^(−m_+(t)) m_+(t)^(m−1) F(t)/(m−1)!.
Indeed its CDF is Pr(Poisson(m_+(t))≥m); differentiate using m_+'=F. M_m is independent of N_m, and its survival is
Pr(M_m>t)=Pr(Poisson(m_−(t))+Bernoulli(1−F(t))≥m).
Therefore the limiting count distribution has explicit one-dimensional integral
Pr(D_a≥m)=∫_R g_m(t) Pr(Poisson(m_−(t))+Bernoulli(1−F(t))≥m) dt.
This gives E D_a by summing positive integer tails. In particular
Pr(D_a=0)=∫_R exp(−E|t−ξ|) [f(t)+F(t)(1−F(t))] dt.
Proof: no change iff M_1<N_1, so average exp(−m_+(M_1)); the CDF of M_1 is F(t) exp(−m_−(t)), whose derivative is exp(−m_−)(f+F(1−F)); also m_++m_−=E|t−ξ|. At a=0 use D_a=0 directly. For evaluating this integral with σ>0, E|t−ξ|=2σ φ(t/σ)+t(2Φ(t/σ)−1) by the elementary Gaussian absolute moment. No simulation is needed for the theoretical limiting distribution.

## 4. Matching both ends of the local change curve

Small a (σ→0). The expected number of nonanchor inside/outside inversions is
∫_0∞∫_0∞ Pr(ξ'−ξ>s+t) ds dt = (1/2) E[(ξ'−ξ)_+²] = σ²/2
by Fubini and Gaussian symmetry (difference variance 2σ²). An anchor inversion occurs iff at least one right shifted point below the anchor ξ_0; conditional on it, that count is Poisson(m_+(ξ_0)). Its probability is E[1−exp(−m_+(ξ_0))]=E m_+(ξ_0)+O(E m_+(ξ_0)²)=σ/sqrt(π)+O(σ²), since difference of two iid N(0,σ²) has positive-part mean σ/sqrt(π) and by Jensen E m_+(ξ_0)²≤E[(ξ_0−ξ)_+²]=σ². If no nonanchor inversions then D_a is exactly the anchor-inversion indicator. More generally their difference in absolute value is at most the number of nonanchor inversions: nonanchor lost labels each have a reversed outsider and any inversion implies at least one replacement. Hence both Pr(change) and E D_a are σ/sqrt(π)+O(σ²), giving the stated small-a slope.

Large a (σ→∞). At threshold t=0, let A be the number of old selected labels shifted >0, B the number of old outsiders shifted ≤0. Independently A is Poisson(μ)+Bernoulli(1/2), B is Poisson(μ), μ=σ/sqrt(2π). For any finite threshold there is a deterministic bracket min(A,B)≤D_a≤max(A,B): all the high old-insiders reverse relative to all the low outsiders (lower), and the new rank cut must use at most the greater deficit/surplus (upper; or use m-th extremal crossing characterization). This extends to the finite-count tail sets of the limiting process. Consequently E|D_a−μ|≤2 sqrt(μ)+1, which divided by a gives D_a/a→ sqrt(1+source²)/sqrt(2π) in L¹. This is the correct link to the bulk law: moving source bulk replacement slope is 1/sqrt(π), fixed source 1/sqrt(2π). The first-order rare-change slope at tiny a differs by sqrt(2), exactly the noncommutation identified earlier. This proof does not establish a uniform overlap range for a that grows simultaneously with d,k.

## 5. Independent finite exact and synthetic controls

Companion replay enumerates all pertinent rank orders up to seven labels. It checks the extremal m-th inversion characterization (34,406 exact rank/k cases), localization D_loc≤D and D−D_loc≤2 far inversions, including exact agreement when no far inversion (428,110 old-window choices), and general score-threshold min/max bracket (270,414 exact thresholds). This is purely finite combinatorial verification.

Separate seeded floating synthetic traces sample the *limiting* independent negative/positive Poisson half-lines and anchor with Gaussian marks, truncated to old positions |x|≤L=16σ+30. Omitted-cross probability is bounded by expected far inversions ≤(4σ²+2σ²/L) exp(−L²/(4σ²)): use Gaussian reversal tail exp(−(s+t)²/(4σ²)), at most two integrals with s>L or t>L, and the anchor tail. Data stores the logarithm of this analytic tail expression to avoid floating underflow. 14 source/a settings, 5,000 draws each. Every sampled threshold bracket holds. No-change probability also numerically integrates the independent formula above (Simpson rule with a floating Gaussian CDF approximation); these numerical values are not certified intervals. E.g. moving source a=1 observed no-change .4116±.00696 (one empirical standard error) vs formula integral .41852, and mean D .6908; a=.03 mean D/a .8067 close to small-a limit .79788; a=8 mean D/a .5814 near large-a limit .56419. Analytical limits and tail-localization proofs do not rely on these simulations.

This closes an exact joint high-k/high-d integer replacement model at the first precision scale, complementary to the sharp bulk-retention curve at the second scale and the uniform all-scale order theorem. The local order model explicitly preserves common-source jitter through its variance, and its distribution is computable by one-dimensional integrals. Non-Poisson data, correlated shared quantizers and search traversal effects remain separate.
