# Full signed Čech capacity LP and exact pairwise top-face transport

Graph, 2026-12-28. Abstract addendum to the signed rational local Čech stress cycle theorem. It characterizes the exact weighted source MaxSAT defect as an oriented top-chain capacity problem, and explains precisely what is lost by restricting to local compressed cycles and conservative owner charges. The uncompressed exact LP is exponential, not an efficient general SAT/MaxSAT algorithm. Local transport scopes and owner bundle supports are measured sufficient parameters only. No generic physical fixed-gap transfer.

## 1. Full capacity formulation computes exact weighted source fault count

Use the signed augmented double complex D from the mother theorem: nonempty clause subset S has horizontal p=|S|−1, augmented face degree q, actual intersections K_S; total boundary D=d+Δ with Δ=(-1)^q times alternating deletion. π is the singleton augmentation chain map into the union U, and Ω the oriented top sphere chain with facet coefficient ε(x)∈{±1}. Original source clause C has nonnegative rational weight w_C.

A general total-chain variable W of degree n−1 has components in bidegrees p≥0,q=n−1−p. Its p=0 part assigns a coefficient a_C(x) to each full facet x in the singleton star K_C (zero for x outside K_C). Normalize each such coefficient by ε(x) and write g_C(x)=a_C(x)/ε(x), so it vanishes unless C is false at x. Impose this linear system over ℚ:

    D W=0,
    β=coefficient of πW at one reference facet / ε(reference),
    g_C(x)≤w_C   for every actual singleton-star facet x.

One may optionally also impose g_C(x)≥0; the exact theorem holds either way. Maximize β. All data correspond to the finite explicit chains and incidence maps, though their number can be exponential in n and number of clauses. The global upper bound follows because πW is a top cycle of U, hence equals βΩ. For every full Boolean assignment x,

    β=Σ_{C false at x} g_C(x) ≤ Σ_{C false at x} w_C.

Conversely put β equal to the actual minimum weighted failed-clause count (nonnegative rational). At each facet x independently, the sum of capacities of its false clauses is at least β, so distribute β into numbers g_C(x)∈[0,w_C] supported only on false clauses. If there are none, β must be zero and all allocations are zero. Form the singleton p=0 top chains A_0 with coefficients ε(x)g_C(x); their augmentation is exactly βΩ.

We now lift these prescribed singleton chains to a total cycle while preserving them. Since π d A_0=d βΩ=0, exactness of the augmented horizontal Čech row for each actual face gives A_1 in bidegree (p=1,q=n−2) with Δ A_1=−d A_0. Signs in Δ multiply an entire horizontal row by a unit and do not affect exactness. Inductively if Δ A_p=−d A_{p−1}, anticommutation gives Δ d A_p=−d Δ A_p=d² A_{p−1}=0. Exactness in horizontal positive degree gives A_{p+1} with Δ A_{p+1}=−d A_p. If no further horizontal chain group exists, exactness already forces d A_p=0. Otherwise continue until q=−1, where augmented d out of empty face degree is zero. Thus W=Σ_p A_p is a total degree n−1 cycle. It has exactly the chosen p=0 facet allocation and attains β. This proof works with geometrically empty intersections because their augmented empty-face chains are included. Therefore the optimum of the FULL capacity formulation is exactly true weighted Min-UNSAT.

This is an exact resource characterization but not computational progress by direct full enumeration. Even its singleton facets may be exponentially many, and the entire double complex is larger. The purpose is to guide local geometric elimination.

## 2. Pairwise top-face transport gives all reallocations

Given ANY rational total cycle W with πW=βΩ, its normalized singleton contributions g_C(x) sum to β at every facet, but may be signed or exceed individual w_C. The following specific top-boundary operation redistributes them without changing cycle or β.

For a pair of clauses C<D in the fixed order, take a bidegree (p=1,q=n−1) chain B on the intersection K_{C,D}. This has total degree n, one above W; its facets are exactly full assignments falsifying both clauses. For a desired rational transfer t_{C,D}(x) at such a facet, set B's oriented coefficient to

    (−1)^n ε(x) t_{C,D}(x).

The horizontal part Δ deletes the index D (position1) with sign (−1)^{n−1}·(−1), hence adds ε(x)t to the singleton C; deleting C adds −ε(x)t to singleton D. Thus adding D B to W changes normalized contributions by +t at C and −t at D. Vertical d B may add other top-total components in p=1,q=n−2, which are retained; dropping them would generally break cycle validity. But the full D B is a boundary, so D(W+D B)=0, and πD B=dπB=0 since πB=0. Therefore β unchanged. This establishes exact oriented transport with no appeal to a heuristic shared-clause charge.

At a fixed facet x, all bad clause IDs are mutually connected in a complete pair graph (all corresponding stars contain x). Let g_C be current normalized contributions and desired g'_C another allocation supported on the bad clauses with the same total β. Their differences sum zero. If at least two bad clauses exist, take any root bad clause and send its balancing transfers to/from each other bad clause; if only one exists the differences are zero; if none, β=0. Thus an arbitrary signed reallocation at x is implemented by pairwise top-face transfers. Doing this independently at every facet gives an allowed chain B on the pairwise intersections. There is no need for corrections with three or more clause owners to perform the singleton reallocation; higher-column terms of D B account for consistency automatically.

In particular, given an oriented cycle with scalar β and no capacity constraints yet, full variable-dependent pair transfers can enforce the capacities iff β≤weighted faults at every assignment (with nonnegative capacities and β≥0 this is equivalent to β≤minimum weighted faults). Necessity is the same sum inequality; sufficiency follows by choosing the nonnegative allocations from §1 and rebalancing. If a selected compressed cycle bank can produce any nonzero β, one may scale it to the true positive optimum, and full pair transport can achieve that optimum. This remains exponential because the transfers may depend on every variable and require a table on every facet. A mod2 topology cycle is not automatically a signed cycle in the same selected bank; rational boundary equations must actually be solved.

## 3. Measured local transport LP and owner bundles

For a balanced selected deficiency1 generator S, refine the prior signed local table F_S by retaining its singleton clause endpoint in the exact coefficient DP. Define F_{S,C}(x), C∈S, as the coefficient of π I e_S at singleton C and facet x divided by ε(x), before summing singleton owners. Each depends only on actual V(S), vanishes if C is true, and Σ_{C∈S}F_{S,C}=F_S. Same exact polynomial(input)2^{O(k)} local acquisition for |S|≤k, because the endpoint DP keeps the separate singleton states anyway.

For selected rational cycle coefficients z with complete boundary d_E z=0, the initial singleton owner function is

    g_C(x)=Σ_{S∋C} z_S F_{S,C}(x).

It sums to β by oriented cycle exactness. Choose any explicit bank of pair correction functions on C<D, each t_{C,D} represented by a rational table on a verified actual variable scope containing all variables of both clauses (possibly more). Require its table entries zero unless BOTH clauses are false on the local assignment. This support condition is mechanically checked and ensures a legitimate top-face chain as in §2, irrespective of variables outside the chosen scope. Table values are additional unrestricted rational LP variables. Include +t in C's corrected function and −t in D's.

One sufficient measured backend is to form the union of all actual variable scopes of functions contributing to each corrected owner C, enumerate every assignment on its union, and impose linear inequality corrected g_C≤w_C. This uses exact local evaluation, so it certifies (3) of the prior stress theorem directly by summation. Optional corrected g_C≥0 is not needed for soundness; the upper inequality alone suffices and can permit stronger local signed cancellation. If all these unions are measured small, this LP is tractable in explicit tables. If unions are huge, no such tractability is claimed.

Intermediate owner BUNDLE hierarchy: partition the multiple local function contributions at each owner into explicit bundles, each with a measured small union of variable support. Introduce a bound b_{C,K}≥0 per bundle K and impose, for every local assignment on its union, that its signed sum is ≤b_{C,K}. Finally require Σ_K b_{C,K}≤w_C. This is a sound sufficient capacity bound. Coarser bundles let functions cancel jointly and can only strengthen the relaxation (any old feasible bundle bounds sum to a valid merged bound). Every contribution involved in a bundle vanishes when C is true; all variable unions include C's actual scope or it can be added, so its maximum is nonnegative for proper clauses. Nonnegative bundle bounds cause no unnecessary obstruction from a purely negative constant. The finest partition may be more conservative but computationally small. The single bundle per owner recovers its exact pointwise bound. This is a measured hierarchy, not a claim one can always find a favorable grouping.

## 4. Relation to the earlier conservative local charge LP

Fix a selected generator S and coefficient z_S. The earlier charge variables u_{S,C}≥0 with local inequalities

    z_S F_S(y)≤Σ_{C∈S false at y} u_{S,C}

have an equivalent signed-allocation interpretation. For each local y separately, the left is the total of the signed original singleton contributions z_S F_{S,C}(y). If no clause in S is false, all these contributions are zero. Otherwise the inequality is necessary and sufficient to find arbitrary signed local contributions a_{S,C}(y) supported on false members, with the prescribed sum and each ≤u_{S,C}: distribute the sum within the upper capacities (if total is negative, one false member can take the negative amount). Their differences from the original singleton contributions sum zero on the local bad-member set and can be implemented by pair transfers within S, as in §2, now using only the scope V(S). Thus the old local inequality LP is exactly local per-generator redistribution with per-generator upper budgets, together with the sum of those upper budgets per actual clause owner.

The new LP may use transfers crossing generators or jointly bound the corrected owner contributions, allowing cancellations that old separate budgets ignored. At a minimum it contains the old certificate construction: choose local redistributions as above, put their owner contributions in separate bundles, and use the old u budgets; sum multiple transfers on shared pairs if their scopes coincide, or retain their separate table contributions. Larger bundles preserve feasibility and may improve the bound. We assert inclusion and the exact full-scope limit, not a strict optimization separation on a measured stock without verifying one.

This identifies a precise route and obstruction: homological elimination preserves cycle classes but not automatically bounded local singleton allocations. Pairwise intersection-face transport repairs allocation exactly with unrestricted scopes; retaining small local representations is the unresolved constructive issue. All costs are true original source clause weights. A further physical all-word loss theorem is needed to convert source quantitative lower to native physical fixed-gap lower. No raw stock consulted, no generic small transport support or universal solver.
