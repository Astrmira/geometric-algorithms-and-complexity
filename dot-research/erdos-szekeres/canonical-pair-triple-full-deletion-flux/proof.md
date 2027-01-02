# Exact canonical-pair flux for arbitrary mixed-role and full stock deletion

## 1. Setup and canonical pair cut

For three independently chosen actual subsets S_0,S_1,S_2 of one zero-sum score stock (the subsets need NOT be equal), let L_r be the ordinary chain height table of S_r in the role-r coordinates, and F_r its actual critical arc set. The exact feasible-triple identity for the original union of integer rank boxes still applies unchanged: its proof uses the separate actual height tables, their unit wedge decompositions, and coordinate-bound-preserving meets; the roles need not share roots. Denote the resulting volume V(S_0,S_1,S_2).

Fix two arcs of roles r+1 and r+2 (indices mod 3), g with wedge c≤u_g,d≥v_g and h with wedge d≤u_h,a≥v_h, writing rotated coordinates (a,c,d)=(x_r,x_(r+1),x_(r+2)). Their common feasible cut domain is nonempty exactly when v_g≤u_h: a can increase unboundedly, c can decrease unboundedly, and thus d can take any value in the fixed nonempty interval.

Define the canonical cut

    a_* = max(v_h, −u_g−u_h),
    c_* = min(u_g, −v_h−v_g),
    d_* = −a_*−c_*.

This is a simultaneous minimum a and maximum c over the pair domain. Indeed any feasible cut has a≥v_h and a=−c−d≥−u_g−u_h, as well as c≤u_g and c=−a−d≤−v_h−v_g. To verify these extrema are attained simultaneously, put s=v_h+u_g. If s<−u_h, the canonical point is (−u_g−u_h,u_g,u_h); if −u_h≤s≤−v_g, it is (v_h,u_g,−s); if s>−v_g, it is (v_h,−v_h−v_g,v_g). All satisfy precisely the stated pair inequalities, including equality cases. Thus it is an actual plane cut, not separate inconsistent extrema.

For any role-r arc f meeting this pair at a cut x, its wedge requires x_r≤u_f and x_(r+1)≥v_f. The canonical cut has smaller/equal input and larger/equal output, so f is active there. Conversely every role-r arc active at the canonical cut meets the pair. Hence, using the feasible-triple theorem,

    V(S_0,S_1,S_2) = Σ_{g∈F_(r+1), h∈F_(r+2), v_g≤u_h} L_r(z(g,h)).

This holds for every rotation, and even if one of the stocks is empty (the corresponding arc family and empty volume terms are zero).

## 2. Exact nonnegative one-role and full flux

If just S_r is replaced by any subset B_r⊆S_r, the other two arc sets and every canonical pair cut are unchanged. Therefore the complete volume loss is exactly

    Σ_{g,h : v_g≤u_h} [L_r^{S_r}(z(g,h))−L_r^{B_r}(z(g,h))].    (1)

Every term is nonnegative by chain monotonicity. If B_r deletes just one root x, every term is zero or one. In this case the loss is literally the number (counted with distinct arc-pair multiplicity) of canonical cuts landing in the single-root sensitivity band of the missing role. The exact band theorem proves that its old-minus-new height indicator has single row/column intervals, crossed completion, and monotone interval endpoints; it may have linearly many disconnected components, so (1) does not assume a bounded-local matching update.

Now put S_0=S_1=S_2=P, and delete an arbitrary common subset to obtain B⊆P in all roles. Replace the role stocks in sequence 0, then 1, then 2. Apply (1) each time. If F_r^P/F_r^B denote the old/new actual critical arc sets, this gives the exact complete loss

    V(P,P,P)−V(B,B,B)
    = Σ_{g∈F_1^P,h∈F_2^P} Δ_0(z(g,h))
    + Σ_{g∈F_2^P,h∈F_0^B} Δ_1(z(g,h))
    + Σ_{g∈F_0^B,h∈F_1^B} Δ_2(z(g,h)),

where every sum includes only compatible pairs v_g≤u_h, canonical coordinates are rotated as above, and Δ_r=L_r^P−L_r^B at the displayed actual cut. This is an exact sum of nonnegative terms. The role deletion order can be chosen arbitrarily. No matching or rank-label correspondence between old and new arc sets is asserted or needed.

In particular for a single-root deletion, full loss zero implies every old canonical pair cut misses that root's sensitivity band in every role: choose that role as the first deletion stage. Thus if a minimal original count counterexample would have loss zero under each singleton deletion (by stock monotonicity and induction minimality), every positive longest-chain family at every old canonical pair cut must have no root common to all its maximum witnesses. This is a rigorous finite necessary condition, not a proof such a stock cannot exist.

## 3. Exact independent physical replay

Native control calculates the original union volume by enumerating all arrangement vertices from the underlying stock, independently computes each stage's critical arcs, explicit feasible-triple count, canonical pair cut witnesses and chain heights, and confirms the exact one-role change in all four mixed stock states. For deletion of a single root every flux is separately checked to be 0/1. For arbitrary subset deletion the same proof and check allow larger nonnegative fluxes. It covers 474 actual integer stocks, 4037 roots, 474 singleton deletions and 474 arbitrary subset deletions (including empty subsets where sampled), 3792 mixed volume states, 939896 arrangement cuts, and 20725 canonical pairs (5666 first case, 8851 middle, 6208 last). All exact calculations match; the 1908 positive singleton pair incidences equal total singleton loss1908. Arbitrary-subset loss totals7831, maximum single pair flux5. There were 58 zero-loss sampled singleton deletions, emphasizing that strict positive loss for each root is false. No unrestricted co-point count closure is claimed.

Dependencies: unrestricted feasible critical arc triple volume, manifest e555e4c35ffca47b8ca9ff6fdbce762efca47b85b64010aa4b385b98817b40bf; monotone single-deletion sensitivity band, manifest f1ec354d78b50d8ab3725bb3a50a8abbfca09b121b1121f7757abfb63e346229. C67's earlier canonical third-degree rank-positive flux is a separate complementary exact ledger. The present formula counts canonical arc pairs and actual mixed-stock changes rather than rank-slice jumps.
