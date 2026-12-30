# Exactly one transversal facet over an old simplex facet

## General theorem

Let \(P=\operatorname{conv}\{u_1,\ldots,u_m\}\subset\mathbb R^d\) be a full-dimensional polytope whose listed sites are all distinct vertices. Let \(F=\operatorname{conv}\{u_1,\ldots,u_d\}\) be a simplicial facet: these \(d\) vertices are affinely independent, and no other old vertex belongs to \(F\). Replace each old vertex \(u_i\) by a nonempty finite cluster \(Q_i\subset B(u_i,\rho)\), without requiring equal cluster sizes, common displacement scales, common tangent directions, or sphere membership. Write \(P'=\operatorname{conv}\bigcup_i Q_i\).

There is a threshold \(\rho_0>0\), depending only on the old stock and \(F\), such that for every \(0<\rho<\rho_0\) there is **exactly one** facet of \(P'\) containing at least one member of each of \(Q_1,\ldots,Q_d\). It contains no member of other clusters. In particular if \(P'\) is simplicial, this facet is the unique transversal \((d-1)\)-simplex with one vertex from each of those \(d\) old parent clusters.

All claims are uniform in the number of descendants and the internal shapes of their clusters. The polytope \(P'\) is full-dimensional for sufficiently small \(\rho\), since one can take nearby representatives of a full-dimensional old simplex. The result remains true for inscribed replacements as a special case. It applies to any old simplex facet, even if other old facets are not simplicial.

## 1. Uniform projection and normal control

Let \(n\) be the old facet's outward unit spatial normal and \(h=n\cdot u_i\) for \(u_i\in F\). Every other old vertex has \(n\cdot u_j<h\), with a fixed positive minimum gap. Let \(H=\{x:n\cdot x=h\}\) be the supporting affine plane and \(\pi:\mathbb R^d\to H\) the orthogonal projection along \(n\). Fix the old facet barycenter \(q=d^{-1}\sum_{i=1}^d u_i\), in the relative interior of \(F\).

For all sufficiently small \(\rho\), every choice of \(p_i\in Q_i,\ 1\le i\le d\), has affinely independent projections \(\pi(p_i)\), and their projected simplex contains \(q\) in its relative interior. This follows by continuity of the nonzero affine minor and the positive barycentric coordinates of \(q\) at the old vertices; it is uniform over points within small fixed neighborhoods. Equivalently, the map whose matrix has the augmented projected coordinates as columns is nonsingular near its old matrix, and the barycentric solution retains every coefficient positive.

Any actual supporting hyperplane through such a choice of \(p_i\) has outward unit normal approaching \(n\) as \(\rho\to0\), uniformly over all choices and clusters. Indeed from any sequence of exceptions we could take a convergent subsequence of the unit normals. The limiting normal is perpendicular to all the independent old facet differences and hence equals either \(n\) or \(-n\). The negative direction is impossible: at least one old vertex \(u_j\) outside \(F\) has a strictly smaller height for \(n\), so any of its daughters would strictly violate the putative supporting inequality for \(-n\) in the limit. The old positive gap also excludes any additional cluster \(Q_j,\ j>d\), from these new supporting hyperplanes for sufficiently small \(\rho\). All such new facets thus have outward normals with positive dot product with \(n\).

## 2. At most one facet

A facet whose outward normal has positive dot product with \(n\) lies on the upper envelope of \(P'\) along the projection \(\pi\). More explicitly, each fiber \(\pi^{-1}(x)\) intersects the convex polytope in an interval or is empty. At every \(x\) in the facet's projection, the point of the facet above \(x\) is the unique maximum of the \(n\)-height on the fiber, because the facet's supporting inequality strictly bounds increases along \(n\).

A facet containing a representative from every \(Q_1,\ldots,Q_d\) has a full-dimensional projected simplex inside its projected face, with \(q\) in the simplex's relative interior. Thus \(q\) is interior to the facet's projection, and its fiber maximum belongs to the relative interior of that facet (the affine projection is invertible on its hyperplane). If there were two distinct such facets, both would contain this same unique upper point in their relative interiors, impossible for distinct faces of a polytope. This proves uniqueness, including when the new facet has additional vertices from the same \(d\) clusters.

## 3. Existence

For every sufficiently small \(\rho\), take the upper point \(p(q)\in P'\) at the fiber of \(q\). It exists because choosing one representative from each \(Q_i,\ i\le d\), gives a projected simplex containing \(q\), and its convex combination with that projection is in \(P'\). This combination's height differs from old \(h\) by at most \(\rho\). The entire \(P'\) has height at most \(h+\rho\), so \(p(q)\to q\) as \(\rho\to0\). The upper point belongs to some facet \(G\) of \(P'\).

Suppose for arbitrarily small \(\rho\) no facet contains a member from each of the \(d\) parent clusters of \(F\). Pass to a sequence of such refined stocks and choose a facet \(G\) at \(p(q)\) in each one. By Carathéodory's theorem in the \((d-1)\)-dimensional affine hyperplane of that facet, write \(p(q)\) as a convex combination of at most \(d\) of its actual vertices, padding with zero weights if needed. Pass to a subsequence on which the parent indices of these \(d\) points and the missing parent of \(F\) are fixed, and their nonnegative weights converge. Each point tends to its old parent, so the limit is
\[
q=\sum_{\ell=1}^d \alpha_\ell u_{j_\ell},\qquad \alpha_\ell\ge0,\quad\sum_\ell\alpha_\ell=1.
\]
The old supporting equation and its strict outside gaps force \(\alpha_\ell=0\) whenever \(u_{j_\ell}\notin F\). Since at least one old facet vertex is missing, this expresses \(q\) as a convex combination of a proper subset of the old simplex vertices, contradicting its strictly positive barycentric coordinates. This rules out every such sequence of failures and establishes uniform existence at sufficiently small \(\rho\). Combined with §1–2 it gives the theorem.

## 4. Consequence for multiscale C6 constructions

For a simplicial 4-polytope replaced by sufficiently small generic clusters, every new facet supported on four distinct parent clusters has a limiting old support facet (use compactness of unit normals and the four fixed old parents). Because the old hull is simplicial, those four parents are exactly the vertices of an old tetrahedral facet. The theorem gives exactly one new tetrahedral facet of that four-parent type per old tetrahedral facet. Therefore the number of four-distinct-parent facets cannot increase at all under arbitrarily fine cluster replacement. This conclusion is combinatorial-geometric and independent of the rank or rates of the daughter displacements.

It does **not** bound the number of new facets with only one, two or three distinct parents; those may provide the genuinely growing constraints. In particular the reciprocal pair-code construction, whose designated facets originally touched two parent clusters with 2+2 contacts, is compatible with this theorem at its first level. But after those four contacts become distinct physical old vertices, simply replacing each by a much finer cluster does not multiply the original strict reciprocal tetrahedra by transversal daughter choices. New constructions must instead exploit repeated contacts at smaller old faces (or a nonseparated scale).

The theorem also distinguishes the earlier external normal-rank mechanism: arbitrary new facets with outward normals close to a prescribed old facet normal, but with repeated contacts or fewer distinct parents, are not constrained by this projection uniqueness. Independent normal families can still impose joint daughter eligibility restrictions for that broader near-normal class.
