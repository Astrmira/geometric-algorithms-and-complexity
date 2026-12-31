# B5 local Delaunay classification and sharp edge counts for cyclic-side ground graphs

**Status:** exact ordinary B5 theorem, a classification of realizable exact two-element neighborhood-trace graphs when the induced ground demand graph H_A is a cyclic-side graph on m>=5 labeled ground points A. For existence, the outside witness centers may be newly placed in the prescribed circular ground order, and their distinct-center mutual demands are free. Every desired D pair is witnessed by one selected outside center of exactly that ground trace; we do not require preservation of a preassigned outside-center order or a fully specified center-center graph. Necessity holds for any physical B5 witness with those ground demands, either open or closed neighborhood ranges on A, even when the original center family overlaps A. Sufficiency realizes the same pair graph by an actual network with new outside-center witnesses, using the earlier proved rank-two local sufficiency and linear-paid theorem. This is not a claim that arbitrary general B5 fully specified old graphs satisfy a local test.

We give:
1. an exact condition for all long internal and cross-component Delaunay pairs, in terms of an outerplane once-subdivided cactus quotient with monotone port order;
2. free completion by all requested short internal pairs, with canonical gap placements;
3. exact maximal Delaunay edge count for EVERY specified cyclic-side ground graph, and a direct physical construction of the sharp graph;
4. a global edge-count corollary for arbitrary old ground H_A via earlier cell subdivision, but not its sharp global coefficient.

## 1. Definitions and the proposed main-pair criterion

The exact two-trace Delaunay graph of a neighborhood family on A has edge uv iff one selected center has ground trace exactly {u,v}. For a selected outside center, open and closed traces on disjoint A are identical. For necessity we may have other, even internal, centers in the original family.

The earlier general B5 Delaunay results establish the two necessary chord rules:
- any actual ground demand edge and a disjoint-endpoint Delaunay edge cannot alternate;
- a properly crossing pair of Delaunay edges must have an actual ground demand connecting the two endpoint groups.
More precisely, if the pair witnesses are outside and have distinct exact-two traces, a crossing of their two spokes forces their ACTUAL ground roots to be adjacent: the other switch would require the two distinct traces to contain the same ground pair. We use this stronger spoke form.

If H_A is the complete cyclic side-cycle, the classification is simply **all subgraphs of the square of that cycle**. This is proved below. Otherwise cut at a missing ground side and split A into its consecutive path components C, called blocks. Their cyclic order is fixed. Each block is linearly ordered clockwise; its internal distance is integer path-index distance. Mark the following desired D edges as main pairs:
- an edge with endpoints in distinct blocks;
- an internal edge of distance at least three in a block.
All remaining requested D edges are short internal pairs (distance one or two).

For each main pair introduce a distinct abstract outside witness specifying that exact two-element pattern, and seek an order of these main witnesses in the missing-side gaps, i.e. between consecutive blocks, preserving the fixed ground circular order. Collapse each ground block to one boundary point. Each interblock pair contributes a degree-two witness node linked by spokes to its two block nodes; each internal long pair contributes a leaf linked to its own block node (but retains its two original root indices as port labels). Keep the cyclic positions of the center nodes after collapse.

The two conditions are:

**Q1 (quotient outerplane).** The above incidence graph has no proper crossing chords in its collapsed cyclic order, with chords between actual component nodes and witness nodes. In particular its interblock portion is a one-subdivision of a cactus multigraph, as proved earlier; this is not an assumed arbitrary outerplanar quotient that could have crossed or reused ports.

**Q2 (block attachment order).** At each block C, read all selected main witness centers incident to C in their order on the complementary arc, starting after the last ground vertex of C. For any two distinct such centers p before q, and any respective ground root indices a in C of p and b in C of q, require
```
b <= a+1 .
```
A cross-block witness has one root in C; an internal-long witness leaf represents both of its ground root indices, and the inequality tests every choice. Thus roots are arranged in reverse monotone order up to one consecutive ground step.

**Theorem.** For m>=5 with H_A not the complete side-cycle, a simple graph D on A is realizable as an exact two-trace graph with the specified ground H_A and suitable selected center family if and only if some missing-gap placement of its main witnesses satisfies Q1 and Q2. There is no additional constraint on which short internal pairs are requested. Moreover the sufficient construction uses exactly one selected outside center per desired D edge and admits the already proved O(m+|E(D)|) paid bound (other auxiliary centers from that theorem are deleted; from the previous exact Delaunay treewidth theorem |E(D)|=O(m), so here O(m) paid suffices). Between distinct selected centers the learned H relation is free.

For the full-cycle case, every subgraph of the cycle square is realizable with the same linear paid order, and no non-square edge is possible. The quotient-and-order certificate does not need to be searched in that case.

## 2. Necessity of Q1 and Q2 for every actual witness

The necessary quotient and port conditions are the exact structural facts used in the preceding sharp treewidth-four theorem. We briefly reproduce their proof to make the equivalence self-contained at the model level.

A main pair's original witness cannot be internal to A (open inside-center two-traces are the two actual side neighbors of that vertex in one block, and closed inside-center two-traces themselves a side; neither can be cross-block or distance>=3). Moreover its outside center cannot be in a present-side gap ij. If both chosen roots differ from i,j, a spoke to either ground root crosses ij but the center is nonadjacent to both endpoints. If its pair contains i but not j, let k be the second root. Then the k-spoke crosses ij; the Jordan alternatives require either missing center-j adjacency or ground edge k-j. For a main pair the latter is impossible: it would connect two different ground blocks, or put the pair at internal path distance at most two. The case containing j is the mirror. Thus every main witness is in a missing-side gap.

Pick one actual witness for each main pair; they are distinct because their exact two-element patterns differ. Collapse the blocks, retaining their centers in boundary gaps. If projected quotient spokes with different block roots and different centers properly crossed, their original actual spokes would also alternate (each chosen center is outside the collapsed blocks, so order is preserved between distinct block labels and centers). Distinct pair traces exclude the two swapped spokes, and the other switch would force a missing ground edge between different components. Thus no such crossing is possible. Same-root spokes incident to one block and same-center spokes incident to one witness are not proper crossings in the collapsed drawing. For an internal leaf, use either represented root in its block to validate the same argument. Hence Q1.

For Q2 take actual centers p before q in the complementary boundary arc of block C. If one of p's roots precedes one of q's roots by two or more positions in C, their two spokes alternate in order a,b,p,q. Since their exact pair traces are distinct, the switched cross-neighborhood cannot hold; the other switch requires the two ground roots adjacent. They are not, as only consecutive path sides are ground edges. Therefore b<=a+1. This applies to each root of an internal leaf, and to all different center pairs. It completes necessity.

For the full-cycle case, every D pair of cyclic distance>=3 has an outside witness (inside traces have distance at most two). Such a witness cannot lie in any present-side gap, by exactly the preceding local side-crossing argument, since the other root is not adjacent to the other gap endpoint. There are no missing gaps, contradiction. For m=5 every pair already has cyclic distance<=2. This gives the full-cycle upper.

## 3. Sufficiency for the main-pair spokes

Given a placement satisfying Q1 and Q2, expand every block point back into its true ordered ground labels, keeping all main witnesses in their chosen missing gaps. Give every main witness its specified two-element pattern and required spokes ending at those roots. The resulting partial incidence satisfies the two spoke-based local requirements of the earlier rank-two physical theorem.

Every proper crossing of two main spokes with different ground blocks would also be a crossing in the contracted incidence drawing, contrary to Q1. Every proper crossing of two main spokes with roots in the same block C means that, after suitable naming, the first outside center p precedes the second q in the block's complement order and its ground root a precedes the other root b within C. This is simply the alternating order a,b,p,q of their endpoints (the reverse root order is noncrossing). Q2 gives b<=a+1, and distinct roots therefore have b=a+1, a present ground side within C. Thus the opposite-state switch is compatible. Spokes having a common endpoint do not properly cross. Also no main spoke alternates with an actual demanded ground side: its center is in a missing gap, and the open gap of a present side contains no other ground root. Hence the virtual side-spoke local condition holds automatically for main spokes.

It remains to add any requested short internal pairs without spoiling these facts. That is possible freely by a canonical construction.

## 4. Canonical short-pair witnesses

For two consecutive roots i,j within a path block, if their side pair is requested put its witness T_i of exact pattern {i,j} in the present gap (i,j). For any three consecutive roots i,j,k=i+2 within a path block, if the distance-two pair is requested put its witness W_i of exact pattern {i,k} also in gap (i,j). If both T_i and W_i are requested, put T_i first, then W_i clockwise from i to j. The same indexing cyclically works in the full side-cycle case; for m>=5 a distance-two cyclic pair has a unique directed interval of length two, so no ambiguity creates duplicate pair patterns. There are no main witnesses in these present gaps.

Each T_i's two spokes remain in the closed gap sector between adjacent ground labels, and its endpoints of the present-side chord are shared with it rather than properly crossing. Each W_i has short spoke i-W_i within the gap and long spoke W_i-k, with exactly one intervening ground label j. That long spoke crosses the virtual side i-j and the local switch is compatible because i-W_i and j-k are demanded. It cannot cross a different actual ground side with four distinct endpoints: those sides have their own empty-of-ground open gaps, not containing W_i. This proves all side-spoke compatibility involving the new short witnesses.

The following covers proper crossings with other spokes, using only their boundary positions. In the open clockwise arc from W_i to k, the only ground root is j. There are no main centers in this arc (both gaps here are present). Consequently W_i-k can cross a main spoke only when that other spoke has root j, which is adjacent to root k. Its short spoke i-W_i cannot cross a main spoke at all, except sharing an endpoint. T_i spokes likewise cannot cross main spokes.

For crossings among newly added short witnesses:
- T spokes belonging to different ground gaps lie in disjoint gap sectors or share a ground endpoint; no proper crossing. The short spoke of W_i spans only its own gap from i to W_i.
- The relative order T_i before W_i in the same gap ensures that any crossing of W_i-k with a T_i spoke can only be T_i-j, not T_i-i (order i,T_i,W_i,j,k). The two roots j,k are adjacent, so allowed. T_{i+1} lies between j,k with both its endpoints in that closed arc; its spokes do not properly cross W_i-k. Other T spokes cannot cross it, except shared endpoints. No other short spoke creates an improper root connector, since a short spoke of a W_j begins at and lies entirely in its own initial present gap.
- A long W_i-k can cross a long W_h-(h+2) only if that other witness center is in the arc from W_i to k or its other root lies there. The first case requires h=j (W_{i+1} in next gap) and its long root h+2=i+3 is adjacent to k; the second case requires h+2=j, i.e. h=i-1 (with cyclic indices in a complete cycle), and root j is adjacent to k. A common endpoint is not a proper crossing. The first/last positions of a path block omit any W patterns that would cross a missing ground side, so the same argument remains valid near block ends.

These exhaust all crossing possibilities; every proper crossing of two distinct pair spokes has adjacent ground roots, and by the unique patterns its compatible Jordan switch is the opposite-state one. Thus the combined family of main witnesses and all requested canonical short witnesses satisfies the necessary local two-demand rule for all known A-A and A-B demands (center-center edges free). Our exact rank-two side-incidence sufficiency theorem, already proved and independently replayed on actual signed rotations, now constructs a real plane signed comparison/matching network with exactly these A-A and A-B statuses, no self, and the chosen outside witnesses. Their exact chosen trace pairs are distinct and exactly the requested D edges; taking these labels as the selected center family gives precisely the desired Delaunay graph. The corresponding linear-paid construction applies. For the full cyclic side-cycle we take no main witnesses and use just this canonical short placement for any subgraph of the square. This proves the complete criterion.

## 5. Exact maximal edge count per ground path block

Let C be a block of L consecutive vertices. The short internal pairs number at most
```
2L-3  if L>=2, and 0 if L=1,
```
the edge count of the path square. For an internal long pair write its root interval [a,b] along the block with b-a>=3. Its outside witness is ordered against every other internal long witness on the complementary arc of C. Q2 implies that any two long intervals overlap in at most one path edge. Indeed if the witness of [a,b] occurs before that of [c,d], the inequality gives d<=a+1. Reordering by their START indices instead, let a<c. Each long interval has length at least three, so neither is nested in the other and if they overlap then c>=b-1. Starts cannot coincide for distinct long pairs (would overlap at least three). Hence if there are z long intervals, their union of spanned path-edge positions has length at least 3+2(z-1)=2z+1, while the whole block contains L-1 sides. It follows z<=floor((L-2)/2) for L>=2 (and zero if L=1). The bound is achieved by
```
[0,3], [2,5], [4,7], ...
```
taking all intervals ending within the block. Their internal-long centers can be ordered in REVERSE interval order (largest start first) on a missing gap of the exterior arc, obeying Q2, and with all Q1 quotient edges drawn as leaves of that block. Thus the maximum possible internal D edges is at most
```
f(L) = 2L-3 + floor((L-2)/2)  for L>=2,
f(1) = 0.
```
The next section constructs simultaneous attainment in all blocks, including the cross-block edges. When there is only one path block of total size m>=5, the criterion reduces simply to pairwise interval overlap of at most one path edge for its long pairs; every such family can be placed in the unique missing gap by reverse interval order. The upper is attained with all short pairs, giving the exact path-ground maximum 2m-3+floor((m-2)/2). This classifies possible D graphs for the prescribed whole ground path, not merely their edge count.

## 6. Exact cross-block maximum and its simultaneous attainment

Let an incomplete-cycle ground have q path blocks of sizes L_1,...,L_q. As established in the preceding sharp treewidth proof, its cross-block pair quotient multigraph M is a cactus because its one-subdivision by the distinct outside centers in Q1 is outerplane. Every cycle block of length t>=2 adds t-1 new vertices for t edges when traversing a connected cactus from one block, so the edge count is at most two times the number of additional vertices (a bridge adds one of each). Equivalently apply the cactus block-incidence forest to each connected component: for q vertices over all components, |E(M)|<=2(q-1) when q>=1. For a single isolated quotient block there are zero cross edges. The length-two cycle case doubly parallel edges is permitted only when the two component roots can yield distinct pairs.

### 6.1. At least one non-singleton block

Assume some block has length at least two. Then the upper
```
E_max = sum_i f(L_i) + 2(q-1)
```
is exactly attainable for those specified blocks in their given circular order. Here is an explicit main-placement construction satisfying Q1 and Q2.

Select any non-singleton block C as hub. Let the other blocks occur in their fixed circular order after C. For each leaf block T create precisely two distinct cross-block D pairs with two chosen external witnesses, one immediately before T and one immediately after T in the corresponding missing gaps. If T has at least two vertices, use T's first two ground roots 0,1 as the two endpoints on that side, and the hub's root 0 for both pairs. If T is a singleton use its sole root for both, and hub roots 0,1 for the other ends. These are genuinely distinct pairs, different also for different leaf blocks. The quotient graph is a double-edge star, a cactus of length-two cycles sharing just the hub. Its subdivided graph is outerplane in the prescribed block order: write the two witness centers immediately surrounding each leaf block, and fan their hub spokes from C. The leaf-to-its-two-witness spokes stay within the circular sector around that leaf block and do not cross any other hub fan spoke; distinct leaf sectors do not interleave. If two successive leaf blocks share a missing gap, place the preceding leaf's post-center before the following leaf's pre-center.

In EVERY block, take the extremal internal-long intervals [0,3],[2,5],... from section 5, and put their leaf centers in reverse interval order in the missing gap immediately AFTER that block, before its post-cross center if it is a leaf and before the first following pre-cross center if it is the hub. These leaf spokes in the quotient do not cross any other spoke since the new leaves are placed immediately after their own block before any other cross-center in that sector. Therefore Q1 holds including all internal-long leaves. For Q2, at each block all its own internal-long centers come first in its complementary-arc order among its incident center items; they satisfy the reverse interval spacing. All its later cross-block centers have roots of index 0 or 1. Every root of each earlier internal-long center is >=0, so every root of a later cross center is at most the earlier root plus one. The cross centers among themselves also satisfy this inequality regardless of their order. Thus Q2 holds. The canonical short construction independently adds ALL short internal pairs (path-square). The classification theorem supplies an actual physical witness realizing these distinct selected pair traces, with linear paid order.

We attain exactly f(L_i) internal edges in each block and two cross edges per hub-leaf pair, proving the displayed formula. The q=1 case is simply the path case, with no cross witnesses.

### 6.2. All blocks singleton: independent ground

If H_A has no edges, every D pair is cross-block, there are no internal pairs, and the quotient M now coincides with the desired simple D graph itself. It is a cactus, with no parallel edges since A roots are singleton and each D edge is simple. A cactus cycle block has length t>=3, so t edges for t-1 newly attached vertices gives at most (3/2)(t-1); bridges also satisfy this bound. Summing over connected components yields
```
|E(D)| <= floor(3(m-1)/2).
```
This exact order is attained for the fixed circular order: use ground label 0 as hub; pair the remaining consecutive ground labels in twos, and for each pair u,v make the D triangle hub-u-v-hub with a witness on each edge. Its one-subdivision is an outerplane boundary cycle using the order hub, witness(hub,u), u, witness(u,v), v, witness(v,hub), then the next such sector. All these triangles share only the hub. If an unpaired ground label remains, add one bridge from hub and subdivide it by its witness. The quotient incidence is outerplane in the fixed order, and Q2 is vacuous because each block has one root index 0. Classification gives the required actual rank-two pair graph. This proves the independent-ground maximum, and in particular the two-trace Delaunay graphs on independent grounds have the stronger cactus property, not merely ordinary outerplanarity.

### 6.3. Complete cyclic cycle

As already proved, when all m ground sides are present, the exact possible D graphs are subgraphs of the cycle square. Taking every edge has exactly 2m edges for m>=5 (each vertex has four cyclic neighbors), attained by the canonical short witnesses. This closes the third case of the prescribed-side-graph formula.

## 7. Local absolute edge maximum and a general global corollary

For any incomplete side graph with at least one nontrivial block, writing q_2 for the number of blocks with L>=2, the exact formula can be rearranged as
```
E_max = 2m - 2 + sum_{L_i>=2} (floor(L_i/2)-2).
```
Since q_2>=1 and sum floor(L_i/2)<=floor(m/2), this is at most 2m+floor(m/2)-4. It is attained by the single path block L=m. The independent case is smaller. Combining the complete-cycle case gives the sharp local maximum over all cyclic-side graphs on m>=5 ground labels:
```
max(2m, 2m+floor(m/2)-4).
```
This is a statement about a side-only ground demand graph (e.g. one cell of the general physical ground-demand subdivision).

A useful global corollary for genuinely arbitrary feasible ground H_A is the universal inequality
```
|E(D(A,B))| <= 3m-5    for m>=3 .
```
Proof: take the maximal noncrossing true-ground-demand subdivision as in the sharp treewidth theorem. In a cell of size m_C, every local true demand is a side. The local D graph containing the globally required D edges may be augmented with ALL true H_A cell sides while preserving its main-pair certificate, since adding actual sides as pair traces is just adding canonical short pairs inside blocks, or in the full cycle's local square. Thus the edge count for this augmented cell graph is bounded by the exact local maximum proved above for m_C>=5, and it is at most 3m_C-5: complete cycle contributes 2m_C<=3m_C-5, incomplete max 2m_C+floor(m_C/2)-4<=3m_C-5, and independent fewer. For m_C=3,4 the trivial simple-graph bound suffices instead. Call d the number of chosen diagonals. The sum of cell sizes is m+2d, and the number of cells d+1. Every global D edge lies in a cell, and every chosen subdivision diagonal is a true ground side counted in both incident augmented cell graphs. Summing and subtracting at least d duplicated chosen sides gives
```
|E(D union chosen diagonals)|
 <= sum_C (3m_C-5) - d
 = 3(m+2d) - 5(d+1) - d
 = 3m-5.
```
This improves the immediate partial-four-tree linear edge bound. We make no claim that 3m-5 is sharp for arbitrary global ground graphs: witness placement across shared sides constrains simultaneous attainment of the local maxima, and this exact global density question remains separate. Likewise the exact formula above pertains to ground side patterns; it cannot be used to replace the actual arbitrary global H_A by a single side cycle.

## 8. Exact native validation

The included replay first starts from real physical signed witnesses (hidden trees, rational chord layouts, nonbipartite arrangements, and actual rank-two augmented/deleted networks) and their learned conflicts verified by rotation and literal BFS. On actual arbitrary grounds it cuts into maximal ground-demand cells, chooses actual witnesses of every exact two-trace pair, retains the original main-witness order, checks Q1/Q2 directly, and then REPLACES all short-pair placements with the canonical short placements of section 4. It builds the new actual physical network using the rank-two auxiliary-singleton construction, learns and verifies all prescribed A-A and A-B demands/no self, deletes auxiliary olds with an independent literal BFS check, and verifies that taking only the intended outside centers gives exactly the same D graph on the cell. It does this for both open and closed actual target range families; the newly chosen outside-center traces agree with either target.

In 139 source physical stocks and 454 ground restrictions it reconstructs 276 actual/target cell graphs, with 2342 short, 123 long, and 198 cross-block target pairs, and directly checks 3452 quotient pair noncrossings and 654 monotone port inequalities. The reconstruction does not keep the original short-witness placements or rely on B-B identities. Separate tests generate the exact single path and full-cycle maximum for every m=5,...,18 (28 full physical stocks), including the path value 41 at m=18 and full-cycle value 36. The final additional 400 extremal double-star/independent-windmill constructions cover all ordered path-block length compositions of m=5,6,7,8 and random compositions of m=9,12,16,20. Every claimed exact formula is verified by the actual physical reconstruction and exact outside-pair traces, not by merely drawing the target quotient. Larger representative native cases are recorded in the summary. The physical generators used for these controls are not the proof of necessity or sufficiency; the analytic criterion above supplies the unrestricted cardinality theorem.

This packet isolates a complete structural classification of LOCAL two-trace neighborhood graphs when ground demands are side-only (one cell), and their sharp prescribed-ground edge counts. It is not a general exact B5 optimum paid price for a fully specified old graph H, and does not conflate local center placements with simultaneous global cell reconstruction.
