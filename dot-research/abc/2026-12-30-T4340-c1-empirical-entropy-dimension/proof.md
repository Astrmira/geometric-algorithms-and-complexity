# Fixed-law empirical entropy transfer over the entire polynomial threshold window

This gives a broad C1 fixed-nonatomic-law obstruction using the main book's deterministic grid entropy estimate (R11E, main `11-entropy.tex`). In particular it applies to **singular** fixed probabilities of full information dimension, not just bounded or volume-absolute-continuous densities. It does not settle arbitrary fixed fractal laws of smaller dimension or free samples chosen separately for each size.

## 1. Uniform empirical grid entropy

Let a fixed probability \(\mu\) be compactly supported in a d-dimensional cube, normalized to \([0,1]^d\). Take independent observations \(X_1,X_2,\ldots\) of that same law and the empirical law \(\widehat\mu_n\) of the first n labels. Grid boundaries are assigned consistently, so the dyadic grids are nested even if μ has boundary atoms.

For the side-\(2^{-h}\) grid write \(m_h=2^{dh}\), cell probability vector \(p_h\), Shannon entropy \(H_h(\mu)=-\sum p_h\ln p_h\), and deficiency
\[
D_h(\mu)=dh\ln2-H_h(\mu)\ge0.
\]
Use analogous empirical quantities. For any fixed \(0<a<b<1\), take integer thresholds \(r\in I_n=[n^a,n^b]\), inverse fraction \(R=n/r\), and the main theorem's grid height \(h(R)=\lceil(\log_2 R)/d\rceil\). Then almost surely
\[
\tag{1}
\sup_{r\in I_n}|D_{h(R)}(\widehat\mu_n)-D_{h(R)}(\mu)|=o(1).
\]

Indeed let \(h_{\max}=\lceil(1-a)\log_2 n/d\rceil\), so its number of cells is \(m\le 2^d n^{1-a}\). At that finest level the expected total variation distance of empirical and true histograms satisfies
\[
\mathbf E\,\mathrm{TV}(\widehat p,p)
\le\frac12\sum_i\sqrt{p_i(1-p_i)/n}
\le \frac12\sqrt{m/n}=O_d(n^{-a/2}).
\]
Changing one observed point changes this TV by at most \(1/n\). Bounded differences gives deviation probability at most \(\exp(-2n t^2)\) above its mean. Taking \(t=n^{-a/4}\) produces summable failures. Thus the finest TV is \(O(n^{-a/4})\) almost surely eventually. Every coarser empirical/true dyadic histogram is the corresponding grouped marginal, so its TV is no larger; no union bound over thresholds is necessary.

For distributions on the same m'-label alphabet with TV u, a maximal coupling and the indicator of unequal labels give the entropy continuity bound
\[
|H(p)-H(q)|\le h(u)+u\ln(m'-1)
\]
for m'≥2, where \(h(u)=-u\ln u-(1-u)\ln(1-u)\); for a single cell the difference is zero. Indeed \(H(X|Y)\le h(u)+u\ln(m'-1)\) and similarly vice versa in such a coupling. On the event above this is \(O(n^{-a/4}\ln n)=o(1)\) simultaneously at all these heights. The \(\ln m_h\) parts of the two deficiencies cancel exactly, proving (1).

## 2. All-scale consequence of the existing deterministic geometric bound

Main R11E gives for every compactly supported probability, including the finite empirical law of an arbitrary deterministic point stock, the strong ordinary-ball net bound
\[
\tau_R\le C_d R\big(1+D_{h(R)}(\mu)\big),
\]
where here τ is at probability threshold \(1/R\). Applied to the empirical law it means an original-label net at absolute threshold r (repeated locations, if any, can be marked by one of their actual labels). The theorem already includes both open and closed ball conventions and all radii. By (1), almost surely **uniformly** for r in the polynomial window,
\[
\tag{2}
\tau_r(P_n)\le C_d\,R\big(1+D_{h(R)}(\mu)+o(1)\big).
\]
This transfers not just a leading coefficient but the fixed law's whole mesoscopic entropy-deficit profile to its actual random point sample.

Define the lower information dimension along nested dyadic grids
\[
s_*=\liminf_{h\to\infty}\frac{H_h(\mu)}{h\ln2}\in[0,d].
\]
Because \(dh(R)\ln2=\ln R+O_d(1)\) and the minimum R in the window tends polynomially to infinity, (2) implies
\[
\tag{3}
\limsup_{n\to\infty}\sup_{r\in I_n}
\frac{\tau_r(P_n)}{R\ln(2+R)}
\le C_d (1-s_*/d)
\]
almost surely. In particular if the fixed law has full information dimension d (s_*=d), the left side is zero. This excludes even singular full-dimensional probabilities from the proposed positive full-log all-scale coefficient, and is stronger than the volume-absolute-continuous sample result in that respect. It is not a converse: singular low-dimensional laws (e.g. supported on a line or sphere) may also have much smaller nets.

Finite grid-entropy deficiency uniformly bounded in h gives an \(O(R)\) profile in (2); more generally any specified o(h) rate of deficiency transfers with the same rate up to the additive constant and negligible sample discrepancy. Since \(\tau_r/(R\log(2+R))\) is also bounded by a fixed VC constant for all stocks, the almost-sure vanishing supremum implies its expected vanishing by dominated convergence.

## 3. Integration and fraction of expensive thresholds

Let \(J_n\) be the set of grid heights used in the polynomial window. Every height's threshold band has harmonic weight
\(\sum_{r:\,h(n/r)=h}1/r\le d\ln 2+o(1)\), uniformly since \(r\ge n^a\); this follows from the ratio of the width endpoints being at most \(2^d\). Summing (2) gives
\[
\tag{4}
\frac1n\sum_{r\in I_n}\tau_r(P_n)
\le C_d\sum_{h\in J_n}(1+D_h(\mu)+o(1)).
\]
For any fixed \(\gamma>0\) let \(G_n=\{r\in I_n:\tau_r(P_n)\ge\gamma(n/r)\ln n\}\). Then
\[
\sum_{r\in G_n}1/r
\le \frac{1}{\gamma n\ln n}\sum_{r\in I_n}\tau_r(P_n),
\]
and \(\sum_{r\in I_n}1/r\sim(b-a)\ln n\). Consequently its covered harmonic fraction is at most
\[
O_{d,a,b,\gamma}\left(\frac{\sum_{h\in J_n}D_h(\mu)}{(\ln n)^2}
+\frac1{\ln n}\right)
\tag{5}
\]
almost surely eventually. This form still has content for a law whose entropy dimension oscillates across scale windows, and does not impose a single pointwise-dimension limit.

## 4. Explicit genuinely singular full-dimensional law

In one coordinate let all binary digits at perfect-square positions \(j=k^2\) be zero, and all other digits independent fair. The resulting compact law is nonatomic (infinitely many free digits) and singular to Lebesgue measure because the set satisfying the first m specified zero digits has Lebesgue measure \(2^{-m}\). Endpoints have zero probability because the free bits are not eventually constant almost surely. Take d independent coordinates of this law. Its support likewise has ambient Lebesgue measure zero, but its dyadic entropy is exactly
\[
H_h=d(h-\lfloor\sqrt h\rfloor)\ln2,\qquad
D_h=d\lfloor\sqrt h\rfloor\ln2 .
\]
There are exactly \(2^{d(h-\lfloor\sqrt h\rfloor)}\) nonempty h-prefix cells, equally weighted. Thus (2) yields for actual IID labels of this singular law, almost surely uniformly on every fixed polynomial window,
\[
\tau_r(P_n)=O_d(R\sqrt{\ln(2+R)}).
\]
One can instead prescribe zero bits on any infinite set of asymptotic density zero for a wide family of other entropy-deficiency rates. No claim that these upper rates are tight is made. The example shows that lack of volume density alone does not suffice to evade the obstruction.

## 5. Noncompact extension by pointwise dimension and tails

For a fixed probability on possibly unbounded support, suppose its lower pointwise dimension is d at μ-a.e. point:
\[
\liminf_{\rho\downarrow0}\frac{\ln\mu(B(x,\rho))}{\ln\rho}\ge d
\quad \mu\text{-a.e.}
\]
Restrict to a compact box K of mass ≥\(1-\varepsilon\), and normalize the conditional law ν. At ν-a.e. point any small dyadic cell containing x lies in a ball \(B(x,C2^{-h})\) (after fixed cube scaling), of ν-mass at most \(\mu(B(x,C2^{-h}))/\mu(K)\). Thus the normalized negative cell logarithm at x has liminf at least d. Integrating by Fatou,
\[
\liminf_h H_h(\nu)/(h\ln2)\ge d
\]
and the upper bound is d by the number of cells. The compact conditional law therefore has full information dimension. Its own iid subsequence obeys (2)--(3), and has prefix population proportional to n almost surely eventually (binomial tail or strong law).

A heavy original test has either at least r/2 labels in the compact part or at least r/2 tail labels. The former is covered with \(o(R\ln R)\) by the compact conditional sample result on a slightly enlarged fixed polynomial threshold window for its sample size, accounting for the constant threshold factors. The latter takes \(O_d(\varepsilon R\ln(2+R))\) labels by a generic strong VC net on the actual tail. Let ε decrease along a countable sequence. Thus (3)'s vanishing conclusion also holds for such noncompact fixed probabilities. For compact full-information-dimension μ the pointwise condition is unnecessary; (1)--(3) alone suffice.

## 6. Independent finite controls

The entropy theorem and concentration here are analytical. The replay generates exact dyadic prefix distributions of the singular forced-square-bit law, deterministic balanced finer-bit samples and changed-label variants, then verifies exact empirical grid aggregation and nonincrease of total variation under coarsening. It checks the finite-alphabet entropy continuity bound using integer products rather than rounded logarithmic values, and the stated exact deficiency via equal-mass active-prefix counts. The replay uses 12,544 distinct actual dyadic support labels, 149,760 prescribed-zero digit checks, 5,531 exact balanced prefix counts, 855 exact dyadic marginals, 15 entropy equalities, 15 exact integer-product continuity inequalities, 15 TV monotonicity checks, and 7 large-prefix deficiencies (up to height 4,096). The fixed forced-digit support is genuinely Lebesgue-null and nonatomic by the argument in §4, independent of the finite truncations.
