# A3: Sharp crossing-cover 2 beta at the unique unrestricted optimum; counterexample to optimizer halving

This resolves the question in the preceding a3-optimal-sharp-rng-defect packet, Section 5. The proposed sharper crossing-cover bound tau_cross(U)<=beta for an actual Euclidean optimizer is **false**. In fact its largest possible ratio is exactly 2, just as for merely feasible graphs.

**Theorem.** For every b>=1 there are 8b actual planar sites, no three collinear and all unordered pair distances distinct, whose unique unrestricted minimum-total-Euclidean-length strict navigating graph G has cycle rank beta=b, exactly 2b RNG defects and 2b Gabriel defects, and whose minimum number tau_cross(G) of original edges to delete to leave a plane graph equals 2b. Deletion does not impose subsequent navigation; it is the ordinary vertex-cover number of the crossing graph. Thus sharpness does not depend on a badly chosen nonoptimal navigator. For a universal upper 2 beta, any proper pair of crossing chords contains at least one non-Gabriel edge, and the already proved defect theorem gives q_Gab<=2 beta.

## 1. The eight-site base: two opposite exterior target constraints force both crossing pairs to survive length optimization

Use the six-site strict navigating cycle from the earlier feasible-crossing example, in its cyclic row order, and add two opposite far leaves:

0=(17,14),1=(14,14),2=(15,17),3=(8,25),4=(9,24),5=(9,23),6=(10009,9024),7=(-9996,-8995).

All n=8 sites are in actual general position and all 28 pair distances are distinct. Let G be the cycle 0-1-2-3-4-5-0 plus edges 46,17. Exact rows force F={01,12,34,45,46,17}; the only unpaid rows and all their legal paying edges are:

0->6: 02,03,04,05,06.
2->3,4,5: 23,24,25.
2->6: 23,24,26.
3->7: 03,13,23,35,37.
5->0,1,2: 05,15,25.
5->7: 05,15,57.

These claims follow by direct squared distance comparisons over the supplied integer stock. In particular G=F union {23,05} serves all rows and has residual length sqrt(113)+sqrt(145). Any additional edge touching a distant leaf (apart from those forced) alone costs much more than this residual length (in fact >10000>24). Thus such edges can be excluded from any competing optimum. The rows then have the following four group conditions: choose one edge from each of

A={02,03,04,05},
B={23,24},
C={03,13,23,35},
D={05,15}.

The overlap 25 cannot pay groups B or D because of the external target rows. Relevant squared lengths are 02=13,03=202,04=164,05=145,23=113,24=85,13=157,35=5,15=106.

If both 23 and 05 are included, they pay all groups, and adding any other edge strictly increases total length. If 23 included but 05 omitted then group D forces 15 and A needs an extra edge costing at least sqrt(13). These cost more than 05 because sqrt(106)+sqrt(13)>sqrt(145) (square both sides and use sqrt(1378)>13). If 24 included instead of 23 but 05 retained, group C needs an extra edge costing at least sqrt(5), so costs exceed the candidate because sqrt(85)+sqrt(5)>sqrt(113) (square; sqrt(425)>11.5). If 24 and 15 but neither 23 nor 05, groups A and C together need extra cost at least sqrt(13)+sqrt(5): if covered by one edge, the only common choice 03 costs sqrt(202)>sqrt(13)+sqrt(5); otherwise the two individual minima give this lower bound. The same two strict comparisons prove cost strictly exceeds candidate. This establishes unique global optimum G by a complete case split over all feasible competitor sets, not just cycles.

G has eight edges on eight sites, connected, beta=1. Its two edge-disjoint proper crossings are {05,12} and {45,23}; note the second pair uses one F edge though the first pair uses 05. Each crossing requires at least one deletion, and since the edge pairs are disjoint at least two distinct deletions are necessary. The earlier upper gives tau_cross=2 exactly. In particular q_Gab>=tau_cross=2 and q_Gab<=q_RNG<=2 beta forces both precise defect counts. More directly, 05 has strict diametral witness 2 (13+72=85<145), and 23 has witness 5 (72+5=77<113). The two long leaves are unshared new stations; they are the geometric mechanism distinguishing the optimum from the earlier six-site bare cycle, for which a shorter tree existed.

## 2. Exact optimal gluing

As in the earlier sharp-defect family, use a common similarity (x,y)->(10x+9y,-9x+10y). The transformed stock is

0=(296,-13),1=(266,14),2=(303,35),3=(305,178),4=(306,159),5=(297,149),6=(181306,159),7=(-180915,14).

All x coordinates distinct. Every vertex except 6 has a G neighbor strictly to its right; every vertex except 7 has a G neighbor strictly to its left (direct edge list check). Choose D=10^12 and translate b copies horizontally by kD, k=0,...,b-1. Include every local copy of G and connect 6 in copy k to 7 in copy k+1 by one bridge.

All local rows are paid. For any target in a copy to the right, a source not at its right gate can improve by moving to a local neighbor of larger x. The minimum positive x difference is 1. In coordinates relative to the source copy, the x term of squared-distance improvement is at least 2(D-180915), whereas the absolute remaining y term plus squared-norm difference is bounded by 2*178*191+2*(181306^2+178^2), far smaller. At the right gate, the bridge into the next copy is improving: either the destination target is in that copy and its distance becomes at most the within-copy diameter < 363000, or the target is farther and moving across the bridge reduces x separation by D-362221, with y differences bounded by191. The analogous leftward neighbors and bridge are improving for targets to the left. Therefore the aggregate is strict navigating.

For any feasible graph on the aggregate, every induced local graph must itself navigate since all outside points are farther than any same-copy source-target distance. Thus its local cost is at least the sum of the local unique optimum costs, equality requiring precisely the G copies. Its edges between copies also form a connected contracted graph, whose minimum possible cost is uniquely the prescribed bridges: across any two distinct copies i<j, the unique smallest x gap is between 6 of i and 7 of j, gap (j-i)D-362221. Any alternative endpoint pair increases x gap by at least 1, giving squared x penalty >191^2, the maximum possible y-square advantage. Across a cut after copy k the adjacent copies k,k+1 then give unique smallest distance (larger copy separations only increase the gap). By the MST cut property every such bridge is forced in the unique cheapest contracted spanning tree; any additional edge increases total cost. The candidate aggregate achieves both local and inter-copy lower bounds, hence is the **unique unrestricted minimum-length navigating graph**.

It has 8b+(b-1) edges on 8b vertices, hence beta=b. Every local crossing pair survives, and all 2b pairs have disjoint sets of edges. Thus tau_cross>=2b. The universal upper forces equality, as well as q_Gab=q_RNG=2b.

## 3. Make the aggregate strictly general position

The translated precursors may have distance equalities across copies and collinear triples. All decisive conditions above have strict margins: local distance comparisons are strict because local pair distances distinct, local cost optimum comparisons strict, outside local-target impossibility strict, bridge cut inequalities strict, all navigating rows have some strict witness, and all 2b proper crossings strict. For each fixed b there is an open neighborhood preserving them. Perturb all coordinates generically inside it, avoiding the finitely many collinearity and pair distance equality algebraic hypersurfaces. There exist rational such perturbations, and they preserve exact uniqueness of the optimal aggregate by the same decoupled lower-bound proof, regardless of changes in unused external comparisons. This produces actual GP stock with unique nearest neighbors and all unordered distances distinct. It preserves the original 2b genuine crossing pairs and the universal upper, hence both defect counts and crossing-cover optimum remain exactly 2b.

## 4. Independent exact control

check.js implements BigInt orientations, squared distances and length bounds by integer square root at denominator 10^9. It derives every F and residual row exactly. All nonforced edges whose lower cost exceeds the upper bound on the whole candidate residual can be excluded independently of their row coverage, since the other costs are nonnegative and F compulsory. Base excludes all11 other leaf-touching edges, exhausts all 2048 residual masks of 11 local remaining edges, confirms 1060 feasible, and every competitor has residual lower endpoint >=23497207012/10^9 while G's enclosed residual is [22671740390,22671740392]/10^9. Actual crossing pairs are enumerated and checked edge-disjoint.

The same checker instantiates b=1,2,3,5,10,20 with 41 total copies, then independently generates actual GP tiny rational perturbations (integer scale 10^6 with jitter <=1000), checks all 17084 distinct squared distances and 764600 triple orientations, all 34168 global strict rows and the external-local helper exclusion, all 97280 cut pair checks, all 42 actual local optimizers (including base), 86016 pruned residual masks, 44478 strict competing feasible local costs. Every stock satisfies q_RNG=q_Gab=2b, each local stock exhibits the two distinct actual crossings (84 pair certificates including base). This is a fully finite independent control of the general analytical construction, not an extrapolation by search.

**Scope correction / chronology.** In the previous six-station optimum paper we stated the optimizer crossing-cover <= beta as an open and experimentally plausible conjecture. The above exact eight-site stock falsifies it. That earlier raw q sharp theorem remains true; no earlier proof is discarded. This new theorem is an actual length-optimal result about the crossing graph. It does not resolve the distinct cost ratio conjecture T(beta)<=beta+1, nor imply that merely deleting these edges leaves navigation.