# Native primal partial swaps from arbitrary colorings: acquired bipartite regions, signed legal phase budget and exact physical 2SAT terminal

2026-12-27, C4. Extends the true bipartite unselected-pair full-swap theorem to ANY actual coloring of a legal packing's unselected materials. No global bipartiteness assumption, no hidden target, no generic small residual or successful coloring.

## 1. Arbitrary actual active set and protected crossed rows

Let A be proper cubic native N=3m. Start from actual conflict-free packing x, selected old R, unselected U, W0<=m, uncovered rows D0=N-3W0. For each covered row owner a in R and alternatives b,c in U, record actual pair edge b-c of G_U, with its original row ID.

Choose ANY actual active flag set P subset U (a two-coloring of U, not assumed proper). Inactive U minus P will stay zero. Call a covered row CROSSED if its two alternatives have opposite active flags. For every crossed row, add an actual equality edge between its old selected owner a and its unique active alternative b. Build graph H on all R and P, with these edges; include isolated vertices. Every component of H has one freely chosen phase bit t_C. Assign actual new word y by:
- for old selected a in R, y_a=1-t_{C(a)};
- for active unselected b in P, y_b=t_{C(b)};
- inactive labels y=0.

Each crossed covered row is exactly-one for EVERY phase selection, because its old owner and active alternative share the same phase and inactive third is zero. Unlike the full bipartite coloring case, the other covered rows are not silently protected. Their exact actual counts are:
- both alternatives inactive: k=1-t_owner;
- both alternatives active: k=1-t_owner+t_b+t_c.
Each originally uncovered row has count equal to sum of its active labels' phase bits. Repeated same component is counted with actual occurrence multiplicity; thus every residual row (uncrossed covered or hole) has a true count table depending on at most THREE distinct phase variables. All original rows kept and checked. Crossed rows contribute zero defect identically.

This chart contains the incumbent (all phases0) for EVERY active set. For any true exact target, the particular active set P={old-unselected materials selected in target} yields a chart containing that target: every target-removed old owner has exactly one target-active alternative on each of its three covered rows, hence all its links are crossed and its required phases agree; every retained owner has no target-active alternative in its rows. The target's bits therefore satisfy all equality components and inactive zeros. This is only an existence fact for the unknown correct active set, not a mechanical acquisition of target.

## 2. Signed exact legal budget and deterministic conditional-expectation solver

Each H component C has actual net weight increment
        g_C = |P intersect C| - |R intersect C|.
These are signed integers (unlike the prior all-crossed case where each increment is nonnegative multiple hole count/3). Actual new selected count is EXACTLY
        W(y)=W0+sum_C g_C t_C.
Thus original legality W<=m is the single signed additive budget
        sum_C g_C t_C <= m-W0.
The allzero phase choice is feasible. The total support range of this sum lies in [-|R|,|P|] subset [-N,N]; no high-bit knapsack difficulty, actual degree counts all variables only once.

Choose any rational independent product law on phase bits with positive probability for allzero (e.g. fair), and CONDITION on this true weight budget. Its normalizing probability and any partially pinned version are exactly computable by ordinary integer-sum histogram DP, allowing signed shifts; integer/rational counts have polynomial bit size for these product probabilities. For each actual residual row, compute its parity-defect indicator 1[k even] from its true physical count table. Enumerate its <=8 possible local phase tuple values; for each compute conditional probability by DP on the other components under the remaining true budget. Summing gives exact expected total LEGAL parity D (all crossed rows identically zero), even though phase bits cease to be independent after conditioning. Fix phases sequentially to a feasible child with no higher exact conditional expectation. The resulting physical word is guaranteed weight-legal without trim and has D no greater than this certified measured average. All computations polynomial in actual N and rational bits (recomputation per row/phase still polynomial). No arbitrary pseudo law or assumed independent conditional marginals. Compare verified incumbent fallback and keep strict actual improvement only. The same method can optimize the measured expected absolute defect F or actual weighted row objective with appropriate true tables, while enforcing legal weight.

An EXACT terminal irrespective of legal DP: if every residual physical row depends on at most TWO DISTINCT phase variables after component identifications and inactive constants, enumerate its <=4 local states and forbid exactly the ones whose actual count !=1 using ordinary 2CNF units/pairs. Rows with no variables are true or contradiction; rows with repeated component labels are tested on actual counts, not treated as distinct. Conjoin all these actual constraints and solve global 2SAT. Any solution has all original native rows exact and hence W=m automatically. Unsatisfiable only rejects this chosen active-set chart, not native existence. No global low-width assumption on its interaction graph beyond actual two-variable residual state scope.

## 3. Mechanical bipartite region acquisition rather than assuming all G_U bipartite

Acquire any verified bipartite edge subgraph E0 of the ACTUAL G_U (e.g.:
- greedily scan actual pair edges with parity union-find, accepting an edge if its opposite-color constraint stays consistent;
- edges of any measured actual cut of G_U, found by standard MaxCut heuristic/approximation;
- a chosen collection of actual connected bipartite regions, retaining their verified edges).
No claim any of these methods finds a nearly spanning collection in arbitrary highgirth. Parallel actual row labels retained. All accepted edges can be checked bipartite and each original owner tracked.

In every connected component of E0, choose its valid fixed sign coloring tau, including isolated U vertices. Selecting one side per component independently yields actual active sets P, and EVERY retained E0 covered row is crossed whatever those orientation bits. Hence each row in E0 is automatically protected in the partial phase chart of §1. Other G_U edges may happen crossed (then also protected) or remain true residual owners. This provides a mechanical actual source of partial swap directions even on nonbipartite G_U; no paid row is removed from the true objective.

One direct orientation-selection policy for E0 is the FULL allswap candidate (all old selected set0, active U labels1). Every E0 row exact, every other good row has actual count0/1/2 according to its endpoint flags, holes true count0..3. Give each E0 component an independent fair orientation sign, then CONDITION on actual weight |P|<=m. Feasibility can be checked by summing the smaller side cardinality in each component; if feasible, DP over choosing side sizes counts the exact conditioned law. Every residual physical row still depends on at most THREE component orientation bits, so the same finite local-table/conditional-DP expected parity and deterministic CE applies. This chooses a genuine legal allswap orientation without assuming all G_U edges crossed or applying a trim without accounting. If infeasible or nonimproving, use any chosen orientation as a seed for the signed partial-phase method of §2, which is always nonempty.

For unconditioned orientation laws the expected parity loss of a non-E0 good row is easy to measure: endpoints in different E0 components give probability1/2 of uncut (then count0 or2), same component same color always fail, opposite color always exact. Hole tables as in prior bipartite full-swap theorem. Legal conditioning may alter these probabilities, so recompute exact counts rather than use unconditioned averages as a guarantee.

One may iterate over mechanically chosen actual E0 sets/active colorings, evaluate true residual support counts, actual signed phase-budget expected D, and exact 2SAT terminal, retaining best verified legal word. This is a genuine nonlocal direction bank, not a claim that highgirth guarantees small nonbipartite residue. Acquiring low paid deletion via actual odd-cycle witnesses is another conditional route; no generic small q asserted. In particular highgirth does not itself imply G_U near bipartite.

## 4. Scope

Direct primal original native physical rows, legal objective D, no reliance on dual feasibility, no hidden target. Extends the previous verified bipartite orientation and component-swap DP theorem c4-benign-native-primal-actual-bipartite-unselected-pair-graph-coherent-color-swap-legal-hole-budget-conditional-expectation-20261227-proof.md to arbitrary active sets with residual true tables. It now supplies a measured actual partial update for every packing and coloring, but may be trivial or fail to improve; no general fixed-gap, QP or NP inclusion. No new raw numerical run.
