# All three projections: strict fixed-uniform fractional odd-cut bank obstruction

For every odd L divisible by 3 with L≥3, take three source parts A,B,C each of size m=3L, indexed by t in Z_L and a,b in Z_3 as appropriate. Actual triples, for every t,a,s with s in {0,1,2}, are
(A_{t,a}, B_{t,a+s mod3}, C_{t+s modL,a}).
All actual triples are proper, unique, and every vertex has degree3. The source is linear: for any AB pair, s is determined by b−a; for AC or BC pair, s is determined by u−t in Z_L (the three choices are distinct), and the remaining endpoint is unique. It is connected: each AB block t induces K3,3, and each C_{u,a} joins blocks u,u−1,u−2, so adjacent blocks are connected. Every fixed s gives a perfect 3DM, so there are three disjoint exact covers. The uniform edge word p=1/3 is a feasible source LP solution.

For any choice of two projection parts, the projected graph consists of these actual components:

* AB: L disjoint K3,3 blocks t.
* AC: three components indexed by a. Each has bipartite vertices t,u in Z_L, edges u=t+s for s=0,1,2.
* BC: three components indexed by r=t+b mod3=u+a mod3, well defined since L divisible by3. For each r and t, b is uniquely r−t mod3; for each r,u, a is uniquely r−u mod3. Edge condition becomes u=t+s, so each component is the same three-shift graph as AC.

All components have edge connectivity at least 3. For K3,3 this follows from its three disjoint fixed-shift PMs: a cut with odd shore size has at least one edge from each PM; a cut with even shore size and at most2 edges must have zero crossing edges from two PMs, but any two of the three cyclic shifts union to a spanning 6-cycle. For the Z_L graph the same parity argument holds and the union of any two shift PMs is a single spanning cycle, since their difference is ±1 or ±2 and L odd. Therefore no nontrivial cut has fewer than3 edges. Each graph edge is allowed in a projected PM, indeed its s-phase cover already gives one.

Every excluded color's E_c consists of exactly three edges in three distinct projection components: for AB, C_{u,a} occurs at distinct t=u−s; for AC, B_{t,b} occurs at a=b−s; for BC, A_{t,a} occurs at r=t+a+s, three distinct residues. Thus on each projected component, E_c contains at most one edge.

Take any actual projected cut K with odd intersection with a reference PM. It is nonempty. In each touched component i it has at least3 edges and overlap with E_c at most1. Hence
|E_c symmetric-difference K| = 3 + Σ_{touched i} (|K_i| − 2|K_i∩E_c|) ≥4.
Conversely the star at an endpoint of any E_c edge is a cut with odd intersection with every PM, has size3 and exactly one overlap, attaining4. Thus the minimum unrestricted unary odd-cut exception p-mass is exactly 4/3 for EVERY color, and the all-color fully optimized bank mass is 4m/3, simultaneously for AB, AC, and BC. The previously verified grounded pair-check expansion certificate cannot improve this optimized fixed-p upper bound (flow path domination theorem, separately frozen).

This is a strict failure of the fixed uniform fractional certificate even on growing connected linear cubic proper source instances with three disjoint exact covers. It does not show the resulting weighted minimum PM is bad: the fractional-cost upper bound need not be tight. It also does not exclude another p, indeed an exact word would give a perfect bank, nor imply a solver lower bound. Source girth is not logarithmic; any native compiler/lift transfer is a separate statement, not needed here. The family is deliberately easy YES for a method-specific analytic obstruction.
