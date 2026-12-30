# Uniform three-line pair covers and the local-gap-scale obstruction

The companion quasiuniform arbitrary-line packet obtains a linear pair cover with a line-geometry-dependent constant. This stronger argument removes that constant **entirely**, even for lines that translate, approach parallelism, become nearly coplanar, or have arbitrarily large/small coefficients as N grows. It also removes global quasiuniformity. The key change is to analyze the three *orthogonal projection scalar coordinates*, rather than the physical ball center. A small Jacobian is no longer a difficult degeneracy: it directly identifies two coordinates determined up to O(s) by a single parameter, which is all a bounded-codegree incidence proof needs.

## 1. Main statements

Let \(P\) be N distinct sites assigned to at most g distinct straight-line carriers in R³. The carriers and all site spacings may depend arbitrarily on N. For an assigned label x that is not an endpoint of its scalar line order, define
\[
 \ell(x)=\max\{\text{gap to its assigned predecessor},\
                         \text{gap to its assigned successor}\}>0 .
\]
Fix any base B≥2 and partition these interior labels into scale classes
\[
                       B^k\le\ell(x)<B^{k+1},\qquad k\in\mathbb Z .
\tag{1}
\]
There is a pair cover with an absolute implied constant containing only
\[
                                  O\!\bigl(N(g+1)^2 B^3\bigr)
\tag{2}
\]
pairs of assigned labels, with the following property. Every actual ball trace with at least three labels, no assigned endpoint, and at most one label per assigned carrier, either contains a pair in (2), or hits **at most two labels in each scale class**. Moreover all such traces that hit two coplanar carriers contain a pair in (2) irrespective of the scales. No geometry condition number or bit-height restriction occurs in (2).

For a distinct r-uniform actual ball trace family \(\mathcal E\), r≥3, with pair codegree at most C, the number of traces not having the local-gap diversity conclusion is at most
\[
                O\!\left(CN\left[1+\frac g{r-1}+g+(g+1)^2B^3\right]\right).
\tag{3}
\]
The other traces have interior singleton hits on pairwise skew carriers, at least \(\lceil r/2\rceil\) distinct local-gap classes, and
\[
                    \frac{\max_{x\in E}\ell(x)}
                         {\min_{x\in E}\ell(x)}
                            > B^{\,\lceil r/2\rceil-2}.
\tag{4}
\]
The bound is meaningful for r growing, in particular logarithmic r.

If W is the ratio of the maximum positive consecutive assigned gap to the minimum such gap, for r>8 choose \(B=\max\{2,W^{4/r}\}\). Then no r-hit edge can have the scale diversity required in (4), because the interior labels as a whole occupy at most \(\lfloor\log_B W\rfloor+2\le r/4+2< r/2\) scale classes (when no positive gaps exist, all assigned labels are endpoints and the endpoint charge suffices). Thus every edge is covered and
\[
             \boxed{\quad
             \frac{r|\mathcal E|}{N}
                =O\!\left(Cr(g+1)^2\max\{1,W^{12/r}\}\right).
             \quad}
\tag{5}
\]
In particular for O(log N)-bit rational coordinates, W≤\(N^{O(1)}\): coordinate differences between distinct rational points have polynomially bounded nonzero lower magnitude and polynomial upper magnitude, and the scalar gaps are their Euclidean along-line distances. With \(r\asymp\ln N\) and \(C,g=N^{o(1)}\), the average degree in (5) is subpolynomial. **This rules out C2's polynomial-degree, bounded-codegree logarithmic-size actual ball hypergraph on any subpolynomial number of straight lines, at logarithmic bit length, with completely unrestricted line geometries.** It does not rule out general free-3D site stocks, nor arbitrary-precision line stocks possessing extremely disparate local-gap scales.

There is a stronger necessary precision statement in the latter setting. If \(r\asymp\ln N\), \(g,C=N^{o(1)}\), and the average degree is at least \(N^\delta\) for a fixed δ>0, take \(B=N^{\delta/6}\) for sufficiently large N. By (3) only \(O(N^{1+\delta/2+o(1)})=o(|\mathcal E|)\) edges need be removed. The other \(1-o(1)\) fraction must each have local gap spread larger than
\[
                    \exp\!\bigl(\Omega_\delta((\ln N)^2)\bigr).
\tag{6}
\]
Consequently rational coordinate representations of such a line-supported candidate need at least one coordinate of bit length \(\Omega((\ln N)^2)\). More explicitly, a bound of b bits per numerator/denominator gives all positive along-line distances between \(2^{-O(b)}\) and \(2^{O(b)}\), contradicting (6) if \(b=o((\ln N)^2)\). This is a **support-specific** precision lower requirement, not an unconditional free-space C2 bit bound.

## 2. Local singleton constraints and counting convention

Write each line as \(L_i=a_i+\mathbb R u_i\), \(\|u_i\|=1\), \(a_i\cdot u_i=0\), so the scalar coordinate of a label x on that line is \(x\cdot u_i\). For a true ball with center c and radius b, let \(t_i=c\cdot u_i\), the scalar midpoint of its interval on L_i. Put
\[
 d_i(c)^2=\|c\|^2-t_i^2-2a_i\cdot c+\|a_i\|^2,\qquad
                       w_i^2=b^2-d_i(c)^2 .
\]
An interior singleton hit whose consecutive neighboring gaps are both at most s has its interval bracketed by these two actual missed neighbors. Hence
\[
 0<w_i\le s,\qquad |x\cdot u_i-t_i|<s,\qquad
          |d_1(c)^2-d_i(c)^2|\le s^2\quad(i=2,3)
\tag{7}
\]
when there are singleton hits on all three lines. These are actual ball interval constraints including boundary misses. No spacing of other labels is needed.

We establish the following uniform pair-cover lemma. Take any three pairwise skew lines, and let \(\mathcal P_i\) be designated possible interior labels in their assigned parts, each having both full-stock neighboring gaps at most s. Assume for every scalar interval of length d on each line its number of designated labels is at most
\[
                                  \nu(1+d/a),\quad 0<a\le s ,
\tag{8}
\]
where \(\nu\ge1\). Denote their total number by m and A=s/a. Then all triples of singleton interior hits, one in each \(\mathcal P_i\), that arise from actual balls are covered by
\[
                                   O(m\nu^3(A+1)^3)
\tag{9}
\]
pairs of designated labels. The implicit constant is absolute, with no dependence on the lines.

We will use the elementary bounded-degree curve sign-counting fact established in the earlier three-line tangent packet: O(m) polynomial tests of absolutely bounded degree on a fixed-degree plane-algebraic curve (or a bounded-degree polynomial graph above one) yield O(m+1) sign vectors including zeros. Factor the curve, split it at its bounded number of basic singular/vertical-critical points, then each nonidentically-zero test contributes only O(1) roots by Bézout. Identically vanishing tests contribute a fixed sign zero. This also treats all coefficient degeneracies and unbounded domains. The earlier packet proves that three distinct pairwise skew lines' **exact equidistance center locus** is such a curve: the first skew pair's distance difference is a quadratic graph in their common-normal coordinate, and the third difference cannot vanish identically on that graph because that would place a third rank-one projection matrix on the affine line through two distinct ones. Substitution gives a nonzero two-variable polynomial of degree at most four.

Thus a candidate band \(|x\cdot u_i-t_i'|\le Ks\) with absolute K contains \(O(\nu(A+1))\) labels by (8). If its midpoint t_i' is an affine function of a position on that fixed-degree center curve, or of a position on another fixed-degree plane-algebraic curve, all candidate bands across the three lines change at only O(m) sign vectors (two affine threshold tests per label). If all three labels belong to such a candidate bank, keeping a pair from every candidate triple costs \(O(m\nu^3(A+1)^3)\) pairs. If only two labels are in bands varying over one scalar parameter, it already costs \(O(m\nu^2(A+1)^2)\) pairs, provided the band-comparison tests have bounded total-degree format and only O(m) parameter cells. We use both versions.

## 3. Independent directions: high projection-coordinate Jacobian

Suppose \(u_1,u_2,u_3\) are linearly independent. The projection-coordinate vector \(t=(t_1,t_2,t_3)\) ranges over all of R³ by an invertible linear change of coordinates from c. It may be an extremely ill-conditioned change; **we never bound the displacement back in c-space**. We need only control t to count candidate scalar labels.

The two exact distance differences, expressed in t, have the form
\[
 \begin{split}
 F_1(t)&=t_2^2-t_1^2+b_1\cdot t+d_1,\\
 F_2(t)&=t_3^2-t_1^2+b_2\cdot t+d_2,
 \end{split}
\tag{10}
\]
with arbitrary fixed affine terms determined by the lines. Equation (7) gives \(\|F(t)\|\le\sqrt2s^2\). Crucially all homogeneous quadratic coefficients in (10) are absolute, regardless of line geometry.

Let J be its 2-by-3 Jacobian at t. Suppose \(\sigma=\sigma_{\min}(J)\ge20s\). The exact Taylor remainder \(Q(z)=F(t+z)-F(t)-Jz\) obeys
\[
          \|Q(z)\|\le\sqrt2\|z\|^2,\qquad
          \|Q(z)-Q(w)\|\le 2\sqrt2\rho\|z-w\|
                                      \quad(\|z\|,\|w\|\le\rho),
\tag{11}
\]
because each diagonal quadratic matrix in (10) has norm one. If \(F(t)=0\), set t'=t. Otherwise put \(\epsilon=\|F(t)\|\) and \(\rho=2\epsilon/\sigma\le\sqrt2s/10\). Restrict to the row space of J, on which the inverse of J has norm at most 1/σ. The map
\[
                              z\mapsto-J^{-1}(F(t)+Q(z))
\]
takes the closed radius-ρ ball into itself (upper norm \(\rho/2+\sqrt2\rho^2/\sigma<\rho\)) and has Lipschitz constant at most \(2\sqrt2\rho/\sigma\le1/50\). Thus its exact fixed point gives \(F(t')=0\) with \(\|t'-t\|\le s\). The corresponding physical center c' is an actual point of the exact equidistance locus, possibly far from the original center. By (7) every selected label has scalar coordinate within 2s of t_i'. The exact center locus curve and the affine projection tests give O(m) total banks, proving (9) for this branch. No angular or offset condition has been used.

## 4. Independent directions: low Jacobian is itself a two-coordinate cover

Suppose now \(\sigma_{\min}(J)<20s\). There is a unit row combination \(\lambda=(\lambda_1,\lambda_2)\) with \(\|\lambda^{\mathsf T}J\|<20s\). Put
\[
   (q_1,q_2,q_3)=(-\lambda_1-\lambda_2,\lambda_1,\lambda_2),
                   \qquad b(\lambda)=\lambda_1b_1+\lambda_2b_2 .
\]
Each coordinate of the combined gradient is \(2q_jt_j+b_j(\lambda)\). At least two of the \(|q_j|\) are at least 1/4: the largest is at least \(1/\sqrt2\) since λ is unit, and because the three q_j sum to zero the second-largest absolute value is at least half the largest. Choose any two such indices i,j. They satisfy
\[
              \left|t_j+\frac{b_j(\lambda)}{2q_j(\lambda)}\right|
                        <40s
\tag{12}
\]
and the corresponding statement for i. By (7) the selected labels on those two carriers are each within scalar distance 41s of their respective one-parameter centers
\[
                           \varphi_j(\lambda)
                                =-\frac{b_j(\lambda)}{2q_j(\lambda)}.
\]
Both numerator and denominator are homogeneous linear forms in λ.

We count their candidate pairs as λ ranges on the unit circle, restricted to the domains where the chosen two |q|'s are at least 1/4. The sign of each denominator and its domain eligibility change only O(1) times. For each designated label of scalar coordinate x, membership in the band \(|x-\varphi_j(\lambda)|\le41s\) can change only when
\[
                   b_j(\lambda)+2q_j(\lambda)(x\pm41s)=0 .
\tag{13}
\]
A nonzero homogeneous linear form has at most two zeros on the unit circle. An identically-zero form has no sign changes and causes no extra cells. Split also at all equality events. Thus there are only O(m) two-list banks, each list of size \(O(\nu(A+1))\) by (8). Keeping every across-list pair costs \(O(m\nu^2(A+1)^2)\) per choice of the two indices. There are only three choices. Every actual singleton triple in the low-Jacobian branch contains at least one pair in this set. This proves (9) in the difficult degenerate branch uniformly, even as the directions converge to dependence.

## 5. Dependent directions: eliminate the normal coordinate, then use a one-parameter critical-line pair cover

Three pairwise skew lines cannot contain a parallel pair, so dependent directions span a two-dimensional plane V_0. Choose physical orthonormal coordinates (C,z) with V_0 horizontal. Every carrier lies at a fixed height z_i. These heights are pairwise distinct because equal heights would make that pair coplanar. Reorder them with z_1 and z_2 the extreme heights and z_3 strictly between them. Let
\[
                  \lambda=\frac{z_3-z_1}{z_2-z_1}\in(0,1).
\]
The three projection coordinates t now range over a two-dimensional linear plane \(V\subset\R^3\); C is uniquely determined by t∈V. The distance differences from (10) additionally have normal-coordinate linear terms \(2(z_2-z_1)z\) and \(2(z_3-z_1)z\). (The common \(\|c\|^2\) cancels.) Eliminate z by subtracting λ times the first difference from the second. This gives a polynomial on V of the form
\[
             G(t)=\sum_{j=1}^3 q_j t_j^2+b\cdot t+d,\qquad
                    (q_1,q_2,q_3)=(\lambda-1,-\lambda,1),
\tag{14}
\]
where the horizontal affine terms may be arbitrarily extended off V. By (7), \(|G(t)|\le2s^2\). Every |q_j|≤1, and at least two are ≥1/2 in absolute value. These quantitative facts are independent of the spacing of the three physical heights and of the angles of the horizontal directions.

Use the ordinary Euclidean norm in the projection-coordinate plane V, not a physical-coordinate metric. Let \(g=\nabla_VG(t)\), the projection of \(2\operatorname{diag}(q)t+b\) onto V.

If \(\|g\|\ge16s\), move in V along the unit direction \(v=g/\|g\|\). The exact quadratic expansion has directional quadratic coefficient of absolute value at most one. Over the displacement \(u=s/2\) the polynomial has increased by at least \(8s^2-s^2/4>4s^2\). Starting in \([-2s^2,2s^2]\), continuity therefore gives a t' within scalar-vector distance s/2 on the fixed level curve
\[
                                      G(t')=2s^2,\qquad t'\in V.
\]
If the starting value equals the target, take t'=t. This level curve is the zero set of a nonconstant bounded-degree polynomial on the plane V (the high gradient ensures nonconstancy), possibly with singular components. All three selected labels are within scalar distance 2s of t'_j by (7). The degree-two plane curve and its affine band tests give O(m) candidate banks, hence (9).

If \(\|g\|<16s\), let n be a unit normal of V in projection-coordinate R³. For some real µ,
\[
                  2q_jt_j+b_j=\mu n_j+g_j,\qquad |g_j|<16s .
\tag{15}
\]
This identity follows simply by decomposing the full gradient into its component in V and its orthogonal normal component. It holds even if the restricted quadratic form (14) is extremely small or degenerate. Choose the two indices with \(|q_j|\ge1/2\). Their scalar projection coordinates are within 16s of
\[
                               \psi_j(\mu)=\frac{\mu n_j-b_j}{2q_j}.
\]
By (7) their selected label coordinates are within 17s. These two band centers are affine functions of the **one** real parameter µ. Their candidate lists have only O(m) total changes, since each scalar band endpoint equality is affine in µ (or identically true/false); all endpoint ties can again be counted separately. Each list contains \(O(\nu(A+1))\) labels. Keeping every across-list pair gives (9). This completes the uniform pair-cover lemma for all three pairwise skew lines. Neither close-to-coplanarity nor near-parallel projection directions require any quantitative exclusion.

## 6. Arbitrary spacing: one large neighboring gap already gives local occupancy

We now apply the lemma to the classes (1) without imposing a smallest gap within a class. Fix one class k and one assigned carrier. Set \(a=B^k,\ s=B^{k+1}\). Every member has both neighboring gaps less than s, while at least one neighboring gap is at least a. Divide the class into the labels whose gap to the next assigned site is at least a and those whose gap to the preceding site is at least a (a label may be in both). In increasing scalar order, any two distinct labels from the first subclass are at distance at least a, because the earlier one's next assigned site lies at least a farther right. In the second subclass the later one's preceding assigned site gives the same conclusion. Hence their union has at most \(2(1+d/a)\) labels in any scalar interval of length d. This is precisely (8) with ν=2, **even if the opposite gap is arbitrarily tiny**, and the designated maximum local gap condition of (7) holds. The neighbors used to prove (7) are always those of the full assigned stock, not those in a scale-restricted subset.

For each scale k and every pairwise skew triple of carriers, the uniform lemma gives a pair cover costing \(O(B^3)\) times the number of designated class labels on those three carriers. Summed over all triples, every class label occurs in at most \(\binom{g-1}{2}\) such sums. Summed over scales, every interior label belongs to exactly one class. Thus this entire cover costs \(O(N(g+1)^2B^3)\) pairs, even if the number of scales itself grows arbitrarily with N or precision. If a remaining trace hits at least three same-scale singleton labels on pairwise skew carriers, it contains a covered pair.

For a coplanar carrier pair, every singleton pair trace restricts to a two-point disk trace on their assigned union. As in the earlier packet, the planar paraboloid lifting gives a convex polytope edge for every two-point disk trace: perturb the separating functional to make the two labels uniquely lowest and second-lowest; the second-lowest vertex has an incident edge to some lower vertex by the tangent-cone descent property, hence to the lowest. The hull in R³ has O(m) edges (also when its affine dimension is smaller). All coplanar pairs together therefore cost O(gN) pairs. This completes (2) without any quantitative angle or spacing assumptions.

Finally, in a bounded-codegree r-uniform family, an endpoint label has degree at most \(C(N-1)/(r-1)\); at most 2g such labels exist. Any trace with multiple labels on one carrier contains a consecutive assigned pair, of which there are at most N overall. Charge these traces and all covered pairs at codegree at most C, giving (3). All other traces satisfy the asserted singleton condition, no coplanar pair, and at most two labels in each class. The extreme scale indices differ by at least \(\lceil r/2\rceil-1\), so the strict upper endpoint convention in (1) yields (4). Equations (5) and (6) follow as already calculated in Section 1.

This is an absolute pair-cover theorem, not a linear total/shallow trace-count theorem. Arbitrarily skew two-line examples still genuinely have quadratic two-point trace inventories, and many different r-traces may share a covered pair when the pair-codegree hypothesis is removed. The conclusion is exactly the sparse-incidence obstruction requested in this support class.
