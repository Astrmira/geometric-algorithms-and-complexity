# Surface-genus barrier for simultaneous C7 ball traces

For the 135 labelled sites and 621 prescribed triples of the R(3,4,3) roster, let G be any simple graph on those labels such that every realized triple induces a connected subgraph. If G embeds in an orientable surface of genus g, the number of realized triples is at most
```
floor((2054 + 16 g + 10 min(g,9))/4).
```
For embedding in any connected closed surface of Euler genus γ (twice the genus in the orientable case), another bound is
```
floor((2054 + 8 γ + 10 min(γ,9))/4).
```
One can take the minimum with 621. This forces **orientable genus at least six and Euler genus at least nine** for a support graph connecting 550 prescribed triple traces. It sharpens a planar obstruction to a quantitative topological requirement. It does not bound unrestricted 3D realizability by 549 or construct 551.

## The same incidence certificate with two paid topology terms

Reuse the integer-quarter multipliers of the [planar common-graph certificate](../c7-global-planar-cosphere/README.md). Its row balance is entirely combinatorial and does not change. Two parts of its right-hand side do change:

1. For a simple bipartite graph of order 135 embedded in Euler genus γ, the Euler face bound is 2·135−4+2γ. To justify this for disconnected or noncellular embeddings, independently cap each connected component's regular neighborhood and apply the cellular face bound on the capped surface. A component of order ≥3 is bipartite and its face walks have even length at least four; the only immediate backtrack digon component has order two. Order one/two contributes at most zero/one edge. Summing gives the same bound if there is a component of order ≥3; if not, the inequality follows from the matching bound. The sum of Euler genera of the component neighborhoods after capping is at most γ, as proved below. In orientable genus g this increases each of the two bipartite budgets by 4g; in Euler genus γ it increases each by 2γ. Both budgets have weight two in quarters, for respective increases 16g and 8γ.
2. In each fixed skipped-layer family k∈{0,1,2}, the nine designated drawn subdivisions of K3,3 are **vertex disjoint**: their word-coordinate fibers disjointly partition the 27 words in the three relevant layers. Each incomplete subdivision still contributes at most 11 edges. Every complete one contributes at most 12 edges and its regular neighborhood capped to a closed surface is nonplanar; it therefore costs at least one orientable handle or one Euler-genus unit. Since the nine neighborhoods can be chosen disjoint, their total genus cannot exceed the budget of the ambient surface. Hence the family sum is at most 9·11+min(g,9) or 9·11+min(γ,9), respectively. Across the three families use the original family weights 4,2,4; do not assume disjointness between the families. This increases the RHS by 10 min(g,9) or 10 min(γ,9).

For completeness, let S be the ambient connected closed surface, and take pairwise disjoint compact connected regular neighborhoods of the relevant embedded graphs. Collect these neighborhoods and all connected components of their complement with boundary, cap all of their boundary curves, and write their Euler genera as γ_i. If there are v pieces and e seam circles, then χ(S)=2v−Σγ_i−2e, since gluing circles has no Euler characteristic. The gluing multigraph is connected, so γ(S)=Σγ_i+2(e−v+1)≥Σγ_i. In an orientable surface all capped pieces are orientable and division by two gives the analogous handle bound. This supplies the additivity inequality used in both cases without a cellular assumption on the original embedding.

Discard edges not belonging to a prescribed triple as in the planar proof. The per-triple coefficients remain exactly four and the edge coefficients remain nonnegative. Substituting the two changed RHS bounds proves the result.

## Geometric implication

For arbitrary 3D points in general position the ordinary Delaunay graph connects every strict ball trace, not just planar disk traces: along the segment from an inside site to the ball center, every nearest Voronoi owner lies inside by the triangle inequality, and successive owners are Delaunay neighbors. Perturb the ball center inside its strict feasible region to avoid codimension-two Voronoi transitions; any degeneracy of the points can instead be avoided by a sufficiently small generic 3D perturbation preserving all finite witness balls. Thus the Delaunay graph of *every such generic perturbed realization* of 550 triples has these genus lower bounds. The genus statement also holds for any other single graph that connects the realized triples.

Replay `python -B check.py /path/to/c7-global-planar-cosphere`, using the previously published word roster and exact planar verifier; it verifies disjointness and the new arithmetic without a surface solver.
