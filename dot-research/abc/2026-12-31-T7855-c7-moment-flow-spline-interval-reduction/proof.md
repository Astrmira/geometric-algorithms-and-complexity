# C7 — The moment-flow and fourth-divided-difference interval theorem

## Exact equivalence for arbitrary real clocks and degree

Fix strictly increasing real observation times \(t_0<\cdots<t_{L-1}\) and prescribed winner labels \(w_i\). All scores must be actual univariate polynomials \(f_a\) of degree at most \(d\ge1\). Put \(r=d+1\), and for a label \(a\) put \(\chi_i^a=+1\) when \(w_i=a\), \(-1\) otherwise. At any \(r+1=d+2\) selected indices \(I=(i_0<\cdots<i_r)\) for which its \(\chi^a\)'s strictly alternate, define the local signed circuit
\[
 c_{i_j}^{a,I}=\frac{\chi_{i_j}^a}
                     {\prod_{k\ne j}|t_{i_j}-t_{i_k}|},
 \quad c_i^{a,I}=0\ \text{elsewhere}.
\]
These actual moment-curve relations annihilate the moments \(1,t,\ldots,t^d\).

The following are equivalent:
1. There is no simultaneous strict-winner score bank.
2. A nonzero nonnegative combination of the local signed circuit vectors \(c^{a,I}\), over all owners and all alternating \(I\), is zero.
3. There exist signed mass distributions \(z_i^a\), not all zero, with \(\chi_i^a z_i^a\ge0\), each annihilating moments \(0,\ldots,d\), and with \(\sum_a z_i^a=0\) at every observation.

There is an equally useful **primal threshold** statement. The strict-winner bank exists if and only if there is a sequence of real heights \(H_i\) with
\[
  \langle c^{a,I},H\rangle<0
\]
for every such local circuit. In particular the score problem with \((d+1)(n-1)\) gauged coefficients becomes a sign-constrained moment dual on the single observation axis; the heights live modulo the degree-\(d\) polynomial evaluations, a quotient of dimension \(\max(0,L-d-1)\).

## Why local circuits suffice: exact decomposition of a joint obstruction

In a joint Farkas certificate, let \(y_{ib}\ge0\) weight the comparison at observation \(i\) between winner \(a=w_i\) and rival \(b\). Define \(z_i^a=\sum_{b\ne a}y_{ib}\) at its own observation, and \(z_i^b=-y_{ib}\) for the other labels. These have the required signs; restoring the omitted gauge block gives moment cancellation for every owner, and conservation at each observation is automatic. Conversely distributions satisfying this conservation recover the joint weights exactly as \(y_{ib}=-z_i^b\). Thus statements 1 and 3 are equivalent by the strict homogeneous theorem of alternatives.

Each individual nonzero signed moment distribution contains an alternating subsequence of \(d+2\) nonzero entries: otherwise its sign on the support changes at most \(d\) times and a polynomial of degree at most \(d\) with one root in each sign-change gap has matching strict signs, contradicting moment annihilation. For any such subsequence, the expression displayed above is the standard alternating reciprocal-Vandermonde null vector, with all its signs matching the distribution. Subtract a positive multiple of that circuit, chosen as small enough to preserve signs and as large as possible so some active mass becomes zero. The residual still annihilates the same moments. Iterate at most the size of the original support. This proves an actual conformal sum of local circuits, without an orientation or connectivity assumption. Conversely any sum of local circuits is such a distribution with the proper signs; same-owner contributions cannot cancel each other. This proves 2.

The displayed thresholds separate winners from all rivals: if the scores exist, take \(H_i\) strictly between the winner and runner-up and subtract their score polynomials. Conversely, for each individual owner independently, solve
\[
 \chi_i^a(f_a(t_i)-H_i)>0
 \quad\text{for every }i .
\]
The strict affine theorem of alternatives says this is possible exactly when every nonzero nonnegative dependence of the rows \(\chi_i^a(1,t_i,\ldots,t_i^d)\) has negative pairing with the right hand side \(\chi_i^aH_i\). For clarity, this follows by separating the affine subspace of score residuals from the open positive orthant; the separating vector is nonnegative, annihilates the row columns, and has nonnegative pairing with the right hand side if the system is infeasible. Every such dependence is a conformal sum of the local circuits just proved. Thus the stated inequalities suffice for each owner's actual polynomial bank, coordinated by the **same** \(H\). Winner \(a\)'s score is above it, every rival below. No separately consistent pairwise score differences were used.

## Spline knot insertion turns each constraint into a positive weighted interval sum

For a height sequence write \(g_k=H[t_k,\ldots,t_{k+r}]\), the consecutive order-\(r\) divided differences for \(0\le k<L-r\). The map \(H\mapsto g\) is surjective, since any first \(r\) heights may be chosen and each new last height solved from one consecutive divided difference; its kernel consists exactly of degree-at-most-\(d\) score evaluations. A local circuit inequality is a prescribed strict sign of the sparse order-\(r\) difference \(H[t_{i_0},\ldots,t_{i_r}]\): its required sign is \(-\chi_{i_0}^a(-1)^r\).

For every sparse \(I\) there are actual positive coefficients
\[
 H[t_{i_0},\ldots,t_{i_r}]
 =\sum_{k=i_0}^{i_r-r} \alpha_{I,k} g_k,
 \qquad \alpha_{I,k}>0,\quad \sum_k\alpha_{I,k}=1 .
\]
In particular **the support interval of each constraint depends only on the ordered indices, not the clock**. For a proof pick a missing intermediate knot \(z\) strictly between \(x_0=t_{i_0}\) and \(x_r=t_{i_r}\). The usual divided-difference knot insertion identity is
\[
 [x_0,\ldots,x_r]=
 \frac{z-x_0}{x_r-x_0}[x_0,\ldots,x_{r-1},z]
 +\frac{x_r-z}{x_r-x_0}[z,x_1,\ldots,x_r].
\]
Both coefficients are strictly positive; the brackets act linearly on the heights and are independent of the order in which their knots are written. One direct proof compares the barycentric coefficients at \(x_0,x_r\), which agree, and notes that the difference functional is supported on just the other \(r\) knots and annihilates polynomials of degree at most \(r-1\), hence zero. Each child's span strictly shrinks. Their consecutive-window intervals overlap or meet with no missing index, because their \(r\) shared knots span at least \(r-1\) integer index gaps. Induct down to consecutive windows, proving positivity at **every** window index in the interval and convex normalization. The checker also verifies the expansion by independent exact triangular elimination of the integer-scaled barycentric row vectors, not by reusing this recursion.

Thus feasibility is **exactly** a system of strict signs of positive weighted interval sums in the scalar \(g_k\)'s. For cubic scores these are order-four differences (\(r=4\)); all local circuits have five observation points. Pairwise DS3 rules forbid contradictory requirements on an identical five-tuple (the two orientations would use an \(ababa\) subsequence). They do not ensure compatibility among the many overlapping weighted interval sums.

## A clock-independent, greedy, exact support-only class

A purely combinatorial sufficient condition is the existence of a total priority order and assigned signs for the coordinates \(g_k\) such that every required interval has the prescribed sign at its **highest-priority** coordinate. If such an order exists, for any concrete positive weights one can choose magnitudes \(M^{\operatorname{priority}(k)}\) with \(M\) sufficiently large to make that largest coordinate dominate the sum of lower-priority terms in every interval. Since there are finitely many positive weights, their necessary ratio bound is finite. Therefore every actual increasing clock admits a bank, by the exact interval theorem.

This condition is recognizable greedily. Among the unresolved intervals, choose any covered coordinate contained only in intervals of a single prescribed sign, give it the highest remaining priority and that sign, and delete all those intervals. Repeat. If an order existed, the highest coordinate in the unresolved constraints was necessarily monochromatic. Picking another monochromatic coordinate cannot hurt: delete the intervals it satisfies and remove its occurrence from any previously valid order. A stuck residual certifies failure of the priority-order criterion.

In fact this criterion is **necessary and sufficient for solvability for every assignment of arbitrary independent positive weights on these interval supports**. If the greedy process is stuck, every covered coordinate lies in at least one positive and one negative unresolved row. For each such coordinate independently assign weight \(1/p_k\) to its \(p_k\) positive rows and \(1/q_k\) to its \(q_k\) negative rows. The sum of all signed unresolved row vectors is exactly zero, an explicit nonnegative infeasibility certificate. Extend the weights arbitrarily on previously removed rows. This shows impossibility for at least one artificial weighting. It does **not** show that an actual clock realizes those artificial weights: actual divided-difference weights obey additional relations. Hence failed priority is not itself a physical obstruction or an all-clock upper bound.

The criterion depends only on the word, and is implementable by precomputing alternating circuits, interval incidence counts, and a queue updated as intervals are deleted. For fixed degree the naive \(O(nL^{d+3})\) arithmetic/count bound is polynomial in the word length. This is a useful sufficient construction without enumerating other words. It does not solve arbitrary-clock universality outside the class.

## One literal word demonstrates the exact role of the weights

Take the seven-label 25-observation word \(0102324205052543161636465\) from the seven-letter separation package. The **same 3,755 local signed difference requirements and support intervals** occur at all its clocks. At \(t_i=8^i\) the checker loads a primitive integer score vector from that package and constructs actual separating heights (twice a midpoint to avoid fractions), verifying all 3,755 strict local inequalities. At the irregular clock with gaps \(4^{a_i}\) in the exponent order explicitly recorded in the checker, the physical 25-row joint Farkas certificate decomposes by the general conformal algorithm into just 17 local circuits, distributed by owner as \(4,3,3,1,3,1,2\). Their weighted sum vanishes exactly, with every moment and mass conservation tested. The replay independently verifies 442 sparse divided-difference representations across these two real clock schedules.

The failure of the support-only priority criterion for this word is not what proves its negative case; the actual coordinated weights do. By contrast, every canonical DS3 word on at most three effective labels passes the criterion, and it certifies 413 of the 525 four-label words, 8,589 of the 17,421 five-label words. Its longest accepted lengths in these small inventories are exactly 4, 8, 12, and 16. These are counts of a sufficient class, not a declaration that every rejected word is nonuniversal. The controls also build actual integer-rational threshold heights for 30 priority-recognized words, including the previous two-anchor lower word with up to seven labels, verifying 15,776 strict local differences. The general primal equivalence above turns those heights into existence of actual simultaneous score banks.

Run `node check.mjs` with Node 18+; `results.jsonl` records exact finite tests. No external solver or package is used. This package establishes an exact structural reduction and a separate combinatorial robustness class in every fixed degree; it does not assert the full cubic-envelope or universal sampled capacity for arbitrary \(n\).
