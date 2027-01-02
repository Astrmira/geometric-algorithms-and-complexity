# Nested ordinary height three: non-chain compatible membership and exact middle collisions

## Scope

The genuine unit-stock co-point count V≥n is still open for unrestricted height three. This packet concerns the nested critical permutation case of ordinary role0 height three and exactly one loop. Its two nonloops are f2=(u_2,v_2) and f3=(u_3,v_3), with ax3<ax2, cy3>cy2. Here u_k is the full-stock extremal input source of starting rank k, v_l the full-stock extremal output target of ending rank l. Thus W_f3⊂W_f2. Use the earlier exact rank permutation, actual plane membership, and pair-body volume formulas. Write s,e for ordinary full-stock starting and ending rank; p,q for decreasing/increasing-start ranks in the full actual opposite F0 order. Repeated full (p,q) codes form ordinary chains, hence groups of size at most three.

For each duplicate-code group, form its adjacent ordinary pairs (“debts”), exactly |group|−1. All sources lie in X={s≥2}, all sinks in Y={e≥2}. By the extrema theorem, every X root has a≤ax2, every Y root has c≥cy2, every ordinary successor of X has c≥cy2, every ordinary predecessor of Y has a≤ax2. There cannot be any ordinary Y→X edge: its first endpoint has ending rank at least 2, its last has starting rank at least 2, giving an ordinary chain of length at least 4. Crucially X and Y now need NOT be single F0 chains.

## 1. Compatible physical membership does not need a total-chain hypothesis

Let df=−ax2−cy2, L={a≤ax2}, U={c≥cy2}. For a debt i→j (full p_i=p_j,q_i=q_j), define

    A_i=(p_i^X,q_i^L), B_j=(p_j^U,q_j^Y).

The original compatible-chain proof of individual actual K_f2 membership uses only the selected rank-witness chains inside X,Y and the stated global boundary prohibitions, never total comparability of all X or all Y. For clarity, here's the complete check of the only subtle neutral case. Choose longest decreasing-start witness in X from i. If its last d≤df then that last root has c≥cy2 (as a≤ax2), so the whole F0 decreasing chain has c≥cy2. The truncated Monge comparison of equal full ranks gives p_j^U≥p_i^U≥p_i^X. Otherwise all this witness's d>df. In a longest full decreasing-start chain from j, the tail after leaving c≥cy2 has c<cy2,d≤d_j≤df, hence a>ax2. The first tail root cannot be an ordinary successor of the selected X witness's last root by the X boundary prohibition. Strict coordinate ranks then give actual F0 decreasing comparability, and the entire tail can be appended. If its length is b, p_i≥p_i^X+b and p_j≤p_j^U+b. Full equality again gives p_i^X≤p_j^U. The increasing-start argument for B swaps the relevant directions: if the last d in the chosen Y-increasing witness is ≥df then it lies in a≤ax2, and the entire witness does; otherwise all d<df, whereas the full increasing witness tail from i after exiting a≤ax2 has a>ax2,d≥d_i≥df,c<cy2, cannot ordinarily precede the last Y witness root, and is appended in true F0 increasing order. This yields q_j^Y≤q_i^L by full equality.

If d_i<df (low), the old low proof uses any decreasing X witness, since each point has a≤ax2,d≤d_i and thus c≥−ax2−d_i; Monge in that cutoff gives physical p support and the q support is q_i^L. If d_j>df (high), the symmetric increasing Y witness proves physical B membership. For neutral d_i≥df≥d_j, the preceding checks give both A and B physical membership and A.p≤B.p, A.q≥B.q.

All actual memberships refer to the original pair-window cut with a=min(ax2,−cy2−d_j), c=max(cy2,−ax2−d_i) and d=−a−c; these are the previously proved physical membership and Monge formulas. In particular this result does not assert a witness outside the actual zero-sum plane.

## 2. Fixed payments and classification of collisions

Pay every low or neutral debt by A_i and every high debt by B_j, in K_f2. The assigned pair cells are all valid; no duplicate debt source or duplicate debt sink occurs because groups are split into adjacent edges. Classify equal chosen cells:

* Two A payments have distinct source roots i,i'. If they were F0 comparable, along the decreasing direction their p^X ranks strictly differ (both in X), and along the increasing direction their q^L ranks strictly differ (both in L). Thus equal A cells force ordinary comparability. In its forward orientation the earlier source has s=3,e=1 and the later has s=2,e=2, since both sources have ordinary successors. The later root is an actual middle root on a 3-chain. Dually two B payments with equal cell have ordinary-comparable distinct sinks, the earlier a middle root (s=e=2), the later e=3,s=1.

* A low A_i and a high B_r cannot collide. The first has d_i<df<d_r; ordinary i→r is impossible since d decreases on ordinary edges, and ordinary r→i is impossible by Y→X prohibition. They are F0 comparable. Both are in L and U; for i preceding r in increasing d, q_i^L>q_r^L≥q_r^Y, because a whole increasing Y witness from high r lies in L. For r preceding i in decreasing d, p_r^U>p_i^U≥p_i^X, because a whole decreasing X witness from low i lies in U.

* Suppose neutral A_i for original debt i→j collides with high B_r. By the unused neutral option, B_r.p=A_i.p≤B_j.p and B_r.q=A_i.q≥B_j.q. The roots r,j differ, and d_r>df≥d_j. If F0 comparable, r preceding j decreasing d would give p_r^U>p_j^U; j preceding r increasing d would give q_j^Y>q_r^Y. Both contradict the displayed dominance. Hence r ordinarily precedes j (the reverse is impossible by d order). As r,j are both sinks, r must be a middle root and j an ordinary rank-three bottom root. In particular there is a real three-chain starting at r's original debt predecessor and ending at j.

These exhaust all collisions. Each all-A or all-B collision class has at most two members, since its representatives are pairwise ordinarily comparable and all source/sink stock subsets have height at most two. If a class contains both types, each high B representative in it must be a middle root by the last case, and all middle roots form a single F0 chain; therefore at most one B payment lies in that class. Thus multiplicity is at most 3. For any slot with m assigned debts, charge its m−1 excess: one charge to the later middle source if it has two A assignments; one to the earlier middle sink if it has two B assignments; one to its unique high middle sink if mixed. A middle root can receive at most one source charge and at most one sink charge over all slots (each root is source/sink of at most one adjacent debt). In particular total overcount O is at most 2|{e=s=2}|. This is a genuine global reduction of all fixed-payment collisions to actual maximal three-chains, including nonmaximum double-code debt types.

Since every occupied K_f2 slot pays one distinct debt, a sufficient original-count criterion is

    O ≤ |K_f3| + (|D_12|−#distinct full rank codes).

This follows directly from V=|D_12|+|K_f2|+|K_f3|; the right-hand extra capacity need not be matched to particular debts for the scalar count. The universal inequality above is not yet proved. A simpler sufficient subclass is |K_f3|≥2|{e=s=2}|. We do not assert that all middle roots fit into K_f3, or that the default K_f2 payments are collision-free.

## 3. Deterministic positive/negative controls

The first replay samples actual integer zero-sum stocks and compares every chosen cell's collision type. Among 603 nested height-three stocks it finds 10 collisions, all multiplicity two (6 low/neutral A-A, 2 high/high B-B, 2 high/neutral mixed). The result retains one full actual stock for each type. These are genuine witnesses that fixed rank compression is not itself an injective solution.

The second replay tests a more flexible, still conjectural sufficient decomposition: choose one slot in K_f2 for each non-single original full-code group, allowing the union of physical pair rectangles of every ordinary pair in that group; for every triple-code group reserve a second slot in K_f3, using any eligible pair rectangle (only the outer pair can necessarily fit the narrower arc). Each rectangle is computed from actual physical a/c cuts, not merely K membership. Exact bipartite augmenting matching separately on these families succeeds for all 2483 sampled actual nested stocks (48 triple groups). The combined two-arc full rectangle matching also succeeds on every case. This is computational evidence only, not a universal Hall proof.

Dependencies: exact critical rank permutation e14256aadbcb0838ec35ab0be9693c222939d3dd84a00bcf8f54d4ff0efb1e56; exact plane meet/rank adjacent d0a0f462b9224bed6b089a15c6f4d14abaaf8bff80ddceee654cddc6878db115; compatible-chain membership cc1a5a4bf3eddb090409bac9fcacb26b475a45cd9c57ede157f4b4d90825e236. Neither general g3 nor unrestricted ES is claimed.
