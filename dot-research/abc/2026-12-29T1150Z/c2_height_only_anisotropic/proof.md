# C2: a deeper anisotropic blow-up realizes the height-only thin-offset problem

The equal transverse-scale parabolic reduction normalizes the three coefficients of \(T^2,Y,Z\) together. That is not the largest table family relevant to the unresolved ten-equation endpoint. A different, genuinely spherical, anisotropic scale realizes the entire thin-height model: only the coefficient of the thin height is bounded; all other table query coefficients can be arbitrarily large. This provides a more general exact invariant and a complete margin-family sandwich. It identifies a necessary core of the general physical endpoint, rather than asserting that core is already solved.

## A fixed finite table and the anisotropic scale

Let \((T_i,Y_i,Z_i)\) be finite labeled triples with positive probabilities summing to one. Use the fixed coefficient inner product making the same fourteen restrictions orthonormal as before, namely the monomials
\[
                1,t,L,y,z,\ tL,ty,tz,L^2,Ly,Lz,y^2,yz,z^2
\]
divided by \((1+L)^2\). Instead of the previous scale, take
\[
              t=s^2T,\qquad y=s^4Y,\qquad z=s^5Z,\qquad
              L=s^4T^2+s^8Y^2+s^{10}Z^2 .
\]
The true sphere point is \((2t,2y,2z,1-L)/(1+L)\). The first four evaluation rows have leading scales \(1,s^2,s^4,s^4\) with limiting features \(1,T,T^2,Y\). The fifth row has scale \(s^5\) with limiting feature \(Z\). Every one of the remaining nine rows has magnitude \(O_{\rm table}(s^6)\). These are actual orthonormal restrictions in the fixed chosen coefficient convention, not a change of coefficients with the sample.

Define the absolute-mean affine-height residual
\[
               \Psi_Z=\min_{a,b,c,d}
                          \mathbb E|Z+a+bT+cT^2+dY| .
 \tag{1}
\]
Assume first that the four columns \(1,T,T^2,Y\) have rank four. The coefficients in (1) can be restricted to a bounded set, since the weighted absolute mean of a nonzero combination of these four columns is a norm. Hence the minimum exists.

As before \(M_{10}^\star(s)\) denotes the minimum of the actual mean maximum of the absolute evaluations of ten orthonormal moving restrictions. Then
\[
             \boxed{\displaystyle
           \lim_{s\downarrow0}\frac{M_{10}^\star(s)}{s^5}
                                 =\frac{\Psi_Z}{\sqrt{10}} .} \tag{2}
\]

For the upper bound choose an optimizing vector in (1) and the first-five-row restriction with coefficients \((s^5a,s^3b,s c,s d,1)\). Its coefficient norm tends to one; its evaluations divided by \(s^5\) tend to the prescribed relation. The other nine higher-scale rows, perpendicular in the fixed convention, give \(O(s^6)\) errors. Rotate these ten orthonormal rows to spread the low restriction with coefficient \(1/\sqrt{10}\) in each new row, exactly as in the earlier invariant. This proves the upper limit.

For the lower bound any ten-dimensional equation space meets the first-five-row space nontrivially. Take a unit restriction \(G_s\) in the intersection, with coefficients \((A_s,B_s,C_s,D_s,E_s)\); pointwise \(|G_s|\le\sqrt{10}\max_j|F_j|\) in the given orthonormal frame. The upper bound shows the mean of \(|G_s|\) is \(O_{\rm table}(s^5)\). Since the finitely many probabilities are fixed positive, each actual evaluation has the corresponding pointwise bound. Clear its denominator. With the last coefficient bounded and the correction terms in \(L\) of order \(s^8\) or higher,
\[
         A_s+s^2 B_sT+s^4 C_sT^2+s^4 D_sY
                                      =O_{\rm table}(s^5).
\]
Invert one full-rank four-row table restriction. Thus
\(A_s=O(s^5),\ B_s=O(s^3),\ C_s,D_s=O(s)\), and \(E_s^2\to1\). Along a lower-limit sequence pass to convergent scaled coefficients
\((A_s/s^5,B_s/s^3,C_s/s,D_s/s,E_s)\). After division by \(s^5\) the limit is a regression relation with coefficient \(+1\) or \(-1\) on \(Z\), so its absolute mean is at least \(\Psi_Z\). This proves (2). Fixed equivalent coefficient norms preserve the bounded-ratio criterion up to constants; the exact factor \(\sqrt{10}\) in this formula is for the stated monomial-orthonormal convention.

If the leading four columns have rank below four, the limit is instead zero. A common linear relation of these columns with a nonzero coefficient on \(T^2\) or \(Y\) gives a row \((s^4a,s^2b,c,d,0)\) of nonvanishing limiting norm and evaluations \(O(s^8)\) from the sphere correction, or zero. An exact dependence using only \(1,T\) means constant key and is handled by that exact vanishing relation instead. Together with the nine higher rows this bounds the scaled mean by \(o(1)\). In this leading-rank-deficient case all table features including \(Z\) already lie on an affine three-flat or lower-dimensional stock, so its table halfspace nets are linear. Again, full rank is needed only for the exact nonzero-scale formula, not for a lower-rank geometric difficulty.

## Height-only query normalization is physically realized

A table query is \(Q=a+bT+cT^2+dY+eZ\). For a finite strict nonconstant query bank replace its scores by the real affine spherical scores
\[
             S_s=\frac{s^5a+s^3b\,t+scL+sd y+e z}{1+L}.
\]
The signs are unchanged for all sufficiently small \(s\) since \(S_s/s^5\to Q\). Its actual spatial normal is
\[
                   \tfrac12(s^3b,\,sd,\,e,\,s^5a-sc)
\]
and its norm tends to \(|e|/2\), not to the norm of the triple \((c,d,e)/2\). Thus for a finite query bank with some nonzero height coefficient, its common actual normalized physical margin obeys
\[
 \gamma_s/s^5\longrightarrow
     \Gamma_Z=\min_{\substack{i,j\\e_j\ne0}}\frac{2|Q_j(i)|}{|e_j|}.
\]
Nonconstant table scores with \(e=0\) have normalized physical margins divided by \(s^5\) tending to infinity; omit constant queries. In particular, by (2),
\[
             \boxed{\displaystyle
        \lim_{s\downarrow0}\frac{M_{10}^\star(s)}{\gamma_s}
                           =\frac{\Psi_Z}{\sqrt{10}\,\Gamma_Z}.} \tag{3}
\]
When \(c>0\), the physical lifting retains a positive coefficient of \(L\) and the negative side omits the south pole, so it is a bounded open ball in the stereographic chart. In general these are the complete affine-cap tests on \(S^3\).

More strongly let \(\mathcal P^{Z}_\eta\) consist of **all** labeled table traces by scores with \(|e|\le1\) and absolute margin at least \(\eta\). Neither the constant nor the other three spatial feature coefficients are bounded. Let \(\mathcal S_\gamma(s)\) be all true affine spherical separated traces with spatial normal at most one and margin \(\gamma\) on this actual anisotropic stock. For every fixed finite stock and \(\eta>0\), sufficiently small \(s\) yields the all-family comparison
\[
           \boxed{\displaystyle
     \mathcal P^{Z}_{4\eta}\ \subseteq\
       \mathcal S_{s^5\eta}(s)\ \subseteq\ \mathcal P^{Z}_{\eta/4}.} \tag{4}
\]
For the left inclusion choose one finite-coefficient witness for each of the finitely many labeled traces in \(\mathcal P^Z_{4\eta}\), lift it using the displayed formula, and use the spatial-normal limit \(|e|/2\le1/2\). Every sign and a margin of at least \(s^5\eta\) persist simultaneously for sufficiently small \(s\). Pure base scores with \(e=0\) likewise satisfy the normal bound. No uniform bound on their coefficients is needed, since one fixed witness for each finite trace suffices.

For the right inclusion take an arbitrary normalized nontrivial physical affine score with spatial normal \((\alpha,\beta,\chi,\omega)\) and constant \(\delta\); \(|\delta|\le1\) by nontriviality on the sphere. Multiply by \(1+L\) and divide by \(s^5\), obtaining
\[
 \frac{\omega+\delta}{s^5}+\frac{2\alpha}{s^3}T+
   \frac{\delta-\omega}{s}T^2+\frac{2\beta}{s}Y+2\chi Z
   +(\delta-\omega)s^3Y^2+(\delta-\omega)s^5Z^2 .
\]
Its absolute value is at least \(\eta\) because of the original margin. Uniformly over such physical tests, delete the last two terms at error at most \(\eta/2\) once \(2s^3\max_iY_i^2+2s^5\max_iZ_i^2\le\eta/2\). Divide the remaining table score by two: it has height coefficient of magnitude at most one and absolute margin at least \(\eta/4\). This proves the right inclusion. Constant traces cause no difficulty. Unlike the earlier equal transverse-scale sandwich, no normalization on the other table feature coefficients is needed or obtained.

The new scaling is particularly relevant to the quantile and transverse polynomial-graph arguments, which deliberately made no restriction on the retained-coordinate coefficients. It proves that this normalization arises naturally even for the complete true separated spherical family, rather than being merely an artificial strengthening of the table challenge.

## Consequences for the general ten-equation endpoint

A universal linear net theorem for the physical ten-equation model at its bare first-moment budget necessarily implies the following table theorem: for every finite parabolic stock with \(\Psi_Z=O(\eta)\), the complete height-only separated family \(\mathcal P^Z_\eta\) admits a net of size \(O(R)\). To see this take the physical margin \(s^5\eta/4\); the left inclusion in (4) realizes every trace of \(\mathcal P^Z_\eta\), and (2) ensures the physical mean residual-to-margin ratio is bounded for sufficiently deep scaling. The hitting lower problem is transferred on the identical labels. Therefore any superlinear counterexample to this height-only thin-offset table theorem would give an actual ten-equation bare-first-moment counterexample, not just a combinatorial or unnormalized proxy.

Conversely, such a universal table theorem would yield linearity for this deep anisotropic model via the right inclusion and (2), taking the scaling sufficiently far separately for each fixed stock. Neither direction claims a *uniform* depth of scaling over arbitrary stocks or that every possible physical degeneration has the particular exponents \(2,4,5\). Thus the table challenge is a necessary genuinely geometric core of the general endpoint, and an exact equivalent within the sufficiently deep stated model. The arbitrary, potentially correlated signed thin offset in the height-only family is still unresolved. The previous transverse polynomial-graph and quantile-graph controls prove linearity for subclasses of it despite the unrestricted retained-coordinate coefficients.

More generally the same argument applies to exponents \(t=s^aT,y=s^bY,z=s^pZ\) with \(a>0,\ 2a<p<3a,\ p-a<b<p\). All four leading rows \(1,t,L,y\) then have order below \(p\), \(z\) has order \(p\), and every one of the nine high rows has order strictly greater than \(p\). The correction from \(L\) has order \(2b>p\). The chosen integer exponents are a simple reproducible example. The degree- and coefficient-normalized statements above use only the corresponding separation of orders.

## Exact controls

Two independent symmetric-noise stocks use 24 labels each, with full-rank leading four columns, nonzero affine reference \(\ell_0(T,T^2,Y)\), and \(Z=\ell_0+W\), where \(W\) is symmetric, independent of the base and zero with probability \(1/2\). The absolute mean \(\Psi_Z=\mathbb E|W|\) is then exact: condition on the base and use the median of the independent symmetric noise. In the two stocks the mean residuals are \(1/2\) and \(1/16\). The replay tests the lower comparison on 1,250 rational trial affine shifts.

For a quantitative finite-scale enclosure, choose one exact full-rank four-row basis of \((1,T,T^2,Y)\), and let \(I_0\) bound the absolute row sums of its rational inverse. If the absolute mean of a unit low row is at most \(K s^5\), after clearing the denominators (at most \(D_s=(1+L_{\max})^2\)) and subtracting the \(Z\) term and sphere corrections, the four-vector \((A,s^2B,s^4C,s^4D)\) is bounded in absolute maximum by
\[
         I_0s^5\big(D_s K/p_{\min}+\max|Z|+
                              s^3\max Y^2+s^5\max Z^2\big).
\]
Here \(p_{\min}\) is the smallest positive label probability. This gives a rational lower bound for \(|E|\) by one minus the squared sum of the derived bounds on the other four coefficients, clipped at zero; indeed \(\sqrt{1-u}\ge1-u\). After division by \(s^5\) the low-row numerator is an exact affine-height regression relation with last coefficient \(E\), plus a correction of absolute mean at most \(s^3\max Y^2+s^5\max Z^2\). Thus \(\Psi_Z\) and the bounded denominator yield an explicit finite-scale lower enclosure. If the row's mean exceeds the chosen \(K s^5\) it is already above that lower bound. The candidate optimizing low restriction and the sum of the nine high rows give the corresponding upper enclosure, with equal-spreading over the ten-frame as in (2).

At seven physical scales \(s=2^{-4},2^{-7},\ldots,2^{-22}\) the exact replay checks 336 low-candidate numerator identities and the rational enclosures; the resulting intervals for the normalized system mean/margin ratio converge to the predicted values about 2.33010 and 0.474342. Two finite strict banks (36 and 22 queries) supply 9,744 exact physical-score and sign/margin comparisons. Additionally 13,440 direct physical-to-height-only sign/margin pairs test the uniform right-inclusion mechanism on scores whose base coefficients grow greatly after scaling. A separate rank-defect stock \(Y=T^2\) verifies the lower-order vanishing relation at 30 actual sites/scales and the decay of its scaled error.

For illustration of the different normalization, each bank includes a strict height-cutting witness with a very large coefficient on another base feature. Its height-normalized limiting margin is one on the first stock, and \(1/8\) on the second, while its equal-transverse-scale three-coefficient-normalized limiting margin is respectively about \(0.03173\) and \(0.0001215\). These are different normalized margins for the **same literal table witness**; no claim is made that some other witness of that trace cannot improve the latter margin. They make concrete why the height-only coefficient model cannot be replaced by the earlier joint normalization without proof.

The unrestricted height-offset core remains open; these results identify it exactly on a new actual anisotropic spherical scale with independent exact arithmetic and all-family margin controls.
