# Complete quadratic residual structure for three free coefficients in the real eight-dimensional normed multiplication frame

This theorem treats the first missing-normal dimension (five) where the general four-squares divisibility lemma168 no longer applies. The residual geometry is controlled by a quaternion Hopf-type quadratic vector and two exact polynomial syzygy computations. It shows a rigid dichotomy between a full square norm-product linear residual graph and a quaternion-module linear residual graph. It is a structural theorem for the mixed split (8,3,8), not an assumption that all residuals use a completed octonion frame.

## 1. Setting and graph dichotomy

Consider any real normed bilinear multiplication \(B:\mathbb R^8\times\mathbb R^3\to\mathbb R^8\). Square coefficient normalization makes
\[
                  B(u,v)=v_0 u+v_1J_1u+v_2J_2u
\]
with real skew-orthogonal anti-commuting J₁,J₂. Write \(K=J_1J_2\), also skew-orthogonal, anticommuting with J₁,J₂. We choose a fixed completion of these two J to a seven-generator real skew-orthogonal pairwise anticommuting frame \(J_1,\ldots,J_7\) on R⁸, whose construction is made explicit below; this lets us distinguish the five missing linear fields J₃,...,J₇ from the additional quaternion-module direction K. Let w(u) be any real homogeneous quadratic residual satisfying
\[
                  w(u)\perp u,\ J_1u,\ J_2u,\qquad
                              |w(u)|^2=|u|^2 H(u)              \tag{1}
\]
with H homogeneous quadratic.

**Theorem.** Exactly the following alternative descriptions suffice for all such residual-induced feature spaces
\[
          W=\operatorname{span}(U=|u|^2,E=|v|^2+H,F=B(u,v)+w(u)).
\]
Either:
* w is of the form \(\sum_{j=3}^7\ell_j(u) J_j u\) with all \(\ell_j\) real homogeneous-linear, giving a full \((8,8,8)\) norm-product linear residual graph with the other five coefficients missing from the free block; or
* after an invertible real-linear source shear and basis change of the actual homogeneous quadratic features, W is a quaternion-module residual graph \(U=|u|^2,E'=|v'|^2+\lambda(u)^2,F'=B(u,v')+\lambda(u)K u\), with real homogeneous-linear λ. In an isometric quaternion-module identification \(u\in\mathbb H^2\) this is just componentwise multiplication by a scalar quaternion with three free real coordinates and one linear missing coordinate.

The alternatives need not define disjoint congruence classes, and the second is not an assertion that K can be included in the fixed seven-generator frame. On the contrary K commutes with the five complement J's rather than anticommutes. The structure describes all residuals in (1) as actual degree-two subspaces.

In particular by the optimal graph reduction of165 this applies to any globally least-dimensional W on source R¹¹, k10, equipped with a chart of denominator rank eight and kernel dimension three. We prove here the precise residual graph reduction; additional PSD-topological classification or alternate denominator ranks require separate arguments.

## 2. Explicit full-frame and quaternion-module coordinates

The pair J₁,J₂ makes R⁸ a sum of two quaternionic real four-dimensional modules: start with a unit e, the four vectors \(e,J_1e,J_2e,J_1J_2e\) are orthonormal and span an invariant quaternion block; its orthogonal complement is invariant and likewise quaternionic. Choose orthonormal coordinates (x,y)∈H×H so that
\[
                    J_1=\operatorname{diag}(L_i,-L_i),\qquad
                    J_2=\operatorname{diag}(L_j,-L_j),\qquad
                    K=\operatorname{diag}(L_k,L_k),
\]
where \(L_i,L_j,L_k\) denote standard left quaternion multiplication. The change of sign in the second block can always be realized by a choice of basis in that block: multiplication by k conjugates both i and j to their negatives. Define
\(J_3=\operatorname{diag}(-L_k,L_k)\) and \(J_4=\begin{pmatrix}0&-I\\I&0\end{pmatrix}\). Let J₅,J₆,J₇ be the equal-off-diagonal block matrices with the right quaternion multiplication by i,j,k respectively as their equal blocks. Quaternion multiplication directly verifies that all seven J matrices are skew-orthogonal and anticommute pairwise. This is the same square frame construction as166 from the mixed-chirality four-block normal form. Thus \(u,J_1u,\ldots,J_7u\) are an orthogonal real frame of common length |u| for u≠0.

Alternatively, the same triple J₁,J₂,K makes the source H² carry a **same-chirality** quaternion-module structure: choose real orthogonal identification of each four-dimensional block so J₁,J₂ act as right multiplication by i,j. Then K is minus the right multiplication by k (because of composition order of right operators; change coefficient sign for the missing coordinate). Such identification follows from standard left/right quaternion isometries in each invariant block and the fact that K is their product. In that identification, orthogonality to u,J₁u,J₂u means the quaternionic Hermitian row \(u^*w=\bar x w_1+\bar y w_2\) is a scalar cubic times the missing quaternion imaginary basis unit (up to sign). Orthogonality to all four fields would give \(u^*w=0\), the degree-two kernel classified in170. These two coordinate viewpoints need not coincide as identical basis matrices; they are related by fixed real orthogonal changes and are used for the two arguments below.

## 3. The complete 48-dimensional space of degree-two tangencies

Ignore the norm divisibility part of (1) for the moment. We first prove that every real homogeneous quadratic w perpendicular to u,J₁u,J₂u has a unique decomposition
\[
                          w(u)=\sum_{j=3}^7\ell_j(u) J_j u
                                                  +\lambda(u)K u
                                                               \tag{2}
\]
with six arbitrary real homogeneous-linear coefficient functions. In particular the space of such tangencies has real dimension 48. We will not deduce this from a sampled linear algebra rank.

For an upper bound on dimension, use the quaternion-module viewpoint. The real linear map from the homogeneous quadratic tangency space to a real homogeneous cubic P given by \(u^*w=P(u) k\) (with an irrelevant sign convention for k) has kernel the full quaternionic perpendicular condition \(u^*w=0\), whose real degree-two solution space has dimension eight by170. Complexify the quaternion matrix representation: \(u^*\) becomes a generic complex 2×4 matrix M of eight independent linear variables, and the stacked matrix representation of w is 4×2. The equation has the form
\( M W=P(u)\,K_0\)
where \(K_0\) is the fixed invertible complex 2×2 matrix representing the nonzero missing imaginary quaternion unit. At every complex matrix M of rank≤1, the left side has rank≤1, so P must vanish there (otherwise the right side has rank two). Thus the image real cubic space embeds after complexification in the complex space of homogeneous cubics vanishing on the generic 2×4 rank-one matrix variety.

This latter dimension is exactly forty, by an elementary parametrization count. Pull a cubic back by \(M=a b^T\) with a∈C²,b∈C⁴. The target is the space of bihomogeneous polynomials of bidegree (3,3) in a,b, dimension \(\binom{4}{1}\binom{6}{3}=4\cdot20=80\). The map onto that space is surjective: any such monomial can be factored into three entries \(a_i b_j\) by independently ordering its three a factors and three b factors. The source degree-three space in eight matrix variables has dimension \(\binom{10}{3}=120\). Hence the kernel (cubics vanishing on all rank≤1 matrices, which are all parametrized this way) has dimension 120−80=40. Therefore the real degree-two tangency dimension is at most \(8+40=48\).

For the lower bound, the five missing full-frame vectors J₃u,...,J₇u and K u are all perpendicular to u,J₁u,J₂u. Their six-times-eight linear coefficient family in (2) has dimension exactly 48. Indeed the five full-frame vectors are independent for u≠0, so their linear component fields are independent. To see that adjoining K u supplies eight further independent linear component fields, suppose \(K u\lambda(u)=\sum_{j=3}^7\ell_j(u)J_j u\) as polynomials with λ real linear. Take inner products with the full missing vectors; write \(U=|u|^2\) and \(q_j(u)=\langle J_j u,K u\rangle\). Then
\[
                        \lambda q_j=U\ell_j,\qquad j=3,\ldots,7 .
\]
If λ nonzero, the irreducible real quadratic U is coprime to this linear polynomial, so U would divide every q_j. But in the explicit full-frame block coordinates, \(q_3=-|x|^2+|y|^2\), which is not a scalar multiple of U. Contradiction. Thus λ=0 and every ℓ_j=0. The 48 fields are indeed independent. Combining with the upper bound proves (2), uniquely for the fixed frame choice. The argument only used the real tangencies, not any assumption of residual norm positivity.

## 4. Hopf-vector linear syzygies and the exact norm-divisibility dichotomy

In the explicit full-frame block coordinates of §2, the five scalar quadratics \(q_j=\langle J_j u,K u\rangle\) are, listing q₃ first,
\[
                       \left(-|x|^2+|y|^2,\ 
                           2\bar x k y\text{ (four real components)}\right).
                                                               \tag{3}
\]
Indeed q₃ has the displayed difference of norms. For \(J_4(x,y)=(-y,x)\) its pairing with \(K(x,y)=(kx,ky)\) is \(2\langle x,ky\rangle=2\operatorname{Re}(\bar xky)\). For an equal-off-diagonal block \(J(x,y)=(y a,x a)\) with a one of imaginary i,j,k, the same pairing is twice the corresponding imaginary component of \(\bar x k y\): expand the real quaternion trace, using \(\overline{\bar xky}=-\bar ykx\). Thus (3) holds with the stated ordering of real quaternion coordinates. Equivalently replace y by the isometric variable Y=k y to obtain the standard quaternion Hopf quadratic vector \((-|x|^2+|Y|^2,2\bar xY)\). Its components satisfy \(\sum q_j^2=U^2\) also by expanding \(Ku\) in the orthogonal full frame complementary to u,J₁u,J₂u.

We need the precise real linear-coefficient syzygy space
\[
         \sum_{j=3}^7 \ell_j(u) q_j(u)=U h(u)
              \quad (\ell_j,h\text{ homogeneous real-linear}). \tag{4}
\]
It has dimension exactly eight, and all its solutions are
\[
               \ell_j(u)=\langle J_j u,c\rangle,\qquad
                          h(u)=\langle K u,c\rangle            \tag{5}
\]
for one fixed c∈R⁸. To prove the dimension bound without a toolchain assumption, use (3) in (x,Y) variables. Write the scalar coefficient of the difference-of-norms as \(\ell_0=\lambda_x(x)+\lambda_Y(Y)\), the remaining four coefficients as a quaternion-valued linear map \(M_x(x)+M_Y(Y)\), and h as \(h_x(x)+h_Y(Y)\). Evaluate (4) at Y=0 and at x=0 respectively; this forces \(h_x=-\lambda_x,\ h_Y=\lambda_Y\). Comparing the two mixed bidegrees of the remaining quaternion inner products gives
\[
       \langle \bar xY,M_x(x)\rangle=|x|^2\lambda_Y(Y),\qquad
       \langle \bar xY,M_Y(Y)\rangle=-|Y|^2\lambda_x(x).
\]
For each nonzero x the map \(Y\mapsto\bar xY\) is an invertible real linear quaternion multiplication, so the first identity uniquely determines M_x(x) from \(\lambda_Y\). For each nonzero Y, the map \(x\mapsto\bar xY\) is also invertible real-linear, so the second uniquely determines M_Y(Y) from \(\lambda_x\). Thus the complete solution space has dimension at most \(4+4=8\).

The eight-parameter family (5) satisfies (4) exactly: full orthogonal frame expansion gives
\[
          \sum_{j=3}^7 J_j u\,\langle J_j u,c\rangle
                =U c-\sum_{j=0}^{2} A_j u\,\langle A_j u,c\rangle,
      \qquad A_0=I,\ A_1=J_1,\ A_2=J_2 ,
\]
and pairing both sides with Ku annihilates the free three terms. It is injectively parameterized by c: if all \(\langle J_j u,c\rangle\) vanish for all u then any one invertible J_j forces c=0. Hence (5) is exactly the entire solution space of (4).

Now decompose w by (2). The squared norm is
\[
             |w|^2=U\left(\sum_{j=3}^7\ell_j^2+\lambda^2\right)
                                          +2\lambda\sum_{j=3}^7\ell_j q_j .
\]
If λ=0 then w is the full-frame missing linear residual stated in the first branch and its norm quotient H=\(\sum\ell_j^2\) by (1), exactly the corresponding graph. If λ is not the zero polynomial, U irreducible and coprime to λ, so norm divisibility in (1) forces (4). By (5),
\[
                     w=U c-\sum_{j=0}^{2} A_j u\,\langle A_j u,c\rangle
                                              +\lambda K u .
\]
The free coefficient vector \(B_u^T c=(\langle A_j u,c\rangle)_{j=0}^2\) is real-linear in u. Use the invertible real-linear source shear \(v'=v-B_u^T c\) and feature changes
\[
                 F'=F-U c=B(u,v')+\lambda K u,\qquad
                             E'=E-2c\cdot F+U|c|^2.
\]
Because \(|F|^2=UE\) by (1) and \(B(u,v')+\lambda K u\) uses four orthogonal equal-length fields, comparing \(|F'|²\) gives \(E'=|v'|^2+\lambda^2\) after canceling U. The feature replacement (U,E,F)→(U,E',F') is invertible real-linear, so the homogeneous quadratic subspace W is unchanged. This is exactly the quaternion-module graph with three free coefficient variables and one scalar linear missing parameter, proving the second alternative.

This proves a complete algebraic residual dichotomy, not merely a dimension count or necessary condition. In particular the difference between full-frame linear fields and the additional quaternion-module direction is precisely governed by the Hopf quadratic syzygy (4), and actual norm divisibility reduces the mixed possibility to one of the two graph types.

## 5. Scope and controls

The theorem applies to all mixed (8,3,8) norm compositions and genuine degree-two tangencies, after the stated exact norm-frame coordinate changes. The norm-product geometry in the two graph types is real Euclidean; quaternion language encodes explicit real coefficient matrices rather than an alternative distance. In the optimal continuous ordinary-ball context, the graph variables come from the necessary full feature basis reduction165. This packet does not itself decide all canonical congruence or PSD-rank topology of source dimension eleven; those require subsequent invariant and other-split arguments.

The native checks independently compute the real degree-two tangency coefficient rank by modular elimination (288 variables, rank240), verify a 48-field independent basis, the exact Hopf vector q and its linear-syzygy matrix rank, actual norm-divisible fields in both alternatives, true source shear/feature equivalence and ordinary-ball physical powers for rational examples. The proofs above provide the dimension counts and universality independently of finite matrix sampling.
