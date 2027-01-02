# Exact path budget for mandatory-root critical-edge vertex covers

This is the more flexible numerical reduction following critical-source-ports-and-monotone-row-implications.md. It permits deleting two records in some rank rows and none in others. Feasibility of the resulting global budget is not claimed yet.

Keep its zero-slack K=b+2 sector, no-high-fullheight assumption, actual critical-source/eligible-port bipartite graph, and actual rank labels A_r=(r,0) and P_r=(r,1). Left critical vertices lie in low rows r=0,...,b. Right ports lie in rows s=1,...,b+1, possibly including the high port P_(b+1). The first label A_0 is forced deleted.

Force also every actual mixed-root label of Bheight b-1 with some C successor in the full original stock. All these labels lie in low rows, with incoming second height zero or one; there is at most one such root per low row by genuine equal-cap-rank L-edge prepend and strict decreasing actual Bheights. Let F denote the union of the first label and these roots. The first may itself be mixed, so count it only once; hence F has at most one label per low row.

Remove from the bipartite graph all forced-deleted vertices and their incident edges, and call the remaining graph G. Deleting any vertex cover of G in addition to F hits every original maximal ordinary cap and full Bcap by their first edge, while all original mixed rotated b-cups are hit at their roots by F. By Konig's bipartite cover theorem, the minimum number of extra labels for this precise sufficient hitting scheme is the maximum matching number nu(G). Therefore the desired deletion budget for this scheme is exactly

    nu(G) <= b+1-|F|.                                     (1)

If it holds, the remaining stock has ordinary cap maximum K-1 and rotated cup bound b-1, with other cup bounds inherited. Its cardinality remains strictly above the reduced central binomial target if the original stock was overfull.

## 1. Exact matching component ledger

Take any matching M in G. Map every matched edge A_r->P_s to a directed edge r->s on row indices r,s. Every index has at most one incoming matched edge (its unique P slot), and at most one outgoing (its unique A slot). Thus the graph on used row indices is a disjoint union of directed cycles (including loops) and directed paths. A matched edge may use a high right index b+1, but no matched edge originates there under the no-high-fullheight class. Include unused low rows as isolated indices for counting.

Let a low row be free if it contains no member of F. There are exactly b+1-|F| free low rows. The high right row is unavailable for this free-row budget. A row with a forced A slot cannot start a matched edge, so can occur only at the terminal end of a nontrivial path; a row with a forced P slot cannot end a matched edge, so can occur only at its initial end. The first forced A_0 row has no P slot and is isolated. The high row can occur only as a terminal end. No forced row or high row appears internally on a path or in a cycle.

For a nontrivial path with k directed edges there are k+1 distinct row indices. Its difference

    matched-edge count minus used-free-low-row count

is exactly (# of its two endpoints that are nonfree, counting the high row as nonfree) minus one. Hence:
* a path starting in a forced P row and ending in a forced A row or the high row contributes +1;
* a path with just one such endpoint contributes 0;
* a path with two free endpoints contributes -1.

A cycle contributes zero (all its row indices are free), and an unused isolated free row contributes -1. Other unused indices contribute zero. This holds regardless of the presence/absence of unused T0/T1 slots in the original stock.

Consequently inequality (1) is equivalent to the following exact condition for a maximum matching, and holds if the condition can be proved for every matching:

    number of directed both-nonfree-end paths
       <= number of directed both-free-end paths + number of unused free rows.

This is the correct deficiency ledger: a both-nonfree-end path need not be intrinsically impossible. It creates just one extra matching unit which another free-path/unused-row slack may compensate. In particular artificially forcing the high T1 slot kept and prohibiting all such paths was a stronger scheme than necessary.

## 2. Monotone real neighborhood structure in the row order

Recall from the threshold theorem: the actual critical roots are ordered in x by their increasing r records; eligible ports are ordered in x by their increasing s incoming first heights (all second heights one). Every source's eligible neighbors form an interval of this port order, and every port's neighboring roots form a suffix among the roots preceding it.

These facts give two useful exact restrictions. First, among sources with nonempty neighbor sets, the maximum neighboring port index is nondecreasing in source order. For roots u<v, take the earlier root's last neighboring port p. If p occurs after v, strict threshold nesting forces v->p as well. Otherwise all neighbors of v follow v and hence follow p. Either gives the inequality. This remains valid on every filtered induced subgraph (in particular after removing forced vertices).

Second, suppose two rows r<s have both their critical A slots and eligible P slots, and consider their actual intervals [A_r,P_r] and [A_s,P_s] in x. Each A_i precedes its own P_i by strict ideal containment, and A_i->P_i is a genuine threshold edge if A_i is nonfirst, since the singleton second-column incoming difference supports an incoming cup2. Because both families have increasing x rank, if the intervals overlap, so that A_s occurs before P_r, threshold nesting forces the actual backward edge A_s->P_r. The forward edge A_r->P_s is not automatic; it depends on the port's position relative to the earlier threshold. If the intervals are disjoint in that order then no backward edge is possible.

If a forward edge goes from a fullheight root into a mandatory A-type mixed root row (whose P port must be K-only), the previously proved lower-cup argument shows a backward edge of that same prescribed type is impossible when the target mixed source precedes the fullheight root. Thus the graph's real geometric restrictions are richer than arbitrary row implications, even though no complete coverage inequality is asserted here.

## 3. Why full budget feasibility remains nontrivial

A matching path starting in a mandatory P row and ending at a high port can exist in a true valid sector, as independently found by the root on a six-label sharp stock: strict one-slot-per-low-row choices with the high slot artificially forbidden can fail. The high endpoint should instead be charged as one nonfree endpoint in the ledger above, allowing deletion of that port when elsewhere a free row is unused or a both-free path supplies slack.

The present matching formulation also allows deleting both slots in some rows, as long as actual total cost satisfies (1); a feasible monotone row assignment is not required. The real threshold-line and mixed-root restrictions may provide a proof that nonfree-end matching paths are compensated, but no such full proof is supplied in this note. In particular finite absence of matching-budget counterexamples does not establish (1) for all genuine stocks. This keeps the numerical zero-slack residual sharply stated and distinguishes it from the invalid unconditional stronger row-assignment claim.
