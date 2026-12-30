# Cut-syndrome-width integration for acquired GF2 aggregate factors

2026-12-28 C7+NAV credit. Compact integration of NAV's earlier actual finite group cut-syndrome DP with C7's verified macro aggregate acquisition and original owner-local boundary-copy relaxation. Not a new general syndrome-width theorem. Key scoped improvement: large aggregate rank r does not by itself block the incidence-width solver when actual per-factor cuts have small measured syndrome intersection rank.

## 1. Delete copied incidences by exact quotient, no exponential local fold

Keep previous actual owner-factor partition/class reduction and complete local feasible macro boundary relation

    sum_{c∈J_B} h_c b_c ∈ A_B ⊆ H_B,

where H_B is a finite GF2 vector space, contribution columns h_c actual verified, acceptance set explicit, actual private witness routine for every accepted full pattern. This is the affine/primitive-period aggregate representation just acquired. If original group contributions are affine m_c(b)=g_c+h_c b, first subtract total offset sum_c g_c from A_B to obtain this homogeneous-column form. The hard feasible-menu method is used here, not a generic soft cost table.

Remove actual incidence edges E' as in the mother. For a factor B let D_B be its deleted boundary labels, R_B the retained. Deleted labels independently choose local copied bits. Let L_B=span{h_c:c∈D_B}, pi_B:H_B→H_B/L_B by Gaussian elimination, and define retained columns h'_c=pi_B h_c, acceptance A'_B=pi_B(A_B), remembering one original representative a∈A_B per accepted image.

Then a retained pattern is extendible through copied deletions iff

    sum_{c∈R_B} h'_c b_c ∈ A'_B.

Indeed the existence of deleted bit vector is exactly h_D beta=a−h_R b for some a∈A_B. Quotient equality is necessary/sufficient for this linear system. Thus deleted-bit existential projection acquired by polynomial linear algebra on actual columns and explicit acceptance list, independent of dim L_B. To reconstruct, take the original representative a of attained image, solve that linear system for deleted local bits, and call the verified full-pattern local witness routine. Constant offsets already accounted by first shift; virtual copy assignments are not new physical materials.

## 2. Actual cut-specific feasible partial syndrome lists

Fix a verified nice width-w decomposition of the retained factor-incidence graph, with each retained edge introduced exactly once. For any bag containing factor B, let S_B be the subset of B's retained incidences introduced in its processed subtree. This set is known from the chosen decomposition, not inferred from a hidden target. Define U_S=span{h'_c:c∈S_B}, U_T=span{h'_c:c∈R_B\S_B}. At this bag, any partial syndrome of B that can extend to its full accepted retained pattern must lie in

    L_{B,S} = U_S ∩ ( A'_B + U_T )
            = union_{a∈A'_B} [ U_S ∩ (a+U_T) ].                    (1)

Conversely any value in (1) is feasible in this single factor for some assignment of processed and unprocessed boundary bits (ignoring constraints imposed by other factors); this follows because each span consists exactly of sums over independent binary bits. This is merely a factor-local possible partial state list, not a global feasible separator menu.

Each intersection in (1) is empty or one affine coset of U_S∩U_T. To find it solve the actual linear equation u_S+u_T=a with u_S in U_S,u_T in U_T; if solvable, choose one u_S0 and add all vectors of intersection. Compute a basis of intersection by rank/kernel. Thus with measured cut dimension

    lambda_{B,S}=dim(U_S∩U_T),

the candidate list is explicitly enumerable in |A'_B| 2^lambda times polynomial input arithmetic, with coalescing of identical states. In affine single-syndrome case this is one coset of size at most 2^lambda. Large ambient group vectors represented explicitly by binary basis coordinates, not enumerated throughout their whole group.

## 3. Exact restricted incidence DP, backfill, payment

Use the previous monoid incidence TD states, except every active factor's partial sum must belong to its corresponding static list (1). Introduce shared phase as before, factor partial identity, at edge intro add its retained column times assigned bit, at join add the two child partial sums from disjoint introduced edge sets (all shared class phases agree), and factor forget require final syndrome in A'_B. Check membership in the correct parent list after each transition. The child lists may differ because their processed incidence sets differ; that is fully measured. Every globally feasible relaxation assignment gives partial sums in (1) at every bag, so no feasible solution pruned. Conversely no transition admits a new full solution: the usual exact partial-incidence DP invariant still holds and factor forget tests true final acceptance. Empty local list rejects as appropriate. Retained shared labels have one phase, and backtracking reconstructs actual retained patterns; use §1 to recover deleted local copies and then actual private witnesses.

Let Amax=max_B|A'_B| and lambda=max_{bag,B in bag} lambda_{B,S}. State domain of each active factor bounded by Amax 2^lambda, so runtime

    (max(2,Amax 2^lambda))^{O(w+1)} poly(input, actual witness output),

including list construction and all binary-coordinate Gaussian checks. For the previous primitive-period macro acquisition, Amax<=2^t (measured variation span dimension from that acquisition). Thus if t,lambda=O(log N) and w constant, polynomial, even when macro aggregate rank r much larger than log N. State computation depends on actual decomposition cuts, not abstract factor arity or assuming general code branchwidth. A different tree decomposition may have different measured lambda; no method here promises small lambda.

Final physical realization and owner payment are unchanged: actual original row cost w(B,c) charged only on a deleted incidence whose local copy mismatches global shared value, sum_all<=3N, true Q<=paid, legal trim D<=2paid. Fixed H,epsilon via prior fixed-minor edge partition gives fixed w and paid<=3N/t_partition. If all factor acceptance lists, cut ranks, and verified primitive/witness data satisfy polynomial conditions AFTER this measured deletion/decomposition, same hard exact-YES vs fixedgap promise solver. If rank or list bound fails, no efficient theorem claimed. No generic raw, width, near-cost-response, or NP guarantee.

NAV's earlier finite group cut-syndrome DP credited; this note only combines it with actual nested macro acquisition and deleted boundary copy/owner transport, no duplicate general DP theorem.
