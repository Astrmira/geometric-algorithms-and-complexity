# C2: exact seven-equation parabolic blow-up invariant and its longitudinal cubic branch

This extends the ten-equation scaling calculation to the critical exponent \(3/2\) for seven equations. It identifies the precise remaining cubic/mixed affine relation at a deep parabolic scale, and closes the pure longitudinal cubic branch. It is not an unconditional solution of the seven-equation bare first-moment inverse-Ackermann endpoint.

## The cubic table invariant

Use the finite weighted parabolic table \((T_i,Y_i,Z_i)\), its strict affine queries, the spherical lifts and the fixed orthonormal fourteen-monomial coefficient convention from the ten-equation invariant. Thus
\[
 (t,y,z)=(sT,s^2Y,s^2Z),\quad L=t^2+y^2+z^2,
 \quad x_s=(2t,2y,2z,1-L)/(1+L).
\]
The fourteen rows (all divided by \((1+L)^2\)) now have a relevant three-step filtration:
\[
 \underbrace{1,t,L,y,z}_{\text{five leading rows}},\qquad
 \underbrace{tL,ty,tz}_{\text{three cubic-scale rows}},\qquad
 \underbrace{L^2,Ly,Lz,y^2,yz,z^2}_{\text{six higher rows}}.
\]
Write \(V_0=(1,T,T^2,Y,Z)\), \(V_1=(T^3,TY,TZ)\). Assume the five leading table columns \(V_0\) have rank five. Define
\[
 \Phi=\min_{\substack{u^2+v^2+w^2=1\\ a,b,c,d,e\in\mathbb R}}
     \mathbb E|a+bT+cT^2+dY+eZ+uT^3+vTY+wTZ|.
 \tag{1}
\]
The minimum exists by compactness of the directions and the fixed full rank of the five leading columns, which makes their weighted absolute-mean seminorm an actual norm. Let \(M_7^\star(s)\) be the minimum of \(\mathbb E\max_{1\le j\le7}|F_j(x_s)|\) over systems of seven orthonormal restrictions. Then
\[
 \boxed{\displaystyle
                   \lim_{s\downarrow0}\frac{M_7^\star(s)}{s^3}
                       =\frac{\Phi}{\sqrt7}.}
 \tag{2}
\]
The physical normalized query margin \(\gamma_s\) satisfies the same limit \(\gamma_s/s^2\to\Gamma\) as in the ten-equation invariant, with
\(\Gamma=\min 2|Q_j(i)|/\sqrt{c_j^2+d_j^2+e_j^2}\) over triples of nonzero norm. Constant tests can again be omitted and linear-key-only tests have asymptotically larger normalized margins. In particular
\[
 \boxed{\displaystyle
     \lim_{s\downarrow0}\frac{M_7^\star(s)}{\gamma_s^{3/2}}
                              =\frac{\Phi}{\sqrt7\,\Gamma^{3/2}}.}
 \tag{3}
\]
With any other fixed coefficient norm, the bounded-ratio conclusions persist up to constants by equivalence of the Euclidean norms. The exact constant given here uses the chosen monomial-orthonormal convention.

### Upper limit

For minimizing coefficients in (1) choose the restriction with low and cubic row coefficients
\[
                      (s^3 a,s^2 b,s c,s d,s e,u,v,w).
\]
It has coefficient norm tending to one. After division by \(s^3\) its evaluations tend exactly to the residual in (1); the corrections from \(L=s^2 T^2+s^4(Y^2+Z^2)\) vanish. The last six rows have \(O_{\rm table}(s^4)\) evaluations. Take the normalized restriction plus those six rows, and rotate the seven-dimensional orthonormal frame to spread its first-row coefficient equally as \(1/\sqrt7\) among the seven rows. This gives the required upper limit.

### Lower limit

Any seven-dimensional equation space meets the span of the first eight rows nontrivially, by the dimension inequality \(7+8>14\). Select a unit restriction \(G_s\) from this intersection in an optimal frame. Its pointwise evaluation satisfies
\[
                        |G_s|\le\sqrt7\max_j|F_j|.
\]
Write its coefficients as \((A,B,C,D,E,P,Q,U)\). The upper construction proves \(\mathbb E|G_s|=O_{\rm table}(s^3)\); hence every positive-probability site obeys a table-dependent pointwise bound. Clearing the bounded denominators and subtracting the bounded-coefficient cubic and higher-order contributions gives
\[
                     A+sBT+s^2CT^2+s^2DY+s^2EZ
                                            =O_{\rm table}(s^3)
\]
at every site. Invert any fixed full-rank five-row restriction of \(V_0\). It follows that \(A=O(s^3)\), \(B=O(s^2)\), and \(C,D,E=O(s)\). Since the original row has coefficient norm one, \(P^2+Q^2+U^2\to1\). Pass to a convergent subsequence of
\[
                      (A/s^3,B/s^2,C/s,D/s,E/s,P,Q,U)
\]
along a lower-limit sequence. Its limiting polynomial is admissible in (1), so its absolute mean is at least \(\Phi\), and the pointwise comparison proves the lower limit. This is a limit for each fixed finite table, not a claim of uniform conditioning across different tables.

If the leading five columns have rank below five, the limit in (2) is instead zero. A common linear dependence of \(V_0\) involving one of \(T^2,Y,Z\) gives a restriction with coefficients \((s^2 a,s b,c,d,e)\) and evaluations \(O(s^4)\), whose normalized coefficient norm remains nonzero. If the dependence uses only \(1,T\), the key is constant and one can use the exact vanishing linear-key relation instead. Together with the six higher rows this gives seven equations with mean residual \(O(s^4)\) or smaller. In this rank-deficient case the parabolic feature stock is in an affine three-flat (or smaller), so the hitting problem is already linear. The full-rank hypothesis for (1) is therefore essential only for that exact nonzero-scale formula.

Equations (2),(3) identify a definite table challenge: a sequence of full-rank parabolic tables with uniformly bounded \(\Phi/\Gamma^{3/2}\) and hitting cost beyond \(O(R(1+\alpha(R)))\) would yield true spherical counterexamples by choosing a sufficiently deep physical scale for each table. Conversely shrinking a fixed table cannot change its limiting residual budget ratio. If all query quadratic key coefficients \(c_j>0\), their lifted negative sides are actual bounded open balls as in the ten-equation calculation. No assertion is made that every possible seven-equation degeneration takes this scaling form.

## A closed branch: pure longitudinal cubic relation

Use \(\eta=\Gamma/2\) and divide each nonzero triple of query coefficients by its norm; then \(|c_j|\le1\), every such separated score has absolute magnitude at least \(\eta\), and linear-key-only signs do not depend on the quadratic height.

Define
\[
           \Phi_T=\min_{a,b,c}\mathbb E|T^3+a+bT+cT^2|.
\]
If \(\Phi_T\le K\eta^{3/2}\), then this table actually admits
\[
                                 \boxed{\tau\lesssim_K R.} \tag{4}
\]
Indeed take the real parts \(r_1,r_2,r_3\) of the three complex roots (counting multiplicity) of an optimizing monic cubic. Assign each real key to its nearest such \(r\). Each complex root's modulus distance to a real key is at least its real-part distance, so the factorization of the monic cubic gives
\[
                  |T-r|^3\le |T^3+a+bT+cT^2| .
\]
Consequently \(\mathbb E|T-r|^3\le\Phi_T\); Hölder's inequality yields
\(\mathbb E|T-r|^2\le\Phi_T^{2/3}=O_K(\eta)\).
There are at most three assigned groups. The paired longitudinal-height proof from the ten-equation result applies verbatim to \(T^2=(T-r)^2+2rT-r^2\): in any fixed-radius layer, choose key boxes and use a common affine interpolation of the squared displacement from \(r\) on every two-box restriction. Three-dimensional affine projections to the retained \(T,Y,Z\) preserve all query signs. The logarithmic cost in the squared-radius cutoff then averages geometrically under the displayed second-moment bound. This proves even the linear result (4), not just the desired inverse-Ackermann bound. The proof permits nonreal roots and arbitrarily large transverse coordinates.

For a general mean bound this reasoning gives \(O(R\ln(2+\Phi_T^{2/3}/\eta))\). Just as in the quadratic-key case, if a small-relation direction \((u,v,w)\) has \(|u|\ge u_0>0\) and
\[
       \inf_{A_2,d,e}\mathbb E|A_2(T)+dY+eZ+vTY+wTZ|
                                           =O(\eta^{3/2}),
\]
where \(A_2\) ranges over quadratic polynomials, the quotient triangle inequality bounds \(|u|\Phi_T\) by that transverse quantity plus the small residual, and (4) applies. Arbitrary mixtures of \(TY,TZ\) are not covered. In the general limiting table, their coefficients lead to a transverse relation with key-dependent normal \((d+vT,e+wT)\), the natural counterpart to the monograph's seven-equation ruled/corrected-cubic geometry.

## Exact controls on the limiting constant

The cubic invariant is analytically computable on a second symmetric stock, different from the ten-equation one. Let \(|T|\) take two distinct positive values \(A<B\), with masses \(B/(A+B)\) and \(A/(A+B)\), and let its sign be symmetric and independent of \(Y=\pm Y_0,Z=\pm Z_0\). The leading five columns have rank five. Taking the odd part under \(T\mapsto-T\) by convexity shows that for fixed high direction \(u,v,w\) the low terms \(a,c,d,e\) can all be zero in a minimizer, leaving the expression \(T(b+uT^2+vY+wZ)\). Under the probability weighted by \(|T|\) on this stock, the two squared key magnitudes have equal probabilities. Thus the centered \(uT^2\) contributes a symmetric sign amplitude \(u(B^2-A^2)/2\). The optimal constant \(b\) centers that symmetric distribution, and the same elementary three-sign identity as in the ten-equation calculation applies after multiplication by \(\mathbb E|T|=2AB/(A+B)\).

Put \(\Delta=(B^2-A^2)/2\). Maximizing the squared coefficient norm over the intersection of the unit cube with the halfspace that its coordinate sum is at most two gives
\[
 \Phi^2=
 \frac{(2AB/(A+B))^2}{
 \max\{\Delta^{-2}+Y_0^{-2},\Delta^{-2}+Z_0^{-2},
                                   Y_0^{-2}+Z_0^{-2}\}} .
 \tag{5}
\]
The replay tests this identity on 2,184 rational coefficient triples and 21 unit-sublevel vertices across three 16-point symmetric stocks with different scales. It independently finds a full-rank five-row restriction. Each stock has forty strict nontrivial bounded-ball queries. The exact values of \(\Phi^2\) are \(8/9,9/160,9/4736\), respectively.

For these stocks \(Y^2+Z^2=Q_0\) is constant. The \(s^5 P TQ_0\) correction in \(tL\) can therefore be absorbed exactly into the linear-key coefficient, and the \(s^4 C Q_0\) correction in \(L\) into the constant coefficient. After division by \(s^3\), the numerator of any unit first-eight-row candidate is thus the exact table regression expression of (1) with its high coefficients \(P,Q,U\), without any additional perturbation. For an explicit finite-scale lower enclosure, if its mean is at most \(K s^3\), the maximum conditional numerator is at most \(D_s K s^3/p_{\min}\), where \(D_s=(1+L_{\max})^2\). Subtract the three high numerator terms and the harmless \(L\) correction; their absolute values are bounded by
\[
    s^3\big(\max_i\|V_{1,i}\|_1+sQ_0+s^2 \max_i|T_i|Q_0\big).
\]
The largest row absolute sum of the inverse of the fixed five-row basis therefore bounds each of \(A,sB,s^2 C,s^2D,s^2E\) by a computable common multiple \(C_s s^3\). The high squared norm is at least \(1-C_s^2(s^6+s^4+3s^2)\). Equation (5), after removing the bounded denominators, gives an exact squared lower bound for the scaled mean. The case above \(Ks^3\) is trivially above this lower bound with the chosen \(K\). The explicit minimizing direction of (5) provides the candidate upper enclosure with the constant \(tL\) correction canceled exactly. The six higher rows' absolute-mean sum after division by \(s^3\) vanishes, and the frame argument again divides the leading value by \(\sqrt7\).

At five actual physical scales \(s=2^{-6},2^{-10},2^{-14},2^{-18},2^{-22}\) the replay verifies 240 candidate cubic numerator identities, 9,600 exact spherical affine-score comparisons, signs and normalized margin checks, and the rational lower/upper enclosures. The predicted limiting ratios \(M_7^\star/\gamma^{3/2}\) are approximately \(60.35030,56.53924,247.20653\); the enclosures converge to them independently. These are not endpoint counterexamples; they verify the invariant arithmetic.

A separate longitudinal control uses a cubic with three real roots (66 labels) and a cubic with one real root and a conjugate nonreal pair (44 labels), unequal rational weights, and 36 separated scores each. It checks 110 exact nearest-real-part cubic-distance inequalities, the mean-square bound by cubing the Jensen inequality in rational arithmetic, 220 exact paired-height interpolations and 7,920 exact preserved signs. Its normalized cubic mean bounds are below one relative to \(\eta^{3/2}\), even with rare larger-radius tails.

The exact scaling formula and the pure cubic branch further isolate the unsolved mixed transverse geometry. No evidence here is used to claim the full seven-equation first-moment endpoint.
