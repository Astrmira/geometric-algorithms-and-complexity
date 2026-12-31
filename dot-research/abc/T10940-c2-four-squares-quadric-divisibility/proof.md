# Real sum-of-at-most-four-squares divisibility on a higher-dimensional norm quadric, and linear residual rigidity

This independent algebraic lemma supplies a useful residual-factorization tool in real normed-composition ordinary-ball geometry when the missing output frame has dimension three or four. The real four-dimensional case behaves differently (packet160 used the two determinant rulings there), and the positive-dimensional distinction is essential.

## 1. Statement

Let \(D=x_1^2+\cdots+x_s^2\) with s≥5 and let \(p_1,\ldots,p_h\in\mathbb R[x_1,\ldots,x_s]\), \(1\le h\le4\), be arbitrary real polynomials, not necessarily homogeneous. Then
\[
                    D\mid \sum_{j=1}^h p_j^2
                   \quad\Longrightarrow\quad
                       D\mid p_j \quad \text{for every }j.     \tag{1}
\]
Equivalently the real coordinate ring of this affine norm quadric has no nonzero isotropic vector for the sum of at most four squares. The analogous field-of-fractions statement follows by clearing real nonzero denominators since the coordinate ring is a domain. We give a self-contained proof from elementary factorization and quaternionic reality, avoiding a more general quadratic-form function-field separation theorem.

As a consequence, suppose a full real normed bilinear multiplication \(G:\mathbb R^p\times\mathbb R^p\to\mathbb R^p\) is available, a linear isometric embedding \(a:\mathbb R^s\to\mathbb R^p\) with s≥5, and a fixed real t-dimensional subspace V⊂R^p with \(r=p-t\le4\). Suppose w is a real homogeneous quadratic vector polynomial with
\[
                     w(u)\perp G(a(u),V),\qquad
                   |w(u)|^2=|u|^2 H(u)                         \tag{2}
\]
for homogeneous quadratic H. Then there is a real linear map \(L:\mathbb R^s\to V^\perp\) such that
\[
                           w(u)=G(a(u),L(u)),\qquad
                               H(u)=|L(u)|^2 .                 \tag{3}
\]
This is an exact polynomial conclusion, valid for arbitrary G satisfying norm composition, without assuming associativity, a particular Clifford multiplication, any choice of chart, or a pointwise adjustable coefficient.

## 2. The complex coefficient ring is a unique factorization domain

Let \(\mathscr A=\mathbb C[x_1,\ldots,x_s]/(D)\). It is an integral domain: D is irreducible over C for s≥3 because a degree-two homogeneous polynomial factoring nontrivially would be a product of two homogeneous linear forms, whose symmetric quadratic matrix has rank at most two, whereas D has rank s. We use the crucial stronger fact that for s≥5 this ring has unique factorization. Here are the elementary details.

Make the invertible complex linear substitution
\[
        a=x_1+\mathrm i x_2,\quad b=x_1-\mathrm i x_2,\quad
                    z=(x_3,\ldots,x_s).
\]
Then \(\mathscr A\cong \mathbb C[a,b,z]/(a b+\sum z_j^2)\). The element a of this ring is prime: the quotient by (a) is \(\mathbb C[b,z]/(\sum z_j^2)\), a domain, since there are s−2≥3 z variables and their norm quadratic is irreducible by the same rank argument. On inverting a, solving \(b=-\sum z_j^2/a\) gives the isomorphism
\[
                          \mathscr A[a^{-1}]
                                  =\mathbb C[a,a^{-1},z],
\]
a Laurent polynomial unique factorization domain with units exactly \(c a^n\), \(c\in\mathbb C^*,n\in\mathbb Z\).

One can conclude unique factorization in \(\mathscr A\) by the usual prime-localization criterion (Nagata's lemma). For completeness an explicit argument in this graded ring is short. The ring \(\mathscr A\) is nonnegatively graded, with degree-zero part C, and the highest nonzero degrees of two nonzero factors add because it is a domain. Hence its units are just nonzero complex constants, and every nonzero element can be divided by a only finitely many times (each division lowers total highest degree by one). For any irreducible of the localized ring choose an associate \(g\in\mathscr A\) by clearing powers of a and then stripping all a factors. Such g is not divisible by a in \(\mathscr A\). If g factors in \(\mathscr A\), some factor must be a unit in the localized UFD (since g represents a localized irreducible); that factor is \(c a^n\). Membership in \(\mathscr A\) implies n≥0, as negative n would make nonunit a divide a nonzero constant. Since g not divisible by a, n=0, so g is irreducible already in \(\mathscr A\).

For any nonzero f∈\(\mathscr A\), factor it in the localized UFD. After selecting these g representatives, the equality reads \(f=c a^n\prod_i g_i\) in the localization. If n<0, clearing the denominator yields \(a^{-n}f=c\prod_i g_i\), impossible because a is prime and none of the g_i is divisible by a. Therefore n≥0 and this is a factorization in the original ring. Uniqueness follows from uniqueness after localization: matching irreducibles g_i not divisible by a can differ there by \(c a^n\), but n must be zero by the nondivisibility of a in both factors (clear denominators if n<0). The exponent of the prime a is then unique as well. This proves the UFD claim directly.

Complex coefficient conjugation of the original x variables preserves D and gives an involution on \(\mathscr A\), denoted bar. Its fixed real elements include all images of real polynomials and it sends units to their ordinary complex conjugates. We will only need the algebraic involution and the fact that units are constants; we do not assume the real quotient field is ordered or formally real (indeed a high-dimensional sum of squares does vanish there).

## 3. No nonzero real isotropic triple

It suffices for h≤3 to pad the real polynomial list to three terms and argue in \(\mathscr A\). Suppose \(p_1^2+p_2^2+p_3^2=0\) in this ring; each p_j is fixed by bar. Set \(P=p_1+\mathrm i p_2\), \(\bar P=p_1-\mathrm i p_2\), so \(P\bar P=-p_3^2\). If P=0, its conjugate is zero, hence p₁=p₂=0 and p₃=0 by the domain property. Suppose P nonzero (so both factors and p₃ nonzero).

Let g be a gcd of P and \(\bar P\) in the UFD. Then \(\bar g\) is also a gcd, hence \(\bar g=\lambda g\) for a nonzero complex constant λ. Applying the involution again shows \(|\lambda|=1\). Multiplying g by a suitable constant of unit modulus with phase half that of λ, we can arrange \(\bar g=g\) (indeed choose c with \(c/\bar c=\lambda\)). Since \(g^2\mid P\bar P=-p_3^2\), unique factorization implies \(g\mid p_3\). Write
\[
                A=P/g,\qquad \bar A=\bar P/g,\qquad C=p_3/g .
\]
Then C is fixed by conjugation by uniqueness in the domain, \(\gcd(A,\bar A)=1\), and \(A\bar A=-C^2\). Every irreducible factor of A occurs to even exponent because it is absent from \(\bar A\) and occurs in the square on the right. Thus \(A=\eta h^2\) for \(\eta\in\mathbb C^*\), h nonzero in \(\mathscr A\). Then \(C^2=-|\eta|^2(h\bar h)^2\). In the integral domain factor this last equation:
\[
                       (C-\mathrm i|\eta|h\bar h)
                       (C+\mathrm i|\eta|h\bar h)=0 .
\]
It forces \(C=\pm \mathrm i|\eta|h\bar h\), contradicting the fact that C and the nonzero \(h\bar h\) are both bar-fixed. Therefore the supposed nonzero triple does not exist.

## 4. No nonzero real isotropic quadruple, by quaternionic reality of a rank-one matrix

Let p₀,p₁,p₂,p₃ be real-involution-fixed elements of \(\mathscr A\) with sum of squares zero. Put
\[
 M=\begin{pmatrix}p_0+\mathrm i p_1&p_2+\mathrm i p_3\\
                 -p_2+\mathrm i p_3&p_0-\mathrm i p_1\end{pmatrix},
                       \qquad J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
\]
Then \(\det M=0\), and the real quaternionic condition is the exact matrix identity \(M=J\bar M J^{-1}\). If M=0 then all p_j=0. Suppose otherwise. Over the fraction field of \(\mathscr A\), M has rank one and defines a unique column line. Choose a nonzero column, divide its two entries by their gcd in the UFD, and let \(v=(v_1,v_2)^T\in\mathscr A^2\) be the resulting primitive generator of its fraction-field column line, meaning its entries have gcd a unit. If a primitive vector has one zero entry the other is a unit and the same statements apply.

The conjugate-twisted vector \(J\bar v\) spans this same column line over the fraction field, by the matrix reality condition and rank one. It is primitive too, because conjugation and the signed permutation J preserve gcd being a unit. Therefore \(J\bar v=\lambda v\) for a nonzero constant \(\lambda\in\mathbb C^*\). To justify the constant assertion explicitly, if a scalar multiple of a primitive vector lies in \(\mathscr A^2\), write its scalar in the fraction field as a ratio of coprime ring elements; the denominator must divide both components of the primitive vector, hence is a unit. Thus the scalar lies in \(\mathscr A\). Applying the same argument to the inverse multiple because the second vector is primitive shows it is a unit of \(\mathscr A\), hence constant by §2.

Apply the anti-linear operator \(J\bar{}\) again. The real constant matrix J satisfies \(J^2=-I\), so its square sends v to −v. The same computation from \(J\bar v=\lambda v\) gives \(|\lambda|^2v\), contradiction over C. Thus M must vanish identically and all four p_j=0. This proves absence of a nonzero real isotropic quadruple and also covers smaller h by padding with zero. In combination with the quotient-ring interpretation it proves (1). The separate triple proof shows a commutative factorization route and may be useful without introducing quaternion matrices.

The hypothesis s≥5 is essential for this proof and for the statement at the edge: at s=4 the standard real Hopf quadratic triple
\[
  (2(x_1x_3+x_2x_4),\ 2(x_2x_3-x_1x_4),\
                             x_1^2+x_2^2-x_3^2-x_4^2)
\]
has sum of squares equal to \(D^2\), while its components are not all divisible by D (already the first off-diagonal polynomial is not a scalar multiple). The complex four-variable quadric coordinate ring does not have the prime-localization factoriality used above because setting a=0 leaves only two z variables. This supplies a genuine counterexample if the dimension hypothesis is dropped, not just a missing method.

## 5. Exact linearity of residuals in a full normed frame

Let the hypotheses (2) hold. Choose fixed orthonormal vectors \(n_1,\ldots,n_r\) spanning V^\perp, r≤4. Left multiplication \(G_{a(u)}\) in the square normed product is a scalar isometry of all R^p for u≠0. Therefore \(G(a(u),n_j)\) span exactly the perpendicular complement of \(G(a(u),V)\) and are orthogonal of common norm |u|. Set real homogeneous cubics
\[
                         P_j(u)=\langle w(u),G(a(u),n_j)\rangle.
\]
Orthogonal expansion of w on u≠0 and (2) give
\[
                  \sum_{j=1}^r P_j(u)^2
                      =|u|^2 |w(u)|^2=|u|^4 H(u).
\]
These are polynomial identities, including u=0. If r=0 then (2) immediately forces w=0 and H=0. Otherwise by (1) each P_j is divisible by \(D=|u|^2\) in the real polynomial ring. Write the homogeneous-linear quotient as \(\ell_j=P_j/D\). Thus the actual orthogonal expansion on every nonzero u is
\[
            w(u)=\sum_j\ell_j(u)G(a(u),n_j)
                      =G\Big(a(u),\sum_j\ell_j(u)n_j\Big).
\]
Both sides vanish at zero and are homogeneous polynomial maps, so equality holds everywhere. Set \(L(u)=\sum_j\ell_j(u)n_j\) real-linear into V^\perp. Norm multiplication and (2) give \(H=|L|²\) by cancellation of D. This proves (3).

In particular the exact optimal graph reduction of165 becomes a **linear auxiliary-input graph** whenever the mixed multiplication extends to a full norm-square frame, the source denominator u-dimension is≥5, and at most four normal directions are missing. This is an independent structural consequence for true geometric W, not a generic approximation statement. It extends the two-normal complex divisibility argument of161/162/166 to the genuinely different three/four-normal situations. It does not assert completion of arbitrary mixed compositions or residual linearity in all higher missing dimensions; those remain separate geometric/algebraic questions.

## 6. Independent controls

The native controls independently use exact polynomial reduction modulo the real norm quadric, reproduce the actual four-dimensional Hopf negative example, check triple/quadruple reductions with genuine omitted-degree factors, evaluate the real quaternion matrix identity and determinant on reduced polynomial data, and test the linear missing-frame quotient on real eight-dimensional norm multiplication examples with three and four missing columns. The universal statements above rely on the explicit UFD and primitive vector arguments, not sampled divisibility.
