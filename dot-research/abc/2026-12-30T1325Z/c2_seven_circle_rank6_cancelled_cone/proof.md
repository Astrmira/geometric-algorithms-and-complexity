# Seven all-circle reference anchors: closing the cancelled-factor, one-exception rank-six case

This finishes the reference-rank-six alternative left by the genuine-pole second-height column repair, and yields a complete **fixed seven-circle reference shape, every fixed offset** result when the anchors are actual radial-normal perturbations of their fixed directions. It does not assert uniformity over degenerating projected reference shapes or the unrestricted seven-equation endpoint.

## 1. Setup and the missing rank-six case

Let \(h=\sqrt\gamma\). The actual \(S^3\) stock obeys the weighted original quadratic-evaluation reconstruction with seven real anchors \(a_j\), errors \(e_i\ge1\) of bounded first mean, \(|\beta_{ij}|\le e_i\), and \(\|E_i\|\le C e_i h^3\). In particular for any physical degree-two restriction \(F\) with bounded original coefficient norm,
\[
             |F(x_i)|\le e_i\sum_{j=1}^7|F(a_j)|+C e_i h^3.
                                                               \tag{1}
\]
All seven distinct fixed reference directions \(p_j\) lie on a fixed proper circle
\[
        p(\phi)=r_C(e_1\cos\phi+e_2\sin\phi)+a m,\qquad
        |a|<1,\quad r_C=\sqrt{1-a^2}>0,
\]
in the direction three-space orthogonal to \(n\). The physical reference affine plane is \(n\cdot x=c\), with fixed \(\rho=\sqrt{1-c^2}>0\). The actual anchors are genuine radial-normal perturbations
\[
             a_j=R(z_j)p_j+(c+z_j)n,\quad
             R(z)=\sqrt{1-(c+z)^2},\quad
             z_j=s\zeta_j+O(s^2),\quad c_0 h^2\le s\le C_0 h .
                                                               \tag{2}
\]
In particular the reference directions are fixed exactly, not allowed to wander independently. The normal perturbations' \(O(s^2)\) terms can be arbitrary with a uniform constant; they need not be analytic in \(s\) or the canonical rational rotation.

The preceding seven-circle classification of the multipliers of the normalized mixed feature space \(Q(y)+\zeta L(y)\), where \(y=\operatorname{proj}_{n^\perp}x/\rho,\ \zeta=z/s\), reduces the nonaffine rank-six cancelled common-factor case to six circular offsets equal to an affine circular function and one genuine exceptional offset:
\[
              \zeta_j=A(p_j)\ (j\ne j_0),\qquad
              \zeta_{j_0}\ne A(p_{j_0}),\qquad
              A\in\mathcal T_1 .
\]
Here \(\mathcal T_d\) denotes real trigonometric degree at most \(d\) on the proper circle. Regard \(A\) as a bounded affine polynomial of the projected triple \(y\), extending its circular values. The old reference evaluation column span is exactly
\[
                 \{ (Q(p_j))_{j=1}^7:Q\in\mathcal T_2\}
                          +\operatorname{span}(\mathbf1_{j_0}).
                                                               \tag{3}
\]
Indeed pure degree-two restrictions on the circle have rank five. Mixed values \(\zeta L=A L\) except for a spike at \(j_0\), and \(A L\in\mathcal T_2\). The column \(\zeta-A\) gives the nonzero spike, and no nonzero \(\mathcal T_2\) polynomial can vanish at the six normal nodes (its number of distinct zeros is at most four). Thus (3) has rank six. In particular the column \(\zeta^2\) now belongs to the old span and the previous genuine-pole repair cannot be used.

We close this case in three branches, including all fixed choices of proper circle, fixed affine offsets \(A\) and exceptional difference.

## 2. Great circle, or six equal normal offsets

If \(a=0\), all actual anchors in (2) satisfy the exact affine equation \(m\cdot x=0\). Thus the actual three-flat first-moment theorem applies with slab anchor width zero, and gives \(O(R)\); no mixed row is necessary.

Suppose next \(A\) is constant (possibly \(a\ne0\)). The six regular actual heights are all of the form \(sA+O(s^2)\); the exceptional actual height differs from these by a fixed nonzero multiple of \(s\) up to \(O(s^2)\). Choose the actual height \(z_r\) of one regular anchor and the actual exceptional height \(z_e\). Both are \(O(s)\), \(z_e-z_r\ne0\) for small \(h\), and their separation is comparable to \(s\). The function \(w(z)=aR(z)\) gives all actual anchors' \(m\)-coordinate exactly. Its derivatives are bounded uniformly near zero because \(\rho>0\).

Let \(\ell(z)\) be the affine secant interpolating \(w\) at \(z_r,z_e\). Its slope is bounded. For each regular actual anchor \(z_j\), \(|z_j-z_r|=O(s^2)\) and every height between \(z_j\) and \(z_r\) differs from every point in the interval between \(z_r,z_e\) by \(O(s)\). The mean value theorem applied to the derivative of \(w-\ell\) therefore gives
\[
                          |w(z_j)-\ell(z_j)|\le C s\,|z_j-z_r|
                                                         \le C s^3.
\]
At the exceptional anchor this residual is zero. The genuine original affine form
\[
                          m\cdot x-\ell(n\cdot x-c)
\]
has bounded coefficient norm and spatial normal norm at least one. Hence every actual anchor is within \(O(s^3)=O(h^3)\) of its fixed actual affine three-plane. This closes the full first-moment endpoint by the near-global-three-flat theorem: its parameter \(A_{\rm slab}=(\sigma+h^3)/h^2=O(h)\) and the known triple-log sum is uniformly bounded. This argument explicitly handles arbitrary \(O(s^2)\) height perturbations; an exact two-height anchor stock is not required.

## 3. Nonconstant affine regular offsets on a non-great circle: a different rank-repair column

It remains \(a\ne0\) and \(A\) nonconstant on the circle. Put
\[
             L_C(x)=m\cdot x-\rho a+(ca/\rho)z,\qquad z=n\cdot x-c .
\]
This true physical affine form is the tangent-line correction of the radial \(m\)-coordinate at \(z=0\). On the radial-normal family (2),
\[
       L_C(a_j)=a[R(z_j)-\rho+(c/\rho)z_j]
               =\kappa z_j^2+O(z_j^3)
               =\kappa s^2\zeta_j^2+O(s^3),
                  \qquad \kappa=-a/(2\rho^3)\ne0 .              \tag{4}
\]
The coefficient follows from \(R''(0)=-1/\rho^3\).

**Claim.** There is a real affine feature \(G(y)\) whose circular restriction has degree one, such that the seven reference values \(\zeta_j^2G(p_j)\) do not belong to (3).

To prove the claim it suffices to consider the six normal nodes, on which those values equal \(A(p_j)^2G(p_j)\). Write \(v=e^{i\phi}\) and \(A=A_0+A_+v+\overline{A_+}v^{-1}\) with \(A_+\ne0\). If every real trig-degree-one \(G\) gave six values in the degree-two interpolation space, then the complex linear combination \(G=v\) would as well. But \(A^2v=A_+^2v^3+Q_2(v)\), with \(Q_2\) of trig-degree at most two. Thus there would be a complex trig-degree-two \(Q\) agreeing with \(v^3\) at the six different normal nodes. The polynomial \(v^2(v^3-Q(v))\) has degree exactly five, leading coefficient one, and would have six distinct roots, impossible. At least one of the real \(G=\cos\phi,\sin\phi\) works, and it extends affinely in the fixed projected triple. The claim follows.

Select six old normalized feature columns with independent reference evaluations and append a seventh column whose **actual evaluation** is
\[
                              s^{-2} L_C(a_j)G(y_j).
                                                               \tag{5}
\]
By (4), \(y_j=p_j+O(s)\), and the claim, these seven columns converge at rate \(O(s)\) to an invertible reference matrix (the new limit column is \(\kappa\zeta_j^2G(p_j)\)). Consequently the actual matrices have uniformly bounded inverses for small \(s\).

Choose two reference multipliers \(L_1,L_2\) spanning the affine circular functions vanishing at the exceptional angle \(\phi_0\), e.g. \(1-\cos(\phi-\phi_0),\sin(\phi-\phi_0)\). Their common zero is precisely \(\phi_0\), and \(L_2\) has a simple zero there. The mixed rows
\[
                               -A(y)L_k(y)+\zeta L_k(y)
\]
vanish at all seven reference nodes. Their actual normalized values are \(O(s)\), by (2). Correct the old coefficients on the selected six columns and add a coefficient \(d_{k,s}\) on (5), to make every actual normalized row exactly zero on the seven actual anchors. The bounded inverse argument gives all corrections, including \(d_{k,s}\), of order \(O(s)\).

Multiplying by \(s\) gives the genuine bounded-coefficient physical degree-two row
\[
                    F_{k,s}(x)=sQ_{k,s}(y)+z L_{k,s}(y)
                                  +b_{k,s}L_C(x)G(y),
                               \qquad b_{k,s}=d_{k,s}/s=O(1).
                                                               \tag{6}
\]
Here \(Q_{k,s}\to-A L_k,\ L_{k,s}\to L_k\) at rate \(O(s)\). All actual anchors are exact zeros of (6), and its original coefficient norm is uniformly bounded. Equation (1) thus gives the true physical residual
\[
                                |F_{k,s}(x_i)|\le C e_i h^3.     \tag{7}
\]
The extra term differs from the previous second-height column repair: \(L_CG\) is a true degree-two product, its normalized evaluations at scale \(s^{-2}\) bring the missing cubic-harmonic direction, and its coefficient in (6) remains bounded.

## 4. The exact radial cone gives a better approximation than the tilted plane

It is important not to drop the physical \(L_C G\) term upon using the old tangent-plane baseline. Its coefficient is order one, so a mere \(O(e_i\gamma)\) comparison to that plane would not suffice near the saddle. Instead all seven real anchors in (2) satisfy the exact physical degree-two restriction
\[
                   C(x)=(m\cdot x)^2-a^2[1-(n\cdot x)^2]=0 .
\]
Its bounded coefficient norm implies \(|C(x_i)|\le C' e_i h^3\). From the genuine affine height row and (1), all labels satisfy \(|z_i|\le C e_i s\); from \(L_C\) and (4), \(|L_C(x_i)|\le C e_i(s^2+h^3)\).

Labels with \(e_i h\) above a fixed small constant have the fixed-reference-point diameter protection and may be removed. For every other label, \(z_i\) is uniformly small; \(w_i=m\cdot x_i\) is close to \(\rho a\), since the physical tilt estimate has bounded coefficients and \(e_i s\le C e_i h\). The factor \(w_i+aR(z_i)\) is bounded away from zero because \(a\ne0,\ \rho>0\) are fixed. Factorizing \(C(x_i)\) gives
\[
                            |w_i-aR(z_i)|\le C e_i h^3 .         \tag{8}
\]
The true circular-plane radius is bounded below: by the actual sphere equation and (8), it differs from \(r_C R(z_i)\) by \(O(e_i h^3)\). Define the actual baseline at the **same true height**, with the actual \(e_1,e_2\) angle \(\phi_i\):
\[
                              X(\phi,z)=R(z)p(\phi)+(c+z)n .
\]
Then (8) and the sphere identity prove
\[
                             |x_i-X(\phi_i,z_i)|\le C e_i h^3.
                                                               \tag{9}
\]
This exact curved baseline is the right geometric comparison for (6). It is not an approximation to a fictitious reference circle at zero height. On a fixed small physical height and angular box, the pulled-back coefficients and all fixed-order derivatives are bounded, because \(R(z)\) is smooth with positive radius there. Since (6) is bounded-coefficient, its pullback \(f_{k,s}=F_{k,s}\circ X\) has at every small-error actual label
\[
                              |f_{k,s}(\phi_i,z_i)|\le C e_i h^3.
                                                               \tag{10}
\]
On this baseline the new factor satisfies the exact identity and Taylor bound
\[
           L_C(X(\phi,z))=a[R(z)-\rho+(c/\rho)z]=O(z^2).
                                                               \tag{11}
\]
It is independent of angle and its value and first derivative with respect to height vanish at zero.

## 5. Uniform regular-root and simple-saddle correction

Away from a fixed small neighborhood of the common reference multiplier root \(\phi_0\), at least one \(L_k(p(\phi))\) is bounded away from zero. The physical row (6) on the exact baseline has height derivative equal to this multiplier plus \(O(s+|z|)\), by (11) and bounded coefficient derivatives. For small \(h,e_i h\), the IVT with fixed angle and height shift \(O(e_i h^3)\) yields a regular root of that row. Thus the actual label lies within \(O(e_i\gamma)\) of this actual root curve by (9) and \(h\le1\).

Near \(\phi_0\) choose the simple multiplier \(L_2\). In coordinates \(u=(t,z)=(\phi-\phi_0,z)\), the pulled-back row \(f_s\) has actual Hessian \(A_s\) at \((0,0)\) satisfying
\[
           (A_s)_{tt}=O(s),\quad
           (A_s)_{tz}=L_2'(p(\phi_0))+O(s)\ne0,\quad
           (A_s)_{zz}=O(1),\qquad |\nabla f_s(0,0)|=O(s).
\]
The additional product from (6) changes only the bounded \(zz\) entry at the base point, since (11) vanishes to second order in the physical height and \(G\) is smooth. No convergence of \(b_{k,s}\) is needed. Therefore \(A_s\) is uniformly invertible with strictly negative determinant. All third derivatives on a fixed box are uniformly bounded. The contraction map \(u\mapsto u-A_s^{-1}\nabla f_s(u)\) and the line-segment Hessian integral as in the physical saddle theorem give a critical point \(u_s=O(s)\) and
\[
                         c'|u-u_s|\le |\nabla f_s(u)|
                                                   \le C'|u-u_s|
\]
on a sufficiently small fixed neighborhood of it.

Labels within \(h\) of this point are at actual physical distance \(O(e_i h)\) from the corresponding baseline sphere point, and have the physical diameter-layer net. Every other such label has distance \(r_i\ge h\) to \(u_s\). Its error (10) obeys \(e_i h^3\le e_i\gamma r_i\). Choose the coordinate derivative of largest magnitude, at least \(c''r_i\), and move this coordinate by at most \(K e_i\gamma\). Uniform Hessian bounds give derivative variation at most \(C K e_i\gamma\), smaller than half its magnitude after first fixing sufficiently large \(K\) and then sufficiently small cutoff \(e_i h\). IVT gives a regular row zero within that physical-coordinate distance. Together with (9) and the fixed Lipschitz coordinate map this is a true \(O(e_i\gamma)\) physical approximation.

The actual regular-zero loci of the finitely many rows on the radial cone baseline are of uniformly bounded semialgebraic format (use ordinary rational angular charts and the positive-radius algebraic function \(R(z)\)). Their regular arcs admit a uniformly bounded graph decomposition. This is precisely the earlier arbitrary-vector bounded-format curve first-moment theorem, so their label parts contribute \(O(R)\) to a common all-direction margin-separated strong net. The high-error and critical-point diameter parts likewise contribute \(O(R)\) by fixed threshold division and the established dyadic first-moment allocation. This proves the desired case.

## 6. What is now covered, and what is not

For a fixed proper circular shape of seven distinct projected reference directions under the exact radial-normal families (2), all fixed choices of seven offsets are now covered:
* affine offsets (reference rank five) by the two-tilted-slab protection;
* full normalized reference rank seven, by the earlier regular/simple-saddle or double-multiplier height moment proofs;
* nonaffine rank six genuine pole, by the second-height-column repair and physical saddle theorem;
* nonaffine rank six affine-cancelled common factor with one exceptional offset, by the present proof.

Thus the seven-circle fixed reference model has a linear **bare first-moment** all-direction net throughout its offset classification, including arbitrary \(O(s^2)\) normal-height perturbations with exactly fixed directions. The constants may depend on the whole fixed reference geometry and offsets, including the circle offset \(a\), the nonconstant Fourier coefficient and the exceptional difference. This does **not** settle coalescing or moving projected reference nodes, arbitrary noncircular seven-anchor geometry, or the original unrestricted seven-equation endpoint.

## 7. Exact independent true-sphere controls

The rational replay constructs four actual \(S^3\) banks at \(h=2^{-20},2^{-40}\), \(s=h/2\): two with six nonconstant affine regular offsets and one exceptional offset, two with six constant regular offsets and one exception. Each anchor gets a distinct independent \(O(s^2)\) rational height-rotation perturbation. The two extra labels per bank perturb both angle/height and the actual radial-circle offset, and have nonzero physical cone residual. For the nonconstant case the original mixed feature rank is six, while the column \(L_CG/s^2\) has the necessary independent limit and permits exact actual row corrections. The chosen physical correction coefficients tend to approximately \(3.286423,-1.765493\), and the simple-root row's base Hessian determinant tends to \(-4\). The constant-offset secant has measured maximum anchor residual less than \(0.607s^3\) in both banks.

Across four banks there are 36 actual labels, 144 exact weighted basis volumes, 252 Cramer bounds, 36 true weighted reconstructions, 28 exact actual mixed-row zeros, 36 physical row inequalities, 28 exact cone anchor zeros, 36 true cone residual tests including 8 nonzero target residuals, 36 actual same-height baseline checks, 14 secant slab anchor inequalities, 18 physical slab inequalities, and 1,026 exact score margin tests. The replay checks the supplied actual model and rank repair rather than replacing the general analytic saddle/curve proof above.