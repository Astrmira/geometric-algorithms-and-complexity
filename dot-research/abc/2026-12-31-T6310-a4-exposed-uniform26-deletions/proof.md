# A4: all-exposed uniform macro threshold, and exact exclusion of the 26-label deletions of X28

## Scope
Combining the weighted hard-edge forest necessity from the preceding packet with the convex-position shallow through-pair counting bound narrows the uniform all-lower-exposed forest-recipe search considerably. The first macro size not rejected by these counting conditions for budget strictly below 16/75 is N=26. At that size exactly 25 hard pairs must form a spanning tree. We exactly check all 378 two-label deletions of the real X28 paraboloid stock: none satisfies this forest condition. This is an analytic recipe obstruction plus an exact fixed-stock deletion result, not an unrestricted impossibility theorem for 26 points or a change to delta_down.

## 1. Counting for all-exposed macros
Let N equally weighted strictly lower-exposed macros be used in the earlier full/tangent/shadow/special-forest recipe, with full same-cluster constraints and limiting budget b. Set u=Nb≥1, h=floor u, and F_{h+1} the number of pairs whose true minimum containing cap has at most h+1 macro labels.

If both endpoints are strictly lower exposed, their minimum closed containing cap weight equals their minimum through-cap weight: a minimum strict containing cap lowered onto its higher-score endpoint can have its gradient interpolated to a singleton exposing gradient for that endpoint, preserving strict exclusion of all outsiders, until the two scores tie. Thus true counted pairs are precisely those with a downward plane through both endpoints and no more than h−1 strictly other paid labels (after generic perturbation, ties other than the two endpoints may be avoided).

For generic convex-position points in R³ the two-sided shallow plane-pair count at depth j is at most 3(j+1)(N−j−2), for 2j≤N−4. Source: Edelsbrunner et al., *The Deepest Pairs of Points Are Not as Deep as Conjectured*, arXiv:2611.19600v1, §6.1 equation (10), https://arxiv.org/html/2611.19600v1#S6.SS1 . Strict lower exposure implies convex position, and one-sided downward shallow pairs are a subset of two-sided shallow pairs. For an initially nongeneric all-exposed stock, preserve all singleton and relevant finitely many containing-cap witnesses by strictifying their traces and perturbing to generic spatial/projected position. Thus for the range needed here,
    F_{h+1} ≤3h(N−h−1).
For b<16/75 and N≥5, h≤(N−2)/2, so the cited depth range holds. For N≤4 the full same-cluster budget already rules out b<16/75.

By the hard forest theorem, all pairs not in F_{h+1} require special role edges; there are at most N−1 and, if even one such pair exists, u≥h+1/2. Thus the explicit necessary conditions are:
- if no hard pair, 3h(N−h−1)≥N(N−1)/2 and b≥h/N;
- if at least one hard pair, 3h(N−h−1)≥(N−1)(N−2)/2 and b≥(h+1/2)/N.

These inequalities also recover the all-exposed asymptotic limiting obstruction b≥(1−1/√3)/2−o(1) for large uniform macro stock sizes, but our intended use is the sharp finite integer filtering.

## 2. The exact finite threshold
Enumerating integer h in the cited range with b<16/75 gives no candidate for N<26. The first candidate has N=26, h=5, u≥5.5, with 5.5/26=11/52<16/75. Indeed 825<832 by cross multiplication. At N=26+h data, F6≤3·5·(26−6)=300; there are 325 unordered pairs, so F6≥300 is forced by the N−1=25 special forest capacity. Hence F6=300, hard graph exactly 25 edges, and it must be a spanning tree (not merely any sparse graph). Any extra hard pair or any cycle immediately excludes the macro stock independently of common tangent choices.

For completeness the only surviving arithmetic candidate sizes through N=75 (necessary, not sufficient) are:
| N | h | smallest possible u in the necessary case |
|---:|---:|---:|
|26|5|5.5|
|40|8|8.5|
|54|11|11.5|
|59|12|12.5|
|61|13|13 (no-hard case)|
|68|14|14.5|
|73|15|15.5|
Exact integer comparisons 75h<16N and 75(2h+1)<32N and the two edge-count inequalities give the table. The arithmetic replay independently enumerates every N=5..75 and h satisfying 2h≤N−2.

## 3. X28 deletion theorem
Use the exact 28 actual planar integer coordinates from the X28 136/635 certificate (the original EGSW-derived X28 stock archived in main's experiment and independently verified), with paraboloid lift z=x²+y². In each 26-site substock obtained by deleting two distinct original labels, use unit macro weights 1/26. Every retained point is strictly lower exposed by its usual strict paraboloid support plane. We show that none of these 378 substocks has an acyclic hard graph at the potentially improving budget 11/52.

For each original pair i,j let d=P_j−P_i, D=||d||², dz=Z_j−Z_i. Gradients through both endpoints are
    g(t)=dz d/D + t(-d_y,d_x), t∈R.
For any other macro k with u=P_k−P_i, the sign of its residual relative to this plane is the sign of
    A+B t,
    A=(Z_k−Z_i)D−dz(d·u),
    B=D(d_y u_x−d_x u_y).
Use exact integer A,B coefficients and exact rational root sorting; in every open interval of these roots the strictly paid mask is constant. A permanently tied label is retained (closed cap count); at a root, tied labels all count, so a boundary cannot improve on both neighboring open intervals. For each pair save the complete collection of actual paid masks, not merely the masks minimal before deletion.

Deleting two unrelated labels does not change the line of through gradients or any remaining label's comparisons, so filter every saved mask by removing the deleted labels and take its minimum cardinality. This is exactly the paid through depth of the pair in the substock, since the original open intervals refine any merged intervals of the reduced stock. It equals containing-pair depth by lower exposure. A hard pair at h=5 has paid count≥5 (total count≥7).

All 378 deletion cases are enumerated. Histogram of their hard counts (#substocks):
    25:9, 26:18, 27:72, 28:81, 29:36, 30:36,
    31:72, 34:6, 35:3, 38:36, 39:6, 40:3.
Every hard depth is exactly 5 paid labels (the full stock has all pair minima≤5, and deletion cannot increase this). All cases above 25 are excluded by edge count. Precisely nine cases reach the necessary count 25: delete original label 0 together with one of labels 1,2,3,13,14,15,19,20,21 (zero-based). All nine have an actual four-cycle of hard edges, found by incrementally adding hard edges to an undirected spanning forest and storing the path that closes a cycle. In fact each of these nine hard graphs has five connected components, thus cycle rank four. Example deleting (0,1), the genuine hard cycle is 3→4→2→12→3, all labels in original indexing. The full list of cycles and all hard edges for every nine candidate cases are in data.json. This excludes every deletion as a candidate for the uniform all-exposed 26-macro forest recipe below 16/75, even though nine exactly attain the pair-count extremum F6=300. It says nothing against altering the geometry of the retained labels or other 26-site stocks.

## Exact replay and limits
The native BigInt interval replay computes 10206 original paid masks across pair slope intervals, checks all 122850 retained pairs across 378 substocks, and records the integer arithmetic screening of N≤75 along with the full deletion table and cycle witnesses (767 assertions). All source coordinates and masks are internal to the standalone source. No numerical tolerances, approximate geometric decisions or claims of unrestricted exclusion appear in this proof. A separate exploratory perturbation search of the 26-site tight seeds did not produce a tree before it was stopped; that is not part of the certificate.

The theorem refines the macro-recipe search directions: a uniform all-exposed stock below 26 cannot beat the benchmark, and the easiest tight 26-site X28 deletions cannot work. Nonuniform masses, hidden macros, new geometry, or a new nonforest special mechanism remain possible.
