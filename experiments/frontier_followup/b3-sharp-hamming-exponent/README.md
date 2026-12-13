# B3 fixed-count planted triples: the sharp number of Hamming errors below exact recovery

Use the original known-weight \(p=13/25\) fixed-count with-replacement model of the companion sharp exact-recovery theorem; the observation is an unordered multiset of distinct-vertex triples, with repeated draws retained. Use its \(J=3(1-F(t_*))=1.851269346\ldots\). If \(m/(n\log n)\to a\) for a fixed \(0<a<1/J\), then for every fixed \(\epsilon>0\):

- There is an estimator with Hamming error at most \(n^{1-aJ+\epsilon}\) with probability tending to one, and expected Hamming error at most \(n^{1-aJ+\epsilon}\) eventually.
- Every estimator has Hamming error greater than \(n^{1-aJ-\epsilon}\) with probability tending to one when \(0<\epsilon<1-aJ\). This is uniform over estimator choice. Its expected Hamming error is consequently at least \(n^{1-aJ-\epsilon}(1-o(1))\).

Thus the optimal exponent is \(1-aJ\), both in probability and expectation. This is a statement in the \(n\log n\) regime, not about fixed linear density when \(a=0\), not about the boundary \(a=1/J\), and not about polynomial time. Compare independent-edge generalized Chernoff–Hellinger mismatch-rate results such as [Dumitriu and Wang, general nonuniform HSBM](https://arxiv.org/abs/2304.13139); the argument here directly uses size-preserving swaps in the actual fixed-count normalized multiset model and no auxiliary independent Bernoulli model. We do not claim a general HSBM exponent result.

## Upper: local logits after a vanishing coarse-error fraction

Use the companion's estimator: reserve \(n\log\log n+O(1)\) draws, exhaustively select a typical-size label vector under which every observed prefix triple has a high vertex, and score each vertex on the rest using estimated peers and the three weights \(A,-\log13,\log(157/13)\) with fixed A. The typical-truth and coarse-fitting failures are superpolynomially small: Hoeffding bounds the typical count event by \(\exp(-\Omega(\sqrt n))\), and the union bound for prefix consistency is \(2^n\exp(-\Omega(n(\log\log n)^{3/4}))\). Conditional on coarse success and the truth, the per-vertex error bound from the exact-recovery proof is at most \(n^{-aJ+\epsilon/3}\) for sufficiently large fixed A and then large n, uniformly over vertices. It gives conditional expected errors at most \(n^{1-aJ+\epsilon/3}\), and on the exceptional events the loss is at most n. This gives the claimed expected upper and the high-probability result by Markov. Cross-vertex classification independence is unnecessary.

## Lower: exponentially many posterior competitors, not only one improving swap

Let \(s_n(m,R)\) be optimal average success for outputting a center of a Hamming ball of radius R containing the actual label vector. It is nondecreasing in count m by exchangeability and uniform thinning, as for exact recovery. Choose a fixed \(b>a\) below \(1/J\), and a fixed \(\eta>0\), sufficiently close to a and zero respectively that \(bJ+\eta<aJ+\epsilon/3\), and use the companion's Poissonized experiment of mean \(bn\log n\) with test set of size \(\lfloor n^{1-\eta}\rfloor\). Its rare-witness proof shows, conditional on typical true labels, that the mean number of each class's score witness is \(n^{1-\eta-bJ+o(1)}\), uniformly. Independence, variance at most the mean, and the independent multi-S contamination argument give at least

    W=floor(n^(1−aJ−epsilon/2))

uncontaminated witnesses of each class with probability tending to one. Each low witness has strictly positive logit, and each high witness strictly negative logit, based on singleton-S edges. Pair W arbitrary opposite-class witnesses. Since none of these vertices occurs in an observed edge containing any other S vertex, all selected vertex pairs are incident to disjoint families of observed triple slots. In particular there is no cross-pair likelihood interaction for any collection of swaps. Every one of the \(2^W\) subsets of swapped pairs gives a distinct label assignment with the same global high count and at least the true likelihood. These comparisons are exact, including the size-dependent normalization, prior, and all retained repeats. The empty subset is the true vector.

Consequently, with joint planted probability \(1-o(1)\) in the Poissonized experiment, the conditional posterior probability \(\pi(\sigma\mid X)\) of **the drawn true label vector** is at most \(2^{-W}\). It is not claimed the posterior has no heavy atoms on every graph. For any estimator \(\widehat\sigma(X)\), with independent randomization conditioned on if desired, bound the probability of success intersected with the good-atom event by summing posterior masses at all points in its ball having individual mass at most \(2^{-W}\). This conditional sum is at most

    2^(-W) sum_(k=0)^R binom(n,k).

For \(R=\lfloor n^{1-aJ-\epsilon}\rfloor\), the log volume is \(O((R+1)\log n)=o(W)\); the discarded joint planted probability was \(o(1)\). Therefore even the optimal Hamming-ball success in the Poissonized experiment tends to zero. If M is its Poisson count, this optimal success is \(\mathbb E[s_n(M,R)]\ge s_n(m,R)\Pr(M\ge m)\), and the latter count event tends to one. This transfers the conclusion to the original fixed count. Unlike a single improving swap, posterior multiplicity supplies an information-theoretic lower for approximate recovery loss; it does not merely show that exact MAP fails.

## Replay

Run python -B check.py | diff - RESULTS.json. Exact controls use graph-dependent likelihood factors on all subcollections of disjoint opposite-label opposite-score swaps, including repeats, and audit the atom mass against the whole same-count conditional support. The exponent proof is analytic.
