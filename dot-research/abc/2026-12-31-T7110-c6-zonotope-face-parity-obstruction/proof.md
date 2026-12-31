# C6: every genuinely zonotopal Minkowski face is automatically bichromatic

## Theorem

Let Q be an arbitrary real polytope and Z a zonotope in the same R^d, and write P=Q+Z. Merge all parallel zonotope generators (including opposite oriented duplicates, absorbing translations), so that
\[
 Z=z_0+\sum_{j=1}^r[0,g_j]
\]
has nonzero pairwise nonparallel directions. There is a single two-coloring of the actual vertices of P in which every nonempty face with nontrivial exposed Z-summand is bichromatic. In particular if every facet of P has a positive-dimensional Z-summand then
\[
                         \alpha(P)\ge\lceil |V(P)|/2\rceil.
\]
The same assertion applies simultaneously to all faces, not only those designated non-simplex. Thus eliminating simplex facets by ensuring a zonotope contributes a nontrivial face at every facet cannot achieve transversal ratio tending to one, regardless of how many segment directions or how asymmetric Q is.

A further statement for arbitrary Q,Z: let S be a facet-independent subset of vertices of Q, and weight each q by the number of actual vertices of P whose unique Q-summand is q. Then P has a facet-independent subset of size at least half the S-weight. This assertion assumes Q,P have the same full affine dimension, so a P facet with point Z-summand corresponds to a genuine Q facet. No converse about arbitrary Minkowski summands is implied.

## Unique vertex decomposition and colors

For any vertex v of P, choose a linear objective exposing v uniquely. Its maximizing face in P is the Minkowski sum of its maximizing Q face and its maximizing Z face, as follows directly by adding individual maximum values. Since the sum face is a singleton, each summand face is a singleton. Moreover every representation v=q+z must maximize both individual objectives (otherwise their sum would be strictly below the maximum), hence q,z are uniquely determined actual summand vertices. This proof also covers overlapping or repeated coordinates among nonvertices.

At a vertex z of Z, a generic exposing vector has nonzero dot product with each generator. Its unique maximizing sum chooses g_j exactly when that dot product is positive. The resulting binary sign representation of z is unique even if the full generator system is linearly dependent: any alternative binary representation would have strictly smaller objective because every summand choice must maximize its individual segment. Assign to v the parity of the number of chosen generators in its unique z. Changing z_0 or reversing one fixed generator flips all colors at most globally; such choices do not affect the conclusion.

## Every nontrivial exposed zonotope face supplies both parities

Fix a linear functional n exposing a face F of P. Write F=F_Q+F_Z with the corresponding maximizing summand faces. The Z-face is a fixed translation plus the sum of generators whose dot product with n is zero; all remaining summand endpoints are fixed. If F_Z is positive-dimensional, choose any of its actual edges. Its exposing functional within the span of F_Z has zero generators spanning exactly one dimension. Since parallel generators were merged, there is exactly one such generator, and the two edge endpoints differ in exactly that binary choice (all other sign choices agree). They have opposite parities.

For every vertex z of F_Z there exists an actual vertex of F having z as its Z-component. Indeed choose a linear functional u exposing z uniquely within F_Z. The strict finite inequalities defining this unique exposure are open in the ambient dual space. Perturb u inside this open region away from every equality hyperplane between two distinct vertices of F_Q. Then u exposes one vertex q of F_Q as well. Their sum q+z is the unique u maximizer in F, hence is a genuine vertex of F and of P. By the earlier uniqueness argument, its Z-component is the desired z. This applies to both opposite-parity endpoints of the chosen F_Z edge, even if the two exposed q's differ. Thus every such F contains a vertex of each color. In the point-Z-summand case F is merely the translation of its Q-summand and no such assertion is made.

For the weighted extension, restrict to vertices v whose q belongs to S, and choose the larger of the two parity classes in that restricted set. It cannot contain any full facet with nontrivial Z-summand by the bichromatic result. If F_Z is a singleton z, the vertices of F are precisely those of the corresponding facet F_Q translated by z. Since S does not contain all vertices of a Q facet, this restriction cannot contain all of F. The retained size is at least half the S-weight, as claimed.

## Limits

The theorem is for a zonotope summand and uses the binary sign representation of its vertices. A sum of arbitrary nonzonotopal auxiliary polytopes need not admit the same parity coloring. Nor does this exclude high transversal when many facets are translations of Q facets with point Z-summands. It is independent of dimension, position, simplicity, integrality and inscribability.
