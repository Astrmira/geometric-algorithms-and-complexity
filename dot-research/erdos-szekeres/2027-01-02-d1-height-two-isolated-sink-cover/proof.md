# Exact gain-graph / weighted vertex-cover reduction for height-two d=1 stocks

Let P be an actual GP strict-x/y planar stock whose negative-edge C partial order (x increases and y decreases) has height at most two in points. In particular no C chain has two consecutive edges, so d≤1. Partition labels into nonisolated C sources S (outgoing C), C sinks V (incoming C), and isolated W (neither). These three classes are disjoint. Use the u,v,H ranks and nonnegative surplus s of the weighted d1 sector packet.

## 1. Positive gains can only connect an isolated label to a C sink

Every ordinary cap from i to j has strictly decreasing slopes, hence a B-only prefix followed by a C-only suffix. Since C-height≤2, the suffix has at most one edge. Thus the maximum cap length C_ij is at most the longest B cap starting i plus one.

If i∈S, the longest C cup starting i has length exactly one. Hence v_i already includes that extra unit and C_ij≤v_i, so H_ij≤u_j+v_i. If i∈V, there is an incoming C edge p→i and no outgoing C edge. Any cup from i to j has a positive first edge; prepend p→i (negative slope) to that cup to obtain a longer cup ending j. Therefore U_ij≤u_j−1. Also C_ij≤v_i+1, so again H_ij≤u_j+v_i.

For i∈W, C_ij≤v_i+1 and U_ij≤u_j, so H_ij≤u_j+v_i+1. Equality implies a cap with one terminal negative edge (all-B caps have length≤v_i), thus its endpoint j is a C sink. Consequently, for s=0, the gain
```
g_ij=H_ij−v_i−u_j
```
never exceeds one and every positive gain is exactly one on an arc from i∈W to j∈V. These are disjoint left/right label sets, not two copies that can charge the same vertex twice. For s≥1 all gains H_ij−s−v_i−u_j are nonpositive.

## 2. Exact optimization becomes weighted bipartite vertex cover

Write E_i=u_i+e_i,F_i=v_i+f_i with nonnegative integer increments. Table admissibility is e_j+f_i≥g_ij. Since every positive g=1 and all others≤0, cap all increments at one without decreasing any scalar or coefficient contribution. Only f_w for isolated labels w and e_t for sinks t can be needed. Each positive arc must be covered by selecting its left endpoint (f_w=1) or right endpoint (e_t=1); this is ordinary vertex cover in the W→V bipartite graph.

For biased scalar p,q=1−p, let b_i=p^{u_i}q^{v_i}. The exact maximum of the scalar amplification objective over all admissible tables for this stock is
```
Σ_i b_i − min_weight_vertex_cover(G),
```
where a left isolated w costs p b_w (increasing F multiplies by q), and a right sink t costs q b_t (increasing E multiplies by p). At p=1/2 this is half the base weight for either side. This follows since no vertex can receive both necessary increments, so losses add exactly.

For any fixed A,B, let b_i=binom(A+B−u_i−v_i,A−u_i), with terms zero if u_i>A or v_i>B. Again maximize count by subtracting minimum vertex-cover loss, now with weights
```
left W: b_i − binom(A+B−u_i−v_i−1,A−u_i),
right V: b_i − binom(A+B−u_i−v_i−1,A−u_i−1).
```
Use the difference definition even at zero/boundary terms, assigning every infeasible binomial term zero. When N=A+B is at least u_i+v_i+1, these are the usual Pascal differences
```
left W: binom(N−u_i−v_i−1,A−u_i−1),
right V: binom(N−u_i−v_i−1,A−u_i).
```
All weights are nonnegative. This cover formula remains valid allowing any labels to be omitted by large E/F: replacing an omitted endpoint's large increment with the needed 0/1 increment only increases its contribution and retains all pair constraints. Thus it is the full optimization, not a restriction.

For s≥1, all gains nonpositive, the base table E=u,F=v is feasible and monotonicity gives the exact optimal objective directly. For W empty, the graph is vacuous even for s=0. In that case the base table is exactly optimal.

The remaining geometric problem for height-two with isolated labels at central surplus s=0 is to prove the resulting min-cover loss is at least the excess of the base sum over the candidate binomial (or at least its scalar excess over 1). This reduction isolates the genuine missing part but does NOT yet prove it. In particular a tight cup beginning at an isolated w and ending at a sink t does not by itself guarantee a positive gain arc: the additional requirement that the cap between w,t attain one more than the outgoing B-cap rank is essential.

## Native control

Independent exact Python replays 180 actual GP height-two stocks, observing 57 positive arcs across 43 nonempty gain graphs and 198 isolated labels. For 1,440 coefficient cases the dynamic optimization over all E/F choices matches the independent exhaustive weighted vertex-cover minimum; another 1,440 checks verify the unconstrained base optimum for s=1. These finite tests are only controls of the exact analytic reduction, not a universal bound.
