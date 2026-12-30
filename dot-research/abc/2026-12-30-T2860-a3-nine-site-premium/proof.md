# A3 convex residual premium above sqrt(2), even when every optimal edge is individually admissible

## 1. Exact finite statement

In the same all-ordered strict Euclidean navigation length model of main R19CL (chapter 19-length.tex), there exists a strictly convex nine-site integer stock with
       (C-W0)/(U-W0) > 1.4213 > sqrt(2).
Moreover every edge of its displayed unrestricted optimum is individually admissible in the main chapter's precise sense: a chord uv satisfies min(|ut|,|vt|)<|xt| for every ordered x,t on opposite open sides of the chord. Thus restricting the unrestricted problem to individually extendable chords does not remove this gap; each displayed optimal chord can coexist with the forced edges separately, yet their crossing produces a substantial extra plane price.

The strongest stock has exactly one nearest-distance tie. Four explicit all-pair-distance-distinct perturbations, each also strictly convex with unique nearest neighbors, satisfy a residual ratio >1.284. This separates the role of the beneficial tie from the existence of a substantial generic price. Neither result asserts a global sharp constant.

## 2. Explicit strongest stock and exact optimum formula

Cyclic labels 0,...,8 are assigned to
 0=(22000,27000)
 1=(-34011,48912)
 2=(-87822,36348)
 3=(-87825,36347)
 4=(-114004,-23265)
 5=(-117144,-34872)
 6=(-53000,-46000)
 7=(21000,-47000)
 8=(81474,-2103).

The forced union is F={01,12,23,45,56,07,67,08}. The only repeated pair distance is |07|=|67| (their squared value is 5,477,000,000); both are forced as the two nearest neighbors of site 7. All cyclic ascending triple determinants are strictly positive. After F, the exact unpaid rows and their complete residual options are:
 2->6: 24,25,26,27
 3->4: 34,35,36
 3->5: 34,35,36
 4->0: 04,14,24,34,46,47,48
 4->1: 04,14,24,34,46
 4->2: 14,24,34
 4->3: 14,24,34
 4->7: 04,14,24,46,47,48
 4->8: 04,14,24,34,46,47,48
 6->1: 06,16,26,36
The replay derives this table directly from actual distances, rather than trusting a hand-entered incidence matrix.

The exact optima from the independent finite certificate are
 U-W0=|24|+|36|
      =sqrt(4,239,206,893)+sqrt(7,993,809,034),
 C-W0=|26|+|34|+|46|
      =sqrt(7,993,764,788)+sqrt(4,238,930,585)+sqrt(4,238,368,241).
The ratio is approximately 1.4213145309, and the strict lower bound 1.4213 is certified by integer square-root intervals rather than floating arithmetic. The two unrestricted chords 24 and 36 cross, and both pass the complete admissibility test. The three plane chords 26,34,46 have no crossing with one another or F. Each complete graph is independently checked on every one of the 72 ordered rows.

The exact lower-bound certificate works as follows. There are only fourteen nonforced edges that pay any unpaid row for this stock. Since all lengths are positive, any optimal graph can discard every other nonforced edge; these discarded edges cannot be necessary for any row once F is present. Enumerate inclusion/exclusion of those fourteen edges. At a branch, if the sum of included edges' exact lower length bounds is already above the exhibited plane solution's exact upper bound, every extension is too expensive for either optimum and can be discarded. Otherwise examine the complete row cover and its proper crossing test. For every successful unrestricted mask, its exact lower cost exceeds the displayed unrestricted upper cost, or its multiset of squared edge lengths is exactly that of the displayed witness; similarly for every successful plane mask and the plane witness. The successful equal-cost masks are unique in this bank. All length intervals use floor integer square roots at a common scale 10^18, with a one-unit outward increment unless the root is integral. The final rational inequality C_lower*10000 > U_upper*14213 verifies the threshold. This is an auditable finite geometric proof, not a heuristic report from numerical optimization.

## 3. Tie-free perturbations and a smaller independent integer witness

Starting from the strongest stock, change only the seventh label's position (label 7) by one of (+1,0),(-1,0),(0,+1),(0,-1). Each resulting stock remains strictly convex with all 36 pair distances distinct and every nearest neighbor unique. The forced union loses exactly one of 07 or 67, depending on the direction; call the lost edge h. The complete independent certificate finds the optimum residual choices
 U-W0 = |h|+|24|+|36|,
 C-W0 = |h|+|26|+|34|+|46|.
In all four cases the unrestricted optimum consists solely of individually admissible chords. Their ratios are between 1.2848719 and 1.2848733; each has exact certified lower ratio >1.284. Thus the tie-free conclusion is verified on literal integer coordinates, not merely by transferring the forced set across a nearest tie.

A second independent much smaller coordinate stock is also supplied:
 (22,27),(-49,44),(-83,37),(-85,36),(-111,-22),(-113,-32),(-53,-46),(21,-47),(145,-16).
Its forced union is {01,12,23,45,56,07,67,78}; the exact unrestricted residual is 24,36 (both admissible), and the exact plane residual is 34,36,46. Its ratio >1.397 is likewise exactly certified. This bank uses a different optimal plane chord set than the strongest example.

## 4. Replay scope and limitations

The standalone BigInt replay independently derives all nearest ties, forced edges, actual unpaid rows, all useful residual edges and their complete admissibility tests, and exhausts or safely cost-prunes all useful-edge choices. For the six independent actual stocks it checks 216 pair distances, 504 triple orientations, 54 nearest rows, 432 all-ordered rows to derive the residual tables, 1,716 admissibility tests, 21,334 subset nodes, 8,449 safe cost-pruned branches, 13 affordable successful unrestricted masks and six affordable successful plane masks. Both complete witnesses on all six stocks contribute 864 further full row checks. The data record includes the precise nearest choices and all true unpaid-row option lists. No claim is made that the discarded expensive masks are infeasible; they are irrelevant by positive edge costs.

This falsifies the natural conjecture that one can uncross an individually admissible unrestricted optimizer without increasing length. It does not establish any sharp universal bound beyond the main 41.64 upper, and it does not equate the tie-free and tied worst-case premiums.
