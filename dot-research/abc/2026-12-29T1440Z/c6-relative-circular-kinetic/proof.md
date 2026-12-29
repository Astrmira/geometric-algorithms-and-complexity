# A relative-circular-parameter realization of reciprocal kinetic lower edges on inscribed four-polytopes

This extends the earlier nonhierarchical leaf lemma c6-leaf-kinetic-bank. In that lemma each leaf evaluates its quadratic bank at a scalar determined only by its partner's global center parameter; shared ordering gave an independent-set obstruction in several designs. Here the evaluation coordinate is **relative to both centers**, has opposite signs in reciprocal directions, and its order is cyclically shifted from leaf to leaf. It is realized directly by point clouds on S³, and the same arbitrary independent quadratic banks remain available. This is a geometric reduction toward C6 polynomial independence saving, not a completed small-independence construction.

## 1. Statement

Choose finitely many distinct center angles t_i modulo 2pi, and put
\[
 s_{ij}=\cot((t_j-t_i)/2),\qquad s_{ji}=-s_{ij}.
\]
In each leaf i choose distinct real horizontal labels b and arbitrary coefficients A_{ib},B_{ib}. At each directed pair (i,j) consider the quadratic bank
\[
 R_{ib}(s_{ij})=b^2-A_{ib}s_{ij}+B_{ib}s_{ij}^2 .
\]
A strict lower edge means that the connecting line through the two scores as functions of their horizontal labels lies strictly below all other labels of that leaf.

**Theorem.** There exists a finite point set on S³, with exactly one vertex for every leaf-label pair, for which every product of any strict lower edge in leaf i at s_ij and any strict lower edge in leaf j at s_ji is realized as a tetrahedral facet of its convex hull. All such products are realized simultaneously. If at least five sites are present, one may choose the full hull to be a simplicial inscribed four-polytope by an arbitrarily small sphere-preserving general-position perturbation. Rational given angle coordinates (cos t_i,sin t_i), labels and coefficients admit rational sphere points. In particular the two endpoint banks need not be the same, and the parameters are genuinely relative-circular rather than a common absolute order.

## 2. Double supports of a trigonometric moment curve

Use the inscribed curve
\[
 C(t)=(r_1\cos t,r_1\sin t,r_2\cos 2t,r_2\sin 2t),
 \quad r_1,r_2>0,\quad r_1^2+r_2^2=1 .
\]
For two distinct centers u,v the nonnegative trigonometric polynomial
\[
 F_{u,v}(t)=(1-\cos(t-u))(1-\cos(t-v))
\]
of degree at most two is a supporting affine functional on C(t), strictly positive at every other center, and has a double zero at each contact. Its value and derivative at u,v give four homogeneous linear constraints on the five affine-functional coefficients. They have rank four: a nonzero trig polynomial of degree at most two multiplied by exp(2it) is a polynomial of degree at most four in exp(it), and the two distinct double roots force it to be proportional to the fixed quartic with exactly those roots. The space of real affine functionals obeying the four constraints is thus one-dimensional, spanned by F.

Rotate coordinates so u=0, write theta=v-u. Then
\[
 F(t)=1+\tfrac12\cos\theta-(1+\cos\theta)\cos t
 -\sin\theta\sin t+\tfrac12\cos\theta\cos2t+
 \tfrac12\sin\theta\sin2t .
\]
Its linear part n in the actual C coordinates is
\[
 n=\left(-\frac{1+\cos\theta}{r_1},-\frac{\sin\theta}{r_1},
 \frac{\cos\theta}{2r_2},\frac{\sin\theta}{2r_2}\right).
\]
Choose the following two tangent directions orthogonal also to the curve derivative at u=0:
\[
 W_1=(r_2,0,-r_1,0),\qquad W_2=(0,2r_2,0,-r_1).
\]
For other u use the corresponding two-frequency orthogonal rotation. W_2 is deliberately unnormalized to keep rational coordinates. Both directions are orthogonal to C(0) and C'(0).

Put
\[
 K=\frac{4r_2^2+r_1^2}{2r_1r_2},\qquad
 \theta_0=\frac{r_1^2}{4r_2^2+r_1^2},\qquad
 s=\cot(\theta/2).
\]
Since n dot C''(0)=F''(0)=1-cos(theta), elementary half-angle identities give
\[
 \frac{n\cdot W_1}{(1-\cos\theta)/2}=-K(s^2-\theta_0),
 \qquad
 \frac{n\cdot W_2}{(1-\cos\theta)/2}=-2Ks .
\]
For the first identity, explicitly
\(n\cdot W_1=-(r_2/r_1)(1+\cos\theta)-(r_1/(2r_2))\cos\theta\);
for the second \(n\cdot W_2=-K\sin\theta\).
The same equations hold in the rotated basis at leaf i with theta=t_j-t_i.

## 3. Rational sphere charts and the desired kinetic coefficients

Choose leaf-label offsets in its two transverse tangent directions by
\[
 Y_{ib}=-B_{ib}/K,\qquad Z_{ib}=A_{ib}/(2K).
\]
We seek near each center the second-order expansion
\[
 P_{ib}(\varepsilon)=C_i+\varepsilon b C'_i+
 \varepsilon^2\left(\tfrac12 b^2 C''_i+Y_{ib}W_{1i}+Z_{ib}W_{2i}\right)
 +O(\varepsilon^3).
\]
This expansion is realized by an exact rational sphere chart. For a tangent vector w, \(w\cdot C_i=0\), use
\[
 P=\frac{(1-\|w\|^2)C_i+2w}{1+\|w\|^2}\in S^3.
\]
Take
\[
 w=\frac{\varepsilon b}{2}C'_i+\varepsilon^2\left[
 \frac{b^2}{4}(C''_i+\|C'_i\|^2 C_i)+
 \frac{Y_{ib}W_{1i}+Z_{ib}W_{2i}}2
 \right].
\]
Tangency follows from \(C_i\cdot C''_i=-\|C'_i\|^2\). Expanding the sphere chart gives the stated second-order formula, the radial second-order term being precisely that of C''_i. All these coordinates are rational when r_1,r_2, the center sines/cosines, the labels, coefficients and epsilon are rational.

For a pair of chosen labels a,b of leaf i, and a pair of another leaf j, solve the affine-functional contact equations for the four corresponding points. Replace in each leaf its two value equations by one value and the divided difference, dividing by the nonzero epsilon times horizontal-label difference. At epsilon=0 these are exactly the double-support value-and-derivative system at the two centers, independent of a,b. The rank-four calculation in Section 2 lets us normalize one fixed nonzero coefficient to its limiting value, obtaining a unique affine functional converging to F_{t_i,t_j} as epsilon tends to zero. The rank persists for small epsilon, hence the four contacts are affinely independent.

Every non-contact center has strictly positive limiting support. Within either of the two contacted leaves, subtract the affine interpolant in the horizontal label between the two contact residuals (both zero), and divide by epsilon². The common constant term and the term affine in the label cancel identically even before taking the limit. Thus the limiting lower-edge comparison is exactly that of
\[
 \tfrac12 b^2 n\cdot C''_i+Y_{ib}n\cdot W_{1i}+Z_{ib}n\cdot W_{2i}.
\]
After dividing by the positive (1-cos theta)/2, the last display becomes
\[
 b^2-A_{ib}s_{ij}+B_{ib}(s_{ij}^2-\theta_0).
\]
The intended score differs only by the fixed label-specific error -theta_0 B_{ib}. For the given finite bank family and center parameters, there are finitely many strict comparisons defining every desired lower edge. If D>0 is one such residual and B_res is the corresponding affine-interpolation residual of B alone, it stays positive when theta_0 |B_res|<D/2 (or automatically if B_res=0). Choose r_1 rationally sufficiently small using rational Pythagorean pairs with r_2>0, so theta_0 tends to zero and all finite comparisons survive. This choice is made before the common epsilon. The proof of the support rank and all strict center residuals continues to hold for any r_1>0, so its smallness causes no loss of correctness.

It follows that for a sufficiently small common positive epsilon all strict comparisons at all designated contact quadruples hold simultaneously; each four-point hull is a supporting tetrahedral facet and all points are extreme on the strictly convex sphere. If there is a designated quadruple and at least five sites, a strict noncontact point guarantees full dimension. If necessary and desired one may take a small general-position perturbation of the point set on the sphere, avoiding all five-point affine degeneracies; all designated strict facet comparisons persist because finitely many nonzero determinants are open conditions. Rational sphere points are dense via the rational local chart, and the required perturbation can likewise be rational. Thus the result is directly inscribed, with no appeal to a quadratically stretched ambient realization.

For rational center half-angle parameters u_i, take
\((\cos t_i,\sin t_i)=((1-u_i^2)/(1+u_i^2),2u_i/(1+u_i^2))\).
Then \(s_{ij}=(1+u_i u_j)/(u_j-u_i)\) is rational for distinct u_i. This includes either sign and zero if the centers are antipodal.

## 4. Why the relative parameter is promising but not itself a transversal bound

For equally spaced centers on the circle, s_ij is determined by cyclic displacement j-i and changes sign on reversal. A bank whose score depends on s² only gives the same evaluated parameter at both endpoints (where the two same-bank lower edges may be identical); one may also choose entirely independent odd/even coefficients at the different leaves. The parameter order in leaf i is that around the center i, not a shared order of all partner leaves. Thus the previous proof selecting only labels whose assigned *absolute* partner block is larger than the leaf's own absolute block does not automatically apply.

One explicit combinatorial target now becomes natural. Suppose s leaves carry m labels each, and every unordered label pair e is associated with a graph G_e on the leaves, whose edges are pairs of leaves where e is an exposed lower edge in both banks. If all these graphs have small independence number, every independent selection S_i in the designated reciprocal tetrahedron hypergraph obeys
\[
 \sum_i\binom{|S_i|}{2}
 =\sum_e |\{i:e\subseteq S_i\}|
 \le\sum_e\alpha(G_e).
\]
Hence, writing A0=max_e alpha(G_e), Jensen's inequality yields mean |S_i| <= 1 + m sqrt(A0/s), and the independence fraction <=1/m+sqrt(A0/s). This holds for any such edge-coloring (extra lower edges can only help the upper bound). Independent random colors on cyclic distance classes would have promising spectral mixing on the leaf Cayley graphs: one can obtain alpha(G_e)/s about m sqrt(log(s)/s) by a standard Fourier concentration argument, so s polynomially larger than m² would suffice. **However random distance-color assignments have not been realized by the quadratic geometric banks.** A single interval of circle distances for one pair usually still admits a substantial arc-independent set; dispersing pair colors over many distances is the central outstanding geometric/combinatorial issue. The theorem above supplies a different parameter architecture in which that problem is worth attacking, rather than claiming already a polynomial saving.

## 5. Independent exact replay

The replay uses rational center half-angle coordinates, rational Pythagorean radii, separate integer quadratic banks, and exact rational lower-edge residuals. It chooses theta_0 small enough that the perturbation of every designated residual is strictly harmless, constructs the rational sphere-chart points, verifies their exact unit norm, and evaluates homogeneous 5-by-5 determinants for all designated tetrahedron/noncontact pairs. Each specific tetrahedron's determinants have the same nonzero side sign. It also checks the limiting four-row value/tangent system's rank at all center pairs. These finite controls verify the simultaneous geometry without relying on floating sphere computations. The combinatorial polynomial-saving problem remains open.
