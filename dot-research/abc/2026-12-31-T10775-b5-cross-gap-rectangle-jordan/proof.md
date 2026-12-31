# B5 arbitrary-ground universal-center rectangle-level Jordan compatibility and a minimal new fixed-order obstruction

**Status: proved general necessary compatibility, two rigorous six-old obstructions, exact finite feasibility classification through five ground roots.** This builds on the independent actual neutral-hinge interval and same-gap fusion theorems. No sufficiency beyond the stated small range is established.

## 1. Rectangle-level crossing law

Let x be the universal old center; P denotes literal states reachable from x^+, P* their mates, and all other states neutral. We use the actual productive neutral hinges defined in the sibling packets.

Suppose two actual productive hinges have nonempty disjoint descendant interval pairs A×B, C×D, with A before B and C before D in the ground order. Write their actual hinge paths as v_1*→w_1 and v_2*→w_2, so A=D(v_1), B=D(w_1), C=D(v_2), D=D(w_2). Each pair is a complete demanded rectangle in the original graph.

Choose any four distinct original ground roots a∈A, b∈B, c∈C, e∈D such that a-b and c-e alternate in circular order. Then at least one of the following SIX conditions must hold:

(PP) a∈C and c∈A.

(SS) b∈D and e∈B.

(PS) a∈D and e∈A.

(SP) b∈C and c∈B.

(NS) the full additional rectangles A×D and C×B are demanded.

(NO) the full additional rectangles A×C and B×D are demanded.

A rectangle demand in (NS),(NO) means every cross pair is demanded and all its endpoints are distinct: if the two sets overlap, the condition fails because an old self demand is prohibited. This is more stringent than merely requiring one of the two switched pairings between the chosen four roots.

### Proof

Construct actual simple literal carriers L1:a^+→b^- along the first given neutral hinge, L2:c^+→e^- along the second, by the actual contrapositive descendant prefix, neutral hinge, and positive descendant suffix. Each segment can be chosen simple, and belongs respectively to the disjoint P*, neutral, P regions. Each entire carrier projects simply to the physical contracted plane graph, because its old positive source cannot reach both mates (otherwise self). Both carriers have no old transit. Their four distinct boundary endpoints alternate, so by Jordan separation the physical carriers meet at an interior vertex. If they share an edge, it has shared vertices; old endpoints cannot be used as transit. Consider the states meeting at any such physical vertex.

- **PP:** Both are prefix P* states, therefore equal as literals, say h. Use L1 prefix a^+→h and L2 remaining prefix h→v_2*; contraposition yields v_2→a^-, so a∈C. Swap carriers to get c∈A.
- **SS:** Both are suffix P states and equal as literals. The portions w_1→h of L1 and h→e^- of L2 yield e∈B; swapping gives b∈D.
- **PS:** L1 meets at h∈P*, L2 at mate(h)∈P. Contrapose the L1 segment h→v_1* to get v_1→mate(h), then follow L2 to e^-; e∈A. Contrapose the L1 prefix a^+→h to obtain mate(h)→a^-; precede by L2's w_2→mate(h), giving a∈D.
- **SP:** L1 meets at h∈P, L2 at mate(h)∈P*. Contraposing the remaining L2 prefix from mate(h) to v_2* yields v_2→h. Follow L1 suffix to b^-; b∈C. Contrapose the incoming L2 prefix c^+→mate(h) to h→c^- and precede by w_1→h from L1; c∈B.
- A meeting of a neutral and a P/P* state is impossible: neutral physical pairs contain neither a P nor a P* state.
- **NS:** Both carriers meet at the same neutral literal h. Concatenate v_1*→h→w_2, using first hinge prefix and second hinge suffix, and v_2*→h→w_1 with the roles reversed. For arbitrary roots in the paired descendant sets, append/precede the corresponding actual positive paths and their contrapositives. This yields every demand in A×D and C×B. Any overlap would create self; thus these rectangles are genuine demand rectangles if this meeting occurs.
- **NO:** Both meet neutral but at opposite mates h on the first and h* on the second. Contrapose the second hinge prefix v_2*→h* to obtain h→v_2. Then the first hinge prefix v_1*→h yields v_1*→v_2. Attaching the two descendant paths gives every demand in A×C. For the other sides, contrapose the first hinge suffix h→w_1 to obtain w_1*→h*, and append the second suffix h*→w_2; attaching descendants gives every demand in B×D. Again any overlap would be self, prohibited.

One of these cases is forced by the actual intersection. Every literal direction above uses actual same or opposite state, not traversal through a physical mate as a free implication; all concatenations are actual paths in the implication graph. This proves the law.


### Stronger distinct-gap form: only the four membership cases are needed

For the packing cover, distinct rectangles occur at distinct gaps. Suppose first rectangle has gap k and the second gap q>k. Write A=[l,k], B=[k+1,r], C=[p,q], D=[q+1,s].

Case NS, identical neutral states, cannot actually occur at ALL between these two different gap hinges. The actual spliced neutral path v_1*→w_2 described in NS would itself be a productive neutral hinge (all strictly internal literals remain neutral, and loops can be removed). Its exact descendant intervals A and D have at least the omitted ground roots indexed k+1,...,q between them. They are not adjacent, contrary to the prior actual hinge interval theorem.

Case NO, opposite neutral states, gives productive actual neutral paths v_1*→v_2 and w_1*→w_2, by the exact contraposed hinge subpaths described above. Therefore A,C must themselves be disjoint adjacent intervals; since A ends k and C ends q>k, this forces C=[k+1,q]. Similarly B,D disjoint adjacent forces B=[k+1,q]. Thus B=C, and for any chosen roots b∈B,c∈C, both b∈C and c∈B hold. Case SP's membership condition is automatically satisfied even if a physical neutral opposite meeting was used instead of a prefix/suffix meeting.

Consequently for any actual pair of distinct-gap productive hinges and any alternating roots, at least one of PP,SS,PS,SP holds purely as a set-membership condition. This is a stronger physical statement than the general six-case law; it does not presume the extra neutral rectangles are absent/present in G.

### Exact arithmetic form of the distinct-gap pair condition

For fixed intervals A=[l,k],B=[k+1,r],C=[p,q],D=[q+1,s] with k<q, the requirement that every four distinct alternating roots satisfy one of PP,SS,PS,SP is equivalent to forbidding all of these three inequalities:

(1) l < p ≤ k.  (Left descendant intervals overlap without containment.)

(2) q+1 ≤ r < s.  (Right descendant intervals overlap without containment.)

(3) p < l and r > s.  (Simultaneous outward strict containments in opposite directions.)

Here (1),(2) say the left-interval family and the right-interval family must each be laminar: two sets are disjoint or one contains the other. Condition (3) is the additional compatibility between both sides.

Necessity:
- If (1) holds, choose alternating roots a=l,c=p,b=k+1,e=q+1. All lie in their appropriate sets, but PP fails since a∉C, SS since b∉D, PS since a∉D, SP since c∉B.
- If (2) holds, choose a=k,c=q,b=q+1,e=s. PP fails since c∉A, SS since e∉B, PS since a∉D, SP since b∉C.
- If (3) holds, choose the other alternating pattern c=p,a=l,e=s,b=r. PP fails since c∉A, SS since b∉D, PS since a∉D, SP since c∉B.

Conversely suppose none holds. For alternating order a<c<b<e:
- If c≤k, then p≤k. By absence of (1), p≤l≤a; also c≥l. Thus both a∈C,c∈A, giving PP.
- If c≥k+1 and b≤q, then c∈B and b∈C (using c<b and both in their original sets). This gives SP.
- In the remaining case c≥k+1,b≥q+1, we have r≥q+1 and absence of (2) gives r≥s≥e. Thus b∈D,e∈B, giving SS.

For the other alternating order c<a<e<b, if c≥l then c∈A,a∈C and PP holds. Otherwise p≤c<l. Here b>e≥q+1 implies r≥q+1; absence of (2) yields r≥s. If b≤s, SS holds because e∈B,b∈D. If b>s, then r>s together with p<l gives forbidden (3). Thus at least one membership case holds. These are the only two alternating orders of the two left-to-right ground carriers.

This proves exact equivalence. It is purely a combinatorial pair test on two actual interval rectangles; it does not depend on ground graph edges once the chosen rectangles are supported. No statement that such compatible interval rectangles always glue physically is made here.

## 2. Ordered graph-level necessary cover condition R

By the sibling maximal-hinge theorem, a real graph has a cover of its exact ground support by at most one nonempty adjacent-interval rectangle per consecutive ground gap, each supplied by an actual productive neutral hinge. In addition, by Section 1, for every pair of chosen rectangles and every four distinct alternating roots within their cross products, at least one of PP,SS,PS,SP,NS,NO holds.

Call existence of such a support-exact one-per-gap set of pairwise compatible rectangles condition R6. The stronger actual distinct-gap version R4 requires the four membership cases, equivalently forbids (1)-(3) above. Thus both R6 and R4 are necessary, with R4 at least as restrictive; in the exact small enumeration below they give identical counts. We use R to refer to the common filter counts in that range. This is an explicit necessary finite graph condition; the rectangles must be compatible as **sets**, not by separately choosing an ordinary Jordan switch for each one of their edges. It uses no fixed geometric layout. A real network must pass it, but its sufficiency for arbitrary ground size remains open.

The checker must allow all possible complete adjacent-interval subrectangles, not just graph-inclusion-maximal candidates, because enlarging a candidate geometrically unsupported rectangle could spoil its compatibility with other gaps. The actual-packing theorem guarantees maximal only among actual productive hinges at that gap, not among all graph-complete rectangles.

## 3. Main small counterexample: square of the five-root path

Ground order 0,1,2,3,4, followed by universal x. The demanded ground graph is the square of the ordered five-vertex path:
G = {01, 02, 12, 13, 23, 24, 34}.
All other ground pairs (03,04,14) are forbidden.

### 3.1. All earlier necessary checks pass

All proper crossing tests reduce to the following inventory: ground-ground 02 with 13 and 13 with 24, and ground-spoke 02 with x1, 13 with x2, 24 with x3. (There are five proper crossings; other pairs have a shared endpoint or do not alternate.) For the two ground-ground crossings the compatible switched pairings are respectively {01,23} and {12,34}. For the three ground-spoke crossings the intermediate root is adjacent to BOTH endpoints of the long ground edge. Thus J passes. The earlier exclusive-tag F* order constraint is vacuous for these double-neighbor intermediate roots. The full per-edge rectangular cap Q passes. Indeed the four exact gap rectangles

{0}×{1,2}, {1}×{2,3}, {2}×{3,4}, {3}×{4}

already cover all seven demanded ground edges, proving the graph-only one-per-gap cover as well.

Nevertheless this stock admits no actual planar signed matched-pole realization, regardless of number of paid pairs or curved layout.

### 3.2. Every actual hinge of a long edge has two precisely specified possibilities

By the actual adjacent-interval hinge theorem, any actual carrier of the edge 13 obtains a productive hinge containing roots 1 on its left and 3 on its right. Its gap between them is either k=1 or k=2 (using indices zero-based). If k=1, its exact rectangle is {1}×{2,3}: left extension to include 0 would require forbidden 03, and right extension to include 4 would require forbidden 14. If k=2, its exact rectangle is {1,2}×{3}, by the same forbidden exterior pairs. There are no other possibilities, because its two descendant intervals are adjacent and contain 1,3.

Similarly the only possible actual rectangles containing edge 02 are {0}×{1,2} at gap 0, or {0,1}×{2} at gap 1. Extension to root 3 across either cut is forbidden by 03. The only possible actual rectangles containing edge 24 are {2}×{3,4} at gap 2, or {2,3}×{4} at gap 3; extension left to root 1 is forbidden by 14. These are exact physical hinge restrictions, independent of a drawing.

### 3.3. Case k=1 for edge 13

Suppose its chosen actual hinge is C×D={1}×{2,3}. Choose an actual productive hinge for edge 02. If at gap 0, its rectangle is A×B={0}×{1,2}. The original roots 0,1,2,3 alternate for carriers 02 and 13, with (a,b,c,e)=(0,2,1,3) in the crossing law.

PP fails since 0∉C. SS fails since 3∉B. PS fails since 0∉D. SP fails since 2∉C. NS fails because A×D contains forbidden 03. NO fails because B∩D contains root 2 (old self). Every possible physical meeting class is excluded, contradiction.

Thus edge 02 must use its gap 1 hinge {0,1}×{2}. It and the gap 1 hinge for edge13 have strictly anti-nested sides. The actual same-gap fusion theorem then yields a productive hinge {0,1}×{2,3}. Its rectangle demands 03, forbidden. Contradiction.

### 3.4. Case k=2 for edge 13

By exact reflection of the ground order (0↔4, 1↔3, 2 fixed), use edge24 instead of edge02. Explicitly A×B={1,2}×{3} for edge13; if edge24 uses gap3 C×D={2,3}×{4}, then carriers 13 and 24 alternate at (a,b,c,e)=(1,3,2,4). PP fails because 1∉C; SS because 4∉B; PS because 1∉D; SP because 2∉B; NS because A×D contains forbidden 14; NO because A∩C contains root 2. Thus edge24 must use gap2 {2}×{3,4}. Same-gap fusion of these two rectangles gives {1,2}×{3,4}, demanding forbidden 14. Contradiction.

Both cases impossible. This proves actual arbitrary-budget nonrealizability of the fixed-order square-path stock. Unlike the next comparison stock, the full old graph is not complete multipartite (its nonedge graph on 0,1,2,3,4 is a three-edge path on 3,0,4,1 plus isolated 2).

### 3.5. Positive comparison with only the last two ground roots swapped

The SAME graph with circular ground order 0,1,2,4,3,x is actually realizable. A concrete native witness uses old positions 0,...,5 in this new order on the increasing parabola (t,t²) at exact integer values
t=(40,83207,121293,165102,241742,300833).
Use all demanded chords in the new order. There are exactly five proper crossing sign choices (in lexicographic pair-of-chord-indices order) (1,1,0,0,0), using the incoming/outgoing strand convention of the physical replay. The resulting network has 11 paid pairs, 102 actual plane darts, 19 face walks, 34 physical vertices including the auxiliary boundary cycle; literal BFS gives exactly all 12 old demands and no self. Full comparison edges, matching pairs and rotations are in the native summary; exact crossings and their rational order are independently recovered from these t values. This is a genuine order obstruction, not an unordered contradiction of the same graph.

## 4. Second small failure (known multipartite geometry)

For comparison use ground G'={01,03,12,13,14,23,34}, same order 0,1,2,3,4,x. This is the complete multipartite graph on the full old labels with independent color {0,2,4} and singleton colors {1},{3},{x}; that color has three circular runs. Its infeasibility was already covered by the prior general multipartite classification, and is not asserted here as a new graph-specific no-go.

It is useful as an independent test that even the full prior local/fan and graph-cover conditions are insufficient. Ground crossings include 03 and14, with compatible ordinary switched pair 01,34. The ground/spoke crossings pass J because at least one endpoint is adjacent to every intermediate root. The exclusive fan test passes: for 03, root1 is dual-neighbor and root2 is only neighbor of3; for14, root2 is only neighbor of1 and root3 is dual-neighbor. Q and the one-per-gap cover are witnessed by {0}×{1}, {1}×{2,3,4}, {0,1,2}×{3}, {3}×{4} at gaps 0,1,2,3.

The actual edge03 hinge is forced to gap2 (02 forbidden), exactly A×B={0,1,2}×{3} (04 forbidden). Edge14 hinge is forced to gap1 (24 forbidden), exactly C×D={1}×{2,3,4} (02 forbidden). Their endpoints 0,1,3,4 alternate. PP fails since 0∉C; SS fails since 4∉B; PS fails since 0∉D; SP fails since 3∉C; NS fails because A∩D contains 2; NO fails because A∩C contains 1 (also B∩D contains 3). Thus the rectangle-level crossing law separately proves the no-go without invoking old multipartite theory.

## 5. Exact small classification and native validation

Run `node replay.js` to reproduce `native-summary.json`.

For each d, enumerate every labeled ground support in its fixed linear order. No ground triangle filter is used. As exact necessary J tests:
- the nonedge orientation along the ground order must be transitive, equivalent here to the center-spoke crossing tests;
- every two alternating ground demand edges need a compatible ordinary switched pairing.

For each J-passing stock compute the exclusive-tag F* test and each edge's all-interval full rectangle Q test. Then independently compute ordinary one-per-gap complete rectangle cover by exact exhaustive branching on an uncovered edge. This ordinary cover search can restrict to graph-maximal rectangles because no compatibility is being tested, so extending a complete rectangle only adds other demanded pairs. For compatibility condition R, however, enumerate ALL complete adjacent intervals l≤k<r (including non-maximal ones). Build their exact edge supports and the separate six-case and four-case compatibility tables from Section 1, then do exhaustive search choosing at most one rectangle per gap and only compatible pairs. The recursion picks an uncovered edge and branches over all currently allowed options containing it. Every solution has a branch covering that edge, so the search is complete.

Exact counts through d=7:

| d | full J | J+F* | J+F*+Q | + ordinary one-cover | + compatibility R | newly excluded by R |
|---|---:|---:|---:|---:|---:|---:|
|2|2|2|2|2|2|0|
|3|7|7|7|7|7|0|
|4|37|35|35|35|35|0|
|5|258|218|218|218|216|2|
|6|2146|1559|1559|1559|1518|41|
|7|19938|12215|12215|12215|11631|584|

The d=0,1 cases are trivial. Every stock with d≤5 surviving the earlier J+F* tests, EXCEPT precisely the two proved impossible stocks of Sections 3,4, was explicitly realized using actual signed chord crossings in generic exact rational layouts; the actual paid graph rotation and full old literal support audited. The generator tries all locally compatible crossing sign assignments in each tested layout, and only takes success as evidence of feasibility; no failed layout is used as a nonrealizability argument. The two missing stocks are ruled out separately by the universal geometric proofs. Thus the necessary condition J+F*+Q+one-cover+R is exact for the physical fixed-order universal-center model through five ground roots. This proves the main counterexample is minimal ground size for separating these necessary tests from previous ones, within that fully enumerated range.

For d≥6, the counts for R are necessary-filter counts ONLY, not asserted real feasibility or completeness counts. No negative layout test has been substituted for a proof.

The small positive physical bank comprises 260 stocks (d=2,...,5), 1,505 old labels, 2,587 actual paid pairs, 23,836 audited physical darts. It uses 1,384 compatible-sign trial assignments in total under its prescribed rational-layout search. The two separately proved no-go stocks are exactly masks 757 and 947 at d=5.

The separate double-neighborhood arithmetic check for R4 exhaustively tests each candidate pair's forbidden-inequality criterion against direct enumeration of every alternating endpoint quadruple. Its complete d=2,...,7 compatibility-cover counts are exactly the R counts in the table, with identical exhaustive branch-node counts in the native runs. Thus this finite bank does not distinguish the filters R6 and R4, but the stronger actual distinct-gap theorem follows independently from the adjacency of productive neutral intervals.

Further physical controls: 1,000 distinct-support genuine no-self signed comparison networks among 26,567 random candidate layouts (516 grounds with triangles), 7,655 old labels, 8,702 paid pairs, 90,574 audited physical darts. For each actual maximal productive hinge at each gap, compute exact interval sets and independently construct the old-to-old carrier for every alternating endpoint quadruple of two different gaps. Across 2,431 maximal rectangles, 2,254 different-gap rectangle pairs and 820 actual alternating carrier pairs, there are 270 PP meetings, 305 SS meetings, 127 PS meetings and 238 SP meetings, verifying the exact literal state and required set memberships at every shared physical vertex. There are no neutral-neutral meetings in this bank; the positive alignment theorem is nevertheless proved for arbitrary networks above, not inferred from this absence. The explicit positive reordered P5-square stock has one alternating pair and a true SP meeting. All physical controls are exact with no self.

## 6. Scope

The result supplies a genuine non-multipartite fixed-order obstruction not ruled out by the former per-edge J+F* or full Q or ordinary rectangle cover tests. The exact five-ground classification is finite but exhaustive; the cross-gap interval compatibility necessary law is general and physically proved. A complete arbitrary-rank single universal center sufficiency characterization and minimum paid price remain open. No novelty claim is made for the prior known multipartite obstruction or for graph-only cover feasibility beyond the precise geometry proved here.
