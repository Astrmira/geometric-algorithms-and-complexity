# Conjecture: The geometric Ramsey product law for complementary 3D regular triangulations

**Unproved, separately proposed.** This is not a summary of a residual lemma and not a claim about the independence number of the full tetrahedral facet hypergraph.

Let P be a full-dimensional simplicial affine-GP convex 4-polytope on N vertices, and let w be a projection direction such that orthogonal projection to w-perp maps its vertices to N distinct exposed vertices of a full 3-dimensional polytope Q. The direction may additionally be chosen generic so no original facet normal has w component zero. Define G_+ and G_- on the same labels: an edge belongs to G_+ (respectively G_-) if some strict two-vertex minimum-support normal of P has positive (respectively negative) w component. Equivalently these are the one-skeleton graphs of the lower and upper regular tetrahedralizations of Q induced by the lifting of Q to P (interchanging the naming of the two signs if desired).

## Proposed law

There is a universal c>0 such that
    α(G_+) α(G_-) ≥ c N
for every such P,w.

The exponent 1 is the important assertion; the exact optimal constant, if any, is not proposed here. The same conjecture restricted to inscribed 4-polytopes would already be significant.

## Why the question is deep, and sharp evidence without claiming proof

The two tetrahedralizations are constrained by a common actual lifting and a common 3D convex boundary, not two arbitrary graphs. Their shared edge graph is exactly the skeleton of Q: an edge strictly exposed from both signs has a positive combination of its two exposing normals in w-perp, hence is a true projected edge; conversely a projected exposed edge admits sufficiently small perturbations in both normal signs, adjusting to remain equal on its two actual labels. Distinct projected vertices and strictness are needed here. The one-sided graphs themselves may be dense. Pure graph-theoretic planar intersection alone does NOT imply the conjecture: complementary random edge graphs can have both independent numbers logarithmic.

The crossed inscribed sphere construction of the preceding packet supplies N=mk with α(G_+)≤m, α(G_-)≤k, hence product ≤N, and with m=k it makes both independent numbers ≤sqrt(N). Therefore if the proposed law is true, the exponent is sharp, not a cosmetic bound. This is a genuine threshold phenomenon specific to four ambient dimensions: in dimension three, projection to a convex polygon gives two planar triangulation graphs, so each independent number is Ω(N) and the product Ω(N²). In ambient dimension at least five, the common projected (d−1)-polytope may itself be neighborly, making both pair graphs complete. The four-dimensional problem is a geometric Ramsey question at the exact transition.

An actual supporting conditional observation: if G_+ has a vertex partition into p cliques and G_- into q cliques, then intersections of the two partitions have sizes n_ij. Each such intersection induces a clique of common edges. Consequently, since their common edge graph is planar,
    sum_ij binom(n_ij,2) ≤ 3N−6,
    sum_ij binom(n_ij,2) ≥ N²/(2pq)−N/2,
and pq≥N/7 (with the exact slightly stronger denominator 7N−12 for N≥3). Thus merely crossing two clique partitions cannot improve the square-root scale. This does not imply the conjecture for independent numbers: a graph can have small independent number and large clique partition number.

## Potential consequences and meaningful falsifiers

A proof would impose a universal quantitative constraint on any approach to the original C6 polynomial facet-independence question that attempts to distribute extremely dense pair palettes between opposite macro partner directions. It would unify the actual radial exchange crossed construction, 3D regular triangulation topology, and combinatorial Ramsey bounds. It would not by itself settle all C6 facet hypergraphs or all nonconic macro architectures.

A counterexample sequence with α(G_+)α(G_-)=o(N), especially with both α≤N^{1/2−δ}, would be equally valuable: it would exhibit truly more intricate complementary pair palettes than any crossed clique grid, providing a possible ingredient for polynomial suppression of actual tetrahedral independence. The difficult natural falsifier is a sequence of genuine full-vertex convex 3D stocks with two complementary regular triangulations from the same real lifting, both having no large independent set. Abstract arbitrary two-color edge lists, unrelated triangulations, or raw nonvertices would not count. No proof or such asymptotic counterexample is presently supplied.
