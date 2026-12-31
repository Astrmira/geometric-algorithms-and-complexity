# B5 exact quadratic rectangular-grid price; refutation of the global linear boundary compression conjecture

**Theorems, not merely a large construction:** for arbitrary positive integers a,b, a specific fixed circular old graph with n=2(a+b) vertices has minimum paid-pair cost exactly ab, even allowing arbitrary new physical layout, arbitrary numbers and placements of hidden variables, and arbitrary hidden-hidden signed comparisons. Balanced grids give n²/16 exactly for n divisible by 4. The previously proposed conjecture “every feasible circular H has t≤n−1” is false (a=b=4 already gives n=16,t=16>15). Its genus/Euler global strengthening t^Σ≤n−χ(Σ) is also false since disk is special case. **The proved local SCC ring normal form and discrete Gauss–Bonnet identity remain valid**: the grid has all singleton SCC macros with r_i=1, so excess cost zero. The new obstruction is independent threshold routing that forces a quadratic number of DISTINCT ordinary macros/paid pairs.

## 1. Exact old graph and fixed order

Let row indices i,k∈{1,…,a}, column j,l∈{1,…,b}. Four old groups L_1,…,L_a; R_1,…,R_a; T_1,…,T_b; B_1,…,B_b. They appear clockwise in order

                 T_1 … T_b, R_1 … R_a, B_b … B_1, L_a … L_1.

Demand graph H_{a,b} is bipartite, source color A=L∪T, sink color D=R∪B. Its EXACT undirected edges are:
* L_i--R_k iff i≤k;
* T_j--B_l iff j≤l;
* L_i--B_l for all i,l;
* T_j--R_k for all j,k.

All other old pairs are NON-demands: no pair within A, no pair within D, no self; explicitly L_i--R_k absent if i>k, T_j--B_l absent if j>l. No implicit extra relations or old-old comparisons. These missing threshold edges are as crucial as the positive demands. Total edges a(a+1)/2+b(b+1)/2+2ab.

Ordinary signed model: old positive source, old negative formal sink, no old transit, hidden matched opposite poles. Wire u–v produces literal arcs u→bar v and v→bar u. A literal step into hidden v physically traverses comparison then actual matching edge into v; into old sink ends at actual old pole. Exact graph means all demanded old reaches both complementary directions, no self or forbidden old reach. Paid cost counts actual hidden matched pairs.

## 2. Explicit actual plane realization with ab pairs

Place a×b grid of macro sites (i,j), rows increase downward, columns increase rightward. At site introduce one hidden pair z_ij,bar z_ij. Connect:
* L_i old pole to input negative pole bar z_i1, T_j to bar z_1j.
* Positive pole z_ij to negative of its east neighbor bar z_i,j+1 when j<b.
* Positive z_ij to negative of south neighbor bar z_i+1,j when i<a.
* Positive z_i,b to old R_i, positive z_a,j to old B_j.

At any grid site the north and west incoming directions are adjacent geometry, east and south outgoing directions adjacent; physically split the site into the two matched poles, input collects north/west, output east/south. Exact clockwise rotation at each negative pole [west,north,positive]; positive pole [east,south,negative]. Near each boundary side place corresponding old terminals outside grid in prescribed order, each attached to unique grid site. All hidden comparisons and matching edges are real, plane, no old-old wires. There is one actual paid pair per site, ab.

For A-source directed literal walks, all first steps enter positive grid literal (old A--negative input). Positive-state paths travel only east/south or exit to formal negative old D. From L_i can reach R_k exactly k≥i, all B_l; from T_j can reach B_l exactly l≥j, all R_k. All complementary D-source walks on negative grid literals are reverse north/west versions and reach exactly corresponding old A sinks. No way to change sheet, hence no within-color demand or self, and all missing decreasing-threshold relations absent. Exact reach proves true realization, not just drawing. Scalar view: inequalities order grid z-values along east/south; old A lower bounds at entry and negative old D upper bounds at exit. Every allowed reach imposes precisely demanded sum inequality; if all demanded inequalities hold every interval bound compatible. Literal exact projection as standard. Thus t_min≤ab.

## 3. Lower bound for ANY exact true physical realization (not a minor)

Take any exact feasible B5 realization of this same H and fixed boundary order. No assumptions about shape of internal graph, SCC, signs, comparison directions, straight segments, source network identity, or being minor of grid. Pick actual directed witness paths P_i: L_i→bar R_i and Q_j:T_j→bar B_j for every row/column. Can choose simple literal paths; closed redundant segments removable, productive path cannot contain both signs same physical pair (own complement would cause old self). Physical traces use actual comparison/matching edges and correct old endpoints.

### Same source color forces same state at a shared physical pair

For any two such witness paths (all starts in A), if they visit the same physical matched pair q, their literal states there MUST be identical. If first starts x and visits q_s, other starts y and visits bar q_s, complement reversal of second prefix yields q_s→bar y. Then x→q_s→bar y forbidden old relation within A (or self if x=y). This holds even when physical intersection is at mate pole, at matching edge, or shared comparison wire: literal state comes from actual traversal; do not confuse a physical pole with the chosen state. Also no old endpoint intersection among distinct chosen witnesses (all starts/ends distinct in the 4 groups, no old transit).

### Within each directional family paths are pair-disjoint

Suppose P_i and P_k with i<k visit any common actual hidden pair q. At q identical state by above; therefore concatenate prefix of P_k to that state and suffix of P_i from it. Gives L_k→bar R_i, missing threshold edge since k>i. Contradiction. So P_i paths pairwise disjoint in ACTUAL hidden-pair sets, not only literal vertices. Similarly Q_j and Q_l j<l would yield T_l→bar B_j; forbidden. Thus vertical family pairwise actual-pair-disjoint.

### Every row/column pair meets some physical matching pair

For fixed i,j, boundary endpoints are T_j, R_i, B_j, L_i in cyclic order. Thus P_i joins L_i-R_i and Q_j joins T_j-B_j, with strictly alternating endpoints. Their actual traces are connected curves in closed disk; can choose simple undirected subpath if needed (only for Jordan separation, never assert alternate directed transit). Jordan theorem forces physical intersection. They cannot meet old endpoints or old transit, absent. If meet at real hidden pole/matching edge, both visit that actual matched pair. If intersect on shared comparison wire, choose hidden endpoint of that wire; no direct new old-old wire allowed, no shared old terminal anyway. Plane embedding forbids free crossing at nonvertex. In all cases obtain an actual hidden pair q_ij visited by both, same literal state as above. At that state bank contains {L_i,T_j} sources and {R_i,B_j} sinks.

If q_ij=q_kl, either i≠k would contradict row-family pair-disjointness, or j≠l would contradict column-family pair-disjointness. Equivalently one bank covering both intersections would imply forbidden L_max→R_min or T_max→B_min. Thus all ab q_ij distinct actual paid matching pairs irrespective any hidden SCC making literals equal. Therefore t≥ab. Combined with §2 yields EXACT t_min=ab.

Stronger: every original realization contains r-by-s topological linkage of the chosen paths with disjoint row family and disjoint column family in matched-pair sets, so this is genuinely intrinsic two independent threshold dimensions. We do not need claim a graph grid minor in arbitrary layout (intersection orders not analyzed; all that matters distinct required pair sites).

## 4. Consequence for global boundary complexity and the conjecture

For n=4r balanced, exact t=r²=n²/16. For general n≥4, choose a+b=floor(n/2) and |a−b|≤1, insert any extra old isolate on boundary (old no transit, lower unchanged; realization adds no pair). Thus max feasible t_min on n old points ≥floor(floor(n/2)^2/4)=n²/16−O(n). The earlier fixed-embedding compression packet already recorded a distinct two-side monotone interval hard family with n=3m and exact price m(m−1)/2+2 (m≥2), asymptotic coefficient 1/18; in conjunction with its O(n²) upper, worst-case order Θ(n²) was already established. The present rectangular-grid theorem independently strengthens the lower coefficient to 1/16, gives exact all a,b prices and makes the two independent threshold mechanism explicit. In particular the tentative n−1 conjecture should not have been proposed as consistent with all earlier evidence (the old interval family had been overlooked at that brainstorm); we correct that historical error rather than claim this is the first quadratic-order closure. Leading constant still unknown. First counterexample to n−1 in this family is a=b=4,n=16,t=16; this does NOT claim no smaller counterexample exists.

The disk linear conjecture and its general-surface Euler strengthening are therefore WITHDRAWN. Keep historical conjecture text labeled refuted by this theorem, not as open. The independent A1/C curvature–mass conjecture unchanged (unrelated models). Local signed SCC ring compression and exact Euler law

         2Σ_i(r_i−1)+Σ_bounded f(s(f)−2)=n−2

remain true. Here m=ab singleton SCCs, each r_i=1, so t−m=0, entire budget in face same-sign surplus. Thus topology controls extra interlaced interface runs but not independent routing dimension. The new countermechanism is enforcement of many separate threshold-carrying paths whose pairwise cross-family intersections cannot share any actual hidden coordinate because exact negative demands forbid mixing rows or columns. This identifies why collapsing a huge network to boundary-proportional cost is fundamentally impossible even with free redesign.

## 5. Relevant published analogy, exact distinction

Inspiration: Gramoz Goranci, Monika Henzinger, and Pan Peng, “Improved Guarantees for Vertex Sparsification in Planar Graphs,” SIAM Journal on Discrete Mathematics 34(1), 2020, DOI 10.1137/17M1163153, section 4.1, Theorem 4.4 and Claims 4.6–4.9, [author-hosted paper](https://eprints.cs.univie.ac.at/6235/1/M116315.pdf), [arXiv](https://arxiv.org/abs/1702.01136). Their directed grid provides a quadratic lower bound for reachability-preserving MINORS. The same threshold disjointness phenomenon inspired above construction. Their argument relating horizontal/vertical intersections traces paths back through minor operations in the original grid. Our B5 proof separately obtains intersection from fixed boundary cyclic order and physical Jordan separation, without any minor relationship, also ensuring same literal state at a shared physical matched pair via exact same-color non-demand. Thus lower here applies to ARBITRARY new signed-match plane realizations with specified boundary labels/order, counts actual paid pairs, and obtains equality for all rectangular a,b by explicit split-grid upper. Do not attribute this stronger B5 model statement to their theorem or claim priority over other unsearched literature; it is a direct adaptation with new scope/physical argument.

## 6. Reproducible native physical controls

152 true rectangular signed grids: all a,b∈{1,…,12}, plus (16,16),(24,24),(32,32),(1,128),(2,64),(7,31),(16,24),(24,16). Total 4,658 old labels,9,181 actual paid pairs,40,762 unordered exact demanded reaches,78,376 physical rotation darts,9,181 distinct row-column actual intersection witnesses. Largest price1,024 at n128 balanced32×32; maximum old count258 in 1×128. Every stock actual rotation Euler/outer boundary, literal BFS all old ordered pairs including self and every forbidden edge, actual directed row/column state paths, same-family disjoint grid pairs, and every crossing endpoints alternating checked. Also extract actual SCC macro graph, verify h=m=t=ab, excess0; exact Euler face slack n−2 for every one. This is a check of explicit model, not numerical inference of lower (Jordan proof universal).

Full native data for first counterexample a=b=4,n16 contains exact E list (52 old edges), comparison wire records, matching pairs, rotation, all row/column physical pair witness lists, old group cyclic label maps, 176 physical darts. Included in summary; can recreate any a,b actual witness.

Replay:
  node grid-price-replay.js families
  node grid-price-replay.js solve 4 4
  node grid-price-replay.js solve 32 32
Generic solve mode emits all old demand edges, actual comparison records [vertex,sign,vertex,sign], physical matching, rotation, horizontal/vertical pair lists, exact checks. families recreates total stats and all rectangular summaries. No external dependencies.

Scope: only ordinary B5 geometry. No change to frozen B2/NP/Q2/Q7. This strengthens and independently explains the already-known extremal quadratic order, raises its explicit lower coefficient; not exact price for arbitrary H or exact leading constant.
