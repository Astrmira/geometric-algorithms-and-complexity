# Two-real-hyperplane preservation of quaternionic quadratic syzygies

Packet173b proved exact preservation of the generic 2×4 degree-two syzygy space under any one linear hyperplane restriction, giving complete quaternionic residual rigidity on real seven-dimensional hyperplanes of H². Here we rigorously extend that result to **two real quaternionic-coordinate linear restrictions**, i.e. every real six-dimensional source subspace of H². The proof identifies a useful regular-sequence mechanism specific to the quaternionic real structure; it does not assume an arbitrary complex double specialization is regular.

## 1. Statement

Let A be any six-dimensional real linear subspace of \(\mathbb H^2\cong\mathbb R^8\). Suppose \(w(u)=(w_1(u),w_2(u))\) is a homogeneous-degree-two real quaternion-valued polynomial column on this real source A, satisfying \(u^*w(u)=\bar xw_1+\bar yw_2=0\) for \(u=(x,y)\in A\). Then
\[
                        w(u)=|u|^2 c-u(u^*c)                 \tag{1}
\]
for a fixed real quaternion column \(c\in\mathbb H^2\). The solution space has exactly real dimension eight. Every such solution is the restriction of a full-space projection-field solution of170.

Consequently, in any globally dimension-optimal continuous exact ordinary-ball W on source R¹⁰, k10, with chart denominator rank six and kernel dimension four, whose actual mixed frame is the same-chirality quaternion-module product \(B(u,v)=u v\) restricted to A×H, the entire quadratic subspace is canonical (6,4). This is a theorem about that real mixed-frame branch; it does not classify the other possible m10 mixed products or all possible chart ranks.

## 2. The graded cokernel image from the rank-one substitution

Use the generic M2×4 complex matrix with first row a, second row b, over \(R=\mathbb C[a_1,\ldots,a_4,b_1,\ldots,b_4]\), and the rank-one map \(M=X Y^T\), \(X\in\mathbb C^2,Y\in\mathbb C^4\). Write \(\eta:R\to S=\mathbb C[X_1,X_2,Y_1,\ldots,Y_4]\) for this substitution. Packet173b proved, by elementary monomial swaps, that ker η is the ideal of 2×2 minors. It also proved the following actual R-linear injection of its cokernel C into the polynomial domain:
\[
 \Psi:\operatorname{coker}M\hookrightarrow S,\qquad
      [q_1,q_2]\longmapsto X_2\eta(q_1)-X_1\eta(q_2).
\]
For clarity, cokernel degree d here refers to homogeneous-degree-d entries q. The proof of exact kernel in173b uses that a rank-one evaluated pair in the column line is \((X_1 f,X_2 f)\), write f=\(\sum Y_j f_j\), lift f_j from bihomogeneous degree(d−1,d−1), and absorb the remaining minor ideal by explicit two-column adjugate identities. Thus no nilpotent quotient-support issue is hidden.

The image of this graded injection in degree d is not just contained in, but is exactly the entire bihomogeneous subspace \(S_{(d+1,d)}\) for \(d\ge0\). Indeed for each monomial of that bidegree one can factor one X₁ or X₂ (because X-degree d+1>0), and the rest has bidegree(d,d), lifts to a polynomial in generic matrix entries by the rank-one substitution surjectivity. Assign that lift to q₁ or q₂ with appropriate sign to represent the monomial in Ψ. Conversely the displayed Ψ formula clearly has that bidegree. Therefore
\[
                         \Psi(C)=\bigoplus_{d\ge0} S_{(d+1,d)}.
                                                               \tag{2}
\]
This exact image description is the additional ingredient needed for a second specialization.

## 3. Two real quaternion-coordinate linear relations give coprime bilinear forms

Complexify the real quaternionic matrix representation of \(u=(x,y)\in H^2\) as in170. The quaternion-conjugated row \(u^*=(\bar x,\bar y)\) is represented by the generic complex 2×4 matrix M of its two 2×2 quaternion blocks, with eight independent complex linear entries. The arbitrary real six-dimensional source subspace A imposes two independent real linear equations \(l_1=l_2=0\) on those original real quaternion coefficients, which become independent complex-linear forms on the entries of M.

For any nonzero real-coordinate linear form l of this type, its rank-one substitution \(\eta(l)=X^T L Y\) is a nonzero complex bilinear form of matrix rank exactly two. To see this directly, represent the real-coefficient functional as
\(\operatorname{Re}(\bar x c_1+\bar y c_2)\) for a fixed real quaternion column \(c=(c_1,c_2)\ne0\), possible by the real Euclidean quaternion inner product. In the complex matrix representation, real part of a quaternion is half its matrix trace, so l is half the trace of M times the stacked 4×2 quaternion matrix representations of \(c_1,c_2\). Thus the 2×4 coefficient matrix L of the bilinear substitution is (up to scalar and transpose convention) the transpose of that stacked matrix. At least one nonzero real quaternion c_j has invertible complex matrix representation, with determinant \(|c_j|^2>0\), so L has rank two.

A complex bilinear form \(X^T L Y\) of matrix rank two is irreducible in the polynomial ring S. A nontrivial factorization would be into two linear homogeneous factors, and they could be taken bihomogeneous because the product has a single bidegree (the highest and lowest X-degrees, likewise Y-degrees, add in a domain). They would therefore have bidegrees (1,0),(0,1), whose product is rank-one bilinear, contradiction. The two forms \(\eta(l_1),\eta(l_2)\) are nonassociate as well: the rank-one substitution is injective on degree-one matrix-entry functions (all X_i Y_j distinct monomials), so proportionality would imply proportional l₁,l₂. Independent real-coordinate forms remain complex-linearly independent (their coefficients in the original real coordinate basis are real and independent, and the representation is invertible complex-linear). Hence these substituted bilinear forms are two coprime irreducibles in S.

This real-coordinate rank property is significant. We do not assert that an arbitrary pair of complex entry linear forms yields coprime substituted irreducibles; rank-one coefficient matrices could share factors.

## 4. The pair is a regular sequence on the actual generic cokernel

By173b \(l_1\) is a nonzerodivisor on C, since Ψ injects C into the domain S and acts by nonzero \(\eta(l_1)\). We show \(l_2\) is a nonzerodivisor on \(C/l_1 C\).

Suppose a homogeneous graded class q of degree d in C has \(l_2 q\in l_1 C\), say \(l_2 q=l_1 q'\). Apply Ψ:
\[
                   \eta(l_2)\Psi(q)=\eta(l_1)\Psi(q').
\]
Coprimality proved above forces \(\eta(l_1)\mid\Psi(q)\) in the unique factorization polynomial ring S. If q has degree d=0, its Ψ image is bihomogeneous degree(1,0), so this divisibility by nonzero degree(1,1) entails zero and hence q=0. For d≥1, its quotient f is bihomogeneous degree(d,d−1); by the exact graded image (2) it equals Ψ of some degree-(d−1) class q'' in C. Then Ψ(q)=\(\eta(l_1)\Psi(q'')=\Psi(l_1 q'')\), so q∈l₁C by injectivity. The same result for any inhomogeneous class follows by taking its graded components (the condition decomposes by homogeneous degrees). Thus multiplication by \(l_2\) is injective on the quotient \(C/l_1C\). This gives the desired regular sequence on the actual cokernel, not only on the rank-one coordinate ring.

Both l_i are independent linear functions, so the successive rings \(R/(l_1)\) and \(R/(l_1,l_2)\) are polynomial domains (after linear coordinates), and \(l_2\) remains nonzero after the first restriction. Also the cokernel of \(M\bmod l_1\) is exactly \(C/l_1 C\) by its defining quotient. Hence the elementary lifting proof of173b applies in succession.

Concretely a degree-d syzygy of a matrix modulo a nonzero linear l lifts to representative z with \(Mz=l q\), and if l is a nonzerodivisor on the matrix's cokernel then \(q=Mh\) for homogeneous degree-(d−1) h, so \(z-lh\) is an original degree-d syzygy. Conversely a generic syzygy restricting to zero is l times a degree-(d−1) syzygy, because the base ring is a domain. The generic degree-one syzygy space is zero (173b bidegree argument), and the surjective lifting then proves its successive specializations remain zero. For d=2 the restriction maps are therefore both surjective and injective (kernel would be l times a degree-one syzygy). By the generic dimension-four result170, the degree-two column syzygy space after the two real-coordinate restrictions has exactly complex dimension four.

This is an exact regular-sequence statement for two quaternionic-real restrictions. It does not assert that a third such restriction remains regular on the new cokernel.

## 5. The real quaternionic residual classification

Apply the preceding to the two columns of the complex stacked matrix representation of w, each a homogeneous quadratic syzygy for the specialized M. Their total complex solution dimension is eight, hence the actual real quaternionic linear equations on the six-dimensional real source A have real degree-two solution space dimension at most eight by complexification.

The full-space quaternion projection fields \(w(u)=|u|² c-u(u^*c)\) from170 certainly solve the exact perpendicular equation when restricted to A. They are still independently parameterized by c∈H², because for every nonzero c the right-linear quaternion functional \(u\mapsto c^*u\) has real kernel dimension four in H². It intersects the six-dimensional real A in dimension at least two, by elementary dimension counting in R8. Pick nonzero u in that intersection; then \(u^*c=0\), and the field evaluates to \(|u|²c\ne0\). Thus the restricted real family has dimension eight. It accounts for the whole equation kernel by the upper bound, proving (1) exactly.

For the stated optimal W branch, the necessary graph reduction165 gives the exact components on source A×H:
\[
               U=|u|^2,\ E=|v|^2+H(u),\
     F=u v+w,\qquad w\perp uH,\quad |w|^2=U H.
\]
Orthogonality to the whole quaternion line means \(u^*w=0\), so formula (1) applies. Its norm identity is \(H=U|c|²-|u^*c|²\). The invertible real source shear \(v'=v-u^*c\) and feature replacements
\[
                   F'=F-Uc=u v',\qquad
                    E'=E-2c\cdot F'-U|c|^2=|v'|^2
\]
are exactly those of170/173b and preserve the entire W. Thus this actual quadratic space is canonical (6,4), with real norm-product multiplication \(u v'\) restricted to A. No full eight-square frame completion of the nonextendable quaternion module is implied. This settles its residual-invariance branch by a genuinely independent quaternionic polynomial mechanism.

## 6. Controls

Native exact replay computes specialized real quaternionic degree-two coefficient ranks on several rational real codimension-two planes by modular elimination, verifies eight independent restricted projection fields on each, and checks actual source shear/ordinary-ball powers on rational six-dimensional-source-module data. The universal regular-sequence and real projection assertions follow from the algebraic proof above, not sampled rank estimates.
