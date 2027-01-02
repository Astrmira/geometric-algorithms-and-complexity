# Three genuine double-only broad-span obstructions to auxiliary criteria

These exact finite counterexamples concern the *sufficient* broad-span payment criteria in `height3_cross_partition_and_span_backup_final/proof.md`, not the original co-point count. All labels below are zero-based. All points are actual integer triples on a+c+d=0, with each coordinate strictly distinct. The ordinary order is a,c increasing. All stocks have height three, two crossed nonloop critical arcs f_A=(u_3,v_2), f_B=(u_2,v_3), and one loop.

Each marked debt is genuinely the **entire two-element full (p,q)-code class**. Thus none uses a nonadjacent outer pair from a triple class (the scope issue in our earlier six-root control).

For f_A and f_B, write d_A=-a(u_3)-c(v_2), d_B=-a(u_2)-c(v_3). The compatible-chain partition, truncated ranks, and actual K_A/K_B physical pair windows are exactly those in the cited packet. For a broad debt i→j, d_i≥d_A>d_B≥d_j, both A option α=(p_XA(i),q_LA(i)) and B option β=(p_UB(j),q_YB(j)) belong to the real physical cell sets. The older monotonicity sufficient condition is α_p≤β_p and α_q≥β_q. The A-backup sufficient condition is some r∈Y_A with d_r≤d_A and (p_UA(r),q_YA(r)) componentwise satisfying p≥α_p,q≤α_q; the B-backup condition mirrors this: some t∈X_B with d_t≥d_B, p_XB(t)≤β_p,q_LB(t)≥β_q.

## 1. Nonmonotonicity, even for an actual two-root debt

The nine-point control in native.js has marked debt (0,5), code (3,2), f_A=(3,7), f_B=(4,6), d_A=-87, d_B=-106. Its options α=(3,1), β=(2,1) violate α_p≤β_p. An A-backup root 2 exists with truncated code (3,1); B-backups exist as well. The full pair body D has 9 cells, 5 represented rank codes, and actual full three-role volume V=18. Both marked options are free.

## 2. Direct dominance backup can fail

The second, twelve-point control has marked debt (2,7), code (3,3), f_A=(5,6), f_B=(6,10), d_A=-80, d_B=-96. Here α=β=(3,2), so monotonicity holds. The only root in each backup set is root 6, both truncated codes (1,1); neither is a backup (A's p and B's q are insufficient). D has 20 cells, 8 represented codes, V=52. Both marked options are free.

## 3. Even the disjunction of the sufficient tests fails

The third, twelve-point control has marked debt (1,7), code (3,3), f_A=(5,10), f_B=(6,9), d_A=-78, d_B=-98. Its options α=(3,2), β=(2,2) violate monotonicity. The complete A candidate list satisfying d≤d_A is root 6, code (2,1), and root 10, code (1,1); neither has p≥3. The only B candidate satisfying d≥d_B is root 6, code (1,1), which has q<2. Thus neither backup exists. Nevertheless α and β are both actual K-members and both free under the fixed local payment rule: A's already used slots are (4,1),(2,1),(1,1); B's used slot is (1,1).

Here D has 16 cells, 7 represented codes, K_A has 12 cells, K_B has 9 cells, and actual full volume V=37≥12. This explicitly refutes even the disjunction “monotonicity or direct dominance backup” as a universal lemma for broad double-only debt. It **does not** refute simultaneous nonblocking, full Hall, or the original co-point unit-count inequality.

## Replay

Run `node native.js` and compare its single JSON line with `native.json`. It computes all critical mixed differences, original full-code classes, fixed local payments, both broad options and all backup lists, and physical K membership by evaluating exact plane arrangement intersections. It verifies GP, arithmetic zero-sum, height three, compatible chains, all physical payment inequalities, and calculates V independently on all plane intersections (not simply by counting the formula's arc sets). The original arc decomposition equality is checked in every stock. All arithmetic uses exact small integers. The stocks, rather than a stochastic search transcript, are the proof of the negative statements.
