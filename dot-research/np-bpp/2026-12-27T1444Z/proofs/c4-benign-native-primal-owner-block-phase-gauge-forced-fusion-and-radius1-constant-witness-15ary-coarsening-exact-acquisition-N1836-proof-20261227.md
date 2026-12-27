# Actual owner-block phase gauges: forced fusion and constant-witness coarsening

Date: 2026-12-27. Pure ordinary finite mathematics. This is an acquisition theorem for one actual native primal packing chart, not an algorithmic inclusion, not a general small coarsening theorem, and not a new solution of the fixed N1836 stock. It strengthens the categorical 2SAT gauge recognition in the C4 predecessor and its general conflict-pair coarsening search: one failed component always supplies a witness involving at most six groups, irrespective of its width or number of materials.

## 1. Actual chart and permissible merges

Use the actual owner cycle chart of the previously frozen C4 primal construction. Let R be a verified conflict-free packing of a proper cubic native inventory, and U its unselected actual materials. Each covered row has owner a in R and two materials b,c in U, giving an actual b-c edge labeled a. The common owner activation word is described by Bq=B1 over GF(2), where B is the actual cycle-versus-owner matrix. Its full affine solution set factors into its actual fundamental column-matroid components. Thus choose coordinates u_j in GF(2)^{d_j} for these independent owner-block affine factors (including zero-dimensional factors). No minimum-weight restriction is imposed when claiming exact target completeness.

For every actual connected component C in the U pair graph, solve along a fixed spanning tree. Every readout at an actual material v in C has the form

    z_v = t_C + c_v + sum_j f_{v,j}(u_j),

where t_C is the free root phase, c_v is a known constant, and each f_{v,j} is a linear form on the actual factor coordinates. The tree root has f_{root,j}=0 for every j. All non-tree pair equations hold precisely because Bq=B1. These are actual equations on the covered physical rows. The original holes remain explicit physical row constraints.

A partition of the original owner blocks into superblocks simply concatenates the independent factor coordinates. This is an exact reparameterization; it neither identifies old independent bits nor removes any actual chart target. A phase gauge for component C changes the root variable to

    t'_C = t_C + sum_J theta_{C,J}(u_J).

The goal is that each actual material has a residual coefficient word (f_{v,J}+theta_{C,J}) with support size at most one over the superblocks J. Constants c_v need not vanish and are retained separately. The choice of gauge for one component does not restrict another. Owner readouts retain their own block. This is an algebraic recognition problem, not itself the final native solver.

Regard a full linear coefficient on a superblock as one categorical symbol. Concatenation of coefficients under merging is exact. A gauge exists precisely when the set of actual coefficient words has a common Hamming ball center of radius one. The root coefficient word is zero. All tests use exact GF(2) linear-form vectors; “zero” means the entire form is zero, not its value on a selected target.

## 2. Complete polynomial radius-one recognition

Any two words in a radius-one ball have Hamming distance at most two. In particular, if some actual v has coefficient support at least three, the component cannot have a gauge.

If all words have support at most one, the zero center works. Otherwise choose any actual word w of support exactly two, at distinct groups i,j. Since a center is at distance at most one from the zero root, it is either zero or nonzero in exactly one group. Distance from w rules out zero, and forces the only nonzero group to be i or j with that symbol exactly equal to the corresponding symbol of w. Therefore the only candidate centers are

    theta^(i) = w_i on i, zero elsewhere;
    theta^(j) = w_j on j, zero elsewhere.

Check both against every actual word. This gives complete polynomial recognition independent of the number of groups and their dimensions. It is equivalent to the earlier categorical 2SAT construction, but yields a much smaller explicit failure witness. For root words that are not zero, subtract the reference word first.

## 3. Mandatory pair fusion and fixed-point closure

For two distinct current superblocks I,J, project every actual word in a component onto its two symbols (f_{v,I}, f_{v,J}). If any feasible later coarsening leaves I,J in distinct final superblocks, its valid center, restricted to their original coordinates, supplies symbols a,b with

    for every v in the component: f_{v,I}=a OR f_{v,J}=b.

Indeed, if both residues were nonzero, the two final superblocks would each have a nonzero residual, contrary to the desired radius one. This remains necessary even if either I or J is merged with arbitrary other groups.

The actual root pair is (0,0), so a=0 or b=0. Hence this cross coverage test reduces to checking:
* all f_{v,J} with nonzero f_{v,I} are equal (empty and singleton sets pass), OR
* all f_{v,I} with nonzero f_{v,J} are equal.

If neither passes, the two groups MUST be merged by every successful coarsening. The two failing sets give actual incompatible witnesses, not a heuristic similarity criterion. The test automatically handles constant factors and repeated coefficients. If one were searching arbitrary categorical projected offsets, a value absent from an actual dictionary could be replaced by any present value without losing covered words; the zero-root argument is stronger here.

Merge all such mandatory pairs across all actual components simultaneously and repeat. Each nonempty round decreases the group count. Every target comparator partition consistent with the current groups remains consistent after merging; by induction the closure is mandatory in every feasible comparator. Moreover, after merging a forced pair I,J with different other groups, the same projection still obstructs their being separate. Thus no already forced merge can be invalidated by unrelated mergers, and repeating until no force remains yields the least closure under these pair rules (common refinement order), independent of worklist order. No claim is made that the pair closure alone is sufficient.

Because coordinates are concatenated, the rank and nullity of a union of original direct-sum column blocks are exactly their respective sums; no artificial cancellation in rank is used. A cap on the summed local nullity, or on another monotone upper resource, can be applied during this search: if a forced group exceeds the cap, no coarser solution respecting that cap extends this node.

## 4. Complete bounded-merge search with at most fifteen branches

Let h be the allowed total reduction in group count relative to the original partition. After mandatory fusion, if every component passes Section 2, return the verified gauges. Otherwise select any failed component. There are just two cases.

**Case A (support at least three).** A word v has nonzero coefficients on three distinct current groups I,J,K. A valid center for the comparator has distance at most one from both the root and v, so root-v distance in final groups is at most two. If those three groups all stay distinct, v still has at least three nonzero symbols: concatenation cannot cancel one group's nonzero coefficient against a different old group's coefficient. Thus the comparator merges some pair among I,J,K. Branch on the three pairs.

**Case B (two centers rejected).** All current words have support at most two. The nonzero-support word w used in Section 2 has two groups i,j; choose one actual word v_i rejecting center theta^(i), and one actual word v_j rejecting theta^(j). Let T be the union of the nonzero group supports of w,v_i,v_j. This set has at most six groups. The zero root plus these three words is itself a radius-one obstruction. If all T groups remain distinct in the comparator, each of the three words remains supported on the same distinct final groups. Any group outside T has all three words' coefficients zero. Merging any T group with outside groups changes its categorical symbol by concatenating zeros in these words, which preserves equality/non-equality of their symbols. Now the only centers close to both root and w are still precisely the two full symbols of w in its distinct groups, including the zero added coordinates. They are still rejected by v_i or v_j respectively. Thus a feasible comparator must merge at least two of the T groups. Branch on all pairs of T; at most binomial(6,2)=15 branches.

Each explicit branch merges two current groups and strictly spends one merge. Mandatory fusions spend their actual group-count decrease. On any root-to-leaf path the sum of these decreases telescopes. A comparator with total merge budget h that extends the current partition must extend at least one child by the preceding witness argument. This proves complete target-comparator coverage, by induction on the remaining merge budget; there is no hidden favorable selection of a local center. If all branches fail within the budget, this rejects the structural gauge condition only, not native YES.

Each node runs only polynomially many exact coefficient and pair checks. The total running time is 15^h poly(N), with optional monotone caps. Thus h=O(log N) gives polynomial time and h=O(log^2 N) gives strict quasipolynomial time N^{O(log N)}. There is no generic guarantee that such an h is small. Unknown budget can be increased from zero to a declared limit (or using geometric stages, keeping the last verified success); the stated bound refers to the actual successful budget.

## 5. What a successful gauge enables, and what it does not

A returned coarsening preserves the full original owner affine chart. Each actual material readout in a covered component now depends on its phase t'_C and at most one independent superblock. On a covered row with owner a, its two U coefficients differ by the owner's affine activation form. If that form is nonconstant in owner superblock J, neither nonzero endpoint residue can lie in a different superblock (otherwise the difference has a nonzero component there); both endpoint forms therefore belong to J or are zero. If the owner form is constant, the endpoint residual forms coincide, and the row's only nonzero owner-block dependence is the common endpoint block. Retain all affine constants and the actual owner bit. Hence the earlier exact local-block and phase-menu construction applies with superblocks in place of the original factors.

It still requires genuinely tractable local state menus and valid global compatibility (for example the exact bijunctive subcube-menu test from the predecessor with the actual hole profiles fixed). Outer pair hulls alone are not exact. The original holes must be enforced or explicitly paid by a separate certified method. Coarsening may increase local state complexity even when the radius-one gauge exists. No claim is made that all exact targets fit a feasible gauge, that gauge failure proves true NO, or that this structural decomposition always yields a cheap full solver.

## 6. One fixed raw-only structural replay, N=1836

The same previously locked ordinary raw stock was used, with the same natural-ID greedy initial packing, same actual owner cycle chart, same basis and local coordinates; no new optimization, word selection, basis trial, seed, or retuning. Raw input: source-cheap-N1836-actual-raw-row-only-fixed-control-20261226.json. Prior control and exact matrix certificate are referenced in the companion JSON. It is not a claimed high-girth asymptotic experiment.

Initial actual chart: W0=517, D0=285, B rank 298, nullity 219, original 146 column-matroid blocks, 66 actual U graph components. Prior single-block gauge recognition accepted 21 components and rejected 45; accepted components contained U=240 actual materials and 306 actual good rows, no hole entirely contained in them.

Run exactly the deterministic simultaneous forced-pair closure of Section 3 once to its fixed point, then the complete radius-one recognition. One nonempty round contained 58 distinct incompatible group pairs, fused 146 groups to 89 (57 actual group-count merges). No further pair was forced. The largest group contained 30 actual owners; maximum rank 25, maximum nullity 9, maximum min(rank,nullity) 9. Group histogram (rank,nullity): multiplicity:

    (9,6):4, (5,4):1, (8,3):12, (10,9):1, (2,3):12,
    (24,6):1, (25,5):2, (6,3):3, (4,2):2, (3,2):2,
    (1,1):21, (0,2):28.

After closure, actual radius-one recognition accepted 38 components and rejected 28. Twenty-seven failures have root-support greater than two; one has both possible centers rejected. Maximum root-support is four. Accepted components contain U=429 actual materials and 534 actual good rows; three physical holes have all their U materials in accepted components. The structural closure thus genuinely improves the coverage, but the entire chart still fails. No optional branch search, new phase optimization, or new native word was computed. Report this as measured partial acquisition and honest global stall.

Companion: c4-benign-native-primal-owner-block-phase-gauge-forced-fusion-radius1-constant-witness-coarsening-N1836-control-20261227.json (36,051 bytes). It records the actual forced-pair identifiers and component witnesses, exact resulting owner groups and coordinate masks, physical component results and offsets.

Independent root replay on the same fixed input and chart reproduced all headline counts: one round, 58 incompatible pairs, 146 to 89 groups, maximum rank/nullity/minimum-side/group size 25/9/9/30; 38 accepted components, 27 support failures plus one two-center failure; U=429, good rows=534, holes=3. Root staging script independent-fixed-N1836-forced-gauge-fusion.py (1444Z). This was recognition only, with no new word optimization.

The parent independently checked the radius-one geometry and six-group obstruction: the weight-two reference forces exactly one full symbol of w; the rejecting words have total support union at most six; mergers outside this set preserve the actual projected obstruction. These are the essential completeness steps.

## 7. Provenance and boundary

Credit the preceding C4 owner graph exact syndrome and fundamental-matroid component theorems, the categorical 2SAT gauge recognition, and the previous bounded coarsening exploration. The new content is the mandatory all-pair cross-cover closure and a width-independent constant branch witness, improving the arbitrary local conflict-pair branch count to 15. Neither generic closest-string algorithms nor elementary union-find are novelty claims. Only the precise actual affine coefficient gauge and physical fixed-inventory control are asserted.
