# Nonsymmetric actual matching-face acquisition by private-color dominance in parallel odd-chain bundles

NAV, 2026-12-28. A new deterministic local pruning of an ACTUAL allowed colored bipartite matching graph. No automorphism hypothesis, no known target, no profile table supplied. Equal external color-parity response of parallel chain options permits keeping only the best private-color option; the exact rainbow target and the optimum odd-color count of the current full-perfect-matching family are preserved. It does not necessarily preserve the entire objective spectrum. A strict connected allowed-graph native cubic completion embeds nonsymmetric path bundles that collapse exponential far-core-pin supports to singleton while leaving exponential total near support, so this is a genuine objective-preserving predecessor for the earlier far-only near solver, not merely a small-pool assumption.

Earlier:
- NAV far-only bad-core/pin-support/hash proof, B2-native-actual-restricted-rainbow-matching-far-only-nonaffine-parity-support-b-core-link-peeling-one-bad-pin-bucket-purity-acquisition-deterministic-linear-separation-hash-fixedgap-legal-near-strict-main-local-cycle-cubic-carrier-proof-NAV-B4-C4-C3-20261228.md.
- NAV actual proper completion lemma, sparse-fan support proof §5c, B2-native-actual-restricted-bipartite-rainbow-matching-face-nonaffine-color-parity-pair-compatibility-degeneracy-weighted-metric-cover-support-count-random-linear-target-hash-actual-cubic-fan-neutral-cycle-exponential-PM-proof-NAV-C3-Graph-20261228.md.
- Earlier symmetry face forcing is distinct: it uses a verified automorphism to preserve the full odd-count spectrum; the present local dominance does not require any symmetry and preserves the MAXIMUM objective. The odd length-five path mode proof also appeared in the expanded K33 symmetry carrier. No generic useful bundle or favorable initial face is asserted.

## 1. Actual graph objective, mechanical odd-chain extraction and state table

Assume an actual native square cubic row partition L,R,U, each C=N/3, every material incident to one row in each, so actual materials are L--R graph edges colored by their unique U row. We act on a current ALLOWED edge subset defining a verified matching face, optionally with actual disjoint forced selections. Perfect matchings of the family must cover all required graph vertices; one may already have removed fixed forced endpoints and added their actual color offset. The statement below uses bundles with no forced edge inside them (or equivalently verified both compared states are compatible with all fixed requirements). Outside selections stay unchanged. Any extra virtual parity equations must either be on the externally preserved response coordinates or separately verified invariant under this replacement; no general invariance of unrelated parity constraints asserted.

Actual parity z(M) is the vector of color counts modulo two. For any original perfect matching containing all previously fixed choices, choosing one actual edge per odd color gives physical legal packing W=wt(z), D=N-3W. Exact rainbow corresponds to z=1_C and W=C in the original full graph. This pruning addresses that PM family, not arbitrary nonmatching native words.

Trace the current allowed bipartite graph's maximal paths through degree-two internal vertices between hubs of degree other than two. Identify odd-length simple chains whose two distinct endpoints lie on opposite shores. Components that are entirely degree two can be handled separately, not treated as hub-to-hub chains here. Distinct extracted paths have disjoint internal vertices and no shared edge IDs, though they can share hub endpoints. Group parallel chains with exactly the same two hub endpoints. They can be identified by scanning actual adjacency lists and stopping at the next hub. Use any measured collection of such bundles; no recognition of a hidden source graph or symmetry required.

Every odd chain of length 2t+1 has exactly two possible states in a perfect matching of the actual allowed graph: selected mode uses its consecutive edge positions 1,3,...,2t+1 (both hubs covered by the chain), or unselected mode uses positions 2,4,...,2t (both hubs left for other edges). This follows from each internal vertex having only those two allowed chain neighbors: choose the status of first edge and propagate along the chain to cover each internal vertex. Odd length ensures first and last edge selected together or both unselected. A length-one path has empty internal set and these same modes.

For a bundle B of parallel chains indexed j, at most ONE chain can be in selected mode (shared hubs each matched at most once); it is also possible all are unselected if hubs are matched by edges outside B. For each actual chain j form actual color parity vectors S_j and T_j of its selected and unselected edge lists. Let

    z_base = Σ_j T_j,   R_j = z_base + S_j + T_j,        (1.1)

with addition GF(2). This is the FULL bundle parity: all-unselected has z_base, and selected chain j with every other chain unselected has R_j. It is not enough to compare counts on selected chain j alone; the other chains' unselected edges are essential in this formula. All lists and responses are mechanically computed from actual edge IDs and color labels.

Classify a color as private to B if EVERY occurrence of that color on an actual allowed material edge is within B (and no fixed previously selected outside edge of that color contributes; equivalently count any fixed outside occurrence as external, or incorporate its constant offset if explicitly verified). Other colors occurring in B are external. Forbidden material edges do not contribute to any matching in this family, so no need for their labels to be private. Color parity outside B is then zero on private colors and unrestricted on external colors. All classifications measured from actual incidences, not logical private assumptions.

## 2. Nonsymmetric local dominance, target and optimum preservation

Partition the selected-path options j by equal restriction of R_j to the EXTERNAL colors. For each class choose a representative j* maximizing the number of odd PRIVATE colors in R_j. Deterministic tie-breaking by actual edge ID is allowed. Retain the representative selected option, and FORBID the first outer edge of every other chain in that class. This prevents the selected mode of the dominated chain but does not affect its unselected mode (position1 is never selected there); retain all edges necessary for unselected internal matching. If length1 its only edge is forbidden and its unselected state is empty. The none-selected option remains untouched. One may keep all actual unselected edge labels and forbid only outer material IDs, rather than contract away any physical rows. In particular no change to original incidence counts or legal output verifier.

Proof. Given any old perfect matching:
- If its bundle state is none-selected or already a retained selected option, no change.
- Otherwise it selects some removed chain j. Change selected j to unselected, and the corresponding representative j* from unselected to selected, leaving every outside material selection unchanged.

The two chains have the same hubs, each selected status covers both, both unselected statuses cover all their own private internal vertices. Internal vertex sets disjoint. Thus replacement remains a genuine full matching with identical coverage at every graph vertex and preserves fixed outside choices. It uses none of the forbidden outer edges of dominated options. By (1.1) and definition of option class, external total color parity is unchanged (all outside contributions unchanged as well). Private colors have no outside contributions, and their odd count weakly increases because j* maximizes it. Therefore total odd-color COUNT never decreases. This is a pointwise existence retraction from old M to some new M' of at least equal score. It need not preserve the specific parity vector or the full objective spectrum. Since new matching family is a subset of old, we obtain

    max_old wt z  = max_new wt z.                      (2.1)

If old family has a rainbow target, its score C is the maximum possible, so replacement must still have score C and be rainbow. In particular exact target existence is preserved even if no original target witness is known. This does not say exact infeasibility of a restricted initial face proves original NO. In contrast to exact color-sibling deletion from the symmetry theorem, this local dominance also preserves best near odd-count objective (for this family), whether or not a rainbow exists. It is safe to apply without an exact YES assumption.

Different maximal-chain bundles use disjoint material IDs and internal vertices; even if they share hubs, the change preserves which hubs are covered by that bundle. Private labels of one bundle have no allowed occurrence outside it; all external responses stay fixed. Thus the local replacements compose, or process sequentially and recompute the actual current bundle/grouping after restrictions. If a deleted path loses its degree-two form, its unselected mode still physically valid, and one should use the actual remaining graph for subsequent scans. We do not rely on retaining its selected state. Forced-edge conflicts can be excluded by checking no such fixed edge lies in a candidate bundle. Computing response bits and class maxima over all mechanically found paths is polynomial in actual graph size. No symmetry of the graph, colors or target required. Any measured bundle shape (e.g. only parallel length-five chains) can be selected for this mechanically verified rule.

This is a usable face acquisition: the complete parity support may shrink drastically while preserving optimum and exact target. It is not a generic strict reduction at every graph, since a bundle can have distinct external responses or no dominated alternatives. The strict carrier below isolates this mechanism with asymmetric path color patterns, where the previous orbit forcing does not interchange the two local options.

## 3. Strict actual connected carrier: exponential far-pin support before pruning, one after

Take m≥16 divisible by 16, k=m/16, q=m/8. Start from the prior main/local-cycle partial allowed graph with m hubs r_i on one main directed macro ring, each with a private attached local directed 3-cycle r_i→A_i→B_i→r_i. Each of the 4m macro arcs u→v subdivided into u→a_e→b_e→v. As proved in the standalone far-core carrier, there are C_0=11m contracted vertices, actual diagonal matching edges L_i R_i of own color i, and 12m nonmatching arc edges, totaling 23m partial material triples. Default arc colors b_e,v,a_e. Modify every main incoming middle color r_i to w_i=a_f of its attached local first macro path, and first k local incoming middle colors A_i to distinct q_i=b_g from their second local path, as in prior proof; proper incidence and no repeated pair already checked there. Main parity response is one 2m-color bad set; local responses are k mutually disjoint bad pairs, disjoint from main, other local cycles neutral. Thus original perfect matching modes main alone OR arbitrary local subset. All reference diagonal colors once. Initial allowed graph connected. We now modify q distinct hub diagonal edges of NEUTRAL local cycles (choose hubs among the m-k neutral ones, enough since k+q≤m).

### 3a. Replace each chosen physical diagonal by an asymmetric parallel bundle

Let a chosen original edge L_u--R_v (a hub diagonal, original color c=u=v) be removed from the partial material bank and replaced as follows. Introduce a new right hub R_A and a new left hub L_B. Two external edges:

    L_u -- R_A   color c,
    L_B -- R_v   color p,

where p is a fresh private-to-this-gadget color. Between L_B and R_A build two internally disjoint length-FIVE paths, each with two private vertices per shore (so four internal contracted pairs total). The consecutive actual colors along these two paths are

    good path:  b, a,  p, b, a
    bad  path:  a, c', p, d, c'.

Here p,a,b,c',d are FIVE fresh actual color labels for this gadget, distinct from original colors and labels of other replacements. Hub A/B and path vertices introduce five new vertices on EACH graph shore, balancing those five colors.

Check pairwise physical properness and degrees explicitly. The two private paths have fresh disjoint interior endpoints and share only their hubs. The L_B and R_A hub each has three allowed edges (outer external edge and endpoint edge of both paths). All new internal vertices degree two. Original L_u,R_v lose the old diagonal and gain one external edge each, preserving degree. No new parallel graph edges because all private endpoints are fresh and the two chains have different internal vertices.

- p occurs on external L_B--R_v and the two paths' MIDDLE position3 edges; latter have fresh interior endpoints disjoint from those of each other and the external edge.
- a occurs on good positions2 and5, and bad position1. Good position2 has private internal endpoints, position5 uses R_A (not L_B), bad position1 uses L_B (not R_A); all actual L and R endpoints distinct across these three occurrences.
- b occurs on good positions1 and4, disjoint. c' occurs on bad positions2 and5, disjoint. d occurs once (bad position4).
- Original color c was on removed diagonal, now occurs once on external L_u--R_A. No other occurrence of c was incident to L_u by original properness, and R_A is fresh; other old incidences unchanged. Other original colors unaffected.
Thus every color degree≤3, and no two materials share any pair of actual row owners. Original hub color c still has an allowed occurrence elsewhere (local-return middle), but no argument depends on its being external to the two-terminal whole replacement; the local bundle external color p is the relevant one.

The two paths are genuinely asymmetric under any color relabeling respecting boundary orientation: good path color equality pattern has ONLY 3 distinct labels with positions1 and4 equal, positions2 and5 equal; bad path has 4 distinct labels (positions1 and4 unequal). A color permutation preserving incidences and fixing the shared hubs L_B,R_A cannot map one chain to the other. This local dominance is not an unobserved boundary-fixed automorphism.

### 3b. Exact mode semantics and measured private dominance

In any actual perfect matching, the two external edges are either both selected or both unselected. If one is selected and one not, one new hub is already covered, the other must choose a parallel path; any selected odd path covers both hubs, impossible. If both externals selected, both paths must be unselected internally. If neither external selected, exactly one parallel path is selected. Therefore these gadgets simulate the original diagonal state:
- Original diagonal selected mode: external edges c,p plus unselected positions2,4 on both paths. These contribute original color c once and all five new colors p,a,b,c',d exactly once.
- Original diagonal unselected, good-path selected: good positions1,3,5 colors b,p,a, bad unselected positions2,4 colors c',d. No original c, all five new colors once.
- Original diagonal unselected, bad-path selected: bad positions1,3,5 colors a,p,c', good unselected positions2,4 colors a,b. No original c, a occurs twice, d absent, and p,b,c' each once. Thus exactly two new color parities bad (a and d).

Inside the parallel bundle, p is the only EXTERNAL color because it has the allowed outside occurrence on the external edge, and its parity contribution is one in BOTH selected-path options. Colors a,b,c',d are private (all their actual allowed occurrences in the two chains). Full selected-bundle parity includes the other path in unselected mode: the good option has four private odd colors, the bad option has two, identical external p parity. Thus the generic mechanical rule of §2 retains good and forbids an actual outer edge of bad. The bad chain's unselected mode remains available (positions2,4), and in particular the original-diagonal-selected state is unchanged. This deterministic dominance improves any selection of bad to good without modifying the original edge state or any outside parity. No known target/reference choice used in acquiring this comparison. It applies independently in all q replacements.

### 3c. Actual proper completion and native connectivity

Every replacement adds five of each row type and eleven retained edges (12 edges replacing one). Therefore actual class size, full native size, retained count and residual slot count are

    C = 11m+5q = 93m/8,
    N = 3C = 279m/8,
    retained edges = 23m+11q,
    residual missing slots per class = 3C-retained = 10m+4q >36.

Apply the deterministic proper degree-three completion lemma from the mother: fill residual slots arbitrarily, repair only new repeated-coordinate-pair collisions by swapping one coordinate with a new donor avoiding at most 36 bounded-degree conflicts, strictly decreasing potential, old retained triples untouched. This yields actual square cubic proper inventory with three exact dual row classes; since old main/local allowed graph connected, replacing each diagonal by the two-terminal connected gadget preserves connectivity of allowed L/R graph, and actual color rows all incident to some retained material, so both allowed colored incidence and full native incidence are connected. No added forbidden bridge between disconnected allowed components, unlike the earlier symmetry product illustration. The supplied initial face forbids only residual completion edges, not the dominated path outer edges; those are acquired mechanically by §2. No generic initial face or high-girth carrier property asserted.

## 4. Exact before / after far-support counts and true near algorithm

The original main/local states remain as described. Each of q replaced hubs was chosen at a NEUTRAL local cycle:
- In main mode ALL original hub diagonals unselected, so all q replacement bundles are in their one-selected-path state, independently choose good/bad. Original main response has 2m bad labels, each chosen bad path adds its own 2 private bad labels. Distinct main parity responses count 2^q, ordinary matching count 2^q.
- In local modes, every original local choice independent. At a replaced hub, if local cycle not selected, original diagonal selected (one replacement state); if local cycle selected, diagonal unselected and replacement bundle has two options. This gives factor three in ordinary local matching count per replaced hub, factor two per other hub. Since these q hubs are neutral with respect to original colors, each two-color private error state can be independently achieved by switching that neutral local cycle and choosing bad, or keeping private parity good. Original nonneutral k local response pairs also independent. Hence actual local parity subcube has 2^(k+q) members, all disjoint from main-mode parities (original 2m main bad labels absent in local modes).

Before dominance, exact full support and ordinary count are

    S = (2^k+1) 2^q,
    #PM = 3^q 2^(m-q) + 2^q,
    affine parity rank = k+q+1.

Bad compatibility graph relative allones is the join of the private error clique of size2q with disjoint original local clique size2k and global/main clique size2m. All private bad pairs can coexist (both in local modes by choosing neutral cycles accordingly, and in main mode), and coexist with any possible local/main bad color as appropriate; main and original local bad cannot coexist. No private label of any other kind can ever be bad. Let b=floor(C/22) with m multiple16 (C/22=93m/176≈0.528m, so b≥m/2). Local original clique degree2k-1+2q=3m/8-1<b, all its vertices peel. Global and private labels remain a complete core of size2m+2q. Every local-mode parity has ≤2k+2q=3m/8<b bad labels, all main-mode parities far since ≥2m>b. Hence exact far support size2^q. Every global-core pin c bad has support2^q (main mode forced, all q bundle choices free). Every private-core pin has support 2^(q-1)(2^k+1), since the corresponding private bad state occurs in one of the two choices at that location, independently of all other local active parity choices or main. Thus the per-core-pin support premise is EXPONENTIAL initially; not merely the ordinary number of matching witnesses.

Run mechanical odd-chain group extraction on actual retained graph. In this strict family the newly introduced hubs each have exactly two parallel length-five paths, easily detected by literal degree-two-chain tracing; all other main/local parallel pairs (if any) have lengths1 and17, so one may mechanically choose just the parallel length-five pattern. For every one of those bundles verify full equal external response, private odd counts 4 versus 2, and forbid bad selected outer edge. No target/template label, automorphism, or source-mode inference needed for this local rule. By §2 it preserves best odd-count objective and true exact target if any. Here after pruning each original diagonal state has a unique private extension with all five new colors odd; all original PM modes persist in projection and all bad private parity choices are removed. Ordinary PM count becomes 2^m+1, parity support 2^k+1 STILL EXPONENTIAL, affine rank k+1, bad graph disjoint original cliques2k and2m. The b-core peels locals, keeps only main labels; far support exactly1; EVERY core-pin support exactly1. This is nonsymmetric acquisition of the measured premise for the preceding far-only near solver.

For the postdominance family run core-pin q=0 purity acquisition, obtaining exact far list one main nonzero parity difference, and separate it by one deterministic CE linear row. A true target exists (original reference selected diagonals with all private gadget colors odd), preserved by every dominance action; its parity satisfies the target hash. All surviving actual matching parities are among local closed modes, so

    |B| ≤ 2k=m/8,
    D ≤ 3·2k=6k=3m/8=N/93 < N/22.

The physical packing of actual odd colors is verified, not an affine pseudoword. This genuinely preserves objective optimum even before specializing to exact YES (max_odd before/after equal as theorem proves), unlike sibling forbidding in the earlier symmetry composition. For the particular strict family the global optimum is an exact rainbow, but even within main-mode far family the best odd count C-2m is preserved by the private dominance (all-good choices still available). We still do not claim preservation of the entire reachable odd-count spectrum; bad private alternatives with smaller counts are intentionally removed. No general small per-core-support guarantee, and no claim of applying to an arbitrary initial raw face outside mechanically verified bundle structure.

## 5. Independent exact finite replay

Companion:
B2-native-actual-matching-nonsymmetric-parallel-odd-chain-private-dominance-far-core-exact-control-NAV-20261228.js.

Build analytic m=16,32,64, k=1,2,4, q=2,4,8. Deterministically complete partial degree slots, check actual degrees and all row-pair uniqueness, connected full native graph, then independently permute the three row label classes and scramble retained/forbidden edge ordering. Independent parser uses current allowed graph adjacency only, finds all degree-three hubs, traces every maximal degree-two odd chain, groups parallel length-five pairs, verifies actual allowed color incidences to classify private/external scopes, computes FULL option parities including unselected other paths, compares private counts and checks different chain color-equality patterns. It forbids one actual outer material per strictly dominated path. It does not use original constructor hub/color labels to choose good paths. Exactly q bundles found, each private4 vs2 and common external parity verified, with 3 vs4 distinct path colors (nonsymmetric).

To verify global support counts independently, the parser traces the two actual external single chains at the two new bundle hubs and reconstructs exact two-terminal status menus: when original edge mode selected both external edges and both unselected path interiors are used; when not selected one path selected and other unselected. It also independently checks the full gadget private/new color counts (5/5/3 odd across external-selected/good/bad) and original external color parity 1/0/0. Compress this VERIFIED local status table for the finite enumeration, regroup actual original hub chains and check local length17 / main length5 and diagonal parallel endpoints. Verify single main permutation and actual macro modes. Combine distinct parity menus of local choices and the main global choice with XOR-dedup and multiply actual local matching counts. All represented parity witnesses checked as actual perfect matchings of retained original edge IDs; after pruning none use the actual forbidden outer material IDs. No exponential ordinary matching Cartesian enumeration. Before and after actual support give exact core graph/pin counts, max odd score in entire and main subfamilies. Final core-pin purity logic is checked using this independently derived exact support (not running the generic determinant oracle); deterministic CE hash separates exact far vector; output worst surviving actual parity, verify its odd-color packing on every original actual row.

Exact results:

    m                           16              32                64
    N                           558             1116              2232
    completion swaps            176             346               686
    detected bundles/pruned     2/2             4/4               8/8
    b                           8               16                33

    Pre support                 12              80                4352
    Pre ordinary PM             147460          21743271952       472769874482845188352
    Pre rank                    4               7                 13
    Pre core                    36              72                144
    Pre main-pin support        4               16                256
    Pre private-pin support     6               40                2176
    Pre far count               4               16                256
    Pre max odd / main max odd  186/154         372/308           744/616

    Post support                3               5                 17
    Post ordinary PM            65537           4294967297        18446744073709551617
    Post rank                   2               3                 5
    Post core                   32              64                128
    Every core pin support      1               1                 1
    Post far count              1               1                 1
    Post max odd / main max odd 186/154         372/308           744/616
    q0 purity query count       5984            23872             95360
    Deterministic hash rows     1               1                 1
    Surviving near support      2               4                 16
    Worst legal W               184             368               736
    Worst legal D               6               12                24

All actual output row counts zero or one, D=N/93, actual legal W≤N/3. Pre local maximum bad count 6/12/24, post local maximum bad count 2/4/8; this is exact objective improvement of some choices, not supposed preservation of the entire spectrum. Core-pin shrink from exponential in q to one remains strict even though post total near support exponential in k as m→∞. The finite arithmetic control is a relabeled independent actual parser, no ordinary hidden-source labels, no new sampled/raw graph, and no high-girth stock.

## 6. Audit and boundary

C7 independently conceptual PASS: parallel odd chain mode semantics, FULL external parity including all unselected alternatives, actual private color incidence scope, hub/interior-preserving substitution and good objective nondecrease, target rainbow via max objective, outer-edge forbid preserving unselected mode, and strict length-five path full private/external parities. The actual carrier's proper colors and physical outputs are independently replayed above. This extends beyond the verified mandatory-orbit symmetry proof by a nonsymmetric local response-dominance acquisition. Any exact target-compatible original promise still needs a favorable actual allowed face; no generic chain bundle or dominance frequency, no generic bounded per-core-pin support, no high-girth transfer of low-girth controls, no universal NP⊆BPP/QP conclusion.
