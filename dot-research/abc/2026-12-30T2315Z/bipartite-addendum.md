# Bipartite refinement of local nonstar-core compression

Assume the hypotheses of b5-local-nonstar-core-terminal-contact-compression-proof.md, and suppose the old demand of this component is a subgraph of a fixed bipartite graph with a old contact labels in one part and b in the other, where a,b>=2 and l=a+b. Then the local replacement, retaining all external physical wires and old vertices exactly as in that proof, can be achieved with at most

    (l-2) min(a,b)

paid pairs.

This is obtained by the following two independent refinements of the same paired SCC/equal-A-or-B contraction and sign-block restoration. No ordinary directed-planar minor theorem is needed.

1. Each retained productive literal u has its old predecessor set A(u) entirely in one of the two fixed old parts, and A(bar u)=B(u) entirely in the other: both nonempty and their complete product is an actual demand biclique, so mixing sides in either set would create a demanded same-side pair. This property still holds after safe paired contractions, because the induced old demand stays unchanged and all literal predecessor/successor sets stay nonstar. Give each actual pole its type (the old bipartition side containing A(u)); give an actual old positive pole its own old part type. Every physical wire joins opposite types: the arc from its actual endpoint u to the formal complementary literal of its other endpoint v implies A(u) subseteq A(bar v), so they have the same predecessor type, and the physical endpoint v has the opposite type. The argument also applies to an old attachment (old positive predecessor is its own singleton; the other side is productive). Thus each literal arc preserves *literal* type (it ends at the opposite of the other actual pole). Along any directed path, A remains in one fixed old part and B in the other. At hidden visits, both sets have cardinality at least two, A strictly grows and B strictly shrinks along consecutive hidden arcs. Consequently there can be at most min(a,b)-1 hidden visits along any one path, rather than l-3.

2. The temporarily matching-contracted reduced physical graph has no triangular facial walk. As in the preceding proof, every face has at least two breaks, and a triangular face with exactly two breaks would give a redundant wire, excluded after reduction. A triangle with three breaks uses the same actual sign at each corner, hence the same type at that corner, while every one of its three edges joins opposite types. Traversing the triangle would flip type three times and return to its original type, impossible. There are no length-one/two faces in a connected hidden-containing reduced component by the same simplicity/bridge argument already proved. Thus T=0 in the preceding Euler inequality:
    
    sum_old deg(v) + sum_hidden (deg(v)-4) <= 4l-8.

The paired degree path decomposition therefore has at most 4l-8 directed paths, with each paid coordinate contributing at least four hidden visits across its two literals. The improved path-length count gives

    4h <= (4l-8)(min(a,b)-1),
    h <= (l-2)(min(a,b)-1).

The sign-corner Euler identity is unchanged; disk equality splitting requires at most l-2 additional paid pairs. Thus the final total is at most (l-2)min(a,b).

If the reduction splits the original component into several hidden-containing components, their contact sets are disjoint with part sizes a_i,b_i and l_i=a_i+b_i. Then min(a_i,b_i)<=min(a,b) and sum_i(l_i-2)<=l-2. Summation preserves the same bound.

This yields an explicit asymmetric contact bound: a nonstar physical component within a K_{2,r}-type demand block can be locally compressed using at most 2(l-2) paid pairs, regardless of external rotations. In balanced bipartite blocks the coefficient is asymptotically l²/2, improving the arbitrary signed nonstar contact bound (3l-7)(l-2)/2. This is an upper bound on feasible local replacement cost, not an optimality theorem for every bipartite block or an unrestricted general algorithm claim.
