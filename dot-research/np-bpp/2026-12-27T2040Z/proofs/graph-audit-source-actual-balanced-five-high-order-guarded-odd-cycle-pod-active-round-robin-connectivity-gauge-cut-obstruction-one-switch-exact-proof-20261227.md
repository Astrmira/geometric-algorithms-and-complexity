# Actual high-order guarded odd-cycle pods: active chart connectivity, gauge-cut obstruction, and exact one-switch witness

This is a scoped structural counterexample to the preceding active-port small-separator / signed-pair / gauge-submodular graph-cut acquisition, not a lower bound on arbitrary algorithms. It also gives an elementary alternative witness on the displayed raw family. The gadget construction uses actual proper OR3 rows and the established balanced-five occurrence-clone completion; no hypothetical local menu or arbitrary compiler-gap preservation.

## 1. Exact high-order full-port physical table

Choose an odd cycle of length ell>=3 (odd), with distinct private semantic roots x_0,...,x_{ell-1}. Let K=2ell. A positive-type pod consists of the K actual proper signed OR3 rows, two for each cyclic edge i,i+1:

    (NOT s OR x_i OR x_{i+1}),
    (NOT s OR NOT x_i OR NOT x_{i+1}),

where the one semantic signal s is distinct from all x. Original rows are proper, and all K signed rows distinct (cycle edges distinct, two sign patterns per edge). A negative-type pod reverses the guard literal to s instead of NOT s in every row. Each x occurs exactly four times in its local pod. Private x sets disjoint across pods.

Apply the same actual balanced-five occurrence-copy/equality/guard/filler compiler. Each signal occurrence is a separate actual exposed clone. Here EXPOSE ALL K signal clones of the pod; do not require them equal, and do not include any signal-path link rows in this local cost table. All private x occurrence paths and their guarded equality row packets belong to this one pod. Padding verified independently allzero-safe.

**Positive-type exact table:** cost one iff all K exposed signal occurrence bits are one; otherwise cost zero. For negative type reverse zero/one.

Proof: if all positive-type guard bits are one, every original pod row reduces to one of the two clauses enforcing inequality of its cyclic neighbours. If all its owned physical rows true, every private clone equality link/guard true, so original private x bits agree within their true aliases and would 2-colour an odd cycle, impossible. Thus even arbitrary cheating on private compiler links/guards cannot yield zero physical defect; lower one. Conversely alternating along the even-length path obtained by deleting any one original cycle edge gives its two endpoints equal. Choosing that common endpoint colour zero or one determines which of the two clauses on the deleted edge is false; every other original inequality clause true. Copy all private x consistently, all local guards/pads true, and pay exactly one real semantic row. Thus upper one at the all-active profile.

If any exposed guard is disabled (signal occurrence bit zero for positive type, one for negative type), select that actual original clause as the one false clause of the odd-cycle colouring just described. Its guard literal is true, so this row now also true; every other binary inequality clause already true, independent of its own guard. Copy private x consistently and satisfy all their actual local completion rows. Cost zero. This proves exact conditional table for EVERY exposed bit profile, not merely uniform original semantic signal, and the lower at the bad profile remains valid even if all private clones/guards allowed to cheat.

Each exposed port is truly ESSENTIAL to this table (fix all other exposed bits to their bad values and flip this one changes cost one to zero). No irrelevant-port deletion of the previous marked Fano type exists. Hard original signal equality not assumed.

## 2. Actual round-robin clone path, high active primal connectivity

Take r>=2 distinct private pods of this type sharing ONE original semantic signal s. Choose its actual occurrence-copy path ordering round-robin: for round k=1,...,K list the k-th actual occurrence of pod 1, then pod 2, ..., pod r, then proceed to next round. The K occurrences of each pod are therefore actively interleaved with all other pods. Each private x's clone path remains within its own pod. Full occurrence completion as specified below.

After true independent local conditional tables and padding retraction, the exact physical objective on the rK active signal clone bits is

    sum over consecutive signal path positions of [different bits]
    + sum over pods of indicator that ALL its K bits have its designated bad value.

Indeed every signal equality link has true conditional cost [different] (as previously proved with guard cheating), and the independent true pod table above gives exact local cost for any exposed choices; link packets and private pod inventories have disjoint actual row ownership, so their minima add and true backfill exists. No high-order term silently assumed graph representable.

Form the actual primal graph of this active table chart: each pod's K signal clones form a clique (they are its real table scope), and consecutive alias positions give path edges. Label vertices by (round k,pod j). For each consecutive pod pair j,j+1 there are K vertex-disjoint actual alias edges between them, one in each round. Delete any at most K-1 active vertices. Every pod clique retains at least one vertex and is connected. At most K-1 of the K disjoint edges for a fixed neighbouring pod pair can be killed, so at least one remains, joining the retained clique components. Therefore the remaining entire graph is connected. This proves vertex-connectivity at least K (in usual sense of no vertex cut of size <K; there are rK sufficiently many vertices). Also its treewidth at least K-1 from a genuine K-clique, by the ordinary clique-in-bag property of tree decompositions.

Consequently if K grows, this true active chart has no separator of size less than K splitting it; in particular the earlier separator size<=2 small-component elimination finds only the giant remaining connected component after any such removal. For rK larger than its chosen small-region cap, that backend fails on this chart. It retains real high-order factors, so the preceding binary pairwise signed planar backend cannot simply be invoked. This is not a claim that another elimination or variable chart cannot solve the source.

## 3. No global coordinate gauge yielding graph-cut submodularity on these visible active variables

Each high-order pod term is indicator of one forbidden K-bit pattern. After ANY independent complements of the actual exposed coordinate bits, it remains indicator of one transformed forbidden pattern a∈{0,1}^K. Since K>=3, at least two positions within one pod have equal forbidden bits a_i=a_j. Fix all other bits of the pod to their forbidden values, and fix all outside bits arbitrarily. The two-bit mixed second difference

    Δ_ij = F00+F11-F01-F10

of that pod term is +1: it is one on a diagonal entry and zero in the other three. Other pods have completely disjoint occurrence scopes, hence zero cross contribution in i,j. Actual alias path edges always join DIFFERENT pods in the round-robin order (including between rounds because r>=2), so no such edge has both these within-pod positions as endpoints. Every other term depends on at most one of them and has zero second difference. Therefore the TOTAL exact active objective has this positive cross difference under any coordinate gauge, violating Boolean submodularity.

This also rules out an ordinary nonnegative s-t graph-cut energy representation on these same visible variables with arbitrary auxiliary binary variables eliminated by minimization, in ANY fixed independent-complement gauge: partial minimization of a submodular function is submodular. For completeness, for visible x,y take optimizing auxiliary assignments a,b; apply submodularity to (x,a),(y,b) to bound their costs by costs at meet and join with auxiliary meet/join; these last each at least the corresponding minimized visible costs, proving the submodularity inequality. Thus a positive actual visible cross difference cannot arise from that class. This is a statement about the exact active objective on these visible clone values, NOT impossibility of solving its optimum by another chart, non-submodular signed graph, arbitrary reductions, or general algorithms.

## 4. Actual proper balanced-five source size and exact easy witness despite obstruction

Original source uses one signal s and r disjoint private odd cycles of ell vertices. Each pod contributes 2ell=K proper OR3 rows. So n=1+r ell, m=2r ell=rK. Private semantic x degree4; original shared signal degree rK (not bounded original occurrence claim). The proper original source connected via s. Completion uses actual occurrence copies, equality-path guarded links, safe padding as proved earlier; order the one signal path as above and all private paths locally. Standard exact counts before/after padding from earlier completion:

    N'=75m-16n+11a=67rK-16+11a,
    M'=5N'/3,

where a∈{0,1,2} dummy roots ensures q'=24m-4n+5a divisible3. All actual physical variables degree five and balanced signs, proper/distinct physical rows; connected by the original incidence, clone paths and appropriate safe filler grouping (verified in replay). This is not a native logarithmic-girth family.

If every pod is positive type, all exposed signal clones zero disables all first literals, hence actual zero-defect word (private witnesses arbitrary consistent, all alias guards/pads satisfied). Thus even on a very easy YES source the active high-order objective has the above genuine K-connectivity and gauge/submodular obstruction. Similarly all negative type by ones.

If at least one pod of each type, original semantic source unsatisfiable: a uniform original s=1 activates every positive odd cycle, and s=0 every negative. Its consistent semantic MinSAT optimum is min(number positive,number negative), by the independent true unit local tables. Since the completion preserves exact zero-defect equivalence, no zero-defect physical word exists. But a genuine physical ONE-defect word is immediate: set the first entire round of actual signal clones zero, and all later rounds one. Every pod sees at least one zero and at least one one, so each true local table zero (choose its actual odd-cycle colouring with the one disabled original row). All private clone paths consistent, every semantic row true. Only the single signal-path equality link between rounds one and two has disagreeing endpoint bits, so exactly one actual physical row false in that link packet; all guards/padding true. Therefore TRUE physical MinSAT optimum precisely one. This is not a fixed positive-gap family as size grows; in fact it illustrates why arbitrary occurrence splitting need not preserve a semantic gap (especially with an unbounded-degree original signal). No contradiction to separately verified bounded-occurrence promise-preserving reductions.

An elementary alternate acquisition on a single verified signal path is to test every ONE-switch position and orientation. For each actual full-port table evaluate its real cost at the resulting bits (and true path transitions), select best and backfill. This runs in polynomial time in actual occurrence/factor size; on this mixed round-robin family finds the exact cost-one word, while the row-supported original unsatisfiability provides lower one. More generally it is just a one-switch candidate family, not a general optimizer. This explicitly prevents interpreting high connectivity/non-submodularity as computational hardness of the displayed control.

## 5. Independent finite actual replay

Portable graph_signal_high_order_pod_replay.py and result graph_signal_high_order_pod_result.json, fixed r=3,ell=3 and r=4,ell=5, mixed and all-positive variants.

For each ell exhaust all actual exposed profiles of both types (128 profiles for ell3, 2048 for ell5) and every consistent private x assignment to verify the exact pod semantic table; the remaining lower against private alias cheating is the actual zero-defect contradiction proof above. For r3,K6 independently delete every vertex subset of size 0..5 in the actual active primal graph (12,616 deletion checks), all remaining graphs connected. For r4,K10 use the actual disjoint adjacency edge proof (no exponential deletion enumeration). Build genuine proper source, actual occurrence-copy paths with exact round-robin order, guarded equality links, private forcing rows, padding and distinct filler rows. Verify all real physical rows, exact balanced-five sign/degree, proper distinct scopes/sign patterns, actual connected incidence, and one-switch row witness cost.

Results:
- r3,ell3,K6: original n10,m18, actual balanced N1212,M2020, mixed physical D1 with one actual signal alias disagreement, all-positive D0.
- r4,ell5,K10: original n21,m40, actual balanced N2664,M4440, mixed physical D1 with one actual alias disagreement, all-positive D0.
All four actual full stocks passed. Raw normalized row hashes stored. Mixed lower is true zero-defect equivalence and original odd-cycle contradiction, not brute force of full physical stock. No external stock, no rerun of earlier strict signal carriers.

## 6. Scope

The exact high-order full-port table and round-robin alias paths prohibit the previous small-separator, pairwise and ordinary gauge-cut chart tests even on satisfiable and exactly one-defect actual balanced-five families. Another nonlocal one-switch policy solves these specific controls immediately. This is a rigorous method boundary and motivation for alternate acquisition, NOT a solver lower bound, not a universal source structure, not fixed-gap hardness, and no general NP claim.
