# B3 fixed-count planted triples: sharp logarithmic exact-recovery threshold

## Contract and result

Use B3's original p=13/25 model: hidden labels sigma_i∈{0,1} are iid Bernoulli p conditional on a nonempty high set. Given sigma, independently draw exactly m unordered triples of distinct vertices with probability proportional to f_j, where j counts high labels and

    f=(0,25/13,25/169,3925/2197).

The observation is the unordered multiset, including multiplicity. Exact recovery means the **entire labeled vector**, not detection or small fraction of errors. Put q=1−p and define

    r0=(0,24/25,1/25),  r1=(144/325,24/325,157/325);
    F(t)=(24/25)13^(−t)+(1/25)(157/13)^t,
    t* = log(24 log(13)/log(157/13))/log(157),
    J = 3[1−F(t*)],  a*=1/J.

Then \(t_*=0.63430249\ldots\) is in (0,1), \(J=1.85126934\ldots\), and \(a_*=0.54016991\ldots\). For \(m/(n\log n)\to a\):

- If \(a>a_*\), there is an exact-recovery estimator with probability tending to one.
- If \(a<a_*\), the exact-recovery probability of every estimator tends to zero.

This includes the optimal information-theoretic threshold for the stated fixed-count model, not a threshold for polynomial time. The upper uses an exponential coarse initializer. The equality point is not resolved. It does not replace density-four detection/recovery-of-most-vertices or the linear-degree SoS result. At any fixed \(m/n\), exact recovery is impossible, even though strong weak/partial recovery can hold. Compare Zhang and Tan's [general hypergraph SBM threshold](https://arxiv.org/abs/2105.04770) for independent-edge models and the generalized Chernoff–Hellinger mechanism. That threshold is methodological precedent; the fixed number of draws, normalization, retained multiplicity, and one genuine zero rate are handled directly here. We make no novelty claim for the generic divergence formula.

## 1. Exact normalization and local marks

Write \(Z_\sigma=\binom n3^{-1}\sum_e f_{\#\sigma(e)}\), so a triple has probability \(f_j/[\binom n3 Z_\sigma]\). This normalization depends **only** on overall high count. Uniformly for \(|n^{-1}\sum\sigma_i-p|=o(1)\), \(Z_\sigma=1+o(1)\): distinct-vertex triple type probabilities converge to \(\binom3j p^j q^{3-j}\), and \(f\) is bounded and has limiting mean one. The typical-label event has probability tending to one even under the nonempty conditioning.

For a specified vertex of true label d, mark an incident draw by the number j of high peers (the two other vertices). At typical labels, for each j with positive mass, the one-draw probability of an incident mark j is \((3/n)(r_{d,j}+o(1))\), uniformly over vertices, because

    r_{d,j} = binom(2,j) p^j q^(2-j) f_(j+d).

For d=0, j=0 is exactly impossible. Both rows sum to one, so both limiting incidence rates are \(3m/n\), and it is the mark types rather than expected degree that carry signal. For j=1,2 the per-edge high/low likelihood ratios are exactly \(1/13,157/13\). Set their logarithms to \(w_1=-\log 13,w_2=\log(157/13)\). On the common positive support of the two rows, \(F(t)=\sum_{j=1,2}r_{0,j}^{1-t}r_{1,j}^t\), and the formula for \(t_*\) solves \(F'(t_*)=0\); its location and strict convexity justify the minimum.

## 2. Achievability without assuming a clean coarse initializer

From the observed unordered multiset choose a randomized uniform order (for repeated triples, equivalent to randomly permuting their slots). Conditional on labels the result has exactly the original iid ordered law by exchangeability; thus the prefix and suffix are independent conditionally on the labels. Use the first \(m_1=\lceil n\log\log n\rceil\) draws for coarse fitting. Choose any high set with high fraction within \(n^{-1/4}\) of p and with no observed all-low triple. The truth is available with high probability. Put \(\delta_n=(\log\log n)^{-1/12}\). Any such candidate with Hamming error at least \(\delta_n n\), at typical truth margin, mislabels at least \(\delta_n n/3\) true highs as low because the two high counts differ by at most \(2n^{3/4}\). An edge consisting of three of these vertices has planted probability at least \(C\delta_n^3\) summed over the corresponding triples, with C>0 fixed, but is forbidden by the candidate. Union over all \(2^n\) candidates gives the failure bound \(2^n\exp(-C m_1\delta_n^3)=o(1)\). The initializer has at most \(\delta_n n=o(n)\) errors without needing to determine them. If \(a>a_*\) and \(m/(n\log n)\) is unbounded, one may first retain a fixed \(a'>a_*\) fraction on the \(n\log n\) scale by choosing the appropriate fixed smaller count.

On the remaining draws mark each incident edge by the coarse estimated high-peer count. Score each vertex by summing \(w_j\) over its incident draws, giving nonincidence score zero, and use a fixed \(w_0=A>0\). Predict high iff the score is positive. A lone erroneous peer must **not** trigger an infinite hard-zero likelihood; the finite clipping is needed. Conditional on truth and the initializer, the true marks are changed only on triples incident to a coarse error other than the target vertex. The total probability of these draws is \(O(\delta_n/n)\) for each target, uniformly, by the bounded pair kernel and typical global normalizer. Consequently the single-draw moment is, for true class d and either fixed exponent u used below,

    1 + (3/n)[ sum_j r_(d,j) e^(u w_j) − 1 + o(1) ],

uniformly. The \(o(1)\) may depend on fixed A. Apply Chernoff with exponent \(t_*\) to a low vertex's wrong-side score and exponent \(t_*-1\) to a high vertex's wrong-side score (including zero harmlessly). The two bracket sums prior to subtracting 1 are

    F(t*),   F(t*) + r_(1,0) exp(−(1−t*) A),

respectively. For fixed \(a>a_*\), choose A sufficiently large that both exponents after multiplying by \(3a\) have magnitude larger than \(1+\epsilon\) for some \(\epsilon>0\). Then take n large. Each error probability is \(O(n^{-1-\epsilon/2})\) on the typical coarse success event; union across n finishes. The introduced random order is an algorithmic device, not an additional observation or a replacement model.

## 3. Impossibility from actual strictly improving swaps

Choose any fixed \(b\) satisfying \(a<b<a_*\), and first draw a total \(M\sim\operatorname{Poisson}(bn\log n)\) independent of labels; conditional on M use the original slot law. Fix a deterministic set S of \(\lfloor n^{1-\eta}\rfloor\) vertices with \(0<\eta<1-bJ\). With probability tending to one, both classes occur in S in a fraction bounded below and global margins are typical (e.g. deviation n^−1/4). Condition on the entire true sigma on this event. Number of occurrences of every distinct triple is now an independent Poisson variable by thinning. For each v∈S, count the incident marks among occurrences of triples that meet S exactly at v. These vectors are **independent for all v∈S**, with independent mark coordinates, and rates

    Lambda_(v,j) = (3b log n)[r_(sigma_v,j)+o(1)]

uniformly for positive entries; class-0 mark 0 still has rate zero. Removing S from peers changes the pool by o(n), so the rate estimate in Section 1 applies unchanged.

To construct explicit positive- and negative-score witnesses let \(v_j=r_{0,j}^{1-t_*}r_{1,j}^{t_*}\) for j=1,2. Require mark 0 count zero. Start both positive counts at \(k_j=\lfloor3b v_j\log n\rfloor\). Because \(v_1w_1+v_2w_2=0\), their score is bounded in absolute value by \(|w_1|+|w_2|\). Increase the second count by a fixed sufficiently large integer to make it strictly positive for a low vertex; increase the first by a fixed sufficiently large integer to make it strictly negative for a high vertex. Counts still equal \(3b v_j\log n+O(1)\). For either true class d the probability of its prescribed counts is \(n^{-bJ+o(1)}\) uniformly. Indeed the Poisson probabilities and Stirling give log probability
\[
 3b\log n[-1+\textstyle\sum_{j=1,2}v_j+
   \sum_{j=1,2}v_j\log(r_{d,j}/v_j)]+o(\log n).
\]
The first \(-1\) accounts for **all three** rate coordinates, including the possibly positive rate at the required zero-count mark. The last sum is a multiple of \(\sum_j v_jw_j=0\), for either d. Thus both witness populations have diverging polynomial expectations, and the sum of their independent Bernoulli indicators concentrates relative to its mean (variance at most the mean).

Call a test vertex contaminated if it belongs to any sampled triple meeting S in at least two vertices. For any fixed test vertex the expected number of such occurrences is \(O((|S|/n)\log n)=o(1)\), uniformly under typical labels, by counting those triples and bounding their kernel mass. These Poisson occurrence families are disjoint from all singleton-S occurrence families. In either class the expected number of contaminated witnesses is o(expected witnesses). Markov's inequality and the preceding concentration together imply that each class has a witness with no contamination, with probability tending to one. This argument does not claim that all test vertices avoid contamination.

Swap the true low positive-score witness and true high negative-score witness. No observed triple contains both endpoints, and no incident observed triple has mark 0. Keeping the remaining labels fixed makes the likelihood ratio of the swap exactly \(\exp(\mathrm{score}_{low}-\mathrm{score}_{high})>1\), not an asymptotic approximation: each altered edge ratio is \(f_{j+1}/f_j\) or its inverse; all unchanged edges cancel; the total high count (hence \(Z_\sigma\) and prior probability) is identical. Poisson total likelihood and the multiplicity factors cancel as well. Thus the true vector is not a posterior maximizer with probability tending to one. A MAP estimator maximizes average exact-recovery probability, so the optimal probability in the Poissonized experiment tends to zero. For the fixed count, the optimal success \(s_n(m)\) is nondecreasing in m, by selecting a uniform random m-submultiset when more observations are available. Knowing M is harmless (it is also the observed number of occurrences), so Poisson optimal success is \(\mathbb E[s_n(M)]\ge s_n(m)\Pr(M\ge m)\). The last probability tends to one for the chosen b>a. This proves fixed-count impossibility without transferring rare events from an independent Bernoulli graph.

## 4. Scope and replay

The constant concerns \(n\log n\), with natural logarithm. No conclusion at \(a_*\) or about an efficient initializer at any linear density is made. The model uses actual unordered triples without loops within a draw, and allows repeats across draws. If multiplicities are not observed or sample size itself depends on the unknown labels, a separate proof is needed.

Run python -B check.py | diff - RESULTS.json. The controls verify the exact marked rows, rational raw swap ratios and strict better witnesses, exhaustively compare Poisson-normalizer-free swap likelihood to the row-score product on small held multiset fixtures, and report a decimal of the explicit closed form. The sharp asymptotic statement is analytic.
