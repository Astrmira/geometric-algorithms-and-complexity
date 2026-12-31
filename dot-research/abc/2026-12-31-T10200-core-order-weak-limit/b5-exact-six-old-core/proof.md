# B5 exact three-ground, three-pair-centers circular-order classification

**Status:** complete finite classification for this partial old-incidence family: three ground vertices A,B,C spanning K3, three distinct outside selected centers X={A,B}, Y={B,C}, Z={A,C}, arbitrary prescribed old circular order, mutual center edges/free. All old self forbidden. Exactly 27 of the 60 normalized circular orders are physically realizable and 33 are physically impossible, with no paid budget restriction. This is a finite exact theorem for this natural rank-two core, not all B5. It completes the 27 previously unresolved circular orders in the forced odd-triangle packet, using exact known-geometry obstructions, not claiming that earlier failed straight-layout tries establish impossibility.

## 1. Exhaustive normalization and completions

Fix A first around the circle, and read clockwise so that B precedes C (reverse the whole embedding if needed). With the three remaining center labels and two remaining ground labels, this gives exactly 5!/2=60 circular orders. The labels are not permuted artificially, and their ground traces remain specified throughout. The earlier census already produced all 27 physical witnesses used here, including each actual comparison/matched pair/rotation and literal BFS. A physical witness must induce a COMPLETE exact graph H on its six old vertices. The nine known ground-ground and ground-center demands and three absent ground-center pairs are fixed; only XY, XZ, YZ are unspecified. There are precisely 2^3=8 completions for each order. Every possible actual witness (including arbitrary hidden comparisons and curvilinear carriers) induces one of these 480 completed graphs. We will determine partial-order feasibility by exact necessary obstructions on the completed graphs, plus actual positive witnesses of the partial orders.

In the replay, use labels 0,1,2 for A,B,C, label 6 (3+3) for X, 9 (3+6) for Y, and 8 (3+5) for Z. The center bits within a particular completed graph are the three pairs of centers in their observed circular sequence, in lexicographic position-pair order (not fixed label order). Every adjacency status is evaluated from the observed labels. Each completion's explicit mask is stored together with its order.

## 2. The three exact necessary tests

**J (ordinary local Jordan).** For any two demanded edges with four distinct alternating endpoints, one of the two switched demand pairings must be entirely present. If neither is present, reject this completed graph. This is the usual physical Jordan switch, not a test of straight-line realization. With all old pairs specified, if exactly one switched pairing is present then the corresponding sign at EVERY physical shared vertex of these two oriented carriers is forced.

**H (the proved forced negative-triangle holonomy).** In the preceding signed-carrier packet we proved: for three pairwise alternating demanded carriers with forced relative signs whose product is -1, reorient them by globally consistent endpoint flips to make all three switches opposite. Their three selected starts must then alternate with their ends in the six-endpoint order. Otherwise no physical plane/no-self realization exists. The proof allowed arbitrary curved embedded carriers, multiple/shared intersections, and any hidden budget, using a literal self conflict plus a Jordan-side contradiction. The current code enumerates each triple of demanded chords whose three crossing signs are forced, checks their product, picks the gauge (fix first orientation, flip each neighbor as required by opposite sign), and rejects nonalternating starts. This includes triangles involving actual completed center-center or ground-ground demands, not merely three A-B spokes.

For clarity, the sign convention in the code: each demanded edge oriented from smaller boundary position a to larger b. For edges (a,b), (c,d), the same-forward-state switch produces old edges ad and cb (epsilon=+1); opposite-state switch produces ac and bd (epsilon=-1). If exactly one pair of edges exists, epsilon is forced. For triple signs ij=a, ik=c with product -1, take orientation flips (1,-a,-c); these make all three pair signs negative. The selected start of each flipped edge is its former larger endpoint. All tests use the exact sign property proved in the preceding packet, independent of crossing locations.

**K (induced K2,2,1 noninterlacing obstruction).** Use the already proved ordinary circular complete multipartite feasibility classification (the earlier B5 packet "b5-circular-complete-multipartite-feasibility-classification-proof.md" archived in dot-research/abc/2026-12-30-T1835-b5-complete-multipartite-feasibility/). For at least three colors, feasible circular complete multipartite graphs have no interlacing between distinct color classes; in particular K2,2,1 is impossible if its two size-two independent classes alternate. Test every pair of distinct nonedges ab,cd alternating in the full old circular order. If all four edges between {a,b} and {c,d} are present, and some fifth old vertex e is adjacent to all four, the five selected vertices induce precisely K2,2,1 with forbidden interlacing, so reject. This is an induced geometric obstruction, not an arbitrary graph-minor argument. Deletion of the other old terminals and their incident comparisons preserves every retained old demand: no old terminal can be transit, so removing such terminals cannot delete a retained-to-retained path and cannot create a new path or self. Retained old cyclic order is unchanged. Thus any actual full witness restricts to a witness for the induced K2,2,1, contradiction.

All three tests are necessary for real physical witnesses. The combination is not asserted sufficient for general graphs, nor for every surviving full completion in this tiny census. What matters is partial-order coverage: every order whose eight completions are rejected is impossible; every other order will have at least ONE independently built physical witness.

## 3. Exact classification

The deterministic replay enumerates all 60 orders, all 480 completions. Test in order J then H then K. Results:

| result | full completions |
|---|---:|
| rejected by J | 365 |
| survives J, rejected by H | 30 |
| survives J,H, rejected by K | 37 |
| not rejected by these tests | 48 |
| total | 480 |

These 48 unrejected completions lie in EXACTLY 27 of the 60 normalized circular orders. For every one of these 27 orders we independently have a true plane/no-self comparison-matching graph with the correct prescribed nine demands and three absent ground-center edges. The replay checks its learned completed graph mask occurs in the set of surviving completions, and reconstructs its actual planar rotation/literal reach. Hence these 27 orders are realizable. In each of the other 33 orders every possible completion is rejected by a necessary physical obstruction, so the partial incidence is truly impossible regardless of hidden budget. This proves the exact 27/33 classification; neither a chord-layout negative experiment nor a numerical estimate is used for the impossible orders.

The native file stores a row for every order and every completion with the rejection type; H and K entries include their positive certificate of the forbidden configuration, and the 27 full actual physical witnesses are stored. J rejects when both alternatives are forbidden; the exact completed edge relation of that order/mask determines the missing switches and is directly recomputed by the short script. The original one-order witness kind (centers free) is checked by learned relations, not forced B-B assignments.

The classification covers every normalized clockwise order with reflection invariance. It proves no general paid optimization result and no exact per-completion realization claim for all 48 surviving masks (the positive certificate is one full graph per partial order).

## 4. The new holonomy condition is genuinely nonredundant

Repeat exactly the same exhaustive enumeration, omitting H, leaving J and K. This time:

  J rejects 365; K rejects 61 more; 54 completions remain.
  Those 54 span 33 circular orders.

Thus J+K alone leave SIX impossible partial orders undetected. The new signed-triangle condition closes them. Their one surviving old-test completion and specific forbidden forced-sign triangle are in the native summary's withoutHolonomy.extra table. This isolates the increase in actual necessary geometric discriminating power over the earlier pairwise and complete-multipartite obstructions.

A concrete representative is cyclic order

  A, B, X, Z, C, Y

with only center-center XZ absent and XY, ZY present. Since the center occurrence order is X,Z,Y, this completion has mask 6 (first bit XZ absent, second XY present, third ZY present). It passes every J test and contains no induced interlacing K2,2,1 checked by K. All other completions of this order fail J or K. But three demanded paths A-Z, B-C, X-Y have alternating old endpoints by their positions (0,3),(1,4),(2,5). Orient them from A,B,X to Z,C,Y respectively (three consecutive starts). The same-state switch of A-Z and B-C would require AC and BZ, the latter forbidden; their opposite switch AB, CZ is allowed. For A-Z and X-Y, same-state switch would require AY and XZ, both forbidden; opposite AX, ZY is allowed. For B-C and X-Y, same-state switch would require BY and XC, the latter forbidden; opposite BX and CY is allowed. Thus all three relative signs are forced opposite, with negative product. Their starts do not alternate with their ends, so the proved arbitrary-physical triangle law prohibits even this last completed graph. This strengthens the earlier simpler all-spoke example: here the older two obstruction families do not detect the surviving completion at all.

Consequently the triangle order theorem is not merely a reformulation of those previously known constraints. There is a genuine strict inclusion of two classes of necessary certificates on this minimal incidence core.

## 5. Controls and scope

The controls use exact rational chord parameters, actual matching pair split rotations, unique physical comparison edges and literal BFS (no old self) for every positive witness. The 480 completions, sign tests and induced graph checks are finite exact Boolean calculations; the geometric validity of H and K is by the earlier general theorems, not an assumption drawn from the finite results. In particular the combined necessary tests remain valid for fully general actual disk witnesses beyond these six vertices. The observation that together they classify this tiny core is not a conjecture that the three rules classify all B5.

The next natural question is a hierarchy of orientation/order obstructions involving longer odd-holonomy cycles and intersecting induced cores, especially rank-two incidence with arbitrary outerplane ground. This is an actual structural research direction, not an assertion that these 480 tiny cases prove it.
