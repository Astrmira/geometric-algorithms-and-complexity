# Conditioned outside matching affine-hull dominance: unequal external responses and genuine rank-one varying color

NAV addendum, 2026-12-28. Improves the previous nonsymmetric parallel odd-chain private-dominance face acquisition: even when an option changes an EXTERNAL color, and the outside contribution is not constant, compute the true affine hull of the CONDITIONED outside perfect-matching parity response on changed colors. If every vector in this hull gives a nonnegative odd-count improvement, prune the dominated selected option, preserving original rainbow feasibility and best near odd-count objective in the family. Strict connected actual proper completed carrier below has genuinely varying outside parity rank one: ordinary private-color equality test and constant-outside extension both fail to justify this deletion. Pruning nevertheless collapses exponential per-core-pin support to singleton while total near support remains exponential. No generic small projected rank, dominance, favorable initial face, or raw high-girth transfer.

Mother:
B2-native-actual-connected-nonsymmetric-matching-face-parallel-odd-degree2-chain-equal-external-parity-private-color-dominance-exact-rainbow-and-near-optimum-preserving-pruning-far-core-pin-support-collapse-strict-cubic-carrier-proof-NAV-C7-20261228.md.
The exact bipartite perfect-matching incidence-affine-span identity is earlier C3/C7, also reviewed in
B2-native-actual-supplied-exact-dual-simple-bipartite-cubic-rainbow-matching-all-nonzero-size-slices-odd-color-affine-rank-obstruction-proper-slice-full-even-span-self-contained-highgirth-fiveover32-nullity-bound-proof-NAV-C3-C7-Graph-20261228-addendum.md §2.
No new identity of all perfect matching affine spans claimed.

## 1. Exact common outside matching family when either parallel chain is selected

As in mother the actual native materials in a supplied allowed bipartite matching face connect row shores L,R, colored by actual U rows (three exact dual colors, C=N/3 rows in each class). For full perfect matching M let z(M) be actual U color parity, maximizing wt(z). Choose one actual matched edge per odd color for legal physical packing W=wt(z), D=N-3W. z=1_C is the exact rainbow native target.

Identify a bundle of parallel odd maximal degree-two chains between the same opposite-shore distinct hubs u,v, with all interior vertices disjoint and no relevant forced edge inside. Use only actual allowed incidences. Each chain has selected alternating positions1,3,... and unselected positions2,4,..., exactly covering both hubs or neither, respectively, and covering all its own internal vertices either way. Bundle status either selected one chain or none. As earlier, let T_j be actual color parity of chain j's unselected edges and S_j of selected edges, baseline R_base=Σ_j T_j, and full selected option parity

    R_j = R_base + S_j + T_j.                             (1.1)

All parities over GF(2); unselected alternatives included, not just selected path colors.

For comparing any two SELECTED options, an exact structural fact is that the family of outside perfect-matching completions is IDENTICAL. Remove both hubs u,v and every internal graph vertex of every chain in the bundle. Outside graph H consists of remaining actual allowed edges entirely between remaining vertices. In a selected bundle state all removed vertices already covered by bundle matching edges, so no remaining selected material can touch any removed vertex, and restricting M outside the bundle is a perfect matching of H. Conversely any perfect matching of H united with the chosen bundle state covers each original graph vertex exactly once. This is a bijection for each selected option. All outside graph choices are independent of which selected option was chosen. If previously forced outside edges exist, respect them, exclude their already matched endpoints and retain their actual fixed color parity offset. If a previously forced edge incident to a removed hub/vertex is incompatible with the selected bundle state, that selected status is infeasible; our comparison can simply skip such bundles or handle this direct case. In the strict carrier there are no forced material choices. An arbitrary additional virtual parity constraint on the TOTAL parity may distinguish options; require it to be preserved by R_j+R_j' or omit from this assertion. Ignoring such a constraint can bound objective but cannot itself authorize violating a required matching fiber. Exact rainbow preservation below follows from objective nondecrease, not a presumed identical external response.

If H has no PM (ordinary matching verifies), no selected option can participate in any old PM; forbid first outer edge of EVERY bundle chain to keep only none-selected mode, without loss of old PM family. If H has a PM, every selected bundle option has an outside PM completion (under stated compatible fixed constraints). The none-selected status is different (hubs available outside) and not compared in this rule; its allowed choices remain unaffected by any selected-option pruning. This exact common outside family is the key to not confusing full graph parity correlations with correlations under selected status.

## 2. Exact mechanical projected outside affine hull

Let P=supp(R_j+R_j') be the actual colors that differ between two selected options. Only these can contribute to difference in total odd-color objective. For H as above, compute the affine hull over GF(2) of actual OUTSIDE parity restricted to P, including any known outside forced offset. This is mechanically obtainable by the earlier exact matching affine-span identity on actual allowed edges:

1. Find one actual perfect matching M_0 of H by ordinary matching. Contract its matched edges and direct nonmatching arc from the left endpoint's contracted vertex to the right endpoint's contracted vertex.
2. A nonreference edge is in some PM iff its arc is on a directed cycle, equivalently in one directed strongly connected component (SCC). Necessity by symmetric difference against M_0, sufficiency switch a directed simple alternating cycle. All reference edges allowed. Remove every other outside edge. This preserves all outside PMs and ensures every retained edge is allowed.
3. For the retained outside graph, GF(2) span of incidence-vector differences of actual PMs equals the kernel of its vertex-edge incidence B_H. Review: each difference is even at every vertex. Contracting M_0 identifies the even-edge kernel with ordinary cycle space of the nonmatching arc multigraph (matched edge bits determined by common endpoint parities). In every weak component all arcs are on directed cycles and hence it is strongly connected. Directed cycles span ordinary GF(2) arc-cycle space: take root-to-v paths P_v; for arc e:u→v the vector P_u+e+P_v is sum of two directed closed walks using a common return path, and summing these generators over any even edge vector cancels every vertex path. Directed simple cycle switches are actual PM differences. This proves equality, not just containment, on the retained allowed edge bank.
4. Let C_P be the actual outside color incidence rows restricted to changed colors P, on these retained edge IDs. Outside parity affine hull is exactly

    A_P = z_P(M_0 outside + fixed offset) + C_P(ker B_H). (2.1)

Compute by GF(2) Gaussian elimination and mapping a kernel basis, all polynomial in actual sizes. No assumption that each vector of A_P is attained as a matching parity: it is a true affine hull, a superset containing all attainable parities. A zero row functional on the image certifies constant outside parity for that color (equivalently corresponding outside color incidence annihilates ker B_H, row-space test). This can hold even if the color has genuine matching-allowed outside occurrences.

The outside graph and its affine direction space depend only on selected bundle mode, not which selected option, so compute its allowed support and full outside parity span once if testing many options. Restriction to each P can then be computed exactly. With other fixed constraints that restrict outside family, the full H affine hull remains a safe overapproximation for a nondecrease test (but options must preserve required constraint offsets as stated above).

## 3. Conditioned affine response dominance

For every w∈A_P, representing a possible outside parity profile on changed colors, calculate exact ordinary integer objective difference

    Delta(w) = wt_P(R_j' + w) - wt_P(R_j + w).          (3.1)

All colors outside P contribute the same objective irrespective option. If the minimum of (3.1) over A_P is ≥0, option j' DOMINATES j for every actual outside PM. This is a sufficient check, even if some points of A_P are unattainable. For an old full PM selecting j, keep its exact outside completion and replace the bundle by selected j' plus all other unselected chains. Vertex coverage stays a perfect matching by §1 (same removed vertices covered), and (3.1) gives nondecreasing actual odd-color count. Forbid the first outer edge of j to kill its selected mode while keeping its unselected internal coverage. The new matching family is a subset of old; for every old matching a new one has at least its score, hence global MAXIMUM odd-count objective exactly preserved. In particular if some old PM was rainbow score C, its image must still have score C. No entire objective-spectrum preservation is claimed. If affine hull test fails to show nonnegative Delta, make no dominance inference; the actual relation could still dominate but this certificate does not prove it.

Mechanical exact checker: let r_P=dim direction(A_P). Enumerate its 2^r_P vectors using a Gaussian basis, calculate (3.1) for each. This is 2^r_P poly(N) time, polynomial for measured r_P=O(log N), quasipolynomial for O(log² N). No generic small r_P. If r_P=0 the outside contributions on changed colors are FROZEN constants; the checker can compare even differently external color responses. Literal private-color equality criterion in the mother is a special sufficient case (difference only on colors with identically zero outside parity, so r_P=0 plus objective improvement). Here r_P can be nonzero. One may compare pairs of options, delete a dominated one, and repeat. If a retained dominator is later dominated, the pointwise nondecrease replacements compose. The outside graph of a chosen bundle with removed hubs/internals stays the same while pruning other selected options in that bundle. Across bundles recompute or retain a certified overapproximation as appropriate; original verified private vertex/edge structure must remain valid. None-selected state throughout untouched.

Optional polynomial grouped Walsh certificate even if r_P large (standard signed-character lower-bound principle adjacent to earlier C7/NAV objective work, no novelty claim for the generic algebra). Parameterize each w_c on A_P as t_c+ell_c·theta. For c∈P put sigma_c = (R_j')_c - (R_j)_c as ordinary ±1. Then

    Delta(theta) = Σ_{c∈P} sigma_c (-1)^(t_c+ell_c·theta).

Group equal actual affine normal ell_c with signed coefficients, writing constant K_0 and coefficient K_ell for each nonzero ell after cancellations. The straightforward lower bound

    Delta(theta) ≥ K_0 - Σ_{ell≠0} |K_ell|

is exact to check and polynomial. If nonnegative it certifies dominance independent of total affine rank. It need not be tight, and negative bound gives no inference. The strict rank-one control below has Delta=1+(-1)^w_d≥0, also certified by this grouping. A direct enumeration of its two profiles gives the same answer.

## 4. Stronger strict actual carrier: external color genuinely varies, rank one dominance

Use the immediately previous connected nonsymmetric parallel path construction with m multiple16, k=m/16 active original local cycles, q=m/8 replacement hub diagonals chosen among neutral local hubs (indices k,...,k+q-1 in the analytic designated order). In each replacement, two external edges carry original diagonal color c and new p, two parallel paths have colors good=[b,a,p,b,a], bad=[a,c',p,d,c']. Previously a,d were both private to the bundle and simple private dominance chose good. Here make one modification OUTSIDE each bundle that invalidates that previous test yet leaves conditioned affine dominance.

For each replacement j, select a distinct other neutral local hub (indices k+q,...,k+2q-1, disjoint from all active/ replacement hubs; k+2q≤m). Call this auxiliary hub. In its second macro path A_i→B_i (three-arc subdivision via a_g,b_g), recolor only the FIRST nonmatching arc L_A_i→R_a_g: change its old default color b_g to the replacement gadget's label d. This is one genuine allowed OUTSIDE occurrence of d; the other occurrence of d is on bad path position4. The old b_g now has only its reference diagonal occurrence (unless other designated modifications, which do not touch this distinct private node). The new d incidence endpoints at the auxiliary local path are distinct from both endpoints of its bad path edge; d count 2≤3. No repeated color-endpoint pair created. Original p,a,b,c' gadget labels and all other physical degree/pair properness verified as in the mother remain; no endpoint degree change. We choose the second macro path so its old b_g is distinct from main extra color w_i=a_f of first local macro path and from all first-k changes, hence the new pair below is disjoint from all other response pairs except its intended d partner. All labels explicitly fresh/distinct. No new vertices/edges in this recoloring.

### 4a. Strict comparison under actual conditioned outside matching family

For a replacement bundle comparing two selected path options, full bundle selected parities as before differ on EXACTLY P={a,d}: good has a and d each odd; bad has a twice (even) and d absent (even). External color p has same odd contribution; original c external edge absent for both selected options. Now a still has no outside occurrence but d has the one genuine aux local arc outside. Literal private-color comparator fails because external d responses differ. Also d is NOT an outside constant, even conditional on selected bundle status: the original replaced hub diagonal is unselected, which can be realized by switching its own (neutral) local cycle; independently switch or do not switch the distinct auxiliary local cycle, each consistent with that selected status. Thus the outside occurrence of d can be absent or present. Both actual outside PMs exist. Since a outside absent and d single outside edge, the exact projected outside parity affine hull is

    A_P = {(0,0),(0,1)} on order (a,d), rank1.

The same can be verified mechanically without hidden local-cycle labels by ordinary outside matching feasibility conditioned on excluding versus forcing the sole outside d occurrence. Both are feasible after removal of bundle hubs/ interiors. This is precisely an actual affine-projection certificate, not an assumed d distribution. The two possible values of Delta(good minus bad) are

    Delta(0,0)=2,  Delta(0,1)=0.

Equivalently Delta=2-2w_d, nonnegative for every projected outside parity. Thus good dominates bad, with strict improvement when d's outside bit zero and tie at one. Reverse dominance fails because -2 occurs. The constant-outside special case cannot classify d as fixed, and literal external equality also fails: this is a strict use of the positive-rank affine envelope comparison. As before the two unequal length-five chain color equality patterns prohibit a boundary-fixed path symmetry (3 vs4 distinct labels in those sequences). No symmetry used.

The mechanical checker can acquire any actual parallel length-five bundle, compute changed coordinates P of full selected responses, acquire the outside affine projection by §2 (or this measured two-value check), compare exact integers, and forbid bad path first edge. Unselected path modes remain intact, including when original diagonal chosen externally. All q such gadgets detected and pruned independently; each outside comparison remains valid for later restricted families (outside possibilities can only shrink; optionally recompute). No hidden target label or known optimal matching needed to choose good.

### 4b. Exact parity support and true far-core pin reduction

Cycle/ordinary matching combinatorics are unchanged by this recoloring. A chosen auxiliary local switch now toggles e_old+e_d, where old=b_g lost from its previous neutral macro path. The bad selected-option error pair is e_a+e_d. Within the local mode family the neutral replaced-root switch can be chosen to enable bad, independent of switching its auxiliary distinct local cycle. Thus local support on each trio {a,old,d} is exactly the even four-state space: zero, e_a+e_d, e_old+e_d, e_a+e_old (both choices cancel d). Each nonzero trio state has exactly two bad colors. All q trios mutually disjoint, also disjoint from k original active local color pairs and the 2m global main coordinates. Consequently local-mode parity support 2^k 4^q. Main mode uses no local auxiliary cycle, so outside d absent there; q bundle bad choices independently give main response plus subsets of bad pairs, support 2^q. Full prepruning family has

    |S| = 2^q (2^(k+q)+1),
    rank = k+2q+1,
    ordinary PM count = 3^q 2^(m-q) + 2^q.

There is a true rainbow reference matching (all original diagonals selected, both parallel paths unselected, auxiliary nonmatching d arcs absent), no need reveal it to the acquisition.

Native counts remain C=11m+5q=93m/8, N=3C=279m/8, retained edges23m+11q, residual slots10m+4q>36. Proper deterministic completion and actual allowed/native connectivity unchanged from previous graph (only colors edited). Initial allowed face forbids full completion edges; no highgirth assertion.

With b=floor(C/22), bad compatibility graph:
- shared gadget bad labels a,d (2q) can all cooccur pairwise, and cooccur with either main coordinates or any local-only bad labels;
- local-only labels 2k original active-pair coords plus q old auxiliary colors form clique (within each trio any pair possible; across trios independent; local pairs independent);
- main coordinates 2m form clique, but never cooccur with a local-only label (main cycle excludes aux/active local switches).
Thus graph is join of the 2q shared gadget clique with disjoint cliques of sizes 2k+q and 2m. Local-only degree2k+3q-1=m/2-1<b, hence all peel from b-core; shared labels plus main stay complete above threshold. Local bad count maximum2k+2q=3m/8≤b (each trio contributes at most two), main always far (≥2m). Before dominance exact far set size2^q and every main-core pin support 2^q. Each shared-gadget bad pin support is

    2^(q-1) + 2^(k+1) 4^(q-1):

the first term from main mode with its bad pair chosen and second from local mode where given trio coord is bad in two of its four possible states. Both exponential with m. This is measured far-core obstacle even though exact target exists.

After rank-one dominance prunes all q bad selected modes, all private replacement states as good, anchor auxiliary switches remain; each gives pair {old,d} independent of k initial local pairs. Hence total parity support becomes 2^(k+q)+1, still exponential, rank k+q+1, ordinary PM count 2^m+1. Bad graph now disjoint cliques of sizes2(k+q) local and2m main; local size3m/8≤b peels, core exactly main labels. Main parity unique, every core-pin support one, far list one. Exact target and max odd-count objective preserved by the general affine comparison, even though outside response d varied. The preceding far-only acquisition can mechanically certify singleton support in each required pin, eliminate the sole main difference by deterministic one-row hash, and obtain arbitrary surviving actual local PM. Worst bad count2(k+q)=3m/8, so physical legal

    D ≤ 6(k+q)=9m/8=N/31 < N/22.

Every returned actual packing row count verified zero or one. This is true near output, not merely proof of exact target existence. The objective prior to pruning within the FAR main subfamily itself is also preserved here (best bad count2m achieved by choosing good in all bundles). We do not infer global far-subfamily optimum preservation in arbitrary dominance settings; the general theorem preserves overall maximum odd count, and particular mode family here has same outside state structure.

## 5. Independent finite actual rank-one comparator replay

Companion:
B2-native-actual-matching-conditioned-outside-affine-dominance-rank1-varying-color-far-core-exact-control-NAV-20261228.js.

Fixed m=16,32 with k=1,2, q=2,4 (larger family counts analytic). Build actual graph of previous carrier with the specified extra outside d recolorings, deterministically complete, verify degrees, all pair properness and connectivity, then independently relabel rows and scramble retained/forbidden IDs. Independent actual path parser acquires length-five parallel bundles, computes FULL selected bundle parity including other unselected path, and checks the private/external classification:
- each option's literal external response differs (d), so simple private-equality pruning unavailable;
- changed colors exactly a,d; a has no allowed occurrences outside bundle; d has exactly one, not incident to any removed hub or interior;
- construct actual outside residual graph by removing those bundle vertices; ordinary augmenting matching tests verify PM exists with d outside edge forced and PM exists with it forbidden. Thus the exact changed-coordinate outside parity affine image is the two measured points (0,0),(0,1), not a guessed offset.
- evaluate both comparison directions. Good minus bad exact values [2,0], reverse negative at first point. Prune only the bad selected outer edge; comparison does not rely on original path constructor labels. Whole-gadget state check from actual labels verifies private/new colors accounting (four truly whole-gadget private coords, two external including original c and new varying d): odd counts on private coords in external-selected/good/bad are 4/4/3, and on its two external coords 2/1/0, consistent with proof.

Independent macro/status parser and parity convolution as in mother exact replay, all represented actual perfect matching witnesses verified in full allowed graph (postpruning none use forbidden outer edges). Verify before/post actual support ranks, bad compatibility and core, fiber counts, best odd objective on full and main families, then exact final q0 one-pin purity logic via independently acquired support, deterministic hash and WORST surviving physical legal packing. Actual determinant/Fourier oracle not rerun in this fixed arithmetic control; ordinary outside matching feasibility was directly computed, which exactly certifies the two affine profiles of the strict comparator. General method uses prior exact affine span and Gaussian projection.

Exact results:

    m                           16              32
    N                           558             1116
    residual swaps              171             339
    actual rank1 pruned bundles 2               4
    pre support                 36              1040
    pre ordinary PM             147460          21743271952
    pre rank                    6               11
    pre core                    36              72
    pre main pin                4               16
    pre shared-gadget pin       18              520
    pre far                     4               16
    pre max odd/main best       186/154         372/308
    post support                9               65
    post ordinary PM            65537           4294967297
    post rank                   4               7
    post core                   32              64
    post every pin              1               1
    post far                    1               1
    post max odd/main best      186/154         372/308
    purity logic calls          5984            23872
    deterministic hash rows     1               1
    surviving support           8               64
    worst W                     180             360
    worst D                     18              36

All exact physical output row counts 0/1 and W≤N/3. Worst D=N/31 < N/22. Larger asymptotic counts follow analytic formulas, no sampled high-girth lift/stock or broad computational sweep.

## 6. Scope and audit

C7 independently conceptual PASS removal of selected bundle hubs/interiors giving exact same outside PM family, affine projection sufficient-superset dominance, varying rank-one inequality, and target/optimum preservation with unselected status unaffected. The fixed actual replay validates the strict d-related color counts and two witnessed outside parities. C3/C7 prior allowed matching span credited; grouped Walsh lower rule optional adjacent earlier signed objective work, no generic guarantee. This is a strict extension of nonsymmetric private-color equality pruning to genuinely varying external response. It does not solve contexts with negative affine-envelope min, large projected rank and no certificate, generic initial favorable matching face, or arbitrary high-girth inputs; no universal NP inclusion.
