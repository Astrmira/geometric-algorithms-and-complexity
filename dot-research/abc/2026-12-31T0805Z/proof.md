# Three tangent lines force one-dimensional ball queries; the two-skew-line boundary

The main monograph's free-3D sparse-incidence and common-stock questions remain open. The following gives a different, query-side obstruction with no precision, spacing, or input-site support assumptions. It also identifies an exact failure of the linear shallow-trace mechanism when two arbitrary skew lines replace a concurrent pencil.

## 1. The strongest query-side theorem

Let \(\mathcal L\) be any g distinct fixed straight lines in R³. The sites P may be completely arbitrary in R³; they need not lie on those lines. Consider the range family consisting of open balls, or closed balls, whose boundary sphere is tangent to at least three distinct lines of \(\mathcal L\). In the closed case regard the finite trace also as an actual open-ball trace by sufficiently small inflation; the inflated sphere need not itself remain tangent.

**Theorem.** On every m-site subset, the total number of distinct traces in this range family, without any size restriction, is
\[
                              O(m(g+1)^3+1).
\tag{1}
\]
Consequently its strong net size is \(O(R\min\{r,\ln(2+R),\ln(2+g)\})\), where \(R=N/r\). For any r-uniform subfamily of distinct such traces, the average incidence degree is \(O(r(g+1)^3)\). In particular g and r polylogarithmic in N cannot yield polynomial average degree, regardless of pair codegree or coordinate precision. The theorem is about exact tangency to three fixed distinct lines; it does not assume or imply that all small ordinary ball/line intersections can be replaced by exact tangencies.

### 1.1 A distance-difference equation for two lines

Write each line as \(L_i=a_i+\mathbb Ru_i\), where \(\|u_i\|=1,\ a_i\cdot u_i=0\), and set \(P_i=u_i u_i^{\mathsf T}\). For a center c, its squared Euclidean distance to the line is
\[
 d_i(c)^2=c^{\mathsf T}(I-P_i)c-2a_i\cdot c+\|a_i\|^2.
\]
The condition \(d_i(c)^2=d_j(c)^2\) is the quadratic equation
\[
 f_{ij}(c)=c^{\mathsf T}(P_j-P_i)c-2(a_i-a_j)\cdot c
               +\|a_i\|^2-\|a_j\|^2=0.
\tag{2}
\]
For parallel distinct lines it is one affine plane. For intersecting nonparallel lines, translate their intersection to the origin; the two foot offsets then vanish, and (2) becomes
\[
 [(u_j-u_i)\cdot c][(u_j+u_i)\cdot c]=0,
\]
the union of two distinct bisector planes. These are all nonskew possibilities.

For skew lines the directions are nonparallel. Let n be their common unit normal. The homogeneous quadratic part of (2) has precisely the two independent real linear factors displayed above, and both are independent of the n-coordinate. The coefficient of the n-coordinate in the full (2) is \(-2(a_i-a_j)\cdot n\ne0\), since the lines are genuinely skew. Thus (2) is a quadratic graph over the other two coordinates. It is irreducible even over C: any factorization into two nonconstant affine polynomials would force their leading homogeneous terms to be these two factors, up to scalar and interchange. Their linear product terms then could not have a nonzero n-coordinate. Equivalently (2) is linear in the n-coordinate with nonzero constant coefficient, and hence is a primitive irreducible linear polynomial in that variable.

### 1.2 Three distinct lines cannot have a two-dimensional common equidistance locus

Fix three distinct lines. Put \(f=f_{12}\), \(h=f_{13}\). First suppose lines 1 and 2 are skew. If h vanished on the entire quadratic graph f=0, substitution of its explicit quadratic n-coordinate would make h identically zero as a polynomial in the other two coordinates. Polynomial division by f (which has degree one in n with constant leading coefficient) would imply \(h=\lambda f\), since h and f have total degree at most two. The leading quadratic parts then give
\[
                         P_3=P_1+\lambda(P_2-P_1).
\tag{3}
\]
The matrices \(P_i\) each have squared Frobenius norm one. Since \(P_2\ne P_1\), take the squared Frobenius norm in (3). The identity
\[
 \|(1-\lambda)P_1+\lambda P_2\|_F^2
             =1-\lambda(1-\lambda)\|P_2-P_1\|_F^2
\]
forces \(\lambda=0\) or \(\lambda=1\). If λ=0, h would vanish identically and lines 1 and 3 would have identical distance functions on all of R³, hence be the same zero locus. If λ=1, the distance functions to lines 2 and 3 would be identical. Both contradict distinctness. Therefore substituting into h gives a nonzero polynomial of degree at most four in the two remaining coordinates. The common equidistance locus f=h=0 is the graph over a real plane-algebraic curve of bounded degree, including possible isolated points and empty cases.

It remains to treat the plane components when lines 1 and 2 are parallel or intersect. The restriction of a squared line-distance function to any fixed affine plane determines at most *two* distinct geometric lines, and any two of them are mirror images across that plane. Here is a direct proof. Translate and rotate the plane to z=0. Write \(u=(v,w)\), with \(v\in\R^2,\ w\in\R,\ \|v\|^2+w^2=1\), and let the foot be \(a=(p,t)\). The polynomial on the plane is
\[
                    x^{\mathsf T}(I_2-vv^{\mathsf T})x
                  -2p\cdot x+\|p\|^2+t^2,\qquad x\in\R^2 .
\]
Its coefficients determine \(vv^{\mathsf T}\), p and \(t^2\). If v≠0, orient the line direction so all choices have the same v. Then \(w=\pm\sqrt{1-\|v\|^2}\). For w≠0 the foot condition \(p\cdot v+tw=0\) fixes t uniquely for either sign. For w=0 the only possible choices of t are the two signs from \(t^2\). Both descriptions produce at most two lines, exchanged by reflecting z. When v=0, the direction is vertical and the foot has t=0, so the line is unique. Thus three distinct lines cannot have identical restricted distance polynomials on a whole plane.

On each of the at most two bisector planes of f=0, the polynomial h is therefore not identically zero. Its zero set on that plane has degree at most two. In every case the common equidistance centers are covered by at most two bounded-degree plane-algebraic curves with fixed polynomial graph maps to R³. No assumptions about positions of the lines, near-parallelism or the coefficients' sizes were made.

### 1.3 Count the traces on each triple's actual algebraic center curve

If a ball is tangent to L_1,L_2,L_3, its radius is now determined by c:
\[
                            b^2=d_1(c)^2 .
\]
Only positive values are admissible. For a site p the actual ball power is the degree-two polynomial
\[
                 F_p(c)=\|p-c\|^2-d_1(c)^2 .
\tag{4}
\]
Under one of the graph parametrizations of Section 1.2, this restricts to a polynomial of degree at most four in two real coordinates. The same is true of the admissibility condition \(d_1(c)^2>0\).

We recall explicitly why m such tests have only O(m+1) simultaneous sign patterns on a real plane-algebraic curve of bounded degree. Factor its defining nonzero polynomial into its finitely many irreducible factors, discarding repetitions and handling constant or empty factors. Each real component of one factor contains a union of a bounded number of continuous arcs and isolated points after deleting its finitely many singular and vertical-critical points. To see the boundedness without a uniform-position assumption, choose a coordinate direction not parallel to any line factor and such that each nonconstant factor depends on the vertical variable. A square-free irreducible factor and its partial derivative in that variable have no common factor (characteristic zero), so Bézout bounds all their common complex zeros by the product of their bounded degrees. Add the finitely many roots of its leading vertical coefficient as exceptional horizontal values. On each remaining horizontal interval the real roots are continuous disjoint ordered graphs by the implicit function theorem and the absence of critical points; there are at most the degree of the factor many. On each exceptional vertical line there are finitely many points (a vertical line component was avoided by the coordinate choice). This yields O(1) basic arcs and points. A test either vanishes identically on an irreducible factor or meets it in at most a constant number of points by Bézout; this statement is valid over C, or factor further over C and use the fixed degree in the bound. Remove all O(m+1) such test zeros, including the radius admissibility test. The remaining arcs have constant signs by continuity; deleted points also have individually defined signs. Thus the sign vectors, including zero signs (needed for closed balls), number only O(m+1). Identically vanishing tests contribute a fixed zero sign on that factor, not extra patterns.

This argument is independent of the stock's geometry and applies on every m-site subset. Sum over the \(\binom g3\) choices of the three tangent lines. For m≥1 this yields (1); when g<3 the family is empty. Trace duplicates only improve the bound. For a finite closed-ball trace with at least one positive radius, inflating the radius sufficiently little includes all boundary labels but no outside label; hence it is a genuine open-ball trace on that finite stock. The hereditary count also holds for this finite-trace range family. Apply the shallow-cell theorem already used in main's 02-flats.tex with \(\Phi(m)=O((g+1)^3)\), or simply restrict its total count to shallow traces, then combine with ordinary VC and full-stock bounds.

## 2. Exact two-skew-line pair obstruction

The preceding linear-total-count argument cannot be obtained for general ordinary ball queries on just two arbitrary line carriers. In fact any two skew lines have the following maximal pair property: given any finite distinct labels on each, every pair choosing one from each line is the exact trace of an open ball, even one obtained by inflating an exact two-line tangent sphere.

Fix desired points \(p\in L_1\) and \(q\in L_2\). A center whose orthogonal projection to the first line is p and to the second line is q must satisfy two independent linear equations
\[
                      c\cdot u_1=p\cdot u_1,\qquad
                      c\cdot u_2=q\cdot u_2 .
\]
Their solution set is an affine line with common-normal direction n. Along this affine line (2) is affine with nonzero coefficient in that direction. There is exactly one c at which the squared distances to the two carriers are equal. Its common radius is positive since the lines are disjoint. The corresponding closed sphere touches each line at exactly its designated point. Every other label on either carrier is strictly outside, because its squared distance exceeds the squared distance of the projection by the square of its nonzero along-line displacement. A sufficiently small positive radius inflation realizes the designated two-point open trace. This gives \(m_1m_2\) distinct two-point traces on \(m_1+m_2\) labels, already quadratic for balanced stocks, with no coordinate precision or spacing assumption.

A concrete perpendicular skew model is \(L_1=\{(a,0,0)\}\), \(L_2=\{(0,b,d)\}\), d≠0. The exact tangent center for selected a,b is
\[
                   c=\left(a,b,\frac{a^2-b^2+d^2}{2d}\right),
\]
with squared radius \(b^2+c_z^2\) (here b in the formula is the second selected coordinate, not the radius). The arbitrary two-line support nevertheless has linear strong nets for all ordinary balls by sampling every threshold number of labels in each line's order. Thus the two-skew-line example is a genuine obstruction to upgrading the concurrent shallow-trace proof, not an obstruction to linear strong nets themselves.

The positive theorem applies to three or more exact tangent lines irrespective of whether there are additional ordinary interior crossings, arbitrary sites off the lines, or other tangent carriers. The pair example also does not produce the logarithmic-size, bounded-codegree polynomial-degree hypergraph asked for in C2.
