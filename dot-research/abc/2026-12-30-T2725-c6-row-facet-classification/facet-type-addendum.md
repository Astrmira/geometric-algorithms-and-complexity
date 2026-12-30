# Addendum: complete three-dimensional facet classification

Every actual 3-facet of the full four-dimensional tangent-lift row \(P(s,u)=(s,s^2,u,su)\), with distinct \(s\)-coordinates, is combinatorially either (i) a three-dimensional cyclic polytope, in a possibly cyclically shifted order of its \(s\)-labels, or (ii) a pyramid over a polygon corresponding to labels on one affine line in \((s,u)\), with one apex off that line. The types overlap for tetrahedra. Consequently every nontriangular row 2-face is the unique nontriangular base of each of its exactly two adjacent 3-facets, both pyramids. The statement is internal to the four-dimensional row, not the whole 5D polytope.

## Proof

An actual 3-facet is exposed by \(Q(s,u)=A(s)+D(s)u\), with \(\deg A\le2,\deg D\le1\). It has at least four distinct labels spanning affine dimension three. Thus \(D\ne0\): a nonzero quadratic cannot vanish at four distinct values of \(s\).

**Constant denominator.** If \(D\) is a nonzero constant, the contact relation is \(u=a+bs+cs^2\). Full facet dimension three requires \(c\ne0\) (if \(c=0\), the row images span only a conic plane). The homogeneous coordinates span \(1,s,s^2,s^3\), since \(su=as+bs^2+cs^3\). For four increasing distinct contact parameters,
\[
          \det[1,s_i,s_i^2,s_i u_i]_{i=1}^4
                         = c\prod_{i<j}(s_j-s_i).
\]
All four-point determinants have constant nonzero sign in ascending order. This is the cyclic three-polytope case.

**Linear denominator, no cancellation.** Suppose \(D\) has a real root \(r\), but \(A(r)\ne0\). No contact can have \(s=r\). Polynomial division gives
\[
                  u=a+bs+c/(s-r),\quad c\ne0 .
\]
The homogeneous features on the facet span \(1,s,s^2,1/(s-r)\). Subtracting \(a+bs\) from the \(u\)-column and multiplying each row by \(s_i-r\) gives columns
\[
                 (s-r,\ s(s-r),\ s^2(s-r),\ c).
\]
Their coefficient matrix relative to ordered monomial columns \((1,s,s^2,s^3)\) has determinant \(-c\), so the exact rational Vandermonde identity is
\[
 \det[1,s_i,s_i^2,u_i]_{i=1}^4=
        \frac{-c}{\prod_{i=1}^4(s_i-r)}
        \prod_{i<j}(s_j-s_i).
\]
If all contacts are on one side of \(r\), the ascending order already has constant determinant sign. If there are contacts on both sides, use a cyclically shifted order: first the labels with \(s>r\) ascending, then the labels with \(s<r\) ascending. For any four labels sorted initially by \(s\), let \(b_-\) be their number below the pole. Moving their first block to the end has permutation sign \((-1)^{b_-(4-b_-)}=(-1)^{b_-}\). This cancels the sign of the denominator product. Thus the determinants in the shifted order all have the same nonzero sign \(\operatorname{sign}(-c)\).

In either of these cases, no four facet vertices are coplanar. For completeness, the cyclic 3-polytope face catalogue follows immediately from the orientation signs: a triangle of labels \(i<j<k\) in the chosen order supports the hull precisely when every other label gives the same four-point determinant sign. The signs alternate on the four gaps cut out by the triangle, so the supporting condition is exactly either \(i\) the first label and \(j,k\) consecutive, or \(k\) the last label and \(i,j\) consecutive. This is the standard cyclic three-polytope 2-face catalogue. Since there are no four coplanar vertices, all its faces of dimension two are the indicated triangles.

**Linear denominator, cancellation.** If \(D(r)=A(r)=0\), the score factors as
\[
                    Q=c_0(s-r)(u-\alpha-\beta s),\qquad c_0\ne0.
\]
Every contact with \(s\ne r\) lies on the planar affine line \(u=\alpha+\beta s\). At \(s=r\) there can be at most one exceptional label, because \(s\) are distinct. Full affine dimension three forces that exceptional label to exist and lie off the line (else all contacts lie in a two-dimensional affine conic plane), and forces at least three other line labels. Their row images form a polygon ordered by their parabolic projection; the off-line label cannot belong to their affine plane, as seen already in the planar coordinates \((s,u)\). Thus the facet is a pyramid over the polygon. Its 2-faces are the base and the triangular sides formed by the apex and each polygon edge. It has at most one nontriangular 2-face.

Any 2-face of a 4-polytope belongs to exactly two facets, since its face figure is a segment. A nontriangular 2-face of this row cannot be contained in a cyclic 3-facet, so each of its two adjacent facets is a pyramid with exactly that base. This completes the classification.

## Physical replay

Run `python3 facet-type-check.py` (standard library Fraction arithmetic). The checker enumerates every actual facet and 2-face of the prior row stock plus direct positive, negative and both-side pole charts, a cancellation-pyramid stock, and a quadratic-graph constant-denominator stock. It recovers a supporting score from four independent facet vertices by exact cofactors, classifies its denominator, verifies the rational determinants and rotated order for all facet four-tuples, and compares the complete actual 2-face catalogue of every facet with the cyclic/pyramid model. All nontriangular row 2-faces are checked to belong to exactly two pyramid facets with that base.

The exact run contains 17 full four-dimensional banks, 151 physical vertices, 338 actual facets (32 pyramids including triangular bases, 4 constant-denominator cyclic, 214 pole-right cyclic, 30 pole-left cyclic, 58 two-side-pole cyclic), 524 actual edges, 700 triangles, 11 polygonal 2-faces, 32875 global support determinant checks and 449 local facet determinants.
