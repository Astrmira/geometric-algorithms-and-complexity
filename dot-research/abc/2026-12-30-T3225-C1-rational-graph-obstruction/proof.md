# Fixed-degree rational graph lifts: ill-conditioned denominators do not circumvent the quantitative line-angle obstruction

This extends the preceding quantitative two-polynomial-feature angle theorem to arbitrary shared rational graph lifts of bounded algebraic degree. In particular, no lower bound is assumed on the denominators of the map at its stock points. Extremely small denominators can occur at many labels, but they cannot remove enough incidence mass from the rich-line stock.

## 1. Statement

Fix integers e≥0 and d≥max(2,2e+1). Let P be N distinct rational planar points, each of coordinate bit length at most B≥1. Let \(\mathcal L\) be M distinct real lines determined by this stock, each with at least d+e+1 labels, and write \(r_L=|L\cap P|\).

Let D be a nonzero real polynomial of degree at most e, with coefficient max norm one. Let \(\mathcal U=D^2\operatorname{Aff}(\mathbb R^2)\), the three-dimensional space of polynomials \(D^2(a+bx+cy)\). Suppose there is a common degree≤d polynomial linear space \(\mathcal V\supseteq\mathcal U\) with \(\dim(\mathcal V/\mathcal U)\le2\), and for every L a polynomial \(q_L\in\mathcal V\) with coefficient max norm one such that:
- \(q_L\ge0\) on all stock labels off L;
- \(|q_L|\le\delta\) at at least d+e+1 distinct stock labels on L.

There is a constant \(C_{d,e}\), independent of P, the number of requests, the common polynomial space, or the choice/conditioning of D, such that when
\[
                    \delta< 2^{-C_{d,e}(B+1)},
\]
one has
\[
                 \sum_{L\in\mathcal L}(r_L-2)
                 \le (2d+e)N+eM.                     \tag{1}
\]
For \(r_{\min}=\min_Lr_L\), this implies
\[
 \left(1-\frac e{r_{\min}-2}\right)
            \sum_L(r_L-2)\le (2d+e)N.                \tag{2}
\]
In particular, if \(r_{\min}\ge2e+2\) the incidence mass is at most \(2(2d+e)N\); as \(r_{\min}\to\infty\) with fixed d,e the sharper factor is \(2d+e+o(1)\). The case e=0 includes the preceding polynomial-feature bound.

The corollary of interest is that the sufficiently fine HS rich strip-prefix table in main note 75 cannot be mapped to true 3D ball traces by any common fixed-degree rational graph lift whose physical coordinate span contains the original planar coordinates x,y. Both the rational coefficients and the denominators' conditioning are unrestricted and may depend on the whole stock and child precision.

## 2. Excise extremely small denominators without losing the rich-line mass

Put \(\epsilon=2^{-C_e(B+1)}\) with a sufficiently large constant depending only on e. Call p bad if \(|D(p)|<\epsilon\). Call a requested line bad if it contains at least e+1 bad labels.

There are at most e bad requested lines. Otherwise choose e+1 such distinct lines and e+1 distinct bad points on each. The matrix E of their evaluations on all bivariate monomials of total degree≤e has full column rank. Indeed any real polynomial of degree≤e in its kernel vanishes at e+1 points on every selected line, so it vanishes identically along every line. Thus each line's nonzero affine linear equation is a polynomial factor. Distinct lines give pairwise nonassociate irreducible factors; their product has degree e+1. The kernel polynomial must therefore be zero. Concurrent lines and repeated evaluation labels at intersections cause no problem for this argument.

Select a square full-rank submatrix, of dimension \(\binom{e+2}{2}\). Its rational entries have bit length \(O_e(B+1)\), and by Cramer's rule its inverse entries are bounded by \(2^{O_e(B+1)}\) (the dimension is fixed). Its applied evaluation vector for D has every coordinate less than \(\epsilon\) in magnitude. Recovering the coefficient vector gives max norm at most \(\epsilon 2^{O_e(B+1)}<1\), a contradiction. For e=0 the same argument means the constant D has no bad label and no bad line.

Delete all bad labels, leaving \(P_0\), and discard all bad requested lines, leaving \(\mathcal L_0\). Every retained line has lost at most e labels and therefore has \(r'_L=|P_0\cap L|\ge d+1\); it keeps at least d+1 of its pinned contacts. On the entire remaining stock,
\[
      2^{-O_e(B+1)}\le |D(p)|\le 2^{O_e(B+1)}.         \tag{3}
\]
The upper bound follows from the normalized coefficients and the coordinate bound. Importantly there is no condition on D outside this retained finite stock, or at its excluded labels.

## 3. Orthogonal numerator coordinates and the rational affine-cancellation identity

Equip the fixed-dimensional space of real polynomials of degree≤d with the Euclidean coefficient norm in the standard monomial basis. Take the orthogonal complement of \(\mathcal U\) inside \(\mathcal V\). Choose an orthonormal basis F,G of this complement, adding a formal zero feature if its dimension is less than two. Each genuine basis vector has coefficient norm one. Since every q has coefficient max norm one, its orthogonal projection has coefficient Euclidean norm at most \(\sqrt{\binom{d+2}{2}}\). Thus write
\[
  q_L=D^2 A_L+\lambda_L F+\mu_L G,\qquad
  \|(\lambda_L,\mu_L)\|\le C_d,
\]
where \(A_L\) is some affine polynomial. The coefficients of \(A_L\) need not be bounded (and no bound on them is used).

On \(P_0\) the corresponding rational functions are
\[
 \widehat q_L=q_L/D^2=A_L+
       \lambda_L(F/D^2)+\mu_L(G/D^2).                  \tag{4}
\]
The rational feature values \((F/D^2,G/D^2)\) have norm at most \(2^{O_{d,e}(B+1)}\) by (3) and the coefficient norm bound. The signs of \(q_L\) are preserved exactly by division by D². The numerator interpolation argument is unchanged: restriction of q_L to its actual line has degree≤d and is pinned to magnitude≤δ at d+1 actual retained labels. Fixed-size rational Vandermonde inversion gives \(|q_L|\le\delta 2^{O_d(B+1)}\) at every retained label of that line. Dividing by D² yields \(|\widehat q_L|\le\beta\), where
\[
                          \beta=\delta 2^{O_{d,e}(B+1)}.    \tag{5}
\]

Fix retained stock p and consider each L∈\(\mathcal L_0\) on which p is interior in the retained actual line order. For each L form a convex combination of *all other retained labels on L* equal to p, with every weight \(\alpha_{L,j}>0\) and at least \(2^{-O(B+1)}\); this construction and bit bound are exactly those in §2 of the preceding quantitative polynomial-angle proof. Define \(Z(p)=(F(p)/D(p)^2,G(p)/D(p)^2)\) and
\[
 z_L=\sum_{j\in L\cap P_0\setminus p}\alpha_{L,j} Z(p_j)-Z(p),
 \qquad f_M(v)=(\lambda_M,\mu_M)\cdot v.
\]
Rational division does not change the cancellation of the affine functions in (4), because the barycentric weights are on the original planar stock. Hence
\[
 f_M(z_L)=
 \sum_j\alpha_{L,j}\widehat q_M(p_j)-\widehat q_M(p).    \tag{6}
\]
In particular \(|f_L(z_L)|\le2\beta\), and \(f_M(z_L)\ge-\beta\) for all L,M. Both the form norms and vector norms obey the bounds needed in the existing two-dimensional approximate-angle lemma: \(F_*=C_d\) and \(Z_*=2^{O_{d,e}(B+1)}\).

There is a near-zero cap of d indices per form. Specifically choose \(\eta=2^{-C'_{d,e}(B+1)}\) with a sufficiently large constant and assume \(2\beta\le\eta\). If \(|f_M(z_L)|\le\eta\), all \(\widehat q_M\) values on retained labels of L have magnitude at most \((\eta+\beta)2^{O(B+1)}\). For L=M use (5); for any different L, every label except p is off M, so its nonnegative summand in (6) is individually bounded by the sum \(\eta+\beta\) divided by its positive weight. At p use (5). Multiply back by D² using the upper bound in (3). It follows that q_M itself has magnitude at most \((\eta+\beta)2^{O_{d,e}(B+1)}\) at all these retained line labels.

If that occurred for d+1 distinct lines L through p (each with at least d+1 retained labels), the translated homogeneous binary form interpolation in §3 of the preceding proof forces the entire numerator q_M to have max coefficient norm at most \((\eta+\beta)2^{O_{d,e}(B+1)}<1\), contradicting its normalization. One can equivalently use the fixed-size full-column-rank rational evaluation submatrix of §2 above, now with degree d and d+1 such lines. The bit bound on the retained original rational labels remains B. Therefore each form has at most d near-zero indices.

Choose the starting constant \(C_{d,e}\) in the δ threshold so that \(\beta\le\eta^3/(100F_*^2 Z_*^2)\). The exact same approximate endpoint-angle lemma of the preceding theorem applies and yields at most 2d interior incidences for every retained p. Consequently
\[
               \sum_{L\in\mathcal L_0}(r'_L-2)
                          \le 2d |P_0|\le2dN.         \tag{7}
\]
This argument is uniform over arbitrarily badly conditioned choices of the shared rational feature, because only the numerator complement was orthonormalized, and the extremely small denominators were removed before dividing.

## 4. Finish the line charge

Every remaining line loses at most e labels; every discarded line contributes at most N to its original \(r_L-2\). There are at most e discarded lines. Accordingly,
\[
\begin{aligned}
 \sum_{L\in\mathcal L}(r_L-2)
 &\le \sum_{L\in\mathcal L_0}(r'_L-2)
       +e|\mathcal L_0|+eN\\
 &\le (2d+e)N+eM .
\end{aligned}
\]
This proves (1); use \(M(r_{\min}-2)\le\sum_L(r_L-2)\) for (2). The lower coefficient requirement \(r_{\min}\ge d+e+1\) ensures every retained line still has all the actual distinct positive-weight interpolation labels needed. For the separate constant-factor simplification, the inequality \(r_{\min}-2\ge2e\) suffices; it is not an alteration of the starting hypothesis.

## 5. Actual true-ball rational graph lift application

Consider a common map into physical \(\mathbb R^3\) whose three coordinate functions, together with 1, span the original affine coordinates x,y. Suppose the coordinate functions are rational of fixed numerator and denominator degree at most e, defined at all the actual test points (use a representation with nonzero denominators there). If the coordinate span is all affine, take f=0. Otherwise choose one actual coordinate function f outside the affine span, so the entire coordinate span with constants equals \(\operatorname{span}(1,x,y,f)\). Write \(f=A/D\) with \(\deg A,\deg D\le e\), normalizing D's coefficient max norm to one and scaling A accordingly. This reduction is valid even if the other coordinate samples were initially presented using different rational denominators.

Every physical coordinate can be written \(\ell_i(x,y)+c_i A/D\), with \(\ell_i\) affine and arbitrary real coefficients. Let \(Y_i=D\ell_i+c_i A\). For a genuine Euclidean ball with center C and radius R, its score multiplied by D² is the polynomial
\[
          Q_B=\sum_{i=1}^3Y_i^2
                     -2\sum_i C_i Y_iD
                     +(\|C\|^2-R^2)D^2.               \tag{8}
\]
Its sign is exactly the actual ball power on mapped test points (since D²>0 there). Its degree is at most d=2e+2. Its coefficients lie in the one common linear polynomial space
\[
 \mathcal V=\operatorname{span}\{D^2,xD^2,yD^2,AD,
                                     \sum_iY_i^2\},
\]
of quotient dimension at most two modulo \(\mathcal U\). For a strict finite hit/miss test Q_B is not identically zero, so divide it by its positive coefficient max norm.

Use the actual HS strip-prefix table of main note 75: N=kM_0/2 base labels of B=O(k) bits, requested rich lines have r≥k/4 and hitting number >N/2048. In particular there are more than N/2048 requested lines (one may take one hitting label per line), and their total incidence mass \(\sum(r_L-2)\) grows faster than N by a factor Ω(k). The w=0 singleton test for every requested line requires actual strict hits at all its on-line w=0 stock labels and misses at off-line stock labels; for each hit the adjacent w=1 child at vertical distance 2g is an actual miss, with \(g=2^{-m-3}/M_0\). Translate the whole stock input by \(-g\) vertically to use the small-bit base coordinates; this preserves original-coordinate span and rational degrees.

The normalized numerator polynomial in (8) has gradient uniformly bounded by \(2^{O_d(B+1)}\) on the bounded original planar test neighborhood, regardless of denominator size or physical mapped-coordinate magnitude. Every hit/near-miss pair therefore pins the normalized numerator to absolute magnitude at most \(2g2^{O_d(B+1)}\) at the base hit. This does **not** require a Lipschitz bound on the rational map itself. For sufficiently large k, \(r_{\min}\ge d+e+1\). Choose child word length \(m=C'''_e k\) with sufficiently large fixed multiplier; the log-bit stock remains log-bit, and the normalized numerator pin tolerance meets the theorem. Equation (2) contradicts the HS incidence mass.

Thus all common fixed-degree rational graph lifts preserving the two independent affine planar coordinates are obstructed: even an arbitrarily stock-dependent, extremely ill-conditioned denominator cannot solve this high-incidence rich singleton-prefix table. The result does not assume the denominator is uniformly away from zero on the whole input stock. It does not exclude general rational maps whose physical coordinate span no longer contains x,y; general nonrational maps; growing degree; per-query changes of the map; or partial/smaller request families. The main note's original particular word-length multiplier is not asserted sufficient for the unknown degree-dependent constants in this proof.

## Exact independent controls

The replay evaluates four degree-e denominators (e=1,2,3,5), each with e planted extremely small-denominator rows in a genuine square rational stock, perturbed by 2^-220. It checks 476 actual low-denominator labels, all 196 real horizontal/vertical/diagonal line tests, and 185 retained-line loss bounds. All examples attain both e exceptional lines and e removed labels on some nonexceptional line. Four independent full evaluation matrices use nonparallel actual lines, tiny 2^-20 direction gaps and 2^-30 point spacing; their exact rational inverse identities involve 586 entries and recover all 40 chosen coefficients. The inverse row magnitude gives a rigorous near-zero evaluation cutoff, not a floating rank calculation. Across four rational mixed physical graph maps the replay verifies 2,856 actual Euclidean ball-power identities, 1,074 common numerator coefficient identities and 1,686 exact rational barycentric cancellations. Three separate true balls around maps with a near pole at distances 2^-40, 2^-120, 2^-240 verify strict base-hit/child-miss and tiny normalized polynomial numerator despite arbitrarily large physical displacement. The theorem is the rational rank/angle proof, not a numerical estimate of its universal bit exponent.

The approximate two-feature angle lemma is independently frozen in the preceding packet; its exact weak basis is the separate C6 agent's polynomial line-incidence theorem. The denominator excision/full-rank evaluation step and its use with the rational quotient are new here.
