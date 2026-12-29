
# Full precision-free small-overlap packing on convex-projection stocks

This is the quantitative packing assertion of main note 103, now without any coordinate-bit assumptions, for the stock classes isolated in the preceding cylinder/projective-cylinder packages. It is stronger than the bounded-point-codegree corollary: the hypothesis is directly a small pairwise overlap of the rich traces, rather than any restriction on how often an individual point-pair is hit.

## Theorem

Fix \(\epsilon>0\) and a positive integer \(b\). There are constants \(\zeta>0\) and \(k_0\) depending only on \(\epsilon,b\), such that for sufficiently large \(N\) the following holds. Partition \(N\) distinct points \(P\subset\mathbb R^3\) in advance into at most \(b\) classes. Each class lies on an extrusion of a strictly convex compact planar boundary in some affine or fixed-sign projective chart (the charts may differ by class). For arbitrary open Euclidean balls, suppose every trace has at least \(k\ge k_0\) points, and any two traces meet in at most \(\zeta k\) points. Then
\[
                       \boxed{M\le (N/k)N^\epsilon.}                \tag{1}
\]
No bound on coordinates, angular gaps, axial extent, centers, radii or radius gaps is imposed. The same proof works for a fixed finite number of ordered convex-projection arcs with bounded line-section count, replacing the constant two below by that count.

More abstractly, the proof applies to any range family whose exclusive point sets are strictly plane separable after the designated class's affine/projective map, and whose traces on the projection fibers are intervals of the ordered fiber points. For the sampling step it suffices that the ranges restricted to each class have a fixed finite VC dimension. In fact the exclusive strict plane-separation condition itself implies VC dimension at most four on that class: if five points were shattered, Radon's theorem partitions them into two disjoint subsets with intersecting convex hulls; the two columns realizing these subsets on the five points would make strict separation of their exclusive points impossible. For original balls this also follows from their usual finite VC property.

Unlike the preceding bounded-point-codegree argument for \(g(N)=o(\ln N)\) classes, here \(b\) is fixed. The actual pairwise overlap constant \(\zeta\) has to be chosen small relative to the retained hit fraction; a growing class count would require modifying that hypothesis.

## 1. A fixed-sample lemma on a retained trace

We use the standard elementary VC uniform-sampling property in this precise form. For two classes of subsets of a finite ground set with fixed finite VC dimensions, and any \(\eta>0\), a constant size \(K=K(\eta)\) sample with replacement can simultaneously give additive error at most \(\eta/4\) for both classes, under any probability distribution on that ground set. This is independent of the number of subsets or ground-set size. One direct proof is the double-sample argument: if the first sample has an exceptional range, an independent sample has deviation less than \(\eta/8\) for that range with positive constant probability by a binomial tail bound. Conditional on the combined \(2K\) sampled labels, randomly split into two batches. By Sauer's growth lemma there are only \(K^{O(1)}\) distinct traces of either class on the combined sample. For each trace, the probability of a discrepancy \(\Omega(\eta K)\) between the two batches is bounded by \(\exp(-\Omega_\eta(K))\) using the hypergeometric tail. The union bound is less than one for sufficiently large fixed \(K\). This proof handles repeated labels and does not use coordinate precision.

The two classes used below, restricted to the current retained hits of one column, are:
* the traces of all original query columns (VC dimension at most four for balls);
* all unions of at most two child angular classes of a fixed angular partition node. The second class has VC dimension at most two: points in one child cannot be separated by such a union, and for three distinct child classes the subset containing all three cannot be realized. In the bounded line-section variant replace two by the fixed bound \(s\), giving VC dimension at most \(s\).

## 2. Direct packing bound on a stock of size \(n\le N\)

We first prove \(M\le C_\epsilon n N^{\epsilon/2}\), working on any actual sample size \(n\le N\) and using \(N\) only to set a branching factor. For sufficiently large \(N\) the constants can be absorbed into the exponent budget used below. Suppose every trace contains at least \(k\) labels from this stock, \(k\ge k_0\), and each pair of traces overlaps in at most \(\zeta_0 k\) labels.

Choose fixed \(\eta<1/100\) so small that \(h_2(11\eta)<\epsilon/20\) and \(h_2(11\eta)<1/8\). Choose a constant \(\xi\le\eta/16\) (in the bounded-section variant choose \(s\xi\le\eta/8\)) and then a constant \(K\) for the uniform-sampling lemma in §1. Choose a fixed integer \(D\) sufficiently large that \(K/D<\epsilon/20\), and put \(t=\lceil N^{1/D}\rceil\). Let
\[
                           \alpha=\xi^D/b.
\]
Take \(k_0\) sufficiently large that \(\alpha k_0\ge4\), and \(\zeta_0>0\) sufficiently small that \(\zeta_0\le\alpha\eta/16\). These choices are in the stated order, so no circular constants arise.

Assign each query to one fixed stock class having at least \(1/b\) of its hits. Within that class build the ordered angular/convex-boundary tree of branching factor \(t\) from the preceding cylinder proof. Its depth is at most \(D\). This remains true even for a sparse class with arbitrarily many points in one angular fiber, because only distinct angular classes are divided.

For a given query retain its full original hits within its assigned class and run the following:
* At a node, if some single child retains at least a \(\xi\) fraction of the current hits, replace the current block by such a child and continue.
* If the node has children but none retains that fraction, stop for the projected-color method.
* If the node consists of a single projection fiber, stop for the fiber method.

At every stage the number of current hits is at least \(\alpha k\), since there are at most \(D\) descents. This lower bound uses the **relative hit fraction**, not the number of occupied children, so it allows arbitrary skewed hit distributions.

## 3. Projected-color method when every child is light

Suppose descent stops at a nonterminal node because every child has fewer than \(\xi\) of the current hits. Equip those hits with the uniform distribution. Every union of at most two child blocks has probability less than \(2\xi\le\eta/8\). Every other original query overlaps these hits in at most \(\zeta_0 k\), so it has probability at most \(\zeta_0/\alpha\le\eta/16\). By the sample lemma choose \(K\) marked hits (allowing repeats) with simultaneous additive error at most \(\eta/4\) for both range classes. Thus:
* at most \(\eta K\) marked colors belong to any other original query;
* for any union of at most two child blocks, at most \(\eta K\) marked colors lie in that union.

The class-chosen affine/projective chart has a common strictly convex planar projection. Every line meets at most two of the pairwise disjoint ordered child arcs' convex hulls. Assign the \(K\) marked colors to the corresponding child hulls, allowing the same child cell at multiple colors. The second sampling property says that **counted by colors**, every line meets at most \(\eta K\) of these convex cells. This is exactly the precision-free convex-cell assumption in the projected-order entropy lemma. For every marked query, the first property supplies its marked overlap assumption for every other query; restricting to a group cannot increase it.

As before let the group label \(J\) encode its preassigned stock class, its current parent node, and the list of \(K\) child indices in mark-color order (repetition allowed). Given a marked point \(P_*\), its initial class is uniquely determined by the fixed partition of the stock. Given that class and the depth of the parent, its parent is uniquely determined by the point's angular ancestor. Thus
\[
                       H(J\mid P_*,G)\le \log_2(D+1)+K\log_2t.       \tag{2}
\]
The new sampling method, including multiplicities, does not change this information count. The projected-order entropy result applies globally to all these groups; if their total number of columns is \(M_0\), it gives
\[
 (1-h_2(11\eta))\log_2 M_0
 \le \log_2 n+K\log_2t+\log_2(D+1)+\log_2\lceil8/\eta\rceil+1.        \tag{3}
\]
With the constants in §2 and \(\ln t\le(\ln N)/D+\ln2\), this is at most
\[
                       M_0\le C_\epsilon n N^{\epsilon/4}
\]
after increasing the fixed \(D\) or reducing \(\eta\) if necessary. To check the exponent, write \(h=h_2(11\eta)\); since \(n\le N\), the excess over \(\log n\) in (3) divided by \(1-h\) is bounded by \((h+K/D)/(1-h)\log N+O_\epsilon(1)\), which is less than \((\epsilon/4)\log N\) under \(h,K/D<\epsilon/20,\ h<1/8\).

## 4. Terminal fibers with small pairwise overlap

A query reaching a terminal class has retained at least \(\alpha k\) hits. The retained hits on this line are **exactly** the original hits on the chosen projection fiber in its assigned class, not an arbitrarily clipped portion of that fiber. The original ball-line intersection is an interval, and the same interval property holds in the permitted projective chart, where order can reverse but not fragment on the fixed-sign side.

On every ordered stock fiber partition the points into consecutive complete blocks of size \(s_0=\lfloor\alpha k/2\rfloor\), discarding at most one leftover terminal block. Since \(\alpha k\ge4\), \(s_0\ge\alpha k/4\). An interval of at least \(\alpha k\ge2s_0\) points contains one of these complete blocks: start after any initial incomplete block, then at least one entire next block remains before the interval ends. Assign such a block. Two distinct queries cannot be assigned the same block, since then their overlap would be at least \(s_0\ge\alpha k/4>\zeta_0 k\). There are at most \(n/s_0\le4n/(\alpha k)\) complete blocks across all fibers and assigned classes.

Adding this terminal count to (3) establishes the direct estimate
\[
                      M\le C_\epsilon n N^{\epsilon/4}.             \tag{4}
\]
It does not require traces to have exactly \(k\), or even an upper size limit. We used only lower hit count \(k\) and upper pairwise overlap \(\zeta_0 k\), along with the projection geometry. This distinction is useful for the sampling reduction.

## 5. Reduce the large-hit regime by Bernoulli thinning

For the original sample of \(N\) points, assume \(M\) queries each with at least \(k\) hits and pairwise overlap at most \(\zeta k\), where \(\zeta\le\zeta_0/8\). Distinct traces are different, because an identical trace would intersect in at least \(k>\zeta k\). For open balls, VC dimension at most four gives at most \(O(N^4)\) possible traces. In the abstract fixed-class formulation, the global number of possible traces is at most the product of the polynomial trace counts on the \(b\) classes, still \(N^{O_b(1)}\). We use this bound only for a union bound.

Fix \(A>0\) sufficiently large depending on \(\epsilon,b,\zeta_0\). If \(k\le A\ln N\), apply (4) directly, with \(n=N\), and absorb \(C_\epsilon k\) into the remaining \(N^{3\epsilon/4}\) to obtain (1).

If \(k>A\ln N\), retain each stock point independently with probability \(p=A\ln N/k<1\). A ball has expected retained hits at least \(\mu=A\ln N\), while the intersection of two different original traces has expected retained count at most \(\zeta\mu\). Let \(k'=\lfloor\mu/2\rfloor\). For large \(N\), Chernoff bounds and a union bound over the polynomially many traces and pairs show that with positive probability:
* every ball has at least \(k'\) retained hits;
* every two balls overlap in at most \(\zeta_0 k'\) retained hits, since this threshold is asymptotically at least \(4\zeta\mu\);
* the retained stock size \(n\) is at most \(2pN\).

For example failure probabilities for the first two statements are \(\exp(-\Omega(\mu))\) and \(\exp(-\Omega_{\zeta_0}(\mu))\), respectively, while \(A\) can absorb the polynomial pair count. The sample-size event follows from a binomial tail bound, or from Markov with a fixed positive probability and the other failures made smaller. A nonempty retained family forces \(n\ge k'\). For large \(N\), \(k'\ge k_0\).

The retained stock is still partitioned into the same geometry classes, and the trace interval / separator properties are preserved by deletion. Apply (4) to this stock with threshold \(k'\) and overlap \(\zeta_0 k'\), using the original global \(N\) in the angular tree branching factor. We get
\[
             M\le C_\epsilon (2A N\ln N/k)N^{\epsilon/4}
                    \le (N/k)N^\epsilon
\]
for large \(N\). This proves (1) with no precision, spacing or center-radius assumptions.

## 6. Scope

This is exactly the small-overlap packing rate of main note 103 for the stated convex-projection / projective stock classes, now without the bit assumption. It rules out bounded point-pair codegree in the \(k\asymp\ln N\) regime by the usual greedy extraction of a family with pairwise intersection at most one, but was proved directly with a much more general fixed relative overlap allowance.

For arbitrary free 3D stocks the convex projection cell-crossing bound (at most two child arcs per line) is not available. The new rank-order entropy lemma does not by itself construct an alternative low-information group partition in that case. Therefore the unrestricted sparse-incidence conjecture remains open.

## 7. Exact physical sample and terminal-block controls

A literal rational unit-cylinder bank has 2,000 distinct angular classes, six axial layers and 11,980 distinct actual points, with four shared points between adjacent spheres. Its six genuine open balls each contain exactly 2,000 points, pairwise intersection at most four. No designated digit traces are used. The replay checks 71,880 literal BigInt sphere powers (all strict), 12,000 incidences, and all 15 pair overlaps.

A root partition into 2,000 singleton angular classes gives each child hit fraction \(1/2000<\xi=1/1920\), so this is a genuine all-light stopping node. For \(\eta=1/120\), choose the with-replacement marked list which repeats every actual hit twice, giving \(K=4000\) fixed colors. This deliberately exercises repeated child indices: 12,000 repeated marks across the six columns. The empirical measure equals the uniform hit measure exactly here. The replay tests all 30 marked pair-overlap conditions (maximum eight colors), 12,006,000 unions of at most two child cells (maximum four colors), and 12,006,030 exact empirical fraction equalities, all within the required \(\eta K\). It checks 23,960 actual marked-point/color conditional group slots. An independent deterministic Bernoulli-thinning control retains 2,912 stock points; actual thinned traces range from 469 to 505 hits with maximum pairwise overlap one.

A second literal cylinder bank has 121 points on one vertical fiber and six actual open spheres forming intervals. It checks 726 exact sphere powers, including ten exact zero boundaries (excluded), actual 126 hits, all 15 overlaps (maximum one), and six actual full blocks of size eight charged injectively among fifteen global complete blocks. This directly verifies the terminal-rule interval and full-block semantics.

These finite controls exercise the proof's actual geometric membership and many-child sampling conditions. The VC uniform-sample existence and asymptotic Bernoulli success are proved by their probabilistic arguments; the chosen deterministic samples are independent exact regression checks rather than statistical substitutes for those arguments.
