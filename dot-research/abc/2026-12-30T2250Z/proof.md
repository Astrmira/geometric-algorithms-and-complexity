# A1 — Sample the decision surface directly; dimension-free validation of covariance choices

This is a computational/statistical continuation of A1-gaussian-path-surface-flux.md. It addresses the practical obstacle that the exact physical decision surfaces in high dimension might have far too many fragments, while ordinary noisy-query replay sees rare \(O(\sigma)\) flips. We sample the exact leading-risk measure without constructing the arrangement and without taking a tiny perturbation. We also prove a uniform finite-sample guarantee for *all* error covariance matrices of bounded trace, including choices made using the same surface sample. No real-dataset or particular quantizer distribution claim.

## 1. Exact drawing of a physical decision face, without the arrangement

Use the preceding flux model: a finite collection of candidate states with Euclidean squared-distance comparisons, terminating off all comparison hyperplanes. The query distribution is a fixed \(X\sim N(\mu,\Sigma)\) with positive definite covariance. Let \(\mathcal L\) consist of the distinct geometric pair-comparison hyperplanes, deduplicating coincident ones. Every hyperplane \(H\) has a chosen *unit* normal \(n_H\), equation \(n_H\cdot x=b_H\), and strictly positive full-plane Gaussian surface mass
\[
 w_H=\int_H f_X\,dS=\frac{\exp(-(b_H-n_H\cdot\mu)^2/(2n_H^\mathsf T\Sigma n_H))}
 {\sqrt{2\pi n_H^\mathsf T\Sigma n_H}}.
\]
If there are no comparisons, all paths are fixed, so all rates are zero. Otherwise set \(S=\sum_H w_H>0\).

**Surface sampling operation.**
1. Draw \(H\) with probability \(w_H/S\).
2. Independently draw \(X_0\sim N(\mu,\Sigma)\), and set
\[
 p=X_0+\frac{\Sigma n_H}{n_H^\mathsf T\Sigma n_H}(b_H-n_H\cdot X_0). \tag{1}
\]
3. Run the finite search twice on the *formal* inputs \(p+0^+n_H\) and \(p-0^+n_H\). These are computed by lexicographic score comparison: compare exact squared distances at \(p\), and if equal, compare the directional linear terms \(\pm2(p-u)\cdot n_H\) at candidate \(u\). The common quadratic perturbation term cancels. Record both entire paths, any requested first-divergence/reunion label and the normal \(n_H\).

Operation (1) is exactly the conditional Gaussian on \(H\). Indeed the residual \(X_0-\Sigma n_H(n_H\cdot X_0)/(n_H^\mathsf T\Sigma n_H)\) is jointly Gaussian and uncorrelated with the normal coordinate \(n_H\cdot X_0\), hence independent; (1) replaces that coordinate by its condition value. Its mean is the corresponding conditional mean and covariance
\[
 \Sigma-\frac{\Sigma n_H n_H^\mathsf T\Sigma}{n_H^\mathsf T\Sigma n_H}.
\]
Positive definiteness of \(\Sigma\) implies this conditional distribution has a density on \(H\), so intersects no different nonparallel comparison hyperplane with positive probability. Distinct parallel planes never intersect it. The only comparison ties at \(p\) are thus associated with \(H\) itself (up to identically equal actions pruned once); their directional coefficients along \(n_H\) are nonzero. This makes the two lexicographic runs exactly the two incident chamber runs. No arbitrary floating-point small epsilon and no decision-face construction is required in the exact real model.

For any relatively open arrangement fragment \(F\subset H\) the raw operation draws \(F\) with probability exactly
\[
 \frac{w_H}{S}\,\frac{\int_F f_X\,dS}{w_H}=\frac{w_F}{S}. \tag{2}
\]
Its geometry is implicit; we never enumerate fragments. Preprocessing needs only the comparison planes, their surface weights and a sampling table, at most \(\sum_v\binom{|A_v|}{2}\) plane occurrences before deduplication. A prefix table uses \(O(H)\) storage and \(O(\log H)\) draws after preprocessing. Each raw sample uses one conditional Gaussian draw and two ordinary path runs, with the corresponding actual number of candidate score comparisons (plus the lexicographic derivative at ties). Forming distance scores in ambient dimension \(d\) has its usual arithmetic cost. Arbitrary-state space and plane-list size are accounted for; this does not claim near-linear preprocessing for every high-degree graph. The mathematical sampling model uses exact comparisons and Gaussian draws, not an assertion of exact finite-bit transcendental sampling.

For any fixed label set \(E\), sample the two orientations with probability \(1/2\) or use their average. The raw random variable
\[
 \sqrt{2/\pi}\,S\,\frac{\mathbf1_E(L^-)+\mathbf1_E(L^+)}{2}
                 \sqrt{n_H^\mathsf T Cn_H}
\]
is an unbiased estimator of the full first-order coefficient for the ordered label union \(E\) from the preceding surface-flux law. The sample contains the underlying paths, so many label sets or covariance choices can be evaluated later. Uniform claims for post-selected label sets require a finite declared family or an explicit complexity bound on that family; no simultaneous arbitrary-subset claim is made.

## 2. Exact accepted active-normal law and rare-event savings

Fix a path feature \(g\) (whole path, terminal, or another deterministic feature). Accept iff the two limiting paths have different values of \(g\). Write
\[
 W=\sum_{F:g(\pi_F^-)\ne g(\pi_F^+)}w_F,\qquad p_{\rm acc}=W/S.
\]
If \(W>0\), the accepted normal distribution \(\nu\) is the pushforward of the active surface measure \(w_F/W\) under \(F\mapsto n_H\), by (2). Independent raw draws, rejected until the next acceptance, yield iid accepted samples from \(\nu\): for any measurable set of accepted normals the geometric series over preceding failures gives its raw probability divided by \(p_{\rm acc}\), and after each success the independent sequence restarts. The expected number of raw plane samples to obtain \(K\) active samples is exactly \(K/p_{\rm acc}\) (sum of \(K\) geometric waiting times). This can be much smaller than waiting on \(O(\sigma)\)-probability noisy-input mismatches for small \(\sigma\). It still scales with the inactive comparison overhead parameter \(1/p_{\rm acc}\).

The leading physical Gaussian noise coefficient for feature loss is now
\[
 \Lambda_g(C)=\sqrt{2/\pi}\,W\,\mathbb E_{N\sim\nu}\sqrt{N^\mathsf T CN}. \tag{3}
\]
In particular the orientation optimization can use the accepted normalized law alone, even before estimating \(W\), which is independent of the covariance choice. If \(W=0\), (3) has rate zero and rejection sampling indefinitely would be incorrect. Use a fixed raw budget or an acceptance threshold. With \(M\) raw draws and no acceptances, the probability of this event when \(p_{\rm acc}> \log(1/\delta)/M\) is at most \(\delta\) because \((1-p)^M\le e^{-Mp}\). In this case one can report the corresponding absolute upper rate \(\sqrt{2/\pi}\,S\log(1/\delta)\sqrt{\|C\|_{\rm op}}/M\) with confidence at least \(1-\delta\) (cap the inferred fraction by one). More generally raw acceptances estimate \(p_{\rm acc}\) binomially.

## 3. One sample validates every rank-one axis, dimension-free

Let \(N_1,\ldots,N_K\) be independent unit normals with law \(\nu\). For \(\|u\|\le1\) define
\[
 F(u)=\mathbb E|N\cdot u|,\qquad
 \widehat F(u)=K^{-1}\sum_{j=1}^K|N_j\cdot u|.
\]
For every \(0<\delta<1\), with probability at least \(1-\delta\),
\[
 \sup_{\|u\|\le1}|\widehat F(u)-F(u)|
 \le \eta_K(\delta):=\frac4{\sqrt K}+\sqrt{\frac{\log(1/\delta)}{2K}}. \tag{4}
\]
The bound depends neither on the dimension nor on the number of inactive or active fragments. Its accuracy is *additive in the normalized surface law*, not an unconditional relative error for arbitrarily tiny rates. The unit ball may be replaced by the sphere for optimization; retaining zero is convenient for the proof.

**Proof of the complexity estimate, included to avoid a sampling black box.**
Symmetrize with an independent iid ghost sample and independent random signs \(\epsilon_i=\pm1\): Jensen's inequality and exchanging each sample/ghost pair give
\[
 \mathbb E\sup|\widehat F-F|
 \le 2\mathbb E\sup_{\|u\|\le1}
       \left|K^{-1}\sum_i\epsilon_i\,|N_i\cdot u|\right|. \tag{5}
\]
To see the contraction step, for any fixed other-coordinate function \(a_t\), any real coordinate \(t_i\), and 1-Lipschitz \(\phi\),
\[
 \tfrac12\sup_{t,s}(a_t+a_s+\phi(t_i)-\phi(s_i))
 \le\tfrac12\sup_{t,s}(a_t+a_s+|t_i-s_i|)
 =\tfrac12[\sup_t(a_t+t_i)+\sup_s(a_s-s_i)].
\]
The equality uses swapping \(t,s\) to choose the sign of the absolute difference. The left side is exactly the conditional expected supremum over one random sign. Repeating over coordinates gives ordinary contraction of the no-absolute-value supremum. Apply it to \(\phi(t)=|t|\). The class includes zero, so its signed supremum and negative-signed supremum are nonnegative; the absolute supremum is at most their sum, and they have equal expectations. Thus the expectation on the right side of (5), before factor \(2\), is at most
\[
 (2/K)\mathbb E\sup_{\|u\|\le1}\sum_i\epsilon_i N_i\cdot u
 = (2/K)\mathbb E\left\|\sum_i\epsilon_i N_i\right\|
 \le 2/\sqrt K,
\]
by the second moment and unit norms. Compactness and continuity allow finite nets followed by limits if needed. Finally changing one sample changes the supremum deviation by at most \(1/K\), since every absolute dot product belongs to \([0,1]\). Applying the bounded-difference inequality gives an upward tail \(\exp(-2Kt^2)\) at distance \(t\) above its mean. For a direct verification of this familiar concentration step, reveal samples successively; the conditional expectation martingale increment, conditional on its past, has mean zero and lies in some interval of length at most \(1/K\), so its exponential moment is at most \(\exp(\lambda^2/(8K^2))\) by the elementary bounded-variable exponential-moment lemma. Multiplying the \(K\) conditional moment bounds and optimizing Markov at \(\lambda=4Kt\) gives that tail. Hence (4).

Exactly minimizing \(\widehat F(u)\) on the sphere now yields
\[
 F(\hat u)\le\min_{\|u\|=1}F(u)+2\eta_K(\delta). \tag{6}
\]
This holds even though the direction \(\hat u\) is chosen *using these same samples*. By the preceding A1 exact rank-one orientation lemma, if the observed normals span \(\mathbb R^d\), there is an empirical minimizer perpendicular to \(d-1\) independent observed normals; if not, an orthogonal direction attains zero empirical risk. In fixed dimension one can enumerate these axes. A high-dimensional global optimization cost is not removed by this statistical bound; empirical optimization and sample complexity remain separate.

For the normalized axial covariance \(C_\epsilon(u)=\epsilon^2I+(1-\epsilon^2)uu^\mathsf T\), each of its terms is between \(|N\cdot u|\) and \(|N\cdot u|+\epsilon\). The rank-one empirical minimizer therefore lies within \(2\eta_K(\delta)+\epsilon\) of the best normalized axial-covariance risk. Multiplying by \(\sqrt{2/\pi}W\) converts the normalized numbers to the actual feature-flux coefficient.

## 4. Stronger: the same sample covers every PSD covariance of bounded trace

For any positive semidefinite \(C\), let \(G\sim N(0,C)\) independently. For fixed \(n\),
\[
 \sqrt{n^\mathsf T Cn}=\sqrt{\pi/2}\,\mathbb E_G|n\cdot G| .
\]
On the single event (4), simultaneously for **all** \(C\succeq0\) with \(\operatorname{tr} C\le T\),
\[
 \left|K^{-1}\sum_i\sqrt{N_i^\mathsf T CN_i}
             -\mathbb E_\nu\sqrt{N^\mathsf T CN}\right|
 \le\sqrt{\pi/2}\,\sqrt T\,\eta_K(\delta). \tag{7}
\]
Indeed for each realization \(G\ne0\), homogeneity bounds the integrand empirical discrepancy by \(\|G\|\eta_K\) using (4) at \(u=G/\|G\|\). The zero case is trivial. Average this pointwise bound and use \(\mathbb E\|G\|\le\sqrt{\mathbb E\|G\|^2}=\sqrt{\operatorname{tr} C}\). This handles any rank, eigenframe or adaptive choice of covariance, with no net over the \(d(d+1)/2\) matrix entries and no additional dimension factor. The trace \(T\) is the actual total error variance; it can of course itself grow with dimension. For estimating the actual coefficient in (3) with known \(W\), the bound is simply \(W\sqrt T\,\eta_K\).

The same argument applies to a fixed ordered-label subset on this accepted sample by replacing \(N_i\) by \(A_iN_i\), where \(A_i\in[0,1]\) is the average of the two orientation membership indicators. Contraction and the second moment used only \(\|N_i\|\le1\), not equality; the identity \(\sqrt{(An)^\mathsf TC(An)}=A\sqrt{n^\mathsf TCn}\) is exact. For any fixed finite list of \(B\) such label objectives use failure budget \(\delta/B\) and a union bound. If the label set includes inactive feature cases, use the raw law (2) instead of rejecting them; the same proof uses weight scale \(S\), or accept using the union feature. The error associated with estimating \(W\) separately is not included in (7).

A modest structural consequence for free covariance budgets: if one minimizes \(\mathbb E_\nu\sqrt{N^\mathsf T C N}\) over \(C\succeq0\) of prescribed trace \(T>0\), an optimum exists of rank one. Concavity in \(C\) follows from concavity of square root, and decomposing \(C/T\) as the convex combination of its rank-one eigenprojectors shows some spectral rank-one projector is no worse. With an isotropic floor \(C\succeq\epsilon^2 I\), prescribed trace \(T\ge d\epsilon^2\), write \(C=\epsilon^2 I+(T-d\epsilon^2)P\) with \(P\succeq0\), \(\operatorname{tr}P=1\) if the excess is nonzero. The same concavity proof yields an optimal excess covariance of rank at most one; when excess is zero the covariance is fixed. These particular budget constraints are not interchangeable with a general bit-allocation optimization fixing each eigenvalue.

## 5. Independent controls and what they check

The included pure BigInt rational JavaScript replays forty genuine integer planar strictly navigable banks (the three-station chain, four-station reunion diamond, and thirty-eight further independently generated banks whose edges are removed only when strict navigation survives). On one thousand independent rational nonintersection conditional projection controls, it checks the exact conditional plane identity, vanishing normal residual covariance, full covariance formula from (1), and the two boundary lexicographic paths against ordinary squared-distance paths at separately chosen exact rational half-slack perturbations. It does **not** simulate transcendental Gaussian sampling numerically.

The exact counts: 1,000 projection/covariance controls, 1,000 two-sided path checks, 348 active controls including 13 with later reunion, 335 with differing terminals. These rational controls are not Gaussian proportions; their role is to verify the local oracle and projection algebra. A separate rational unit-normal bank of 48 samples in dimensions two and three checks 513 candidate perpendicular axes against 9,360 rational-grid directions using squared exact objective comparisons.

There is one analytic probability control on the literal strict three-station chain \(s=(-3,4),a=(0,5),b=(3,4)\), graph \(s-a-b\), centered standard Gaussian query. Its three comparison lines pass through zero, so a raw plane is uniform among three and tangent side uniform among two. Of its six rays, three are active: both rays of normal \(n_1=(3,1)/\sqrt{10}\), one of \(n_2=(3,-1)/\sqrt{10}\). Thus exact \(p_{\rm acc}=1/2\), \(\nu(n_1)=2/3,\nu(n_2)=1/3\), and the exact normalized rank-one optimum is \((1/3)|\sin\angle(n_1,n_2)|=1/5\), perpendicular to \(n_1\). The replay validates these ratios from the literal geometry.

These are statistical and mathematical guarantees in the stated Gaussian physical-query model. Actual score perturbations from a quantizer may be signal-dependent, non-Gaussian and correlated with the query; calibrating the model on held-out real vectors remains a separate task. The first-order approximation, the exact conditional face sampler, finite-sample error, and high-dimensional optimization costs are kept separate.
