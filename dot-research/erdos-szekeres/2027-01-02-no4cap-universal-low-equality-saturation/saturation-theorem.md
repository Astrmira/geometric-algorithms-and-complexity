# Universal low-equality saturation (actual no4cap stocks)

The new theorem is: if the legal heterogeneous stock has no four-point cap, and its points of costs one and two already have total weight D+1, then there are no other points. In particular, if the total weight of all points of costs at least three is at most 1/4, the full weighted inequality W<=D+1 holds, regardless of their number or costs. This is not a resolution for unrestricted high mass.

The analytic relabeling in proof.md reduces a hypothetical failure to one single high point of cost in {3,4,5}. Here is a complete finite certificate excluding it.

## Reduction and exact phase

All arguments of the previous single-cost-three theorem apply unchanged to a unique high point of any cost t in {3,4,5}: deleting it leaves low mass in units of 1/4 and ≤D+1. Since its own mass is positive but smaller than 1/4, a counterexample must have low mass exactly D+1. Full-stock low row saturation forces regular low mass D and tail low mass 1, with no high point in the tail. In a counterexample of minimum D among this class, the actual suffix restriction at every regular row yields strictly positive full prefix debt. Let d be the low mass prefix debt in eighths, h the number of high points seen. As previously proved, the low equality phase debt is always 0 or 2 and the full prefix is positive exactly when d+h>0 (the high mass is some positive number). Therefore the exact same transition rule from the single-cost-three package holds, independent of the actual selected high fee. At the top regular row a counterexample must have d=0,h=1.

Every complete regular row is an increasing tuple list (e−lambda,E−lambda,t). Each of its low members is produced by types(2), with offsets e∈[0,2], d∈[e,t]; it may have no other members or exactly one additional high member with t∈{3,4,5}, offset e∈[0,t], d∈[e,t], inserted at a distinct e offset. The independent generator gives 1008 states, 384 of which allow at least one phase transition. For pairs only those permitting at least one consecutive phase-state transition are needed, as any actual neighboring rows must meet that condition.

## Geometry checker changes

The exact local signotope/edge-state checker and proof from the single-cost-three package are unchanged except for the following necessary relaxations and new necessary constraint, both explicitly implemented:
- The omitted-earlier threshold changes from max selected prior row >=2 to >=4, since omitted points have row <0 and cost≤5, so e≤4. Such an omitted point cannot come later in x after selected row≥4 by the type-two inequality e_later>e_earlier. The omitted-later lower recurrence bound remains R−1 but can affect a selected point with E≤lambda+5 only when lambda+5≥R. The analogous initial-prefix incoming completeness cutoff is weakened from R−3 to R−5 (unused in the final generic replay). The minimum-singleton attainment test uses prior row>=4 instead of >=2. These changes can only weaken the previous bounds with enlarged fee alphabet.
- For every selected high point p in a regular row y, every earlier selected low point h satisfies e_h≤y+2, and if e_p=y then e_h≤y+1. This is the full actual-stock statement in proof.md §1; it uses uniqueness of the high point, not that a possible row-y+1 witness is within this selected window. It therefore holds for every partial or terminal consecutive row window containing p. No high point in the tail is allowed by low equality.

The checker still treats admitted local tables only as necessary, never claims actual realization of them.

## Independent finite reachability certificate

The verifier rebuilds all 5202 phase-compatible pair choices, retaining 1282 after exact necessary CSP. It independently confirms each of the 245 rejected triples with the generic window checker. It generates exactly the same four possible all-low mass-one tails from the terminal fee and singleton constraints as in the prior theorem. Each of the 46 listed terminal last-two-regular pairs is verified incompatible with all four tails, 184 checks, using a genuine complete terminal suffix but NOT assuming any genuine initial-prefix boundary.

The BFS uses last two row indices, low debt d and high count h as the finite memory. It has 80 starts including all phase-admissible row-zero choices; every conservative pair edge is considered, every known forbidden triple rejected, and every transition maintains the exact phase. Every reachable top-eligible state with d=0,h=1 (nonlast member d_offset<t, necessary because its cap rank≥2 and S≤D−2 in row D−1) must be on the certified terminal list. The complete graph has 605 reachable entries and 1147 traversed transitions, with no unverified terminal. Thus no actual counterexample can complete its low tail; all three single-high cost cases are eliminated simultaneously.

The analytic relabeling and this finite certificate together prove universal low equality saturation for arbitrary high costs. As a corollary, for any high-containing stock the low mass is at most D+3/4 by integrality. If its high mass≤1/4, the full result follows. In particular arbitrary two high points (fees≥3), and arbitrarily many sufficiently costly high points with total weight≤1/4, are covered. The full max3 case with unbounded cost-three population remains open.

Native independent analytic controls in verify-relabel.js: 49,997 GP samples, 8,302 actual no4cap stocks, 24,906 legal label tables, 11,896 regular unique-high points. All computed E_min/S_max bounds and re-labeled whole-stock pair/individual constraints pass. In these random controls the strongest required high fee happened to be three; this empirical observation is NOT asserted generally (the rigorous bound is five).
