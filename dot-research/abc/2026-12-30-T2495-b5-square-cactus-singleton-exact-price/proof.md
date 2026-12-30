# Exact singleton-apex paid price for all feasible triangle-free cacti

Use the original unrestricted planar signed-pair disk model with one universal rim apex Z, no direct old--old comparisons and no old internal transit. Suppose the nonapex graph G is a nonempty triangle-free cactus. The exact order feasibility theorem proves that any such feasible cactus can have only bridge and square blocks and characterizes all permitted old circular orders (including pendant squares at ends, singleton leaf pendants, and same-extreme square connectors with leaves on one or both sides). Fix one such order.

Let p be the sector contribution of the previously established constructive whole-cactus upper, specialized to no triangles:

- For every long nonsquare star atom, one.
- For every maximal run of r consecutive singleton nonsquare atoms, ceil(r/2).
- For every opposite-extreme square atom, two.
- For every same-extreme square atom, one for the core plus one for each nonempty leaf-pendant side in that square's interval.

An isolated forest root contributes zero; all components are consecutive. Here star atoms and square atoms are the actual intervals of the full-cactus feasibility theorem; the singleton runs are separated by a long atom, a square atom, or a different component. The exact price result is

                         s=p+1,     p<=t<=p+1,

where s restricts the universal apex to one direct pole contact and t is unrestricted ordinary minimum. This settles the singleton price for arbitrary-size square cacti with bridges and attached single leaves. The ordinary saving at most one remains unresolved for the general subclass (the separate pure-square-chain exact saving criterion remains proven). This proof does not use the unproved general ordinary price and does not cover triangle cacti.

The upper uses the already established actual sector construction with one shared apex matching pair. Below we construct p distinct productive marks in *every* original arbitrary planar realization, and then charge the singleton apex's further pair.

## 1. Recall the signed side-confinement and forced prefix facts

For any conflicting old X,Z and any actual signed conflict crosscut P_X between them, X,Z force opposite signs along every visited coordinate. If both force the same pole at another physical pair c, then an actual negative-literal implication prefix from an old W forcing the opposite pole at c cannot meet P_X: at a shared pair its W-sign agrees with one of X,Z, so that old would force the opposite sign at c by the remainder of the actual original implication prefix, contradiction. Thus the whole prefix (and W) lies on the side of P_X containing c. This is valid also for a prefix of an actual signed old conflict route. Such a prefix exists whenever W forces an opposite literal that is not globally fixed, by the ordinary feasible-2CNF unit implication fact proved explicitly in the pure-square-chain price proof. In particular it exists when another feasible old has the opposite sign. No assertion about arbitrary unsigned paths is used.

We also use the actual route intersection rule: disjoint nonapex demanded edges having four distinct endpoints cannot share a pair unless the four endpoints support a square block (two extra forced cross demands form a four-cycle). For nonapex edges that belong to a global matching of nonsquare single edges, this cannot occur, since cactus cycles are whole blocks and these edges are bridges.

## 2. Square-core marks, force-private to their block

### Same-extreme square core

Let its ordered square roots be U,A,B,V, with U,V same color and A,B same other color, whether or not the sector contains additional leaf pendant groups on its sides. The demanded U--B and V--A routes have alternating endpoints irrespective of extra old roots between them. They share an actual pair. The forced signs are U,V same and A,B opposite (otherwise one of the two true within-color nonedges would conflict). Mark this pair.

It is force-private to these four square roots, excluding apex Z: if any nonapex R outside the block forces the U,V sign it conflicts both A,B (both noncut and no G neighbors outside this block); if it forces the A,B sign it conflicts both U,V, impossible because no outside cactus vertex can be adjacent to two distinct vertices of a cycle block. Thus no root outside the square block forces either sign of this core mark.

### Opposite-extreme square core

Let the square order be U,A,B,V with U,A same color and B,V other, so U--V is a demanded extreme edge and A/B are intermediate sole owners V/U respectively. The actual U--V route meets the Z--A route and the Z--B route by alternating endpoints. For each shared match choose its coordinate: center X=V, far Y=U and intermediate W=A for the first; X=U, Y=V, W=B for the second. Compatibility of W,Y forces their negative signs same, hence X,Z force the same opposite pole at c. These two marks are distinct (the center and far root exchange, so a single pair would force Z simultaneously in two opposite signs). Each c is physically in the side of P_X containing W, by side confinement of the actual Z--W route's prefix from W toward the pair c.

These two core marks are force-private to the square, exactly as in the earlier pure-square-chain proof. An outside nonapex root R forcing the same sign as Z/X would conflict with the noncut intermediate square vertex W, impossible. R forcing the opposite sign must neighbor center X, hence would have to be an external neighbor of this square's extreme X. In the general square cactus order theorem, an opposite-extreme square occupying a connector gap permits no other pendant groups within its interval; when an exterior pendulum square with opposite extremes occurs, it occupies its whole side with no other group. Thus every outside neighbor of extreme X lies on X's opposite side from the square (or there is no such neighbor). Since X,Z force the same sign at c and R the opposite, that R-opposite literal is nonfixed; its actual implication prefix must stay on c's side of P_X by side confinement, impossible. Therefore neither sign can be forced outside the block.

All square-core marks from different squares are distinct by force privacy: each includes opposite signed roots within that block, with at least one old root outside any different block. Count one for every same-extreme square and two for every opposite-extreme square.

## 3. Long star marks and pendant-side marks

For each nonsquare long star atom, let X be its extreme center, Y the other extreme, and W any intermediate leaf of the atom. For each nonempty pendant side of a same-extreme square, take its extreme cut owner X, the nearest internal square vertex Y on that side, and any intervening pendant leaf W. In both cases X--Y is an actual G edge, W is a genuine leaf of the original G whose unique neighbor is X, W lies between X,Y, and W,Y are compatible. Intersect actual X--Y and Z--W routes (alternating endpoints). At their shared actual pair c, X,Z force the same sign and W,Y its complement. Side confinement of the W-to-c signed prefix places c strictly on the W-side of P_X. Mark this pair, called a long or side mark respectively.

These coordinates are distinct across all such atoms/side groups. Sharing across different centers X,X' would force X' same as Z and hence conflict with W, a genuine leaf whose only G neighbor is X; impossible. A cut has at most one such long or side group per direction: the ordinary long atom occupies its adjacent bridge/exterior gap, whereas a square-side group occupies its same-extreme square interval in that direction, never both. Thus two marks of the same center arise only from opposite sides of X, and their physical pairs lie in opposite open sides of P_X, impossible to share. Every nonsquare long star or same-square nonempty side yields precisely one of these marks.

None coincides with a core mark of any square: at a long/side mark the pendant W actually forces a sign, and this genuine leaf is outside every square block; every core pair is force-private.

A useful additional fact for these marks is force privacy to their assigned sector old set. A root outside that sector forcing the same sign as X would conflict W, impossible (W solely neighbors X). If it forces the opposite sign it neighbors X; all external neighbors of X are on the other side from this sector (all incident neighbors in the sector's own direction are in its unique adjacent star atom or square sector). Its actual implication prefix to the opposite of the mark's X,Z-common sign is nonfixed and must remain in that sector side, contradiction. For same-square pendant-side marks this sector old set includes the entire square and both pendant groups. This extra force privacy is not needed for the count, but is useful for the ongoing ordinary-price question.

## 4. Selected singleton-run edges give disjoint additional marks

Within each maximal consecutive run of r length-one nonsquare atoms, select the first, third, ... atom edges. These length-one edges form a path of successive linear steps, hence the chosen edges form a matching of size ceil(r/2). Different runs are separated by a long atom, square atom, or different component, so their chosen edges have disjoint endpoints throughout G. Each chosen singleton edge is a genuine bridge (all square edges belong to square sectors, not nonsquare singleton atoms). Thus actual signed routes for different selected edges cannot share a coordinate: the cross-conflict four-cycle rule would put both distinct edges in one cycle block, impossible for bridge edges.

No such signed route can visit a square-core mark: at least one endpoint (indeed for bridge edges at most one is a particular square block vertex) is outside that square block, yet both endpoint words would force opposite signs at that coordinate, contradicting its force privacy. Nor can the route visit any long or side mark. If it did, its endpoint sharing Z's sign would conflict with the genuine intervening leaf W, so would have to be the mark's center X. But a selected singleton atom incident to X is on the opposite side of X from any long or side mark at X, because the center has only one sector/adjacent atom per direction and these are distinct intervals. The route's other endpoint would then force the sign opposite X,Z at the marked pair physically in the far side of P_X. Signed side confinement of its actual prefix to that mark contradicts this. Thus the entire route avoids all chosen square, long and side marks.

Choose one actual paid pair from the route of each selected singleton edge. These yield the remaining ceil(r/2) marks, all different from earlier marks and from each other. No strengthening about the number of coords on that route or a particular topology is needed.

This gives p distinct matching coordinates in every original actual realization, each of which is forced oppositely by some two genuine nonapex roots (for core same squares two sign classes; for opposite square mark X,Y; for long/side mark X,Y; for singleton mark its two endpoints). Therefore t>=p.

## 5. Singleton price and ordinary interval

With exactly one old Z contact h and its matching mate q, every other old root conflicts with that singleton word, so every nonapex old root forces q-negative. The paid pair (h,q) cannot be any of the p marks since each mark has two nonapex words forcing opposite signs. Hence s>=p+1. The full cactus sector construction attains s<=p+1, giving equality and the stated ordinary interval.

This proves unrestricted singleton optimality at arbitrary size, including arbitrary true nonminimal original hidden networks, not merely the sector grammar. The ordinary gap of at most one is already characterized for pure square chains and fully closed for forests. A general saving criterion for the entire bridge/square cactus subclass (and exact singleton prices when triangles are also present) is not claimed here.

## 6. Independent native replay

The standalone source extends the complete cactus order, GF and actual face construction replay, and adds 300 explicit larger randomly generated triangle-free cacti with arbitrary boundary leaves and square connectors/pendants. It retains all genuine sector constructions and projection checks (9,140 actual stocks overall). Among them 2,418 triangle-free actual stocks are independently audited for this new proof, in four deterministic route/BFS-order variants each (9,672 runs). It reconstructs exact forced literal closures and actual conflict routes, marks all square-core, long, side and selected singleton contributions, asserts distinct marks, checks both signs against every outside square root or assigned-sector root where force privacy applies, asserts the selected singleton routes avoid all earlier marks, and verifies the singleton apex pair stays unmarked. Native totals: 14,800 core marks, 14,788 long marks, 5,960 square side marks, 10,292 selected singleton marks, 348,212 core force-privacy checks and 292,268 longer sector privacy checks. All 9,672 count/price checks pass; max p=29. Actual face validation and independent exact projection still performed for all accepted stocks (751,014 globally checked rotation darts, 772,705 exact old pair projection checks, 8,724 exhaustive small banks). No resource cutoffs. Native control is evidence of the analytic proof's coverage, not an exhaustive search over all hidden graphs.
