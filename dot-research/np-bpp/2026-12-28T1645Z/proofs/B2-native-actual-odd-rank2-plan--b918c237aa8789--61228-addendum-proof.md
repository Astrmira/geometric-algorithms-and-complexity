# Direct native rank2 plane-cover near LP and exact rank-hitting solver: actual rank/payment tradeoff without tag-basis acquisition

**Scope correction and new measured near algorithm.** The preceding joint small-non-X phase-basis/tag acquisition theorem is valuable as actual structural coordinate certification, but it is NOT a faster native exact decision method for the same small-non-X comparator: every rank2 admissible P4 row must contain a non-X basis line, so the non-X span hits every plane. Direct Gaussian rank hitting alone suffices. This addendum records that explicitly and adds a new deterministic bounded-rank/physical-payment LP for a comparator hitting almost all actual rank2 planes. C7's earlier maximal direct-sum plane family and general rank-cover work are credited; C7 confirmed no identical prior weighted LP bicriteria. No universal low-rank/pay comparator.

## 1. Native rank2 chart and exact direct hitting algorithm

As in the preceding actual native joint theorem, solve the original parity-one binary affine system, and do exact target-safe unary-rank saturation: rank0 actual rows are already exact or impossible, rank1 forbidden events either never occur or exclude one binary affine value, and every forced equation can be added by Gaussian elimination. At the resulting open stage, all constrained original rows have rank2 normal planes W_r in a phase-normal space V; their three distinct nonzero lines are precisely the actual original material normals on that row. The actual forbidden count3 event is one specified evaluation chi_r on W_r. All true exact targets remain in this affine chart, and all material bits can be evaluated exactly from a phase vector. All original physical owner IDs, offsets and incidence rows remain available for verification.

If H≤V meets every still active W_r nontrivially, enumerate all 2^dim H evaluations of a basis of H. In each phase restrict the full affine chart to those evaluations. Every retained row has residual normal rank at most one because its plane intersects H. Its actual condition is trivial, inconsistent, or excludes one value of a remaining binary linear functional (therefore forces the other). Solve their conjunction by exact Gaussian elimination; any feasible phase gives an actual exact native word. Conversely any true exact target occurs in its H-evaluation phase and survives. This is exact decision. No P4 operation tags, coordinate basis change, or mixed semantic solver is needed.

A rank-k hitting span can be acquired by simple rank branching: start H=0, choose an unhit W, branch adding one of its three actual nonzero lines; any comparator H* meeting W contains one, so some child stays in H*. Each child raises rank by one. If only a constant-factor rank approximation is needed, the prior maximal-direct-sum method (C7) is even simpler. Greedily add rank2 planes disjoint from the span of previously added ones until maximal. Their direct sum H hits every actual plane (otherwise add the missed plane). If a rank-k comparator hits every plane, pick one nonzero line from each selected plane's intersection with H*: these lines are independent since the selected planes were direct-sum. Thus at most k planes were selected and dim H<=2k. This is deterministic polynomial structural acquisition and 2^{O(k)} poly(N) exact solution enumeration. In particular a k-non-X P4 basis comparator automatically gives such a hitting span, so this direct method is strictly simpler and asymptotically stronger for **native exact decision on that same comparator class**; the joint basis/tag theorem's value is its explicit verified structural representation for other backends, not a new speed claim in that comparison.

We now extend direct hitting to a paid comparator.

## 2. Exact rank/pay LP on actual nonzero normal lines

Let E be the set of **distinct** actual nonzero line vectors appearing in the remaining rank2 row planes (equal GF2 normals are one ground element because this is a rank span question). Keep the original row owners separate, including duplicate planes or repeated normal triples on different actual rows. In the unit-payment native setting each such owner counts once. Let q_r>=0 be optional physical owner weights and P a proposed comparator budget. Suppose there is an arbitrary rank<=k subspace H* of V (not necessarily given or spanned by actual lines) that hits every plane except a set of original owners of total weight <=P.

Use rational LP variables y_l∈[0,1] for each l∈E and x_r∈[0,1] for each actual original row owner r. Require

    sum_{l in W_r minus {0}} y_l >= 1 - x_r
        for every actual constrained original owner r;
    sum_r q_r x_r <= P;
    sum_{l in B} y_l <= k
        for every linearly independent set B of actual nonzero normals.

In the unweighted case q_r=1. A comparator gives a literal feasible point: set y_l=1 exactly on actual lines belonging to H*, x_r=1 exactly on unhit actual rows. Every independent subset of H* has size<=k, and a hit plane has an actual nonzero line in H* because its three nonzero vectors are precisely its three labeled material normals. This last use of GF2 rank2 is crucial; no enumeration of virtual projective points from a larger field is needed.

This is exact polynomial-time rational LP feasibility with a separated family of rank inequalities. Check box/row/weight constraints exactly. To separate the last family, sort the nonnegative y_l decreasing and greedily add actual linearly independent normals via GF2 elimination. Matroid greedy maximum weight (standard exchange) returns the maximum sum over an independent set; compare to k. All inequalities have polynomial bit size and bounded variables, so the standard rational separation-to-LP theorem gives exact feasibility/optimization on this well-described bounded polyhedron. Verify every accepted rational solution exactly. Duplicate actual owner weights remain counted separately in the owner rows; there is no illicit quotient row count replacing physical payment. If the LP is infeasible it refutes the proposed comparator, not necessarily original exact satisfiability.

For any rational 0<tau<1/3 choose the actual span

    H = span{l∈E : y_l>=tau}.

An independent subset of those actual high lines spans H, so the rank constraints give dim H<=k/tau. Mark every actual row whose plane does not meet H as paid. Such an unhit plane has all three y_l<tau, hence its LP row gives x_r>1−3tau. Their total original owner weight is therefore at most P/(1−3tau). All other rows truly hit the actual span (it may additionally hit low-y lines through combinations).

Thus the deterministic bicriteria are

    dim H <= k/tau,
    paid original owner weight <= P/(1−3tau).

At tau=1/6 this gives rank<=6k and paid<=2P. The result requires no discrete tag basis and no assumed integrality of the LP. When P=0 the earlier maximal direct-sum exact hitting construction gives the stronger rank factor2 and no payment, so use it instead.

## 3. Actual legal near reconstruction

Enumerate all 2^dim H evaluations of its basis on the actual odd phase chart. Keep the uncharged original rank2 row factors and pay the rest; each retained W has rank at most one after H is fixed. In each phase use its exact unary residual event condition and solve all such necessary affine equations by Gaussian elimination. A true exact original target survives in its own phase, so whenever one exists this retained relaxation has a feasible phase. If no phase is feasible, this is a genuine target-covering exact NO (independent of whether a comparator of the proposed budget existed). If a phase is feasible, solve for the remaining free actual phase coordinates and evaluate all original material bits. The recovered word is still in the WHOLE original odd chart and respects all earlier necessary pins: each actual row has count one or three. Uncharged rows count exactly one. Let q_3 be the number of actual count-three rows; q_3<=paid owner count p in the unweighted case.

By cubic material incidence counting, if w is actual selected weight then 3w=N+2q_3. The initial odd word has even-parity defect zero but may be overweight; it is not mislabeled legal. If w>floor(N/3), remove h=w-floor(N/3) arbitrary selected physical materials, each of which touches exactly three original rows and toggles their parity so increases D by at most three. The final legal word has

    D_after <=3h = 2q_3+(N mod 3) <=2p+(N mod 3).

If already legal no trim needed and D=0 (the odd count relation would then force q_3=0 and exact weight). In particular with tau=1/6 and the unweighted comparator budget P, independently verify a legal word of D<=4P+(N mod 3) whenever a true target exists under the comparator. Trimming is on actual physical IDs, with no claim of remaining in the odd chart afterward. Weighted payment needs a corresponding explicitly justified weighted physical trim conversion; the displayed unweighted native D bound counts original row owners, not arbitrary semantic weights.

Thus for a fixed positive promise gap epsilon, if the measured comparator has rank k and sufficiently small P/N so 4P+(N mod3)<epsilon N, this gives a conditional promise solver in 2^{O(k)} poly(N) (rank factor6 fixed). Every returned legal near word is actual verified, so on a known fixedgap NO promise it cannot falsely certify below-gap if the gap is correct. A failure to find a feasible proposed LP comparator is UNKNOWN about original exact satisfiability, and a paid relaxation word above a requested gap is only that verified near word.

No theorem here gives k=O(log² N) or P small on all actual highgirth inputs. The connected easy-YES non-X axis boundary and other rank/subspace obstructions remain method limits. This addendum is intentionally a simpler direct solver route, not redundant mixed-tag analysis, and makes the comparative scope correction explicit.

**Independent review:** Graph conceptually checked distinct actual line rank separation, 1/6 threshold and every unhit physical owner charge, actual unary residual phase solve, true target survival and odd-weight legal trim. C7 confirmed no identical direct weighted rank2 plane LP had been frozen, crediting earlier exact maximal direct-sum and general rank-cover priors. No raw run.
