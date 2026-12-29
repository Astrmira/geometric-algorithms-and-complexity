# Seven all-circle reference anchors of normalized rank six: genuine simple pole and second-normal-column repair

The preceding full-rank seven-circle and six-circle reference-family results use mixed rows linear in the scaled global height \(\zeta=z/s\), adjusted to vanish on the actual anchors by a uniformly conditioned rank-seven normalized feature evaluation. The first nonaffine low-rank seven-circle case has rank six, so that adjustment is not automatic. Here the **genuine simple-pole** subcase admits a precise remedy: adding the single normalized second-height feature \(\zeta^2\) raises the reference rank to seven, its coefficient in the *adjusted rows* is only \(O(s)\), and multiplying the row by \(s\) gives a bounded physical \(z^2\) coefficient. The physical saddle argument then works without losing the real residual scale.

## 1. Reference rank-six genuine-pole classification

Keep the fixed seven-circle reference setup and actual normal perturbation at scale \(s\), \(c_0 h^2\le s\le C_0h\), of the preceding seven-equation theorems. The seven distinct reference points lie on one fixed proper circle in a reference affine plane's unit two-sphere; the reference radius of that plane's sphere intersection is bounded below by a fixed positive constant. Their real fixed offset values are \(\zeta_j\). Assume the actual seven anchors are the weighted evaluation reconstruction anchors of the true original seven moving-equation residual problem at mean scale \(h^3\); all original degree-two restrictions vanishing at these real anchors have pointwise coefficient-norm bound \(O(e_i h^3)\).

For completeness the circular admissible affine multiplier space \(\mathcal A\) consists of the real trig-degree-one functions \(L\) for which the seven values \(\zeta_j L(v_j)\) fit a real trig-degree-two polynomial \(Q_L\). The projected quadratic evaluations have rank five on the seven distinct circular nodes. The normalized mixed feature evaluation \(Q(y)+\zeta L(y)\) has reference rank \(5+(3-\dim\mathcal A)\). Consider the nonaffine rank-six case: \(\dim\mathcal A=2\). Choose independent circular multipliers \(L_1,L_2\) with their degree-two interpolants \(Q_1,Q_2\). Their elimination polynomial
\[
                       v^3(Q_1L_2-Q_2L_1)
\]
has degree at most six and vanishes at all **seven** distinct nodes, so is identically zero. The previous six-circle algebraic gcd classification therefore applies directly, with one additional node. In the present genuine simple-pole case, the real multipliers share one unit-circle root \(v_0\), not among the seven nodes, and their common ratio is
\[
                   \zeta(v)=\frac{N(v)}{v(v-v_0)},\qquad
                          \deg N\le3,\quad N(v_0)\ne0 .            \tag{1}
\]
The genuine simple pole means the numerator does not cancel the common factor. As in that classification, the multipliers have no other common circular root; at least one multiplier has a simple zero at \(v_0\). All seven fixed offsets agree with (1) at their own nodes.

The coprime multiplier case would force affine offsets (dimension three, not the present rank-six case). The cancelled simple-pole case yields affine offsets except possibly at the one common-root node; that is a different branch and is not assumed here.

## 2. Why \(\zeta^2\) provides exactly the missing feature direction

Let \(\mathcal F_1\) denote the reference normalized feature space of degree-two polynomials \(Q(y)\) and mixed affine-height terms \(\zeta L(y)\). On the circle these restrict to \(Q\in\mathcal T_2\), \(L\in\mathcal T_1\). Suppose for contradiction the vector of seven values \(\zeta_j^2\) belonged to the column span of \(\mathcal F_1\). Then there would be \(Q\in\mathcal T_2,L\in\mathcal T_1\) such that
\[
                           \zeta_j^2=Q(v_j)+\zeta_j L(v_j)
                           \quad(j=1,\ldots,7).
\]
Write \(T(v)=v^2Q(v)\) (degree at most four) and \(\ell(v)=v L(v)\) (degree at most two). Using (1) and multiplying by \(v^2(v-v_0)^2\) gives the ordinary polynomial
\[
                 N(v)^2-T(v)(v-v_0)^2-N(v)\ell(v)(v-v_0).
\]
Its degree is at most six, and it vanishes at the seven distinct actual reference nodes, none equal to the pole. It is therefore identically zero. But at \(v_0\) its value is \(N(v_0)^2\ne0\), a contradiction.

Thus the normalized reference feature evaluation becomes rank seven on adjoining the single column \(\zeta^2\). This proves the independence using all seven real reference nodes, not an asymptotic or numerical linear-algebra assumption.

## 3. Actual exact mixed rows with an \(O(s)\) second-height coefficient

Represent each reference mixed row as \(Q_k(y)+\zeta L_k(y)\), choosing the sign of \(Q_k\) so the row vanishes at the reference lifted nodes. In the enlarged feature set \(Q(y)+\zeta L(y)+a\zeta^2\), its extra coefficient is initially zero. Select seven feature columns with an invertible reference evaluation minor, possible by §2. The actual normalized anchor coordinates differ by \(O(s)\) from their fixed reference coordinates under the physical radial-normal sphere perturbations. Thus the same seven-column actual evaluation matrix is invertible with a bounded inverse. Correct the coefficients of each reference row on these columns to annul its values at all seven **actual real anchors**. All corrections are \(O(s)\).

The resulting exact rows have the form
\[
                   Q_{k,s}(y)+\zeta L_{k,s}(y)+a_{k,s}\zeta^2,
                       \qquad  a_{k,s}=O(s),
\]
with \(Q_{k,s},L_{k,s}\) converging at rate \(O(s)\) to their fixed reference coefficients. The quadratic-height correction is the key:
\[
                        b_{k,s}=a_{k,s}/s=O(1).
\]
Multiplying the exact row by \(s\) gives an original **bounded-coefficient** physical degree-two restriction
\[
                       f_{k,s}(x)
                       =s Q_{k,s}(y)+zL_{k,s}(y)+b_{k,s}z^2,
                       \quad z=n\cdot x-c,\quad
                           y=\operatorname{proj}_{n^\perp}x/\rho.  \tag{2}
\]
Its original coefficient norm is uniformly bounded, because \(Q,L,b\) are bounded and \(\rho>0\) is fixed. By its actual anchored zeros the weighted reconstruction gives
\[
                                 |f_{k,s}(x_i)|\le C e_i h^3 .     \tag{3}
\]
We have *not* assumed a normalized \(\zeta^2\) row of order-one coefficient in the unscaled equation: multiplying such a row by \(s\) would leave a coefficient of order \(1/s\) on \(z^2\), defeating the physical residual bound. Only the small correcting coefficient \(O(s)\) is used. Nor do we assume \(b_{k,s}\) has a reference limit.

## 4. Same fixed physical baseline; the extra term preserves the crucial comparison error

All seven reference nodes are on the same fixed proper circle, with actual height \(z_j=O(s)\), and the actual tilted affine circle-plane residual has value \(O(s^2)\) at every actual anchor. The previous physical saddle lemma's geometric reduction applies unchanged: actual labels have height \(O(e_i s)\), and for small \(e_i h\) they are near the reference circle, with the adjusted circular-plane residual \(O(e_i\gamma)\) by the actual weighted reconstruction. Using the true original sphere equation gives a fixed baseline surface
\[
       X(\phi,z)=r(z)(e_1\cos\phi+e_2\sin\phi)
                    +w(z)m+(c+z)n,
\quad w(z)=\rho a-ca z/\rho,\quad
 r(z)=\sqrt{1-(c+z)^2-w(z)^2},
\]
with positive bounded-below radius in a fixed small height neighborhood of zero. Every such label has a true angle \(\phi_i\) and keeps its true height \(z_i\), and
\[
                          |x_i-X(\phi_i,z_i)|\le C e_i\gamma .     \tag{4}
\]
Large \(e_i h\) labels have a fixed reference-point diameter bound as before.

Evaluate (2) on this baseline, writing \(Y(\phi,z)=\operatorname{proj}_{n^\perp}X/\rho\). The \(z^2\) term is **unchanged exactly** in restoring the true baseline point at the same height. Thus the residual comparison remains
\[
               |f_{k,s}(\phi_i,z_i)|
                            \le C e_i[h^3+\gamma(s+|z_i|)] .       \tag{5}
\]
This is the same physical small residual-gradient matching estimate as before; no \(b_s z^2\) error term has been introduced. The baseline pullback is of bounded format and has uniformly bounded derivatives on fixed angle/height neighborhoods, since \(b_s\) is bounded.

## 5. Saddle proof with bounded but possibly nonconvergent quadratic-height coefficient

Away from the one common root of the reference \(L_k\)'s, one multiplier is bounded away from zero. At small physical heights and small \(s\),
\[
                \partial_z f_{k,s}= L_{k,s}(Y)+s Q_{k,s,z}(Y)
                                      +z L_{k,s,z}(Y)+2b_{k,s}z
\]
has nonzero magnitude bounded below on a fixed neighborhood. The error (5) is \(O(e_i\gamma)\) there. At fixed angle, IVT gives a regular baseline-row root changing true height by \(O(e_i\gamma)\), as before.

Near the fixed common root angle \(\phi_0\), choose a multiplier \(L\) with a simple zero there (the same genuine common simple-root property as in the prior six-circle classification). In local physical coordinates \(u=(t,z)=(\phi-\phi_0,z)\), calculate at the origin the **actual** Hessian \(A_s\) of the selected adapted row (2). Its entries satisfy
\[
 \begin{split}
      (\operatorname{Hess}f_s)_{tt}(0,0)&=O(s),\\
      (\operatorname{Hess}f_s)_{tz}(0,0)&=L'(p(\phi_0))+O(s),
                                           \qquad L'(p(\phi_0))\ne0,\\
      (\operatorname{Hess}f_s)_{zz}(0,0)&=O(1)+2b_s=O(1),\\
                         |\nabla f_s(0,0)|&=O(s).
 \end{split}
\]
Consequently \(\det A_s\) is negative and bounded away from zero for small \(s\), and the inverses \(A_s^{-1}\) have uniformly bounded norm. The potentially nonconvergent \(b_s\) affects only the bounded \(zz\) entry; the crucial mixed derivative stays nonzero and the \(tt\) entry tends to zero. This is the correct replacement for assuming a fixed \(C^2\) limiting row.

The third derivatives on the fixed baseline box are uniformly bounded, since \(Q_s,L_s,b_s\) and the positive-radius baseline derivatives are bounded. Therefore in a fixed sufficiently small neighborhood the Hessian stays uniformly close to its own \(A_s\). The contraction map \(u\mapsto u-A_s^{-1}\nabla f_s(u)\) gives an actual critical point \(u_s=O(s)\) as in the previous physical saddle theorem. Integration of the Hessian along line segments gives, on a smaller fixed box,
\[
                            c\,\|u-u_s\|\le\|\nabla f_s(u)\|
                                                   \le C\|u-u_s\|.
\]
No assumption that \(b_s\) converges or that the critical value is zero is required.

For a true label with \(u_i=(\phi_i-\phi_0,z_i)\) within distance \(h\) of this actual critical point, (4) gives \(O(e_i h)\) physical distance to its baseline reference point. All these labels have the true diameter-layer linear net. Otherwise \(r_i=\|u_i-u_s\|\ge h\); since \(z_s=O(s)\), \(s=O(h)\), we have \(s+|z_i|\le C r_i\). The physical row error (5) is then \(O(e_i\gamma r_i)\), while its derivative has magnitude at least \(c r_i\). Choose its largest coordinate derivative. On an interval of length \(K e_i\gamma\) in that coordinate the derivative changes by \(O(e_i\gamma)\), smaller than half its current magnitude provided the fixed large-error cutoff \(e_i h\) is sufficiently small. Hence IVT gives a regular root whose actual physical baseline point is within \(O(e_i\gamma)\) of the target.

The actual regular-zero family of the finitely many bounded-format baseline row equations is a uniformly bounded collection of one-parameter semialgebraic graph pieces as in the physical saddle theorem. All regular targets have true \(O(e_i\gamma)\) physical approximation to these fixed curve families. The earlier arbitrary-vector bounded-format curve first-moment theorem and fixed threshold division with the finite reference-point/high-error parts prove the full \(O(R)\) all-direction separated spherical strong net.

## 6. Scope

The addition of \(\zeta^2\) is a **reference-rank repair using a small adjustment coefficient**, not a wholesale conversion to second-order normalized residual rows at scale \(s^{-2}\). It closes the genuine simple-pole normalized-rank-six seven-circle family. The other nonaffine rank-six possibility is the cancelled common factor with six affine circular offsets and one exceptional node. There the reference vector \(\zeta^2\) can already belong to the old feature span (e.g. affine square plus a single exceptional-value spike); the rank argument in §2 does not apply. That is a distinct remaining case, as are changing reference geometry and arbitrary full stock anchor degenerations. The user's original unrestricted seven-equation bare first-moment question is not asserted solved.


## 7. Exact independent physical replay
The replay uses seven rational projected circle points with offsets \(1/t\), where none of the stereographic parameters \(t\) is zero. The unaugmented rank is exactly six and adding \(\zeta^2\) raises it to seven. Two genuine rational \(S^3\) banks at \(h=2^{-20},2^{-40}\), \(s=h/2\), have 18 distinct points across banks and actual weighted maximum-volume anchors. The exact replay checks 72 basis volumes, 126 Cramer bounds, 18 physical reconstruction bounds, 28 exact adjusted row zeros, 36 bounded physical row inequalities, 18 tilted circle-plane inequalities, and 648 separated-score margins. The corrected second-height coefficients stay bounded with one tending to \(-15/16\), and the selected simple-root row has negative Hessian determinant tending to \(-4\). This verifies the actual rank-repair mechanism and physical scale on exact inputs; the uniform regular-curve and saddle arguments above supply the theorem beyond these two banks.