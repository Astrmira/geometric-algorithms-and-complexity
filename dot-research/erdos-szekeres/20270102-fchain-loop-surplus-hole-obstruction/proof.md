# Two distinct insertion cost mechanisms: loop-surplus neutrality can also fail

Use the minimum-layer trim notation V(S)-V(B)=H+G, where H=|K_m|-|L| is the new-loop partner-cell count minus the disjoint old-arc lost cells, and G sums newly gained cells of matched old arcs. Pure minimum-layer volume P(A) is unchanged by the physical Ferrers hole insertion. A tempting weaker reduction (after the unit ambient cost bound was refuted) is to choose each physical hole insertion so H does not increase, even if full V grows through G. This too is false without additional conditions.

We use the exact insertion arrangement oracle of companion packet copoint-physical-hole-full-body-cost-arrangement. In every open cell its geometry and FULL compatible relation are constant, but H additionally depends on degree-cell membership in individual partner bodies, not just relation cardinality. These bodies are also constant: for a fixed-role arc, its pair degree body consists exactly of sizes of actual complete two-coordinate subboxes of its compatible-pair fiber, by the same-center common-cut theorem and Euler layercake. Thus its entire degree subset, not merely cardinality, is determined by the fixed compatible relation on arc labels. Old and new matched role0 arc identities are fixed inside the cell (matched by unchanged old B output labels). Hence K_m, all matched partner degree bodies, and their lost-cell sets and gains, are constant on open cells.

Unlike the total V minimum, H is not manifestly lower semicontinuous at a compatibility boundary: larger K and shrinking losses are monotone if the full compatible triple relation increases without the critical arc labels changing. In fact this suffices. At any non-stage-tie boundary, every compatible triple in a nearby cell remains compatible there (all inequalities closed, stage-order critical arc identities unchanged). Every pair body for a fixed arc can only grow as its compatible-pair relation grows (common-cut box-size characterization). The loop count K_m therefore cannot decrease, and a lost set K_B(e) minus K_S(f) cannot increase because K_B(e) is fixed while K_S(f) is enlarged. Thus H at the boundary is at least that nearby-cell H. Therefore minimizing H over the strict physical hole domain again reduces EXACTLY to the open arrangement cells. No arbitrary sparse subfamily compression assumption is used here: all bodies use the full compatible fibers.

## 1. H-neutrality can fail even though all old pure-A ranks are preserved

Old coordinates (a,y), scores (a,y-a,-y), are

    (0,-3),(2,-6),(4,-9),(15,0),(6,-4),(5,1),(3,3).

The ordinary0 minimum layer is labels 0,1,2,3 in a-order. Its rank codes are
    (2,3),(2,2),(2,1),(1,1),
and pure pair widths are [2,2,2], area six. There are two holes, of which the unique inclusion-minimal one is (1,2). For this prescribed hole the allowed d interval is (-infinity,0) and the allowed a-order interval is between old labels 1 and 3. The open gap between labels 1 and 2 cannot realize negative d, so actual insertion lies in the open rectangle between labels 2 and 3 intersect negative d.

The exact full-stock arrangement has 25,22,25 levels and 927 vertices. Complete open-sector sampling gives 12 distinct admissible points, with all original real coordinates fixed in scaled representation, original A ranks preserved and new root code (1,2), unchanged pure pair body, and genuine new A minimum-layer membership. Every sample has H'=9, V'=15, whereas old H=8,V=14; thus global minimum H increase is exactly one. A witness is a=54/4,c=-53/4,d=-1/4. Old B has V(B)=3; old K=8,L empty,G=3; the new K=9,L empty,G=3. The body growth is entirely from the new loop partner body, not extra matched-arc gains.

The existing full-cost-two insertion obstruction in the separate packet has the complementary mechanism: at its minimum witness, old B V=3, old K=7,L empty,G=2,H=7,V12; new K=7,L empty,G=4,H=7,V14. Thus the total cost obstruction can preserve H, and this separate small stock proves H-neutral completion itself can fail.

Both old stocks have ample H relative to their A size. Neither is an actual failure of the target whole-layer inequality, nor a counterexample to the stronger open loop-surplus bound H>=|P(A)|. A useful reduction would now require a conditional assertion (e.g. when the existing H is too small) or a payment theorem for unavoidable ambient H growth, not a universal free filling.

## Replay
The checker performs complete exact arrangement enumeration for the H-neutrality counterexample. It computes H via canonical pair-degree cuts and old/new role0 output matching, independently recomputes the pure A ranks after every physical placement, and records all 12 samples. It also replays the previously frozen ambient-cost-two witness's H/G decomposition.
