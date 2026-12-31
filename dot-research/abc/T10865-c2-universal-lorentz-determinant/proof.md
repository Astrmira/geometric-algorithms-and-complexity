# Universal Lorentz-cone and determinant-rank rigidity of optimal quadratic spaces from a projective Stiefel–Whitney obstruction

This theorem goes beyond every individual quaternion or octonion construction. It applies to arbitrary W at the globally optimal power-of-two dimensions of163a, even when their residual structures or congruence classes are completely unknown. It proves a universal convex and algebraic structure for their actual PSD quadratic matrices, using a vector-bundle obstruction on real projective space.

## 1. Precise theorem

Let W⊂Sym_m(R) contain a positive definite form and admit an entire-space continuous exact ordinary-ball lift into its minimal finite target dimension m+k−1, \(k=\dim W>1\). Let a chosen such chart have denominator rank s with kernel dimension t=m−s and mixed norm multiplication output rank p from156. Assume
\[
                   k=p+2,\qquad r=p-t\le s-1,\qquad
                            \binom{p-1}{r}\equiv1\pmod2 .      \tag{1}
\]
The first is the sharp mixed-span dimension equality for an optimal chart; p≥s,t and s,t≥1 by156. The second says m≥p+1. These hypotheses hold for *every* globally dimension-optimal W in each sharp interval \(D+1\le m\le D+\rho(D)\) of163a with p=D a power of two. Indeed k=D+2 there and p≤k−2=D, whereas global optimal composition lower bound forces p≥D. The binomial parity in (1) holds because all coefficients in row D−1 are odd. For D=1 the case r=0 is immediate.

**Theorem.** There is a basis \((U,E,F_1,\ldots,F_p)\) of W in which the actual positive-semidefinite coefficient cone is exactly
\[
          q=aU+cE+b\cdot F\succeq0
             \quad\Longleftrightarrow\quad
                    a,c\ge0,\quad \Delta=4ac-|b|^2\ge0.       \tag{2}
\]
Thus the cone is a genuine Lorentz (second-order) cone, not only contained in one, for every chart satisfying (1). Every nonzero boundary PSD matrix has rank at most p, or equivalently nullity at least m−p. Interior forms are positive definite.

Fix any real linear source basis, so \(Q(a,c,b)\) is the actual real symmetric m×m matrix representing that quadratic form. Its determinant is
\[
                   \det Q(a,c,b)=\Delta^{\,m-p}\,R(a,c,b),
                      \qquad \deg R=2p-m,                     \tag{3}
\]
where R is a nonzero real homogeneous polynomial (including a nonzero constant if the degree is zero), hyperbolic with respect to every PSD-interior direction. On the nonzero PSD boundary, the actual lower-rank-than-p locus is exactly
\[
              \{[a,c,b]\text{ on the nonzero PSD boundary}:
                      \operatorname{rank}Q<p\}
                  =\{[a,c,b]\text{ there}:R(a,c,b)=0\}.         \tag{4}
\]
If the rank equals p at a boundary ray, R is strictly positive there (in any positive real ray representative). Thus a single hyperbolic residual factor of degree \(2p-m\) controls the entire lower-rank boundary locus of this spectrahedral representation. A linear source congruence multiplies the determinant by a positive constant and transports its PSD cone and rank loci; the conclusions are not an artifact of source matrix coordinates.

No classification of every individual W or all their congruence moduli is implied by (2)–(4). The earlier point/sphere/projective-plane rank strata remain different representations of this universal Lorentz cone.

## 2. Exact general optimal graph reduction

We recall and generalize the feature argument used in161–162 to retain full scope for arbitrary p. From the necessary homogeneous Lorentz-coordinate criterion155 and factorization/SOS reduction156, use affine source changes and whitening to write the exact full feature basis as
\[
 \begin{split}
         d&=\delta+|u|^2,\quad\delta>0,\quad u\in\mathbb R^s,\ v\in\mathbb R^t,\\
    \Lambda&=A(u)v+b_0(u),\quad A(u)=A_0+A_{\mathrm{mix}}(u),\\
          e&=|v|^2+2(c_0+C u)\cdot v+e_0(u),\qquad
                             d e=|\Lambda|^2 .                 \tag{5}
 \end{split}
\]
All components are polynomials of degree at most two; A_mix is homogeneous-linear in u; \(A_{\mathrm{mix}}(u)^TA_{\mathrm{mix}}(u)=|u|^2I_t\). The mixed multiplication \(B(u,v)=A_{\mathrm{mix}}(u)v\) has p-dimensional physical output span S and norm \(|B|^2=|u|^2|v|^2\). Physical space dimension is m+k−1, not assumed equal to p. The pure-v quadratic restriction of W is exactly span of |v|²: d and spatial components have zero such block, while e has its indicated positive block. Thus the subspace \(W_0\) with zero pure-v block has dimension k−1=p+1 and is spanned by the degree-two parts of d and all spatial component polynomials. Its mixed projection has rank p, precisely from the components of B, so its kernel is exactly span of the nonzero pure-u form |u|². This uses \(k=p+2\) and would fail in nonoptimal subspaces with extra pure-u forms.

Write \(b_{0,2}(u)\) for the pure homogeneous quadratic part of b₀. Every physical component functional perpendicular to S annihilates all mixed components, so its projection of \(b_{0,2}(u)\) must be proportional to |u|² by that kernel calculation. Hence the S-perpendicular vector part is \(d_\perp|u|^2\) for a fixed vector \(d_\perp\in S^\perp\). Translate the physical chart by \(-d_\perp\) (replace \(\Lambda\) by \(\Lambda-d_\perp d\), e by \(e-2d_\perp\cdot\Lambda+|d_\perp|^2d\)). This is a genuine Euclidean operation, preserves the exact full homogeneous basis and SOS identity, leaves A(u) unchanged, does not change the linear map C because \(A_{\mathrm{mix}}^T d_\perp=0\), and makes \(b_{0,2}(u)\in S\).

Compare the v-linear coefficients in (5) and take their highest u-degree. This gives \(A_{\mathrm{mix}}(u)^Tb_{0,2}(u)=|u|^2 C u\). Use the invertible linear source shear \(v'=v+C u\), yielding \(\Lambda=A(u)v'+b'_0(u)\) with \(b'_0=b_0-A(u)Cu\). Its homogeneous quadratic pure-u residual is \(w(u)=b_{0,2}(u)-A_{\mathrm{mix}}(u) C u\) in S, with \(A_{\mathrm{mix}}(u)^T w(u)=0\). The constant A₀ term in the shear only affects lower-degree parts. The new e has no mixed quadratic term by exact square completion, and has pure-u homogeneous quadratic part \(H(u)\). At v'=0 the quartic terms in the SOS identity give \(|w(u)|^2=|u|^2 H(u)\).

Identifying S isometrically with R^p, dropping the prime on v, and taking degree-two parts of the entire full polynomial basis, we obtain
\[
 \begin{split}
     U&=|u|^2,\qquad E=|v|^2+H(u),\qquad F=B(u,v)+w(u),\\
     |B(u,v)|^2&=U|v|^2,\quad w(u)\perp B(u,\mathbb R^t),\quad
               |w(u)|^2=U H(u),\qquad |F|^2=U E.              \tag{6}
 \end{split}
\]
Their \(p+2\) components give exactly W: the degree-two parts of the full basis span W, these are all the surviving components after the stated changes, and they are independent because of the independent mixed forms, E's pure-v block and U's pure-u block. In particular H≥0 on all u by (6), and E≥0. No hypothesis about quaternion or Clifford residual form, shape of H, surjectivity of any associated sphere map, or explicit continuous classification is made.

## 3. A nonvanishing characteristic class forces all required residual zeros

Use the real projective space of u directions \(P=RP^{s-1}\), and let \(\gamma\) be its real tautological line bundle with first Stiefel–Whitney class x. For each [u], define \(S_{[u]}=B(u,\mathbb R^t)\subset\mathbb R^p\) and \(Q_{[u]}=S_{[u]}^\perp\). The im-space is independent of the nonzero representative u, its dimension is t because \(B_u^TB_u=|u|^2I_t\), and it varies continuously (the projector is \(B_u B_u^T/|u|^2\)). These are genuine rank-t and rank-r vector subbundles of the trivial p-plane bundle. More particularly S is isomorphic to \(\gamma^{\oplus t}\): the bilinear map sends the fiber \(u\otimes v\) of \(\gamma\otimes\mathbb R^t\) to the vector B(u,v), yielding a continuous fiberwise invertible linear map onto S. Consequently \(S\oplus Q=\epsilon^p\) as a real bundle.

Use the standard total Stiefel–Whitney class identities in the ring \(H^*(RP^{s-1};\mathbb F_2)=\mathbb F_2[x]/(x^s)\):
\[
             w(S)=(1+x)^t,\qquad
             w(Q)=(1+x)^{-t},\qquad
          w_r(Q)=\binom{t+r-1}{r}x^r
                         =\binom{p-1}{r}x^r .
\]
The coefficient expansion of \((1+x)^{-t}\) is the ordinary formal binomial expansion, with signs irrelevant mod 2. By (1), for r>0 the top class is nonzero. The same is true when restricting to **any** linear projective RP^r inside RP^{s−1}, since the tautological line restricts to its standard tautological line and x^r is its nonzero top cohomology generator. Thus any continuous section of the rank-r bundle Q has a zero on each such RP^r: otherwise a nonvanishing section on that RP^r spans a trivial rank-one direct summand (take its orthogonal complement), forcing its top Stiefel–Whitney class to vanish by the Whitney product formula. For r=0 the fiber is the zero space, so every section is zero everywhere; this is the same conclusion without using a rank-zero obstruction. No transversality of the section or special shape of its zero set is required.

Fix c>0 and any b∈R^p. The homogeneous quadratic residual w of (6) yields a continuous section
\[
       \sigma_{b,c}([u])=\frac{w(u)}{|u|^2}
                              +\frac1{2c}\operatorname{proj}_{Q_{[u]}} b
                                     \ \in Q_{[u]}.             \tag{7}
\]
The first summand is even and invariant under nonzero scaling by homogeneity; the second is also well-defined on projective lines. Thus (7) has a zero on every linear RP^r by the top-class argument. This is the conceptual mechanism: topological geometry of the missing mixed-output bundle forces real residual zeros even when the quadratic residual field is not known explicitly.

## 4. Universal Lorentz PSD cone and boundary nullity

The homogeneous quadratic form \(q=aU+cE+b\cdot F\) has the exact dependence on v from (6). If q is PSD, then c≥0 by restricting to u=0. If c=0, any nonzero b has nonzero pairing with some B(u,v₀), because the mixed output spans all of R^p. At that fixed u, varying v=\lambda v₀ gives an affine function of real \(\lambda\) with nonzero slope, so q takes a negative value. Hence c=0 requires b=0 and a≥0, leaving the pure U ray if nonzero.

Suppose c>0. For fixed u, the unique minimizer over v is \(v_*=-B_u^T b/(2c)\), a real-linear function of u because B is bilinear. For u≠0, completing in v and then in the residual perpendicular component gives the exact identity
\[
 \begin{split}
   \min_v q(u,v)&=aU+cH(u)+b\cdot w(u)
                                    -|B_u^Tb|^2/(4c)\\
      &=U\left(a-\frac{|b|^2}{4c}
                  +c\left\|\frac{w(u)}{U}
                       +\frac{\operatorname{proj}_{Q_{[u]}}b}{2c}
                      \right\|^2\right).                       \tag{8}
 \end{split}
\]
Indeed \(|B_u^Tb|^2=U\|\operatorname{proj}_{S_{[u]}} b\|^2\), w belongs to Q, and \(|w|^2=U H\). By the existence of a zero of (7), (8) takes value \(U(a-|b|²/(4c))\) for some nonzero u. Thus if \(a<|b|²/(4c)\) the real source homogeneous form is not PSD. The reverse implication for a≥|b|²/(4c) is immediate from (8) on u≠0 and \(q(0,v)=c|v|²\). This proves exactly (2). If c>0 and the inequality is strict, (8) is strictly positive for u≠0, while at u=0 and v≠0 the value is \(c|v|²>0\). So the Lorentz-cone interior consists of positive definite represented matrices, not just PSD interiors relative to a degenerate family.

At a nonzero boundary ray c>0, Δ=0. Its nullspace is a real linear subspace of the source R^{s+t}, since a PSD quadratic form has zero set exactly the kernel of its symmetric matrix (by orthogonal diagonalization). Formula (8) shows that for each u in the projection of that kernel there is exactly one v in the kernel, the minimizer v_*(u), and u=0 forces v=0. Denote this projected linear kernel by K⊂R^s and its dimension by d₀, so d₀ is the actual full quadratic nullity. For every nonzero u, \([u]\in\mathbb P(K)\) if and only if (7) vanishes there. This is not an assumed linear structure on a general vector-bundle zero set; it is forced here by the PSD quadratic form and the exact unique-minimizer identity.

If \(d_0\le s-r-1\), choose an (r+1)-dimensional real linear subspace of R^s disjoint from K except zero, possible by selecting any complement to K and taking r+1 independent vectors in it. Its projectivization is a linear RP^r on which (7) has no zero. This contradicts §3. Therefore
\[
                    d_0\ge s-r=s+t-p=m-p .
\]
Consequently every such boundary matrix has rank ≤p. The c=0 nonzero PSD ray is U of rank s≤p, so the same conclusion holds for every boundary ray, including the omitted endpoint of the finite y=b/(2c) chart. This proves the rank theorem.

## 5. Universal determinant power and the exact lower-rank locus

Write the actual symmetric source coefficient matrix as \(Q(a,c,b)\), whose entries depend linearly on its \(p+2\) real coefficients. Its determinant P is a nonzero homogeneous polynomial of degree m, because a=c=1,b=0 lies in the PD interior just proved. Let \(\Delta=4ac-|b|^2\). For each \(c>0\) and every real b set \(a_0=|b|²/(4c)\). At that real boundary point the matrix rank is at most p. Consider
\[
                          Q(a_0+\tau,c,b)=Q(a_0,c,b)+\tau Q_U .
\]
Every coefficient of \(\tau^j\) in its determinant with \(j<m-p\) vanishes: by multilinearity in the columns, such a term retains \(m-j>p\) columns of the rank≤p matrix and so has dependent columns. This is an actual determinant-order statement at every such real boundary parameter.

To infer divisibility in the original real polynomial ring, work first in the localized ring \(\mathbb R[c,c^{-1},b_1,\ldots,b_p][a]\) and divide by the monic power \((a-|b|^2/(4c))^{m-p}\). Equivalently take the remainder coefficients in powers of \(a-a_0\). Each is a Laurent polynomial in the c,b parameters, and is identically zero because it vanishes for the entire open set c>0 and all b by the above determinant expansion. Thus the monic power divides P in the localized ring. The polynomial \(\Delta\) is primitive linear in a over the base unique factorization domain \(\mathbb R[c,b]\), with coprime coefficient 4c and constant term \(-|b|^2\); it is irreducible over its fraction field and hence irreducible in the original polynomial ring, and coprime to c. (This includes p=1, since c and \(b_1^2\) are coprime.) Therefore the localized divisibility yields original polynomial divisibility by \(\Delta^{m-p}\). We obtain (3) with \(\deg R=m-2(m-p)=2p-m\ge0\) (since s,t≤p). The quotient is a nonzero homogeneous real polynomial.

We prove the exact zero-locus assertion, not only that a larger nullity suffices for vanishing. At a nonzero PSD boundary ray with c>0 let d₀ be its actual nullity. The form U=|u|² is positive definite when restricted to the actual nullspace because the kernel projection to u is injective, as shown in §4. In an orthonormal basis splitting the kernel and its orthogonal complement, \(Q(a_0,c,b)+\tau Q_U\) has block form
\[
 \begin{pmatrix}
      H_0+\tau H_1 & \tau L\\
      \tau L^T &\tau K_0
 \end{pmatrix},
\]
where H₀ is positive definite on the orthogonal complement and K₀ positive definite on the kernel. Its determinant for sufficiently small \(\tau>0\), by the Schur complement, is
\[
  \det(H_0+\tau H_1)\ \tau^{d_0}\
             \det\big(K_0-\tau L^T(H_0+\tau H_1)^{-1}L\big).
\]
The leading coefficient of order d₀ is strictly positive, hence this determinant vanishes at \(\tau=0\) to exactly order d₀. Along this line \(\Delta=4c\tau\). Divide by \(\Delta^{m-p}\) in (3): R at the boundary is zero exactly if \(d_0>m-p\), i.e. rank<p, and strictly positive if \(d_0=m-p\). The c=0 nonzero boundary ray is pure U, a>0,b=0; vary c by positive τ instead. The perturbing E is positive definite on this pure-U kernel because u=0 there and E=|v|². The identical Schur complement argument applies with \(\Delta=4a\tau\), giving the same exact equivalence and positivity. There is no reliance on a generic simple eigenvalue or an assumed transversal deformation in the coefficient space. This proves (4) for all nonzero PSD boundary rays.

Finally R is hyperbolic with respect to any interior PSD direction \((a_e,c_e,b_e)\). By definition a real homogeneous polynomial is hyperbolic with respect to e if it is positive at e (or can be normalized so) and each real coefficient-space line x+\(\tau e\) has only real roots in \(\tau\). The determinant P has this property for every positive definite Q(e): along a line conjugate the matrix pencil by \(Q(e)^{-1/2}\) to see real eigenvalues of the symmetric matrix, hence all real polynomial roots. Since \(\Delta(e)>0\), the quotient R(e)>0. A complex root of the univariate polynomial R(x+\(\tau e\)) would also be a root of P(x+\(\tau e\)) by the exact factorization (3), impossible. Its leading coefficient R(e) is nonzero by homogeneity, so this gives hyperbolicity (constant case vacuous). In particular its hyperbolicity component containing the Lorentz interior contains that whole interior since R is nonzero there. No external determinant representation theorem for arbitrary hyperbolic polynomials is being asserted.

## 6. Consequences and scope

This theorem supplies an invariant unification of the formerly model-specific rank strata. In the entire p=4 global-optimal regime:
* m5: every PSD determinant contains the Lorentz factor once and the residual has degree three; the genuine RP² lower-rank branch of161 is a zero locus of that cubic on the boundary cone.
* m6: the universal Lorentz factor power is two, residual degree two, with the actual two canonical rank strata of162.
* m7: power three, residual degree one.
* m8: power four, residual degree zero, so every nonzero PSD boundary matrix has exactly rank four even without any explicit classification.

For p=8 and m9..16 the same PSD cone and determinant-rank theorem now applies to **all** globally optimal continuous exact W, including arbitrary unknown octonionic or other subspace realizations. For m=D+1 in the further power-of-two intervals, the explicit noncanonical suspended-RP² family164 supplies actual sharp-structure examples, but the universal theorem does not depend on that construction. More generally (1) gives the same conclusion for non-power-of-two composition ranks satisfying its precise binomial-parity condition. Cases with \(k>p+2\) or where the indicated top characteristic class vanishes are not covered.

The proof joins the physical Lorentz homogeneous basis of exact real ordinary-ball geometry, real bilinear norm composition, Stiefel–Whitney theory of the projective complementary bundle, and the order of vanishing of actual symmetric PSD matrix determinants. The top class forces universal residual zeros on every sufficiently large projective direction subspace, not just a generic expected-dimension argument. This is why it yields actual positive-semidefinite cone equality and a sharp algebraic rank locus even before solving the residual-moduli classification.

## 7. Controls

The native controls evaluate the top-binomial parity for the power-of-two intervals and actual symmetric source matrices/determinants in canonical quaternion models and explicit partial-Clifford noncanonical optimal spaces. They test exact Lorentz determinant orders, residual factor values and rank relations for genuine PSD boundary matrices using rational arithmetic and verify nonzero source nullity. They do not replace the characteristic-class argument or its universal quantifiers.
