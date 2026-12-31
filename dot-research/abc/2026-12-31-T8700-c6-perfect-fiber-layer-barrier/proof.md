# C6: all line-fiber tilings of HJ(4,3) and the sharp 52-run-layer obstruction

The preceding geometric extrusion constructs a genuine rational spatial embedding of 52 of the 61 combinatorial lines of \(HJ(4,3)\), on all 64 words. We now prove **no architecture using sixteen vertical combinatorial-line fibers and placing every retained nonvertical line entirely in one of four layers can realize more than 52 lines**, irrespective of which sixteen disjoint fibers are chosen. This is a purely combinatorial obstruction to that full class of layered models; no assumption about actual layer geometry is needed for the upper bound, and the earlier geometry proves it is attained. Cross-layer nonvertical tetrahedra, incomplete fiber families, and unrestricted geometric embeddings remain outside this obstruction.

## 1. Exact full classification of line tilings

Write the cube coordinates \(x,y,z\in\{0,1,2,3\}\). A combinatorial line varies a nonempty set of coordinates synchronously over the four symbols, fixes all remaining coordinates, and contains four words. There are 48 single-coordinate (axis) lines, 12 two-variable lines, and one three-variable (body diagonal), total 61. A *tiling* is a set of sixteen pairwise disjoint lines covering all 64 words.

**Theorem.** Exactly 48 such tilings exist:
- 45 tilings made entirely of axis lines: some coordinate direction is absent; in each of the four slices perpendicular to that absent axis, independently choose one of the two remaining axis directions, and use all four parallel lines in that slice.
- 3 mixed tilings: choose one of the three coordinate pairs, take all four synchronous pair-variable lines (one in each fixed remaining-coordinate slice), and use the twelve remaining-coordinate axial fibers off that pair's equality diagonal.
- no tiling contains the body diagonal.

### Axis-only classification

For a collection of disjoint axis lines, denote by \(Y_X,Z_X\) the sets of fixed \(y,z\) coordinates of \(x\)-lines, by \(X_Y,Z_Y\) the fixed \(x,z\) sets of \(y\)-lines, and by \(X_Z,Y_Z\) the fixed \(x,y\) sets of \(z\)-lines. Disjointness of lines in two different directions requires
\[
       Y_X\cap Y_Z=Z_X\cap Z_Y=X_Y\cap X_Z=\emptyset .
\]
For instance any \(x\)-line and \(z\)-line at the same fixed \(y\) intersect; the other cases are identical.

If all three directions occur, take any \(x\in X_Z,\ y\in Y_X,\ z\in Z_Y\). The cell \((x,y,z)\) belongs to no axis line of the collection: no \(x\)-line because \(z\notin Z_X\), no \(y\)-line because \(x\notin X_Y\), no \(z\)-line because \(y\notin Y_Z\). This contradicts axis-only coverage. Thus some direction is absent. In each of its perpendicular slices, two different row and column lines intersect, so the slice is either tiled by all four parallel lines of one direction or all four of the other. Conversely every such choice works. There are \(3\cdot2^4\) missing-axis descriptions, with the three pure single-axis tilings each counted twice rather than once; all two-direction tilings have a unique missing axis. Hence 45 tilings.

### A two-variable line forces all remaining fibers

Suppose the tiling contains the synchronous \(x,y\) line at \(z=t_0\) (all values \(x=y\), \(z=t_0\)). Every \(x\)-axis or \(y\)-axis line in that slice intersects the chosen diagonal, so none can occur. The body diagonal also intersects it, at \((t_0,t_0,t_0)\).

In the \(z=t_0\) slice, consider a cell with \(x\ne y\) and both \(x,y\ne t_0\). It cannot be on a mixed \(x,z\) line, which meets this slice at \(x=t_0\), or on a mixed \(y,z\) line, which meets it at \(y=t_0\). The only possible covering line is its \(z\)-axis fiber. There are exactly six such distinct off-diagonal fibers, which are forced.

Every \(x,z\) mixed line at fixed \(y=c\) is now excluded: if \(c=t_0\) it intersects the already-selected \(x,y\) line at the all-equal word; if \(c\ne t_0\), choose \(s\notin\{c,t_0\}\), and the word \((s,c,s)\) lies both in that mixed line and one of the six forced fibers. Symmetrically every \(y,z\) mixed line is excluded. Hence every off-diagonal cell \(x\ne y\) in slice \(z=t_0\) must use its own \(z\)-axis fiber, forcing all twelve. An \(x\)- or \(y\)-axis line in any other slice would intersect one of these twelve because it contains off-diagonal cells. A \(z\)-axis fiber on the diagonal \(x=y\) would intersect the initially chosen mixed line. The only way to fill the remaining diagonal vertices is to take the synchronous \(x,y\) line in each of the four \(z\) slices. This is exactly the stated mixed tiling. The three choices of coordinate pair give three distinct tilings.

### Body diagonal impossible

Every two-variable line intersects the body diagonal (at the value of its fixed coordinate). Thus if the body diagonal is selected, all remaining fifteen lines are axial. If some axis direction is absent, its perpendicular slices would each have fifteen uncovered cells after removing their one diagonal vertex; every remaining line lies in one slice and covers four, impossible. If all three axial directions occur, the product \(X_Z\times Y_X\times Z_Y\) consists of cells not covered by any axial line as shown above. It must be contained in the body diagonal, so each of its three nonempty factors is a singleton with the same symbol \(a\). Similarly \(X_Y\times Y_Z\times Z_X\) is uncovered by axial lines and hence lies in the body diagonal, forcing the three factors to be singleton with a common symbol \(b\). Therefore each axis type has only one possible fixed-coordinate pair, and at most one line of each of the three types can be present. Three axial lines cannot cover the remaining sixty cells. Contradiction.

## 2. Sharp obstruction for all perfect-fiber layered models

In the architectural model fix any tiling of sixteen combinatorial lines as vertical fibers. Assign every vertex a layer color in \(\{0,1,2,3\}\), with all four colors distinct along each vertical fiber (one point per layer). Count as potentially retained those nonvertical lines whose four vertices are all in **one** layer, i.e. are monochromatic. If a nonvertical line crosses layers, this model excludes it by definition; the upper theorem does not prohibit a different geometric architecture that can realize it despite crossings.

We prove at most 36 nonvertical lines can be monochromatic for every tiling, hence total retained at most \(16+36=52\).

**Single-axis tiling.** Project fibers by forgetting the vertical coordinate. Each of nine base-square \(HJ(4,2)\) lines has five nonvertical 3D lines projecting to it: four at constant vertical symbol, and one with the vertical symbol synchronized with the base-line variable. If all four constant copies are monochromatic, the layer permutations on their four vertices' respective fibers must agree at each symbol, so all four permutations coincide. The fifth synchronized copy takes the four distinct vertical symbols along these fibers and hence four distinct layer colors, not monochromatic. Thus at most four of five per bundle, at most 36 overall.

**Mixed-axis tiling (two different axis directions).** Let \(z\) be the absent direction, and suppose each slice is tiled either by \(x\)- or by \(y\)-lines, with both slice types present. In each slice the only nonvertical axial lines are its four transverse parallel lines. Let \(M\le4\) be the maximum number of mono transverse lines in any one slice. Choose a slice attaining \(M\) and a slice of the opposite tiling orientation. Along any of the first slice's \(M\) mono transverse lines, the corresponding four-cell line in the opposite slice is one whole vertical fiber, hence rainbow. At most one of its four colors can agree with the common first-slice color. Therefore at least three of the four corresponding \(z\)-axis lines cannot be mono. As the \(M\) transverse lines are disjoint, this excludes at least \(3M\) of the sixteen \(z\)-axis lines. The four slices contribute at most \(4M\) mono transverse axial lines in total. The remaining potentially mono lines are the four within-slice \(x,y\) diagonals, the eight mixed \(x,z\) or \(y,z\) lines, and the body diagonal, at most 13. Hence the full mono count is bounded by
\[
             4M+(16-3M)+13=29+M\le33<36 .
\]
This bound is sufficient here; no sharp value for the mixed-axis-only subtype is asserted.

**Mixed tiling with four two-variable diagonals.** By symmetry let the four vertical mixed lines vary \(x,y\) in fixed \(z\) slices, while the remaining twelve vertical fibers are \(z\)-axis off-diagonal. Each slice's \(x=y\) diagonal is rainbow. If an \(x\)- or \(y\)-axis line in that slice is mono, its color is forced to be the color of the diagonal cell it contains. So a mono row and mono column cannot coexist unless their two diagonal-cell indices agree: their intersection would otherwise be forced to bear two different diagonal colors. If both families are nonempty, each therefore has at most one mono line; if one is empty the other has at most four. Thus at most four mono axial lines in every slice, total at most sixteen. The remaining nonvertical lines consist of the four axial \(z\)-fibers on \(x=y\), eight mixed lines involving \(z\), and the body diagonal, at most 13. So the mono count is at most \(16+13=29<36\).

Combining the full tiling classification with these three bounds gives the required sharp maximum of 52 retained lines among *all* perfect-combinatorial-fiber layered models. The upper bound is attained by the exact geometric pure-axis extrusion already constructed. The argument does not say that all mono patterns could be realized geometrically, only that even before geometry the model cannot retain more.

## 3. Exact controls and exploratory tighter subtypes

Run `node check-tilings.mjs: direct exact-cover recursion on all 61 bitmasked combinatorial lines, always branching on an uncovered cell with minimum available disjoint lines. Every valid cover is reached once, because the selected uncovered cell must belong to exactly one line of that cover. The complete tree has 392 visits and exactly 48 terminal covers, with wildcard-size types (16,0,0):45, (12,4,0):3. Run `node check-orbits.mjs independently to enumerate covers and classify their orbits under coordinate permutations and common alphabet permutations of the word cube. Orbit sizes are 3, 24, 3, 18, which together give the same 48 covers. This exact enumeration is a control for the analytic classification; it is not needed in the proof.

As exploratory additional information, `python layer-mip.py models rainbow along fibers and monochromatic nonvertical lines with binary assignment variables and one optional mono indicator per line/color, maximizing the number of selected mono lines. The four symmetry representatives reported optimal values 36,21,21,21 by SciPy/HiGHS. These results and explicit coloring candidates are archived, but no independently validated exact integer dual/cutting-plane proof for the tighter value 21 in mixed subtypes is claimed here. The rigorous global sharp 52 result uses only the elementary analytic upper bounds above (33 and 29 suffice) and the actual geometric 52-line construction.

Scope: complete tiling classification and a sharp obstruction for all such four-layer, perfect-HJ-fiber architectures. They are not a full upper bound for actual \(HJ(4,3)\) geometric embedding or for the C6 asymptotic question. The nine currently missing lines cannot be repaired merely by reorganizing the sixteen HJ fiber lines and layer colors if all nonvertical lines are required to be horizontal.
