# D32800: seventh fixed fourteen-site core is globally unextendable by two ordinary-ball sites

## Theorem
Take the literal real sixteen-point seed in seed.json and delete original zero-based labels 5 and 15 (mask 32800). Write P for the remaining fourteen sites, in their preserved order. For every two distinct real sites x,y not in P, the sixteen-site set P ∪ {x,y} has a safe five, meaning a five-site subset containing no strict exact three-site ordinary Euclidean ball trace. Consequently its threshold-three strong hitting number is at most 11.

This is a fixed-core arbitrary double-relocation exclusion, independent of the choice and magnitude of the two new sites. Combined with the previous six fixed-core results (delete masks 8193, 8208, 12288, 49152, 32772, 32769), seven of the original fourteen potentially relevant cores of the literal 13-hole seed are excluded; seven remain. It is not a proof of unrestricted H(16,3), which remains in {11,12}. An unexcluded core does not imply a physical witness.

The geometric elimination, strict LP/QP, and conditional common-center lemmas are the same as the earlier archived single-insertion and D32772/D32769 fixed-core proofs; this packet uses those verified lemmas on a new literal stock and establishes a stronger uniform grouped final certificate. All new data are exact rational/integer and can be replayed from the literal seed and sources. See the immediately preceding D32769 global proof for the full mathematical derivation of each general reduction and independent strict-lift/dual feasibility argument. The following records exactly the new geometry/enclosures and finite partition; no mathematical conclusion rests on a numerical solver status.

## Full-space single-position reduction
A safe five of any restriction stays safe under enlargement, so if the sixteen-stock had no safe five, both fifteen-stock restrictions P∪{x} and P∪{y} would have no safe five. The exact single-insertion formula encodes this necessary condition as a finite conjunction of disjunctions of strict bounded ball and halfspace literals in the new site's Euclidean position. The root enclosure is generated from its pure-positive bounded ball clause and checked exactly. For this fixed stock:
- root closed box: lower (-17,-9,-33), upper (33,48,18), in units of 10^9; the necessary retained-index four-set (1,4,6,10) contributes 38 positive bounded-ball literals;
- deterministic complete fine tree, splitting longest side at midpoint with fixed tie breaker: 3109 nodes, 1411 direct impossible leaves, 144 retained closed fine boxes (all coordinate widths at most 100,000,000).
- Every direct leaf stores a particular safe-five clause, with all its literals strictly impossible throughout that closed box. The verifier reconstructs exact rational endpoints, verifies every literal of every leaf, verifies prefix completeness and fine widths, and independently regenerates the deterministic tree.
- Exact strict 4D affine-lift LP relaxation at cap 400 excludes 73 of the 144 fine boxes. There are 66 LP-possible and 5 LP-unknown boxes. Independent exact Cramer active-quadruple controls check the same branch vertex sets for actual test clauses. A positive LP result is not asserted physically feasible without separate exact controls.

### All five LP-unknown near-old boxes are globally closed
For a candidate new point near an old site p, write z=p+ρu, ρ=||z−p||∞>0, ||u||∞=1. A bounded-ball literal is exactly an affine-plus-quadratic increment in z−p. Strictly negative old values that cannot become positive in the cube are discarded based on their exact Lipschitz bound; uncertain nonzero values cause only conservative removal of their disjunction. For an old zero literal a·(z−p)+b||z−p||², strict positivity within ρ≤L requires a·u+3|b|L≥0 (halfspaces have b=0). Thus feasibility implies a conjunction of disjunctions of closed weak affine constraints on one of the six unit-infinity-cube faces. On each closed square, nonempty intersection of selected weak halfplanes would contain a vertex from the pairwise line arrangement including the square boundary. Complete exact determinant intersection enumeration and weak-sign checks disprove this relaxation at the stated radius. This is a necessary direction relaxation, not a sampled statement; zero or tied direction coordinates and degenerate polygon faces are included.

The table records the successful certified radius about the retained old-site index, and the complete closed suffix tree of the corresponding original fine position box. A coarse radius attempt that failed to prove the weak relaxation infeasible does not imply a true candidate. For rows with more than one suffix-tree node, the additional direct and exact LP leaves cover the part not inside the local certified cube. Every LP suffix leaf uses cap 100; every local leaf is checked to lie entirely inside the closed cube.

| Fine index | retained old index | certified L | direction intersections | sign checks | suffix nodes | direct | LP | local |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 10 |11 |10000000 |56066 |259185 |19 |2 |7 |1 |
|117 |12 |96477256 |35052 |219315 |1 |0 |0 |1 |
|127 |4 |20000000 |34222 |210338 |15 |4 |3 |1 |
|135 |2 |91193711 |47014 |208805 |1 |0 |0 |1 |
|137 |9 |88641636 |29650 |168467 |1 |0 |0 |1 |

The exact closed suffix trees have no retained or pending leaves. Their union with the original LP exclusions therefore leaves precisely 144−73−5=66 fine position boxes covering every possible generic fifteen-stock no-safe-five insertion. Each remaining box has an explicit actual rational GP no-safe-five insertion witness, verified by both exact single-insertion literals and the independent full lifted-ball trace catalogue. This demonstrates these controls are genuine physical positions, but does not assert the entire closed box is feasible.

The local formula uses ρ>0 because distinct insertion sites are part of the theorem. Degenerate distinct augmented stocks are handled globally by openness at the end, not by treating a box boundary or coincident label as generic.

## Product ledger, conditioned traces, and one common direction-region theorem
The unordered pair products of the 66 retained closed boxes total 66·67/2=2211, including same-box pairs. The first exact one-position In/Out necessary triple inventory uses independent feasibility in the two position boxes (therefore possibly different old ball centers). A safe five in this upper inventory is safe for every actual pair in the product. It closes 1233 products, leaving 978.

Condition each position on the entire strict no-safe-five fifteen-stock formula. The exact physical branch method clips weak affine 4D lift polyhedra and uses the proven strict-feasibility/convex-quadratic extremum tests to retain precisely those branches having a physical point satisfying their strict inequalities. Conditional In/Out is then tested by appending the needed strict literal, clipping, and running the same exact quadratic feasibility. Unknown branches would retain a conservative upper inventory rather than falsely exclude; no unknown branch row occurs among the 56 actual conditioned boxes used: all are nonempty. This strengthens the independent pair necessary triple upper inventory. It closes 895 products, leaving 83.

All these 83 remaining pairs belong to the **same coarse position box**, and both sides' fine-index sets coincide in the thirteen labels
\[
I=\{35,36,38,39,41,42,43,44,45,51,56,67,68\}.
\]
Instead of proving 83 separate direction trees, form one common conditional outer feature domain R from the union of the physically admitted single-position branch convex enclosures of all 13 fine boxes. The actual admissible features of every position in every one of these boxes belong to R. Compute exact old-center piece vertex/ray power bounds on every member, and take their outer minimum and maximum over all thirteen members. Intersect with the separately valid exact axis-box extrema. Thus these are genuine uniform bounds over the union, not assumptions that the union is convex or that its intermediate nonphysical features are feasible.

For a distinct x,y from that domain, normalize u=(x−y)/||x−y||∞ and m=(x+y)/2. When an exact three-trace would include one new site and exclude the other, the new mutual center margin is a positive multiple of ±u·(c_num−d m), including rays with d=0. Both u and m have exact conservative closed outer bounds from the two conditional member-union coordinate boxes. Use their independent bilinear maxima for upper margin components. The remaining upper components use the old selector piece constraints and conditional feature extrema. Clearing a generator's common rational denominator by a positive multiplier retains the signs of every margin and its homogeneity coordinate. A nonzero nonnegative dual combination with nonpositive dot product against every upper generator rules out all strictly positive common-center margins on that old piece. These proofs apply to every member simultaneously; they do not require the actual pair to lie at the outer feature-domain vertices. Consequently a certified absent triple on a direction leaf is uniformly absent for every actual admissible x,y from I in that direction leaf.

The complete direction atlas for this one common region is particularly small. There are six closed maximal-coordinate faces of the unit infinity cube, the x± faces need no splitting, and each y±/z± face is bisected once along its widest free coordinate. The table lists the safe five (retained labels 0 through 13, new positions 14 and 15) on each leaf:

| Axis | sign | suffix | safe five |
|---:|---:|:---:|:---|
|0|-1|root|5,6,10,11,14|
|0|+1|root|5,6,10,11,15|
|1|-1|0|0,8,9,11,15|
|1|-1|1|4,5,6,10,15|
|1|+1|0|4,5,6,10,14|
|1|+1|1|0,8,9,11,14|
|2|-1|0|2,3,6,7,14|
|2|-1|1|0,1,3,8,14|
|2|+1|0|0,1,3,8,15|
|2|+1|1|2,3,6,7,15|

For each leaf, every one of the ten triples of its recorded five is independently absent or has each old-center piece excluded by verified nonnegative dual weights. The verifier checks all possible direction faces, exact prefix coverage and every weak boundary, all old pieces, generators and dual dot signs. This is only fourteen face-tree nodes and ten leaves for the entire common region. The independent exact audit checked 4,696 dual-search comparisons, 74 old pieces, 372 generator/weight dot signs and 90 independently absent triple literals, with 572 actual member power-bound checks; an independent 16-stock catalogue tested 29,120 exact physical powers. The uniform theorem actually proves all 91 unordered products of the 13 boxes, but the ledger counts only the 83 previously residual products, so it never double counts the other eight. A separate actual GP two-insertion control from this group checks the selected uniform safe five with the independent true strict-ball catalogue; every stored member's actual physical witness also checks the conditional power bounds at the audited generators.

The final partition is exactly:
\[
2211\ \xrightarrow{-1233}\ 978\ \xrightarrow{-895}\ 83\ \xrightarrow{-83}\ 0.
\]
The replay verifies all index sets for exact uniqueness, containment, disjointness and exhaustive union. Neither sampling nor abstract SAT is used for any physical exclusion. The grouped audit is ordinary real Euclidean ball geometry with exact rational arithmetic.

## Degeneracy and reproduction
If a distinct but degenerate augmented 16-stock lacked a safe five, choose one strict exact three-ball witness contained in each of its finitely many five-subsets. Their strict power margins persist under sufficiently small independent perturbations of the two new locations with the old generic stock fixed. Generic distinct augmented stocks are dense because the finitely many nondegeneracy determinants are nonidentically-zero polynomials in the new locations. Thus a nearby generic no-safe-five stock would arise, contradicting the global proof. This is an openness argument over the full position space, not a claim that degeneracy can be replaced by a generic point inside every particular closed box.

Run `python unpack.py` to restore the verified literal source and atlas, then run `node global-replay.js` in the replay directory. This recomputes the root enclosure, every fine direct literal, full deterministic tree, all LP classifications and independent Cramer controls, all five local direction arrangements and suffix trees, all 66 independent actual rational single-position controls, the full 2211-product independent and conditioned ledgers, and the new grouped-direction atlas with every exact dual weight. The literal file SHA256 list ensures the entire packet is reproducible. It is a new fixed-core proof using earlier established geometric lemmas, not a broader H(16,3) conclusion.
