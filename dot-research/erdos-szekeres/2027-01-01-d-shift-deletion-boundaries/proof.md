# One-unit D reduction by deleting weight at most one: exact feasibility and two genuine boundaries

This is an investigation of the weighted path target, not a proof of D≥3 descent. For a legal D table, delete any subset of total weight sum 2^{−t_i}≤1. Recompute all actual cup/cap pair ranks U,C and individual u,v on the remaining stock, without changing retained E,F,t. To reduce D by one while preserving t, let s_i∈{0,1}: lower E_i by s_i and F_i by 1−s_i. Pair legality is automatic except at tight pairs on the restricted stock, where it requires s_i≥s_j. Individual rank saturation E_i=u_i forces s_i=0; F_i=v_i forces s_i=1. Thus exact feasibility is determined by backwards propagation of all forced-one labels across tight arcs: no propagated vertex may be forced zero. If it is feasible, the shifted legal D−1 table has same retained weights, so a universal deletion theorem would prove the weighted D target inductively from the lower D case. This is only a sufficient reduction; its failure is not a counterexample to the weighted target.

## Exact D=2→1 counterexample

x=0,…,4, y=(2073,99587,66047,39970,14867), E=(0,1,2,2,3), F=(2,2,3,1,0), D=2, t=(0,1,3,1,1). True planar GP, actual outgoing cap≤2, legal table. There are twelve budget-feasible deletion subsets including empty. Recompute the actual substock ranks and enumerate the tight-arc shift feasibility for each: none admits any binary shift. Weighted mass is 2.625 ≤3; this disproves only universal one-unit deletion/shift at D=2.

## Exact D=3 heavy-equality counterexample to monotone-threshold shifts

x=0,…,5, y=(93744,69281,22248,76419,61865,72347), E=(0,1,2,2,3,3), F=(3,3,2,2,1,0), D=3, t=(0,1,1,1,1,0). True GP, actual outgoing cap≤2, legal and weighted mass exactly4. There are thirteen budget-feasible deletion subsets including empty. For each, trying every horizontal threshold shift (all earlier retained vertices s=1, all later s=0) fails. This is a genuine sharp-weight obstruction to the simpler threshold geometry even at D=3. But arbitrary tight-DAG shifts can succeed: remove points 1 and 2 (total weight1); retain indices [0,3,4,5] with s=[0,1,1,1]. Five budget sets admit arbitrary shifts, all non-threshold. Thus it is not a counterexample to the more flexible D≥3 reduction.

Native exact replay: counterexamples.js and counterexamples.json. It verifies GP, ranks, cap≤2, pair legality, enumerates every budget set, recomputes restricted ranks, compares threshold search to general tight-arc propagation, and verifies each valid shifted table's actual rank/pair inequalities directly.

## Further evidence only (not a universal proof)

The initial deterministic random control (D=3,…,5, n=3,…,11, F picked within [actual v,D+1], E minimal for that F) had 10,925 actual no4cap GP legal tables: 9,772 needed no deletion, 1,148 one point, 5 two points, none failed. The same controls passed threshold shifts but the heavy example above disproves the threshold conjecture.

More directed low-cost control fixes binary t and solves independent minimal E via longest-path recurrence E_j=max(u_j,max_{i<j}(E_i+H_ij−1−t_i)); retain only E_j≤D+t_j−v_j. For D=3,4, n=3,…,9, and mass≥D−1, 2,431 GP stocks, 78,946 candidates, 27,985 legal heavy tables, 1,476 at exact mass D+1. General shift succeeded throughout (12,502 no deletion, 15,432 one point, 51 two points). Threshold variant fails as given. Broader n8,…,15 constructed no4cap stocks D=3,…,6: 9,600 tables all passed general shift (6,862 zero, 2,602 one, 129 two, seven at least three), but these are empirical.

The D≥3 actual no4cap general deletion/shift remains a plausible conjectural route, not proved or claimed as a theorem. The binary-cost coefficient case is already known via t≤4, and independently elementary in es-binary-cost-elementary-coeff.
