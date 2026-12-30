# Exact tetrahedral facet identity for a tangent row

Let P be a full ordinary four-dimensional tangent row with k vertices and f1 edges as in proof.md. Write T for its tetrahedral facets, Pcal for its nontriangular polygon two-faces, with q_G=|G|, and let Ccal denote its nontetrahedral cyclic three-facets (including the pole cases in the previously proved complete row facet classification), with s_F=|F|. Then

    T = f1-k - sum_{F in Ccal}(s_F-3) - sum_{G in Pcal}(q_G-1).       (2)

This exact identity is independent of the long-base hypothesis. In particular if C is the total number of nonedge vertex pairs,

    T >= binom(k,2)-k-3C.                                             (3)

Thus a row with no tetrahedral facets has at most (2/3)binom(k,2)+k/3 edges; a near-neighborly row has quadratically many tetrahedral facets. There is also a complementary sparse-row lower bound

    T >= 3k-f1-(5/3)D,      D=sum_{G in Pcal}(q_G-3).                  (4)

All these are statements internal to the genuine four-dimensional row, not assertions that its tetrahedral facets extend to simplex facets of the ambient five-polytope.

## Proof of the exact identity

Use the previous complete classification: a row three-facet is cyclic 3D or a pyramid over one polygon. Each nontriangular row polygon two-face belongs to exactly two pyramid facets having it as their unique nontriangular base. All cyclic 3D facets have exclusively triangular two-faces. Tetrahedra may be included in either type but count them separately.

Triangulate the boundary of P consistently without any new vertices, as follows. A cyclic 3D facet with s vertices can be coned from its first extreme label over the s-3 triangular faces not containing that vertex, using the (possibly pole-rotated) cyclic order. This gives exactly s-3 tetrahedra and adds no new edges, because the extreme vertex is adjacent to every other cyclic-facet vertex. This cone triangulation is valid for the convex actual facet and preserves all its triangular boundary faces. For every nontriangular polygon G choose one fixed triangulation of it with its existing q_G vertices; its two adjacent pyramid facets both cone this same triangulation from their own apex. Each such pyramid divides into q_G-2 tetrahedra. There are no new edges in either pyramid except the q_G-3 polygon diagonals, because the apex is already adjacent to every base vertex. Every preexisting tetrahedral facet is left alone.

The triangulations agree on each common two-face: either it was an actual triangle, unchanged, or one of the polygon bases with its prescribed shared triangulation. Their union is therefore a simplicial triangulation of the boundary 3-sphere of P. Its edge count is f1+D: every added polygon diagonal is a genuine original nonedge, and different polygon two-faces cannot share a diagonal (the smallest original face containing its endpoints would have to be both polygons).

For any simplicial 3-sphere on k vertices, the Euler relation and double count of triangle/tetrahedron incidences give the number of tetrahedra equal to its edge count minus k. Here that is f1+D-k. On the other hand the explicit facet triangulations give

    T + sum_{F in Ccal}(s_F-3) + 2 sum_{G in Pcal}(q_G-2).

Equating and inserting D gives (2).

## The nonedge bound

A cyclic 3D facet with s>=5 vertices has 3s-6 edges, hence (s-3)(s-4)/2 nonedge pairs. Each of its nonedge pairs has no smaller common face: all its proper two-faces are triangles. Therefore its minimal common face is that precise cyclic facet, and its nonedge pairs are counted only once over Ccal. Their total C_c is precisely the number of such facet-only nonedge pairs. Its contribution (s-3) in (2) is at most twice that number.

A nontriangular polygon G has q_G(q_G-3)/2 nonedge pairs (diagonals), each belonging to that unique minimal polygon face. Let C_p be the total of these over G. The sets counted by C_p and C_c are disjoint. For q>=4, q-1 <= (3/2) q(q-3)/2. Thus the total polygon cost in (2) is at most (3/2) C_p. In particular

    T >= f1-k-2 C_c-(3/2) C_p >= f1-k-2C
      = binom(k,2)-k-3C.

The first more refined inequality also records the cases whose nonedge pairs never share a facet; such pairs contribute to C and the graph term but no extra defect cost. This gives (3). If T=0, substituting C=binom(k,2)-f1 and rearranging yields the stated density threshold.

## The complementary sparse bound

Write p=|Pcal| and let T2 be the number of actual triangular two-faces of P. Every edge of P is incident to at least three two-faces (its face figure is a polygon); hence

    3T2+sum_G q_G >=3 f1.

Euler in the actual boundary gives f3=T2+p-f1+k, so f3>=k+p-sum_G q_G/3. In the above triangulation each nontetrahedral three-facet contributes at least two tetrahedra and each tetrahedral facet one. Thus f1+D-k>=2 f3-T. Substituting the lower bound on f3 and D=sum(q_G-3) gives

    T>=3k-f1 - (5/3)D,

as asserted.

## Exact control

The separate check-identity.py enumerates actual facets and all common-facet intersections of affine rank two (any three stock labels are affinely independent because of the parabolic projection). It independently identifies the true edge set by minimal common facets, classifies every nontetrahedral facet as a pyramid over its unique polygon base or cyclic, checks the equality of each triangle/tetrahedron/edge count in (2), checks all pairs' nonedge attribution and the sharper split bound, and verifies both (3) and (4). Stocks include the long-base constructions and genuine generic and multiple-polygon stocks.
