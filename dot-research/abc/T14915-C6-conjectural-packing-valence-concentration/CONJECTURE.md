# Conjecture: the four-dimensional pair-packing exponent and a high-valence concentration law

The new actual inscribed four-thirds construction gives a natural conjecture with much broader consequences than its two-group architecture. It is NOT proven.

For a simplicial four-polytope P, let nu_2(P) be the maximum number of facets any two of which share at most one vertex. Let tau_2(P) be the minimum number of ordinary vertex pairs that collectively hit every facet, meaning each facet contains at least one of the chosen pairs. Define these quantities also for genuine three-dimensional ordinary Delaunay tetra families. The unrestricted abstract inequality
nu_2 ≤ tau_2 ≤ 6 nu_2
is immediate: a pair-disjoint facet family requires a distinct hitting pair per member, while taking all six pairs of each facet in a maximal pair-disjoint family hits every facet. This is a packing-cover equivalence independent of geometry.

## Sharp exponent conjecture (unproved)

For every genuine simplicial 4-polytope on N vertices,
nu_2(P)=O(N^(4/3)),
equivalently tau_2(P)=O(N^(4/3)).
The same should hold for actual ordinary Euclidean Delaunay tetra in R³. It would be sharp even for rational generic inscribed stocks by the explicit analytic construction c6-inscribed-linear-tetra-power-four-thirds, which has Omega(N^(4/3)) on every large N. It is possible the true general (or even inscribed) exponent is higher; this is a genuinely open conjecture, not a consequence of the typed architecture entropy bound. The d=4 eventual upper would not by itself improve the basic N^(2/3) facet-independent-set lower beyond order, and does not settle the original C6 sublinear independence question.

## Why this would be a deep geometric concentration law

For every actual polytope define edge valence D(e) as the number of tetra facets containing that edge, or equivalently the number of vertices of its dual polygon. Let F_low(T) be the facets all six of whose edges have valence at most T. A greedy pair-disjoint extraction among these facets loses at most 6T of them per chosen facet (each of its six edges can occur in at most T original facets). Therefore |F_low(T)|≤6T nu_2(P). If the conjectured exponent were true, then any four-polytope with Theta(N²) facets, in particular every neighborly actual four-polytope, would have for every fixed epsilon>0:
all but O(N^(2-epsilon)) of its facets contain an edge with valence at least N^(2/3-epsilon).
Thus quadratically many actual tetra would necessarily concentrate through very long dual polygons, despite their average edge valence remaining bounded: for a simplicial four-polytope f_3=f_1-f_0, so sum_e D(e)=6f_3≤6f_1. This would be a surprising concentration of the FACET incidence mass rather than the edge count.

A decisive falsifying mechanism would be an infinite genuine neighborly inscribed family with a positive fraction of its quadratic number of facets having all edge valences N^(2/3-delta), for any fixed delta>0. Greedy extraction would immediately produce Omega(N^(4/3+delta)) pair-disjoint actual facets, breaking the conjecture. In particular it is not enough to have one huge-valence or one low-valence edge, or many low-valence edges that are each accompanied by high-valence edges within every tetra. The requisite obstruction or construction concerns the correlation of the six valences throughout actual facets. Strongly balanced actual neighborly polytopes, if they exist, may therefore be a completely different counter-mechanism from our two-parent spherical geometry.

There is also an unconditional converse-side quantitative fact in the current lower construction. If a linearly selected family has f≥c N^(4/3), then with T a sufficiently large constant times N^(2/3) it has at least f/2 members whose all six edge valences in the full polytope are at most T. Indeed by the usual simplicial four-polytope f_3≤binom(N,2), the number of edges of valence >T is at most 6 f_3/T≤3 N²/T, and each such edge belongs to at most one selected facet by linearity. This certifies that the new actual lower survives an order-N^(2/3) threshold on all six true valences for a positive fraction of its selected facets. It does not upper bound valences elsewhere.

## Mechanisms and limitations

- The preceding construction establishes exact exponent 4/3 inside a natural typed disjoint two-group architecture by the entropy inequality N≥4 f^(3/4). Strict first-order all-distinct-parent port refinement around an old edge is much more restrictive (planar dual winner overlay); our new spherical two-parent higher-order construction evades it. A proof of the conjecture would have to explain why other geometric mechanisms cannot accumulate more than the four-thirds order; neither of the two scoped upper arguments suffices.
- In an arbitrary linear 4-uniform hypergraph on N labels, f can be Theta(N²) (designs), while arbitrary geometrically proper simplicial tetra are more constrained. Random linear designs of quadratic density are not automatically realizable as faces of actual convex polytopes. A genuine geometric counterexample would reveal a new incidence structure.
- The finite-field grid companion achieves Theta(N^(7/6)) selected tetra of Berge girth six on actual inscribed/Delaunay stocks. Its sharper within-grid rectangle-free upper follows from K_{2,2}-freeness. This suggests possible connections with geometric extremal incidence laws (not an asserted derivation of the four-thirds conjecture).
- A broad dimension-dependent exponent is not proposed as fact here. The straightforward extension of the two-plane code to three or more orthogonal planes fails linearity when two facets share multiple groups and differ only in one of the code digits. Additional geometric/combinatorial structure would be needed.

The conjecture is intentionally distinct from the original Dobbins–Lee ratio-one question: it concerns the exact cost of every method that substitutes ordinary pairs for tetra constraints, and the global valence concentration of actual four-polytopes. A proof or a counterexample would give structural insight even if the full weak chromatic/transversal extremum remained open.
