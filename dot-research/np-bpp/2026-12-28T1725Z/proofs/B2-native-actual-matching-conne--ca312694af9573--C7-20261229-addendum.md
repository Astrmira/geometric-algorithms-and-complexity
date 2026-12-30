# A growing connected actual carrier with exponential parity support and exactly two nonaffine residual values

NAV / C7, 2026-12-29. Analytic extension of the output-sensitive residual-value support and Lagrange cost-slice exact optimizer. No new random or high-girth stock. This strict result compares measured parameters on a supplied/verified matching face. The complete physical inventories are connected, ordinary, proper, cubic, with the actual three row-color classes. The retained matching face is deliberately a disconnected product after forbidden-edge choices. No generic face acquisition or small residual-support guarantee follows.

## 1. Expand the strict C5 face with no change of its abstract matching menu

Use the exact 15-material C5 control of the preceding proof, with color matchings
```
[00,11,23], [01,22,33], [04,32,40],
[10,34,43], [12,21,44].
```
Its 13 actual PMs have nine distinct parity words. The freshly computed integer cycle candidate g has residuals {-2,0}, and max g=5 with true scores 3 or5. This finite table is independently replayed below and in the mother proof.

For each of its 15 actual colored edges (u,v,c), replace that edge in the allowed face by a path of nine edges alternating shores, from left u to right v. Use four new private left vertices and four new private right vertices. Introduce four distinct private colors p0,p1,p2,p3 for the path. In path order, the nine actual colors are
```
[p0,p2,p1,p3,c,p0,p2,p1,p3].
```
Each private color occurs twice with disjoint endpoints; consecutive edges have distinct colors. Original color c only occurs once on this path. Distinct paths have disjoint private internal vertices and private colors. Original endpoints retain degree three. Thus all present pairs of the three owner types are proper.

The internal degree-two path vertices force exactly one of two alternating matching modes: odd-position edges selected, using both original endpoints, or even-position edges selected, using neither original endpoint. This follows by propagating the first path edge choice along the internal vertices. In either mode each of the four private colors occurs exactly once. The original color c is selected iff the path uses both endpoints (center edge position5). Therefore every actual perfect matching of the expanded allowed graph corresponds bijectively to an original C5 perfect matching. Its score is exactly Q_exp=Q_C5+60. Its parity word is the original five-bit parity word padded by sixty ones. Thus its parity support still has size 9, and it has 13 PMs, exactly two of them rainbow.

There are C_A=5+4·15=65 vertices in each shore and colors, 135 retained actual materials, and N_A=195 required physical materials. Each internal vertex and private color currently has degree two; every original row has degree three. The deficiency in each of the three owner types is sixty.

## 2. Physical cubic completion using only forbidden edges

For each owner type list the missing degree slots, here one per degree-two owner; all three lists have length M=60. Pair them arbitrarily into M triples and declare every new material forbidden in the retained matching face. Every physical row now has degree3, but repeated row pairs may occur. Repair these by deterministic swaps of one chosen coordinate between two forbidden materials only. This uses the same elementary completion principle as the preceding paired carrier, restated to verify the present instance.

Let e be a forbidden triple having a repeated pair in types a,b. Hold its other coordinates fixed and swap its type-b coordinate with a donor forbidden triple f. For each type a'≠b, require that neither new pair (e[a'],f[b]) nor (f[a'],e[b]) already occur in the current physical triples. The current degree is exactly three, so for a fixed e[a'], there are at most three type-b values paired to it, each of those values belongs to at most three materials; hence at most nine donors violate the first check. The second check similarly excludes at most nine donors. Across two choices of a' this excludes at most 36 donor IDs; e itself is excluded by the existing old pairs. M=60>36 guarantees a donor. The new pairs are distinct from each other as well: e and f cannot share the involved fixed a' or b coordinate, since the no-existing-pair tests would then fail. All degree counts are preserved. The old repeated pair is removed at least once, and no new repeated pair is created. Thus sum over all owner pairs max(multiplicity−1,0) strictly decreases and the process terminates polynomially. Retained materials were never changed, and the original partial properness ensures any repeated pair after adding slots involved a forbidden material.

The final incidence graph is connected: the retained bipartite matching graph contains all original and internal left/right vertices in the connected graph formed by subdividing C5; all original and private U color rows attach through retained material incidences. Adding forbidden materials cannot disconnect it. The physical inventory is now a connected proper ordinary cubic square inventory with a verified supplied dual partition.

### Fresh rather than supplied candidate

Compute the deterministic cycle candidate on this expanded allowed graph using the same fixed ordering as the replay: process original (u,v) edges lexicographically, assign the four new IDs consecutively, order the nine path edges from u to v; in the residual graph deterministic augment references and BFS root paths use actual adjacency order. This gives the 13 actual score/candidate pairs
```
Q = [61,61,63,63,61,63,61,65,65,61,61,61,61],
g = [63,61,63,65,63,65,63,65,65,61,61,61,63].
```
The same finite C5 PM order is used as in its mother proof. Its residual value support is still exactly {-2,0}; max integer normalized edge coefficient is 4. This finite claim is independently verified by the companion, which recomputes the reference, allowed arcs, root paths, cycle switches, complete original scores and candidate weights from actual graph IDs. It is not inferred merely from the existence of the explicitly lifted affine candidate (which would also give the same residual support by shifting g_C5 by60 and reading its original edge indicator at the center path edge). The explicit lifted candidate is a separate valid fallback.

## 3. Exponential matched-parity carrier with a globally affine score

Use the previously frozen NAV/C7 paired-color cancellation carrier (the proof ending in `joint-two-color-selection-pattern-affine-parity-sum-minorant-disjoint-color-pair-weighted-matching-gain-acquisition-exact-objective-and-legal-near-strict-coupled-XOR-cubic-carrier-proof-NAV-C7-20261228-addendum.md`). Its actual native completion and strict local affine failures were established there. For clarity the relevant score/menu calculation follows.

Let m be a positive multiple of four, q=m/4. Start with a directed macro ring on m vertices a_i, and attach at each a_i a directed private triangle a_i→b_i→d_i→a_i (all private vertices distinct). There are 3m macro vertices and 4m directed arcs. Replace every directed arc e:u→v by a directed path u→e_a→e_b→v with two private intermediate vertex IDs. This is a directed graph on C0=11m vertices. Add for every vertex i its reference diagonal physical matching edge (L_i,R_i) of color i. Also add each arc's three path edges (L_u,R_ea), (L_ea,R_eb), (L_eb,R_v); by default their actual colors are e_b,v,e_a, respectively. The nonreference-edge choices of any PM relative to diagonals form a vertex-disjoint directed cycle union. In the macro graph, such a union is either any subset of the m private triangles (they are disjoint), or the full ring (which excludes all private triangles). Indeed any directed simple cycle using a ring edge must continue round the entire ring; an excursion into a private triangle would revisit its entry and thus cannot be part of that simple cycle. Subdivision does not change this fact. There are exactly 2^m+1 such choices.

Add q pairs of new vertex IDs c_j,d'_j, each with its sole allowed matching edge diagonal. Their actual colors on these diagonals are c_j and the original ring index e_j=2q+j respectively. Thus each c_j is odd, while d'_j is initially even and e_j, which receives a duplicate color count, is initially even. All other colors are initially odd in the all-diagonal choice. Take C_B=11m+2q and N_B=3C_B.

Modify the following actual path colors.
* For the first 2q private triangles indexed i<2q, replace the colors of the first and last edges along its outgoing path a_i→b_i by c_floor(i/2),d'_floor(i/2) instead of its two private intermediate colors. Every selected one of this pair of private triangles toggles the two color parities c_j,d'_j together, so their odd cardinality sum remains one. It also toggles its unique two private intermediate colors from odd to even.
* For each remaining private triangle i≥2q, replace the middle-edge color along its outgoing path a_i→b_i from the macro vertex b_i to the private final intermediate vertex of its own next path b_i→d_i. This toggles exactly those two unique colors, initially odd, when its private cycle is selected.
* On each ring arc ending at e_j=2q+j, replace its middle-edge color e_j by d'_j. In full-ring mode this toggles the two initially even colors e_j,d'_j to odd, for each j.

All default cycle contributions preserve color parity: the two intermediates receive the same two colors removed at their reference diagonals, and the cycle permutation of its original macro vertex colors also cancels. Hence the only changes are those listed. In private-cycle mode,
```
Q_B=C_B−2q−2 times(number of selected private cycles).
```
In full-ring mode Q_B=C_B. This is an affine actual edge objective: use one marker actual edge unique to each private cycle with coefficient −2, one ring marker actual edge with coefficient +2q, and constant C_B−2q. Every private-cycle selection has a distinctive parity word, detected by its unique private toggled color. Full-ring is all-odd and distinct from the others (q≥1). Therefore both its actual allowed PM count and its parity-support size are exactly 2^m+1; exactly one PM is rainbow.

The retained material count is 23m+2q. The prior construction proves all retained pair constraints proper and degrees≤3. The remaining equal deficiencies are M=10m+4q=11m≥44. The same forbidden-only completion donor argument from Section 2 applies. The previous proof and companion check connectedness and all true physical rows; no raw source scan or probabilistic completion is invoked. This is an explicit family, not a generic promise about all native inventories.

## 4. Connect the physical inventories without changing the product of allowed faces

Take the completed A and B inventories on disjoint material/row IDs. Pick one forbidden actual material in each (both have nonempty forbidden lists). Swap only their left-owner incidences between components, leaving their right and color incidences fixed, and keep both materials forbidden. Left degrees are preserved; all other degrees unchanged. Each new cross-component left/right and left/color pair was absent before, and the two swapped materials have their other owners in different original components; properness is therefore preserved.

Each old incidence graph is a connected 3-regular bipartite graph on actual material and row vertices. It has no bridge: Hall's theorem decomposes a regular bipartite graph into three disjoint perfect matchings by successive removal, so any edge belongs to an alternating cycle in the union of its own matching with a different one. Removing either selected incidence alone leaves its component connected. The two inserted cross incidences now connect them. Thus the new PHYSICAL inventory is connected and proper, with exactly one row of each original color class incident to every material. It is still ordinary cubic square. No high-girth claim is made.

All retained actual materials are unchanged; hence their matching face is exactly the independent product of the two old allowed faces. All original U owner IDs are disjoint across components and no allowed material changes color, so Q=Q_A+Q_B. The pair of fresh deterministic cycle candidates on the two allowed components adds to the newly freshly computed cycle candidate on the combined allowed graph, assuming the explicit component orders of the replay. Indeed the reference search completes each disjoint component independently, allowed SCCs remain within their component, root-to-vertex paths and returns are unchanged, and switching any one actual cycle leaves the other component's score constant, hence the recorded Δ and normalized integer weights are exactly the same on its edge IDs. The additive constant Q(M0) is the sum. This separation is also independently verified across every actual PM in the finite replay.

Since Q_B is truly affine, the normalization theorem gives f_B≡0, regardless of its particular normalized weights. By the exact expanded C5 finite table, f_A has support {-2,0}, each realized. Thus the actual full residual f=Q−g has exactly two values, not just at most two. The total number of full actual PMs is exactly 13(2^m+1), and the full parity support size is exactly 9(2^m+1), because the color coordinate sets are disjoint. The physical inventory has
```
N=195+(69/2)m,  C=65+11m+2q.
```
Thus both PM count and parity support are exponential in N despite the measured residual support cardinality2. There are exactly two rainbow perfect matchings. The maximum affine candidate g equals C, but it has maximizing matchings with actual Q=C−2 as well as Q=C, so ordinary unconstrained affine optimization can choose an incorrect exact target. The bounded-residual Lagrange coefficient backend from the mother theorem decides and optimizes this face in polynomial time (with the stated randomized identity/existence error), without enumerating the exponential parity family. Actual exact witnesses are checked on all original owners.

This is not a breakthrough for arbitrary face acquisition or connected allowed graphs; the physical connectivity and the allowed-face product are intentionally different. It demonstrates a strict separation of measurable optimization parameters, not a lower bound on other methods. The supplied allowed face is target-preserving in this explicit construction by the actual rainbow PMs, not by a hidden generic reduction.

## 5. Exact finite replay

The companion is a single standalone script with deterministic fixed analytical constructions and relabelings. It directly verifies native properness, all three degree sequences, physical connectivity, completion, and actual PM identities. It independently lists the 13 C5 PMs and maps them to nine-edge path matchings. The A inventory needs 88 forbidden-slot repair swaps; C_A=65,N_A=195 and retained135. It computes the fresh deterministic cycle candidate from actual graphs, not from a given target or component phase labels. Its full PM table verifies residual support {-2,0} and the exact additive color shift60. It then builds m=4,8,12 B controls using the prior actual carrier, applies the forbidden-only incidence swap, rechecks the complete native graph, and exhaustively lists all B actual PMs by minimum remaining degree backtracking. For every one of the 13 times B-PM products, compare fresh combined candidate with the sum of fresh component candidates, actual score and actual parity words. Each rainbow word is checked on every original material incidence. No random stock/lift is used.

Results:
* m=4: N333,C111, retained229; 221 full PMs, 153 distinct parity words; 17 B parity words; residual {-2,0}; gmax=111, actual Q among its maximizers 109 or111; exactly2 rainbow PMs, all physical owner counts1; combined maximum absolute integer weight6.
* m=8: N471,C157, retained323; 3341 PMs, 2313 distinct parity words; 257 B parity words; residual {-2,0}; gmax=157, actual Q among its maximizers 155 or157; exactly2 rainbow PMs; weight6.
* m=12: N609,C203, retained417; 53261 PMs, 36873 distinct parity words; 4097 B parity words; residual {-2,0}; gmax=203, actual Q among its maximizers 201 or203; exactly2 rainbow PMs; weight12.

The finite replay exhaustively verifies these independent actual menus; the analytic count does not rely on extrapolating from samples. The construction uses the earlier paired-color proof for the known family and the present explicit path expansion/connection. No universal NP/QP/BPP, fixed-gap, log-girth, or blind favorable-face claim.
