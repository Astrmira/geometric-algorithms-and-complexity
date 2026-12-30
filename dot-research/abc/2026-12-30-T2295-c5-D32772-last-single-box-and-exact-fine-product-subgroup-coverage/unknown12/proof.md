# Last unknown single-position box is entirely excluded

In the independently verified D32772 fine-tree single-position package, 388 live boxes have actual distinct GP no-safe-five fifteen-site witnesses, 354 other boxes have been excluded, and fine live index 12 was the only unknown after the fixed branch cap. This note closes all admissible distinct physical positions in box 12. It does not close the arbitrary two-position core.

Index 12 is the closed box at old fine path `001010000111101111110011011111`, near old retained label 3. Starting within that parent, subdivide by the same exact longest-side bisection. The complete binary suffix tree has 11 nodes and six leaves:
* suffix 0: exact lifted strict affine-branch LP contradiction (3 search nodes);
* suffix 10: uniformly false old-five clause F=[1,2,3,8,12];
* suffix 110: uniformly false old-four clause F=[0,1,9,13] including the new label;
* suffix 1110: exact lifted strict affine-branch LP contradiction (67 nodes);
* suffix 11110 and 11111: the extended physical branch routine closes all 997 and 308 search nodes respectively, with zero terminal feasible polyhedral branches, zero quadratic vertex calls and zero KKT solves. Thus these latter two are stronger finite affine branch contradictions rather than an assertion relying on an approximate nonlinear test.

Every leaf is a whole closed box; the prefix tree is independently checked, and every direct clause and branch exclusion is freshly recomputed by the already verified single-position LP/QP machinery. No actual positive position, unresolved branch or pending leaf remains. A separate old-point local-direction calculation gave the radius 20000000 raw cube around retained site 3 as excluded for nonzero displacements; that extra check is not needed by this final six-leaf certificate (zero local leaves). Coincident labels are not counted as distinct physical sites, as explicitly scoped in the earlier package.

Therefore 355 of the original 743 fine live boxes are now completely excluded, the remaining 388 have true distinct physical fifteen-stock witnesses, and there is no individual-position box left unknown in this finite cover. The positive boxes need not consist entirely of such witnesses. Any no-safe-five sixteen-stock on this retained core still requires two positions somewhere in the union of these 388 boxes. This supplement does not claim all their products have been excluded.

Replay uses the already archived single-position verifier, root.json, lift-lp.js, physical-qp.js and the present result.json. Each leaf is checked directly against the original exact parent; the proof does not repeat the earlier global tree search. Run node replay.js with single-replay.js beside those files.
