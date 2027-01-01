# C6: A random sparse rectangle-cycle target with polynomial independence suppression and independently stacked vertex links

## Main scope

A simple bipartite graph G has a natural 4-uniform hypergraph H_4(G): its labels are edges of G, and its marked sets are the four graph edges of every 4-cycle. Thus α(H_4(G)) is exactly ex(G,C₄), the maximum number of edges of a C₄-free subgraph. A geometric realization in which every such marked set is an actual strict tetrahedral facet of a four-polytope, or an actual ordinary Delaunay tetrahedron in dimension three, would give a possible route to C6.

The following theorem is entirely combinatorial. It proves that even quite strong individual local link constraints do not rule out polynomial independence suppression in this target. It does NOT construct a simultaneous geometric realization, a regular triangulation, a 3-manifold, or even a proper linear global tetrahedral embedding. Whether they exist is the remaining difficult geometric issue. The unrestricted stronger polynomial-independent-number objective of C6 in the main monograph is not claimed solved.

## 1. Dense rectangle target and a genuine local obstruction

For a bipartite G with row set A and column set B, fix a label e=(a,b). The link triples of H_4(G) at e correspond to a′∈N(b)\{a}, b′∈N(a)\{b}, with opposite corner (a′,b′) an edge of G. Each triple consists of labels (a′,b), (a,b′), and (a′,b′). Define the base link graph F_e to have disjoint vertex parts N(b)\{a} and N(a)\{b} (represented by the first two incident label types), and the base edge a′b′ iff (a′,b′)∈G. The actual link complex is F_e with a distinct new label h_(a′,b′) attached to each base link edge to form one triangle.

If H_4(G) were a subfamily of the tetrahedral facets of a simplicial four-polytope, every vertex link would be a subcomplex of a triangulated 2-sphere and F_e would have to be planar. The same necessary planarity holds for any proper straight tetrahedral embedding in R³ by intersecting the star of e with a sufficiently small sphere centered at its vertex. In particular for G=K_(r,s), r,s≥4, every F_e contains K₃,₃, impossible. This is a genuine obstruction to the tempting full bipartite rectangle target, whose independent number would otherwise have order at most N^(3/4) in the balanced case by the classical C₄ extremal estimate.

More generally, the bipartite planar edge bound gives |E(F_e)|≤2(d_G(a)+d_G(b)−2) (a deliberately safe bound including small or disconnected cases). Each C₄ contributes one base link edge at each of its four labels, so a necessary global count is
4|E(H_4(G))|≤2 Σ_(a,b)∈E(G)(d_G(a)+d_G(b)−2).
For G=K_(2,s) the obstruction is absent and the entire rectangle hypergraph is physically realizable: take 2s vertices of a cyclic four-polytope ordered as adjacent column atoms (a_j,b_j); every pair of distinct adjacent atoms has a strict tetrahedral facet, precisely the required rectangle.

## 2. Sparse graphs passing all these local checks with polynomial α

**Theorem.** For every fixed real ε∈(0,1/6), there are bipartite graphs G_m on two m-label sets with
N=|E(G_m)|=(1+o(1))m^(3/2−ε),
|E(H_4(G_m))|=(1+o(1))m^(2−4ε)/4,
α(H_4(G_m))=O(m^(4/3)(ln m)²)=N^(8/(9−6ε)+o(1)),
such that all F_e are forests. Every vertex link of H_4(G_m) is independently extendible, with the same existing labeled triangles retained, to a stacked simplicial 2-sphere using all other N−1 labels. Every edge link is a matching and every triangle is in at most one marked tetra. These are separate local extendibility constraints, not proof of a globally consistent boundary complex.

The exponent tends to 8/9 from above as ε decreases to zero.

### Random graph and deletion

Take the standard random bipartite graph on m+m labels with independent edge probability p=m^(−1/2−ε). Its edge count has mean μ=m²p and is (1+o(1))μ with high probability by elementary binomial concentration.

For each original root edge e=(a,b), count every simple 2ℓ-cycle in F_e, ℓ≥2, overcounting by ordered sequences of ℓ distinct a_i∈A\{a} and ℓ distinct b_i∈B\{b}. For any tuple the required distinct graph edges are root ab, the ℓ edges a_i b, ℓ edges a b_i, and 2ℓ cycle edges a_i b_i,a_(i+1) b_i (cyclic indices). Thus there are 2ℓ+2 labels in the base graph and 4ℓ+1 distinct required edges. The expected number of all rooted ordered cycle witnesses is at most
Σ_(ℓ=2)^(m−1) m^(2ℓ+2)p^(4ℓ+1)
= μ Σ_(ℓ=2)^(m−1)(m²p⁴)^ℓ
≤ μ m^(−8ε)/(1−m^(−4ε)) = o(μ).
Delete from the random graph every original root edge having any such cycle witness. The number removed has expectation o(μ), and is o(μ) with high probability by Markov's inequality (e.g. threshold μ m^(−4ε)). Every remaining edge's new F_e is a subgraph of its old base link graph, so it is a forest. Deletion cannot create new cycles. The remaining number of graph edges N is (1+o(1))μ.

### Independence bound using an established random Turán theorem

Use Robert Morris and David Saxton, *The number of C_{2ℓ}-free graphs*, arXiv:1309.2927v3 (11 November 2015), Thm 1.8, p. 6, https://arxiv.org/pdf/1309.2927, published Adv. Math. 298 (2016), 534–580. For ℓ=2 its first branch bounds ex(G(n,p),C₄) by O(n^(4/3)(ln n)²) with high probability when p≤n^(−1/3)(ln n)^4. This is exactly our range with n=2m (as checked from the primary theorem). Couple the random bipartite graph as the cross-edge subgraph of G(2m,p). The extremal C₄-free edge number can only decrease upon taking subgraphs or deleting the root edges above. Consequently, simultaneously with the deletion conclusion,
α(H_4(G_m))=ex(G_m,C₄)≤O(m^(4/3)(ln m)²).
Since N=(1+o(1))m^(3/2−ε), this gives the claimed exponent. No random graph hypothesis is imposed on an actual geometric realization, and the cited theorem is used only to produce an abstract sufficient target.

### Number of surviving marked cycles

Before deletion the expected number μ₄ of C₄ is binom(m,2)^2 p⁴=(1+o(1))m^(2−4ε)/4. It is concentrated by a direct second-moment count. Distinct indicators sharing no edge are independent. Ordered pairs of rectangles sharing one edge number O(m⁶) and require seven edges, and those sharing two adjacent edges number O(m⁵) and require six. Two distinct rectangles cannot share opposite edges because these specify the entire rectangle. Thus Var X₄≤μ₄+O(m⁶p⁷+m⁵p⁶), which is o(μ₄²) since μ₄→∞, m²p→∞ and m³p²→∞.

With high probability every vertex of the original bipartite graph has degree ≤2mp by binomial concentration and a union bound. Conditional on the full row a and column b incident edge sets (including the root), the base link F_e edges (opposite corners) are still independent Bernoulli(p); the conditioning fixes none of those edges. On the degree bound, its size is binomial on at most 4m²p² trials, and its expected edge count at most 4m²p³. Since m²p³=m^(1/2−3ε)→∞ polynomially, another Chernoff bound and union over ≤m² roots gives |E(F_e)|=O(m²p³) for every original root, with high probability. This is the maximum number of original C₄ containing any deleted graph edge. Deleting o(μ) graph edges therefore loses at most o(μ)O(m²p³)=o(m⁴p⁴)=o(μ₄) cycles. The surviving number has the stated asymptotic. All the required high-probability statements hold jointly.

## 3. Exact local extension geometry

Fix a remaining graph edge e. Its vertex link complex consists of a forest F_e with a uniquely labeled extra vertex on each base edge to form one triangle. In each tree component choose a root. Add the triangles of its base edges away from the root: each triangle meets the already added component in exactly one old vertex, and brings in two new vertices (the newly traversed base vertex and the edge's unique opposite-corner label). Thus it is a forest of triangular blocks glued only at vertices. This has an outerplanar drawing with every triangle a filled triangular face: draw all labels of each component on a circle, placing new triangles at an available boundary arc of the attachment vertex, with the new labels consecutive in that arc, avoiding prior chords. Put distinct components in separate circular arcs. Equivalently this inductively gives a noncrossing chord drawing with all vertices convex-position and each triangle unsplit. Isolated labels can be placed on unused boundary arcs.

Complete the cyclic polygon to a triangulation by adding noncrossing diagonals in its untriangulated faces. All old triangles persist because they are triangular faces of the chord decomposition. If fewer than three labels occur in the link, one can add unused labels before making the polygon (in fact nonempty triangular link already has at least three). Add a new apex joined to the entire boundary of the triangulated polygon. This is a stacked 2-sphere: any polygon triangulation has an ear-elimination order, and reversing that order starting from one triangle plus apex (tetrahedron boundary) successively stacks a vertex on the triangular face consisting of apex and the current boundary edge. The added ear triangle remains a face. Consequently the original prescribed link triangles lie in a stacked sphere boundary.

There are ample unused labels to choose the apex and fill the full remaining N−1-label vertex set. The actual link uses at most twice the number of base vertices, since the forest has ≤as many edges as vertices, so ≤4m labels. Here N grows faster than m. Add any additional unused labels by stacking repeatedly on an apex face rather than an old polygon triangle, preserving every marked triangle; each such operation leaves new apex faces available. This proves the asserted independent stacked extension for every vertex link on the full label set.

For a pair of distinct graph edge labels, two opposite (disjoint) edges determine at most one C₄, while two adjacent edges may belong to many C₄. In either case no two distinct C₄ share three graph edges (a three-edge path determines its closing edge). Consequently at a link of any hypergraph edge-pair, all link edges are disjoint (a matching). Any triangle is contained in at most one prescribed tetra. These satisfy the elementary edge-circle and ridge-degree requirements individually. They do not address global synchronization of local stacked sphere extensions or oriented-matroid realizability.

## 4. Strong proposed research target (explicitly conjectural)

A natural falsifiable geometric target is whether some sparse bipartite graphs of the above independent-suppression regime admit actual four-dimensional simplicial polytope realizations in which every C₄ rectangle of graph-edge labels is a tetrahedral facet (or actual finite Delaunay tetrahedron, a stronger concrete route). This is not implied by the local theorem. Even the intermediate existence of a proper straight tetrahedral embedding of all the C₄ sets in R³ would be meaningful; no general global embedding is asserted. The dense K4,4 obstruction shows the necessity of sparsity/topological compatibility. Direct product-parabola grid coordinates still have the adjacent/extreme row/column interval obstruction, so this target requires nontrivial geometry rather than a rectangular drawing. A proof of universal nonrealizability in this sparse regime would itself reveal a genuinely global geometric obstruction beyond independently planar/stacked vertex links.

## 5. Logarithmic-density sharpening and uniformly small local components

The same construction can take p=m^(−1/2)/(ln m), for m large. Then μ=m^(3/2)/(ln m), and m²p⁴=(ln m)^(−4) tends to zero. The expected root-cycle witness bound is μ O((ln m)^(−8)), so deletion still removes o(μ) graph edges. The first branch of Morris–Saxton still applies. The original cycle concentration proof is unchanged, and the uniform rooted link degree estimate holds because m²p³=m^(1/2)/(ln m)^3 tends to infinity polynomially up to logarithms. Thus
N=(1+o(1))m^(3/2)/(ln m),
α=O(m^(4/3)(ln m)²)=O(N^(8/9)(ln N)^(26/9)),
|E(H_4(G_m))|=Θ(N^(4/3)/(ln N)^(8/3)).
All individual stacked link extensions persist. In particular the limiting exponent 8/9 can be reached up to logarithmic factors, not just approached with fixed ε.

For a different strengthened local regime with fixed ε∈(0,1/6), choose a fixed integer k≥2 such that (2k+1)ε>1/2. In addition to root-cycle deletions, delete every original root e whose base link graph contains any tree of exactly k edges. There are only finitely many labeled shapes depending on k. Such a local tree has k+1 vertices, with one distinct root-spoke edge for each, and k opposite-corner link edges. Including the root edge gives k+3 original bipartite labels and 2k+2 required distinct graph edges. Its expected rooted witness count is at most O_k(m^(k+3)p^(2k+2))=O_k(m^(2−(2k+2)ε))=o(μ) by the condition on k. Thus all earlier asymptotic counts and independence bound survive. Every remaining base link graph is a forest with components having at most k−1 edges, because a tree of more edges contains a k-edge subtree. This is a genuinely bounded local triangular-block complexity option. For example ε>1/10 allows k=2, making each base link a matching; then the C₄ hypergraph is linear (distinct hyperedges share at most one label), since any root link has no shared base vertices or opposite-corner labels across its triangles. This still is an abstract target, not a geometric embedding.

The exact finite checker enumerates all bipartite 3×3 and 4×4 graphs, verifies the rooted-link/C₄ incidence identity, deletes every root with a cycle in its base link, checks all remaining base links forest and verifies triangle uniqueness / edge link matching. It also verifies all rectangle facets of K_(2,s) for s=2,…,10 by evaluating the exact supporting quartic on moment-curve labels; this small positive physical family is separate from the random sparse abstract theorem.
