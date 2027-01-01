# Final right-tail corner d_R=2: exact closure by anchored high-clone rank normalization

This completes the right-tail lemma of right-tail.md for every min high t≥5, consequently the full mixed {0}∪[5,∞) weighted theorem for actual no4cap, arbitrary D. It does not address costs 1–4 mixed with high.

Let h be the fixed left endpoint, no charge on h (set t_h=0), all later t≥5. Assume original actual no4cap and right-tail maximum anchored score d_R=2, the only previously unclosed case. Define A_h=0 and for later j
    A_j=max_{h≤i<j}(A_i+H_ij−1−t_i).
Thus A_j is the maximum score of a path from h to j before paying t_j, with no final cap bonus. By definition d=max_i(A_i+v_i−t_i)=2. Set E_i=A_i, F_i=d+t_i−A_i. These are nonnegative (A_j≥1 from direct h→j), satisfy F_i≥v_i, pair legality F_i+E_j≥d+H_ij−1, and E_h=0,F_h=d. We make no claim that these E_i bound arbitrary unanchored incoming ranks, nor is it needed: pair legality, outgoing rank, E_h=0 imply every path anchored at h has score≤d by telescoping. This distinction bypasses the earlier mixed clone incoming-rank obstacle.

## 1. Selective high duplication preserving anchored score

For each tail point with t_i=5 and actual outgoing cap rank v_i≤1, use a two-point cluster with its internal slope higher than all cross slopes; leave all other points including h singletons. As in es-directional-short-cost-clones, assign local increments (E_add,F_add)=(0,1),(1,0). Costs of both clones become 6, so total dyadic weight is exactly unchanged.

Uniform same-D pair padding is valid: a cup spanning clusters can have local edges only at the terminal cluster and a cap only at the initial cluster; thus cross H increases by at most E_add(terminal)+F_add(initial). Same-cluster pairs are legal. The outgoing cap rank is bounded by original v plus local F_add, since no local cap extensions at terminal clusters; no initial incoming rank bound is required for this anchored argument. Therefore the expanded labels satisfy all needed pair/outgoing bounds with D still d=2, E_h=0, and every anchored score is ≤2. All local slopes and cross-vs-local strictness and GP are realized by sufficient shrinking, as in that packet.

Actual no4cap is preserved: a cross cap projects to original length≤2; only initial local extension possible, and if the initial cluster is duplicated its original v≤1. Local caps≤1. Every remaining t=5 point is an unduplicated original with v=2; its cap witness survives (choose one clone for each original witness point), so it still has actual v=2 in the expanded stock. Moreover the actual rightmost point has cost at least 6 because its original v=0, hence it was duplicated if its old cost was 5. The expanded stock still satisfies min tail t≥5, and original total weight is unchanged.

## 2. Sharpened cost-threshold rank-pair count

For threshold r≥5 let S be all tail points of cost≤r, with h included only as the anchor. Compute a_p=U_hp, b_p=max outgoing cup rank inside S for each p∈S. As proved in right-tail.md, these pairs are distinct by the no4cap slope argument. Nonlast points of S have b≥1, and for any p the actual path h,p gives a_p+v_p≤2+t_p. For a nonlast p and a terminal q of its maximal outgoing cup in S, path h,p,q gives a_p+b_p+v_q≤2+t_p+t_q. These inequalities use actual full-stock outgoing ranks v, not merely restricted ones.

At r=5, all S points have actual v=2, so a≤5 and every nonlast has a+b≤10. Distinct positive pairs count at most sum_{a=1}^5 (10−a)=35; add one possible last (b=0). Thus N_5≤36.

For r≥6, nonlast of S has a≤r+1,b≥1. Unless the outgoing cup terminal q is the actual rightmost point, v_q≥1, so a+b≤2r+1. Write T_last≥6 for the actual rightmost cost. Even if terminal q is that rightmost point, the same bound holds for r>T_last, since t_q≤r−1; and for r<T_last it is not in S. Thus only at the single threshold r=T_last can the extra diagonal a+b=2r+2 occur, with at most r+1 values of a. At every r≥6 the baseline count of positive pairs is
    sum_{a=1}^{r+1}(2r+1−a) = 3r(r+1)/2,
plus one last with b=0. Therefore
    N_r ≤ 3r(r+1)/2 +1 + (r+1)·1_{r=T_last}.

Summation by parts gives total tail weight W=sum_{r≥5} N_r 2^{-r-1}. The r=5 term is ≤36/64. The baseline r≥6 sum is (3/2·(51+7)+1)/64=88/64, using geometric tail mass1/64, moments r mean7,r²=51. The single extra diagonal costs at most (T_last+1)2^{-T_last-1}≤7/128 (monotonically decreasing from T_last=6). Consequently
    W≤36/64 +88/64 +7/128 =255/128 <2=d.
This proves right-tail W≤d in the last corner. Notice the strict deficit 1/128 is a byproduct of the anchored duplication argument.

## 3. Consequence and independent control

Combining with existing left and internal gap lemmas and all other right-tail cases, for every actual no4cap legal table with arbitrary D and all costs in {0}∪[5,∞), concatenate local paths through all zero-cost separator vertices. If no separators exist, use high-only. Otherwise with k zero vertices, left plus internal gaps plus right yield score at least W_high+k−1. Hence total weighted bound holds even with right tail and with no restrictions on positions of zero-cost vertices.

Native deterministic corner-verify.js validates 6,338 actual no4cap d=2 corners (from 12,012 inspected actual no4cap stocks). It checks the exact anchored E,F table, clones using integer coordinates, pair/outgoing rank and actual GP checks, verifies anchored d'≤2 even without unanchored incoming rank legality, residual cost-five v=2, actual rightmost cost≥6, exact equal mass, all threshold rank-pair injections and sharpened count inequalities. 7,975 duplicated points; 38,738 expanded point occurrences; 181,098 clone GP signs, 107,226 clone pair bounds, 29,828 threshold counts and 252,974 injection comparisons. Replay node corner-verify.js with corner-verified.json. No unexplored mixed costs 1–4 are claimed solved.
