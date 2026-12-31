# B5 arbitrary ground universal-center actual neutral-hinge packing: one maximal rectangle per consecutive gap

**Status: proved necessary structure for any actual plane signed matched-pole realization, with arbitrary ground graph and one retained universal old center.** It is a physical hinge-packing theorem. No claim is made that graph-only rectangle coverage is sufficient, or that the network paid budget can be compressed to the number of rectangles.

This follows from the sibling packet on actual P-descendant intervals and neutral hinges, with a new nontrivial fusion argument for two anti-nested hinges across the same gap.

## 1. Setup and statement

Let x be a universal old center with d ground old labels a_1,...,a_d in the inherited linear order cut at x. All old self conflicts prohibited and no old transit. Literal mate reversal is written *. Let P be the actual reachability set of x^+, P*=mate(P), and call all other states neutral. As proved in the sibling theorem:

- P and P* are disjoint, with P forward-closed and P* backward-closed; each physical hidden pair represented in P has exactly one P literal and the other in P*.
- For every v∈P, its actual ground descendant set D(v)={a_i : v reaches a_i^-} is empty or a contiguous interval.
- A simple ground demand path decomposes as P* prefix, strictly neutral interior, P suffix.

Call a productive neutral hinge from v* to w (v,w∈P) any actual literal path v*→w with all strictly intermediate states neutral and both D(v),D(w) nonempty. Denote A=D(v), B=D(w). Their Cartesian product is entirely demanded, they are disjoint, and they are adjacent intervals in the linear order. Indeed for any a∈A and b∈B, prepend contraposition of a path v→a^- and append a path w→b^-; these three segments belong to the respective regions (P*, neutral, P), meeting just at the hinge endpoints. Choose each segment simple. The resulting old-source carrier is simple as a literal path, and has no repeated physical pair by no-self for a, as in the prior theorem. Thus the same Jordan/no-gap argument of that theorem applies with these precise v,w as the last P* / first P negative/positive transition. This proves adjacency of the two actual descendant intervals for every productive hinge. Every ground edge has at least one such productive hinge by taking its actual witness path.

Orient productive hinges left-to-right, so A precedes B. If the original hinge is right-to-left, contraposition gives w*→v in reverse direction with strictly neutral interior, so the left-to-right orientation is legitimate. The nonempty adjacent intervals then share one consecutive gap k: A=[l,k] and B=[k+1,r], using ground indices.

**Hinge fusion theorem.** For each fixed gap k with at least one productive hinge, there exists a productive actual neutral hinge whose left descendant interval includes the left interval of EVERY productive hinge at that gap, and whose right descendant interval includes the right interval of EVERY productive hinge at that gap. In other words each gap's entire family has an actual maximal hinge simultaneously attaining both extremal sides.

Consequently the exact ground edge support is a union of at most d−1 complete adjacent-interval rectangles, at most one for each gap:
E(G) = ⋃_{k with a productive hinge} [l_k,k] × [k+1,r_k].
Every rectangle on the right is verified by a single actual neutral hinge in the original physical network. This is not just an abstract graph-support cover found by choosing unrelated per-edge cuts.

## 2. Fusing two anti-nested actual hinges

Fix gap k. Let H1 be a productive hinge v_1*→w_1 with A_1=D(v_1), B_1=D(w_1); let H2 be v_2*→w_2 with A_2=D(v_2), B_2=D(w_2). Consider the only nontrivial case:

A_1 ⊋ A_2 (strictly larger to the left) and B_1 ⊊ B_2 (strictly smaller to the right).

The left intervals both end at a_k and right intervals both begin at a_{k+1}. Select old roots
a∈A_1\A_2, c=a_k∈A_1∩A_2, b=a_{k+1}∈B_1∩B_2, e∈B_2\B_1.
They are four distinct boundary roots in order a,c,b,e.

Choose actual simple literal carriers L1 from a^+ to b^- using H1, by a^+→v_1* (contraposition of a v_1-to-a^- path), the prescribed neutral hinge H1, and w_1→b^-; and L2 from c^+ to e^- using H2 analogously. Choose the literal segments simple; their interiors in the three respective regions are disjoint. Each whole path is a simple literal path from an old positive source, and its physical projection after matching-edge contractions is simple because a path reachable from an old positive cannot contain both mate states (that would make old self). No old root is transited. The two actual projected carriers have alternating boundary endpoints, so they intersect physically at a vertex (if they share an edge, it has shared vertices). No intersection can use any of their four distinct old endpoints, because those are not allowed transit.

We now prove EVERY such physical intersection must be at identical neutral literal states in the two hinge interiors. This classification is what makes the fusion rigorous; merely crossing two abstract geometric rectangles would not suffice.

### 2.1. Two P* prefix states cannot meet

P* has at most one state per physical hidden pair, by uniqueness of the P state. If both prefixes meet, their states at that pair are therefore the same literal h. Concatenate the actual prefix a^+→h on L1 with the actual remaining segment h→v_2* of L2's P* prefix. This yields a^+→v_2*. Contrapose it to obtain v_2→a^-. But a was chosen outside A_2=D(v_2). Contradiction.

The same reasoning could equivalently use the two reversed positive branches; the stated concatenation explicitly checks the direction and the literal state.

### 2.2. Two P suffix states cannot meet

Both states are now the unique P literal h at that pair. Concatenate w_1→h along the suffix of L1 with h→e^- along the suffix of L2. This yields w_1→e^- and thus e∈B_1=D(w_1), contradicting the choice e∈B_2\B_1.

### 2.3. A P* prefix and P suffix cannot meet

If h on L1's prefix is in P* and h' on L2's suffix in P at the same physical pair, h'=mate(h). Contrapose the actual segment h→v_1* to obtain v_1→h'. Follow the actual L2 suffix h'→e^-. Thus e∈A_1 while e∈B_2, impossible because A_1 lies entirely on the left of gap k and B_2 entirely on the right.

For the other case, h on L1's suffix is in P and mate(h) on L2's prefix in P*. Contrapose the actual segment mate(h)→v_2* to obtain v_2→h. Follow L1 suffix h→b^-. Thus b∈A_2∩B_1, again impossible for separated gap intervals. These are exact positive literal splices; no old transit or implicit traversal of a matching edge.

### 2.4. A neutral interior and nonneutral state cannot meet

A neutral physical matched pair has no literal in either P or P*: if one mate were in P, the other would be in P*, so neither could be neutral. Hence a neutral interior physical vertex cannot coincide with a projected P or P* state. This eliminates all mixed neutral/prefix and neutral/suffix possibilities.

### 2.5. Two opposite neutral literal states cannot meet

The only remaining possibility is a physical intersection at two neutral states h on H1, h' on H2. If they were opposite mates, h'=mate(h). The actual portions v_1*→h of H1 and v_2*→h' of H2 are present. Contrapose the second to obtain h→v_2. Since c=a_k lies in both A_1 and A_2, there are actual paths v_1→c^- and v_2→c^-. Contrapose the first to c^+→v_1*. Concatenating gives

c^+ → v_1* → h → v_2 → c^-.

This is a forbidden old self conflict. Therefore opposite neutral states are impossible.

### 2.6. Actual fusion

Every physical intersection is thus necessarily an identical neutral literal h, in both strictly neutral interiors. In particular both crossed carriers really have nonempty neutral interiors. Choose any such common literal. Concatenate the segment v_1*→h of H1 with the segment h→w_2 of H2. This is an actual literal walk v_1*→w_2 with strictly neutral interior. Delete loops/repeated vertices within it if needed to obtain a simple neutral hinge, preserving both endpoints and the neutral-interior restriction. No new comparison, matching traversal, or old transit is added.

Its exact left and right descendant sets are precisely D(v_1)=A_1 and D(w_2)=B_2; they are properties of the original physical reachability, unmodified by our choice of path. Hence the full largest-side rectangle A_1×B_2 is witnessed by an actual productive hinge in the **same** network. This proves the fusion theorem for the strict anti-nested pair.

## 3. Simultaneous maximal side at each gap

There are only finitely many productive hinge endpoint pairs (regardless of how many literal paths are available). Fix any gap receiving a productive hinge. Because all left intervals end at the same index k, they are linearly nested by inclusion; because all right intervals start at k+1, they too are linearly nested.

Choose H1 with largest left interval and H2 with largest right interval. If H1 also attains the largest right side, or H2 also attains the largest left side, a simultaneous maximal actual hinge already exists. Otherwise their intervals are strictly anti-nested in exactly the configuration of Section 2. Its merger is an actual productive hinge with both extremal sides.

Thus there is one actual rectangle per nonempty gap covering all previous rectangles assigned to that gap, and contained in the exact ground edge support. Every old ground edge has some productive hinge by the prior decomposition, so taking the union of these maximal rectangles recovers every ground edge and no nondemand. This proves the stated packing result for arbitrary ground graph.

It also applies to any actual B5 induced old-vertex neighborhood by deleting all non-neighbor old vertices and their incident comparisons: no old demand path transited an old vertex, so exact retained demands and no-self survive. There is no linear trace or triangle-free assumption.

## 4. A family with arbitrarily many genuine anti-nested interactions

For a transparent actual construction, let m≥2 and take ground roots 0,...,2m−1 in order, with x=2m universal. Build two positive chains from x, L_0→...→L_{m−1} and R_0→...→R_{m−1}, each node represented by a paid matched pair. The left chain node L_i reaches ground leaf i, right chain R_i reaches ground leaf 2m−1−i, and chains point toward their increasing indices. Each chain node uses its positive pole for outgoing chain/leaf arcs and its negative pole for incoming positive arcs.

Add one paid neutral pair n. For every i put an actual comparison between L_i^- and n^- and between n^+ and R_i^-. Thus there are literal neutral hinges L_i^-→n^+→R_j^+ for every i,j, and the opposite orientations via contraposition. All x-reachable chain states are positive, n stays neutral. Exactly the two left/right ground classes form complete K_{m,m}, each root adjacent x, with no same-side ground edges or old self. This follows either by the explicit literal graph or the native audit.

Physical layout after contraction: x at (0,2m+2), L_i=(-1,2(m−1−i)), R_i=(1,2(m−1−i)), left leaf i at (-3,2(m−1−i)), right leaf 2m−1−i at (3,2(m−1−i)), neutral n=(0,m−1). Left/right chain and horizontal leaf edges remain on their respective sides; the neutral rays form two fans to n inside the strip. The x edges to first chain nodes approach from above. The only ray meetings are the intended vertices. Pole groups are consecutive: on each chain node the incoming rootward ray and inward neutral fan ray form its negative pole block, while leaf and next-chain rays form the positive block. At n all left rays form one pole block, right rays the other. Thus separation into paid matching edges is planar. The explicit old boundary order is left leaves top-to-bottom, right leaves bottom-to-top, then x; straight boundary segments may be collinear but are a valid topological disk boundary.

Actual D(L_i)=[i,m−1], D(R_j)=[m,2m−1−j]. All productive hinges are oriented across the same gap. The m² left-to-right pairs include exactly binom(m,2)^2 strictly anti-nested ordered interactions with larger left and smaller right on the first hinge. Their actual physical carriers meet at the single neutral n^+ state; the merger has three literal vertices L_i^-→n^+→R_j^+. The largest actual hinge L_0^-→n^+→R_0^+ provides the whole K_{m,m} rectangle. This family independently exhibits arbitrarily many nontrivial interactions, not merely instances where a maximal pair was obvious because all intervals already nested together.

## 5. Exact native controls

Run `node replay.js` to reproduce `native-summary.json`.

The native program first reconstructs the actual literal graph from comparative physical pole edges and matching map. For each P literal with nonempty ground descendants it searches the neutral induced region from its mate, stopping when it reaches a productive P endpoint. Thus it enumerates all actual productive hinge endpoint pairs, rather than just one chosen carrier per old demand. It verifies intervals disjoint/adjacent, classifies every hinge by its gap, and independently checks a simultaneous maximal actual hinge in each nonempty gap. The union of their complete rectangles is checked to be exactly the learned old ground support.

For each strictly anti-nested pair of actual left-to-right hinges at a gap, the native independently constructs the alternating four-root carriers using actual positive reachability, reversal/contraposition, and literal neutral BFS. It checks every shared physical vertex is identical and neutral, computes the merged actual path through a common state, verifies every literal transition, and confirms the merged productive endpoint pair is actually enumerated in the same graph.

The random actual-network bank has 1,500 distinct learned-support stocks among 51,616 candidate layouts, including 815 with ground triangles. Every stock has independently audited physical rotation and literal BFS support: 11,833 old, 13,564 actual paid pairs, 141,006 audited darts, 4,745 original proper chord crossings. It records 9,456 productive directed hinge endpoint pairs, 4,728 left-to-right pairs, and 3,839 nonempty gaps. All those gaps have actual simultaneous maximal hinges, with 9,182 full rectangle pair checks. 63 genuine strictly anti-nested hinge interactions occur in random stocks; all 63 neutral intersection checks and alternative merged paths succeed (195 total merged-path literal vertices). No failure.

The independent explicitly coordinated two-chain family Section 4 is executed for m=2,3,5,8,12,16, with actual full physical rotation and literal support checks:
| m | actual paid | audited darts | left-to-right hinges | anti-nested actual pairs | verified neutral intersections |
|---:|---:|---:|---:|---:|---:|
|2|5|54|4|1|1|
|3|7|78|9|9|9|
|5|11|126|25|100|100|
|8|17|198|64|784|784|
|12|25|294|144|4356|4356|
|16|33|390|256|14400|14400|

All merged endpoint pairs are actually present, and each maximal rectangle recovers exactly the full ground K_{m,m}. A separate fixed five-pair coordinate witness also exercises one strict anti-nested merge, with full actual physical data retained.

Sections 2-3 prove the general theorem for arbitrary actual plane networks; the finite controls are supplementary. The proof does not depend on the initial chord order or straight-line geometry.

## 6. Scope

This packet strengthens the previous per-edge rectangular cap necessary property into a simultaneous physical maximal-hinge theorem. It does not assert that every ordered graph with a one-rectangle-per-gap cover admits a physical universal-center witness. Different gaps may still interfere. Nor does the number of maximal hinges bound the number of physical hidden pairs, since the actual positive and neutral routing that realizes them may be large. The construction budgets in the controls are not claimed minimal.
