# Two exact algebraic mechanisms for the remaining octonion-sized mixed multiplication branches: codimension-two square completion and quaternionic same-chirality residual rigidity

These are independent structural lemmas for actual norm-composition feature geometry, needed for the source-dimension-twelve optimum. The first fills a genuine gap between hyperplane and full-square completion. The second treats a possible square-input orthogonal multiplication which is **not** a restriction of a full eight-octonion frame; its residual nevertheless cannot produce a genuinely deformed quadratic space. We do not claim a general arbitrary-size orthogonal-multiplication extension theorem.

## 1. Codimension-two real normed multiplication completion

**Lemma.** Let \(B:\mathbb R^d\times\mathbb R^t\to\mathbb R^{d+2}\) be a real normed bilinear multiplication, d even, with full output linear span d+2. Then it extends in its first input by two dimensions to a real normed multiplication \(\widetilde B:\mathbb R^{d+2}\times\mathbb R^t\to\mathbb R^{d+2}\), preserving the actual original B after isometric coordinates on the input and output. In particular every (6,6,8) real norm multiplication with full output span eight extends to (8,6,8), and by166 that square-input multiplication extends further to (8,8,8).

For the proof, write its t coefficient isometries \(A_1,\ldots,A_t:\mathbb R^d\to\mathbb R^{d+2}\), so \(B(u,v)=\sum v_iA_i u\), \(A_i^T A_i=I_d\) and \(A_i^TA_j+A_j^TA_i=0\) for i≠j. Normalize \(A_1=\binom{I_d}{0}\) by an orthogonal output choice. For \(\alpha\in\mathbb R^{t-1}\) write
\[
       A(\alpha)=\sum_{j=1}^{t-1}\alpha_j A_{j+1}
                  =\binom{K(\alpha)}{W(\alpha)},\qquad
          K(\alpha)^T=-K(\alpha),\qquad
       K(\alpha)^T K(\alpha)+W(\alpha)^T W(\alpha)=|\alpha|^2 I_d .
                                                               \tag{1}
\]
Here K is d×d, W is 2×d, each entry homogeneous-linear in α. The norm identities give these equalities exactly. Full output span implies W is not identically zero.

Because K is real skew, \(W^T W=|\alpha|^2 I_d+K^2\) commutes with K. Its nonzero eigenvalues occur with even multiplicity: the nonzero eigenvalues of the symmetric matrix K² occur on its skew-orthogonal rotation invariant real planes and their direct sums, of even dimensions, and the zero eigenspace of K² is ker K of even dimension since d and rank K are even. Thus every real eigenspace of K² has even dimension, and the same holds for the translated eigenvalues of \(W^T W\). The latter has rank≤2, so it is either zero or rank two with one repeated nonzero eigenvalue. In particular, for all real α
\[
                   W(\alpha)W(\alpha)^T=\mu(\alpha)I_2,\qquad
             \mu(\alpha)=\tfrac12\operatorname{tr}(W W^T)\ge0 .
                                                               \tag{2}
\]
The quadratic polynomial μ is not identically zero by full output span. The set μ>0 is a nonempty real open set.

Let \(w_1^T,w_2^T\) be the two rows of W, i.e. w_i viewed as column vectors in R^d. On μ>0 these form an orthogonal basis of im \(W^T\) with the same squared norm μ. That two-plane is K-invariant by (1). Thus there is a unique real scalar \(\lambda(\alpha)\) with
\[
          K w_1=\lambda w_2,\qquad K w_2=-\lambda w_1,\qquad
          \lambda=\frac{\langle K w_1,w_2\rangle}{\mu}.
\]
The numerator is a real homogeneous cubic polynomial in α, and the denominator the homogeneous quadratic μ. The squared-norm identity (1), restricted to this plane, gives
\[
                            \lambda(\alpha)^2=|\alpha|^2-\mu(\alpha).
                                                               \tag{3}
\]
This is initially valid on μ>0 and hence an equality of rational functions by polynomial identity. In the real polynomial unique factorization domain \(\mathbb R[\alpha]\), a rational function whose square is a polynomial is itself a polynomial: reduce numerator f and denominator g coprime; \(f^2=(|\alpha|^2-\mu)g^2\) forces every irreducible factor of g to divide f, so g is constant. Thus λ extends to a polynomial, homogeneous linear by the original degrees (or identically zero). No choice of a pointwise square root or inconsistent sign is being made; its sign came from the oriented two-row coefficient formula.

Define the homogeneous-linear matrix
\[
      J(\alpha)=\begin{pmatrix}K(\alpha)&-W(\alpha)^T\\
                      W(\alpha)&L(\alpha)\end{pmatrix},\qquad
                   L(\alpha)=\begin{pmatrix}0&\lambda(\alpha)\\
                                             -\lambda(\alpha)&0\end{pmatrix}.
\]
It is skew. On μ>0 its orthogonality-scaling identity \(J^TJ=|\alpha|^2 I_{d+2}\) follows from the known top-left block (1), the exact cross identity \(K W^T+W^T L=0\) from the oriented K-action on w₁,w₂, and the bottom-right block \(W W^T+L^T L=(\mu+\lambda^2)I_2=|\alpha|^2 I_2\). Since all matrix entries now polynomial, this holds for every α, including μ=0. Accordingly
\[
                    \widetilde B(x,v)=
                  \left(v_1 I_{d+2}+J(v_2,\ldots,v_t)\right)x
\]
satisfies \(|\widetilde B(x,v)|^2=|x|^2|v|^2\) for all real x,v: skewness cancels the v₁ cross term. Its first d columns are exactly the original coefficient matrix B by construction. This proves the lemma.

The proof does not assume a global choice of extension for individual coefficient isometries is compatible: the rational orientation λ and UFD identity (3) produce one exact linear simultaneous extension. The even-d hypothesis controls the rank-two deficiency and is essential to this argument. If W≡0 after normalization then original output span is only d, excluded in the statement. We make no assertion about extension under weaker output-span hypotheses.

## 2. Square-input (8,4,8) classification by the chirality of three skew generators

For a real norm composition \(B:\mathbb R^8\times\mathbb R^4\to\mathbb R^8\), normalize its first square coefficient to I, leaving three skew-orthogonal pairwise anticommuting matrices J₁,J₂,J₃. Their product \(K=J_1J_2J_3\) is a symmetric orthogonal involution, commuting with each generator. Each eigenspace of K is invariant under J₁,J₂, hence has real dimension a multiple of four: starting from any unit vector e in an invariant subspace, \(e,J_1e,J_2e,J_1J_2e\) are orthonormal and span an invariant quaternion block, whose orthogonal complement is invariant too. Thus the eigen-dimensions are (4,4), (8,0), or (0,8).

If both signs occur, identify the two four-dimensional blocks so J_i on them are negatives of one another for i=1,2,3. To justify this, on each block J₁,J₂ can be represented as two standard quaternion multiplication units; J₃ is determined by the sign of their triple product. An isometric change anticommuting with the first two units, e.g. multiplication by their product, identifies the first two with their negatives on the other block, and the opposite K eigenvalue ensures the third is then also the negative. Thus in these coordinates
\(J_i=\operatorname{diag}(P_i,-P_i)\) for i=1,2,3, with P₁,P₂ standard left quaternion matrices. The matrix \(J_4=\begin{pmatrix}0&-I\\I&0\end{pmatrix}\) is skew-orthogonal and anticommutes with all three. The three equal-off-diagonal block matrices having as equal blocks the three standard right imaginary quaternion multiplication matrices supply J₅,J₆,J₇, by the same commutant argument of166. Hence this **mixed-chirality** multiplication extends to a complete (8,8,8) norm frame.

If K is +I or −I, the triple has the same chirality on both quaternion four-blocks. Identify each block with a copy of H on which J₁,J₂ act by right multiplication by i,j, with their product determining the sign of J₃; choose a sign of the third imaginary coefficient input to put it in the standard right-k convention. Thus, after orthogonal real source/output/parameter coordinates,
\[
                           B(u,v)=u v,\quad
                         u=(x,y)\in\mathbb H^2,\ v\in\mathbb H,
                                                               \tag{4}
\]
where multiplication means componentwise right quaternion multiplication by scalar v. This same-chirality case need not extend to a full eight-dimensional norm frame: in fact adding another skew matrix anticommuting with the three would have to anticommute with K=±I, impossible. The next lemma shows that its residual is still removable at the optimal quadratic-subspace level. We do not evade the nonextendability by falsely identifying it as an octonion restriction.

## 3. Complete quadratic syzygy classification in the same-chirality case

**Lemma.** Let u=(x,y) in the real quaternionic vector space \(\mathbb H^2\) and let \(w(u)=(w_1(u),w_2(u))\) have real homogeneous quadratic polynomial components. Suppose
\[
                 \bar x\, w_1(u)+\bar y\,w_2(u)=0
                            \quad\text{as a quaternion identity}.
                                                               \tag{5}
\]
Then there is a fixed quaternion column \(c\in\mathbb H^2\) such that
\[
                       w(u)=|u|^2 c-u(u^*c),\qquad
             u^*c=\bar x c_1+\bar y c_2,\quad |u|^2=|x|^2+|y|^2 .
                                                               \tag{6}
\]
This characterizes *all* such degree-two residuals, even without assuming norm divisibility.

We first establish the needed elementary polynomial syzygy dimension. For a generic complex 2×4 matrix of independent linear variables with first row \(a_1,\ldots,a_4\) and second row \(b_1,\ldots,b_4\), consider a homogeneous-degree-two polynomial column z=(z₁,...,z₄) satisfying both row equations
\[
                    \sum_i a_i z_i=0,\qquad\sum_i b_i z_i=0 .
\]
Split each z_i into its bidegree components (2,0),(1,1),(0,2) in the a and b variables. The equations split degree-by-degree because the variables are independent. In the second row equation the pure a-quadratic component gives \(\sum b_i z_i^{(2,0)}=0\), whose coefficients of independent b_i force each such component zero. Similarly the first row equation forces all pure b-quadratic components zero. Thus
\(z_i=\sum_{j,k}C_{ijk}a_j b_k\)
for complex constants C. The first row equation forces \(C_{ijk}=-C_{jik}\) (including zero repeated-index entries), by comparing coefficients of a_i a_j b_k; the second requires \(C_{ijk}=-C_{kji}\) by comparing a_j b_i b_k. These transpositions generate all permutations, so C is fully alternating in its three indices. Conversely every fully alternating C satisfies both equations by antisymmetry. Its coefficient space has dimension \(\binom43=4\) over C. This computes the entire degree-two syzygy space directly.

Now complexify the real quaternion variables in (5) using the standard invertible complex-linear matrix representation from160:
\(q\mapsto\begin{pmatrix}q_0+\mathrm i q_1&q_2+\mathrm i q_3\\-q_2+\mathrm i q_3&q_0-\mathrm i q_1\end{pmatrix}\),
with quaternion conjugate represented by adjugate. The row of quaternion conjugates \((\bar x,\bar y)\) becomes a generic complex 2×4 matrix: its eight complex entries are independent linear coordinates, since both the representation and quaternion conjugation are invertible linear maps on the underlying complex coefficient spaces. The stacked matrices of (w₁,w₂) form a 4×2 homogeneous quadratic polynomial matrix Z. Equation (5) is exactly the zero product of the generic 2×4 matrix with this Z. For each of its two columns the preceding syzygy argument applies, giving complex dimension 4+4=8. The original quaternion equation is a real linear system in the real homogeneous polynomial coefficients of w, and its complexification is exactly this matrix system via invertible linear coordinate changes. Hence its real kernel dimension is at most (indeed equals) eight.

On the other hand, the fields in (6) are real homogeneous quadratic and satisfy (5), since \(u^*u=|u|^2\) is a real scalar and quaternion multiplication associative. The real-linear map from c to these fields is injective: for any nonzero c choose a nonzero u in its quaternion-orthogonal complement (a nontrivial quaternion line, e.g. kernel of the nonzero right-quaternion-linear functional \(u^*c\) after conjugation). Then the field value \(w(u)=|u|^2c\ne0\). More explicitly solve \(c^*u=0\), a nonzero right-linear map H²→H, whose kernel has quaternion dimension one. Thus these fields provide an eight-dimensional real solution space. Dimension counting with the exact syzygy bound proves (6) for every solution.

For completeness this is a polynomial kernel classification, not a pointwise decomposition on u≠0: c is a single fixed quaternion column, and the identity holds at every real u including zero.

## 4. Consequence for actual optimal quadratic spaces with the same-chirality split

Consider a globally optimal W in source dimension m=12,k=10, with one chart of denominator rank s=8,t=4 and same-chirality mixed multiplication (4). The general optimal graph reduction of165 yields
\[
     U=|u|^2,\quad E=|v|^2+H(u),\quad F=u v+w(u),\qquad
                  w\perp u\mathbb H,\quad |w|^2=U H(u),
\]
with all eight F components and the two norms spanning the actual W. Orthogonality to the entire quaternion line \(u\mathbb H\) is exactly \(u^*w=0\): the real Euclidean inner product with all u v equals the real inner product of v with \(u^*w\). Thus lemma (6) applies. Its quaternionic scaled-projection formula gives
\[
                    |w(u)|^2=U^2|c|^2-U|u^*c|^2,\qquad
                         H(u)=U|c|^2-|u^*c|^2 .
\]
In particular H is real homogeneous quadratic and nonnegative, in agreement with (2). Use the invertible real-linear source shear \(v'=v-u^*c\). Then the entire quadratic-feature tuple transforms as
\[
                  F=u v'+U c,\qquad
                E=|v'|^2+2c\cdot (u v')+U|c|^2 .
\]
The inner product equality here is the standard real adjoint identity for componentwise right quaternion multiplication, and follows directly by expanding \(|v'+u^*c|^2\). Thus \(F'=F-U c=u v'\), and \(E'=E-2c\cdot F'-U|c|^2=|v'|^2\); this is an invertible real change of homogeneous quadratic feature basis. Consequently W is exactly congruent to the canonical (8,4) block space for the same-chirality mixed quaternion-module multiplication.

This is conceptually different from forcing mixed multiplication to extend: its residual is removable without extension. The real physical ordinary-ball chart for that canonical W exists by156 for its actual normed multiplication. The result alone does not fully classify all original m12 optimum W, since the full octonion-frame-completable branch still requires its own lower-rank PSD/moduli analysis.

## 5. Consequences for the mixed-frame possibilities in source dimension twelve

For m12 global optimum k10, p8 and s,t≤8, so the allowed splits are (4,8),(5,7),(6,6),(7,5),(8,4). The mixed multiplication in (6,6) extends to full norm frame by §1 and166. In (5,7),(7,5), hyperplane-input extension of166 applies with four skew coefficients and the four-to-seven completion169. In (8,4) the preceding chirality dichotomy applies exactly; mixed signs extend full frame, same sign forces canonical W by §4. In (4,8) it is already canonical by the square-output theorem157 (and its transpose mixed frame is subject to the same chirality dichotomy if needed).

For every full-frame-completable branch with s≥5, the missing directions number \(8-t\le4\), so the new divisibility/residual-linearity lemma168 applies. Thus all such actual optimal W become full square-product norm blocks restricted to a real linear auxiliary-input graph \(z=z_v+L(u)\), with a linear residual. Together with the removable same-chirality branch this reduces the entire m12 optimal geometry to a sharply delimited setting. Further topology and canonical congruence of those norm-block graph spaces need separate proof. This packet intentionally reports the two proved algebraic mechanisms and their precise scope, not an automatic complete m12 rank-stratum classification.

## 6. Controls

Native replay independently evaluates the codimension-two simultaneously recovered linear extension on rational partial multiplication matrices and their actual square extensions, directly verifies the exact degree-two quaternionic syzygy coefficient-rank calculation by modular elimination with eight independent real projection fields, and checks the projection norm identity, real source shear and true ordinary sphere powers in rational same-chirality examples. Finite controls do not replace the polynomial and dimension arguments.
