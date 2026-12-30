# C6: every edge of a tangent-lift row has at least two triangular 2-faces

## Theorem

Take a finite stock of pairwise distinct real numbers \(s_i\) and arbitrary real parameters \(u_i\). Form the ordinary four-dimensional row polytope
\[
 P=\operatorname{conv}\{(s_i,s_i^2,u_i,s_iu_i):1\le i\le k\}
\]
and assume it is full dimensional. Every displayed point is a vertex. Every edge of \(P\) is contained in **at least two different triangular 2-faces**. In particular, if \(f_1\) is the number of edges and \(T_2\) the number of triangular 2-faces,
\[
                         3T_2\ge2f_1,\qquad T_2\ge4k/3.
\]
No genericity of the \(u_i\) is necessary.

The row polytopes of the 5D tangent-lift blocker construction have exactly this affine form: use the homogeneous coordinates \((1,s,s^2,\delta u,\delta s u)\) on a fixed rich macro line and a fixed suffix. Full row-facet rank is the existing rank-five condition. The present result proves that choosing the \(u_i\) to make such a row have no triangular 2-faces is impossible. It is not an obstruction to every possible global 5D modification or a claim that every row triangle extends to a global simplex facet.

## 1. Structure of any nontriangular 2-face

Write an arbitrary affine score on the displayed coordinates as
\[
 Q(s,u)=A(s)+D(s)u,\quad \deg A\le2,\quad\deg D\le1.
\]
Let a 2-face \(G\) contain at least four stock vertices. Since the ambient polytope has dimension four and \(G\) has dimension two, its normal cone spans a two-dimensional space. Choose two linearly independent affine supporting scores \(Q_1,Q_2\), each zero exactly on \(G\) (two exposing normals in the relative interior of that cone, normalized by their support values). On every \(G\)-vertex we have
\[
 A_1(s)+D_1(s)u=A_2(s)+D_2(s)u=0.
\]
The eliminant \(A_1D_2-A_2D_1\) has degree at most three in \(s\). It vanishes at four or more distinct values of \(s\), hence is identically zero.

Neither \(D_j\) is identically zero: else \(A_j\), a degree-at-most-two polynomial, vanishes at four distinct \(s\) and is also identically zero, contradicting that it exposes a proper face. If \(D_1,D_2\) were proportional, the eliminant identity would also give proportional \(A_1,A_2\), contradicting independence. Thus the two nonzero affine polynomials \(D_1,D_2\) are independent, and coprime in \(\mathbb R[s]\). At least one has degree one. The eliminant identity implies \(A_j=D_j H\) for a common polynomial \(H\) of degree at most one. Consequently
\[
                  Q_j(s,u)=D_j(s)(u+H(s)).
\]
The denominators have no common zero, so every contact satisfies \(u=-H(s)\). Conversely every stock point on that line in the \((s,u)\) plane gives both zero scores and therefore lies in the face \(G\).

It follows that every nontriangular 2-face consists of **all** row labels from one affine line \(u=\alpha+\beta s\) in the \((s,u)\) plane. This is stronger than a mere collinearity of its vertices: different faces cannot choose different subsets of the same line.

## 2. Edge incidences

Every row point is a true vertex: the affine score \(s^2-2s_i s+s_i^2=(s-s_i)^2\) has a unique minimum at its own label. For an edge with endpoints \(i,j\), the two points \((s_i,u_i),(s_j,u_j)\) determine a unique affine line because \(s_i\ne s_j\). By the preceding result, at most one nontriangular 2-face can contain that edge. In fact if one exists its full vertex set is forced by that line.

In any full four-polytope, the figure of an edge is a two-dimensional convex polygon, whose vertices correspond to 2-faces incident to that edge. It has at least three vertices. Thus every edge belongs to at least three 2-faces, and at most one of these is nontriangular. At least two are triangular. Summing triangle-edge incidences gives \(3T_2\ge2f_1\). The usual minimum degree four implies \(f_1\ge2k\), giving \(T_2\ge4k/3\).

## 3. Independent literal row controls

The companion constructs exact rational four-dimensional row stocks, including explicit groups of four or more collinear \((s,u)\) labels with a true nontriangular polygon face (the stock with all other \(u_i>0\) and one long group on \(u=0\) is immediate because the score \(u\) exposes that polygon). It independently enumerates every actual supporting facet by determinant signs, every actual 2-face obtained by pairwise facet intersections of affine rank two, and all edges by their common-facet intersection. It verifies every nontriangular face contains exactly the planar-line labels, all edge incidences, and the universal lower bounds.

This computation is not required for the theorem. It checks the true affine four-polytopes rather than merely a combinatorial row or generic limiting support matrix.

Run `python3 check.py` (standard library exact Fraction arithmetic).
