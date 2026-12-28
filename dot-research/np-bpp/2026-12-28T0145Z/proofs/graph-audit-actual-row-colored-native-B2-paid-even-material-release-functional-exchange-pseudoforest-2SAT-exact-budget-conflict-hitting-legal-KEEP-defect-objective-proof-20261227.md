# Paid even-material release, exact functional exchange recourse, and legal KEEP objective

Extend the actual row-colored native cap-one/two parity-flow KEEP theorem. A target is allowed to change a measured number of initially FULL/EMPTY materials. All actual constraints stay; no generic small budget. We derive exact legal near objective and finite control. No generic row coloring acquisition or NP inclusion.

## 1. Fixed release set and actual affected rows

Retain the verified row-colored inventory, actual unconstrained integral flow baseline and its HALF set H, initially even material set E (FULL or EMPTY), and physical selected/missing A/B rows of each half. Every exact physical word chooses final Boolean bit at every material. Relative to baseline, an initially even bit can only stay or toggle. A release set S subset E means exactly those initially even bits that TOGGLE. Set their final bits accordingly; all other even bits remain baseline. Define R(S) as all actual physical rows incident to S (A/B AND C). Then |R(S)|<=3|S|. Define H_R as all actual HALF materials incident to R; |H_R|<=9|S| by row width.

Enumerate final role/full bits for all H_R. Sender role1 becomes FULL, adds its missing A/B occurrence and doubled +1. Receiver role0 becomes EMPTY, removes its selected A/B occurrence and doubled -1. All bits incident on every row of R now specified (even by S, half by this enumeration). Check each affected row exact one. Reject this role branch for the fixed set if any fails. For each enumerated half t, if its uniquely determined changed A/B row (missing if sender, selected if receiver) lies in R, remove t from exchange matching requirement; its change is accounted by a checked row. Retain every other half, role pinned where enumerated. Unenumerated halves touch no R row.

## 2. Exact remaining pseudoforest/2SAT test

On remaining half vertices restrict the ORIGINAL functional exchange graph to candidate edges t→t' through A/B rows OUTSIDE R with both endpoints retained. It remains outdegree<=1, weak components pseudoforests. At every unaffected A/B row all initially even materials unchanged. Therefore original exchange argument applies exactly: every retained half's single changed occurrence outside R must be paired with a compensating retained half. If sender adds at an unaffected row its baseline selected material must be a half receiver whose selected row also outside R, hence retained; conversely if receiver removes there, a retained sender compensates. Removed halves cannot participate because their only change already checked in R, other occurrence unchanged. Matching edges cancel actual changes on their unique unaffected rows, and at most one edge uses a given row because all candidates through it share same old selected receiver. Unaffected row not used retains count1.

Compute ≤2 actual perfect matching modes per residual component by leaf/cycle peeling. Encode pinned roles of retained enumerated halves by unary allowed-mode restrictions. For C outside R, old half pair opposite-role constraints apply (or fixed full remains exact); use actual constant/signed mode role of retained half and fixed role of removed. Each condition constant, unary or binary clause. C in R already checked and no old pair relation demanded there. Solve 2SAT, backfill actual selected bits, verify EVERY physical row and legal weight N/3.

Necessity: any exact word with precisely release set S agrees with one H_R enumeration, passes affected row checks, and its unaffected changes give matching by the actual row argument, with C and pins satisfied. Sufficiency by direct verification. Thus exact algorithm characterizes all words with exactly S.

Enumerate |S|<=k and at most 2^(9k) role branches each. Deterministic N^{O(k)} polynomial factors, exact existence/witness or exact NO restricted to budget. No universal k or even-support closeness. Full budget |E| complete but may be exponential.

## 3. Conflict-directed acquisition of new release labels

Avoid blind N-branching at each step when actual contradiction supports are small. Maintain monotone paid toggle set S, affected R(S), and FIXED roles already enumerated for R(S) as branch commitments (not globally forced). Try exact residual test. If successful return verified full word. Otherwise build one of these explicit hitting sets of UNCHOSEN initially even labels. Every completion extending current commitments must toggle at least one indicated label.

(a) Checked affected physical row fails: all half roles fixed. Future extension preserving these and paid even toggles can change this row only by toggling an unchosen even incident material. Use those actual labels (<=3); empty means no extension.

(b) Residual exchange component lacks perfect matching: record its half vertex IDs and all their incident A/B rows (selected AND missing). Hitting set all unchosen even labels incident to any such row. Suppose future toggles avoid those rows. Their affected status unchanged. Existing pinned roles fixed. Any component half newly pinned through a C row was originally unpinned and hence both its A/B rows unaffected; it remains retained, only receives extra role restriction. Retained pinned halves' changed-row status cannot change. Thus component's retained vertex set and original candidate edges unchanged. New releases elsewhere may remove other vertices/edges or restrict roles but cannot ADD an exchange candidate (all candidates fixed by original baseline). There was no edge from this weak component to another retained one, so no new matching becomes possible, contradiction.

(c) 2SAT fails after local matching acquisition: extract actual contradiction certificate, e.g. implication paths l→not l and not l→l, or constant false clause. Every clause retains provenance: pinned actual half role in its component, or particular actual C pair row and corresponding role readouts (constants for removed halves, constants or one-bit modes for retained). Collect all complete actual residual exchange components referenced by certificate and all actual C rows whose opposite-role conditions occur. Hitting set all unchosen even labels touching any A/B row incident to any collected component half, or collected C row. If future toggles avoid these, referenced components and matching menus unchanged as above. New pins can restrict menus, never add modes; old pins fixed. Every collected C row remains unaffected, so its pair clause persists. Removed-half roles remain fixed and removed (their changed row already affected and R monotone). Hence same contradiction clauses with unchanged actual modes remain necessary. Constant contradictions handled by their actual fixed-pin/row provenance; empty bank means no extension.

This uses FULL actual local component menus/provenance of contradiction, not just a speculative hidden-label conflict. A component no matching due solely to pins can use (c), computing structural menus first and pins as actual clauses. Overcount safe.

Branch on candidate new even toggle labels in bank, add to S within budget. New affected rows introduce <=9 newly fixed half roles per added toggle; enumerate their choices keeping previous roles fixed. For any target with <=k toggles, at each failed node following its commitments, the proven bank contains an unchosen toggle of that target, and its actual new roles are enumerated. Therefore target not lost; within k depth one successful branch occurs. Empty bank or exhausted budget closes only that branch. All branches failing prove no target within budget, not global NO for k<|E|.

If max actual visited hitting bank size B_max is small, work <=(2^9 B_max)^k times polynomial and trivial depth factors. This is an adaptive conditional bound, no universal small core. Can fall back to N^{O(k)}. Global original exact NO only if functionally all original targets in this budget (or full even budget covered); no fixedgap conclusion.

## 4. Exact legal KEEP near-defect objective

Now S=empty but do not require A/B rows exact. Require each actual C half pair choose OPPOSITE roles; original C rows with full remain exact. Thus exactly one selected material at each C row, legal global weight N/3. Every half makes exactly one A/B change. At each A/B row r let s_r count sender halves adding missing occurrence there, q_r be1 if its unique old selected material is a half receiver (removes selected occurrence), else0. Final count=1+s_r−q_r. Actual absolute count defect

    |s_r−q_r|=s_r+q_r−2 min(s_r,q_r).

Summing, Σ(s_r+q_r)=|H|. A compatible exchange matching selects candidate edges directed from sender to receiver. For fixed roles, each receiver contributes one match iff its selected row has at least one sender. Each sender has unique missing row and candidate, so choose one per such receiver independently to form disjoint matching (no sender repeated, receivers distinct). Maximum matching size M=Σ min(s_r,q_r), exactly. Hence

    total actual absolute count defect D_abs = |H|−2M.

All C defects zero. This is true legal objective on restricted KEEP C-exact family. For W=N/3, actual row histogram q0,q1,q2,q3 satisfies q0=q2+2q3, D=q0+q2 and D_abs=q0+q2+2q3=2q0, so D<=D_abs<=2D. Exact zero remains KEEP theorem. Min absolute defect on this family equals max M, not optimizing all legal words.

Represent one independent Boolean variable per actual fixed C half pair. Each half sender/receiver indicator signed literal, partner opposite. Each receiver at most two incoming candidates since its selected row has two other slots. Its matched indicator is receiver-role bit times OR of actual predecessor sender bits (empty OR0). Thus maximizing M is explicit true Boolean objective of arity<=3 over actual C phase variables, repeated phase IDs simplify exactly. No generic optimization guarantee.

## 5. Fixed finite control

Predeclared seed20261228: generate8 independent row-colored partitions for each m=2,3,4, skip repeated physical rows without resampling; for each proper stock first <=20 lexicographic valid integral A/B baselines with C sums2. Exhaustively enumerate actual exact words, release subsets size0,1,2 and compare COMPLETE exact backfill sets with exact target filtering. Also enumerate every C-opposite role profile and compare actual absolute defect with independent brute compatible matching.

Results:24 generated,7 repeated-row skips,17 actual proper stocks,340 baselines,1,622 half occurrences,41 total exact physical words across stock inventory. Release cases k=0/1/2:340/1,558/3,425, feasible147/182/190, total recovered words173/187/192. Complete sets agree all cases; max local modes2, max fixed-half branch count8. All2,159 C-opposite profiles satisfy exact objective identity, max absolute defect8. No failed comparison. Replay enumerates local mode products at small sizes independently of polynomial 2SAT, verifying full sets. Not highgirth/fixedgap and does not separately benchmark conflict-core branching, whose proof is analytic.

Portable graph_keep_release_fixed_20261228.py and graph_keep_release_fixed_20261228_result.json; result SHA-256 cef8dc7eb543055144c448f6c092c2a740088774d6a3e8d7d872a784b51bc69e.

Mother: graph-audit-actual-row-colored-native-B2-cap-one-two-parity-flow-half-material-functional-exchange-pseudoforest-two-mode-2SAT-exact-KEEP-repair-highgirth-three-cover-proof-20261227.md
