# H54: the maximum twelve-set has exactly 32 missing pairs

Work with sixteen distinct sites, threshold-three bounded open balls, minimum strong net twelve, and H the graph of missing two-site traces. Assume H has exactly 54 edges. The [lower](../c5-h54-floor32/README.md) and [upper](../c5-h54-cap33/README.md) twelve-set bounds imply the maximum number E of H edges on twelve sites is 32 or 33. By the [bare-petal exclusion](../c5-h54-bare/README.md), there is at most one four-clique anywhere. We include both the unique-clique and clique-free cases. No assumption is made about whether the maximum twelve-set contains a clique.

## Enumerate twelve-set candidates

Use the same eight-shell generator, induced safe filter, seven/eight-set tests and exact isomorphism rejection as in the upper-bound proof, except for rejecting a second four-clique. The one-clique eight-site whitelist remains the wider seven indices 6,13,15,18,20,26,28. Repeated minimum-degree deletion from at least 32 edges leaves at least 27,23,19,15 on 11,10,9,8 sites, respectively, by m−floor(2m/n). At 15 edges a densest four has at least four by averaging; the same two-contact exchange applies. Restore every possible minimum-degree site at each stage and cap at 17,21 on eight,nine sites and 33 overall. This generates 382,593 and 18,328 candidates for E=32,33. We have not assumed that each candidate can be globally maximal in a realization.

## Complete a maximal twelve-set R

As in the upper-bound proof, order the other four vertices by decreasing (d, mask) into R. If x is one of these vertices and y belongs to R then d≤deg_R(y)+[xy], by maximality. Summing yields 11d≤2E. In particular d≤5 for E=32 and d≤6 for E=33. For each incoming vertex try every eligible mask, allowing repetitions, and every subset of earlier exterior links. At depth i, with next contact degree d, the remaining demand cannot exceed

    (4−i)d + 6 − choose(i,2).

Use this also after committing a row with the current d as an upper bound for subsequent rows. Require 54 edges at the end, safe on prefixes, and at most one four-clique. Check all twelve-site subsets on each extension: on a k-site prefix it suffices to delete k−12 earlier sites in every possible way, since the sets omitting the new vertex have already been checked. To subtract the number of edges touched by a deletion mask count each removed vertex's neighbors except those yet to be removed; this counts each incident edge exactly once. The E=33 extension uses just these rules.

## Forced completions and linking

Deduplicate the resulting labeled graphs only upon finding an explicit adjacency-preserving bijection. Use the same forced-completion fixed point as in the [cap of 33](../c5-h54-cap33/README.md), including all reciprocal diagonals and singleton paths in uncovered five-sets. For the [linking test](../c5-h55-linking-cap/README.md) enlarge the mandatory triple family T by every such inferred exact path. The proof there uses only exactness, so each enlarged triangle has linking number zero with any cycle of G edges and edges from mandatory triples disjoint from that triangle. No arbitrary G triangle is assumed exact.

The binary elimination uses a common variable for each unordered pair of disjoint edges, at most 3·choose(16,4)=5460, and at most 13·choose(16,3)=7280 potential variables. Position zero stores the constant. Each row introduces at most five variables and the 12,800-bit buffer covers the full system. Every pivot only has bits at or below its leading position; reducing down to the nonzero constant rejects. As a control, the non-enlarged mode is compared with the original Python implementation on prior positive-link charts and on negative controls. Recheck the seven/eight caps on any remaining graph.

## Result and replay

Run `sh replay.sh` with sibling packets in place. COUNTS.txt records agreement controls (tested, feasible), then order, edge count, attempted minimum-degree extensions before safe (zero at seeds), nonisomorphic count and retained count. The E line gives processed seeds, depth visits and the labeled full-graph output. The last line gives labeled, nonisomorphic, closure-consistent, linking-consistent, further cap-consistent and an unused zero.

No graph in E=33 survives linking. Thus any H54 realization must have E=32. This packet does not test the E=32 exteriors.
