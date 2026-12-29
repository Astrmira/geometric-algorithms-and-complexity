# A1 follow-up: optimal-order high-confidence sample complexity without a log N factor

## Statement and dependency

This is an elementary strengthening of the companion physical-query error-ellipsoid design theorem, \`A1-volume-ellipsoid-query-batch-compression.md\`. In that theorem, each strictly certified finite exact query trajectory is a finite batch of normalized affine comparison normals; fixed spanning guards give a unique maximum-logdet positive definite uncertainty matrix \(\widehat Q_N\), and by conic Carathéodory/KKT at most \(p=r(r+1)/2\) complete query batches determine the full optimum. The query violation risk is \(R(Q)=\Pr_q\{\exists v\in\mathcal V(q): v^TQv>1\}\).

The previous elementary subset union bound incurred a \(\log N\) term. We can remove it directly by compression on fixed equal-size **blocks of independent queries**. No general-position assumption, unique minimal support-index set, sitewise independence, or trace-length bound is added.

For \(N\ge2p,\ 0<\varepsilon<1\), decompose \(N=2p\ell+b\) with \(\ell=\lfloor N/(2p)\rfloor,\ 0\le b<2p\). Then
\[
 \boxed{\Pr\{R(\widehat Q_N)>\varepsilon\}
       \le \min\left(1,{2p\choose p}(1-\varepsilon)^{p\ell}\right).}
\tag{1}
\]
In particular
\[
 N\ge 2p+\frac{2(2p\ln2+\ln(1/\delta))}{\varepsilon}
\tag{2}
\]
suffices for risk at most \(\varepsilon\) with probability at least \(1-\delta\). This is the optimal order
\[
 \Theta\!\left({r(r+1)/2+\ln(1/\delta)\over\varepsilon}\right)
\]
for this particular maximum-volume uncertainty fit, in the minimax sense over the exact rational Euclidean navigation instances and query laws below, for \(0<\varepsilon\le1/4,\ 0<\delta<1/2\). The lower bounds use possibly different laws for the dimension and confidence terms and do not claim exact minimax constants or optimality among all possible uncertainty fitting procedures.

## 1. Block compression proof

Before seeing the \(N\) iid queries, form \(2p\) fixed disjoint ordered blocks each containing \(\ell\) consecutive queries and a remainder of \(b\) queries. The full sample's support set of at most \(p\) query batches touches at most \(p\) of these regular blocks; it may touch remainder queries as well. Choose a set \(I\) of exactly \(p\) regular blocks containing all touched blocks (pad if necessary), and retain every remainder query. This retained sample contains a support-index set for the full fit and therefore determines the same unique fit \(\widehat Q_N\), as in the preceding KKT proof. It is not necessary to compute the support set or choose a canonical set for the probabilistic argument.

For a **fixed** set \(I\) of \(p\) regular blocks, condition on all its queries and the remainder. The fit on those retained queries is then fixed. If its risk exceeds \(\varepsilon\), the probability that every query in the other \(p\) blocks satisfies its complete trajectory certificate is at most \((1-\varepsilon)^{p\ell}\), because those \(p\ell\) queries are independent of the retained queries and of each other. On the full-sample event \(R(\widehat Q_N)>\varepsilon\), some such \(I\) gives exactly the full fit and all the omitted blocks obey it (feasibility on the complete training sample). Take the union bound over the \({2p\choose p}\) fixed block choices to prove (1). Although the useful support set and hence the selected block union depend on all the data, the probabilistic conditioning is only on each **fixed** block choice before the union bound, so there is no invalid independence assumption.

Since \({2p\choose p}\le2^{2p}\), \(\ln(1-\varepsilon)\le-\varepsilon\), and \(p\ell>(N-2p)/2\), (1) implies (2). All independence is at the query level; a single comparison trace can be arbitrarily long and contain arbitrarily dependent comparisons. This argument also permits other fixed regular-block counts \(B>p\), with bound \({B\choose p}(1-\varepsilon)^{(B-p)\lfloor N/B\rfloor}\); the \(2p\)-block form is enough for the sharp rate.

## 2. Matching-order lower sample complexity on literal rational Euclidean queries

The earlier sharpness construction uses \(p\) rational contact directions in \(\mathbb R^r\) and a complete navigation graph with \(2p+1\) rational sites. Each of \(p\) contact query types activates its own independent normalized affine comparison; every other comparison is strictly slack at every relevant fitted matrix. There is also a safe query type. Exactly each unseen contact violates its certificate under the fitted maximum-logdet ellipsoid. Thus for a query distribution with contact-type masses \(\pi_i\), the random violation risk is exactly
\[
 R(\widehat Q_N)=\sum_{i:\,\text{type }i\text{ unseen}}\pi_i.
\tag{3}
\]
In this family the fixed guards and physical sites are the same as in the previous theorem. Changing the query law does not change the geometric model.

### Dimension term

Give each of the \(p\) contacts mass \(2\varepsilon/p\) and the safe query the remaining \(1-2\varepsilon\). Let \(M\) be the number of nonsafe draws, of mean \(2N\varepsilon\). If \(N\le p/(8\varepsilon)\), then \(\mathbb E M\le p/4\). Markov yields
\[
 \Pr\{M\ge p/2\}\le1/2.
\]
On \(M<p/2\), strictly fewer than half of the contact types have been observed because the number of distinct observed types is at most \(M\). Therefore by (3) the risk is strictly larger than \(\varepsilon\). It follows that
\[
 \Pr\{R(\widehat Q_N)>\varepsilon\}\ge1/2
\quad\text{for } N\le p/(8\varepsilon).
\tag{4}
\]
This rules out a uniformly valid confidence \(\delta<1/2\) with smaller sample order.

### Confidence term

Give one single contact query mass \(2\varepsilon\), all other contacts zero, and the safe query remaining mass \(1-2\varepsilon\). Then the risk exceeds \(\varepsilon\) exactly when that single contact was unseen, with probability
\[
 \Pr\{R(\widehat Q_N)>\varepsilon\}=(1-2\varepsilon)^N.
\]
For \(0<\varepsilon\le1/4\), the elementary inequality \(-\ln(1-2\varepsilon)\le4\varepsilon\) follows, e.g. by integration of \(1/(1-x)\le2\) for \(0\le x\le1/2\). Hence a guarantee of failure at most \(\delta\) requires \(N\ge\ln(1/\delta)/(4\varepsilon)\). Combine this with (4); the maximum of the two necessary bounds is within a factor two of their sum. This matches the order in (2), without any path-length dependence.

As before, this is the risk of violating the full-scale ellipsoid comparison certificate. It is not a lower bound on the failure probability of a particular reduced-scale error law or quantizer, nor a lower bound on sample complexity for deliberately smaller fixed ellipsoids.

## 3. Exact controls

The standalone replay uses integer rational arithmetic, independent of a numerical ellipsoid solver. It enumerates 13,001 possible touched-block patterns across 59 block-size banks, verifying deterministic padding to exactly \(p\) kept blocks and the exact independent holdout cardinality. Independently it computes exact distinct-contact occupancy distributions by dynamic programming over the number of seen types, with integer common-denominator probability weights (including the safe type). It checks 156 exact tail inequalities in the literal contact family, of which 60 are nontrivial, plus 30 dimension lower-bound probabilities and 120 exact single-contact lower-bound identities. The data records exact probability fractions for modest lower controls and digit counts for very large rational upper controls to avoid needless thousand-digit literals. All numerical decisions use exact integers.
