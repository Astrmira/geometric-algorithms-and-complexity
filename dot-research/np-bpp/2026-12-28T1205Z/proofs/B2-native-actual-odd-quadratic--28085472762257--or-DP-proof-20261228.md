# Mechanically acquired hybrid quadratic blocks by weighted Gomory–Hu hierarchy

2026-12-28 C7. Addresses the preceding actual odd-chart dense/sparse hybrid solver's arbitrary supplied block partition. Build a cut-tree hierarchy of the ACTUAL residual weighted pair objective graph, and optimize a certified error budget over its frontiers. Proves separated unknown dense/low-width blocks appear as exact hierarchy nodes under their own strict internal-mincut/external-boundary conditions. Standard Gomory–Hu tree and frontier DP credited; no generic favorable partition guarantee.

## 1. Actual objective graph and allowed block backends

Use previous verified actual affine odd chart, original physical selected weight W, high-support residual objective exception mass H_net, retained low-support objective W_low (full constants/unary plus nonnegative pair residual terms w_e f_e, f_e parity or complement). For every chart parameter vector W_low<=W<=W_low+H_net. Pair graph Q on actual basis-coordinate variables, one edge per nonzero net pair residual, capacity w_e>0 actual integer residual weight. Weights are actual objective counts, not signed quadratic coefficients, min-cut capacity positive. No original physical row removed; all output chart words odd.

For any subset C of coordinate vertices, induced objective includes its own unary costs and internal pair residuals only (constant common term outside counted once), with internal mass M_C=sum_internal w_e. Two candidate verified backends:
* exact sparse low-width tree-decomposition DP, error0 (e.g. fixed w recognition/construction, measured actual Q[C] width);
* previous deterministic signed quadratic dense approximation with chosen local additive error eta*M_C (eta>0 fixed or prescribed). Measure actual active variable count and quadratic coefficient Frobenius parameter, and authorize this backend only if its known runtime within chosen polynomial/QP cap. If M_C=0 unary-only exact.

One may include other independently verified exact/additive backends with certified local error cost and runtime. No estimated runtime substitutes for actual sufficient condition. For measured density condition use signed quadratic coefficient q_ij=±2w_e, symmetric zero diagonal; Frobenius sum Lambda_C=8Σ_internal w_e². Previous sampling backend cost 2^O(n_C² Lambda_C/(eta² M_C²)) poly (or sharpened active/row norms), n_C=|C| upper on active count. Local objective error eta*M_C with no need hidden optimum. Constants/unary never paid as cut edges.

## 2. Exact weighted cut tree and binary cluster hierarchy

For each connected component of Q (isolated vertex handled root/leaf), compute standard Gomory–Hu cut-equivalent tree T using actual nonnegative integer capacities w_e. Primary theorem R.E. Gomory and T.C. Hu, *Multi-Terminal Network Flows* 1961, DOI https://doi.org/10.1137/0109047 , author PDF https://pages.stern.nyu.edu/~rgomory/academic_papers/11_flows.pdf . It provides weighted tree on SAME vertices as component, constructible by n−1 min-cut computations; for any u,v original mincut value equals minimum tree edge weight along unique T path; deleting any tree edge gives an actual graph cut of its weight separating that edge's endpoints. We use standard theorem, exact polynomial integer maxflow, verify tree/cuts if desired, no new network algorithm claim. Distinguish tree edge capacities from actual internal objective cuts below.

Recursively build binary hierarchy of vertex clusters:
* root is full original connected component;
* for any nonsingleton current cluster C (connected subtree of T), choose a minimum-capacity tree edge INSIDE C (deterministic tiebreak by actual IDs), remove it, split C into the two resulting tree-connected subclusters C1,C2;
* leaves singleton. For disconnected original graph, connect resulting component roots by zero-paid disjoint binary unions or process independently.

This is O(n) hierarchy nodes. For each internal split define ACTUAL paid cost

    p_C = sum_{e∈E(Q) with one end in C1, other in C2} w_e.

These edges are inside C but crossing its children. Compute by original graph edge lists, not merely tree capacity. A tree edge's full-graph cut may include connections to vertices OUTSIDE current cluster, so using capacity as exact local split payment would overcount; actual p_C is correct (also <= tree edge full cut weight). Every original pair edge is charged at most once across a chosen hierarchical partition: at unique splitting node whose children separate its endpoints (their least common ancestor), if that node split. No virtual material/row copies.

## 3. Frontier dynamic program for certified error budget

For each hierarchy node C, compute certified solve-as-block additive error E_solve(C) as minimum available backend error at the chosen runtime cap, infinity if none. For exact width-recognition accepted node error0; for admitted dense backend error eta*M_C (or chosen explicit additive tolerance); store backend choice/certificate. Singleton unary exact. We need not run expensive backends on all candidate nodes; just their valid measured sufficiency tests (fixed width recognition, density arithmetic); execute only blocks selected below.

Compute

    E(C) = min{ E_solve(C), p_C+E(C1)+E(C2) }

bottom-up (leaves exact0), with backpointers. A frontier partition chooses each terminal cluster to solve its actual induced objective; split nodes drop crossing pair terms (nonnegative total cost p_C). E(root) is EXACT minimum of this certified additive-error sum over all hierarchy frontiers using available backends. Polynomial-size DP. Runtime to construct hierarchy, check backends and costs polynomial for fixed width/density thresholds; actual selected backend running times bounded by measured cap, at most O(n) selected terminal nodes. This is not arbitrary optimum partition search or heuristic assertion all nodes solve.

Combine computed optimal/approximate local bit assignments of terminal blocks into ONE actual chart parameter vector. Unary terms counted once by each coordinate's block, original constants once globally, dropped cross pair terms cost at most p_C each split. Standard comparison inductively gives retained low-objective value <=global OPT_low+sum(root E) (compare true minimizing cut/parameter assignment restricted to child sets, dropped terms nonnegative, add back at most their actual residual weight, plus local solver errors). Equivalently for ANY frontier covered by valid backends, this DP's certified error no larger than its total actual crossing pair mass plus its block errors.

Therefore true full selected weight W(output)<=min_chart W+H_net+E_total. On original exact YES, actual odd trim yields legal D<=3(H_net+E_total). If verified parameter/paid bound <epsilon N/3, and selected backends meet polynomial/QP cap, same deterministic exact-YES vs legal fixedgap promise solver. No general favorable hierarchy or small error guarantee; if no acceptable frontier beyond costly leaves, do not infer native NO. Actual final row and weight checks mandatory.

## 4. Exact recovery of unknown strongly separated blocks (possibly varying scales)

Suppose UNKNOWN desirable partition into nonempty blocks B of the actual graph Q. For each nonsingleton block require strictly

    internal_min_cut(Q[B]) > external_total_weight_Q(B),

where right side sum of ALL actual original edges with one endpoint in B and one outside. This is a strong explicit structural separation condition (not merely few edges relative total); thresholds may differ by block. Singleton always appears as leaf.

Prove each such block B appears as exact hierarchy node in §2 without knowing it. For any distinct u,v∈B, every original graph cut separating u,v restricts to an induced-B cut separating them and has weight >=internal_min_cut(Q[B]). Hence original pair mincut >=that number. By GH path bottleneck, all edges along u-v tree path have at least that weight. This path cannot leave B: if w outside lies along it, all path edges u→w have that lower bound, so original u-w mincut >=internal_min_cut, while cut B separates u,w with external weight strictly less, contradiction. Thus B is connected induced subtree of T, every internal tree edge weight>=internal_min_cut. Conversely every boundary tree edge (u inside B, w outside) has weight equal original u-w mincut <=external_total_weight. ALL boundary tree edge weights strictly less than ALL internal ones. In recursive minimum-edge splitting, as long as the current subtree containing B includes outside vertices, it contains a boundary tree edge of B with smaller weight than every internal edge. Therefore its chosen minimum edge cannot split B internally (might split other outside pieces first). Eventually outside vertices removed and B itself becomes a hierarchy node. Strict separation handles arbitrary ties elsewhere; no claim for equality/tie at block boundary. A block not crossing original graph components satisfies hypothesis automatically only within one component (positive internal minimum); singletons separate trivial.

If every block of unknown partition satisfies this separation and is individually admitted by chosen exact/dense backend tests, then all blocks appear as hierarchy nodes and form a frontier. Thus constructed dynamic program finds certified error no larger than THAT unknown partition's total crossing actual residual mass plus chosen local errors, WITHOUT knowing its labels or a global common cut threshold. This is a genuine mechanical recovery condition, not assumption arbitrary partition supplied. If blocks internally weak or external cut high, GH tree may split through desirable clusters; no general partition approximation guarantee.

## 5. Sufficient internal density test from weighted mincut

For an actual nonsingleton block C, let lambda_C=internal mincut(Q[C])>0, kappa_C=max internal residual pair weight. Each singleton internal vertex cut has degree>=lambda_C, so

    M_C >= n_C lambda_C /2,
    Lambda_C = 8 sum_internal w_e² <= 8 kappa_C M_C.

Hence previous weighted dense sampling parameter

    n_C² Lambda_C / M_C² <= 16 kappa_C n_C / lambda_C.

Thus strong internal edge connectivity relative to max individual pair weight (lambda_C>=kappa_C n_C/polylog N) gives certified QP dense backend for fixed eta. Constant relative density gives polynomial. This is only sufficient and actual coefficient parameter can be measured directly, no requirement recover all blocks via this bound. Internally sparse low-width blocks can instead use exact sparse DP even if density poor; a strongly connected but sparse expander may pass neither, and is not solved generically. Heavy edges affect actual kappa/Lambda, so unweighted graph connectivity alone insufficient. Combine with external-small separation above for a concrete family where unknown dense/low-width mixtures recovered mechanically.

No generic block existence, favorable chart/acquired graphic mass or exact native solve guarantee. Standard cut-tree/dense/sparse methods combined with exact actual objective payment and physical odd verifier. No new stock. Independent audit requested.
