# Complete seven-root fixed-circular general-H feasibility (finite exact classification)

## Prerequisites and result
Use the original no-original-old-direct signed planar matching-pair disk model. Labels 0,...,6 are the seven distinct old roots in cyclic order. There are 2^21=2,097,152 simple demand graphs on these oriented-edge-free labels.

Previously proved analytic necessary conditions:
1. Every pair of alternating demanded edges permits at least one complete other cross pairing (general signed conflict-route intersection).
2. No cyclic ordered five-root obstruction u,x,v,y,z with uv,xy,xz demanded but uy,vz forbidden (pentagon proof).
3. No induced six-root complete multipartite K_(3,1,1,1) with its triple independent color alternating with three distinct singleton colors (earlier audited all-size circular multipartite feasibility; equivalent forbidden induced triple-run pattern here).

Previously proved exact finite feasibility for at most six distinct old roots: the combination of these conditions suffices through six, by full crossing-switch actual geometry replay and the one K_(2,2,2) trivalent star positive exception. The new crossing-component induced-module theorem permits independent actual realizations on component endpoint sets to be glued in their disjoint physical disk regions, with exact Cartesian bank conjunction.

**Result (finite, seven-root only).** On seven fixed cyclic labels the three listed necessary conditions are also sufficient. Exactly 97,079 of all 2,097,152 graphs are realizable. This count is labeled cyclic order, not quotient by dihedral relabeling. It is a finite computational-assisted theorem with genuine signed physical witnesses, **not an all-size forbidden-pattern characterization**.

## Complete certificate split
The exhaustive bank replay tests all edge masks:
- 111,409 pass the four-root crossing test.
- Of these, 14,330 contain a five-root pattern or one of the two orientations of the forbidden six-root alternating triple-color pattern. They are proved impossible by the corresponding analytic theorems. All graphs failing the four-root test are also impossible.
- Remaining 97,079:
  * 90,652 have all crossing-connected chord components supported on <=6 distinct old roots. Their induced subgraphs inherit absence of all three forbidden patterns under induced cyclic order. By the preceding complete <=6 theorem every such induced subproblem is feasible; the exact crossing-component induced-module gluing theorem realizes the full graph.
  * Another 414 have every larger crossing component's induced demand complete multipartite with the known feasible circular layout (>=3 colors noninterlacing, each <=2 runs; two colors arbitrary; singleton color trivial). The smaller components still use the <=6 theorem. Glue as above.
  * Remaining 6,013 are certified by actual local signed crossing-split constructions. No inference about feasibility from a failure of this method is made.

The final category is handled as follows. On 5,972 masks an exact local switch choice was found in the first actual convex drawing. The other 41 masks (32 exhaustive method-failures in that drawing, nine cap exits) lie in eight dihedral orbits with a successful other representative. A straight-chord crossing order may change when the convex point geometry is regenerated after rotating labels, so a failed local-switch model is not invariant under such regeneration. But actual fixed circular-order realizability is dihedral invariant: a geometric rotation/reflection of the constructed disk changes only its root labels/order equivalently, not its planar existence or exact sign trace graph. The final replay constructs all 5,972 successful actual signed rotations, stores the successful eight representative physical graphs, then relabels these rotations to each of the 41 remaining masks. For reflection it reverses every local rotation and remaps the marker rim spacer between old i and i+1 to the corresponding reversed spacer; for rotation it keeps all rotations. Hidden paid pairs and comparator wires remain actual. It independently verifies Euler, the outer marked rim, every old unary trace and each of the 21 old pair conflicts in these re-labeled graphs. Thus all 6,013 have positive actual constructions, including each earlier cap exit; none is counted merely from search exhaustion.

The eight successful representatives (lexicographic unordered-edge bit indexing) for the eight unresolved dihedral orbits are:
  canonical/source mask: 112638/112638, 112639/112639, 521974/521974,
  522238/522238, 524022/524022, 524287/524287, 1441791/1441791,
  1949695/2072575.
Their complete rotations and re-label parameters are recomputed by the native replay, not assumed from counts.

## Independent geometry/readback controls and scope
The earlier module-gluing replay constructs 3,947 of the small-component seven-root cases with 26,227 actual separate modules, checks each original old incidence block is sector contiguous and glues the induced module rotations preserving exact signed conflicts. It is a control of the all-size gluing lemma, which itself supplies the rest of the small-component certificate category. The seven-core rotation replay verifies all 6,013 remaining physical graphs, 962,850 actual rotation darts, 113,638 paid pairs, 66,332 small full feasible rows and 861 re-labelled old pair relations; all equalities pass. The multipartite category uses the separately proved analytic all-size construction (no finite heuristic). The exact full classification thus combines proved structural sufficiency and complete actual finite witness enumeration. No general minimum-budget classification or feasibility claim beyond seven roots is made.
