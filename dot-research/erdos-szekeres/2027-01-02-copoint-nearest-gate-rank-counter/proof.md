# Counterexample to a natural multi-gate local rank-gluing shortcut

**Withdrawn candidate, exact genuine nine-point counterexample**. The proved local singleton phase graded matching remains valid. The general virtual Hall conjecture is not refuted; this counterexample has only m=3 inner roots, so the previously proved unrestricted h=K three-copoint matching applies.

## Candidate rule and its failure

For a fixed singleton hull anchor p, suppose roots have three phase groups A,{p},B but various opposite hull edges e. The local graded cup-cap theorem constructs at each group an injective downset labeling with maximal corners (u,v), u the cup rank indexed by B anchors, v the cap rank indexed by A anchors. It permits any fixed ordering of A/B labels in that group.

A natural multi-gate gluing candidate was to order *both* anchor lists starting from the two endpoints of their own gate e and moving outward along the hull toward p. Assign each root p plus the labels indicated by its downset corners in these orders. This always works inside one fixed group, and on modest random banks the cross-gate labels appeared not to collide. It is false globally even for fixed shared p. A related tempting inequality is that if two gates are separated by c intermediate hull vertices, a left-gate root cannot have every maximal u corner >c simultaneously with a right-gate root having every maximal v corner >c. This is also false.

The actual stock is specified by positive-denominator homogeneous triples (X,Y,D), representing finite Euclidean point (X/D,Y/D), indexed 0..8:
[["0","0","1"],["617","50","17101"],["753","61","18224"],["125","11","1144"],["11","1","100"],["295","26","2629"],["12","1","101"],["13","1","104"],["14","1","109"]].
All 84 triple determinants are nonzero. The complete exact nonempty convex-subset enumeration gives cardinality counts 9,36,84,68,16 at sizes 1,2,3,4,5 and none larger. The full CCW hull is H=(0,8,7,6,4), so h=K=5. We use local hull bits in this order. p is actual label 0 and first hull index.

There are exactly four inner labels. Their actual m, phase masks, and complete grade-limited virtual code sets are:
[{"x":1,"m":3,"g":[1,6,24],"allowed":[11,13,19,21]},{"x":2,"m":3,"g":[1,6,24],"allowed":[11,13,19,21]},{"x":3,"m":3,"g":[1,14,16],"allowed":[19,21,25]},{"x":5,"m":3,"g":[1,14,16],"allowed":[19,21,25]}].
Thus all have m=3. The first two labels share one singleton partition and opposite hull edge index 2; the latter two share the other singleton partition and opposite edge index 3 (edge index i joins hull entries i,i+1 modulo H). Both groups use singleton p=0.

The exact local cup-cap downset algorithm on each group plus p, in the chart Q_e=(u/v,(1−u)/v), gives the following maximal corners and code masks when both lists are sorted gate-outward:
[{"x":1,"e":2,"p":0,"cs":[[1,1]],"code":13},{"x":2,"e":2,"p":0,"cs":[[2,1]],"code":21},{"x":3,"e":3,"p":0,"cs":[[1,1]],"code":25},{"x":5,"e":3,"p":0,"cs":[[1,2]],"code":21}].
Roots 2 and 5 have respectively corners (2,1) and (1,2), with gate separation c=1 intermediate hull label. Both receive code 21, proving the collision. Their respective relevant corner coordinates also exceed c, refuting the stronger rank-threshold shortcut.

Nevertheless all actual virtual code families admit a complete distinct matching, e.g. assign root1 mask11, root2 mask13, root3 mask19, root5 mask25. (Each is in its exact allowed list.) Hence neither the general phase-majority Hall conjecture nor the already proved global m=3 theorem is in question. The failure is specifically the fixed gate-outward ordering of otherwise legitimate local rank codes. Flexible representative/uncrossing methods remain necessary.

## Nonrandom discovery mechanism

This small counterexample was found by putting two independent classic cup-cap blocks B(2,1) and B(1,2) (each omitting its first p leaf) in adjacent gate strips of a projective chart with p at upward infinity and four finite hull sites (i,i²), i=0..3. In the left/right gate charts apply the positive monotone linear map (u,v)→(u+v,u+2v), with their relative Q_e scale ratio 300 and inverse-height scale 12000. Each physical site is then projectively transformed back to finite homogeneous coordinates (x+11w,w,y+100w), and column-gcd normalized. The explicit nine rows above are sufficient for independent exact replay; no numerical feasibility or large random search is needed.

## Replay

Run `node check.js`. It clears the nine denominators by a common positive integer factor, checks GP and h=K, exhausts all 511 nonempty subsets for convexity, computes each maximal copoint and phase partition, applies the previously proved exact local downset algorithm with both rank lists gate-outward, finds the displayed two-root collision, and independently computes a full virtual-Hall maximum matching. Expected JSON is in control.json.

