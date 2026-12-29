# C6: the temporal crossing restriction alone still permits a polynomial-rate abstract reciprocal-path system

This complements c6-reciprocal-path-exponent and c6-temporal-path-nonrealizability. The latter proved that a random near-optimal abstract path family violates the temporal exclusion condition required by quadratic kinetic lower hulls. Here we construct a different abstract family satisfying the entire edge-span exclusion condition, still with sublinear independence by a fixed power. It is not asserted to be realizable by quadratic heights.

## 1. Statement and model

For integers t tending to infinity, put \(k=t^5\), \(m=t^4\), \(p=t^{-3}\), and \(N=mk=t^9\). There are m groups, each of k ordered labels; each ordered pair of different groups has an increasing path within its source group, including the two endpoint labels. The designated four-sets are all unions of one edge of each of the two reciprocal paths of a pair of groups.

There exists such a system with
\[
\alpha=O\left(N^{8/9}(\ln N)^2\right)
\]
having the following temporal property at every group, for **every order** of its target times: if the same path edge ac occurs at two distinct times, no label strictly between a,c is active at any intermediate time. In fact every repeated edge is between consecutive original labels, so this property holds vacuously. In particular every crossing pair of edge occurrence intervals is disjoint, as necessary for quadratic kinetic systems. This means the temporal condition by itself cannot improve the architecture's independent number to \(N^{1-o(1)}\); actual geometric realizability needs additional structure.

## 2. A denser local probability bound with fixed Bernoulli scale

First generate all directed paths independently by retaining each interior label with the same Bernoulli probability p, and forcing endpoints 1 and k. Take a fixed selected subset S of size u and suppose \(u\ge4d+4\), where d is the number of blocks in the following partition of the k-2 interior labels: consecutive disjoint blocks of length B= floor(1/p)=t³, with a possible shorter final block. Since kp=t², \(d\le kp+1\le2kp\). Write u' for the number of selected interior labels, and u_j for their counts in each block.

In a block of size b_j, the event that exactly two selected interior labels are retained and no other label in the block is retained has probability
\[
\binom{u_j}{2}p^2(1-p)^{b_j-2}
\ge e^{-2}p^2\binom{u_j}{2}.
\]
For u_j<2 this holds with both sides zero; otherwise use p<=1/2, \(\ln(1-p)\ge-2p\), \(b_j\le1/p\). The two retained labels are consecutive on the global retained path, irrespective of labels outside the block. The block events are independent. By Cauchy-Schwarz and u'>=2d, u'>=u/2,
\[
\sum_j\binom{u_j}{2}
=\frac{\sum_j u_j^2-u'}2
\ge \frac{(u')^2}{4d}
\ge \frac{u^2}{32kp}.
\]
Thus the probability the path has no edge with both endpoints in S is at most
\[
\exp\left(-c p u^2/k\right),\qquad c=1/256,
\]
because \(e^{-2}/32>1/256\).

## 3. The initial random system has independence O(t^8 log²t)

Let H=1+floor(log_2 k). Fix C sufficiently large and put
\[
T=C(k/p)(\ln k)^2,\qquad U=T/(2H).
\]
If an independent subset has at least T labels, some nonzero dyadic size bin [s,2s), where s=2^h, contributes at least T/H, and the g groups in this bin have gs>=U. Drop all other groups (independence is hereditary).

As \(T\asymp t^8(\ln t)^2\), so \(U\asymp t^8\ln t\), we have \(g\ge U/k\asymp t^3\ln t\) and \(s\ge U/m\asymp t^4\ln t\). For sufficiently large t this guarantees g>=2 and s>=4d+4. Also
\[
q=c p s^2/k\ge c p(U/m)^2/k\asymp(\ln t)^2\longrightarrow\infty.
\]
We used p=t^-3, k=t^5, m=t^4 here. For any fixed candidate in this size bin, the two local experiments at a pair of groups are independent, so the probability of no reciprocal fully selected four-set for that pair is at most \(2e^{-q}\le e^{-q/2}\) for sufficiently large t. All unordered pairs have independent experiments. Since binom(g,2)>=g²/4, the whole candidate is independent with probability at most
\[
\exp\left(-\frac{c g^2 p s^2}{8k}\right).
\]
For fixed g,h there are at most \(m^g ((k+1)k^{2s})^g\le\exp(4gs\ln k)\) such candidates (m<=k). The negative exponent divided by gs is at least
\[
\frac{c p\, gs}{8k}\ge\frac{c C}{16H}(\ln k)^2.
\]
Since H=O(ln k), choose C large enough that this exceeds \(8\ln k\). Union over the at most m H cases proves failure probability at most \(m H\exp(-4U\ln k)=o(1)\). Thus with probability tending to one the initial reciprocal system has independence less than T.

## 4. Eliminate every repeated nonadjacent edge cheaply

For each group separately, mark every nonadjacent edge occurring in two or more of its outward paths. In *every* occurrence of a marked edge ac, replace that edge by the full consecutive-label subpath \(a,a+1,\ldots,c\). This is a well-defined refinement of increasing paths: the open index intervals of consecutive edges within the original path are disjoint. Inserting interior labels does not remove any other original edge, and introduces only adjacent-label edges. Consequently every nonadjacent edge of the refined system occurs at most once in its source group. The temporal property in section 1 follows immediately, for any ordering. Since simultaneous crossing edges cannot occur in an increasing path and adjacency edges cross no chord, it also follows that crossing occurrence intervals are disjoint.

It remains to show independence is still small. Form an affected vertex set A by including both endpoint labels in each group and both endpoints of each marked nonadjacent edge whose endpoints are interior labels. For a marked edge involving a forced group endpoint, one need not include its other endpoint in A; removing the forced endpoint itself suffices.

For any two independent initial paths within a group, the expected number of their common interior edges is at most
\[
\sum_{2\le a<c\le k-1}p^4(1-p)^{2(c-a-1)}
\le \frac{k p^4}{1-(1-p)^2}\le k p^3.
\]
This counts even adjacent edges, making it an upper bound for the relevant marked edges. The equality of the individual probabilities follows from retaining both endpoints of the same edge and not retaining any label between, independently in each path. For every group, the number of distinct marked interior edges is at most the sum of these intersection sizes over pairs of its outward paths, even if an edge appears three or more times. Thus
\[
E|A|\le 2m+2m\binom{m-1}{2}\,k p^3
\le2m+m^3k p^3=2t^4+t^8.
\]
We explicitly exclude endpoint-containing edges from this expectation because their endpoints are forced, and the above p^4 bound would otherwise be wrong. Markov's inequality gives \(\Pr(|A|>T)=O((\ln t)^{-2})\). Jointly with section 3 there is a realization with original independence <T and |A|<=T.

If S is independent in the refined system, then S\A is independent in the original system. Indeed an original reciprocal four-set wholly contained in S\A uses only edges disjoint from A. Such edges were never marked, and hence survived refinement in both reciprocal paths. The same four-set would be present in S in the refined system, contradiction. Therefore the refined independence is at most \(T+|A|\le2T\). Since \(T\asymp t^8(\ln t)^2=N^{8/9}O((\ln N)^2)\), this proves the claimed rate.

## 5. Scope

The refined paths satisfy the precise edge-span exclusion property, indeed its strongest trivial version with all long edges temporally unique. No assertion is made that other three-label quadratic sign constraints, slope comparisons, or an actual kinetic bank are realizable. This result separates the temporal edge-span necessary condition from a true geometric impossibility theorem: that condition alone permits a fixed-power saving, even with paths required at every target and endpoints included. The independent replay checks the exact block estimate, expected common-edge bound, literal refinement and preservation of all unmarked edges, and the repeated-edge property. It does not replace the asymptotic existence proof.
