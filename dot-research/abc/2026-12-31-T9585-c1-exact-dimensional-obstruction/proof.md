# Cover/mass exponent mismatch and the exact-dimensional obstruction to full-log ball nets

This refines packet 102 (c1_matched_regular_linear_ball_nets) to unequal exponents and then removes uniform regularity for exact-dimensional laws. The original C1/C2/C3 free questions remain open. In dimension 3 this gives a new fixed-law zero-leading-coefficient regime at *every* fixed dimension s₀>2, not merely s₀=3; it does not assert linear nets for every exact-dimensional law.

## 1. Quantitative statement

Let μ be compactly supported in R^d, d≥2, with compact support included in S of diameter ≤1 after a fixed similarity. Assume
\[
 d-1<s\le u,\qquad s\le d,\quad
 \mu(B(x,t))\le A t^s,\qquad
 \mathcal N(S,t)\le A t^{-u}\qquad(0<t\le1).
 \tag{1}
\]
The upper cover exponent u may be taken at most d by the trivial ambient bound, but the proof below works for any fixed finite u≥s. All true queries are unrestricted ordinary open balls. Define
\[
 h(\mu)=\limsup_{R\to\infty}{H(\mu,R)\over R\ln R},\qquad
 h_{\rm iid}(\mu)=\limsup_{N\to\infty,\ R=N/k\to\infty}
           {\tau_k(P_N)\over R\ln R}
\]
where the second limsup ranges over integer k∈[1,N] along one iid prefix sequence. Then
\[
 h(\mu),\ h_{\rm iid}(\mu)
 \le C_d\,{u-s\over u-d+1}.
 \tag{2}
\]
The constant in this bound on the leading coefficient is dimensional only: it does not grow with the mass/cover constants, or with the individual exponents near one another. The iid inequality holds almost surely. The case u=s recovers the zero coefficient from 102, which actually proved linear order in that uniformly matched case.

**Exact-dimensional corollary.** Suppose μ is any compact probability whose local dimension exists and is equal to a single fixed number s₀>d−1 at μ-almost every point:
\[
 \lim_{t\downarrow0}{\ln\mu(B(x,t))\over\ln t}=s_0
 \quad\text{for μ-almost every }x.
 \tag{3}
\]
Then
\[
 h(\mu)=h_{\rm iid}(\mu)=0
 \quad\text{(iid almost surely).}
 \tag{4}
\]
No uniform density, no global support cover, no uniform slab estimate and no global smooth chart are assumed in (3). In R³, this holds for all exact dimensions in (2,3], including nonintegral ones. This rules out positive full-log leading hardness for such fixed laws even on sparse sequences of ratios. It does not rule out e.g. R√lnR lower with suitable losses, and does not say that any law with merely lower local dimension>2 has zero coefficient.

A finite or countable mixture of laws satisfying (3), possibly with different fixed dimensions >d−1, also has zero coefficient. In dimension 3, more generally if the local dimension exists and takes values in some fixed countable subset of (2,3] on a set of mass p (without any assumption on the remainder), then the two leading coefficients are at most 1−p, using the sharp main b=1 upper. No assertion for a continuously distributed variable local dimension follows just from partitioning into dimension bins.

## 2. One radius cutoff controls the leading coefficient

Write t=R^(−1/s) and
\[
 \alpha_u=u-d+1>0,\qquad \Delta=(u-s)/s\ge0 .
\]
Fix any tolerance ε∈(0,1). In the proof we can choose a large fixed constant C_* depending on A,d,s,u, to absorb all atlas and cell mass constants, but *not* on R or the threshold. Set
\[
 r=t\left(\frac{C_* R^\Delta}{\epsilon}\right)^{1/\alpha_u}.
 \tag{5}
\]
For sufficiently large R this obeys t≤r≤1 because its power exponent in R is
\[
 -1/s+\Delta/\alpha_u
 =-{s-d+1\over s(u-d+1)}<0 .
 \tag{6}
\]
Only those sufficiently large R matter for the coefficient.

Use the geometric atlas lemma of 102 with a coarse grid of side r/K_d and fine grid t. The count bound is \(M\le C_A r^{d-1-u}t^{-(d-1)}\), as the number of occupied coarse cells is ≤C_A r^(-u) from (1). By substituting r=t times the factor in (5), this equals
\[
 M\le C_A R^{u/s}(r/t)^{-\alpha_u}.
\]
With C_* large enough, this is at most \(c_A\epsilon R\), where c_A>0 is any fixed sufficiently small constant absorbing the upper μ-mass C_A/R of a fine t-cell. All selected atlas balls are actual members of the family and the residual uses fixed t-cells.

Reduce an arbitrary heavy ball to an exact μ-mass 1/R ball as in 102; (1) with s>d−1 implies every fixed sphere has μ-mass zero and allows continuous shrinking. For the union U of all exact-mass balls of radius at least r, the atlas bound and genuine small mass of each representative give
\[
 \mu(U)\le M(1+C_A)/R\le\epsilon .
 \tag{7}
\]
A usual VC strong net on the conditional measure in this actual union U, at absolute mass threshold 1/R, costs at most \(C_d\epsilon R(1+\ln R)\) (or zero if μ(U)<1/R). This hits every exact ball of the large-radius family. Centers/radii may be arbitrarily large, since the atlas only used the lower radius r.

For the remaining small radii <r, use the fixed blocks of radius O_d(r) about the occupied coarse cells, exactly as in 102 Section 3. Every such ball's support trace is contained in at least one block, blocks have dimensional bounded overlap, and if w_Q is a block's mass then \(w_Q\le C_A r^s\). A local VC net at absolute threshold 1/R costs≤\(C_d Rw_Q(1+\ln_+(R w_Q))\) and zero if w_Q<1/R. Sum using \(\sum_Q w_Q\le C_d'\) from bounded overlap, rather than using the number of blocks. Thus the small-radius total costs at most
\[
 C_d'' R[1+\ln C_A+s\ln(r/t)].
 \tag{8}
\]
Here only the additive log C_A depends on the uniform mass constant. Substitution of (5) gives
\[
 {s\ln(r/t)\over\ln R}\longrightarrow
 {u-s\over u-d+1}.
\]
Divide the two net costs by R lnR, take limsup for fixed ε, and finally let ε→0. This proves (2) for the measure, with the dimensional-only coefficient from VC constants and overlap. In particular the possibly large constants needed for the uniform estimates on a compact restriction affect only the R cutoff and additive log terms, not the leading mismatch coefficient.

## 3. Same empirical coefficient, every actual prefix and threshold

Use the same deterministic r,t choice for each N,k and R=N/k, once R is sufficiently large for (6). The compact support is nonatomic by (1); actual sample points are distinct almost surely. Every finite k-heavy trace can be reduced to an actual exact-k trace contained in it by strictification, center perturbation and radial shrink, as in 102.

Apply the atlas to the realized family of all exact-k sample balls of radius≥r. It covers their union of actual labels V by at most \(c_A\epsilon R\) original balls of exactly k labels and the same number of fixed t-cells. No true-mass bound for those balls is claimed. The t-grid has at most q≤C_A R^(u/s) cells meeting S, each with true μ-probability≤C_A/R. We use a uniform binomial occupancy event over all subsets of at most M≤c_AεR of those cells. Details: pad to \(m=\min(q,\lceil c_A\epsilon R\rceil)\). The number of choices is at most \(\exp(m\ln(eq/m))\). This logarithm is bounded by
\[
 C_A' \text{(ceiling only for bounded R)}+
 C_d \epsilon R[1+\Delta\ln R+\ln(C_A'/\epsilon)]
\]
for sufficiently large R; the coefficient of εR and ΔlnR can be taken dimensional only after changing the fixed log constant. In the case m=q use log-count 0 (or ≤m); otherwise use the explicit ceiling and q upper bound. Restrict C_A and c_A to fixed values when taking R→∞, so the ceiling is absorbed in a factor 2. Mean occupancy of any such subset is at most \(C_A k m\le C\epsilon kR\) by choosing c_A sufficiently small and taking large R. The exponential moment \(\mathbb Ee^Z\le e^{(e-1)\mathbb EZ}\), Markov, and the union bound therefore give, with failure probability N^(−6) after adjusting constants,
\[
 |V|\le C_d''\big[
      \epsilon kR+\epsilon R(1+\Delta\ln R+
                              \ln(C_A'/\epsilon))+\ln N\big].
 \tag{9}
\]
The first term includes the deterministic contribution of the selected exact-k balls. Crucially (9) is for the actual realized family, valid because the event controlled every possible strip subset; it is not a probabilistic estimate of occupancies in adaptively selected member balls.

For the small-radius family all actual traces lie in one of the fixed bounded-overlap coarse blocks T_Q. Let m_Q be the actual sample block count and b their deterministic number. Under (1),
\[
 b\le C_A r^{-u}\le C_{A,\epsilon} R^\chi ,
 \qquad \chi={u(s-d+1)\over s(u-d+1)}\le1 .
 \tag{10}
\]
The last inequality is exactly u≥s since d−1>0. Take
\[
 K=C_A''k(r/t)^s
\]
sufficiently large that each Poisson(2N) block count mean is ≤K/e³. This follows from μ(T_Q)≤C_A r^s and Nt^s=k. Use the convex log-residual estimate of 102 Section 5, now for these blocks (same finite disjoint color classes, independent Poisson counts within colors, moment (14) there), to obtain
\[
 \sum_Q m_Q\ln_+(m_Q/K)\le C_d(b+\ln N)
 \tag{11}
\]
with failure probability \(C_d N^{-6}+C_d e^{-cN}\). The expression on the left is monotone in the block counts, so the same Poisson(2N) domination argument works for the original N-prefix.

Take a local finite VC strong net at threshold k in each block, no cost for m_Q<k. Since \(\sum m_Q\le C_d N\), using \(\ln_+(m_Q/k)\le\ln(K/k)+\ln_+(m_Q/K)\) gives total small-radius cost at most
\[
 C_d' R(1+\ln(K/k))
       +{C_d'\over k}(b+\ln N).
 \tag{12}
\]
Now \(\ln(K/k)=\ln C_A''+s\ln(r/t)\), and the last term in (12), divided by R lnR, tends to zero as N→∞,R→∞, uniformly in k≥1 for fixed constants, by (10) and N=kR. Hence its leading coefficient is at most the same dimensional constant times \((u-s)/(u-d+1)\).

For the large-radius family take a VC net in the actual union V at threshold k, size ≤\(C_d(|V|/k)(1+\ln(2+R))\) (or zero if |V|<k). To convert (9) to its normalized leading cost uniformly even for small k, fix an auxiliary ζ>0. Along any ratios with k<ζ lnR use the trivial total τ_k≤N, giving coefficient at most ζ directly. On the other ratios k≥ζ lnR, (9) gives leading upper for this union net at most \(C_d\epsilon(1+\Delta/\zeta)\), because fixed-log constant terms divided by k vanish, and \(\ln N/N\to0\). Notice that the count of fine t-cells in (1) may exceed R polynomially; this is why the ΔlnR term is explicitly retained in (9), not silently treated as bounded.

For each fixed ε the probability events above depend only on finitely many deterministic grids/block counts for a given N,k, not on the actual union. Union bound over all k≤N and Borel–Cantelli yield them for all sufficiently large N, all k with large enough R. A countable intersection over ε=1/j suffices for the limiting result, and ζ can range over another countable sequence tending to zero. For every ζ fixed, let ε→0 in the resulting leading bound; then let ζ→0. This proves (2) for h_iid on the same iid sequence, simultaneously at arbitrarily slow divergent ratios. All constants involving A were additive in the normalized small-radius log term or multiplied an arbitrarily small chosen ε; none enters the claimed leading mismatch coefficient.

## 4. Passing from pointwise exact dimension to a high-mass compact conditional piece

Let (3) hold with fixed s₀>d−1. For any small δ>0 choose \(s=s_0-\delta>d-1\), \(u=s_0+\delta\); s≤d, and u>d would also be allowed in (2). Since the logarithm of a small radius is negative, exact local dimension means for μ-almost every x there exists t₀(x)>0 such that
\[
 t^{u}\le\mu(B(x,t))\le t^s
 \qquad(0<t\le t_0(x)).
 \tag{13}
\]
These two inequalities hold simultaneously on sets G_m where t₀(x)≥1/m, whose union has full μ-mass. One may define G_m using all rational positive t≤1/m, and then use monotonicity of the ball mass and continuity of t^s,t^u to recover all real 0<t<1/m (replace 1/m by a smaller fixed number if needed at the endpoint). Thus these are Borel sets and can be approximated from inside by compact subsets.

For any tolerance q>0 choose one m and compact K⊂G_m with p=μ(K)≥1−q. Set \(\nu(A)=\mu(A\cap K)/p\), supported on this *same* compact K. We claim ν satisfies (1) for these exponents s,u. The two estimates use (13) differently:

* Upper ambient mass: if B(z,t) meets K choose x∈K∩B(z,t). Then its intersection with K is contained in B(x,2t), so \(\nu(B(z,t))\le p^{-1}\mu(B(x,2t))\le p^{-1}(2t)^s\) for sufficiently small t. Empty intersection costs zero, and larger t are covered by a fixed constant. This is for every ambient center, not just centers in K.
* Upper **covering count of K itself**: take a maximal subset of K with mutual distances at least t (finite by compactness). Its open balls of radius t/3 are disjoint in the original ambient space, and each center belongs to G_m, so the **original** measure of each such ball is at least (t/3)^u by (13) for small t. Their number is ≤3^u t^(-u) because original μ has total mass one. Maximality gives a radius-t cover of K with those very centers. Larger t again cost a constant. This argument never asserts that ν itself has a pointwise or uniform lower mass bound; the original μ lower bound at K centers suffices to control the covering number of precisely the restricted support set.

Consequently (2) gives
\[
 h(\nu),h_{\rm iid}(\nu)
 \le C_d\,{2\delta\over s_0+\delta-d+1} .
 \tag{14}
\]
This estimate's coefficient constant is independent of the varying compact restriction and its mass/cover constants, which is essential when δ→0.

## 5. The remainder and the same iid sequence

Let \(\omega=\mu|_{K^c}/(1-p)\) if the remainder has positive mass. If a ball has μ-mass≥1/R, either it has original K-mass≥1/(2R) or original complement mass≥1/(2R). Hence the union of a ν-net at ratio 2pR and an ω-net at ratio 2(1−p)R hits every such ball (components with zero mass can be omitted). The universal VC bound gives a uniform dimensional upper on the leading coefficient of the arbitrary remainder. Thus (14) yields
\[
 h(\mu)\le 2p C_d\,{2\delta\over s_0+\delta-d+1}
                 +2(1-p)C_d'.
\]
Choose p≥1−δ by the compact high-mass restriction and let δ→0. This proves h(μ)=0, independently of whether μ is absolutely continuous or singular and even if the support has covering dimension larger than s₀.

For iid, classify each original sample label according to membership in K or K^c. These subsequences are iid for their respective conditional laws, as follows by first independently drawing the component tag with probability p and then drawing the label from the chosen conditional law. The prefix lengths N_K/N→p,N_B/N→1−p almost surely. Apply the almost-sure all-prefix/all-threshold bound (14) for ν to its subsequence (and the universal finite VC upper on all remainder multisets). Use thresholds \(k_K=k_B=\lceil k/2\rceil\): if neither is met, the total number of labels is less than k (check even and odd k separately). The respective inverse ratios are at most \(2 N_K/k,2N_B/k\) and when a component has positive mass, its actual ratio tends to infinity along every original subsequence with R=N/k→∞. Its log ratio equals \(\ln R+O(1)+o(1)\) on the almost-sure prefix count convergence event. Thus the normalized leading upper is the same as in the measure case. If p=1 omit the nonexistent tail. Use a countable sequence of δ→0 and one corresponding compact high-mass restriction per δ; take the countable intersection of all their probability-one subsequence events. This proves h_iid(μ)=0 on the original iid sequence, not a new sequence drawn separately for each target precision. Repeated labels in an arbitrary tail cause no issue because the finite VC net upper applies to labeled multisets as well.

For the finite or countable mixture corollary, first use finitely many constituent laws of combined mass arbitrarily close to one. Assign any fixed positive fractions of the absolute threshold to those constituents and the remainder, summing fractions to one; the chosen ν nets on each zero-coefficient component are \(o(R\ln R)\), independently of these fixed fractions. The arbitrary tail contributes at most its mass divided by its allocated threshold fraction times the universal leading coefficient. Let the fraction allocated to the tail approach one *after* the large-R limit, and take its mass to zero. The same argument for iid uses the independent latent component tags and ceiling thresholds (if all counts are below their assigned ceilings, their sum is strictly less than integer k), so it holds for the projected iid law as well. Countably many all-prefix probability-one events may be intersected.

If dimension is specified via a Borel set on which the original local dimension equals s₀ (rather than an explicitly given mixture law), restricting to that set with positive mass preserves its pointwise dimension almost everywhere for the normalized restriction. Indeed the Euclidean Besicovitch differentiation theorem for an arbitrary finite Borel measure implies \(\mu(A\cap B(x,t))/\mu(B(x,t))\to1\) for μ-almost every x in the measurable set A. The ratio log contribution then vanishes versus \(\ln t\). Thus for a countable collection of dimension values >d−1, the corresponding restrictions are exact-dimensional; the same finite-plus-tail mixture applies. In d=3 main's already established sharp ordinary ball leading upper 1 (paper/geometric-transversals/chapters/09-switch.tex Theorem thm:profile b=1) bounds the tail, giving the stated coefficient ≤1−p. This last use of a sharp constant is specific to d=3 (general zero statements need only the ordinary VC upper).

## 6. Interpretation

The new geometric obstruction is mismatch of the mass exponent and the size of the supporting geometry, not simply small lower dimension in isolation. A law with any fixed well-defined dimension above codimension one cannot have positive full logarithmic coefficient for its actual ball strong nets. Conversely the known sparse hard near-volume constructions 86/87 preserve only lower Frostman bounds and may have dimension fluctuations, so the result is consistent with their conditional or unconditional sublog examples. No global zero coefficient for all s>d−1 Frostman laws, no resolution of finite simultaneous-window C1/C3, and no conclusion for dimension exactly d−1 or continuously varying exact local dimensions is claimed here.
