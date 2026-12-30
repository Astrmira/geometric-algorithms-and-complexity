# Costly polynomial-threshold ball families: scale-free anisotropic dispersion obstruction via VC package tails and weighted bag entropy

This connects C1's central polynomial threshold question with the sparse-incidence machinery in C2. It is a necessary structural theorem, not an answer to simultaneous all-scale existence. It improves the scope of main note 112 in three independent ways: the package-tail argument no longer loses a factor polynomial in k or patches with all k points; the entropy information scale is R=N/k rather than N; and comparison splits are by weighted rank, without any numerical height bit bound. Independent anisotropic normalization may have arbitrary aspect ratio along a specified finite coordinate library.

## 1. Set-up and conclusion

Let N distinct stock labels carry a finite family \(\mathcal I\) of distinct true ball traces, each of exactly k hits. Let R=N/k≥N^a for a fixed a>0 (this includes the polynomial windows in C1 and the critical log threshold in C2). Assume its strong transversal number satisfies
\[
                           \tau(\mathcal I)\ge\gamma R\ln R
                                                        \tag{1}
\]
for a fixed gamma>0. All constants below may depend on a,gamma and a fixed marked fraction c>0. No real-coordinate or radius precision assumption is made. The finite family size is polynomial in N, by the fixed VC dimension (or the parameter-space arrangement bound).

There is a dual probability distribution μ on the actual traces with exponential overlap tails at scale ln R. For this distribution, we prove the following necessary condition. Fix a library of coordinate pairs of independent real affine scalar functions on physical R³; it may have \(R^{o(1)}\) members and the choices may depend on N, but these coordinate pairs are fixed for the stock rather than chosen freely after each query. Given any \(\omega=\omega_N\to0\) with \(\ln(1/\omega)=o(\ln R)\), define a trace to be dispersed if it has some chosen G of ≥ck hit labels and one coordinate pair from this library, with both positive coordinate ranges D_X,D_Y, such that individually normalized planar labels
\[
         u_p=((X(p)-\min X(G))/D_X,\ (Y(p)-\min Y(G))/D_Y)
\]
have
\[
       \Pr_{p,q,r\ \mathrm{iid\ uniform\ in}\ G}
          \big({\rm area}(u_p,u_q,u_r)<\omega^3\big)\le \mu_0 .
                                                        \tag{2}
\]
For constants \(\mu_0>0,\delta_0>0\) sufficiently small, the μ-mass of **all** such traces is at most \(R^{-\delta_0}\), for sufficiently large N. In particular a costly family cannot have even subpolynomial μ-mass on normalized dispersed traces at arbitrary aspect ratio and precision.

We retain (1)'s k-uniform quantifier for clarity; no assertion about arbitrary overlap or arbitrary thresholds is made without that quantifier. No joint statement across r is asserted. The theorem applies to each individual threshold in the polynomial window. To transfer a cost statement that only uses traces of variable size, one must separately extract the relevant uniform/comparable-size bank with certified cost, rather than truncate traces and silently lose exclusive affine separation.

## 2. A density-scaled exponential overlap distribution

We first give a self-contained improvement of the package step in main note 112. Set
\[
                            \lambda=\gamma\ln R/(8k).
\]
Since \(\tau≤N\), (1) implies gamma ln R≤k, so λ≤1/8. Let A be any one trace and 1≤t≤k. Its package \(\mathcal B(A,t)\) contains all I with |I∩A|≥t. Choose a global independent Bernoulli sample of stock labels at rate λ. Its restriction to A is a Bernoulli sample of a k-label stock from a family of fixed VC dimension.

The probability that this sample fails to meet some t-heavy subtrace on A is bounded by
\[
          C_d(1+\lambda k)^{O(d)}\exp(-c_d\lambda t).
                                                        \tag{3}
\]
The important prefactor depends on λk=Theta(ln R), not k. Here is one standard double-sample justification. The Bernoulli size is at least \(s=\lfloor\lambda k/2\rfloor\) except with probability \(e^{-c\lambda k}\), by Chernoff. Conditional on its size, it is a uniform subset; the failure probability for a uniform s-subset is no larger than for s independent uniform draws (augment the distinct labels of those draws to a uniform s-subset). Use an independent ghost sequence of s draws. Conditional on any missed t-heavy witness, with probability at least 1/2 its ghost sample has at least st/(2k) marked occurrences when st/k is above a fixed constant, by the binomial variance or Chernoff bound. At smaller st/k the desired estimate with enlarged C is trivial. On the combined 2s sample positions there are at most (2s+1)^d possible trace patterns by Sauer's bound (repeated labels cause no problem). Randomly split these positions into the two equal samples. For a pattern with at least st/(2k) marked positions, the probability all are on the ghost side is at most \(2^{-st/(2k)}\). Union bound over these patterns proves (3), absorbing the initial Chernoff event. Constants can cover bounded s as well. The same argument at sample size \(C(k/t)\ln(2+k/t)\) guarantees existence of a deterministic strong t-net on A. Use its size upper bound
\[
                         F(k/t)=C_d(k/t)\ln(2+k/t).
\]

Consider weighted set cover on the universe \(\mathcal I\) with the packages \(\mathcal B(A,t)\), each assigned cost
\[
        w(A,t)=C(1+\ln R)^{O(d)}F(k/t)
                             \exp(-\sigma(\ln R)t/k),       \tag{4}
\]
where \(\sigma=c_d\gamma/8>0\) and C is large enough for (3) times the deterministic t-net size. Packages cover the universe, e.g. t=k for A itself. For any chosen integer package cover, start with the global Bernoulli sample. If a package contains an unhit trace, add its deterministic strong t-net inside A. That net meets every original trace in the package, by definition of its t-heavy intersection with A. The final stock hits all original queries. The expected size is at most λN+sum of (4) over the chosen packages. Since λN≤τ/8, every integer package cover costs at least 7τ/8. Weighted set cover has integrality gap at most 1+ln|\(\mathcal I\)|=O(ln N) (e.g. the usual weighted greedy charging proof); thus the fractional minimum is at least cτ/ln N. Its linear-program dual is a nonnegative measure on individual queries with total mass this minimum and package masses at most their assigned costs. Normalize by its total mass to obtain μ.

In particular, for every fixed trace A and integer t,
\[
 \mu\{I:|I\cap A|\ge t\}
    \le \frac{C(1+\ln R)^{O(d)}\ln N}{R\ln R}\,F(k/t)
                           e^{-\sigma(\ln R)t/k}.           \tag{5}
\]
For every fixed theta>0, uniformly for t≥theta k this is
\[
                        R^{-1+o(1)}e^{-\sigma(\ln R)t/k}.   \tag{6}
\]
Here R≥N^a absorbs the polylog factors and the fixed F(1/theta). This is the new threshold-scale overlap tail. It applies to costly k=Na banks, not only k=Theta(ln N). It does not estimate the t≪k normalization factor by a constant.

## 3. Shared color bags with small code entropy

Assume toward contradiction the dispersed subfamily has μ-mass at least \(R^{-\delta_0}\). Choose one witnessing marked subset/coordinate pair per such column and restrict and normalize μ to this subfamily. Then the upper bound (6) has prefactor \(R^{-1+\delta_0+o(1)}\). All subsequent probabilities refer to this restricted distribution. In particular the factor δ_0 is kept explicit, not discarded as o(1).

Apply the pointwise light-LCA scale codes independently in the two chosen axes from the preceding anisotropic packet, with far threshold omega³/10. Bad-area dispersion implies the unchargeable fraction on each axis is at most \(\mu_0^{1/3}\), so ≥half of the marked labels remain. Each retained label has only \(R^{o(1)}\) possible common normalization groups, uniformly even for arbitrary real scales, since the axis pair library and the scale-code lists are subpolynomial in R. The common projected boxes are bounded. Quantize at mesh a small constant multiple of omega³ and discard bins of size below
\[
                         b=\max(1,\lfloor c_1k\omega^6\rfloor)
\]
for fixed small c_1. The surviving set G' has ≥c_2 k labels for a fixed c_2>0 depending only on c, not on the later small accuracy parameter eta. All bin bags have ≥b labels. Since omega is subpolynomial,
\[
                              \ln(k/b)=o(\ln R).            \tag{7}
\]
As explained in the density-bag entropy packet, triple dispersion after constant-fraction retention implies every strip of radius rho=a small constant times omega³ contains a small fraction of the surviving labels, hence the same for a slightly smaller strip on their weighted bin centers. Choose \(\mu_0\) sufficiently small in terms of eta, use the uniform bag-sampling lemma there, and obtain K=K(eta) colors whose common bin centers are strip dispersed (at most eta K centers in any radius-rho strip, with suitable fixed mesh slack). Their bag-normalized overlap satisfies, for every other actual query A,
\[
                      w_I(A)\le |I\cap A|/(c_2k)+\eta .
                                                        \tag{8}
\]
Repetitions of a color bin are permitted. Sampling is done once per column; colors' bag contents are the actual G' labels in the recorded cells. The group code J consists of axis pair, two normalization codes and the ordered K bin indices. Given any mark selected from these bags, its possible J codes number \(R^{o(1)}\): the extra color code count \(O(\omega^{-6K})\) is subpolynomial for fixed K. This is precisely where the pointwise scale-code lemma, rather than an amortized product, is used.

Draw query I with the restricted μ, color G independently uniformly from K, and label P uniformly in its chosen bag. Then
\[
                   H(J\mid P,G)=o(\ln R),\qquad
                   H(P\mid I,G)\ge\ln b .                 \tag{9}
\]
In each common group construct robust heights T_I as in the bag packet, allowing weighted deletion cost u_*=1/100. Pair-exclusive true ball labels are strictly affine separable; the common affine normalization preserves this. Thus every pair with |I∩A|≤theta k has distinct heights and strictly ordered separators, for a sufficiently small **fixed** theta>0, by (8) (choose theta≤c_2u_*/4 and eta≤u_*/4). It follows that each tied-height block within a group has restricted μ-mass at most
\[
                            R^{-1-\beta+\delta_0+o(1)},    \tag{10}
\]
where \(\beta=\sigma\theta>0\): fix one column in the block and apply (6) to it. This works also for a singleton block, since a query intersects itself in k labels. Importantly theta, beta depend on c_2, gamma but do not shrink with arbitrarily small eta.

## 4. Weighted rank cuts and conditional overlap reference selection

Fix \(\alpha=\beta/4\). Stop a node when its total restricted μ-mass \(p_v\le R^{-1-\alpha}\). For sufficiently small δ_0<β/4, every tied-height block at a nonterminal node has relative mass \(R^{-\beta/2+o(1)}=o(1)\) by (10). In each group sort heights and split by weighted median **between entire tied blocks**, choosing the boundary nearest half the mass. Each child has at most 2/3 of its parent's mass for large N. Thus all branches stop within \(O(\ln R)\) levels; the constant depends only on alpha. No magnitude or spacing of heights or of their enclosing intervals is used. Let V_i be the node (including its group code) at level i, carrying already stopped nodes unchanged.

At active node v, define a relative overlap threshold
\[
 \xi_v=\eta+
   \frac{(\ln(1/p_v)-\ln R)_++\delta_0\ln R+a_R}{\sigma\ln R}
\]
with \(a_R=o(\ln R)\) chosen above the log of the prefactor in (6) plus \(4\ln\ln R\) and rounding constants. It can be chosen uniformly across all v and all t≥eta k, because eta is fixed and (5) controls those prefactors. If \(\xi_v\) exceeds one use the trivial bound below. For any fixed column A, conditional on v, by (6) the probability another column I has |I∩A|>k ξ_v is at most \(O((\ln R)^{-3})\); use integer ceilings with no effect other than the above rounding constant. Denote this small failure probability by e_R. For small overlaps the weighted bag costs in both directions are bounded using (8) by
\[
 u_v=C\left(\eta+\delta_0+
   \frac{(\ln(1/p_v)-\ln R)_++a_R}{\ln R}\right).            \tag{11}
\]
The constant C depends on c_2, sigma but not eta,delta_0. If u_v≥u_* simply charge conditional entropy at most ln2; this is paid by a constant times u_v in the error bookkeeping.

Otherwise within the left child take the last two successive groups of entire height blocks, each of mass between eta p_v and 2eta p_v, and within the right child the first two such groups. For large R their existence follows from the median balance and the o(eta p_v) maximal tied-block mass. Ignore these four bands for endpoint draws. Select reference columns B,C,D,E one from each band in this ordering. By the conditional tail bound, for any previously selected fixed reference the fraction of the next band bad for small overlap is at most e_R/eta. A sequential selection of the four references can thus ensure all reference pairs have overlap ≤k ξ_v, hence all their deletion costs ≤u_v. The reference heights are strictly increasing. No endpoint eligibility inside equal-height blocks is problematic: any comparison with overlap below threshold automatically has a distinct height by the robust-height construction.

Given v,G,P draw independently a second column from the posterior of I conditional on this information and use its median side to predict the original's. The two draws have exactly the same marginals, namely restricted μ in node v times uniform color and the stipulated within-bag conditional label law. If their sides differ, ignore the event either lies in the four reference bands (cost O(eta)), or has large overlap with some reference (cost O(e_R)). Otherwise endpoints L,R satisfy L<B<C<D<E<R with every adjacent comparison having deletion cost ≤u_v. The common label P is in neither the left outer B nor right outer E except probability O(u_v), by the bag-normalized overlap costs and the endpoint marginal law. The four adjacent affine-difference color exceptions from the preceding bag lemma cost O(u_v+eta): for each end difference its exception count is bounded conditionally on that endpoint column and its fixed references, with uniform G, and middle differences are fixed. If none occurs then summing those four affine graph differences contradicts the two exclusive-label inequalities at the same P, exactly as in the rank-order proof. Thus the split-side prediction error is at most \(C'(\eta+u_v+e_R)\) when the latter is small. For larger bounds use constant entropy ln2 (or an independent fair guess). Posterior independent prediction converts this error into the usual binary entropy bound. In particular conditional-entropy costs are controlled by the average of these node errors and concavity, with no height-gap error.

## 5. Effective density scale controls the entropy recurrence

All logs/entropies in this section are natural. Put
\[
                         z_i=H(V_i\mid P,G)/\ln R .
\]
By (9), z_0=o(1). In any node v and color G, P is a mixture of uniform distributions on bags of size ≥b. Consequently its conditional probability at any label is at most 1/b. Bayes' identity for observed (V_i,P,G) gives
\[
  p_{V_i}=\Pr(V_i\mid G)
     =\Pr(P\mid G)\Pr(V_i\mid P,G)/\Pr(P\mid V_i,G)
     \ge b\,\Pr(P\mid G)\Pr(V_i\mid P,G).
\]
Here \(\Pr(V_i\mid G)=p_{V_i}\) since the node depends on I alone and G was chosen independently uniformly. This crucial bound replaces the crude ambient label count N by N/b. The random information excess
\((-\ln\Pr(P\mid G)-\ln N)_+\) has expectation at most one, since at each G there are at most N labels and its tail at t is at most \(e^{-t}\). Taking positive parts relative to ln R and expectations yields
\[
 \mathbb E(\ln(1/p_{V_i})-\ln R)_+
       \le H(V_i\mid P,G)+1+\ln(k/b)
       = (z_i+o(1))\ln R                                  \tag{12}
\]
by (7).

Use (11),(12) to average the split-side error over nodes, already stopped nodes contributing zero. Its bound for small z_i is \(C''(\eta+\delta_0+z_i+o(1))\). Concavity of binary entropy and chain rule thus give, as long as z_i is a sufficiently small fixed constant,
\[
 z_{i+1}\le z_i+
      \frac{C_1}{\ln R}(\eta+\delta_0+z_i+o(1))
          \ln\frac{e}{\eta+\delta_0+z_i+o(1)} .
\]
All constants C_1 and maximum number \(C_2\ln R\) of levels are fixed independently of eta,delta_0. Set \(y_i=z_i+2(\eta+\delta_0)\) for large R (dominating the uniform o(1)). While y_i is small the recurrence implies
\[
 \ln(e/y_{i+1})\ge (1-C_3/\ln R)\ln(e/y_i).
\]
Indeed divide the additive increment by y_i and use ln(1+x)≤x. Over at most C_2 ln R steps the decay of this logarithm is at most a fixed multiplicative constant. Choose eta,delta_0 sufficiently small in terms of that constant and alpha (also satisfying the earlier inequalities), then choose mu_0 in terms of that eta. Since z_0=o(1), the final z_i is less than alpha/2, by applying the preceding estimates up to the first potential crossing of that bound.

On the other hand every final node has mass ≤\(R^{-1-\alpha}\). Hence \(H(V_{\rm final})\ge(1+\alpha)\ln R\). The independent color G does not change that entropy. The effective label information is at most
\[
 H(P\mid G)-H(P\mid V_{\rm final},G)
                  \le\ln(N/b)=\ln R+o(\ln R)
\]
again because the conditional law is a mixture of size-b-or-larger uniform bags. Therefore
\[
 H(V_{\rm final}\mid P,G)\ge(\alpha-o(1))\ln R,
\]
contradicting the recurrence. This proves the asserted \(R^{-\delta_0}\) bound for the dispersed subfamily.

## 6. Scope

The overlap distribution and the density entropy proof apply to arbitrary coordinate precision and true free 3D balls; no actual low-codegree assumption was imposed. The geometric normalization uses only two specified independent affine axes, a subpolynomial library of possible such axes, and a fixed retained marked fraction. It does not remove a genuinely query-dependent affine trend whose transverse scale is below every allowed direction approximation. It does not exclude recursively shrinking/lacunary marks that fail normalized triple dispersion. For costly families it gives a stronger geometric and density-scale necessary condition, including the central polynomial threshold regime of C1. It is **not** a construction or disproof of a single all-scales expensive stock, nor a proof that logarithmic-bit free balls cannot achieve the critical profile. It also does not infer that the distribution's low pair-overlap is uniform; that is exactly why the weighted conditional comparisons were needed.

Source dependencies: main note 112 (the package-duality and expensive-distribution idea, here modified in the VC sampling and density scale), earlier bit-free projected rank entropy packet (four-reference affine sign comparisons), pointwise light-LCA anisotropic dispersion packet (scale codes), density-bag rank entropy packet (bag sampling, robust deletion costs and effective information). The VC Sauer bound, Chernoff estimate, planar centerpoint theorem, elementary interval Helly, weighted set-cover fractional gap and entropy inequalities used here are standard and were stated with their precise roles above. No external copyrighted material was reproduced.

## Independent exact replay

The companion replay uses two actual rational axial-ball banks with K=256 antipodal unit-circle colors, 6 and 9 ball layers, private bag populations 3 and 4, and adjacent-pair shared labels placed only in two colors. The heights are separated at 2^-100 and 2^-240 scales. Maximum absolute overlaps are 12 and 16 (larger than the minimum bag sizes), yet exact maximum bag-normalized deletion cost is only 1/192, so the robust deletion cost rather than per-bag absolute overlap is the relevant quantity. Literal squared-distance powers and rational circle constraints are checked. Antipodality at the common centerpoint and the minimum rational nonzero triangle-area bound justify the strip line-crossing control; central height-mark survival under the stipulated normalized deletion cost verifies the robust witness mechanism. The exact posterior draws at a weighted median-side split have disagreement probabilities 1/1176 and 1/1584.

There are 112,104 exact physical sphere signs, 102 normalized deletion costs, 14,040 effective density Bayes inequalities, and 155 exact strict-height/separator comparisons. An implicit real axial-ball bank of 8,192 layers at 2^-1000 height separation additionally replays weighted mass-median splits and four-reference band choices avoiding the only possible adjacent-layer overlaps: 90 active nodes, 91 terminal nodes, depth seven, 360 selected references and another 450 exact order/sign controls. This implicit bank audits the quantile logic, not the expensive-family hypothesis. A final independent contiguous-interval true-ball control checks 246 actual t-traces and deterministic t-net hits, computes exact Bernoulli missed-package probabilities by run-length DP in twelve stocks, and verifies twelve with/without-replacement uniform-sampling inequalities by exact onto-function counting. These finite controls audit the mechanisms, not an attempted proof of the asymptotic entropy bound by examples.
