# B3/B4 — indistinguishability of conditional conventions cannot be assumed even on unlabeled graphs with exactly the same degree vector

Use the original fixed-count B3 experiment at p=13/25, q=12/25, raw slot weight \(f_j=1-(-q/p)^j\), and m=4n/3 unordered distinct-vertex triples. Prescribe the named degree vector consisting of degree 3 and K with vertex fractions \(1-1/(K-3)\) and \(1/(K-3)\), for any fixed integer K≥13 (use compatible n). We compare two **different planted laws** which both use this exact prescribed degree vector and the same product weight conditional on a label array.

* **Joint conditional law:** condition the original prior-and-observation joint law on the exact degree vector.
* **Fixed-prior per-truth conditional law:** keep the original iid Bernoulli(p) label prior up to a negligible typicality truncation; for each label array separately condition its observation law on the exact degree vector.

Both use actual internally distinct slots and may additionally be made simple (no repeated triples). Neither is a finite-step switch chain and no reduction or computational guarantee is asserted.

**Theorem.** For every fixed K≥13 the two planted laws on **unlabeled observations alone** have total variation tending to one. The cover statistic gives an explicit separator:
\[
\Pr_{\rm joint}\{\exists\text{ cover of size at most }0.18n\}\to1,\qquad
\Pr_{\rm per\text{-}truth}\{\exists\text{ cover of size at most }0.18n\}\to0.
\]
In B4 terms this is an exact distributional warning: even matching the entire named degree sequence, not just its histogram, and retaining the same stipulated conditional slot weights does not guarantee the correct marginal observation law. Normalizing each truth before or after the rare degree event can yield asymptotically disjoint unlabeled output distributions. This theorem addresses those two precisely specified statistical laws, not arbitrary distribution-preserving reductions.

## 1. Joint conditional side (earlier theorem)

The preceding packets proved the exact large-deviation potential of the joint conditioned label class fractions, its first-order prior distortion at K=13, and the stronger all-K≥13 prior concentration at unweighted high fraction strictly below 0.18. Every positive-likelihood planted triple contains a high vertex, because f_0=0. This immediately gives the positive cover event under the joint law, in the actual distinct/simple observation models. We use that earlier theorem and prove here the new negative side under a fixed prior.

## 2. Geometry of a small proposed cover in the prescribed degree vector

Write \(\pi=1/(K-3)\le1/10\) for the high-degree vertex fraction and \(w=K\pi/4=(1+3\pi)/4\) for its fraction of all stubs; thus \(1/4\le w\le 13/40\). Let sigma be the true planted label array, fixed for analysis, with high fraction p+o(1) in each degree class. This event has probability 1−o(1) under the fixed-prior law because both classes have linear size for every fixed K. All errors below are uniform on the previously used classwise typicality event; its deviations are O(n^−2/5) since K is fixed. In particular the stub-weighted true high margin is p+O(n^−2/5). We denote the *unweighted* fraction of a proposed cover tau by theta and its high fraction within degree K by y. Its weighted stub high fraction is exactly
\[
t=\frac34\theta+\frac14y.
\]
If theta≤h=0.18, then \(t\le\rho=0.385\). If the subset covers all m slots then necessarily its stub count is at least m, hence \(t\ge1/3\), so
\[
y=4t-3\theta\ge4/3-3h=119/150\approx0.7933333.
\]
Write \(v=\Pr_{\rm stub}(\sigma=1,\tau=1)\). The degree-K class overlap is at least y−q−o(1), because the true lows there have fraction q+o(1). Thus \(v\ge w(y-q)-o(1)\ge (119/150-q)/4-o(1)\). On the upper side the degree-3 contribution is at most the number of candidate stubs there, \((3/4)(\theta-\pi y)\), and the degree-K contribution at most \(w(p+o(1))\). Consequently
\[
v\le 3\theta/4+p/4+(3\pi/4)(p-y)+o(1)\le 3h/4+p/4+o(1),
\]
since y>p. This very small proposed cover must take many degree-K vertices, including plenty of true lows; its label overlap cannot approach a perfect hidden subset.

In a stub drawn uniformly, put \(z_\sigma=(\sigma-p)/p\), and define the two conditional means \(s_1=\mathbf E[z_\sigma\mid\tau=1]=v/(pt)-1\), \(s_0=\mathbf E[z_\sigma\mid\tau=0]\). The bounds above yield uniformly
\[
-0.6087246088-o(1)\le s_1\le0.5288461539+o(1),\qquad |s_1|\le0.62
\]
for all large n. Also \(t s_1+(1-t)s_0=O(n^{-2/5})\), so with \(R=t/(1-t)\) we have \(s_0=-Rs_1+o(1)\), uniformly, and \(R\le77/123\). The numerical bounds here are exact rational directed evaluations, reproduced in the native script.

## 3. Bound the probability that one proposed small subset hits every slot

Work first in the relaxed degree-word model, permuting a multiset with exactly the prescribed multiplicity of each named vertex into ordered slots. Conditional on both fixed label arrays sigma,tau, the pair marks are exactly iid draws from their empirical stub-weighted 2×2 joint table conditioned on their total category counts. The conditioning probability under iid pair draws is the multinomial mass at its own mean, at least n^−O(1) uniformly even if some categories have zero count. The regular-word planted normalizer at a typical sigma is 1+o(1), as proved previously by the weighted single-label type-total local limit argument. We may therefore bound the per-truth degree-word probability of a cover by dropping the pair-type-total conditioning in a numerator and paying a polynomial factor, not by changing the label prior.

Insert the positive multiplier \(z=1/4\) once per candidate-high position. On the fixed pair-category totals the inserted factor is \(z^{4nt}\). A cover must have every slot candidate count j≥1. In independent pair draws, conditional on the three candidate labels of one slot with high count j, the conditional expected **true** slot weight \(f_{j_\sigma}=1+\prod z_\sigma\) is exactly
\[
1+s_1^j s_0^{3-j}.
\]
This uses the independence of pair draws before the total-count conditioning. Let
\(B_j(t)=\binom3j t^j(1-t)^{3-j}z^j\), j=1,2,3,
and \(A_0(t)=\sum_{j=1}^3 B_j(t)\), the analogous cover expression under the null. The one-slot tilted cover numerator is
\[
A(t)=\sum_{j=1}^3 B_j(t)(1+s_1^j s_0^{3-j}).
\]
Its excess over \(A_0\) is sharply small. In the limiting centered relation \(s_0=-R s_1\), the type-one and type-three terms have the sign of \(s_1^3\), while the type-two term has the opposite sign. For s_1≥0, discard the negative type-two term, use \(B_3/B_1=R^2 z^2/3\), and \(A_0\ge B_1\), obtaining
\[
(A-A_0)/A_0\le s_1^3 R^2(1+z^2/3).
\]
For s_1<0 discard the negative type-one and type-three terms, use \(B_2/B_1=Rz\), and obtain
\[
(A-A_0)/A_0\le |s_1|^3 R^2 z.
\]
The exact arithmetic verifies that with |s_1|≤0.62 and R≤77/123 these two bounds are at most 0.0953457060... and 0.0233499688..., respectively, strictly less than 0.1. The o(1) perturbation in s_0 changes the bounded polynomial uniformly by o(1), and A_0 is bounded away from zero on [1/3,0.385]. Therefore for all large n, \(A(t)\le1.1 A_0(t)\) uniformly over the typical truth and every candidate tau in question.

Assembling the m slots, dividing by the inserted multiplier, and paying the polynomial total-conditioning factor, the probability under the planted per-truth degree-word law that this fixed subset is a cover is at most
\[
\operatorname{poly}(n)\exp\left\{m\big[\ln A_0(t)-3t\ln z+\ln1.1\big]+o(n)\right\}.
\]
The m-slot normalizer contributes only 1+o(1), uniformly at the true typical labels. All estimates are for one fixed truth and candidate; no candidate-count assumption about their correlation is needed.

The function \(\ln A_0(t)-3t\ln z\) increases throughout [1/3,rho]. To see this, its derivative is a weighted average of the logarithmic derivatives \(j/t-(3-j)/(1-t)\) plus \(-3\ln z\). The least of the three derivatives is the j=1 derivative, decreasing in t, so a uniform lower bound is \(1/\rho-2/(1-\rho)-3\ln z>3.50\), rigorously certified. Thus evaluate the exponent at \(t=\rho=0.385\) even though candidate stub fractions may differ.

## 4. Union bound and return to the original fixed-prior law

There are at most \(\exp(nH(0.18)+o(n))\) subsets of size at most 0.18n. The certificate verifies, with exact directed BigInt intervals,
\[
-H(0.18)-\frac43[\ln A_0(0.385)-3(0.385)\ln(1/4)]
>0.14307783717113819,
\]
and
\[
\frac43\ln1.1<0.12708023973909982 .
\]
The combined remaining gap is therefore at least 0.01599759743203837 per vertex. The union bound over all proposed cover subsets goes to zero exponentially for every typical truth in the fixed-prior degree-word experiment. Restoring the negligible atypical prior probability gives the vanishing cover event.

For the actual internally distinct observation law, each typical label array's relaxed degree-word planting has a positive limiting collision-free probability bounded uniformly away from zero (the bounded-degree stub factorial-moment argument from the preceding heterogeneous packets), and excluding repeated entire triples costs o(1) probability. Conditioning each truth separately on these constraints therefore multiplies the proved cover-failure probability by at most a constant, uniformly at typical labels. The separate per-truth prior remains the original one by definition; no comparison to the biased joint prior is used. Forgetting ancillary slot order gives exactly the requested unordered distinct/simple observations. This completes the negative cover claim and hence the observation-only TV separation.

## 5. Reproduction

Execute separation-replay.js in Node.js. The self-contained BigInt interval script verifies the two conditional spin limits, the factors bounding the tilted cover polynomial excess in both sign cases, the monotonic derivative lower bound, and the final entropy exponent. It uses outward units 10^−24 and the finite logarithm series with explicit positive remainder. separation-native.json records the exact bounds, including fixed-prior cover rejection margin 0.015997597432038377944342. The actual joint positive side is the separately frozen all-K≥13 theorem, not a numerical inference from these bounds.
