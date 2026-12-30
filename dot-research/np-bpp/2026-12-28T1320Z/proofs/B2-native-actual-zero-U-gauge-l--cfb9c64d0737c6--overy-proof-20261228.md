# Zero-U gauge acquisition by actual pair-corner witness branching on local LP laws

2026-12-28 C7. Follows derivative-neighborhood LP and pair-inversion gauge bound. A measured EXPLICIT zero-corner certificate search: failure of zero-U gauge on a current optimal law yields actual pair-corner zero disjunction that any zero-U law/gauge must hit; branch with exact local LP. True exact target Dirac always survives one branch, finite generic search but no small depth/size guarantee. Uses standard LP, signed graph consistency and earlier threshold certificate, not a novel generic solver. No raw control.

## 1. Fixed actual chart, derivative bounds, real LPs with zero corner constraints

Verified target-preserving/existence-safe actual affine odd chart on d independent bits b, all original rows odd, F(b)=Q3 count3 actual physical rows, W=N/3+2Q3/3, any chart word exact iff F=0. Actual derivative-neighborhood LP (full overlaps or component-wise internal overlap plus common unary) has explicit finite local laws on measured scopes. Objective sum true original row indicators (nonnegative). For each interacting pair ij (contained together in any actual row scope), local pair law consistent across its owning neighborhoods; let its four corner masses

    mu_{ij}^{xy}=Pr_local[b_i=x,b_j=y], x,y∈{0,1}.

Earlier verified nonnegative derivative bounds lambda^+_ij≥max(0,max D_ijF), lambda^-_ij≥max(0,−min D_ijF), exact or conservative, FIXED across this search on same original chart (not recomputed by target pins). In terms of corner masses the previous inversion coefficients are exactly

    A_ij=min(mu^{01},mu^{10}),    B_ij=min(mu^{00},mu^{11}),

because A=min(p_i,p_j)−q, B=q−max(0,p_i+p_j−1), q=mu11. The explicit nonnegative gauge bound

    U_mu(g) = sum_ij [lambda^+_ij A_ij if g_i=g_j,
                      lambda^-_ij B_ij if g_i≠g_j].

For any feasible law with objective L, prior threshold identity and derivative bound give actual gauge-threshold candidate Q3≤L+U_mu(g) (use same local pseudoexpectation; mapping by gauge bijective). In particular zero law value L=0 and zero U ⇒ physically verified exact word. No generic existence of such favorable pseudo-law from arbitrary LP optimizer; actual exact Dirac targets are one special case, with A=B=0 for every pair.

A ZERO-CORNER CONSTRAINT is requirement mu_ij^{xy}=0 for a specific actual pair and corner, a linear equation on any containing neighborhood's actual marginal (consistency makes choice irrelevant). It corresponds to a 2CNF clause forbidding that actual bit pattern; any actual word avoiding corner yields Dirac laws satisfying this constraint. Keep search branches as sets C of imposed zero-corner constraints on the SAME original chart. No rechart or hidden parity constraint loss. For each C solve exact rational local LP under these extra linear equalities. If infeasible, or min objective L_C>0, no actual exact target satisfying those branch corner restrictions (Dirac would give feasible cost0). If L_C=0 choose any exact optimal law mu. Because energies nonnegative cannot get negative optimum. Local scope/table cost measured as previous LP. Global original objective and derivative bounds unchanged by these LP-only restrictions.

## 2. Witnesses when current law has no zero gauge

For each actual pair define its two nonnegative relative-gauge costs c_same=lambda^+ A and c_diff=lambda^- B. A zero gauge exists iff every edge has at least one cost zero, and the signed graph of edges with EXACTLY one zero relative phase is consistent. Edges both zero unrestricted. Use exact rational comparisons and BFS/sign DSU (all costs explicit). If consistent, choose zero gauge and threshold; L_C=0 gives actual exact target. No further branching.

If zero gauge impossible, one of following certificate types yields a nonempty set T of actual pair corners, ALL with strictly positive mass in the CURRENT law, such that every alternative law with some zero U must make at least one corner in T zero. No derivative recalculation, no target guess.

**Type A: pair both relative costs positive.** Some ij has c_same>0 and c_diff>0. Thus lambda^+,lambda^->0 and A,B>0. Consequently all four corner masses mu01,mu10,mu00,mu11 strictly positive. A law with some zero gauge must make one of the two relative costs zero; corresponding lambda fixed positive, so min of its two relevant corners must zero. Therefore at least one of four actual corners zero. T these four corners.

**Type B: inconsistent signed cycle of required relative phases.** Every pair has some zero cost but the graph of edges with only one zero has contradictory cycle C_cycle. Choose simple contradictory cycle (spanning tree + inconsistent edge), length ell≤d. For each edge e, consider its **currently disallowed** relative gauge phase (strictly positive cost; other phase zero). For each e collect two corners determining that disallowed cost:
* if same gauge bits disallowed, c_same>0 ⇒ lambda^+>0, mu01,mu10 both strictly positive; add these two.
* if opposite gauge bits disallowed, c_diff>0 ⇒ lambda^->0, mu00,mu11 both strictly positive; add these two.

T union of corners of all cycle edges, size≤2ell. Any future zero-U law/gauge must choose at least one relative phase on the cycle that is currently disallowed: otherwise would satisfy all existing contradictory sign requirements simultaneously. To make that phase's cost zero, fixed lambda for it is positive, so at least one of its two relevant actual corner masses must vanish. Thus T necessary hit. This is independent of which gauge or new LP law chosen, not preserving current zero relations as arbitrary pins.

All corners in either T strictly positive under current law, so none already imposed zero in C (the law satisfies C). Branch adding one corner constraint from T. Rank of chart not assumed to change; progress is actual structural exclusion of a local profile that current law uses.

## 3. Measured bounded acquisition and exact search correctness

At each node solve exact LP with current C; infeasible/L_C>0 discard for exact targets satisfying C. Else test zero gauge:
* if passes, threshold and verify all original chart physical rows exactly count1, return global YES;
* else obtain T as above, branch on each corner in T, adding corresponding exact zero marginal constraint.

True exact target b corresponds Dirac local laws with Q3=0, satisfies U=0 for any gauge (A=B=0 for deterministic pair). If b compatible with C, some branch choice in T preserves its Dirac (by witness necessity for any zero law). Thus every target covered along at least one child, not claiming each branch target-preserving. Exhaustive branch search with no budget cap is correct for original exact feasibility under chart coverage: every step adds new zero corner; at most 4·number_interacting_pairs per path, cannot continue if no new witness corner; actual exact found if target exists along surviving path. If all branches exhausted without exact found, no actual exact target (under target coverage). Runtime may be exponential; no tractability claim.

Important acceptance scope: threshold output from a branch's law may violate some of its imposed corner restrictions (e.g. forbidding equal corner in a local law need not be respected by common threshold in a chosen gauge). We do NOT assert exact target satisfying branch C from U0. Output still an original chart word with verified actual physical F=0, hence suffices for GLOBAL YES. Discarded branch infeasible/positive LP indeed has no compatible target, and if a compatible target exists somewhere its path survives to find some global exact word. This proof is for global exact decision/backfill, not using success as conditional pin or exact branch feasibility certificate. If one needs a target under external branch constraints, must additionally verify them or use a rounding scheme certified to preserve them; not assumed.

Measured cap k: stop at depth k if desired, search at most s_max^{O(k)} nodes, s_max≤max(4,2d), each exact local LP plus gauge consistency and actual threshold computation polynomial in explicit neighborhood table size (measured small scopes as before). If no YES and some depth-capped node unresolved, UNKNOWN not native NO. If no unresolved targets by exact exhaustive proof, can assert NO. Generic small k not claimed. This is a witness-directed alternative to arbitrary chart-coordinate pin branching; all branch changes linear local marginal constraints.

## 4. Explicit zero-corner/gauge certificate parameter and bounded completeness

Define an explicit gauge certificate of size k on this fixed chart to consist of:
* a set C* of at most k actual pair-corner zero constraints;
* a gauge g* such that for EACH interacting pair whose lambda for the chosen relative phase is STRICTLY positive, C* explicitly includes at least one of that phase's two relevant inversion corners (01/10 for same, 00/11 for opposite);
* there exists a cost0 feasible local law satisfying C*.

Then every such law has U_mu(g*)=0 directly, so certificate sufficient for exact global target. Conversely an actual exact target Dirac always yields some explicit certificate by choosing any gauge and for each strictly positive-curvature pair forbid one relevant corner absent from this deterministic pair pattern (at most one per pair, not necessarily small). No generic sparse certificate.

The bounded witness search of §3 is complete for existence of such explicit certificate≤k. Indeed maintain C⊆C* along a branch starting empty. Current LP cost0 feasible by witness law. If zero gauge success done. Otherwise:
* Type A both costs positive: g* chooses one relative phase with its fixed lambda positive; by definition C* contains a relevant corner of that phase, among four T and currently positive under chosen law, hence not already imposed.
* Type B contradictory cycle: g* must choose at least one currently disallowed edge phase, whose fixed lambda positive. Certificate C* includes a relevant corner from T, currently positive/not already imposed.

Thus at least one child keeps C_new⊆C*, strict count growth, reaches success with ≤|C*| constraints. Exhaustion at k proves no such explicit gauge certificate of size≤k (provided exact LP and all gauge tests complete), ONLY method/cap failure, not native NO unless all target-compatible paths exhausted. Algorithm may succeed earlier even without such sparse explicit certificate because some needed zero patterns implied by prior constraints or present naturally in chosen optimum law; this does not invalidate completeness direction. This parameter counts actual pair patterns, not physical edit budget, rank, treewidth, or number of variables fixed.

No generic small depth/gauge/LP neighborhood and no new raw stock. Standard signed graph and branch-search ideas credited. The strict earlier fair-000/111 control is a zero-U success at root if measured law acquired; we do not claim arbitrary optimiser returns it.
