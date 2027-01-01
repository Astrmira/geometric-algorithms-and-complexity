# C6: Degree-optimal linear tetrahedral facet families by slot matchings

## Theorem

There are sequences of genuine general-position integer 3D site stocks, and corresponding actual inscribed simplicial 4-polytopes, on N labeled vertices whose ordinary Delaunay tetrahedra (respectively actual 4-polytope facets) contain a selected family H of tetrahedra with all the following properties:
- H is 4-uniform and linear: any two distinct selected tetrahedra have at most one common label.
- H is Δ-regular with Δ→∞.
- Its independence number satisfies α(H)=O(N (ln Δ/Δ)^(1/3)), in particular α(H)/N→0.

Its selected tetrahedra are actual strict empty-sphere tetrahedra in R³, so any two physically intersect exactly in the convex hull of their common labels, which here is empty or one point. In the spherical version the selected tetrahedra are actual facets, not merely simplices of a boundary triangulation.

The degree rate is optimal up to absolute constants for abstract linear 4-uniform hypergraphs: the Duke–Lefmann–Rödl linear-uniform independence theorem, On uncrowded hypergraphs, Random Structures and Algorithms 6 (1995), DOI https://doi.org/10.1002/rsa.3240060208, gives α=Ω(N (ln Δ/Δ)^(1/3)) at average degree Δ→∞. Only the upper bound and physical realization here are new to this construction; the abstract lower bound is cited, not reproved.

The vertex relation in this construction is Δ=k−1 with even k→∞, N=k m^(k(k−1)/2), m=k² ceil(ln(2k)). Thus α(H)/N=O((ln ln N)^(1/2)/(ln N)^(1/6)). The purpose is the **linear selected family with degree-optimal sparsity**, not to improve the existing stronger upper bound for the full actual facet hypergraph as a function of N. We do not claim that the entire Delaunay complex or entire polytope facet family is linear, nor that H is the Hales–Jewett hypergraph.

## 1. Existing physical geometry, and the new subfamily

Use the main repository file
paper/geometric-transversals/chapters/13-facets.tex
(original read blob 16dfde671707baafad7dc14dd582bcc51d3dfbcb45e2a896954cfde719eddf8c), theorem thm:tetra in section A pair at each first divergence.

Its physical construction has a complete m-ary tree of height H₀=binom(k,2), with levels assigned the distinct unordered pairs ab of k site labels. Each leaf carries k labeled sites. Whenever two distinct leaves first separate at the level assigned ab, the union of their local ab pairs is a genuine tetrahedron with strict empty circumsphere. This is exactly the conclusion of the selecting-a-prescribed-pair, placing-a-tangent, and four-contacts-on-a-sphere portions of that theorem, with the common rational precision/general-position perturbation preserving all prescribed tetrahedra. Its stereographic map yields the corresponding actual inscribed 4-polytope facet at every such leaf pair. No arbitrary new hyperedge is added here. We take even k, so the author's m=k² ceil(ln(2k)) is even, and all original size/precision conditions are unchanged. Let M=m^H₀ be the leaf count and N=kM the site count.

For each pair-level node u, let L_u be the number of leaves in each of its m child subtrees, so the node has M_u=m L_u leaves. Arbitrarily fix one bijection of each child subtree's descendant leaves with slots 1,…,L_u; for example use the common suffix-digit order. Independently for each node u and each slot j, choose a uniformly random perfect matching on the m leaves in that slot (one from each child). For each matched pair retain the single actual tetrahedron consisting of their local ab pairs, where ab is the label pair assigned to u's level.

Every matched leaf pair belongs to different children of u, so its first divergence is exactly u. It is therefore supplied by the existing physical construction. Matching choices introduce no geometric perturbation or assumption.

Each leaf participates in exactly one matching for every pair level ab, since it has a unique node on that level and a unique slot within its child. Consequently each site (leaf, label a) participates in exactly k−1 selected hyperedges, one for every b≠a; these are distinct. The total edge count is binom(k,2)M/2=(k−1)N/4.

Linearity follows by examining the two-leaf supports of selected tetrahedra. If the same two leaves appeared in two hyperedges, their unique first divergence determines the unique assigned pair ab, hence the same hyperedge. If two hyperedges have just one shared leaf and were assigned the same pair ab, they would use the same matching of that leaf at its unique node and slot of the ab level, so they would be the same hyperedge. Thus distinct hyperedges with one shared leaf have different local pairs, intersecting in at most one label in that leaf. With no common leaves their intersection is empty. These cases prove linearity for every matching outcome, not just with high probability.

## 2. Probability bound for a fixed vertex selection

Fix any set S of site labels. Let s_i be the number chosen in leaf i. Its active local pairs are the unordered pairs of labels wholly chosen in that leaf, with total

R=Σ_(leaves i) binom(s_i,2).

For node u at pair level ab, call a descendant leaf active if its ab pair lies in S, and write r_u for the number of active leaves. In slot j write r_(u,j) for the number of active leaves from its m children. Then Σ_j r_(u,j)=r_u. Counting one relevant ancestor for every leaf-pair code gives Σ_u r_u=R. Also Σ_u M_u=H₀ M, because descendant leaf sets partition all leaves at each level.

In a uniform random perfect matching of m points, for s active points, the probability of no matched active-active pair is at most exp(−s(s−1)/(2m)). If s>m/2 it is zero. Otherwise sequentially reveal partners of active points. Conditional on avoiding active-active edges so far, after i active-inactive pairs have been exposed the matching on the remaining m−2i points is uniform. The next active point has s−i−1 active possible partners out of m−2i−1. Thus each success probability is 1−(s−i−1)/(m−2i−1). The product for i=0,…,s−1 is bounded using 1−x≤exp(−x) and denominator ≤m, giving the stated bound; s=0 causes no condition. This sequential dependence is fully accounted for.

For a fixed slot, a matched active-active pair would be a selected tetrahedron contained entirely in S. Matching choices across slots and nodes were independent, so the probability S contains no selected edge is a product over all these tests. For one node,
Σ_j r_(u,j)(r_(u,j)−1) ≥ r_u²/L_u−r_u
by Cauchy–Schwarz. Therefore

Pr(S independent) ≤ exp(−(1/2)Σ_u(r_u²/M_u−r_u/m))
                 ≤ exp(−R²/(2 H₀ M)+R/(2m)),

the last step by weighted Cauchy–Schwarz and the two totals above. This is valid even for an adversarial selection severely concentrated in child subtrees. No independence between the active sets themselves is presumed: they are deterministic after S is fixed.

## 3. Existence of a small-independence outcome

For sufficiently large even k put ε=(64 ln k/k)^(1/3), and s=ceil(εN). We have ε<1/2, εk≥2, s≤2εN, and ln(e/ε)≤ln k for all sufficiently large k. (In the last inequality it suffices that ε≥e/k.) For any fixed S of size s, the local pair count obeys

R=(Σ_i s_i²−s)/2 ≥ (s²/M−s)/2 ≥ s²/(4M) ≥ ε²k²M/4

by Cauchy–Schwarz and s≥2M. Also R≤H₀ M. Since 2H₀≤k² and m≥k², the probability estimate becomes

Pr(S independent) ≤ exp(−ε⁴ k² M/16+M/4)
                   = exp(−4 ε N ln k+M/4).

The number of subsets of size s is at most (eN/s)^s ≤ exp(2εN ln k). Union bounding all those subsets yields probability at most exp(−2εN ln k+M/4)<1 for sufficiently large k. Thus at least one matching outcome has no independent subset of size s; larger independent subsets would contain one of size s. This proves α(H)<s and the claimed upper bound.

Finally m=k² ceil ln(2k) gives ln N=(1+o(1))k² ln k, hence k=(1+o(1))sqrt(2 ln N/ln ln N). The displayed ε is O((ln ln N)^(1/2)/(ln N)^(1/6)). This gives the announced sequence of true linear geometric subfamilies with near-total transversal ratio. Their weak chromatic numbers are at least N/α(H) and therefore unbounded.

## 4. Interpretation

This disproves the natural but incorrect possible obstruction that geometric 4-uniform hypergraphs in R³ with pairwise tetrahedra meeting in at most one vertex must admit a constant independent fraction, or bounded weak chromatic number. In fact the selected tetrahedra here have the abstract optimal degree dependence for independence. It does not settle geometric realizability of all Hales–Jewett combinatorial lines: the particular regular linear family has a different incidence structure. Nor does it address the no-simplex-facet polytope question directly, since all selected facets are tetrahedra and unselected facets remain in the actual polytope.
