# C2: a second seven-equation critical scale with height-normalized cubic regression

The previous seven-equation blow-up invariant used equal scales for the three cubic features and joint normalization of the quadratic and two transverse query coefficients. The following anisotropic spherical scale produces a different, larger limiting model. It isolates the cubic key regression against *both* mixed transverse features, while the only bounded query coefficient is that of the quadratic key height. Rank-deficient and exact-relation cases are already inverse-Ackermann (or better) by the existing ruled-surface theorem; arbitrary small mean mixed residuals remain the unresolved part.

## Exact critical-scale residual

Fix a finite weighted table \((T,Y,Z)\) and use the same fixed fourteen-monomial orthonormal coefficient convention as in the previous blow-up results. Take the actual stereographic lift with
\[
                   t=s^4T,\qquad y=s^7Y,\qquad z=s^7Z,\qquad
                   L=s^8T^2+s^{14}(Y^2+Z^2).
\]
The actual spherical points are \((2t,2y,2z,1-L)/(1+L)\). In the fourteen monomial restrictions divided by \((1+L)^2\), the relevant groups are now:
\[
 \begin{array}{c|c|c}
       \text{rows}&\text{leading scale}&\text{leading table features}\\ \hline
        1,t,L,y,z,ty,tz & 1,s^4,s^8,s^7,s^7,s^{11},s^{11}
                          &1,T,T^2,Y,Z,TY,TZ\\
        tL & s^{12}&T^3\\
        L^2,Ly,Lz,y^2,yz,z^2 & s^{16},s^{15},s^{15},s^{14},s^{14},s^{14}
                                     &\text{higher rows}.
 \end{array}
\]
Assume the seven lower table features have rank seven, and define
\[
 \Upsilon=\min_{a,b,c,d,e,f,g}
       \mathbb E|T^3+a+bT+cT^2+dY+eZ+fTY+gTZ|. \tag{1}
\]
The minimum exists by the fixed full rank of these seven columns and the positive finite sample probabilities. Then the optimum mean maximum over seven orthonormal moving quadratic restrictions satisfies
\[
        \boxed{\displaystyle
                \lim_{s\downarrow0}\frac{M_7^\star(s)}{s^{12}}
                                       =\frac{\Upsilon}{\sqrt7}.}
 \tag{2}
\]
This specializes to the fixed monomial-orthonormal coefficient convention; other fixed norms change bounded-ratio conclusions only by constants.

For the upper bound use a minimizing tuple in (1) and the first-eight-row restriction, in order \(1,t,L,y,z,tL,ty,tz\), with coefficients
\[
                (s^{12}a,s^8 b,s^4 c,s^5 d,s^5 e,1,s f,s g).
\]
Its coefficient norm tends to one, and its evaluation divided by \(s^{12}\) tends to the prescribed table residual. In fact the correction to \(L\) is \(O(s^{14})\) and that to \(tL\) is \(O(s^{18})\), which vanish at the stated scaled evaluation. The perpendicular six higher rows are \(O_{\rm table}(s^{14})\). Spread the normalized first restriction equally by an orthonormal rotation over the seven rows to obtain the upper limit \(1/\sqrt7\) times (1).

For the lower bound any seven-dimensional equation subspace meets the first eight coordinates nontrivially. Take a unit restriction there from an optimizing frame; its pointwise absolute evaluation is at most \(\sqrt7\) times the frame maximum. Write its coefficients in the displayed order as \((A,B,C,D,E,F,G,H)\). The upper bound yields \(O_{\rm table}(s^{12})\) mean absolute evaluation, hence the same pointwise order on the fixed positive-probability sites. Clear the denominator and subtract all terms of order \(s^{12}\) or higher. This gives, at every label,
\[
 A+s^4BT+s^8CT^2+s^7DY+s^7EZ+s^{11}GTY+s^{11}HTZ
                                             =O_{\rm table}(s^{12}).
\]
Inverting one full-rank seven-row restriction of the fixed lower-feature matrix yields
\[
 A=O(s^{12}),\ B=O(s^8),\ C=O(s^4),\
        D,E=O(s^5),\ G,H=O(s).
\]
The original unit norm implies \(F^2\to1\). Along a lower-limit sequence pass to convergent scaled coefficients. The resulting regression relation is exactly of the form (1), up to a common sign from the limiting coefficient of \(T^3\). Its absolute mean is at least \(\Upsilon\). The pointwise frame comparison proves (2).

If the leading seven columns have rank below seven, the scaled optimum in (2) tends to zero instead. Choose a nonzero exact relation of those low features, take \(m\le11\) the largest scale exponent of a nonzero coefficient, and scale its coefficients by \(s^{m-\text{row exponent}}\). The new restriction has a nonzero limiting norm. If its \(L\) row coefficient is nonzero then \(m\ge8\) and the correction has exponent \(m-8+14\ge14\); otherwise the relation vanishes exactly in these monomials. Hence its residual is \(o(s^{12})\). Along with the six higher basis rows this proves the zero limit. The full-rank assumption for the nonzero formula cannot simply be omitted.

## An actual margin family with only the quadratic-height coefficient bounded

For a table score \(Q=a+bT+cT^2+dY+eZ\) use
\[
                   S_s=\frac{s^8a+s^4b\,t+cL+sd y+se z}{1+L}.
\]
After division by \(s^8\) its evaluations tend to \(Q\). The actual spatial normal is
\[
                      \tfrac12(s^4 b,sd,se,s^8 a-c),
\]
which tends in norm to \(|c|/2\). Hence for a fixed finite strict query bank with at least one nonzero quadratic key coefficient, its normalized physical margin obeys
\[
 \gamma_s/s^8\longrightarrow\Gamma_2
              =\min_{\substack{i,j\\c_j\ne0}}\frac{2|Q_j(i)|}{|c_j|},
 \qquad
 \boxed{\displaystyle
        \lim_{s\downarrow0}\frac{M_7^\star(s)}{\gamma_s^{3/2}}
                  =\frac{\Upsilon}{\sqrt7\,\Gamma_2^{3/2}}.} \tag{3}
\]
Nonconstant tests with \(c=0\) have larger normalized margins divided by \(s^8\), tending to infinity. Constant traces can be ignored. If \(c>0\), the actual negative affine spherical test is a bounded open ball under inverse stereographic projection.

There is also the full-family version. Define \(\mathcal P^2_\eta\) to be every parabolic table trace with \(|c|\le1\) and absolute score margin at least \(\eta\), with \(a,b,d,e\) unrestricted. Let \(\mathcal S_\gamma(s)\) denote all actual affine spherical separated traces with normal norm at most one and margin \(\gamma\) on this stock. For every fixed finite stock and \(\eta>0\), sufficiently deep \(s\) gives
\[
              \boxed{\displaystyle
          \mathcal P^2_{4\eta}\subseteq
                        \mathcal S_{s^8\eta}(s)\subseteq
                                   \mathcal P^2_{\eta/4}.} \tag{4}
\]
The left inclusion follows by choosing one finite witness for each of the finitely many table traces. Their physical lifts have limiting spatial norm at most \(1/2\), and strict finite signs and margins persist simultaneously. For the right inclusion, take an arbitrary nontrivial normalized spherical score with spatial normal \((\alpha,\beta,\chi,\omega)\) and constant \(\delta\), so \(|\delta|\le1\). Clearing the denominator and dividing by \(s^8\) gives
\[
 \frac{\omega+\delta}{s^8}+\frac{2\alpha}{s^4}T+
       (\delta-\omega)T^2+\frac{2\beta}{s}Y+\frac{2\chi}{s}Z+
                               (\delta-\omega)s^6(Y^2+Z^2).
\]
Its absolute evaluations are at least \(\eta\). The final term is uniformly at most \(\eta/2\) once \(2s^6\max_i(Y_i^2+Z_i^2)\le\eta/2\). Delete it and divide by two, giving normalized \(|c|\le1\) and separated margin at least \(\eta/4\). This proves (4) independently of the sizes of the other transformed coefficients.

Thus a universal physical seven-equation bare first-moment theorem at the critical \(O(\gamma^{3/2})\) budget would necessarily imply an inverse-Ackermann table bound for the complete \(\mathcal P^2_\eta\) family whenever \(\Upsilon=O(\eta^{3/2})\). Conversely any sequence violating that table bound would yield actual physical counterexamples by choosing sufficiently deep scales separately for each finite stock. This is a larger necessary table core than the earlier joint-normalized cubic invariant. Equivalence within the deep stated model follows from the other inclusion in (4) and (2); no assertion covers all possible spherical degenerations.

The same exponent reasoning works for \(t=s^aT,y=s^bY,z=s^cZ\) with \(a>0\) and \(3a/2<b,c<2a\). The seven lower rows all have scale exponent below \(3a\), the single \(tL\) row has exponent \(3a\), and the six remaining quadratic products have exponents strictly above \(3a\). The physical margin scale is \(s^{2a}\), and the coefficients of \(Y,Z\) and of the linear key term can again be unrestricted under the quadratic-key-only normalization. The chosen integer exponents are a concrete exactly reproducible case.

## Ruled-surface zero-residual and rank-defect branches

If the lower seven have a common nonzero relation, or if they have full rank but \(\Upsilon=0\), the table satisfies an exact equation of the form
\[
              A_3(T)+(d+fT)Y+(e+gT)Z=0 ,
 \tag{5}
\]
where \(A_3\) has degree at most three (at most two in the lower-rank case). If the two affine coefficients of the transverse features are both identically zero, a nonzero polynomial restricts the key to at most three real values; such fixed-key pieces are affine two-dimensional stocks. Otherwise, split at the at most one zero of a non-identically-zero coefficient, solve for the corresponding transverse coordinate, and regard the other one as free. In four feature coordinates \((T,T^2,Y,Z)\) this is a bounded-format semialgebraic family of straight lines, rationally parameterized by \(T\). Any exceptional fixed key also gives an affine two-dimensional piece. The monograph's ruled-surface theorem applies and gives \(O(R(1+\alpha(R)))\) uniformly, with no margin assumption. This holds for arbitrary positive weights by rational multiplicity or constant-factor rational approximation. Thus both the lower-rank zero-limit case and the exact mixed-relation case are consistent with the desired endpoint and already controlled. A small **positive mean** of the mixed relation is the remaining issue; we do not infer a bound by perturbing the exact ruled-surface theorem without controlling the actual offsets.

The pure longitudinal cubic branch of the earlier result also applies with this broader normalization, since its paired-projection argument needs only a bound on the coefficient of \(T^2\). However, in (1) the two mixed regressors \(TY,TZ\) are free and may produce a very small residual despite a large pure-key cubic obstruction. This is precisely the genuinely mixed regime isolated by the anisotropic scale.

## Exact controls

Two distinct 16-label symmetric stocks use \(T\) with magnitude \(A\) or \(B>A\) of probabilities \(B/(A+B)\) and \(A/(A+B)\), independent symmetric sign, and independent symmetric transverse \(Y,Z\). All seven lower features have full rank (using the two signs of each transverse coordinate and four distinct keys). Jensen's inequality conditional on \(T\) removes all pure/mixed transverse terms when minimizing the absolute residual of \(T^3\). Averaging over the sign of \(T\) removes the constant and quadratic key regressors. Under the remaining conditional weight proportional to \(|T|\), the two squared magnitudes have equal probabilities. Therefore the exact optimum is
\[
                    \Upsilon=\frac{2AB}{A+B}\,
                                             \frac{B^2-A^2}{2}.
\]
The replay verifies this lower bound on 1,080 rational choices of the seven regression coefficients and finds exact full-rank seven-row restrictions. The two stocks have \(\Upsilon=2,15/4\).

For these stocks \(Y^2+Z^2=Q_0\) is constant. The candidate term \(tL=s^{12}T^3+s^{18}TQ_0\) is corrected exactly by the key coefficient, and any low-row \(L\) and \(tL\) corrections can be absorbed into its constant and linear key regressors on the table. For a quantitative finite-scale lower enclosure, take a fixed inverse of a seven-row restriction of the low matrix with maximum absolute row-sum bound \(I_0\), and let \(p_{\min}\) be the least weight, \(D_s=(1+L_{\max})^2\). If a unit first-eight-row restriction has mean at most \(K s^{12}\), its cleared numerators at each label are bounded by \(D_s K s^{12}/p_{\min}\). Subtract the critical row and the higher-order corrections in \(L,tL\), giving the seven scaled low coefficients bounded in absolute value by
\[
 U_s s^{12},\quad
 U_s=I_0(D_sK/p_{\min}+\max|T|^3+s^2Q_0+s^6\max|T|Q_0).
\]
Consequently the squared norm of its seven original low coefficients is at most
\(U_s^2(s^{24}+s^{16}+s^8+2s^{10}+2s^2)\). The critical coefficient's absolute value is bounded below by one minus this sum, clipped at zero. After denominator removal the numerator's lower mean at scale \(s^{12}\) is at least that factor times the exact \(\Upsilon\), since all sphere corrections are harmless shifts of low regressors. The explicit centered key coefficient gives the matching candidate upper enclosure. The six higher actual mean errors vanish on this scale, and the frame comparison divides the leading value by \(\sqrt7\).

At seven physical scales \(s=2^{-2},2^{-6},\ldots,2^{-26}\) and 36 strict nontrivial bounded-ball queries for each stock, the replay checks 224 candidate identities, 8,064 exact physical-score, sign and margin comparisons, and 7,488 sign/margin checks of the uniform right-inclusion projection on additional true affine normals. All finite enclosure inequalities are rational. The predicted system ratios in (3), about 57.72843 and 108.24080 for the chosen banks, are enclosed with convergence by the independent finite-scale calculation.

Two additional exact geometric stocks check separately the ruled branches. On \(Z=TY\), a lower-order dependence vanishes identically in the real restrictions \(ty-s^4z=0\). At three scales all 30 such site identities are verified. On \(Y=T^2+V,\ Z=TV\) with independent signed \(V\), the seven leading columns are full rank but \(T^3-TY+Z=0\). The actual critical restriction \(tL-s\,ty+s^5 z\) has precisely the sphere correction \(s^{18}T(Y^2+Z^2)/(1+L)^2\); 30 exact evaluations check this formula and the decay after division by \(s^{12}\). This latter control separates full-rank exact mixed regression from leading-rank deficiency, both consistent with the analytic ruled-surface analysis.

The remaining general cubic/mixed mean problem is not claimed solved.
