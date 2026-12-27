# Fixed actual all-three critical endpoint matching: exact minimum cycle count and mandatory reserved-bad basin acquisition by auxiliary SCCs

Date: 2026-12-27. C3 mathematical sequel to the all-three matching auxiliary pseudoforest. Pure realization/optimization result for a FIXED endpoint matching; no new numerical raw-stock run.

## 1. Actual candidate digraph and optimization of successors

Fix a proper signed OR3 incumbent w, and a matching covering every actual critical row by one of its three actual variable endpoints. For a critical row r, o is its sole oldtrue variable and a,b its two actual oldfalse variables. If the matched endpoint is a false variable v, the selected undirected owner--v edge is forced, and for auxiliary accounting its directed candidate arc is v->o. If the matched endpoint is o, the two actual candidate arcs in the AUXILIARY orientation are o->a and o->b, and one may be selected. A variable unused by the critical endpoint matching has no auxiliary outgoing candidate. Distinct row IDs retain distinct edge identities. All actual clauses are proper, so these arcs are not self-loops. The true protection direction for a chosen edge remains owner->false successor, which sometimes reverses the auxiliary arrow.

Let J be this full candidate digraph. Each matched variable has one or two possible outgoing arcs, and each unmatched variable is a sink. Any completed selection chooses exactly one outgoing candidate at each matched variable. The resulting functional graph has each weak component a genuine tree ending at one unmatched sink, or a unicyclic component ending at one directed cycle. Its total graphic cycle rank equals the number of its directed cycles (including directed two-cycles arising from two distinct physical rows). Choosing the first false candidate is merely a policy, not necessarily optimum.

There is an exact polynomial minimum cycle-count choice for this fixed matching:

    minimum number of cycles
      = number of sink strongly connected components of J
        that contain no unmatched sink vertex.               (1)

Proof of necessity: a sink SCC without an unmatched variable has at least one outgoing candidate per member and no arc out of the SCC. Every full selection stays functional on its finite vertex set, so contains a directed cycle. Distinct such SCCs force distinct cycles.

Proof of sufficiency: choose one actual simple directed cycle in each such sink SCC, and retain all actual unmatched vertices as terminal sinks. Every vertex in the condensation DAG reaches some sink SCC, and every member of such a cyclic sink SCC can reach its chosen cycle. Thus every vertex reaches the set of chosen cycles and unmatched sinks. Outside the chosen cycles and sinks, select an actual outgoing candidate that strictly decreases shortest directed distance to this terminal set. On each chosen cycle select the prescribed cycle edge. All required arcs exist, and only the prescribed cycles remain; all other functional paths strictly decrease distance until terminating. Exact SCC computation, directed cycle extraction and reverse shortest paths are polynomial. No candidate row is dropped, and the result is a complete actual successor assignment.

The same reasoning applies to the subgraph of a PARTIAL critical endpoint matching, treating its unmatched variable vertices as sinks; appending unmatched critical edges later can create additional cycles or connect components, so (1) only optimizes the matched-row graph in that case. It is distinct from minimizing graphic cycle rank over all possible endpoint matchings (prior graphic/partition intersection), and from minimizing excess beyond one cycle per component (prior exact all-three Hall deficiency).

## 2. Exact smallest attainable component of a fixed unused bad endpoint

Suppose a particular originally bad row has a reserved matched variable b which is UNUSED in the fixed critical matching (thus a sink of J). Define

    U_b = {v : v cannot reach any unmatched sink other than b
               AND v cannot reach any directed cycle of J}.

Reachability includes length-zero paths when appropriate. The set is mechanically recognizable by SCCs and reverse reachability. It contains b. Every vertex of U_b can reach b: follow candidates on the finite graph; if no sink is reached then a directed cycle is reached, impossible, and the only reachable sink is b. Further, U_b is closed under EVERY auxiliary outgoing candidate, since a reachable alternative terminal from any successor would also be reachable from the predecessor.

Claim: the exact minimum possible cardinality of the weak component containing b, across all complete successor selections for the fixed critical endpoint matching, is |U_b|. The full mandatory set U_b itself is realizable as this component.

For ANY selection, every vertex of U_b follows a functional path to b (no other sink or cycle is reachable even in the larger candidate digraph, hence not in the selection). Therefore it belongs to b's weak component. Conversely let W=V minus U_b. Every W vertex can reach some unmatched sink other than b or some candidate directed cycle, and such a path never enters U_b (which has no route to those alternatives). Choose one actual cycle in each cyclic SCC of the induced digraph J[W], and include all unmatched sinks other than b in W as terminals. Every vertex of W reaches at least one such chosen terminal, by its reachability property and SCC paths. Select actual distance-decreasing outgoing candidates outside the chosen cycles/sinks, and prescribed cycle edges on them. No selected edge from W enters U_b. Inside U_b choose arbitrary actual candidates; closure and absence of reachable cycles ensure all paths terminate at b. Thus the final graph has b component exactly U_b. All other choices remain genuine, and no assertion that the resulting graph uses globally minimum total cycles is needed here.

This gives an exact simultaneous decision of whether each reserved bad endpoint CAN have a small component under some successor completion. It can be implemented with a separate reverse-reach calculation per bad endpoint in polynomial time. More efficiently condense J into SCCs. For each SCC compute whether any candidate cyclic SCC is reachable, and keep up to two distinct reachable unmatched sink IDs (propagate sets of size truncated at two in reverse topological order). If no directed cycle is reachable and exactly one sink b is reachable, assign every vertex of that SCC to U_b. If a cycle is reachable or two distinct sinks are reachable, no vertex of the SCC lies in a singleton mandatory basin. Thus all singleton U_b sets can also be computed in linear graph time with capped sink summaries and backpointers if desired.

## 3. Actual oldgood-safe gain from a small mandatory basin

Assume the fixed critical matching is full. Flip every actual variable in U_b. For a critical row with owner outside U_b its sole oldtrue literal is untouched. If its owner is inside and was itself the matched endpoint, both actual false candidates are auxiliary successors and hence lie inside U_b by forward closure. If its owner is inside but it was matched to a false variable v, v has the unique auxiliary outgoing arc v->owner. Any alternative terminal reachable from v would thus be reachable from the owner, impossible, so v belongs to U_b as well. In every case an owner inside has an actual false literal flipping too. Consequently all originally critical rows remain true under this move.

By §2 some full selected graph has U_b as the exact weak component of b, with each edge labelled by a distinct actual critical row. A spanning tree of it subdivided by those row IDs is an actual incidence tree. If |U_b|<g (actual source Berge girth), an originally multi-true row cannot contain two U_b variables: its two incidences and the tree path would create a genuine simple incidence cycle of Berge length at most |U_b|<g. Such rows thus stay true on flipping U_b. The reserved originally bad row is repaired because b flips. This is an actual strict gain preserving every oldgood row. If the source incidence graph is acyclic the size restriction is unnecessary. Even when a large U_b lacks this sufficient girth guarantee, one may test its true actual flip directly and accept only an actual gain. No target word is needed.

With a partial critical matching, the same move preserves all MATCHED critical rows. Remaining unmatched actual critical rows must be checked (an unmatched critical owner inside U_b may still have an actual false inside, but this is not guaranteed). One may condition on that verification; no blanket oldgood claim is made for partial coverage.

## 4. Exact mandatory union for several reserved sinks, and a boundary

More generally for a set S of designated unmatched sinks, define U_S to consist of vertices which cannot reach any directed cycle and whose nonempty set T_v of reachable unmatched sinks lies entirely in S. Then in every completion the union of weak components rooted at S contains U_S. A completion attaining EXACTLY U_S as this union follows by the same routing construction: outside U_S every vertex can reach a sink outside S or a cycle, and the selected paths avoid U_S; all paths inside U_S terminate in S. This does not prescribe the sizes of the individual components inside U_S.

The exact minimum union-size function on selectable sinks is

    |U_S| = sum over v unable to reach any cycle of 1_{T_v subset S}.

This is a nonnegative monotone supermodular function: for each fixed nonempty T_v the full-containment indicator is supermodular, and summation preserves the property. It may increase when multiple alternative sinks are jointly reserved, even if each singleton basin is small. These mandatory unions capture exactly the unavoidable vertices under a fixed endpoint matching, not the global optimum over all matchings. Minimizing max individual basin size or maximizing a sink reward minus this union cost is a different problem; no general tractability claim follows from the supermodularity.

## 5. Two analytic exact controls (not a numerical sweep)

**Cycle policy effect:** use all-zero incumbent and critical rows (not a OR b OR c) and (not b OR a OR d), match both rows to their owners a,b. If IDs a,b precede c,d, the least false choices form a directed auxiliary 2-cycle a->b->a and graphic beta=1. But c,d are genuine unmatched sinks; the SCC {a,b} is not a sink SCC. Choose a->c and b->a, giving a tree and beta=0, exactly (1). The proper physical rows share a,b and so this is a lowgirth illustration, not a highgirth family.

**Mandatory-basin strict whole-component repair:** take all-zero incumbent, critical chain rows (not v_i OR v_{i-1} OR c_i) for i=1,...,k with k>=1, v_0=b, all variables distinct except the named successive chain links. Match each critical row to its owner v_i. Add one originally bad row (b OR d OR e), reserve endpoint b; add the originally multi-true row (not b OR not v_1 OR t). All c_i,d,e,t are fresh variables. Proper connected source, maximum total variable occurrence at most 3, actual Berge girth 2 because b,v_1 occur together in the first critical and the multi-true row. Choose IDs with b,v_1,...,v_k smaller than the c_i. Least-false successor policy sends each v_i toward v_{i-1} and its bad-root component consists of b and the whole chain. Flipping that entire component repairs the bad row but loses the originally multi-true row (both oldtrue variables b,v_1 flip and t stays false), so true net gain zero. Every chain vertex instead has an actual route to an alternative sink c_i, so U_b={b}. Flipping this one true variable repairs the bad row and keeps the multi-true row satisfied by the unchanged v_1; all critical owner literals remain true. It is strictly safe, and |U_b|=1<g=2.

The second control proves real gain from optimized mandatory-basin choice compared to the fixed least-false WHOLE-component policy. The previous small-connected-subtree DP could also find this easy singleton; it is not a comparison against that stronger backend. No numerical stock, target witness, or algorithmic lower bound is inferred.

## 6. Scope and context

Root's fixed Q2003 B6 all-three matching pseudoforest run (preceding theorem) independently obtained beta=10 and a true B6-to-B3 repair using least-false choices and the unchanged small-tree DP. We did not rerun it with SCC-optimal routing or mandatory basins. These new rules are exact mathematical acquisitions for a fixed genuine endpoint matching and potentially give a stronger choice without parameter tuning. They do not establish that a desired bad sink can always be reserved by a full matching, that its mandatory basin is small on every YES source, or that some endpoint matching with enough such roots can always be acquired. No universal NP inclusion or general fixed-gap solver follows.
