# Ball nets on a pencil of circles with two common points

The existing sharp support theorem in main branch file `paper/geometric-transversals/chapters/02-flats.tex` treats sites on parallel lines or coaxial circles. A different natural support class consists of arbitrary circles with the same two distinct points. Their planes and radii may vary independently subject to those two incidences. The sharp concurrent-line theorem in the companion packet gives an exact answer for this class too, including completely arbitrary spacings.

**Theorem.** For N distinct sites contained in at most g circles in R³, all containing the same two fixed distinct points, the worst strong transversal number of unrestricted open balls is
\[
             \Theta\!\bigl(R\min\{r,\ln(2+R),\ln(2+g)\}\bigr),\qquad R=N/r .
\tag{1}
\]
On every m-site subset and every j≥1, the stronger hereditary shallow-trace count is
\[
                         O(m(g+1)^4(j+1)^4).
\tag{2}
\]
No common circle plane, coordinate precision, spacing ratio, or bounded query center is required. The lower bound in this theorem is for unrestricted radii, not fixed unit radius.

## 1. Inversion and the three query types

Place one common point at the origin o. The standard inversion is \(I(x)=x/\|x\|^2\) at all x≠o. It is its own inverse. A circle through o maps to a straight line not containing o, and the other common point maps to a common point A of all the lines. For completeness, if the circle has center z, radius \(\|z\|\), and plane V (a linear 2-space containing o), its equation is \(\|x\|^2-2z\cdot x=0\) in V. Substituting \(x=I(y)\) gives \(z\cdot y=1/2\) in V, a straight line. The other common point is nonzero, so all transformed lines pass through A, its inverse.

For an original open ball with center c and positive radius b, write \(D=\|c\|^2-b^2\). For every nonzero stock point the hit test becomes
\[
 \|x\|^2-2c\cdot x+D<0
 \quad\Longleftrightarrow\quad
 1-2c\cdot y+D\|y\|^2<0,\qquad y=I(x).
\tag{3}
\]
If D>0, (3) is an open interior ball whose center is c/D and whose squared radius is \(b^2/D^2\). If D<0, it is the strict exterior of the corresponding closed ball with the same formula for center and squared radius. If D=0, it is an open halfspace. The origin label, if present in the original stock, is included exactly when D<0. It is only one additional label; no inverse point at infinity is needed.

## 2. Upper bound, including exterior balls and halfspaces

Assign each transformed label to one line if it lies on several (only the common point could have this ambiguity). For D>0, the companion concurrent-line theorem gives at most \(C\,m(g+1)^4(j+1)^4\) traces of size at most j on the transformed labels, viewed as interior-ball traces. The pole label is absent in this case.

For D<0, the intersection of the exterior test with any line is the complement of a closed interval, possibly empty or all of the line. In the increasing linear order of that line's labels its trace is a union of an initial and a terminal segment. Every shallow hit therefore belongs to the first j or last j labels of its assigned line. In the D=0 case, a halfspace on a line is a ray, the whole line, or empty, and it has the same candidate-bank property. The single bank containing all these endpoints has at most 2gj labels. For the transformed coordinates, (3) is affine in the four original query parameters (c,D). Therefore on this bank there are only \(O((gj+1)^4)\) sign patterns by the four-dimensional affine arrangement bound. This also counts patterns with zero power, using all faces of the arrangement. Every shallow trace in these two classes has no hit outside the bank. The original origin label is then added exactly for D<0. This proves (2), including arbitrary m-site deletion: the same carrier assignment rule and the same pole handling apply to every subsample.

The standard shallow-cell net theorem as quoted in main Theorem "Which side of the incidence table lies in the planes?" gives \(O(R(1+\ln(2+g)))\). Combine with ordinary VC nets \(O(R(1+\ln R))\) and the full stock of rR labels. This proves the upper bound of (1).

## 3. Matching lower bound from finite concurrent-line witnesses

Use any finite concurrent-line stock and its designated unit-ball witnesses achieving the sharp lower bound from Section 0 of the companion concurrent-line packet. Every designated trace may be assumed strict. Select an inversion pole o outside the union of all designated closed balls and distinct from every stock label, not belonging to any carrier line. Such a pole exists because there are finitely many finite balls and finitely many lines. Translate it to the origin. The inverse of a line not containing the pole is a true circle through the pole. Indeed for a line \(p+t u\) with \(p\cdot u=0,\ p\ne0,\ \|u\|=1\), the inverted points satisfy
\[
 y\in\operatorname{span}\{p,u\},\qquad
 \left\|y-\frac{p}{2\|p\|^2}\right\|^2=\frac1{4\|p\|^2}.
\]
Every such circle also contains the inverse of the common line apex, a distinct second point. Inversion is one-to-one on the finite stock.

All designated witness balls have D>0 at this chosen pole. Formula (3) thus sends every witness to an actual interior ball, preserving every original trace and its strictness, without requiring any exterior ranges in the lower construction. The inverted witnesses may have different radii. Their designated hypergraph has the same transversal number. Additional true balls on the new stock can only increase that number. This proves the matching unrestricted-radius lower half of (1).

This is a support-class theorem, not an all-scale solution of C1 or a universal sparse-trace obstruction in free 3D. In particular the proof needs *two* shared points; inversion of circles through just a single common point leaves an arbitrary straight-line arrangement with no concurrency constraint.
