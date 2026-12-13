# Blind degree histories need linearly many predetermined bins in B3

## Scope

Use the original B3 fixed-count with-replacement draws of unordered **distinct** vertices at \(p=13/25\) and \(m/n\to c>0\), in particular \(c=4\). The hidden labels are iid Bernoulli p conditional on nonempty. Given labels, triple weight is \(f=(0,25/13,25/169,3925/2197)\) by high count. Null draws uniform triples with the same count. Supply the full labeled degree vector in each of \(B=o(n)\) predetermined ordered-slot bins of comparable sizes \(m_j\asymp n/B\), but **do not supply any hidden labels**. Every incident draw counts toward the degree even when the same unordered triple appears in two slots.

**Result.** In this original distinct-within-draw model, the joint degree-history marginal under planting and null has TV \(o(1)\), and any estimator using this history has vanishing centered label overlap in mean square. Thus blind degree-history inference needs at least linear order of comparable predetermined bins for a fixed nonvanishing detection advantage. At density four this oracle access-resolution order is tight for unbounded computation: one bin per draw reveals the entire multiset, and prior exhaustive fitting succeeds. This is not a computational lower bound for algorithms using raw incidences, codegrees or content-dependent binning. It goes beyond the companion **joint labels+history** obstruction at \(B=o(\sqrt n)\); no closeness to null jointly with labels is asserted here, and the degree-history detector given actual labels can in principle work much earlier.

## 1. Exact blind likelihood coefficients after forgetting all grouping within a bin

First allow iid ordered vertex positions inside triples. Keep the true fixed number of draws and same triple tilt. We will transfer back to distinctness below. Condition only analytically on typical hidden empirical \(\theta_\sigma\) with \(|\delta_\sigma|=|\theta_\sigma-p|\le C\sqrt{\log n/n}\); this event changes the actual joint model by \(o(1)\). Use the empirical-mean-zero unit-variance coordinate array
\[
 u_\sigma(i)=(\sigma_i-\theta_\sigma)/\sqrt{\theta_\sigma(1-\theta_\sigma)}.
\]
The original one-triple tilt is \(1+\prod[(\sigma_i-p)/p]\). Writing \(\nu_\sigma=\delta_\sigma/p\), \(\alpha_\sigma=\sqrt{\theta_\sigma(1-\theta_\sigma)}/p\), its analytically normalized form for iid ordered endpoints is
\[
  1+b_1\sum_i u_i+b_2\sum_{i<j}u_i u_j+b_3u_1u_2u_3,\quad
 (b_1,b_2,b_3)=
 (\alpha_\sigma\nu_\sigma^2,\alpha_\sigma^2\nu_\sigma,\alpha_\sigma^3)/(1+\nu_\sigma^3).
\]
For a bin of M draws, define
\[
  c_{\sigma,k}=[z^k](1+3b_1z+3b_2 z^2+b_3 z^3)^M .
\]
The exact bin degree-history likelihood for fixed \(\sigma\) equals
\[
 L_{\sigma,M}=\sum_{k=0}^{3M}c_{\sigma,k}
  \frac{e_k(u_\sigma(V_1),\dots,u_\sigma(V_{3M}))}{\binom{3M}{k}}.
\]
Indeed under the null each possible ordering of the supplied endpoint-ID multiset is uniform, and symmetrizing \(\prod_{e=1}^M f_\sigma(e)\) replaces every monomial on k positions by the average over k-subsets. The coefficient counts exactly the choices of subset positions in each triple. This argument observes no hidden labels on the algorithm side.

For two fixed labelings, let \(\rho=n^{-1}\sum_i u_\sigma(i)u_\tau(i)\). Under the auxiliary iid null, different endpoint-index subsets in the two symmetric sums have a lone mean-zero factor; identical subsets contribute \(\rho^k\). Thus the exact cross moment is
\[
 \mathbb E_Q[L_{\sigma,M}L_{\tau,M}]
 =\sum_{k=0}^{3M}\frac{c_{\sigma,k}c_{\tau,k}\rho^k}{\binom{3M}{k}}.
 \tag{1}
\]
Cauchy–Schwarz bounds (1) by the geometric mean of the two nonnegative sums \(N_{\sigma,M}(|\rho|)\), where
\(N_{\sigma,M}(z)=\sum_k c_{\sigma,k}^2 z^k/\binom{3M}{k}\).
Here likelihoods are bin scores with many matched terms, not independent raw triple scores after shuffling.

## 2. Uniform bin norm and entropy beating all nonnegligible overlaps

For fixed empirical fraction \(\theta=\theta_\sigma\), compare to the pure centered kernel \(f_\theta=1+\theta^{-3}\prod(\sigma_i-\theta)\), already normalized under iid positions. It shares the **exact zero all-low** support point with \(f_p\). The three positive type weights are uniformly bounded away from zero near p; by analyticity the true normalized weight is ≤\(1+C|\delta_\sigma|\) times this pure weight, uniformly on all types. This inequality also holds for all emitted degree vectors after symmetrization, with factor \(\exp(CM|\delta_\sigma|)\). In the recentered pure bin norm only \(k=3l\) occurs, with coefficient \(\binom M l\beta_\theta^l\), \(\beta_\theta=((1-\theta)/\theta)^{3/2}\le\beta_*<1\) on the typical-label window. By \(\binom{3M}{3l}\ge\binom M l^3\), the pure \(N(1)\) is bounded by
\(\sum_{l=0}^M \beta_*^{2l}/\binom M l\le (1-\beta_*^2)^{-1}\).
Since \(N_{\sigma,M}(1)=\mathbb E_Q L_{\sigma,M}^2\), the original normalized bin norm satisfies
\[
 N_{\sigma,M}(1)\le C\exp(CM|\delta_\sigma|).
 \tag{2}
\]
It is important that this is a norm control, not merely a local Gaussian approximation.

Explicitly separate the first two terms: \(c_1=3M b_1\) and \(c_2=3M b_2+\binom M2(3b_1)^2\). For \(x=|\rho|\le1\), bound all k≥3 by \(x^3 N(1)\). Equations (1)–(2) and \(1+u\le e^u\) then bound the full B-bin cross moment by
\[
 \exp\{U_1 x+U_2 x^2+U_3 x^3\},
\]
uniformly in typical \(\sigma,\tau\), where with \(\Delta=C\sqrt{\log n/n}\),
\[
 U_1=O(n\Delta^4),\quad
 U_2=O(B\Delta^2+n^2\Delta^8),\quad
 U_3=O\!\left(B\exp(C' (n/B)\Delta)\right).
\]
For \(\sqrt n\lesssim B=o(n)\), \(U_3=o(n)\): between order \(\sqrt n\) and \(n^{3/4}\) the exponential is \(n^{o(1)}\), and above \(n^{3/4}\) it tends uniformly to one. If B is smaller, refine each fixed bin into near-equal sub-bins to make a total of order \(\sqrt n\); the given degree vectors are deterministic sums of the finer ones, so data processing gives the same conclusion. No extra observations are assumed for the estimator.

Independent prior labels with their sizes fixed have hypergeometric intersection. On typical sizes, Hoeffding for sampling without replacement gives \(\Pr(|\rho|\ge u)\le2e^{-c_0 n u^2}\) uniformly over the size pair (the conversion to centered correlation uses bounded-away-from-zero margins). The following convergence concerns only the blind **mixture** likelihood:
* If \(x\le n^{-2/5}\), the three exponent terms above are \(o(1)\) uniformly.
* If \(x> n^{-2/5}\), the first two exponent terms are \(o(n x^2)\), and \(U_3 x^3=o(n x^2)\), uniformly. Given the two sizes there are at most n+1 possible intersection values. Their weighted contribution is \(O(n e^{-c_0 n^{1/5}/2})=o(1)\), by the displayed hypergeometric tail bound applied at each possible value.

The blind mixture's second moment is at most \(1+o(1)\), and its null mean equals one, so blind TV tends to zero. This uses the joint cross structure and cannot be recovered by comparing degree+truth joint laws at this bin count.

The same proof with any fixed \(\epsilon>0\) restricting to \(x\ge\epsilon\) gives an \(o(1)\) cross integral. If \(\pi\) denotes the posterior of the truncated labels from the blind degree history and L its mixture LR, this integral is exactly \(\mathbb E_Q[L^2\pi^{\otimes2}(|\rho|\ge\epsilon)]\). Under the mixture, the histories with \(L<1/2\) vanish in mass since \(L\to1\) in null L2; on the rest \(L\le2L^2\). Thus \(\mathbb E_P\pi^{\otimes2}(\rho^2)\to0\). For any unit-vector estimate v, set \(z_\sigma=u_\sigma/\sqrt n\), \(M=\mathbb E_\pi z_\sigma z_\sigma^\top\). Its conditional squared overlap is at most \(\|M\|_\mathrm{op}\le\|M\|_\mathrm{HS}=\sqrt{\mathbb E_{\pi^{\otimes2}}\rho^2}\); averaging and restoring the typical prior proves auxiliary non-recovery.

## 3. Return to original distinct-within-triple fixed samples

Use the already derived implicit-degree collision conditioning, which here is applied to each auxiliary law separately, **not** claiming their joint label+degree laws agree with each other. For completeness, given label class arrangements in all endpoint slots and within-bin degree vectors, the vertex assignments are uniform independent permutations in each bin/class cell. Let \(N_i,J_i,T_i\) count class slots, within-triple candidate pairs and the sum of within-class per-vertex falling-second degrees in cell i. The conditional collision mean \(\lambda_i=J_iT_i/(N_i)_2\) (zero for \(N_i<2\)) has expectation \(J_i/n_x\) and variance \(O(1/n)\) given class arrangement, using variance of iid-slot equality counts and \(J_i\le N_i\); \(n_x\) is class size. Sum independence across cells, \(B=o(n)\), and the exact class pair-margins at p imply the mean total converges to \(3c\). For diverging B the summed two-collision factorial bound inside cells is \(O(1/B)\) in expectation: each pair of distinct tests in the same cell jointly hits with probability \(n_x^{-2}\) before observing degrees, even if the tests share one slot. Conditional rare-cell Bonferroni plus independence across cells gives conditional no-collision probability \(e^{-3c}+o_{\mathbb P}(1)\): \(\max\lambda_i\to0\) in probability follows from the summed variance \(O(B/n)\) and \(\max J_i/n_x=O(1/B)\). For bounded B one may use the same refinement to order \(\sqrt n\) used above, hence only the diverging B case is needed here. Boundedness gives L1 convergence, also after projecting out the class arrangement.

Consequently conditioning on no repeated ID within **any** triple changes the joint distribution of (degree-history, hidden labels) by \(o(1)\) in each auxiliary law relative to itself. The conditional slot law given labels is precisely the original distinct-vertex fixed-count model after removing orientation. Overall conditioning only reweights the already typical label prior by \(o(1)\) as well, so restore the original prior. The TV and weak-recovery conclusions for the original blind model follow. This handles chance collisions rather than assuming their total probability vanishes.

## Replay and limits

Run python -B check.py | diff - RESULTS.json. The exact checker enumerates auxiliary observed degree vectors and cross moments and compares them to the centered-coefficient formula, including non-equal empirical margins and negative overlap. Only the analytic argument establishes the real fixed-count blind threshold scale. No claim about full incidence polynomial-time recovery, exact numerical threshold at linearly many bins, or content-adaptive binning.
