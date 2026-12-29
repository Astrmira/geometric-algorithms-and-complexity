# C5 — Full two-orientation-flip robustness of thirteen spatial cyclic sites

This theorem extends the previously certified zero- and one-flip spatial cyclic exclusions. It uses exact finite geometric necessary conflicts; it does **not** equate a spatial orientation sign pattern with a complete ball-trace inventory. The unrestricted sixteen-site H(16,3) remains open.

## The theorem

Let p_0,...,p_{12} be real affine R^3 sites in an order such that every increasing spatial four-row determinant of their augmented coordinates (1,p_i) is nonzero. If all but at most **two** of these sorted determinants have one common sign, then the thirteen sites contain a safe five (five labels containing no exact three-site Euclidean ball trace). Thus τ_3≤8 on the restriction, and any larger stock containing it has τ_3≤n−5. The strict orientation-sign hypothesis, hence this exclusion, persists locally under small independent physical coordinate perturbations.

The zero-flip and one-flip cases already have separate complete RUP proofs. The present packet closes every physically relevant two-flip sign pattern.

## 1. Reduction to exactly 91 real orientation patterns

The preceding twoflip-plucker theorem established by rank-four three-term Grassmann–Plücker sign identities that any two opposite sorted four-volumes must be one of:
* two cyclic four-label windows whose starts are not adjacent cyclically;
* a cyclic four-window {i,i+1,i+2,i+3} together with a near-window {i−1,i+1,i+2,i+3} or {i,i+1,i+2,i+4}.

That theorem applies to actual real homogeneous rank-four nondegenerate points; it does not assume arbitrary formal signs realizable. Its exact classification at thirteen labels has 65+26=91 surviving patterns among 255,255 formal flips. The subsequent twoflip-realization theorem constructed actual rational affine realizations of **all** 91 by clustered cubic height shifts and an explicitly normalized projective recut. All 65,065 corresponding four-volume signs were independently checked. Thus the 91 are not merely hypothetical sign-compatible cases. The two earlier packets give full proofs and independent replay; the present verifier also directly reconstructs the 91 masks from the two types.

Reverse the linear order of all thirteen labels. For four labels the reversal permutation is even (six inversions), hence the common sorted sign and the two exceptions are reflected. It also preserves cyclic separation of a label set, actual convex-hull intersection, and the corresponding forbidden-pair and five-set cover conditions. Thus it suffices to treat one canonical representative for each reversal orbit; there are exactly 48 (the lexicographically smaller of the two sorted flip-mask pairs). roster.json records each representative.

## 2. Actual affine circuits supply the necessary geometric pair conflicts

Given a sorted six-set and a partition into disjoint triples A,B, the two convex hulls meet iff some five of the six labels have a compatible signed affine dependence. In fact an intersection is described by two nonnegative barycentric triples whose sums are one and whose weighted positions agree. A basic solution of this nonempty bounded five-equality polytope has at most five positive coordinates; no four points are affinely dependent, so exactly five occur. Their unique circuit signs agree with the A/B partition up to global reversal. Conversely such a circuit gives a convex hull intersection.

The signed circuit on an increasing five-set J has weights (-1)^j times the sorted four-volume Δ(J\{j}). Therefore the two-flip signs determine whether there exists a compatible circuit on one of the six five-subsets without needing any ball power/raw height data. When such an intersection exists, A and B cannot both be actual strict exact ball triples: subtracting their two inside-positive ball scores gives an affine functional strictly separating their disjoint labels. Finite ball traces can be made strict by a small radius increase retaining all excluded points.

For a putative no-safe-five geometry, its true triple inventory must satisfy every relevant five-set coverage clause and every such geometric binary conflict. We use two relaxations:

* **Separated formula:** as before, only cyclic-separated triple variables and separated five-set coverage clauses are retained (156 variables, 91 covers). On each six-set in lexicographic order, enumerate the ten unordered 3+3 partitions by the increasing three positions of the triple containing the first label. If both triple variables exist and the exact spatial sign test above gives an intersection, forbid their simultaneous truth. All other real restrictions are ignored.
* **Full formula:** all 286 triple variables and all 1,287 five-set coverage clauses, with all the same affine-circuit geometric conflicts included. This is stronger than the separated formula but still only a necessary geometric relaxation.

Crucially these conflicts are actual convex intersection consequences of a real orientation, not an assumption that every triple allowed by the conflict graph is an exact ball trace. UNSAT of the relaxation suffices; SAT of a relaxed model does not imply physical realizability of its selected triple inventory.

## 3. Complete finite certificate over the 48 reversal representatives

Of the 48 representatives:
* 31 already admit a previously verified RUP refutation from the common-sign or one-flip thirteen-site work. We reuse the exact existing learned clauses, but independently replay each proof on its **new** base conflict formula; no subset-inclusion or unchanged-conflict assumption is made.
* 15 remaining representatives are refuted by newly certified RUP additions in the separated formula.
* The last two representatives, flip masks (30,1920) and (30,3840), illustrate genuine weakness of that relaxation. Their separated formula is SAT; the concrete abstract assignments in weak-sat-controls.json select 17 and 19 separated triples respectively and satisfy every retained clause. This is verified independently and is not a geometric twelve-/nine-hit witness. For both patterns the stronger full formula (286 variables, 1,287 covers and 5,148 genuine binary conflicts, 6,435 clauses total) is UNSAT.

The **17** newly needed refutations contain in aggregate 1,761 RUP additions and 18,053 literals, with each proof ending in the empty clause. The earlier 31 proofs are carried in prior-certificates.json (the exact existing original and eight one-flip proof lists); the new clause lists are in new-certificates-00.json and new-certificates-01.json. roster.json specifies which proof is reused or constructed; every constructed record specifies whether its base is separated or full.

To reproduce, put those five JSON files together with verify.py:
```
python3 verify.py
```
The standard-library verifier reconstructs the 91 masks and 48 reflection classes, reconstructs every base from the strict affine-circuit sign criterion, checks each RUP addition by assuming all negated literals and plain repeated full-clause unit propagation until contradiction, verifies the final empty clause, and independently evaluates the weak SAT controls. All 48 proofs were replayed successfully, including the 31 reused proofs on their actual new base clauses. verification.txt records the full replay. generate-new.py shows the separate proof-extraction provenance for the 17 new models (candidate lemmas from a propositional solver, independently checked by watched-literal RUP and dependency trimming; the final verifier trusts none of the solver's status assertions).

Thus every representative has an UNSAT **necessary** actual geometric trace model, and reversal covers every one of the 91 possible two-flip orientations. Together with the previous zero/one-flip results, the claimed full at-most-two theorem follows.

## 4. Independent actual Euclidean trace audit on all 91 explicit coordinate stocks

The preceding orientation-realization packet supplied concrete homogeneous rational rows (D,X,Y,Z), D>0, for every one of the 91 patterns. This packet also copies the exact coordinate file for a self-contained geometry replay. A projective recut used to realize those orientations need not preserve any ball traces, so the true traces were recomputed independently **from the resulting actual affine coordinates**, not transferred from a source cubic.

For each row interpret its affine point as (X/D,Y/D,Z/D) and multiply all points of its stock by the common least common multiple of denominators to obtain integer coordinates, only a Euclidean similarity. geometry-audit.js reconstructs all 715 spatial four-determinant signs and verifies the exact two intended exceptions on each stock. It generates every exact pair and triple by the signed five-circuit criterion, then independently enumerates all four-contact spheres by direct rational Cramer interpolation, giving explicit strict affine perturbation witnesses, checking positive squared radii and every actual site power sign. The independent complete inventories agree. Exhaustively scan all five-label subsets for safe ones.

Results: all 91 stocks are fully generic for the circle/sphere catalogue (no degeneracy perturbations were needed); every one really has a safe five. A total of 845,845 raw contact power comparisons and 237,523 strict witness power checks passed. Safe-five counts range from 74 to 291: minimum at the stock with masks Q=30,R=240, with 71 actual exact pairs, 122 exact triples, and 74 safe five-sets. The two weak-model SAT orientation types' particular explicit rational realizations have respectively 91 and 86 safe five-sets. These exact data are independent controls, not the proof of all realizations of their orientation type; the finite necessary-conflict refutations give the universal conclusion in the stated class.

The complete computed table is geometry-results.json. Run `node geometry-audit.js coordinates.json`. A fresh independent all-91 replay matched it exactly. No interpolation of missing input points or trace assumptions from orientation were used.

**Scope:** rigorous safe-five exclusion for all true generic thirteen-site configurations admitting an order with at most two opposite spatial four-row determinant signs. The exact orientation signs need not determine the actual triple catalogue; they suffice for the geometric impossibilities used here. More flips, degenerate four-volumes and arbitrary spatial stocks remain outside this result. In particular this is a new stable local subfamily theorem, not a resolution of unrestricted H(16,3).
