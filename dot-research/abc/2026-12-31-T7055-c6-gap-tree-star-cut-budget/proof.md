# C6: arbitrary gap insertion still leaves a bounded-star cut budget

## Scope

Consider a macroscopic tree formed by successively subdividing any macro node into a finite family of child macros. Every final macro is one leaf. Assume depth at most D≥1 and maximum arity B≥2 (unary subdivisions can be suppressed). The only cyclic-order rules needed from actual scalar tangent gap insertion are:

* In the link order at any other current macro, subdividing one external macro replaces its bead by a contiguous block of its children, preserving the cyclic order of all other beads.
* For each child of a subdivided source macro, its inherited external beads keep their cyclic order, and all its siblings are inserted as a single consecutive block at some arbitrary gap. No bound on the gap choice is imposed; it may be chosen inside an external ancestor block.

Child orders within the inserted blocks may vary freely between source rows. The rules were proved in the separate actual positive-pocket substitution theorem; here we even allow more permutations than are necessarily physical.

For a final source macro i let k_i be its number of local labels, and suppose a specified family of cross-macro 2+2 forbidden facets admits a local star certificate. More precisely, each actual local pair requested toward a different macro j either belongs to a fixed properly C-colorable local graph (such as the axial adjacency path/cycle) or has an endpoint h such that j belongs to a designated interval of h in the cyclic final link order of macro i. At every label there are at most r≥1 such intervals, and at any one neighbor position there are at most κ intervals containing it, counted with multiplicity, for fixed κ≥1. At every i this only constrains the local requests toward other macros, not arbitrary internal facet geometry.

Then the designated 2+2 hypergraph has an independent set with size at least
\[
 \frac{N}{\max\{\,4\kappa BD,\ 4C(4D)^r\,\}},
\qquad N=\sum_i k_i.
\tag{1}
\]
Changing constants handles the one-macro case and empty intervals. This near-linear bound for bounded B,r,κ and logarithmic depth survives arbitrary positive pockets and does not require every ancestral subtree to be contiguous in a link. No assertion about 3+1, four distinct macros, or all unrestricted facets follows.

## 1. Cut budget in each row

For a final leaf i, partition every other leaf by its first divergence from i's root-to-leaf path. Each part is a single off-path child subtree of some ancestor of i. Let
\[
 g_i=\sum_{v\text{ on path to }i}(\operatorname{arity}(v)-1)\le(B-1)D .
\]
We claim that the induced cyclic word of these g_i group names in the final link at i has at most g_i+D runs (maximal cyclic consecutive equal groups).

Follow the source ancestor along the actual sequence of subdivisions. Initially no other leaves are present. Each subdivision of a macro external to that source ancestor replaces its bead by children of the same already assigned first-divergence group, so it creates no new group run. Each subdivision of the source ancestor itself gives one new distinct group for each sibling of the continuing child. Those new sibling beads appear in one inserted consecutive block in the inherited cyclic order, so contribute exactly their number of new runs, and can split at most one old run by the single gap insertion. The external cyclic order is otherwise unchanged. There are at most D source-ancestor subdivisions. Summing proves the claim, including the first insertion when the order was empty. The proof neither assumes fixed axial within-child orders nor whole-subtree continuity.

Discard every local label whose designated cyclic interval crosses any boundary between two distinct consecutive group runs. A crossing interval contains both positions adjacent to at least one such boundary; charging to one side, at most κ intervals cross each boundary. Thus at most κ(g_i+D)≤κ BD labels are discarded at each macro, even if intervals wrap, coincide, or one label has several intervals. Every remaining nonempty interval is entirely in one off-path child subtree. If there is just one group, this is automatic and no actual boundary charge is needed.

From the remaining labels take a largest color class of the fixed C-colorable local graph, losing only a factor C. This protects every local pair request of the exceptional fixed-graph type.

## 2. Random layer pruning

For one pruning layer independently choose a depth l uniformly from {1,...,D}. At each actual node whose children have this depth, mark each child independently with probability 1/2. Keep all leaves in marked child subtrees; a leaf whose path ends earlier is automatically kept. Other levels are not restricted. A fixed source leaf survives such a layer with probability at least 1/2.

For a surviving label at source i with a designated interval contained in a fixed off-path subtree J at level l, the probability that this layer chooses precisely l, keeps i's own child and discards J is exactly 1/(4D). The labels whose interval lies in a specific group need not share any other structure. Use r independent pruning layers and let the macro bank consist of leaves kept in their intersection. Assign each of a local label's at most r designated intervals to its own separate layer. Retain the label only if all assigned layers chose the separating level and retained source/discarded target as above, and all unassigned layers kept its source. Thus its marginal probability of retention is at least (4D)^(-r), regardless of other labels' retention events.

For any retained label none of its designated intervals contains another retained macro, since its assigned layer discarded that entire target subtree. A requested local pair of the fixed-graph type does not have both endpoints retained because of the earlier proper coloring. Any requested local pair of the star type cannot have both its endpoints retained while its partner macro is retained, because its designated endpoint's interval contains that partner. Consequently no specified cross-macro 2+2 facet is wholly retained. Linearity of expectation yields an independent set of size at least
\[
 (4D)^{-r}\sum_i\frac{\max(0,k_i-\kappa BD)}C .
\tag{2}
\]
No independence between different labels, rows or survival events is used.

If the total mass of macros with k_i≥2κBD is at least N/2, (2) is at least N/[4C(4D)^r]. Otherwise the smaller macros carry mass greater than N/2; choosing one label from each of them gives more than N/(4κBD) labels and is automatically independent in the designated 2+2 hypergraph. This proves (1).

The proof can also start from preselected local subsets if their cardinalities replace k_i. It bounds only the designated intermacro 2+2 requests; when making that substitution the resulting one-per-macro fallback must of course be checked against any other desired forbidden families separately.

## 3. Meaning for the constructive frontier

The arbitrary positive-gap macro theorem genuinely escapes the old exact-contiguity assumption: the same external ancestral subtree may have several separated intervals, and exact physical normal polygons show this. However arbitrary source-gap insertion adds at most one extra ancestral-group break per source ancestor. For bounded-branch depth O(log m), a bounded-overlap, bounded-number-of-intervals local selector therefore cannot establish polynomial independence reduction solely through its intermacro 2+2 constraints. This proof still permits genuinely nonstar selector banks, growing star overlap/interval counts, very deep or high-arity subdivisions, and other physical facet types. It does not give an independent-set bound for all actual polytopes.
