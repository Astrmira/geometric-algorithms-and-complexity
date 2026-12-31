# C2: reciprocal dual anchors remove absolute slope-span and transverse-coefficient bins in a large-span shallow-strip bank

## 1. Exact scope

This is a complementary precision-free subcase of the large-slope-span, thin-strip second branch of main note 103. It allows the absolute slope-span scales to differ arbitrarily between rows, while requiring those scales to be comparable *within the retained marks of a single row*. A previous proof had to choose one equal exponent bin L across rows; the dual-anchor grouping here removes that shared-scale requirement and removes the fine beta rounding by absorbing its linear effect exactly. It does not guarantee the existence of many marks of comparable L_p on every row, and it does not cover a reciprocal spatial comb whose marks range over unboundedly many distinct L_p levels without a large comparable subset.

Fix target exponent ε>0, point-pair codegree λ≥1, and fixed constants \(\rho\in(0,1/4)\), \(C_D\ge1\). Work in one common Euclidean-normalized cube with coordinates in [-1,1], with a fixed choice of z axis. Actual open-ball rows have their normalized true score functions
\[
 f_i(u)=z-\alpha_i x-\beta_i y-\kappa_i\|u\|^2-\tau_i>0 ,
 \quad |\alpha_i|,|\beta_i|\le2,\qquad
 \kappa_0\le\kappa_i\le2\kappa_0\le1/1000.
\]
Here \(\kappa_i=1/(2c_{i,z})\) is the positive curvature parameter, not the codegree λ. Each row has a set \(S_i\) of m_i≥m₀ distinct actual hit labels with properties below. Constants \(\xi,\zeta,\sigma>0\) are sufficiently small in terms of fixed parameters; their choice will be specified.

* Every marked label has \(0<f_i(u)\le\sigma\kappa_0\).
* Marks lie in \(|y-m'_i x-b_i|\le w_i\), where the real projected slope \(m'_i\) is row dependent. Every interval of x-width ρ contains at most \(\xi m_i\) marks.
* Every marked p has at least \(\zeta m_i+1\) marks on each x-side at x-distance at least ρ. Every distinct actual trace B_j contains at most \(\zeta m_i\) of i's markers.
* Let \(L_p=\operatorname{diam}\{m'_j:p\in S_j\}\) over this bank. Each row has a real scale \(D_i>0\) with \(D_i\le L_p\le C_DD_i\) throughout its marked set, and \(w_i\le\sigma\min(1,D_i)\).

Then
\[
                 M\le C_{\varepsilon,\lambda,\rho,C_D}N^{1+\varepsilon}.       \tag{1}
\]
No lower bound on \(\kappa_0\), on \(D_i\), on \(w_i\), or on the strict margins is required. The theorem uses actual hit overlap and point-pair codegree exactly as the previous precision-free packets. It can also be used across arbitrary absolute curvature bins when each p belongs to only a bounded number of eligible bins, and the stated L_p comparison is measured within its bin bank. In particular the previous very-thin curvature lemma supplies this bounded bin-per-mark property under its explicit prerequisites. If the L_p condition holds only before rather than within such a split, it is not silently assumed to persist.

## 2. True common-point slope and transverse coefficient inequalities

For i,j sharing a marked p, use the left/right middle-point property to find in row i one mark on each x side of p, both outside the full actual trace B_j. At such u the difference \(f_j-f_i\) is strictly negative. At p both scores are positive and ≤\(\sigma\kappa_0\), so the absolute difference is at most \(\sigma\kappa_0\). The difference of x-linear coefficients after substituting the row-i strip gives
\[
 |(\alpha_i-\alpha_j)+m'_i(\beta_i-\beta_j)|
       \le \rho^{-1}\big(4\kappa_0+2w_i|\beta_i-\beta_j|\big).     \tag{2}
\]
Indeed in \((f_j-f_i)(u)-(f_j-f_i)(p)\) the y difference minus \(m'_i\) times the x difference is at most \(2w_i\), the squared norm difference at most 3, and the curvature difference at most \(\kappa_0\). Both signs of the x displacement have magnitude at least ρ, giving the absolute inequality from the two exclusive actual hits. This does not assume comparable transverse coefficients or projected slopes beforehand.

Reverse i,j and subtract the two linear combinations to obtain
\[
 |m'_i-m'_j|\,|\beta_i-\beta_j|
       \le\rho^{-1}\big(8\kappa_0+2(w_i+w_j)|\beta_i-\beta_j|\big).
\]
At a fixed p every involved \(w_i\le\sigma D_i\le\sigma L_p\). Choose \(\sigma\le\rho/32\). If two row slopes differ by at least \(L_p/2\), the term involving widths can be absorbed, bounding their beta difference by \(32\kappa_0/(\rho L_p)\). For any row slope, at least one of the two extreme slopes is at distance ≥\(L_p/2\); use that extreme and also compare the two extremes. Thus with \(B=100/\rho\) we have the uniform actual-incidence estimate
\[
                        \operatorname{diam}\{\beta_i:p\in S_i\}
                                   \le B\kappa_0/L_p.             \tag{3}
\]

## 3. A fixed anchor embedding of the stock, not of the geometric separator

For each physical label p occurring as a mark, choose one deterministic incident row j and set
\[
                              A(p)=(m'_j,\beta_j).
\]
The anchor of a label is fixed across all its marked incidences, and distinct stock labels remain distinct even if anchors coincide. By (3) and within-row scale comparability, the anchors of row i's marks lie in the dual axis box
\[
       |A_1(p)-m'_i|\le C_D D_i,\qquad
       |A_2(p)-\beta_i|\le B\kappa_0/D_i.                         \tag{4}
\]
Its two widths are arbitrary reciprocal scales. Neither is encoded absolutely.

Apply the high-arity rank-box stock library in dimension two to the fixed anchor-label stock, with exponent θ>0. Every dual box decomposes into at most \(D_\theta=O_\theta(1)\) disjoint canonical stocks; each physical label is in at most \(C_\theta N^\theta\) groups. Select one stock U contained in (4) for each row, retaining at least \(m_i/D_\theta\) of its original marks. The midpoint \((\bar m,\beta_0)\) of U's anchor coordinate bounding box is fixed by U (zero span in either coordinate is allowed). Every row selecting U satisfies
\[
               |m'_i-\bar m|\le C_DD_i,\qquad
               |\beta_i-\beta_0|\le B\kappa_0/D_i.                \tag{5}
\]
No nonaffine change of actual coordinates has been made. The anchor stock is used **only** to select and encode groups.

## 4. Absorb the beta mismatch into one actual linear coefficient

Define the row's effective coefficient
\[
                    a_i=\alpha_i+m'_i\beta_i-(m'_i-\bar m)\beta_0
\]
in group U. For two rows retaining p there, the exact difference is
\[
 a_i-a_j=(\alpha_i-\alpha_j)+m'_i(\beta_i-\beta_j)
                          +(m'_i-m'_j)(\beta_j-\beta_0).
\]
The first expression on the right is bounded by (2), (3) and \(w_i\le\sigma L_p\). The second is bounded by \(L_p B\kappa_0/D_j\le C_DB\kappa_0\), using (5) and the **original bank's** L_p of this common p (restriction to U only reduces candidate rows, but the original bound remains valid). Thus the a_i span at p among all rows selecting U is at most a fixed constant \(C_a\kappa_0\), dependent on \(\rho,C_D\), not on D_i or absolute \(\kappa_0\). Round each a_i downward to step \(\sigma\kappa_0\), obtaining a₀. For a fixed marked label p and U there are only \(O_{\rho,C_D,\sigma}(1)\) such a-code values.

For fixed U,a₀ define the true affine function of original spatial coordinates
\[
                      V(u)=z-a_0 x-\beta_0(y-\bar m x).
\]
On the row's marked points, the strip equation \(y=m'_ix+b_i+e,\ |e|\le w_i\) and the true score give the exact identity
\[
 V(u)= \kappa_i\|u\|^2+d_i+E_i(u),\quad
 d_i=\tau_i+(\beta_i-\beta_0)b_i,
 \quad E_i=(a_i-a_0)x+(\beta_i-\beta_0)e+f_i(u).
\]
This shows
\[
                             |E_i(u)|\le (B+2)\sigma\kappa_0.    \tag{6}
\]
The beta mismatch may be arbitrarily large as a coefficient; its effect along the row's central line has been absorbed **exactly** into a_i, and its only remaining contribution is its product with the thin strip width. No fine beta-grid code or absolute m-bin width is needed.

Choose one retained marked label of each row and round its V down to step \(\kappa_0\), obtaining V₀. For given U,a₀ and p retained in that row, the possible V₀ code lies within a fixed number of steps of V(p), since \(\kappa_i\|u\|^2\) varies on the cube by at most \(6\kappa_0\), and (6) bounds the residual. The common affine group projection is
\[
                                X=(x,(V-V_0)/(16\kappa_0)).
\]
All retained row marks lie in [-1,1]² for sufficiently small σ. The remaining coordinate is y, so this is a true invertible affine change of physical three-space with the expected positive z-coefficient in V. It preserves strict affine separation of original exclusive ball labels, unlike a nonlinear anchor-coordinate separator.

## 5. Actual three-point curvature forces normalized line dispersion

Take any three retained marks \(u_1,u_2,u_3\) from the same original row in increasing x-order, with successive x-distances at least ρ. Interpolate the first and last using positive weights matching the middle x; put \(\bar u\) for their weighted average, \(\overline{\|u\|^2}\) for the weighted squared norms, and \(Q=\overline{\|u\|^2}-\|u_2\|^2\). The actual projected strip gives \(|\bar y-y_2|\le2w_i\). Interpolating the **actual score identity**, not the rounded projection, gives
\[
   \bar z-z_2=\kappa_i Q+\beta_i(\bar y-y_2)+(\overline f-f_i(u_2)),
\]
where the last term has magnitude at most \(\sigma\kappa_0\), since marked f values are positive and in that interval. Expanding the squared-norm variance in all three coordinates gives
\[
 Q=\sum_{\rm coordinates}(\bar u^\ell-u_2^\ell)(\bar u^\ell+u_2^\ell)
                          +\sum_{\rm ends}\omega\|u_{\rm end}-\bar u\|^2 .
\]
The x-displacement term vanishes and the last sum has x variance at least \(\rho^2\), the product of the two successive x gaps. Using \(|\beta_i|\le2\), coordinate bound 1, and \(w_i\le\sigma\), we get
\[
 [1-\kappa_i(\bar z+z_2)]Q\ge \rho^2-12w_i-2\sigma\kappa_0.
\]
Choose σ small relative to ρ². Because the square-bracket coefficient lies in [0.998,1.002], this yields \(Q\ge\rho^2/3\). Equation (6), with \(\sigma(B+2)\le\rho^2/24\), then gives
\[
                    \overline V-V(u_2)\ge\kappa_0\rho^2/4.
\]
Consequently in X the interpolation discrepancy of the second coordinates is at least \(\rho^2/64\).

A line strip of width \(\delta<\rho^3/1024\) cannot contain such a triple. Indeed write its unit normal as (a,b). If \(|b|<\rho/4\), then \(|a|>0.9\); the first and last x differ by at least 2ρ, while X's second coordinates differ by at most 2, contradicting the two line residuals of magnitude ≤δ. Thus \(|b|\ge\rho/4\). But matching x by interpolation gives second-coordinate discrepancy at most \(2\delta/|b|\le8\delta/\rho<\rho^2/64\), a contradiction. Any such strip's marks therefore lie in at most two x-intervals of length ρ (start at the least remaining x and greedily cover an interval; a third start would be a forbidden triple). The original horizontal nonconcentration gives at most \(2\xi m_i\) such marks, and hence at most \(2D_\theta\xi\) fraction after selecting U.

All estimates are uniform in the original \(\kappa_0\) and D_i. In particular the curvature term is real, normalized by the group's actual common scalar curvature bin, not inferred from the mere shape of a drawn curve.

## 6. Entropy completion

Choose θ and η small enough that \((1+\theta)/(1-a(\eta))<1+\varepsilon\), using the prior precision-free entropy theorem. Then choose original horizontal dispersion and marked-overlap fractions ξ,ζ sufficiently small relative to η and \(D_\theta\), and choose σ sufficiently small for (2)–(6) and §5. Use fixed-color-size VC samples from U-retained marks and round their common X projections onto the \(F^{-B'-2}\) grid, with F a large power of two of order \(\log(2+M)\), and \(B'\) the entropy theorem exponent. The established line dispersion of §5 ensures the q-centers' \(F^{-12}\) strip condition for sufficiently large F. Original actual overlap survives the constant retention loss and sampling. Group by U,a₀,V₀,color vector (and by curvature bin if using the allowed bounded-per-mark-bin extension). Given any retained actual label p, there are at most \(C_\theta N^\theta\) choices of U, a fixed number of a₀,V₀ choices per U, and only \(F^{O(1)}\) color-code choices. As before, M has polynomial bound from the actual quadratic ball lift (duplicate-row traces excluded by nontrivial overlap cap). Thus
\[
              H(J\mid P_{\rm mark})\le\theta\log N+O(\log\log(3+N)).
\]

Apply the precision-free codegree-height entropy theorem within each group, including its ≥1/16 retained color sets. Then sample rows uniformly, retaining the row-marginal and \(H(I\mid G)\ge\log M-4\). The same chain rule yields
\[
             (1-a(\eta))\log M\le(1+\theta)\log N+O(\log\log(3+N)).
\]
Our strict exponent slack gives (1).

This handles the second-kind local geometry when every row supplies a comparable-scale marked subset. Unlike 103's original common L code, the absolute D_i's can differ arbitrarily and each row can retain all marks with L_p in its own comparable band. The beta coefficient is never rounded separately. What remains genuinely open is the passage from an arbitrary bank to enough such subsets (or a separate direct solution of the row-wise reciprocal-scale comb when L_p ranges over too many magnitudes), as well as the unrestricted arbitrary spatial scale selection before this common-cube local analysis.

## 7. Independent exact controls and what they do not claim

The attached replay has three separated components. It intentionally does not manufacture a purported whole physical bank where every mark has the required comparable positive L_p.

* Three genuine balls with positive comparable curvature, different continuously valued projected strip slopes and nonzero unequal beta coefficients share a real middle mark p=0. Their other marks have both x-sides and are actual exclusive sphere hits, with all true positive normalized scores in the tiny stated shallow interval. The parameters are set by separated projected radial bands and an actual quadratic score identity; all 39 stock-ball strict signs are checked directly as rational inequalities, not inferred from projected line masks. The replay checks six actual middle-pair statements, six real slope inequalities (2), six beta-span comparisons (3) and six effective-a comparisons at that shared point. Other marks of this small control are private, so the whole bank is **not** claimed to satisfy the row-wide L_p lower bound.
* One actual narrow curved marked patch has a substantial transverse beta mismatch \(|\beta_i-\beta_0|=2/3\), reciprocal scale \(D=\kappa_0=2^{-80}\), and strip width \(2^{-180}\). Each of its 17 rational z coordinates is chosen by an integer-grid bisection of the **true sphere score** to have strictly positive tiny physical power. This is not a paraboloid approximation in place of a ball. The replay verifies all 17 effective-a absorption identities, their small residuals and actual common-coordinate bounds, plus 680 exact real three-point x-barycenter, Euclidean curvature-variance and normalized interpolation-discrepancy tests. Thus the main geometric transfer does not depend on beta coefficients being close by themselves.
* Five independent synthetic (explicitly non-geometric-incidence) reciprocal anchor boxes have absolute D scales from \(2^{-20}\) to \(2^{-900}\) at \(\kappa_0=2^{-1000}\). Their 405 anchor labels and 45 exact subset midpoint checks exercise the rectangle containment interface; the actual fixed-stock canonical decomposition and mass bounds were already independently replayed in the preceding packets.

The analytic proof is for arbitrary real balls under the stated complete bank conditions; the controls isolate its new true geometric interfaces and the reciprocal stock-index grouping, rather than offering numerical substitutes for those hypotheses.
