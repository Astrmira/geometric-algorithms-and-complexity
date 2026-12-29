# C6: the reciprocal ordered-path architecture has an exact polynomial exponent

This is a combinatorial obstruction and matching abstract construction, for the two-macro 2+2 architecture appearing in the C6 local kinetic realization. It is not a general bound for arbitrary four-polytopes. In particular, the matching construction below deliberately does not assert that the independently chosen paths can be realized by one bank of polynomial kinetic heights, let alone by an inscribed polytope.

## 1. Model

Let the total number of labels be N, partitioned into m disjoint ordered groups G_i of sizes k_i>=1, with sum k_i=N. For each ordered pair (i,j), i!=j, give an arbitrary increasing path P_ij on a subset of the labels of G_i, in their given order. One may require its first and last labels to be the endpoints 1 and k_i; the lower bound does not need this requirement.

For each unordered macro pair {i,j}, designate all four-sets e∪f, where e is an edge of P_ij and f an edge of P_ji. A subset is independent if it contains no entire designated four-set.

This includes arbitrary different local banks in the reciprocal lower-hull geometry: at any particular other macro's evaluation parameter, the strict lower hull edges form a subpath of an increasing path in the local abscissa order. If weak collinearities delete some strict edges, allowing the whole path only adds constraints. Thus no cross-time regularity or same-pair requirement is imposed here.

## 2. Universal lower bound

**Theorem.** For every such system, the independence number is at least
\[
\alpha\ge \frac{N}{8\lceil (4N)^{1/5}\rceil}.
\]
The same conclusion holds even if one also designates arbitrary local four-sets each containing a cyclically consecutive pair in its group's order (for example facets of a local cyclic four-polytope).

**Proof.** Fix an integer L>=1. For every group of size k>=2L, let d=floor(k/(2L)). Choose independently and uniformly one label from each of the d windows
\[
\{2rL+1,\ldots,(2r+1)L\},\quad r=0,\ldots,d-1.
\]
For k<2L choose any single label. Make these choices independent across all windows and groups. The starting sample has deterministic size at least N/(4L): for k>=2L, floor(k/(2L))>=k/(4L), and otherwise 1>=k/(4L).

Distinct sampled labels in the same group have index difference at least L+1 and are in distinct windows. The last chosen window ends at (2d-1)L<=k-L, so the last label k is never chosen in a group with k>=2L. Thus no selected group contains a cyclically consecutive pair, also when L=1.

Any increasing path on k labels has sum of integer index lengths of its edges at most k-1. Therefore at most (k-1)/(L+1) edges can have index length at least L+1. For any such edge to have both endpoints in the starting sample, either it must have endpoints in distinct chosen windows, in which case that probability is exactly L^{-2}, or it cannot occur at all. A small group samples one label and has no selected path edge. For every ordered pair (i,j), if X_ij is the number of wholly sampled edges on P_ij, linearity of expectation gives
\[
E X_{ij}\le \frac{k_i-1}{(L+1)L^2}\le \frac{k_i}{L^3}.
\]
The number B of wholly sampled designated reciprocal four-sets is exactly
\[
B=\sum_{i<j}X_{ij}X_{ji}
\]
if all designated pairs are included, or at most this number for a subsystem. Since groups independently sampled, E[B]<=sum_{i<j} k_i k_j/L^6<=N^2/(2L^6). From any starting sample one may remove at most B labels to destroy all these four-sets; removing labels cannot introduce a local or cross-group forbidden set. Thus some independent subset has size at least
\[
N/(4L)-N^2/(2L^6).
\]
Choose L=ceil((4N)^{1/5}), so L^5>=4N and the second term is at most N/(8L). This proves the claim, with nonuniform group sizes, arbitrary ordering of each group's path, and arbitrary dependence across targeted paths. \(\square\)

In particular this improves the generic four-uniform edge-count bound in this architecture, and remains valid for full guarded two-macro constructions if their remaining guard-free facets are confined to local cyclic-four cells. A geometric construction that uses only this architecture can attain at best exponent savings 1/5 (up to constants), irrespective of how its individual paths are selected. This does NOT prohibit other facets from increasing the global transversal, when they are not local sets containing cyclic neighbors.

## 3. Abstract matching upper bound

**Theorem.** For all sufficiently large integers K, there exists an ordered-path system with K groups of K labels, each path including its group endpoints, such that, with N=K^2,
\[
\alpha=O\left(N^{4/5}(\ln N)^{8/5}\right).
\]
Together with section 2 this determines the exponent 4/5 in this *abstract* architecture, up to the displayed logarithms.

**Proof.** Write H=1+floor(log_2 K). We first choose a scale \(h_{ij}\in\{0,\ldots,H-1\}\) for each ordered pair of distinct groups. There is an assignment for which every group subset I of size g>=g_0:=ceil(128H² ln K), and every h, has at least g²/(8H²) unordered pairs {i,j} within I with h_ij=h_ji=h. Indeed select all scales independently uniformly. For a fixed I,h the count is binomial on binom(g,2) trials of probability H^{-2}, with mean at least g²/(4H²) for g>=2. The lower-tail Chernoff bound gives failure probability at most exp(-g²/(32H²)). Union over the H scales and all group sets (at most K^g of size g) gives upper bound
\[
H\sum_{g=g_0}^K \exp(g\ln K-g^2/(32H^2))=o(1)
\]
since g>=128H² ln K. Fix one successful scale assignment. For each ordered pair independently, form its path by retaining each of the K labels with Bernoulli probability \(p=2^{h_{ij}}/(4K)\), and forcing labels 1,K to be retained. Join consecutive retained labels.

### Local probability lemma

Let S be a fixed subset of u>=8 labels, with \(2^h\le u<2^{h+1}\). For a random path at this scale h, the probability that it has no edge with both endpoints in S is at most
\[
\exp\left(-c\,u^3/K^2\right),\qquad c=1/2048.
\]
The sum of the u-1 consecutive gaps of S is at most K-1, so fewer than u/4 gaps exceed 4K/u. At least u/2 gaps are short, since u>=8. Choose a matching of at least u/4 of those gaps in the adjacency path of S, so the corresponding closed index intervals are pairwise disjoint. The event that a given short pair is an edge of the random path requires both endpoints retained and no intervening label retained. Neither forced endpoint can be in the open interior of such an interval. Thus the probability is at least \(p^2(1-p)^{d-1}\) where d is the index distance. We have \(u/(8K)<p\le u/(4K)\le1/4\); since \(\ln(1-p)\ge-2p\) for p<=1/2 and d<=4K/u, this probability is at least \(u^2 e^{-2}/(64K^2)\ge u^2/(512K^2)\). These events are independent on the disjoint closed intervals. Taking the product of their failure probabilities and applying \(1-x\le e^{-x}\) proves the lemma.

### Fixed subset of a common size bin

Take g macros indexed by I, all with selected sets of sizes \(s\le u_i<2s\) for \(s=2^h\ge8\). Assume g>=g_0. Each of the at least g²/(8H²) pairs having both directed scales h has independent local path experiments. By the lemma its probability of lacking a reciprocal fully selected four-set is at most
\[
2e^{-q}-e^{-2q},\qquad q=c\,s^3/K^2.
\]
Uniformly for all q>=0 this is at most \(\exp(-\tfrac14\min(q^2,q))\): for 0<=q<=1 use \(1-e^{-q}\ge q/2\); for q>=2 ln 2 use \(2e^{-q}\le e^{-q/2}\); for 1<=q<=2 ln 2 use the bound \(1-(1-e^{-1})^2<e^{-(2\ln2)/4}\). Hence the whole partial selection on I is independent with probability at most
\[
\exp\left[-\frac{c_1g^2}{8H^2}
 \min\left(\frac{s^6}{K^4},\frac{s^3}{K^2}\right)\right],
\qquad c_1=c^2/4.
\]
This multiplication is valid because distinct unordered pairs use disjoint ordered-path random choices even when they share a group; the selected sets themselves are held fixed in this calculation.

### Union over all large candidates

Let \(T=C K^{8/5}H^{8/5}\), for an absolute constant C to be chosen, and \(U=T/(2H)\). If a candidate S has at least T vertices, one of the H nonzero size bins contributes at least T/H vertices. For that bin \(gs\ge U\), hence both g and s are at least U/K. For large K this ensures g>=g_0 and s>=8. We may discard all other macros from S, since independence is hereditary.

For fixed g,h the number of choices of these groups and their selected subsets is at most
\[
K^g((K+1)K^{2s})^g\le \exp(4gs\ln K),
\]
for large K, including the case 2s>K. The negative exponent in the preceding probability, divided by gs, is at least
\[
\frac{c_1}{8H^2}
\begin{cases}
 g s^5/K^4,&s\le K^{2/3},\\
 g s^2/K^2,&s\ge K^{2/3}.
\end{cases}
\]
In the first case \(g s^5/K^4\ge U s^4/K^4\ge U^5/K^8=(C/2)^5 H^3\). Thus the displayed lower bound is at least \((c_1/8)(C/2)^5 H\), which exceeds \(8\ln K\) by choosing C sufficiently large. In the second case \(g s^2/K^2\ge U s/K^2\ge U/K^{4/3}\), so the lower bound grows as a positive constant times \(K^{4/15} H^{-7/5}\), which exceeds \(8\ln K\) for all sufficiently large K. Here C is fixed before taking K large.

The union over at most KH bin-size cases therefore has failure probability at most \(KH\exp(-4U\ln K)=o(1)\). Some realization has no independent subset of size T, proving the upper bound, because \(K^{8/5}=N^{4/5}\) and \(H=O(\ln N)\). \(\square\)

## 4. Interpretation and limitations

The lower bound uses only the **ordered path at each macro pairing**, not the kinetic dependence of paths at different times. The abstract upper bound demonstrates that this path restriction alone still permits polynomial savings at exponent 1/5. Consequently a proof of stronger impossibility for the geometric model must use actual cross-time realizability, macro support geometry, or additional feature constraints, beyond the path structure.

The independently sampled abstract paths have not been geometrically realized. In particular, one cannot simply take the path system of section 3 and assert that every group has a single kinetic quadratic height bank whose lower hulls produce it. Each label's height is constrained across all target times. The result also does not imply a general four-dimensional inscribed-polytopal rate, nor does it exclude a different architecture or additional facet types attaining a stronger rate.

The accompanying exact replay checks the sampling moment identity, long-edge bound, cyclic neighbor exclusion, and local Bernoulli lower estimates against literal independent path enumeration and exact rational probability recurrences. Finite data are controls; the asymptotic conclusions follow from the proofs above.
