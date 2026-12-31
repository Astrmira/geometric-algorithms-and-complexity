# Short extension of the weak-clone coalescence checker to three actual critical fifteen-point stocks

The prior generic-clone-limit packet gave the exact weak single-duplicate upper catalogue and an all-direction compactness transfer at a fixed actual base: nonmixed triples require old pair/triple traces, mixed triples require compatible old boundary extreme rays whose gradient has the appropriate weak direction sign, with all zero-gradient orientations admitted. Checking weak covers at spherical arrangement vertices already suffices when its normal directions have rank at least two; a face's weak coverage is contained in that of any vertex in its closure. We apply that same rigorous method to three literal fifteen-point critical stocks, not a new approximate sign criterion.

The input banks.json contains the original main fifteen-point witness (82 true pairs, 178 true triples), the newly verified critical stock obtained by deleting label 13 of alternative16 (83 pairs, 182 triples), and the newly verified critical stock obtained by deleting label 15 (84 pairs, 180 triples). Each has zero safe fives; the preceding actual-coordinate packets establish this with full rational ball witnesses. The checker here independently verifies all actual old pair/triple masks by Gordan signed circuits (8,008 per base) and full base/pole lifted general position.

For every site of each base, compute all compatible boundary gradients for mixed pairs from actual old pair+triple signs, and all not-fixed-covered five conditions. Eleven or more sites in each bank have direction-independent omissions even if every possible mixed trace orientation is admitted simultaneously; the remaining sites use the complete weak vertex-only arrangement. The safe-five lower bounds by duplicated zero-based label are:

| duplicated label | original main15 | new182-triple fifteen | new180-triple fifteen |
|---:|---:|---:|---:|
|0|4|24|19|
|1|12|28|28|
|2|2|6|6|
|3|4|5|4|
|4|18|21|24|
|5|2|3|3|
|6|18|16|16|
|7|18|6|8|
|8|12|25|6|
|9|6|12|10|
|10|3|10|1|
|11|8|5|1|
|12|20|8|8|
|13|8|22|4|
|14|22|16|22|

The main bank's fifteen cases are direction-independent: every displayed safe-five lower bound holds even if all mixed orientations are declared possible together. In the 182-triple new bank, only duplicated labels 0,4,8,14 require spherical weak vertices, respectively 16,070; 15,292; 14,342; 11,614 directed vertices, with exact weak-catalogue minima 24,21,25,16. In the 180-triple bank only labels 0,4 require weak vertices, respectively 15,110 and 15,770, with exact weak-catalogue minima 19,24. Other table entries are direction-independent lower bounds, not claimed to be exact direction minima. The same all-direction argument from the preceding clone-limit proof applies; all zero-gradient directions admit both sides in the upper catalogue. Bounds are on the actual physical omissions by conservative catalogue containment.

The compactness theorem therefore implies that around each fixed sixteen-label duplicated configuration of these fifteen-stock banks, every sufficiently close distinct sixteen-label stock has at least the corresponding table number of safe fives, even if all other labels move independently and the duplicate approach direction varies or is nongeneric. In particular the global minima over duplicate sites are at least two, three, and one respectively. No quantitative common radius is asserted here. This is a coalescent local statement, distinct from the stronger separate fixed-coordinate all-space single-insertion exclusion already established for the two new fifteen stocks (holding their old coordinates fixed is a different quantifier).

The attached standard-library verifier independently reconstructs all old boundary score gradients and direct five-set conditions, computes all pointed-frame vertex covers where needed, and records the exact lower-bound masks. Run python verify.py to rederive replay.json from the literal coordinates. It uses the same strict ordinary-ball sign row, including closure halfspace limits, as the previously proved clone-limit theorem. No abstract partial sign target is counted as an actual new stock. Free H(16,3) remains open.
