# Full-local-dimension strong nets on every iid prefix and threshold

This is the separate empirical counterpart to packet 88. It uses the same deterministic measure-good scale definition, but proves additional simultaneous actual-label occupancy, bad-mass concentration and local sample count estimates. No measure-to-iid equivalence is assumed.

## 1. Statement

Let μ be any compact probability on R³. Allow coincident iid sample labels. For one iid sequence \(X_1,X_2,\ldots\), use its actual first N labels \(P_N\), and let \(\tau_k(P_N)\) be the minimum number of those labels hitting every ordinary open ball containing at least k of them. Set \(R=N/k\). Write
\[
 h_{\mathrm{iid}}(\mu)=
 \lim_{M\to\infty}\limsup_{N\to\infty}
 \max_{\substack{1\le k\le N\\N/k\ge M}}
       \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)} .
\]
Then with probability one, for any fixed 0≤s≤3 such that μ-a.e. lower local dimension is at least s,
\[
 h_{\mathrm{iid}}(\mu)\le C(3-s)
\]
with the absolute constant as in packet 88 (after changing it by a fixed factor). In particular full lower local dimension 3 almost everywhere forces
\(\tau_k(P_N)=o(R\ln R)\) along **every** sequence of prefixes and integer thresholds with \(R\to\infty\), on the same probability-one sample event. This includes arbitrarily slow divergent R and the critical threshold regime; it is not restricted to polynomial windows.

For an arbitrary compact law, with probability one additionally
\[
 h_{\mathrm{iid}}(\mu)\le \mu\{x:\underline d_\mu(x)<3\}.
\]
The coefficient one here comes from the sharp finite ordinary-ball upper as in 88, not the unspecified VC constants in the proof of the full-dimensional case. This is a simultaneous minimum-net assertion; the net may be chosen afresh for different N,k. In particular it does not assert a common nested net.

## 2. Deterministic good scales from packet 88

Fix δ∈(0,1/2), with the strict inequality δ>2C₂(3−s) when necessary, as in equation (8) of 88. At s=3 any δ>0 suffices. Choose a fixed η>0 small enough that
\[
 (1-\delta/2)(1+\eta/3)\le1-\delta/4 .
 \tag{1}
\]
Use the same fixed geometric constants d,q,b_q from 88. Call an untranslated cube-cell scale \(r=2^{-j}\) good for x when every cell whose closure lies in \(x+[-10r,10r]^3\) has μ-mass at least \(b_q r^{3+\eta}\). The entropy argument in 88, Sections 2–3, proves for μ-a.e. x the required low frequency of bad scales simultaneously at these fixed parameters. For R define the integer window \(j_c=\lfloor(1-\delta)\log_2 R/3\rfloor\) to \(j_f=\lfloor(1-\delta/2)\log_2 R/3\rfloor\). Put \(r_c=2^{-j_c}\) and \(r_f=2^{-j_f}\); define A_R exactly as in 88, the set of points lacking a good scale in this window. Then \(\mu(A_R)\to0\) over all real R→∞.

The sets A_R depend only on the pair (j_c,j_f) once δ,η and μ have been fixed: the goodness test at a depth j uses a fixed threshold \(b_q2^{-(3+\eta)j}\), not any other value of R. All these sets are deterministic Borel sets. This observation will avoid a union over all sample thresholds or all prefixes at a given N.

## 3. Actual guards, uniformly over all prefixes

At any prefix size N, every scale in any relevant window at R≤N has depth
\[
 j\le J_N=\lfloor(1-\delta/2)\log_2 N/3\rfloor .
\]
Every untranslated cube at such a depth whose μ mass is at least \(b_q2^{-(3+\eta)j}\) has expected sample count at least \(c N^{\delta/4}\) by (1). Its chance of receiving no sample label in the first N is at most \(\exp(-c N^{\delta/4})\). Across all these depths the number of cubes intersecting the support is at most \(C_\mu2^{3J_N}\le C_\mu N\). The union of empty-high-mass-cell events therefore has summable failure probability over N. Borel–Cantelli implies that on one probability-one sample event, for every sufficiently large prefix, **every** required high-mass cell at **all** relevant depths contains an actual label. Coincident labels and boundary positions do not affect this counting because the grids are half open.

At a requested scale R, choose one actual sample label per occupied untranslated cell at every depth in its window. The total number is at most \(C_\mu R^{1-\delta/2}\), the same guard bound as 88. If a real large ball of radius at least \(6\sqrt3 r_c\) contains an actual label x outside A_R, apply the deterministic inward-cell geometry of 88 Section 4 at its good scale. The cell lies wholly inside the actual ball, has μ mass at least the required threshold, and by the simultaneous occupancy event contains a chosen guard. Thus any large ball missing all these actual guards can hit only sample labels in A_R.

To repair such remaining k-heavy balls, write \(p_{N,R}=|P_N\cap A_R|/N\), counting labels. Among all R≤N, the distinct bad sets A_R number at most \(O((1+\ln N)^2)\) by the window-pair observation. For each one use the ordinary binomial Hoeffding bound on empirical mass. A deviation \(C\sqrt{(\ln N)/N}\) with sufficiently large absolute C fails with probability ≤2N^−5, say. Union over the window pairs and over N, followed by Borel–Cantelli, gives on the same kind of probability-one event
\[
 \sup_{1\le R\le N}|p_{N,R}-\mu(A_R)|
 \le C\sqrt{\ln N/N}
 \quad\hbox{for all sufficiently large N}.
 \tag{2}
\]
Hence \(p_{N,R}\to0\) uniformly as N,R→∞ with R≤N. If there are fewer than k labels in A_R no repair is needed. Otherwise apply the finite-label VC net theorem there with threshold k, of size at most
\[
 C p_{N,R}R\ln(2+p_{N,R}R)=o(R\ln R)
\]
on the same sample event, uniformly in that limit. This is a hitting set on actual observed labels, not virtual support points or rounded coordinates.

## 4. Simultaneous empirical coarse-cell mass bounds

For all untranslated cells at depths 0≤j≤J_N that intersect the support, write \(n_Q\) for their actual count in prefix N. For a single such Q, using the binomial moment generating function at parameter 1/2 gives
\[
 \Pr(n_Q>2N\mu(Q)+t)
 \le \exp(-(1-(e^{1/2}-1))N\mu(Q)-t/2)\le e^{-t/2}.
\]
With \(t=12\ln N\), union over the \(O_\mu(N)\) cells and then N has summable failure probability. Thus almost surely, eventually each needed cell at each such depth satisfies
\[
 n_Q/N\le 2\mu(Q)+12\ln N/N .
 \tag{3}
\]
This additive logarithmic correction is important for very small-mass cells; we will not assume all empirical cell weights are relatively accurate.

For an auxiliary fixed \(\eta'>0\) (sufficiently small if s>0), let B_j be the union of untranslated cubes Q at depth j with
\[
 \mu(Q)>(2\sqrt3\,2^{-j})^{s-\eta'}.
\]
If s is close to 3, each μ-a.e. x with lower local dimension ≥s eventually belongs to no such cube, because its containing cube is in the ball of that radius. Hence \(\mu(B_j)\to0\). The B_j are deterministic sets, and for j≤J_N there are only O(1+ln N) of them. A further Hoeffding bound as in (2), union over j and N and Borel–Cantelli give their empirical mass \(|P_N\cap B_j|/N\le\mu(B_j)+O(\sqrt{\ln N/N})\) uniformly at all needed depths, eventually. In particular, as both N,R→∞, the total empirical mass of the bad coarse cubes at depth j_c tends to zero, since j_c→∞.

On every other coarse cell at j_c, (3) gives
\[
 n_Q/N\le C R^{-(1-\delta)(s-\eta')/3}+12\ln N/N .
 \tag{4}
\]

## 5. Complete small-ball upper at all integer thresholds

As in 88, an actual ball of radius below \(6\sqrt3 r_c\) intersects at most an absolute number J₀ of coarse cells of side r_c. If it has at least k labels, it has at least \(t_k=\lceil k/J_0\rceil\) actual labels in some such cell. On each cell with \(n_Q\ge t_k\), use an ordinary finite-label ball net at this integer threshold. Summing its VC upper gives at most
\[
 C R\sum_Q(n_Q/N)\ln(2+R n_Q/N)
 \tag{5}
\]
labels overall, since \(t_k\ge k/J_0\). This formula is also valid when k<J₀ (then use the actual integer threshold 1). Other cells need no local net.

On the good coarse cells, (4) shows
\[
 \ln(2+R n_Q/N)\le
 \ln(2+C R^\gamma+C R\ln N/N),\qquad
 \gamma=1-(1-\delta)(s-\eta')/3 .
\]
Dividing by ln R, its limsup is at most γ uniformly along N,R→∞ with R≤N. To check the additive empirical term without a lower polynomial bound on R: if R≤√N then \(R\ln N/N\le\ln N/\sqrt N\to0\); otherwise \(\ln R\ge\frac12\ln N\) and \(R\ln N/N\le\ln N\), whose log contributes \(o(\ln R)\) after taking a max of the two summands (and harmless absolute factor). The bad coarse cells have total empirical mass tending to zero, and each log factor in (5) is at most ln(2+R). Consequently on the common probability-one event, the normalized limsup of (5) is at most \(C\gamma\).

Together with the guards and bad-set repair of Section 3, this proves the asserted all-prefix/all-threshold upper limsup ≤ \(C(1-(1-\delta)(s-\eta')/3)\). Take a countable sequence of η' down to zero (intersecting their probability-one events). At s=3 also take a countable sequence of δ down to zero, with its accompanying η obeying (1). If \(3-s>0\) is small, choose δ a fixed sufficiently large absolute multiple of \(3-s\) satisfying the strict window condition, giving \(C(3-s)\). If codimension is larger, the usual distribution-free VC upper is bounded by that expression after increasing C. Every event used here was uniform over all thresholds for every sufficiently large N; the successive countable choices preserve one probability-one event. This proves the double-limit h_iid assertion as defined in Section 1.

## 6. Mixture bound with leading coefficient one

Let G be the Borel set where lower local dimension is 3, and \(p=\mu(G^c)\). On G the conditional law, when nonempty, also has full lower local dimension almost everywhere by the mass restriction argument of 88. In one original iid sequence, the selected subsequence of labels in G is an iid sequence from that conditional law, and similarly for G^c. This follows by independent classification of the original independent draws (or by generating the mixture first using independent Bernoulli component labels and then independent draws from the indicated conditional laws). Their prefix counts \(N_G,N_B\) satisfy \(N_G/N\to1-p,N_B/N\to p\) almost surely. We may apply the full-dimensional simultaneous prefix result to the first subsequence, which automatically covers the random subsequence prefix lengths embedded in the original sequence.

For 0<p<1 fix 0<ε<1. Use actual integer thresholds
\(k_G=\lceil\epsilon k\rceil\) and \(k_B=\lceil(1-\epsilon)k\rceil\). Any ball containing at least k labels in total contains either k_G good labels or k_B other labels: if both counts are smaller, their sum is at most k−1 by the ceiling identity. A threshold exceeding a component's sample size imposes no requirement. Along any N,R→∞ with R=N/k, both ratios \(R_G=N_G/k_G\) and \(R_B=N_B/k_B\) tend to infinity for positive corresponding component mass, and are at most a fixed constant times R. The good block's cost is \(o(R\ln R)\) on its simultaneous-prefix event. The other block, by the uniform sharp leading finite upper of main (09-switch.tex, thm:profile, b=1), has leading coefficient at most one relative to its own ratio, and \(R_B\le (p+o(1))R/(1-\epsilon)\). Repeated coincident labels can be perturbed preserving all finite strict ball traces and mapped back, exactly as in 88 Section 6. Thus the union of component nets has normalized leading limsup at most \(p/(1-\epsilon)\). Decrease ε along a countable sequence to zero. Cases p=0 and p=1 reduce to the proved full-dimensional result and the universal sharp upper, respectively. The fact that lower local dimension cannot exceed 3 a.e. was established by the simple cube-mass counting argument in 88.

## 7. Consequence and precise limits

Applied to the full-dimensional singular Salem hard laws from 86B–87, the measure and iid leading coefficients are both exactly zero, with the iid statement simultaneous on every sample prefix and threshold. Nevertheless the actual lower orders \(R\sqrt{\ln R}/g(R)\) at unbounded scales can dominate \(R\ln\ln R\). Thus positive codimension is necessary for a fixed compact law's positive leading coefficient, in the quantitative mass sense stated above. This does not resolve the finite-stock polynomial-window C1 question or give a distribution-free sublog bound. Nor does it yield a common nested net, a graph complexity upper, or a production ANN claim. No B2 or handbook question is addressed.
