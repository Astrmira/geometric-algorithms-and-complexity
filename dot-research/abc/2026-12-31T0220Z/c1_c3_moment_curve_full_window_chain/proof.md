# Sharp full-window nested-chain approximation constant 1/ln 2 on the actual 3D moment curve

This strengthens c1_c3_moment_curve_polynomial_window_nesting from two thresholds to requiring **one nested chain through all thresholds in an entire polynomial window**. It is an independent exact asymptotic tradeoff for the family of strict-general-position physical moment-curve stocks. It does not concern the fresh-net C1 question, in which no relation is required among the nets chosen at different thresholds.

## Statement

Fix \(0<a<b<1\), let \(I_N=[N^a,N^b]\cap\mathbb Z\), and take the rational integer stock \(p_i=(i,i^2,i^3)\) for \(1\le i\le N\). Its exact entire free-ball trace family is all unions of at most two index intervals (proved in the preceding note by cubic interpolation and positive fourth derivative). Let \(\tau_r\) denote its individually optimal strong-net size. Define
\[
 A_N=\min_{\{S_r:r\in I_N\}}
          \max_{r\in I_N}|S_r|/\tau_r,
\]
where each \(S_r\) is an original-label strong net at depth r and the whole family is nested, \(S_s\subseteq S_r\) whenever r≤s. Then
\[
                         \lim_{N\to\infty} A_N=\frac1{\ln 2}
                         =1.442695\ldots .
\]
All coordinates require O(log N) bits; the stock has no four coplanar and no five cospherical points. The two sides of this theorem use entropy and the classical nonlattice renewal theorem, respectively. The interval ratio is fixed, not dyadic. No independent guards or weak marks enter the proof.

## 1. Individually optimal even and odd thresholds

For a nonempty mark set of k labels let the k+1 unselected gap counts be \(g_j\) (end gaps and zero counts included). A missed union of at most two intervals has largest possible size equal to the sum of the two largest gap counts. Thus a strong r-net exists for that mark set exactly when those two counts sum to at most r−1.

As proved previously, \(\tau_{2u}=\lceil N/u\rceil-1\) for \(2u\le N\). For the odd threshold \(2u+1\le N\), feasibility implies second largest gap≤u and largest+second≤2u, so the total gap count is at most \((k+1)u\) for k≥1. This capacity is attained by all gaps of size u, decreasing sizes if needed. Thus
\[
           \tau_{2u+1}=\left\lceil\frac{N+1}{u+1}\right\rceil-1 .
\]
Both formulas give \(\tau_r=(2+o(1))N/r\) uniformly on the fixed interior polynomial window. We never use k=0 in this window because a ball containing the whole stock is heavy.

## 2. Turn any nested threshold family into one discrete insertion order

For the lower bound, take any qualifying nested family with ratio at most α=α_N. It suffices to analyze sequences with α bounded; any unbounded subsequence already satisfies the lower claim. List all members of the largest-threshold net first (arbitrary order within this set), then all labels newly entering whenever the threshold decreases, again in arbitrary order within each difference, and finish with every remaining label arbitrarily. Nested sets of equal size are equal, and any jump of several new labels is simply serialized. This produces one actual permutation of the N labels in which **every specified net is a prefix of exactly its cardinality**. No net property is asserted for a partially inserted jump merely from the jump itself.

Let \(u_{\min}=\lceil N^a/2\rceil\), \(u_{\max}=\lfloor N^b/2\rfloor\), so all even thresholds \(2u\) with \(u_{\min}\le u\le u_{\max}\) are specified. For an intermediate insertion count m define
\[
                       u_m=\lceil \alpha N/m\rceil .
\]
Use the integer interval
\[
 m_1=\left\lceil\frac{\alpha N}{u_{\max}-1}\right\rceil,\qquad
 m_2=\left\lfloor\frac{\alpha N}{u_{\min}}\right\rfloor .
\]
For sufficiently large N these are positive, ordered, below N, and for every m between them \(u_{\min}\le u_m\le u_{\max}\). Since \(\tau_{2u_m}=\lceil N/u_m\rceil-1\le N/u_m\),
\[
 |S_{2u_m}|\le\alpha \tau_{2u_m}\le \alpha N/u_m\le m .
\]
The first m labels of the insertion permutation therefore already contain that specified net. Hitting is monotone under adding labels. Consequently **every** intermediate insertion prefix, including tied and skipped cardinalities, is a strong net at depth \(2u_m\). Its two largest *unselected* gap counts sum to at most \(2u_m-1\).

At m selected labels insert two unselected bookkeeping endpoints, integer coordinates 0 and N+1 (they are not candidate marks). The continuous gap lengths are \(\ell_j=g_j+1\), with sum N+1. Write \(w_j=\ell_j/(N+1)>0\), so the w_j form a probability vector. Each single insertion exactly splits one interval into two positive lengths whose sum is the old length; no mass is removed. Because m≥1, there are at least two intervals. The preceding intermediate-prefix guarantee implies
\[
 w_{(1)}+w_{(2)}\le \frac{2u_m+1}{N+1}
 \le 2a_m,\qquad
 a_m=\frac{\alpha}{m}+\frac{2}{N+1}.
\]
The second inequality uses \(u_m\le\alpha N/m+1\). The deterministic sequence a_m is decreasing; no continuity of any tie-broken net size is needed.

## 3. An entropy bound that correctly pays for the single largest-gap exception

Write \(H_m=-\sum_j w_j\ln w_j\), and let the largest-gap excess be
\[
                   E_m=(\max_j w_j-a_m)_+ .
\]
The top-two constraint means at most one current interval is larger than a_m; also every interval is at most 2a_m.

At one insertion from m to m+1, suppose an interval of length w is split into b≥c>0, b+c=w. The exact entropy increase is
\[
                   H_{m+1}-H_m=w h(c/w),
 \quad h(z)=-z\ln z-(1-z)\ln(1-z).
\]
Temporarily measure the largest post-insertion excess against the **same** a=a_m; call it \(E'_{m+1}=(\max_j w'_j-a)_+\). We prove the one-step bound
\[
 H_{m+1}-H_m\le a\ln2+\ln3\,(E_m-E'_{m+1}).
\]

If w≤a, the entropy gain is at most a ln2. Splitting an ordinary gap does not alter existing exceptional excess, so the second term is zero and the bound holds.

Otherwise w>a is the single exceptional gap. Put e=w−a>0. The other gaps are all at most a. The excess drop at unchanged threshold a is therefore
\[
 E_m-E'_{m+1}=e-(b-a)_+=\min\{e,c\}.
\]
If c≥e, use \(w h(c/w)\lew\ln2=a\ln2+e\ln2\). If c<e, the tangent upper bound for binary entropy at z=1/4 (equivalently, nonnegative relative entropy against Bernoulli(1/4)) gives
\[
 w h(c/w)\le w\ln(4/3)+c\ln3.
\]
Here w≤2a, and \(2\ln(4/3)=\ln(16/9)<\ln2\), so this is at most \(a\ln2+c\ln3\). Both cases prove the displayed inequality with the actual excess drop. This is the key step; simply bounding the largest gap by 2a would give the wrong factor.

Changing the excess threshold from a_m to a_{m+1} increases the positive-part excess by at most a_m−a_{m+1}. Hence
\[
 E'_{m+1}\ge E_{m+1}-(a_m-a_{m+1}).
\]
Summing the one-step bounds along the serialized insertion order,
\[
 H_{m_2}-H_{m_1}
 \le \ln2\sum_{m=m_1}^{m_2-1}a_m
       +\ln3(E_{m_1}-E_{m_2}+a_{m_1}-a_{m_2}).
\]
Because \(0\le E_{m_1}\le a_{m_1}\), the second term is \(O(a_{m_1})\); there is no repeated charge for an exceptional gap surviving many insertions. Moreover
\[
 \sum_{m=m_1}^{m_2-1}a_m
 =\alpha\ln(m_2/m_1)+O(\alpha/m_1+m_2/N).
\]

The initial entropy is at most \(\ln(m_1+1)\) by concavity. The endpoint maximum weight is at most \(2a_{m_2}\), so
\[
 H_{m_2}\ge -\ln(2a_{m_2})
           =\ln m_2-\ln(2\alpha+O(m_2/N)).
\]
For bounded α, the endpoint entropy difference is at least \(\ln(m_2/m_1)-O(1)\). Both m_1,m_2 diverge, m_2/N→0, and \(m_2/m_1\sim N^{b-a}\) because the factor α cancels. Comparing these inequalities and dividing by the diverging logarithmic ratio gives
\[
                    \liminf \alpha_N\ge1/\ln2 .
\]
This lower bound uses only even thresholds within the window and applies a fortiori when every integer threshold is required.

## 4. A nested continuous splitting tree of optimal limiting cost

Choose arbitrary fixed \(0<p<1\), \(q=1-p\), with \(\ln p/\ln q\) irrational. Such p can be chosen as close to 1/2 as desired. For a fully explicit nonlattice rational family, take \(p=k/(2k+1)\), \(q=(k+1)/(2k+1)\), positive integer k. If the two logs had a rational ratio, then positive integers A,B would satisfy \(p^A=q^B\). Since both fractions have denominator 2k+1 coprime to their numerators, comparing prime exponents of that denominator forces A=B and then p=q, impossible.

Generate one infinite binary partition tree of [0,1]: each interval is split at its p fraction into children of fractions p,q. For a cutoff ε>0, split exactly all tree nodes whose length is **strictly larger** than ε and stop at leaves of length≤ε. This finite truncated tree (for fixed ε) gives a nested family as ε decreases. Denote its leaf count by L(ε). We use the classical nonlattice key renewal theorem for the next-display limit; it is the only probabilistic theorem invoked in the upper bound.

Choose a uniform random location on [0,1]. Its path through this deterministic partition independently chooses children of fractions p and q with corresponding probabilities p and q. The successive negative-log length increments X are i.i.d. with values \(-\ln p,-\ln q\), probabilities p,q, and mean \(\mu=H(p)=-p\ln p-q\ln q\). Write \(S_0=0,S_n=X_1+\cdots+X_n\).

Let \(I(\epsilon)\) be the number of **internal** nodes of the truncated binary tree, so \(L(\epsilon)=I(\epsilon)+1\). Put \(t=\ln(1/\epsilon)\). Every internal node has length strictly greater than ε (so its negative log is strictly below t), and conversely every node of such length has all ancestors even longer, so is internal. Size-biased sampling of the random path gives the identity
\[
 e^{-t} I(e^{-t})
 =\sum_{n\ge0}\mathbb E\left[e^{-(t-S_n)}\mathbf1_{\{S_n<t\}}\right].
\]
Indeed at depth n each node of length w has path probability w, multiplied by \(e^{-(t-(-\ln w))}=e^{-t}/w\); its contribution is exactly \(e^{-t}\) if that node is internal and zero otherwise. Thus the identity counts every internal node once.

Now let \(z(s)=e^{-s}\mathbf1_{\{s>0\}}\) on the real line and let U be the renewal measure \(\sum_{n\ge0}\mathcal L(S_n)\). The right side is \(\int z(t-s)\,dU(s)\). The classical **nonlattice key renewal theorem** applies since X is positive, bounded, nonlattice, with finite mean μ, and z is nonnegative and directly Riemann integrable (one bounded jump and an exponentially decaying tail). It gives
\[
       \lim_{t\to\infty}\int z(t-s)\,dU(s)
       =\frac1\mu\int_0^\infty z(s)\,ds=\frac1{H(p)}.
\]
For the standard key renewal theorem in this exact form see, for example, Parimal Parag's IISc lecture notes *Key Renewal Theorem* (https://parimal.ece.iisc.ac.in/courses/spqt/2022/lecture-12.pdf), statement for directly Riemann integrable z and nonlattice renewal increments. We use it only here; the lower bound is elementary.

Importantly, \(z(0)=0\) matches the strict split condition exactly, including every cutoff tied with a tree weight. There is no unaddressed equality-at-renewal or overshoot convention. Since L=I+1, we obtain
\[
                    \lim_{\epsilon\downarrow0}\epsilon L(\epsilon)=1/H(p).
\]
The limit applies along every real cutoff tending to zero, so the error is uniform when a whole interval of cutoffs tends to zero. The upper construction itself is deterministic; the renewal calculation is a weighted count of nodes of its fixed partition tree.

## 5. Integer rounding and whole-window upper bound

Scale the continuous partition to [0,N+1]. Use cutoff
\[
                         \epsilon_r=(r-1)/(2(N+1))
\]
at threshold r in the specified window. Round each tree cut coordinate on the scaled interval to the nearest integer with a fixed deterministic tie rule, once and for all. For sufficiently large N, no two cuts in the finest required partition round to the same integer and no cut rounds to an endpoint: every final leaf is a child of a split parent of length>ε, so its length is >min(p,q) ε. At the smallest required r, this is a scaled length growing at least as a positive constant times \(N^a\) and hence exceeds one. All coarser partitions have no smaller leaf sizes. Thus the rounded cuts are genuine distinct original labels 1,...,N. Even if a finer unused partition would have collisions, it is irrelevant. Ties in rounding are consistent across all thresholds.

Every real leaf length before rounding is at most \(\epsilon_r(N+1)=(r-1)/2\). Rounding its endpoints (outer sentinels remain fixed) increases the resulting integer interval length by at most one. The corresponding unselected gap count is that integer length minus one, so it is at most \((r-1)/2\). In particular its two largest gap counts sum to at most r−1. The exact entire two-interval ball trace family is therefore hit. Since finer cutoff trees retain every old cut, and the rounding is fixed, the resulting original-label strong nets are nested for every integer threshold r in the window, including odd thresholds.

Their sizes are \(L(\epsilon_r)-1\). The largest ε_r in the window tends to zero, and the smallest r grows; hence uniformly
\[
 \frac{|S_r|}{\tau_r}
 \le (1+o(1))\frac{2(N+1)}{(r-1)H(p)}\frac{r}{2N}
 =\frac1{H(p)}+o(1).
\]
For each fixed nonlattice p this establishes \(\limsup A_N\le1/H(p)\). Taking the above rational p values tending to 1/2 gives \(\limsup A_N\le1/\ln2\). Together with Section 3 the theorem follows.

The upper bound uses actual points of a fixed stock, not weak placements; rounding is part of the proof. No assumption about a smoothly changing threshold schedule, absence of cardinality jumps or nonexistence of discrete ties enters either direction. The resulting nesting ratio is for a *single chain through the whole polynomial window*; it is stronger than the independently proved maximum two-threshold loss (1+sqrt2)/2 on this same stock. It says nothing negative about the possibility of fresh-net C1 full-log stocks, because this stock's individual threshold optima remain linear in N/r.

Dependencies: c1_c3_moment_curve_polynomial_window_nesting for exact trace and even-threshold proof, classical nonlattice key renewal/Blackwell theorem for upper leaf asymptotics only.

## 6. Exact entropy, renewal-count, and rounding controls

The self-contained replay verifies the one-step entropy inequality for all 16,206 integer split triples with threshold a≤36, including 12,159 exceptional-parent cases and 7,770 small-child-excess cases, by exponentiating it to the exact integer inequality \(w^w\le2^a3^{\min((w-a)_+,c)}b^bc^c\). Thus no floating logarithm is used for this control. Three independently ordered continuous integer-gap insertion sequences (random, greedy balanced, and adversarial left-to-right on N=61,128,233) provide 419 actual split checks; the excess drop, monotonic two-top-gap shrinkage, threshold Lipschitz allowance and final telescoping bound hold exactly in doubled integer length units.

For rational p=k/(2k+1), k=2,5,10,50, the tree's internal-node count is independently evaluated at six rational cutoffs ε=10^{-3},10^{-6},10^{-12},10^{-24},10^{-48},10^{-96}. At depth n with a left children and n-a right children, the exact BigInt comparison of \(k^a(k+1)^{n-a}10^j\) with \((2k+1)^n\), weighted by the binomial multiplicity, counts precisely the strictly split nodes. All 24 leaf counts and epsilon-times-leaf values are recorded. They are finite controls of the counting identity, **not** substituted for the nonlattice renewal theorem or claimed to approximate the limit uniformly at these modest log scales; near-half p can converge slowly.

Six separate rounded integer-stock chains on N=2,000 and 10,000, with p=2/5,5/11,10/21, use exact rational node positions, exact strict cutoff tests, and deterministic nearest-integer rounding. They check all 1,494 integer thresholds in their prescribed interior polynomial windows, including ties and cardinality jumps. The rounded marks are distinct and genuine original labels; at every threshold the actual largest two unselected gaps sum to below r. They additionally serialize the rounded marks into insertion orders and verify the specified-net-prefix inclusion and intermediate top-two-gap condition at 4,784 insertion cardinalities where the proof invokes u_m. Observed finite whole-window ratios need not be near the final constant yet, which is an asymptotic renewal result. All replay checks pass.
