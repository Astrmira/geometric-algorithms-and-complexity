# Actual all-three row Hall matching: auxiliary pseudoforest, exact minimum bicircular excess, and reserved bad-root gain

Date: 2026-12-27. C3 mathematical sequel to the actual critical graphic/partition successor cycle-rank theorem and dark-core deletion. No new numerical run by C3. Root independently performed one predeclared actual B6 pseudoforest control; see §5.

## 1. Actual row endpoint matching induces a pseudoforest, not the protection direction

Fix an actual proper signed OR3 incumbent w. A critical row r has one currently true variable o(r) and two currently false distinct variables a(r),b(r). Let H be the actual critical row set, t=|H|. There are two candidate undirected edges o(r)--a(r), o(r)--b(r), each labelled by the actual row and candidate choice. The true protection direction for a selected candidate is ALWAYS oldtrue owner -> chosen oldfalse successor: flipping the owner is protected by also flipping this successor.

Form a bipartite matching graph from actual critical row IDs to ALL THREE of their original variable endpoints. This graph permits matching a row to its oldtrue owner, unlike the previous false-only Hall demand matching. If a row is matched to a false variable, select its candidate edge to that false variable. If it is matched to its oldtrue owner, choose either actual false successor (e.g. least actual ID, with a fixed tie convention). For temporary combinatorial accounting, orient this selected undirected edge OUT OF ITS MATCHED VARIABLE. Every variable has at most one outgoing edge in this auxiliary orientation because the endpoint matching is injective. This auxiliary orientation need not agree with the true protection direction; never use it as the repair implication.

If all t critical rows are matched, their selected graph is an undirected pseudoforest: in any weak component the number of selected edges is at most the number of its vertices (count distinct auxiliary tails). Each connected component therefore has cycle rank 0 (a tree, including an isolated vertex) or 1 (a unicyclic component). Multiedges are genuine distinct row IDs and do not invalidate the property. In particular each variable not used as a matched endpoint for a critical row has auxiliary outdegree zero. A weak component containing such a vertex has at most v-1 edges, is a tree, and contains EXACTLY ONE vertex unused by the critical matching, since e=v-1 and each edge has a distinct auxiliary tail. Two different unused variable vertices are consequently in distinct components.

The construction is an ordinary deterministic polynomial bipartite matching, not an optimization over potential source words. It supplies a different mechanical choice of the real critical successor graph used by the small-connected-subtree gain theorem. It does not assert that the true protection relation has outdegree <=1, or that every component is small, or that all bad rows will be repaired by flipping such components.

## 2. Exact minimum excess beyond one cycle per component, even without Hall

Let r be the maximum matching size of the critical-row-to-all-three-endpoints graph, and d=t-r its Hall deficiency. For any full actual critical successor selection G, define its bicircular excess

    exc(G)=sum over weak components C of max(0, |E(C)|-|C|).

This is the number of edges beyond a pseudoforest; it is NOT its whole graphic cycle rank beta(G)=sum_C (|E(C)|-|C|+1). A unicyclic component has beta=1 but exc=0.

The exact minimum possible exc(G) equals d and has an elementary polynomial construction. First choose a maximum critical matching, and for its matched rows use the auxiliary pseudoforest construction in §1. Then for each unmatched critical row choose either of its actual candidates. Each added edge increases exc by at most one: within a component it raises |E|-|C| by one; joining different components with values delta1=|E1|-|C1| and delta2=|E2|-|C2| gives delta_new=delta1+delta2+1 and

    max(0,delta_new) <= max(0,delta1)+max(0,delta2)+1.

Starting from exc=0, the final selection has exc<=d. Conversely any selected graph G has an edge subset forming a pseudoforest of size |E(G)|-exc(G): retain the entire tree components, and for any cyclic component retain a spanning tree and one additional edge, giving |C| edges. Orient every tree toward one root and every unicyclic component around its cycle with branches toward that cycle. This assigns each retained row a distinct actual tail endpoint, which is one of that row's original three variables. It is therefore an all-three incidence matching of size t-exc(G), so by maximality r>=t-exc(G), or exc(G)>=d. The two inequalities prove equality for the explicit construction.

Consequently the all-three matching measures exactly how many extra cycles beyond one per weak component are unavoidable. The preceding graphic/partition matroid intersection still computes exact MINIMUM beta, which is different: minimizing exc does not necessarily minimize the number of unicyclic components. This new fast matching construction supplies an independent conditional backend.

## 3. Reserve distinct bad labels as auxiliary roots, including critical Hall deficiency

Let h be the number of actual originally bad rows. Extend the bipartite matching graph to include these row IDs as well, each adjacent to all three actual variables. First compute a maximum matching of critical rows of size r=t-d. Then augment from currently unmatched bad rows until no augmenting path exists, preserving coverage of every matched critical row as ordinary augmentation does. At termination the matched critical count is still r (it cannot exceed the maximum on that restricted row set), and let k be the number of matched distinct bad rows. This is a maximum-cardinality matching of all critical+bad rows: an augmenting path from an unmatched critical row would leave previously matched critical rows matched and thus increase their number beyond r, impossible; paths from unmatched bad rows were exhausted. If m_full denotes the maximum matching size on the full demand row set, k=m_full-r. All matches and ties are actual and computable from the current incumbent.

Build the selected auxiliary pseudoforest using only the r matched critical rows as in §1. The k distinct matched bad variables are unused as endpoints of the critical matching. Hence they lie in k different genuine tree components, each containing a reserved actual bad label. Now append arbitrary choices for the d unmatched critical rows to create a full actual critical successor graph. Each added edge can merge at most two existing weak components, so decreases the number of components containing reserved bad endpoints by at most one. Finally there are at least k-d such components (possibly with multiple reserved labels in one component). Each final component has all chosen outgoing and incoming critical edges internal by its definition. The count k-d may of course be nonpositive; no positive guarantee is made then.

If the actual source has n active variables and Berge girth g, and

    k-d > n/g,

some component containing a reserved bad endpoint has <g vertices by disjointness and averaging. Flip that ENTIRE component. Since every critical selected edge is internal to its component, every critical owner flipped has its chosen false successor flipped too; any owner outside stays true. Every originally multi-true row is external to these critical edge labels. If it touched two distinct component variables, a simple spanning-tree path in the selected critical graph (subdivided by distinct physical critical row IDs) plus this external row would create an actual Berge cycle of length at most the component's size (<g), contradiction. Thus every old multi-true row stays satisfied. At least the reserved bad row becomes true because its matched variable flips. No originally satisfied row is lost; the true bad row count strictly decreases.

Equivalently k-d=m_full-t=h-c_full, where c_full=t+h-m_full is the Hall deficiency of ALL bad+critical rows with ALL THREE variable choices. Thus the guarantee is exactly

    h - c_full > n/g.                                       (1)

This is a new directly measurable condition after arbitrary flips in a balanced maxocc5 source; it is not restricted to the majority word or false-degree cap2. It remains conditional: no bound making c_full a small fraction of h on all arbitrary YES incumbents is proved. The bad-endpoint matching maximizes the number of DISTINCT root labels reserved; a different weighted all-three matching can also optimize bad-incidence weights, but that is not needed for (1).

Recompute this matching and actual selected components after each accepted move. Every gain is validated on the original full source and preserves every previous satisfied clause. There can be at most m strict rounds. If (1) holds above a desired bad-count target at every reached word, that target is reached in deterministic polynomial time. One may test all reserved-root components (including larger ones) and also apply the separate exact small-connected-subtree DP of the prior critical-forest theorem; either may obtain additional gains even when (1) fails. No repeatable universal guarantee on arbitrary exact5 is established.

For both literal polarities bounded by two, the earlier false-only Hall argument has c_full=0 while directly providing rooted protections, so the unconditional inverse-girth result remains stronger in conceptual simplicity. Here matching the oldtrue owner is a different structural option specifically useful when third-slot false congestion breaks that Hall condition.

## 4. Structural Hall certificate from the failed dark-core cut

For the fixed Q2003 plateau control (all 6009 variables, 10015 actual clauses, Berge girth 6, incumbent B6) the conservative dark-core lower-credit mincut was run once and stalled: its canonical optimum deletes ALL variables, selects no rewarded critical rows and no footprint nodes, q=0. There are 5309 actual critical rows. This negative repair outcome nevertheless contains an exact positive STRUCTURAL certificate.

Fix deletion R=V in that cut network. Every critical row reward S is then eligible; its footprint cost counts the distinct actual variables in its triple. The boundary q is zero, and the bad-incidence and size contributions are constant. Thus the variable portion of the optimal objective at R=V is precisely max_{S subset H} (|S|-|V(S)|), attained here by S=empty with value 0 (the entire finite maxflow/cut verification excludes any more profitable choice). Therefore for EVERY subset S of those 5309 actual critical row IDs, |S|<=|V(S)|. This is exactly Hall's theorem for matching all critical rows to their THREE actual endpoints. It is not the false-only matching condition.

The certificate is available without a second numeric optimization and without using a target. It proves full auxiliary pseudoforest acquisition on the exact B6 word, regardless of the poor earlier greedy graphic forest's measured beta. It does NOT imply a zero graphic cycle rank, because a connected tight row bank with |S|=|V(S)| can force one cycle. It does not itself imply a true improving small subtree.

## 5. Independent actual fixed positive control supplied by root

On that same frozen source, recipe and complete B6 incumbent (referenced in the preceding dark-core proof), root independently used deterministic lexicographic Hopcroft–Karp saturation of actual critical rows to their three variable endpoints, selected the least false successor when the matched variable was the owner, and kept the previous exact connected-subtree cutoff K=5 and row-disjoint greedy gain backfill unchanged. One fixed backend change, no source/seed selection or parameter adjustment.

Observed: the resulting actual selected pseudoforest had graphic beta=10 (versus the earlier greedy critical-selection plateau beta=235). There were 6 positive certified actual short-tree trials; 3 row-disjoint trees produced actual net gain 3, reducing the verified original source bad count from B6 to B3. This is an actual improvement after the prior coarse dark-region cut failed. The independent script and exact word/result are archived by root. C3 did NOT rerun or tune this stock.

The reserved-bad-root matching extension of §3 is a mathematical addition, not part of that reported fixed run. In particular no k value, component-size guarantee, or further stock gain is inferred from that run. The selected graph's beta improvement is a benefit of the true all-three Hall certificate and actual endpoint choices, not a claim that all pseudoforest assignments attain minimum graphic beta.

## 6. Scope

This ordinary source-level method optimizes exactly the bicircular excess and maximizes distinct actual reserved bad roots via matching. It yields a true nonlocal whole-component gain whenever the measured Hall/girth inequality holds, and a useful independent candidate graph for the earlier small-tree DP otherwise. It is neither a proof of low full demand Hall deficiency in every YES highgirth exact5 source nor a guarantee of solving the fixed-gap source promise. No universal NP inclusion or general runtime lower bound is established.
