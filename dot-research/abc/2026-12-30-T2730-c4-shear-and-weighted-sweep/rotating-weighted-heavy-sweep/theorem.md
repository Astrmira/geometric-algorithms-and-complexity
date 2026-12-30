# Weighted nested strong nets paying only for heavy rotation-trace variation

Independent verification of the 09:12 weighted-sweep checkpoint. Give each finite stock label a positive (possibly unequal real) weight w_i, total W. Consider any fixed ordered sweep of finitely many actual rotation trace states, with endpoint singleton states included, and fixed circular cut when applicable. For a mass threshold 0<r≤W list only the states of mass ≥r in their induced order, and write D_r for the sum of successive **weighted symmetric differences** of that heavy-only subsequence. If no heavy state exists the empty net suffices. Then there is a strong net of ordinary labels of size

    O((W/r) log(2+D_r/W))

hitting every trace of mass ≥r. In addition there exists one family H(r) of such nets, nested so H(r')⊆H(r) for r'≥r, with

    |H(r)| = O((W/r) log(2+D_(r/2)/W)).

Neither proof replicates weighted labels or assumes rational weights, bounded weight ratios, or connectedness of the set of heavy angles. The statement is for a finite trace-state sequence; it is not a uniform zero-margin theorem for arbitrary infinitely oscillatory smooth bodies. It concerns primal strong nets of fixed-center rotations, not the arbitrary weak periodic covering model.

If the angular membership set of label i has at most m_i connected arcs/singletons, the original cyclic sweep has weighted cost at most 2 sum_i w_i m_i, so D_r is bounded by that (and hence gives a weighted average angular oscillation bound). It can be much smaller if oscillation occurs only in light states. Cutting once and deleting states does not increase variation.

## 1. Single threshold

Partition the heavy-only sequence greedily into maximal consecutive blocks whose summed internal weighted symmetric difference is at most r/2. The weighted cost is the measure of symmetric difference on the finite label stock, and is a metric on trace sets because weights are positive. Each completed block plus the crossing to the next block costs strictly more than r/2, and these charged edges do not overlap. Thus the number of blocks B satisfies

    B ≤ 1+2D_r/r.

In a block take its core C to be the intersection of all its heavy traces. The first trace in that block has mass at least r. Each of its labels lost from the intersection has its weight counted in some internal change, so core mass ≥r−r/2=r/2. Large weights do not cause trouble; a single high-cost change can simply force a one-state block.

Draw t=ceil( (2W/r) ln(4+4D_r/W) ) iid labels, selecting label i with its original probability w_i/W. Deduplicate the resulting sample. The miss probability of any core is at most (1−r/(2W))^t ≤ exp(−tr/(2W)) ≤1/(4+4D_r/W). Repair by adding one arbitrary member of each unhit core. Since r≤W,

    expected number of repairs ≤ (1+2D_r/r)/(4+4D_r/W) ≤ W/r.

Every heavy trace contains its block core. The final net size is at most t plus the number of repairs, giving the asserted order directly. This argument works for arbitrary real weights; existence needs no discrete replication. A deterministic version repeatedly conditions on the next draw and chooses a label with conditional expected objective no larger than its current expectation, since the weighted mean of those expectations equals the current expectation. Then deduplicate and repair. If t≥number of labels one may instead use the whole stock.

## 2. Nested all-scale family

For 0<q≤r, the heavy-only sequence for r is obtained from the one for q by deleting states; the triangle inequality for weighted symmetric difference gives D_r≤D_q. For dyadic r_j=W/2^j choose one single-threshold net H_j by the preceding proof, and set

    G_j = ⋃_(i=0)^j H_i.

The G_j are nested, and G_j hits every trace of mass ≥r_j. Their size is at most a universal constant times log(2+D_{r_j}/W) sum_(i≤j) W/r_i, which is at most twice the last summand factor. For arbitrary 0<r≤W take the unique dyadic index j with r_j≤r<2 r_j (at W take j=0). Then r/2<r_j≤r and D_{r_j}≤D_(r/2), so choosing H(r)=G_j yields the displayed size and monotonicity. A finite family suffices: below the least positive label weight w_min simply use the whole stock, whose size N≤W/w_min≤W/r. Use the empty net for r>W. There is no assumed relation of radial levels to angular component nesting; nesting is obtained by actual union of finite strong nets.

## 3. Actual weighted replay and an explicit light-only oscillation example

The independent replay uses a genuine chord-product radial body on 16 unit-circle labels, with the exact positive-curvature realization of the prior primal theorem. The four cap intervals in grid exponents are (7,9),(13,17),(19,21),(23,31), with weak endpoints included; corresponding data label weights are (1,3,7,12,2,11,5,4,13,6,8,3,15,2,4,9), W=105. Actual rational unit-angle powers and oriented-chord determinants determine all states including ties. The replay computes the heavy-only variation rather than the earlier checkpoint's larger full-sweep surrogate, forms its actual block cores, and independently exhausts both core-cover and ordinary heavy-trace-cover minima on this small stock (reporting them separately). It checks nested unions, all actual threshold levels, and D_r monotonicity.

A second actual strictly convex analytic profile ρ=1+δ cos φ on a finite rational-angle/radius weighted label stock supplies nontrivial conditional-expectation draws without replacement assumptions (the draws are with replacement, then deduplicated). Explicit weak singleton membership and strictly-open membership near the trough are included. A further single heavy label at the exact cosine peak belongs only at one angular state, whereas all light labels together weigh less than the threshold; its heavy-only sequence has D_r=0 while the actual full sweep has positive weighted variation. These are genuine geometric examples and clarify why discarding light-only states can improve the bound.
