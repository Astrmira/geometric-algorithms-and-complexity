# A4: weighted hard-edge forest necessity and the 14-macro uniform obstruction

## Scope
This theorem concerns the sufficient microclone recipes established in the earlier ordinary, one-end tangent, target-shadow, and hierarchical forest packets. Not a bound on all physical stocks or on arbitrary future mechanisms. With equal macro weights, no stock of at most fourteen macro sites using these modes and the required full same-cluster witnesses can attain a limiting budget below 3/14. In particular it cannot improve the known unrestricted upper 16/75. This holds independently of macro geometry and common tangent assignments; unequal weights or a larger uniform stock are not excluded.

## 1. Weighted hard-pair graph
Fix finite macro geometry and positive weights w_i, with true downward containing-pair minima c_ij. Let b be a proposed limiting budget (ignore the additive one-clone/m term, as the recipes take m→∞). Define the undirected hard graph by edges
    c_ij−max(w_i,w_j)>b.                         (1)
For every valid ordinary/full, one-end tangent, target-shadow, hierarchical forest-special recipe at budget b, this graph is a subgraph of the prescribed special-role forest and therefore acyclic.

Indeed a full cap fee is at least c_ij. An ordinary or non-through tangent at i isolates at most one i clone and charges all other declared macro groups, including j. Its underlying macro cap has weight no greater than w_i plus the charged full mass, so its limiting fee is ≥c_ij−w_i. The converse endpoint is analogous. Neither can serve a hard pair.

For shadow tangent at j with anchor a distinct from j,k and intended partner k, the macro gradient lies on equality of j,a, target j is the boundary endpoint, and the charged full set M includes k but excludes a,j. All undeclared outsiders are strictly above. In the non-through variant k lies strictly below. Slightly perturb the gradient to put a strictly above the plane through j while preserving the strict comparisons. This is possible since a,j have distinct projections, and every originally declared paid macro may still be charged regardless of its sign after perturbation. In the through-other variant k lies on the plane as well; perturb along the line of j,k equality in the sign direction excluding a, possible by the stipulated direction independence. Thus in both variants there exists a **macro** cap containing j,k of mass ≤w_j+w(M), and
    shadowFee=w(M)+w_a/2 ≥c_jk−w_j+w_a/2.
It cannot cover a hard pair. The shadow's gain is common-line/witness compatibility relative to an already committed anchor, not an improvement of the unconstrained single-end paid minimum.

Only the special edge itself remains: i→j serves its designated parent-child pair. By the role-forest hypothesis such edges form a forest. Thus every hard edge (1) is in that forest, proving acyclicity, and in particular #hard≤N−1.

For any special mode, even if its source i has parent a, its full paid mass is at least c_ij−w_i−w_j. Indeed if nonroot source, the limiting macro gradient ties i,j,a, the parent direction P_a−P_i is independent of P_j−P_i, and all undeclared outsiders are strictly above. Perturb along the i,j equality line to exclude parent a, retaining all strict outsider comparisons; other declared paid macros can still be charged fully. This yields a macro cap of mass ≤w_i+w_j+w(M). If root source the ordinary macro witness already gives this inequality. The special fee includes at least w(M)+w_i/2, even with a fully excluded aligned root-parent. Hence a necessary condition on each pair for any proposed recipe from these modes is
    c_ij−w_i−w_j+min(w_i,w_j)/2 ≤ b,
the ordinary/tangent/shadow modes obeying stronger inequalities. No projected genericity beyond the validity conditions of each relevant mode is required.

## 2. Uniform weights and two known graph bounds
Let N macro weights be 1/N, and u=Nb be the limiting budget in whole-label units. The required full same-cluster cap condition implies u≥1. Write D_ij=N c_ij (integer). For h≤u<h+1 with h an integer a hard pair has D_ij≥h+2. Its special fee must be at least h+1/2 units: at least h full other label weights must be charged in addition to half source, even if a tied grandparent is entirely excluded. Since all hard pairs are in a forest,
    #{pairs with D_ij≥h+2}≤N−1;
    if such a pair exists, u≥h+1/2.             (2)

Use two known downward shallow-pair bounds, valid after strictification and generic perturbation even for arbitrary projected/space degeneracy:
- F2≤3N−6 for N≥3, F2 counts pairs of cap size ≤2. Quick proof from T2380 §1: for h_e lower-exposed sites, the projected lower triangulation has 3h_e−H−3 edges (projected hull H≥3). Every other two-label isolating cap is a hidden p plus one exposed label whose deletion exposes p; p has at most three such partners, because any triangle certifying p's nonexposure must contain all such partners. Thus F2≤3h_e−H−3+3(N−h_e)≤3N−6. The nongeneric extension follows by selecting a finite collection of witnessing caps, strictly separating their traces and perturbing coordinates generically without changing these traces.
- F3≤6N−18 for N≥4, exact downward theorem in T2380, archive directory dot-research/abc/2026-12-30-T2380-a4-downward-three-label-cap-pair-inventory-bound, proof.md. This includes arbitrary heights, degeneracies, and small n.

## 3. Exclusion of every uniform stock of N≤14 below 3/14
Case 1: u<2. We have u≥1, so by (2) and F2,
    N(N−1)/2−(3N−6)≤N−1
when N≥3. Equivalently (N−2)(N−7)≤0, hence N≤7. For N=5,6,7, F2<total pairs, so some hard pair exists, u≥3/2. Thus b≥(3/2)/7=3/14. For N≤4, same-cluster budget u≥1 directly yields b≥1/4.

Case 2: 2≤u<3. Use F3 for N≥4:
    N(N−1)/2−(6N−18)≤N−1,
or N²−15N+38≤0, hence integer N≤11 (already fails at N=12 and every larger N). For N=10,11, F3<total pairs, so some hard pair exists, u≥5/2, giving b≥(5/2)/11=5/22>3/14. For N≤9, u≥2 directly gives b≥2/9>3/14.

Case 3: u≥3. If N≤14, b=u/N≥3/14.

All cases give b≥3/14; the exact comparison 3/14>16/75 follows from 225>224. Thus no search for a better uniform recipe of these kinds on up to fourteen macro sites can surpass the 16/75 external benchmark. Weighted macro stocks, more than fourteen macros, a new kind of within-cluster cap budget, or new special mechanisms with nonforest roles are not excluded. In particular this does not claim that actual unrestricted delta_down≥3/14.

## 4. Exact controls
The replay checks integer inequalities for h=1,2 and N=3..100, exact comparison constants, and reconstructs containing-pair depths of the prior physical 13- and 14-site integer stocks using every triple plane and all subsets of its tied labels. The 13-site stock has 20 true hard pairs at u=2.5 (depth≥4) and a genuine hard cycle 3,2,1,8,3. The 14-site stock has 27 hard pairs at the same budget and cycle 2,1,0,3,2. Both exceed N−1. These are actual geometric controls, not necessary for the analytic exclusion.

Positive weighted contrast: use the real 28-site paraboloid stock from the X28 136/635 verified certificate and its exact weight numerators/12700. Since all macros are strictly exposed below, the exact containing-pair minima equal the through minima by the earlier interpolation theorem. For each pair enumerate every rational tie-line slope interval, count its exact weighted paid set, and take the minimum. At budget 2720/12700 the hard graph has exactly one edge, (18,23), with c=3340/12700 and theoretical best one-end fee 2860/12700. The least half-source lower bound 2670/12700 is below budget, consistent with the already verified special source 23→target18. Thus the weighted forest condition genuinely distinguishes this successful weighted certificate from the infeasible uniform attempts, though it alone is insufficient for feasibility.

Exact controls: 650 triples, 6864 physical cap-score signs for the two uniform stocks; 10,206 through-line cells, 265,356 weighted score signs on X28, 7912 exact assertions.
