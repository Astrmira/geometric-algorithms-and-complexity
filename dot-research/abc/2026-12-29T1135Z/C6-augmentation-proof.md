# Generic four-dimensional support-preserving augmentation obstruction via GM–MDS

This concerns C6's question of four-dimensional polytopes with no simplex facets and large transversal ratio. It gives a structural obstruction to the particular strategy of preserving a high-transversal family of tetrahedral support hyperplanes and adding comparatively few vertices. It is not a negative answer to the unrestricted existence question: sufficiently special nongeneric configurations, or constructions relying on newly created facets, are not excluded.

**Theorem.** Let Q be a generic inscribed simplicial four-polytope on n vertices. Select M of its tetrahedral facets and keep all original vertices extreme, with each selected facet hyperplane still a support of an enlarged four-polytope. If each selected support now contains a non-simplex facet, at least \(\lceil M/4\rceil\) distinct new vertices are necessary. Here generic is an explicit finite rank-genericity condition on the original vertex positions; it holds on an open dense subset of every strict simplicial inscribed realization class. The new vertices need not be inscribed.

If the selected original tetrahedral hypergraph has independence o(n), then M/n→∞. Consequently this support-preserving augmentation strategy necessarily introduces \(\omega(n)\) new vertices. The selected supports themselves then have a transversal of size at most n, so they cannot alone witness a high transversal ratio measured against the enlarged vertex count. The full enlarged polytope might still have a large transversal ratio owing to its other facets.

## 1. Generic rank of tetrahedral supporting normals: use of GM–MDS

For each vertex v write its homogeneous coordinate column \(a_v=(1,v)\in\mathbb R^5\). For a set F of four vertices define its homogeneous normal \(n_F\) by the nonzero alternating 4-minors of the four affine-coordinate rows. If the four vertices are affinely independent, the normal is nonzero and its kernel is their affine support hyperplane in homogeneous coordinates.

For any at most five distinct tetrahedral vertex sets \(F_1,\ldots,F_s\), the normals are generically linearly independent exactly when
\[
                    |I|+\left|\bigcap_{i\in I}F_i\right|\le5
               \qquad\text{for each nonempty } I\subseteq[s].
\]
Necessity is immediate: these normals annihilate all homogeneous columns common to their corresponding sets, and those columns are independent in a generic configuration, so their possible linear dimension is at most five minus the common count.

For sufficiency, we use the algebraic GM–MDS theorem of Lovett (MDS matrices over small fields: A proof of the GM-MDS conjecture, arXiv:1803.02523; independently Yildiz and Hassibi). Its degree-four case says that for sets S_i of four independent formal roots, at most five polynomials \(\prod_{j\in S_i}(z-t_j)\) are linearly independent over the rational function field of the t_j precisely when the displayed intersection condition holds. The case of fewer than five polynomials also follows by completing with disjoint new four-sets using fresh formal roots. This is a result about polynomial independence; the geometric application below does not depend on coding implementation.

To see that this theorem also proves the needed rank condition **on the inscribed configuration space**, use a rational trigonometric degree-two moment curve on the sphere of radius \(\sqrt2\) in R⁴:
\[
          v(u)=(\cos t,\sin t,\cos2t,\sin2t),\quad u=\tan(t/2).
\]
After homogeneous rescaling by \((1+u^2)^2\), its five coordinates are
\[
\begin{split}
 f_0&=1+2u^2+u^4,\qquad f_1=1-u^4,\qquad f_2=2u+2u^3,\\
 f_3&=1-6u^2+u^4,\qquad f_4=4u-4u^3 .
\end{split}
\]
These form a basis of the polynomials of degree at most four. The corresponding homogeneous normal of four distinct parameter vertices is therefore, in this fixed invertible coordinate basis, the coefficient vector of their monic four-root polynomial, up to a nonzero scalar. GM–MDS supplies a nonzero minor of the normals for every family satisfying the intersection condition. It follows that this minor, considered as a polynomial on the full sphere-coordinate configuration space, is not identically zero. Rescaling the sphere to unit radius is an invertible linear map and does not change this property.

The product of n spheres is a connected real analytic manifold. A nonzero real analytic restriction not identically zero cannot vanish on a nonempty open subset. Thus every such minor has a dense open nonvanishing set, and the simultaneous rank conditions for all finitely many families hold on a dense open set. A strict simplicial inscribed realization class is open within that product (its facet determinant sign inequalities are strict; general position may be imposed by sufficiently small perturbation). Therefore any strict simplicial inscribed class admits arbitrarily nearby realizations satisfying the stated generic normal rank conditions. The argument uses the special curve only to certify that the rank polynomial is nonzero, not to constrain the actual polytope to that curve.

## 2. Five selected supports and a new extreme vertex

A ridge triangle of a simplicial four-polytope belongs to exactly two facets. Any two different tetrahedral facets have at most three common vertices; any three have at most two common vertices. Hence every set of three distinct old facet normals satisfies the intersection criterion, and is independent.

Suppose a new extreme vertex z lies on five old tetrahedral supports \(F_1,\ldots,F_5\).

* If some four share an edge (or more), choose any three of those four. Their normals are independent, and they all annihilate the homogeneous span of the two edge vertices. Their common kernel is exactly that two-dimensional homogeneous span, so their common affine intersection is exactly the old edge's entire straight line. The new point would be collinear with its two original endpoints. Of three distinct collinear points at least one is not extreme in their convex hull, hence cannot be extreme in a larger convex hull containing them. This contradicts keeping every original vertex and the new vertex extreme.
* Otherwise every four-facet subfamily has common intersection size at most one, so its four normals are independent. If all five share an original vertex v, those four hyperplanes intersect in exactly v (a one-dimensional homogeneous kernel with nonzero first coordinate). Any new vertex on all five would coincide with that preserved old vertex, not be new.
* Otherwise the five share no common vertex. All intersection-condition inequalities for their subfamilies hold: singletons by size four, pairs and triples as above, four-facet subfamilies by the first case being absent, and all five by empty common vertex set. Hence their five homogeneous normals are independent and have no common affine point.

In every case a distinct new extreme vertex cannot lie on five old supports. Thus every new vertex belongs to at most four designated old support facets.

## 3. Counting the cost of preserving supports

Each old designated tetrahedral support originally contains exactly its four old vertices. In the enlarged polytope those same four remain extreme and the same hyperplane stays supporting; to make that facet non-simplex it must contain at least one distinct new vertex. Counting incidences with the M designated supports, and using the preceding at-most-four property of each new vertex, proves the \(\lceil M/4\rceil\) auxiliary-vertex lower bound.

If the selected M old facets have independence \(\alpha=o(n)\), then \(M/n\to\infty\). One elementary proof is independent random sampling of the old vertices with probability p: remove one vertex from each selected tetrahedron contained in the sample, leaving an independent set of expected size at least \(pn-Mp^4\). If M/n were bounded on a subsequence, a fixed sufficiently small positive p would give a positive independent fraction along that subsequence. This contradicts alpha/n→0. Therefore the auxiliary count dominates n, whereas choosing all n old vertices is always a transversal of the designated-support family. Its ratio goes to zero, not one. This refutes this specific preservation argument for generic old configurations, but does not assert the full enlarged facet family's ratio is small.

For a successful no-simplex construction in dimension four, this suggests the need to exploit intentional rank degeneracies of many support hyperplanes, or to redesign the large-transversal hypergraph so that new facets themselves provide the lower-bound constraints. A generic four-dimensional simplex-support skeleton with few auxiliary vertices is not sufficient.

## 4. Independent finite rank controls

The replay checks the rational trigonometric homogeneous basis and sphere equation exactly, tests the intersection condition and rank behavior on many small families of tetrahedral sets, and enumerates actual tetrahedral facets in a rationally parametrized cyclic sphere polytope. It independently checks the possible rank/intersection cases for every five selected facets there. The GM–MDS theorem supplies the generic assertion for arbitrary size; these finite tests are a control of the geometric use of that theorem.
The independent exact modular replay used prime 1,000,003, verified 201 rational sphere identities, 30,800 set-family rank patterns (29,155 independent certificates and 1,645 forced dependencies), and all 98,236 five-facet families of the n=7,8,9 rational cyclic examples (9,215 shared-edge, 4,240 shared-vertex and 84,781 empty-intersection cases). A full rank modulo that prime certifies full rational rank; the theoretical common-root rank obstruction handles dependence. No failures occurred.
