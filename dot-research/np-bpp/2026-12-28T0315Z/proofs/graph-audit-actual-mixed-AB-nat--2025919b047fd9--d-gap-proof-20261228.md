# Actual mixed A/B native maximum packing: collision-free active requests, singleton matching deficiency parameter, all-word gap without expansion

Graph audit line, 2026-12-28. Stronger separate constructive simplification of previous actual all-word A/B Lagrangian K4 packing theorem. Uses direct exact physical packing responses and collision elimination. On verified actual BASE A/B material blocks and ports, no hidden solution, compute singleton matching deficiency k; exact largest physical packing in N^{O(k)} time (not FPT in k), polynomial exact-one decision, true legal parity factor6 output and nonenumerative arbitrary-word gap certificate. k can be small even all forced B, but no generic small bound. No arbitrary raw nonodd lift backfill; previous C4 raw odd Tjoin/support parser and generic lift gap theorem separate. Structural result applies arbitrary slot permutations on actual connected simple cubic bipartite Γ. No expansion needed for this particular k gap. Classical bipartite matching credited; not a generic NP solver.

## 1. Exact physical packing tables

Use actual native base A/B construction detailed in previous C4 odd solver and our Lagrangian proof: Γ t A and t B, N=15t actual rows/materials. A six material edges endpoints (0,2),(0,2),(0,3),(1,2),(1,3),(1,3), colors [0,0,1,2,1,2]. B nine endpoints (0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4). Bgood colors [0,0,1,0,2,2,3,4,2], active [1,3,4], private [0,2]. Bforced colors [0,0,1,1,2,3,0,4,1], active [2,3,4], private [0,1]; active slot0 designated preferred. Actual local rows endpoints and private colors. Each shared Γ color row two actual A bits + one B bit. Block material scopes disjoint. We seek PACKING (every actual physical row count≤1), not necessarily all row parity odd. Any packing restricts to positive-endpoint matching at each block, and local color multiplicity≤1 for all colors (private rows directly, active via actual shared row). Conversely such local color-simple matchings with no shared active color selected at both endpoints give actual global packing.

For each block S subset of its selected active colors (mask slots0,1,2), let L(S)=maximum #selected local materials attaining exactly those active color bits while locally packing all positive/private/active color groups. Exact complete table by enumeration all 64 or512 actual material masks, excluding any repeated endpoint/row/color; retained witness for each feasible state. Masks decimal:
 A: 0→0;1,2,4→1;3,5,6→2;7 infeasible.
 B-good: 0→2;1,2,3,4,5→3;6,7 infeasible.
 B-forced: 0→2;1→3;2→2;4→2;5→3;6→3;3,7 infeasible.
Explicit local witness masks (actual material IDs order as above):
 A: [mask:w,materialmask] 0:0,0; 1:1,1;2:1,4;4:1,8;6:2,12;3:2,17;5:2,33.
 Bg: 0:2,18;1:3,268;2:3,82;3:3,84;4:3,146;5:3,148.
 Bf: 0:2,9;1:3,84;2:2,33;4:2,129;5:3,146;6:3,161.
All these are actual positive/zero row disjoint packings; no parity-only approximation. Distinct impossible port masks checked exhaustively. Each table maximum counts actual material bits. For A every chosen pair of distinct active colors possible with W2, all singles W1.

Any packing can replace each local choice with table-optimal for same S as needed, no more active color usage. Further can shrink B active mask without reducing local weight by the exact table:
 * B-good meaningful modes: empty gives2; any singleton gives3. Allowed pairs can drop one to a singleton with weight3, never extra benefit.
 * B-forced meaningful modes: empty gives2; designated singleton slot0 gives3; both nondesignated slots1&2 together gives3. Nondesignated singleton has weight2 and can drop to empty; pair slots0&2 gives3 and drops to preferred singleton. Pair0&1 and triple infeasible.
Every nonmeaningful state replaced by an actual maximizing physical witness for a SUBSET of its original port mask, so no new shared conflict. All B weight optima represented by meaningful requests without loss.

## 2. Exact collision-free request theorem

Each B block may make no request (actual fallback private packing2), or one meaningful request (actual local packing3). B-good request consumes one of its three actual Γ edges. B-forced request consumes either its preferred edge alone or BOTH its two nondesignated edges. A request consumes its active shared row's availability at incident A; B choices at distinct B never conflict directly in one shared row (each Γ edge unique endpoint pair). For any chosen B request collection, let k_A count how many of A's three incident edges consumed by B. Then A may choose up to 2 of remaining 3−k_A active colors, all such subsets feasible by table; optimal local A weight=min(2,3−k_A)=2−max(0,k_A−1). All selected shared edges disjoint between A and B by actual availability. Therefore exact best packing for those requests has

  W = 4t + (#nonempty B requests) − Σ_A max(0,k_A−1).        (1)

Conversely every actual packing can be shrunk/replaced by such B choices without losing weight and independently A filled to this local maximum, so maximum of (1) equals original maximum packing.

Collision elimination: if any k_A≥2, choose one actual nonempty B request touching that A and drop its WHOLE request. Replace that B by actual empty packing2, losing bonus exactly1; every removed edge frees an A color. At crowded A penalty max(0,k_A−1) decreases exactly1 (simple Γ ensures request cannot use two edges to same A), at other touched A penalties nonincreasing. Hence (1) never decreases. Refill A with actual best available subset (explicit table); cannot introduce new shared conflicts because only currently free colors chosen. Iterate at most t deletions until k_A≤1 everywhere. Thus an optimal request collection is collision-free, namely each A resource used by AT MOST one nonempty B request. On such collection no penalty, A can always fill two available colors even if resource used once. Let s be maximum number of B owners making collision-free requests (single uses one A resource, pair uses two distinct A vertices). Exact physical maximum packing

   W_pack = 4t+s, D_pack=N−3W_pack=3(t−s).                    (2)

This is a real finite resource assignment relation, not arbitrary source/matroid independent-set claim. Request sets mixed one preferred vs complementary pair; do NOT assume ordinary matching handles all such choices. Physical backfill choose table material witness for each B mode and any two free A colors, verify every original row count≤1 and W.

## 3. Exact deficiency-parameter algorithm

Construct actual singleton-only bipartite graph (A resources, B owners), edges all three for B-good and only preferred for B-forced. Compute ordinary maximum bipartite matching, size s0=t−k. This is a genuine feasible collision-free request collection, so s≥s0. Any optimal request collection with s nonempty B requests and p pair requests uses exactly s+p DISTINCT A vertices/resources, hence s+p≤t; in particular p≤t−s≤t−s0=k. This inequality not assuming perfect extension or hidden target.

Enumerate subsets F of the actual forced B owners of size≤k (each has exactly one nondesignated pair mode). Discard if their 2|F| chosen A endpoints not all distinct; otherwise remove these actual B owners and consumed A resources. On remaining singleton-only graph solve maximum bipartite matching; total requests |F|+matching size. Take best across enumerated F. Every optimum included because its pair owner set has ≤k and physical resources disjoint, and every branch yields feasible request collection. All original actual materials backfill as §2. Number branches Σ_{j≤k} binom(b,j) ≤(b+1)^{O(k)} for b forced, k0 one branch; time N^{O(k)} poly matching. XP, QP if k=O(logN), no claim FPT or generic small k. Can alternatively enumerate all subsets b; this deficiency can be far smaller than b. Exact maximum packing and actual legal D_pack, not exact arbitrary legal D.

Exact-one decision even simpler: need W_pack=N/3=5t, equivalently s=t. Then resource bound forces p=0, so s=t iff s0=t (k=0). Ordinary singleton graph perfect matching decides actual supplied base exact YES/NO; this does not supersede prior C4 raw odd Tjoin model for all odd costs/lifts. Positive k alone exact NO, fixed gap requires normalized k lower.

## 4. Nonenumerative deficiency bounds and all-word physical gap

For optimum s,p, its s−p singleton requests form a matching in singleton-only graph, hence s−p≤s0. Add to s+p≤t to obtain 2s≤t+s0=2t−k, i.e.

   ceil(k/2) ≤ t−s ≤ k.                                      (3)

Right inequality since s≥s0. Therefore without enumerating pair requests, singleton matching yields actual packing W0=5t−k, D0=3k, at most factor2 of exact packing defect D_pack=3(t−s) (if k=0 both0). Here k directly verified by polynomial matching; no expansion, random or hidden assignment premise. From earlier all-word packing deletion lemma for ANY legal comparator x, D_pack≤3D(x), so D0≤6D_opt legal (factor6). For legal parity lower use D_opt≥D_pack/3≥ceil(k/2). Thus linear measured singleton deficiency yields fixed legal fraction at least k/(30t)=k/(2N) for D/N (since N=15t, D≥k/2). This formula is β_legal fraction k/(30t), not absolute D.

Moreover true arbitrary binary word y (possibly overweight/nonodd) with original integer row count-one defect Q=n0+n2+n3. Greedily delete selected material from any overfull row until none, at most initial E=n2+2n3 deletions because excess decreases≥1 and never increases. Resulting packing W'≥W−E automatically legal. Hence global exact packing defect

 D_pack ≤ N−3W+3E = n0+2n2+4n3 ≤4Q.

By (2),(3), Q≥(3/4)(t−s)≥(3/4)ceil(k/2)≥3k/8. Thus if k/t≥δ>0 fixed then ALL actual base binary words have true count-one row defect Q/N≥δ/40. This all-word gap requires NO graph expansion certificate; unlike odd optimum gap bridge it uses measured singleton deficit, which may be small even if odd cost large. No claim k always linear on difficult NO or equivalent to weighted odd optimum. Existing independently audited generic typed iid lift all-word gap transfer can be applied to this base β if its own construction/entropy/repair hypotheses independently verified; no gap guarantee inferred for arbitrary lifted realization. Exact base and raw odd parser remain separate from arbitrary nonodd raw physical block ownership.

## 5. Fixed actual proper connected controls and growing parameter example

Same fixed K3,3 mixed N45 from earlier Lagrangian control B0,B1 forced both preferred A0, B2 good, A slots B-index, B slots A-index. All 216 local B mask profiles and36 meaningful profiles exhaustively verified via actual table, and collision deletion score monotonic on EVERY meaningful profile. Singleton matching s0=2, k1, exact s=2 (also inequality(3)), W14,D3. Enumerate at most one forced pair owner gives3 branch cases, exact optimum. Actual packing witness word mask1248267125537, original physical all row counts≤1 verified. Earlier exact legal optimal D2/W15 remains separate.

Strict pair benefit analytic variant same K3,3 size, now ALL THREE B forced and each preferred slot0 = A0. This is explicit proper connected cubic N45, no random tuning. Singleton matching size1, k2, singleton packing W13. Collision-free choose B0 nondesignated pair A1,A2 and B1 preferred singleton A0, leave B2 empty; distinct A resources, s=2; upper (3) gives floor((3+1)/2)=2, exact W14,D3. This strictly exceeds singleton-only weight13,D6. Fixed script exhausts 216 actual local B profiles and27 meaningful profiles, collision deletion all, parameter cases4 (two chosen pair modes always collide), actual physical witness mask629791834913 verified all original rows count≤1. Directly validates pair requests materially relevant, no hidden target.

Growing b≫k example: in any connected simple three-edge-connected cubic bipartite Γ growing family (e.g. prior explicit toroidal Γ with direction perfect matching), make every B forced. Initially designate one actual perfect matching edge per B. For a single chosen B change designation to any alternative actual incident edge (other A distinct since Γ simple), whose A originally occupied by another B's designation. All other B preferences unchanged. Resulting singleton graph has one duplicated A resource and one missing A, each B degree1, maximum matching size t−1, k1, but b=t. Ordinary singleton graph and parameter enumeration polynomial regardless of huge b. Pair requests cannot raise s to t (requires p0, singleton impossible), so exact maximum packing W=5t−1, D3. This is strict parameter distinction and low-defect family, not general instance complexity separation. No hidden rank or highgirth claim (actual base short cycles).

Companion graph_AB_packing_requests_fixed_20261228.py (4298B SHA256 752519f4e2327116f2630d097439da33e5afa2d8dde5492bbebe94e22a2dfb7d), graph_AB_packing_requests_fixed_20261228_result.json (1555B SHA256 fbf9065134552f38424bbbb627e0b11ea027d4ddb65e924624a6bcb8250779d5). Actual material masks and original raw rows only. No new random stocks, no generic k bound, no FPT claim.
