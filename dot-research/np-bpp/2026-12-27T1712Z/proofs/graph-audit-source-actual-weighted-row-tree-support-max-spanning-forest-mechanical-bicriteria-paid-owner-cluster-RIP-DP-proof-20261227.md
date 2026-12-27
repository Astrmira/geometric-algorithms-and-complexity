# Mechanical actual weighted source row tree-support acquisition: maximum spanning forest, paid owners, and exact residual DP

2026-12-27. This is a target-free combinatorial structural acquisition for actual ordinary source scopes, including arbitrary literal signs. It uses a standard maximum-spanning-tree criterion for tree support and standard running-intersection DP, with explicit true weighted row-payment accounting. It does not assume a small separator, a source target, or a generic small payment. It is a stronger acquisition route than the earlier mixed NAE/tree-parity chart when occurrence is bounded; that chart still offers cut optimization on high-degree gaugeable stars.

## 1. Actual row scopes, exact tree support and weighted payment

Let the source have n variables and actual clauses indexed by owner r, with nonempty support S_r of size at most three, nonnegative rational owner weight w_r, and its actual Boolean factor cost in [0,w_r] (ordinary weighted OR clause violation is the main case). Repeated scopes are permitted and owner weights remain separate. A tree-support forest on the variable set is a forest T such that each retained actual scope S_r induces a connected subtree of T. A singleton induces a connected subtree automatically.

Make a simple graph on actual variables with each unordered pair e receiving weight

a_e = sum_{r: e ⊆ S_r} w_r.

Take a maximum-total-weight spanning forest of this positive-weight pair graph, with no unnecessary zero-weight edges. This is computable by ordinary greedy maximum spanning forest. Any other forest on the same ground can be restricted to positive-weight edges and extended to a spanning forest of the positive-weight graph without decreasing score.

For any forest T,

A(T)=sum_{e∈T} a_e = sum_r w_r · |E(T[S_r])| ≤ A_max := sum_r w_r (|S_r|−1).

An induced subgraph of a forest is a forest, so equality for a positive-weight row holds precisely when it is connected. Thus equality of the aggregate score to A_max certifies that every positive-weight true row has a connected scope. If any such tree-support forest exists the maximum forest attains A_max, and conversely. This is mechanical exact recognition of the property; no supporting tree is supplied. Ignore zero-weight factors for this objective only; do not assert their exact satisfaction.

In general define the actual deficit Delta=A_max−A(T)≥0 for the computed maximum forest. Pay precisely the actual owner set P_T of rows with disconnected induced scopes. Its true total weight B=sum_{r∈P_T}w_r satisfies

B ≤ Delta ≤ 2 B,

since each disconnected nonempty scope of size≤3 has integer induced forest edge deficit at least one and at most two. Each original row is counted just once, independent of how many pair weights it contributed.

More strongly let B* be the least possible true total owner weight whose removal admits some forest supporting all remaining positive-weight rows. A comparator attaining B* has total score deficit at most 2 B*, because every retained row has zero deficit and each paid row contributes at most 2w_r. Maximum score minimizes Delta among all forests, so

B* ≤ B ≤ Delta ≤ 2 B*.

This is an exact mechanical factor-two approximation to the minimum actual row-payment comparator for this particular structural property. In particular Delta/2 is a valid lower bound on B* and Delta an upper bound on the obtained payment, even when the comparator is unknown. For exact owner/cardinality controls use unit weights. The same argument with scopes of max size a gives factor a−1.

## 2. Exact residual optimization without a signed gauge at bounded occurrence

For each actual vertex v of T define a bag C_v={v}∪N_T(v), index bags by the forest T itself. Each variable x occurs exactly in its own bag and neighboring bags, a connected star in this bag forest. Thus these bags have running intersection. Every retained row belongs to some bag: a connected scope of size three is a length-two path and has a unique middle vertex whose closed neighborhood contains it; a connected scope of size two is an edge, choose one endpoint bag; singleton at its own bag. Assign each actual retained cost to exactly one such bag. This is a genuine tree decomposition of the retained objective even if literal signs are arbitrary or scopes repeat. It is not necessary to transform variables to parity bits or recognize any signed balance.

Root each T component. For each bag enumerate its complete Boolean assignments, add actual cost of factors owned there, and for every child take its minimum table entry consistent on the intersection. For an edge uv, the bags share exactly u and v (unless T has no edge); a standard tree DP with the actual intersection assignment works without needing this observation. The running-intersection property proves that independent child witnesses agreeing on their separator glue to one true Boolean word. Minimizing at each root and retaining witness pointers gives the exact minimum retained weighted objective and one actual global source assignment. Every original paid row is then evaluated directly as well.

If every actual source variable appears in at most d actual rows, every positive-weight pair edge incident to it has its other endpoint in one of those scopes, so degree in T≤2d. Thus bag size ≤2d+1; DP has 2^{O(d)} polynomial complexity, including reconstruction. For fixed bounded source occurrence this is polynomial. More generally use the actual measured maximum bag size. The forest construction on positive weights is essential for the automatic degree bound (there is no need to add arbitrary zero-cost edges).

Let OPT be the true original source optimum. The residual optimum is at most OPT since the original minimizer is an allowed comparator word with some nonnegative terms omitted. Hence the actual returned word has original weighted defect at most OPT+B. An actual retained positive optimum also lower-bounds original OPT. In the exact-YES versus fixed-gap-NO source promise, if the verified payment budget and returned objective cross the specified gap threshold, this can give a legitimate promise decision: never infer fixed gap merely from exact NO. In a separately verified source reduction image, a true source word with measured original clause violations can be fed through its established physical witness/trim bound, not through an assumed arbitrary native decoder.

For the preceding mixed NAE3/XOR2 parity chart, one can run an even simpler tree of edge-star bags: every NAE factor lies on two incident T-edge parity variables, every XOR2 term is unary, each edge variable appears in the two endpoint stars. This remains exact without a signed gauge at bounded degree; signed-cut optimization may instead handle large gaugeable stars. Removing spoiled recognized groups counts their actual owner costs once. There is no need to invent new transformed physical row weights.

## 3. Actual bounded clusters and data-adaptive merging

This acquisition extends to any explicit partition of actual variables into disjoint nonempty clusters G. Project each actual row scope to its DISTINCT cluster IDs, of size k_r∈{1,2,3}. Keep the original row owner and factor on its original bits, not a new independent variable per occurrence. Run the same weighted pair graph and maximum forest on these projected scopes, with target sum_r w_r(k_r−1). All proofs of exact recognition, actual P_T payment once, B≤Delta≤2B*, and exact lower/upper residual objectives remain valid within this fixed partition. Rows supported entirely inside one cluster are retained automatically.

Each cluster is now a variable of domain all Boolean assignments of its actual member bits. The closed-neighborhood bags of the cluster forest have running intersection and contain all bits of their member clusters. Assign each retained actual row once to a containing bag, evaluate its original cost, and optimize exactly by the same tree DP. If actual original occurrence≤d and cluster cardinality≤k, there are at most dk incident actual row occurrences in any cluster, hence at most 2dk neighboring cluster IDs in the positive support graph. Thus each bag contains at most k(1+2dk) original Boolean bits. Complexity 2^{O(dk²+k)} poly(input). For fixed d and k=O(log input), this is quasipolynomial. If actual bag bit count is smaller, use it directly.

A concrete data-adaptive acquisition is to start with singleton clusters, prescribe maximum size k, and examine candidate mergers of two or three current clusters occurring together in an actual row, subject to the size cap. For each candidate recompute the actual projected weighted forest and its exact deficit. Accept a merger only according to a predetermined improving rule, e.g. largest strict deficit decrease with fixed ties. There are polynomially many proposals per step and at most n−1 mergers. Maintain the best measured actual payment and residual optimization width along this process; all computed certificates are target-free. The factor-two guarantee is for the final FIXED partition (or any examined partition), not for the globally best unknown partition. No claim that greedy mergers find a useful partition or a small payment on arbitrary input. It is important to recompute k_r using distinct cluster IDs, since collapsing repeated occurrences in the projected pair graph is legitimate only as a scope-connectivity test; the actual row Boolean factor remains unchanged and uses all its original variables.

## 4. Sharp obstruction on actual pair-linear source scopes

In the unweighted proper ternary pair-linear case (no two actual row scopes share an unordered pair), every positive pair edge has weight one. Any forest on n vertices has at most n−1 edges, and each fully retained actual row consumes two distinct such edges. Thus at most floor((n−1)/2) rows can be retained under unclustered tree support, no matter how T is acquired. In a proper exact5 occurrence source with m=5n/3 actual clauses, at least m−(n−1)/2 rows must be paid, a fraction at least 0.7. This is a strict limit of this particular singleton-tree-support class, not a lower bound on solving those sources. High native lift girth does not imply pair-linearity or high girth of the recovered source.

There is also an exact combinatorial characterization in this pair-linear case. Fix arbitrarily two edges spanning each actual triple, once and for all. For any retained set S of triples, these fixed edge pairs are disjoint because of pair-linearity. Their union has exactly 2|S| edges. Its connected vertex components depend only on the actual retained scopes: each chosen internal tree connects precisely the three vertices of that scope, and the components are generated by these connections. The same components and same edge count hold for every possible choice of two internal edges per retained triple. Thus the fixed union is a forest exactly when ANY choices of internal trees form a forest, which is equivalent to the existence of a supporting forest for those retained scopes (take the edges of that forest induced by each scope). Consequently maximizing retained true row weight is exactly the weighted graphic-matroid parity problem on the fixed actual edge pairs. This is a characterization; the usual weighted graphic/linear matroid parity algorithms can be used as an independently specified backend with their own deterministic/randomized guarantees. It does not avoid the preceding large minimum payment barrier. Shared pair scopes invalidate the fixed distinct-edge-count argument and cannot be silently treated as copies.

## 5. Scope

The main guarantee is actual, mechanical, weighted factor-two row-payment acquisition on a fixed scope partition, plus exact residual optimization at measured width and an honest output bound on the original objective. No guessed target, no source-label assumption on arbitrary raw native inputs, no universal low payment or successful cluster acquisition, no general NP inclusion. This proof is elementary apart from standard maximum-spanning-forest and tree-DP algorithms; the optional matroid parity characterization is not needed by the weighted approximation theorem.
