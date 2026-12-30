# A1. True quadratic query paths: linear transition events and exact step/revisit law

## Statement

Let P be n distinct Euclidean sites with a fixed directed neighbor graph of m arcs and the deterministic strict best-neighbor policy of the line-query theorem (self has first priority when tied with the best, then fixed neighbor priority). Allow a true quadratic query curve
```
q(t) = q_0 + t v + t^2 w,quad t in R,
```
in arbitrary ambient dimension; w may be zero, and the parametrized curve may revisit a physical query. Then all source transitions combined have O(n+m) activity intervals on this parameter axis, including exact singleton tie events. Their lower envelopes can be constructed with exact degree-two algebraic comparisons and O((n+m)log^2(2+n+m)) such operations (or O((n+m)log(2+n+m)) with linear envelope merge and a supplied separator primitive). Thus the previous rollback-forest algorithms give, on the whole curve from a fixed start, exact terminal, move count, first divergence, first post-divergence revisit with both step indices, and reference overlap count, with the same conservative O((n+m)log^2(2+n+m)) bound. Arbitrary additional batch queries of (parameter,start) add logarithmic work each. No narrow Lipschitz tube or score-box approximation is used. The result concerns true Euclidean queries.

Permanent common-suffix coalescence from the earlier line-only theorem is **not** asserted at that complexity here: along a quadratic curve the interval on which one chosen winner persists may indeed become disconnected.

## 1. Lower envelopes including isolated tie priorities

The squared distance to p has the common term ||q(t)||^2 plus
```
||p||^2 - 2 p.q_0 - 2t p.v - 2t^2 p.w.
```
Consequently each local comparison is the sign of the difference of two degree-at-most-two polynomials, with fixed tie priority. At any source with k=deg(s)+1 candidate labels, consider the sequence of chosen winners along t, compressing adjacent equal labels but retaining any singleton where the chosen label differs.

This sequence has no alternation a,b,a,b of two distinct labels. To handle the exact ties rigorously, first form the finite arrangement of all pair polynomial roots, with identically equal comparisons treated by priority. Choose one genuine parameter representative of each arrangement open cell and singleton, in increasing order. The compressed sequence of selected labels at these representatives is exactly the chosen-winner sequence. Add a sufficiently small constant epsilon times each label's distinct priority rank to its score. Because there are only finitely many representatives, epsilon can preserve every strict winner comparison among them while breaking each tie in the fixed priority's favor (and can avoid any new identically equal pair). Now the selected winners at the representatives are strict for the perturbed polynomials. An alternation a,b,a,b at four increasing representatives would force the quadratic difference to change strict sign three times, hence have at least three distinct real roots, impossible.

A sequence with k distinct symbols, no adjacent repeat and no abab alternation has length at most 2k-1. An elementary induction: let a be the first symbol and split into the blocks between its r occurrences, plus a possible trailing block. Every nonempty block avoids a, and any other label cannot occur in two different blocks, since that would produce abab. By induction each block of k_j labels has length <=2k_j-1, their label inventories are disjoint, and there are at least r-1 nonempty blocks. Summing their lengths plus r gives at most 2(k-1)+1. Therefore each local chosen-winner sequence has O(k) transition events, singleton winners included. In particular the sum over all sources is O(n+m), even if many pair-root events are irrelevant. This bound is on the selected policy, not the number of all possible tied minimizer labels.

## 2. Exact envelope merge

Represent a lower envelope by its initial winner at negative infinity and sorted events (parameter, winner before, at, after). Start with single-function envelopes. Merge two envelopes as follows:
- merge their existing event times;
- on each open interval of their common refinement, each child winner is fixed, so solve the degree-two difference of just those two active polynomials, insert at most two real roots within the open interval (identically equal polynomials use priority);
- on each resulting open interval choose the lower child by one exact representative, and at every old or new singleton choose by direct exact polynomial value and the fixed priority;
- discard events whose winner before/at/after is identical.

The resulting envelope is exactly the pointwise priority minimum of the child envelopes, including at their breakpoints. Its size remains O(number of candidate labels) by the preceding alternation argument. A balanced divide-and-conquer construction thus costs O(k log k) root/sign/order operations using linear ordered merges and a separator operation between consecutive algebraic endpoints. Even an implementation which sorts the merged events and binary searches child envelopes for each sample costs O(k log^2 k). With rational input the event roots have degree at most two. Rational representatives between them can be obtained by sign-exact interval isolation (including unbounded ends), and polynomial evaluations at an event use its quadratic field. Different radical endpoints are compared exactly by sign-aware squaring. These are bounded-degree real algebraic operations; rational bit costs of root isolation/separation are polynomial at fixed degree.

More generally for a polynomial query curve of degree d the comparisons have degree <=d (not 2d). The same finite-representative priority perturbation implies a chosen-winner sequence with no alternating pair of length d+2, i.e. a Davenport-Schinzel sequence of order d. If lambda_d(k) denotes the maximum such sequence length, the envelope and all activity intervals are bounded by O(sum_s lambda_d(deg(s)+1)). The same divide-and-conquer envelope merge uses roots of degree d and exact line/curve cell representatives, followed by the same rollback workload with that event total. This observation is a size-dependent extension, not a new Davenport-Schinzel extremal estimate; the self-contained linear bound above proves the full near-linear claim for d<=2.

## 3. Path laws unchanged

Sort and merge all source event times to form the O(n+m) parameter cells (open intervals and singleton ties). Their source activity intervals have the same form as in the line theorem. At every query, the selected nonself transitions strictly decrease the actual squared distance, so the functional forest and the earlier rollback union-by-size potential/marker algorithm apply verbatim: no assumption about the direction or injectivity of q(t) is used. With weights (1,chi_ref) on the directed transition potentials this returns move count and overlap count; the stopped forest on fixed nominal marks gives the first post-divergence revisit and its actual/nominal move indices; the minimum changed-reference key gives the first divergence. These algorithms use O((m+n)log^2(2+n+m)) operations for the full ordered parameter law. Full trajectory sequences are not materialized by the intended algorithm.

Unlike the affine case, the chosen-label active set need not be a single interval. For example q(t)=(t^2,0) and two candidate sites (-1,0),(1,0) prefer the right site at every nonzero t, but if the left site has better tie priority, at exactly zero the left wins. If the source is a third site, this gives the two open intervals of the right transition with a singleton hole. Thus the previous specialized stable-suffix-stop construction cannot simply assume one interval per reference marker on a quadratic query curve. This paper does not assert permanent suffix coalescence with the same complexity.

## 4. Exact independent controls

The supplied replay merges quadratic lower envelopes by exact rational/quadratic-algebraic arithmetic, then uses the earlier actual and nominal-mark stopped forests. It independently forms the arrangement of all roots of every pair of local score polynomials (including events not on the envelope), and evaluates the actual best label on every arrangement open sample and singleton to check the computed transition map. At every envelope time cell and start it independently walks the actual strict path to compare terminal, depth, overlap, first divergence and first post-divergence revisit.

Across 53 banks (45 random 2D/3D quadratic curves, double-root singleton winner, double-root self-stop, identical quadratic scores, constant query, and 4 layered quadratic reconvergence examples), there are 378 distinct events, 809 cells, 1,085 source activity intervals and 4,392 time-segment action placements. The replay verifies 7,031 per-start terminal/step/overlap answers, 809 divergence results, 546 diverged-cell revisit/no-revisit results (98 revisits), and 14,833 independent full-arrangement affine-polynomial transition checks. The named double-root banks explicitly have the same winner on both open sides and a different winner/self-stop at zero, so dropping tangent roots or tie-only cells fails. The reconvergence controls include extra detour steps. All comparisons use exact BigInt rational/quadratic values, not numerical trajectory approximation.

Files: A1-quadratic-query-path-law-replay.js and `-data-1.json` through `-data-4.json` (bank arrays 19,21,12,1 concatenated under "banks" for parsed Node comparison). Dependencies: A1-line-query-step-terminal-law.md and A1-line-query-first-revisit-overlap.md.
