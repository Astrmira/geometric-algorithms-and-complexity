# A nonhierarchical two-leaf geometric realization lemma with independent kinetic banks

This is a new reduction toward C6's original four-dimensional inscribed polynomial-saving problem, not a solution to the polynomial-saving problem. In the existing tree construction, the pair of selected labels depends on the first divergence level, and both endpoint leaves use the same two labels. Here a single global center curve suffices to realize arbitrary independent *kinetic lower-edge banks* at the leaves, and the two endpoint pairs may differ. The outstanding obstruction is combinatorial design of banks with a small independence fraction.

## 1. The lemma

Choose distinct positive rational parameters \(u_i\), i=1,…,s. In each leaf i choose distinct rational labels \(b\) in an ordered list \(B_i\), and arbitrary rational coefficients \(A_{ib},B_{ib}^\star\). For a positive parameter T define the lifted score
\[
                 R_{ib}(T)=b^2-TA_{ib}+T^2B_{ib}^\star .
\]
Call a pair of labels in leaf i a strict lower edge at T if the line joining their points \((b,R_{ib}(T))\) lies strictly below every other label in that leaf.

**Lemma.** There is one finite rational point set in ordinary three-space with one site for each leaf-label pair, such that for every two different leaves i,j, **every** product of a strict lower edge of bank i at \(1/u_j\) with a strict lower edge of bank j at \(1/u_i\) is a strictly empty-sphere tetrahedron. All these tetrahedra are realized simultaneously. When there are at least five sites, after small rational general-position perturbation and stereographic lift, they give actual facets of an inscribed simplicial four-polytope.

In particular the assignment at leaf i depends on the parameter of its *other* endpoint j, but each leaf may have a completely different bank. There is no exponential tree in this geometric part of the construction. No claim is made that arbitrary unconstrained edge schedules can be represented by the quadratic kinetic banks.

## 2. Center curve and the strict two-point support

Use the rational curve
\[
 F(u)=(2u^3/3,u^4/6),\quad V(u)=F'(u),
 \qquad x_i=u_i,\quad Y_i=F(u_i),\quad V_i=V(u_i).
\]
For distinct u,v let \(D=u^2+4uv+v^2>0\), \(p=3(u+v)/D\), and \(q=6/D\). The plane in the x-squared lift defined by \(x^2-pY_1+qY_2-\ell x-c=0\), with \(\ell,c\) chosen to agree at u,v, has double support at those two centers. In fact for any z the polynomial
\[
 D(z^2-p F_1(z)+q F_2(z))
 = z^4-2(u+v)z^3+D z^2
\]
differs from \((z-u)^2(z-v)^2\) by the affine polynomial \(2uv(u+v)z-u^2v^2\). Hence choosing \(D\ell=2uv(u+v)\) and \(Dc=-u^2v^2\) makes the support value exactly \((z-u)^2(z-v)^2/D\). Its value and first derivative vanish at both centers, and it is strictly positive at every other center.

The corresponding tangent linear system is nonsingular. With \(C_{uv}=[F(v)-F(u)-(v-u)V(u)]/(v-u)^2\), its two equations are \(p C_{uv,1}-q C_{uv,2}=1\) and the reverse. Direct expansion gives the two normalized curvature vectors \( (2(2u+v)/3,(3u^2+2uv+v^2)/6)\) and \((2(2v+u)/3,(3v^2+2uv+u^2)/6)\), whose determinant is nonzero for u≠v, u,v>0 (its absolute value is \(|u-v|D/9\)). This also gives the displayed p,q.

## 3. Solve the independent bank transformation

Choose for each leaf-label pair a vector \(\mathbf B_{ib}=(y_{ib},z_{ib})\) by
\[
       3y_{ib}=4u_i b^2+A_{ib},\qquad
       6z_{ib}=B_{ib}^\star-u_i^2 b^2+3u_i y_{ib}.
\]
For a center pair u_i,u_j the strict lower-edge comparison at leaf i has value
\[
\begin{aligned}
D(b^2-p y_{ib}+q z_{ib})
 &=u_j^2 b^2+u_j(4u_i b^2-3y_{ib})
     +(u_i^2b^2-3u_i y_{ib}+6z_{ib})\\
 &=u_j^2 b^2-u_j A_{ib}+B_{ib}^\star\\
 &=u_j^2R_{ib}(1/u_j).
\end{aligned}
\]
Thus its strict lower edges are exactly the stipulated kinetic ones, independently at each leaf.

For common sufficiently small positive rational \(\lambda\) place
\[
 X_{ib}=u_i+\lambda b,\qquad
 Z_{ib}=F(u_i)+\lambda b V(u_i)+\lambda^2\mathbf B_{ib},
 \qquad P_{ib}=(X_{ib},\lambda^2 Z_{ib})
\]
in ordinary R³. For a chosen edge in each of two endpoint leaves, solve the four contact equations
\[
 X^2+\lambda^4\|Z\|^2-p_\lambda Z_1+q_\lambda Z_2
                         -\ell_\lambda X-c_\lambda=0.
\]
Within each endpoint leaf subtract the equation at its second label from that at its first and divide by their nonzero horizontal separation \(\lambda(b-b')\). At \(\lambda=0\) the resulting two value and two slope equations are the center support/tangent system above, independent of which two labels were chosen. Its nonsingularity gives convergence to the displayed p,q,\ell,c. The same nonsingularity implies the four contacts are affinely independent for sufficiently small positive lambda: the four linear equations in the four unknowns have invertible coefficient matrix, and those coefficients are affine-coordinate rows after nonzero rescalings. Every third leaf has strict positive limiting support. Within either endpoint leaf subtract the affine interpolant of its two contact residuals in b and divide by \(\lambda^2\). Constant and linear terms cancel for all lambda, the extra squared-norm term tends to zero, and the limiting strict sign at any other label is exactly the strict lower-edge residual \(b^2-py_{ib}+qz_{ib}\). This is positive by the bank rule. The equation is the power of an ordinary sphere in the actual P coordinates, with positive radius because its four contacts are distinct.

Only finitely many choices of endpoint leaves and label edges are present. One sufficiently small rational lambda works for all of them simultaneously. All their strict signs and affine independences persist after an arbitrarily small rational general-position perturbation, chosen to avoid coincidences, collinear triples, coplanar quadruples and cospherical quintuplets. Stereographic embedding then makes every strictly empty sphere into a supporting hyperplane of the inscribed four-dimensional hull, with exactly its four sites on that facet. Every point is extreme by strict convexity of the sphere. This proves the lemma.

## 4. The common single-edge schedule is not enough

A direct attempt is to use the same single prescribed edge \(E_j\) in every bank at parameter \(1/u_j\), enumerate all unordered pairs from a common k-label set across s=binom(k,2) parameters, and include the tetrahedra \(E_j\) in leaf i together with \(E_i\) in leaf j.

The specified hypergraph has a positive independent fraction. Order the labels 1,…,k and set \(S_i=\{b:b>\max E_i\}\). If \(E_j\subseteq S_i\), then \(\max E_j>\max E_i\). The reverse inclusion \(E_i\subseteq S_j\) cannot hold. Hence the union of these selected label subsets contains no specified tetrahedron. Its average selection count per leaf is \((k-2)/3\), by summing k−h over the h−1 pairs with maximum h. The independent fraction tends to 1/3. Relabeling each bank independently does not alter this example if the schedules differ only by those fixed label permutations.

This is a limitation of that chosen subhypergraph, not a lower bound for the complete Delaunay facets. A successful speedup via the lemma must design genuinely different kinetic schedules, or exploit additional lower edges, rather than simply substitute a common list of pair labels for tree levels. The general polynomial-saving problem remains open.

## 5. Independent exact replay

For integer u,b,A,B-star and \(\lambda=1/L\) with integer L, dilation of the site by \(6L^4\) gives the exact integer coordinates
\[
 (6L^4u+6L^3b,\quad
 4L^2u^3+12Lbu^2+8ub^2+2A,\quad
 L^2u^4+4Lbu^3+3u^2b^2+uA+B^\star).
\]
The accompanying replay builds separate deterministic rational banks, derives their strict lower edges from integer residuals, takes the products of directed-bank edges, and checks every four-row affine determinant and every five-row sphere-side determinant of the resulting prescribed tetrahedra using BigInt arithmetic. It also independently verifies the constant-fraction independent set in the common-single-edge construction. The exact run checked five independent bank families, 257 directed-bank edges, 350 actual tetrahedra, 8,137 strict sphere-side determinants and 604,128 reciprocal-pair checks for the combinatorial obstruction, with no failures. This demonstrates the nonhierarchical reduction, not a claimed large-scale coloring breakthrough.
