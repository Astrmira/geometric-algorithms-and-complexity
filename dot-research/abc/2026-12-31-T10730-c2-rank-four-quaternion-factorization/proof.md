# Every globally optimal dimension-five quadratic space with denominator rank four is a quaternion residual space

This packet removes the construction-family hypothesis of159 for the entire prescribed denominator rank-four branch. The main tool is an exact factorization theorem for homogeneous quadratic tangent vector fields on the quaternion norm quadric. This is a result about genuine ordinary-ball exact lifts, not an abstract matrix-rank analogy.

## 1. Quaternion factorization lemma

**Lemma.** Identify R⁴ with the real quaternions. Let w:R⁴→R⁴ have homogeneous degree-two real polynomial components. Suppose
\[
                u\cdot w(u)=0,\qquad
                |w(u)|^2=|u|^2 H(u)                            \tag{1}
\]
as polynomial identities, for a real homogeneous quadratic H (zero is permitted). Then either
\[
                   w(u)=\ell(u)\,u\quad\text{for all }u,
                  \qquad\text{or}\qquad w(u)=u\,\ell(u)
                                                                    \tag{2}
\]
where \(\ell:\mathbb H\to\operatorname{Im}\mathbb H\) is a real linear map. In either case \(H(u)=|\ell(u)|^2\). The choice of left versus right need not be unique in special cases; the assertion is existence of at least one entire polynomial factorization, not pointwise choice of ruling.

### Proof by complexification and the irreducible rank-one quadric

Use the real quaternion algebra embedded in complex 2×2 matrices by
\[
 u_0+u_1 i+u_2 j+u_3 k\longmapsto
 U=\begin{pmatrix}u_0+\mathrm i u_1&u_2+\mathrm i u_3\\
               -u_2+\mathrm i u_3&u_0-\mathrm i u_1\end{pmatrix}.
\]
Here \(\mathrm i\) is the complex scalar and i,j,k are quaternion basis elements. This is an algebra map, with quaternion conjugation corresponding to adjugate and norm squared to determinant. Its complex-linear extension in the four coefficient variables is invertible onto all complex 2×2 matrices. Let \(W(U)\) be the associated matrix with quadratic-polynomial entries representing w. Both identities (1), being real polynomial identities, hold over the complexification as well. In particular
\[
 \det W(U)=(\det U)H(U),\qquad
 \det(U+\eta W(U))=\det U+\eta^2\det W(U)
                                      \quad(\eta\in\mathbb C), \tag{3}
\]
the latter because polarization of the norm squared has mixed coefficient \(2u\cdot w(u)=0\).

On any nonzero rank-one complex matrix U, (3) yields \(\det W(U)=0\) and \(\det(U+W(U))=0\). Thus W(U) has rank≤1 and U+W(U) rank≤1. When W(U) is nonzero, write U=a b^T, W=c d^T with nonzero a,b,c,d in C². If both pairs a,c and b,d were linearly independent, their sum would be invertible because it factors as \([a\ c][b\ d]^T\). Consequently rank≤1 of the sum forces common row space or common column space. The same conclusion in weak containment form is trivial for W(U)=0. Equivalently at least one of the following two matrix polynomial conditions holds:
\[
            W(U)\operatorname{adj}U=0
           \quad\text{or}\quad \operatorname{adj}U W(U)=0.     \tag{4}
\]
For the first condition, the image of adj U is ker U, so W adj U=0 is exactly annihilation of the same kernel, i.e. row-space containment; the second means image containment because ker adj U=im U. These are ordinary polynomial entry equalities.

Crucially one can choose a single alternative globally on the rank-one quadric. The hypersurface \(\det U=0\) is irreducible over C: it is the rank-at-most-one variety parameterized surjectively by \(U=a b^T\) with a,b∈C², or equivalently the polynomial \(U_{11}U_{22}-U_{12}U_{21}\) is irreducible (primitive linear in U_22 over C[U_11,U_12,U_21], and irreducible over its fraction field). More elementarily, pull the entries in (4) back under this parameterization. Every product of an entry of \(W(ab^T)\operatorname{adj}(ab^T)\) and an entry of \(\operatorname{adj}(ab^T)W(ab^T)\) vanishes at every a,b by (4), including the zero matrix. Thus each product is a polynomial identity in the four complex variables a,b. The polynomial ring is an integral domain; if an entry of the first matrix is not the zero polynomial, every entry of the second is identically zero. Otherwise all entries of the first are identically zero. Surjectivity of the parameterization establishes that one entire matrix in (4) vanishes on the whole rank-one quadric. This argument does not assume continuity of a choice of ruling.

Each of its entries is homogeneous cubic and is divisible by det U in the polynomial ring C[U_11,U_12,U_21,U_22]. An elementary verification of divisibility is as follows. On the chart U_11≠0, every such entry vanishes on \(U_{22}=U_{12}U_{21}/U_{11}\). Regard the entry as a polynomial in U_22 over C[U_11,U_11^{-1},U_12,U_21], divide by the monic polynomial \(U_{22}-U_{12}U_{21}/U_{11}\); the remainder is zero by the vanishing identity, so det U divides the entry after localizing at U_11. The irreducible det U is coprime to U_11 in the original unique factorization domain, hence already divides the entry there. This proves divisibility without any additional smooth-chart premise.

If the first alternative vanishes, write \(W(U)\operatorname{adj}U=(\det U)\,\mathcal L(U)\) with \(\mathcal L\) a homogeneous-linear polynomial matrix. Right multiplication by U gives \((\det U)W(U)=(\det U)\mathcal L(U)U\), so cancellation in the integral domain yields \(W(U)=\mathcal L(U)U\) identically. The other alternative gives \(W(U)=U\mathcal L(U)\) in the same way.

The linear coefficient matrix here comes from a **real quaternion-valued linear polynomial** on the original real coordinates. Indeed the divided identities before canceling are the quaternion polynomial identities \(w(u)\bar u=|u|^2\ell(u)\) or \(\bar u\,w(u)=|u|^2\ell(u)\). Each real quaternion component of their left side is a real homogeneous cubic. Divisibility after complexification and the invertible linear matrix-coordinate transformation says that each is divisible by the real scalar polynomial \(|u|^2\) over C. Its unique quotient is real by coefficient-wise complex conjugation of the original polynomial identity, and homogeneous linear by degrees. Finally \(\langle u,\ell(u)u\rangle=|u|^2\operatorname{Re}\ell(u)\) and similarly for right multiplication. Thus tangency in (1) forces the real part of the linear quaternion coefficient to vanish identically. Norm multiplication gives \(|w|^2=|u|^2|\ell|^2\); comparison and cancellation show H=|\ell|². This proves the lemma.

## 2. Necessary exact normal form of an optimal rank-four continuous lift

Consider any positive-definite-containing W⊂Sym_5(R), k=6, admitting an entire-space continuous exact ordinary-ball lift into minimal finite physical dimension m+k−1=10. Assume one such chart has denominator homogeneous quadratic rank four, i.e. s=4,t=1. This covers the situation of the sharp global nontrivial dimension optimum (k=6) of156. No assumed residual representation of W is made.

By the full necessary polynomial-coordinate criterion of155 and the denominator/SOS analysis of156, apply invertible affine source changes and whitening to write its full basis of quadratic-polynomial coordinate functions as
\[
 \begin{split}
           d&=\delta+|u|^2,\quad \delta>0,\qquad u\in\mathbb R^4,\ v\in\mathbb R,\\
       \Lambda&=A(u)v+b(u),\qquad A(u)=A_0+A_{\mathrm{mix}}(u),\\
           e&=v^2+2(c_0+C u)v+e_0(u),\qquad
                       d e=|\Lambda|^2 .                       \tag{5}
 \end{split}
\]
Here \(\Lambda\in\mathbb R^{10}\) is a true homogeneous spatial numerator, A_0 constant and A_mix real homogeneous-linear vector function of u, b and e_0 of degree≤2, C:R⁴→R a real linear row, and all d, spatial components, e span the full source feature space. In particular the degree-two parts of this full tuple span W. These conclusions are exact for all real x. The homogeneous polynomial relation (5) is the physical squared-norm relation, not a formal indefinite square completion.

Compare v² coefficients:
\[
             |A(u)|^2=d,\qquad |A_{\mathrm{mix}}(u)|^2=|u|^2 .
\]
Thus A_mix is an isometric linear embedding R⁴→R¹⁰; its output span S has dimension four. The space \(W_0\) of forms in W vanishing on the pure v-coordinate subspace has dimension five, because by (5) the restriction W|_v is exactly the one-dimensional span of v² (the quadratic numerator rows and d have no pure v² part; e has coefficient one). On W_0 the mixed u-v projection has rank four: its generators are the quadratic parts of d and \(\Lambda\), and the mixed components are exactly those of A_mix(u)v. Hence the kernel of this mixed projection within W_0 is one-dimensional, spanned by \(|u|^2\). This is the precise use of dimension-optimality.

Let \(b_2(u)\) denote the homogeneous degree-two part of b. For every vector w⊥S, the quadratic component \(w\cdot b_2(u)\) has neither mixed nor v² terms and lies in W_0, so it is a scalar multiple of \(|u|^2\). Consequently there exists a fixed \(b_\perp\in S^\perp\) with
\[
                     \operatorname{proj}_{S^\perp} b_2(u)
                                               =b_\perp |u|^2 .
\]
Translate the actual physical chart by \(-b_\perp\). This is a genuine Euclidean translation, changing \(\Lambda\) to \(\Lambda-b_\perp d\) and e to \(e-2b_\perp\cdot\Lambda+|b_\perp|^2d\), leaving d and A(u) unchanged and preserving the full-basis SOS identity. The mixed-degree linear map C appearing in the v-linear term of e is unchanged because \(b_\perp\cdot A_{\mathrm{mix}}(u)=0\); c_0 may change. We may henceforth assume \(b_2(u)\in S\).

The coefficient of v in the SOS identity is \(A(u)\cdot b(u)=d(c_0+C u)\). Its degree-three homogeneous-in-u part gives
\[
                   A_{\mathrm{mix}}(u)\cdot b_2(u)
                                                =|u|^2 C u .
\]
Make the invertible linear source shear \(v'=v+C u\), preserving d. The new numerator is
\[
                 \Lambda=A(u)v'+b'(u),\qquad
                            b'(u)=b(u)-A(u) C u .
\]
Its homogeneous quadratic pure-u part is now
\[
               w_2(u)=b_2(u)-A_{\mathrm{mix}}(u) C u\in S,
                       \qquad A_{\mathrm{mix}}(u)\cdot w_2(u)=0 .
\]
The new e polynomial is \(e=(v')^2+2c_0 v'+e'_0(u)\), with no mixed quadratic term, because completing the v-square exactly replaces c_0+C u by c_0. The constant A_0 term in the numerator change affects only lower-order parts of b', not w_2. At v'=0 the SOS remains \(|b'(u)|^2=d e'_0(u)\) for all u. Its homogeneous quartic part is
\[
                             |w_2(u)|^2=|u|^2 E_2(u),          \tag{6}
\]
where E_2 is the homogeneous quadratic part of \(e'_0\). This is where positivity and the degree-two feature bound force an exact norm divisibility identity; no information about e'_0's affine part is needed beyond (5).

Identify S isometrically with R⁴ by the inverse A_mix and write w for the corresponding homogeneous quadratic vector field. Its two identities are exactly (1), with H=E_2. By the lemma, w is of the left or right form (2), with a real imaginary-quaternion-valued linear coefficient ℓ and E_2=|\ell|². All quadratic parts of the transformed physical coordinate basis are consequently generated by just
\[
                 |u|^2,\qquad (v')^2+|\ell(u)|^2,\qquad
                  u v'+w(u)\quad\text{(four components)} .    \tag{7}
\]
Indeed the denominator gives the first, e gives the second, and \(\Lambda\) gives the mixed vector plus the residual w. There are no extra pure-u quadratic components in \(S^\perp\), removed by the physical translation, and the e cross term has been removed by the stated source shear. Full feature rank ensures these are the entire W, and they are independently six forms by mixed block separation (as in158). All changes of source variable were invertible affine, with translations affecting only lower-degree terms.

If w=ℓ(u)u, write \(\ell(u)=\ell_1(u)i+\ell_2(u)j+\ell_3(u)k\) with real linear coefficients. Then (7) is precisely the three-J quaternion residual family of158,159. If w=uℓ(u), make the invertible real source orthogonal change u'=\bar u, apply quaternion conjugation to the four mixed feature components (an invertible linear mixing in the span), and put \(\ell'(u')=\overline{\ell(\bar u')}\). Then \(\overline{uv'+u\ell(u)}=u'v'+\ell'(u')u'\), norms are preserved, and (7) is again the same left residual family with \(\ell'\) imaginary linear. Thus every W satisfying the hypothesis is linearly congruent to a W in159. This proof does not silently assume the actual original chart equals the explicit chart of158; it proves equality of quadratic subspaces after the stated source changes and hence existence of that representative chart.

## 3. Consequence: the projective-topological classification now applies to the entire rank-four branch

Combining with159, the following conclusion is independent of any preselected Clifford construction. Every globally nontrivial dimension-optimal W on R⁵ with a rank-four-denominator entire-space continuous exact minimal ordinary-ball chart has PSD coefficient cone linearly isomorphic to the six-dimensional Lorentz cone. Its actual lower-rank boundary PSD ray locus (rank≤3) is exactly one of:
* a point of rank one (canonical block space with split (4,1));
* a 2-sphere with one rank-two ray and all other rays rank three (canonical block space with split (2,3));
* a smoothly embedded RP² of rank-three rays (no canonical block congruence under any split).

All other boundary PSD rays have rank four, and interior PSD rays rank five. The exact trace-free Veronese rank criterion of159 decides the last versus either of the first two once the residual coefficients have been recovered. The least PSD rank distinguishes the topological branches intrinsically. The proof is fully general under the specified denominator rank but does not yet state that every optimal W admits such a rank-four chart; establishing that independent denominator-change issue requires checking the other possible splits.

The factorization lemma itself is an independent algebraic theorem in real dimension four, obtained from the two rulings of the irreducible complex determinant quadric. It is not asserted for arbitrary R^s or arbitrary quadratic vector fields lacking norm divisibility. A sum of left and right tangencies need not satisfy the divisibility hypothesis, so the real SOS is essential.

## 4. Controls

The exact native controls separately exercise left and right imaginary quaternion linear factors, the real/complex determinant norm identities and the corresponding unique polynomial ruling on rank-one complex matrices, a genuine tangent negative example where norm divisibility fails, and full physical chart shear/translation including nonzero lower terms and their recovered six-dimensional quadratic spaces. These replay the algebraic mechanisms, not finite tests for the universal factorization lemma.
