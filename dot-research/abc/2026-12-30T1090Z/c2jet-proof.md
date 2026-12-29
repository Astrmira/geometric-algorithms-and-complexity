# Seven equations: normalized transverse jets isolate the anchors even at a common projected circle

This addresses a genuine part of the remaining original seven-equation weighted-anchor affine-altitude interval, including a **common projected algebraic curve** rather than only transverse isolated roots in the projected two-sphere. The mechanism is to rescale the thin actual global affine residual by its geometric width \(s\), and to retain its first-degree mixed quadratic constraints with the projected coordinates. Terms quadratic in the rescaled normal are not used. A compactification of this normal coordinate keeps the estimates uniform on the entire weighted stock.

## 1. A reference-system metric-error criterion

Use the weighted actual-anchor theorem for seven restrictions at bare first moment \(\delta_i=e_i h^3\), \(h=\sqrt\gamma\). There are at most seven actual anchors \(a_j\) and their weighted reconstruction of the complete original quadratic evaluation vectors is
\[
                  V(x_i)=\sum_j\beta_{ij}V(a_j)+E_i,\qquad
             |\beta_{ij}|\le e_i,\quad \|E_i\|\le C e_i h^3
\]
with \(e_i\ge1\), \(\sum e_i=O(N)\). In particular for **any** original degree-two restriction \(Q\), not necessarily vanishing at anchors,
\[
                  |Q(x_i)|
                    \le e_i\sum_j |Q(a_j)|+C e_i h^3\|Q\| .       \tag{1}
\]
The right uses the actual anchored values, not fictitious reference points.

Fix an affine three-plane \(H=\{x:n\cdot x=c\}\) with unit normal \(n\), such that its spherical intersection has radius \(\rho=\sqrt{1-c^2}\ge\rho_0>0\) fixed. Assume the seven actual anchors lie within signed distance \(O(s)\) of this plane, where
\[
                                c_0 h^2\le s\le C_0 h              \tag{2}
\]
for fixed positive constants. Write the normalized coordinate triple \(y=\operatorname{proj}_{n^\perp}x/\rho\), the true global height \(z=n\cdot x-c\), and scaled normal coordinate \(\zeta=z/s\). Let a fixed finite family of reference rows consist of

* pure rows \(P_\nu(y)\), degree at most two;
* mixed rows \(Q_\nu(y)+\zeta L_\nu(y)\), with \(Q_\nu\) degree at most two and \(L_\nu\) affine.

Their coefficients are uniformly bounded. Suppose **each row evaluated in the original actual anchors' \((y_j,\zeta_j)\) coordinates has absolute value at most \(C_1h\)**. They need not vanish exactly there. The mixed rows are genuine original quadratic restrictions with coefficient norm \(O_{\rho_0}(1/s)\), while pure rows have bounded coefficient norm. Applying (1) to all these rows, and to the physical affine height \(z\), gives
\[
\begin{split}
     |P_\nu(y_i)|&\le C e_i h,\\
     |Q_\nu(y_i)+\zeta_i L_\nu(y_i)|
                       &\le C e_i(h+h^3/s)\le C e_i h,\\
     |z_i|&\le C e_i(s+h^3)\le C e_i s .                            \tag{3}
\end{split}
\]
Here (2) bounds \(h^3/s\le h/c_0\). This is the useful intermediate-scale feature: normal-**linear** mixed rows cost \(1/s\), not \(1/s^2\), in the original coefficient norm. A term \(\zeta^2\) would lose this advantage.

Define compactified normal coordinates
\[
                    \lambda=\frac{\zeta}{1+|\zeta|},\qquad
                    \omega=\frac1{1+|\zeta|}=1-|\lambda|.
\]
On the compact reference parameter space \(S^2\times[-1,1]\) consider the continuous system
\[
       \mathcal G(p,\lambda)=\bigl(P_\nu(p),\
                        (1-|\lambda|)Q_\nu(p)+\lambda L_\nu(p)\bigr).
                                                                         \tag{4}
\]
We require the following uniform **projected metric-error bound** for a finite nonempty set of reference directions \(Z\subset S^2\):
\[
              \operatorname{dist}(p,Z)\le C_2\|\mathcal G(p,\lambda)\|
                  \quad\text{for every }(p,\lambda)\in S^2\times[-1,1].
                                                                         \tag{5}
\]
The finite cardinality, coefficients and constant \(C_2\) must be uniformly bounded for the particular family under consideration. Pure rows alone may already imply (5); in the mixed example below they do not.

**Theorem.** Under (1)–(5), every original separated affine test has one common strong net of size \(O(R)\).

## 2. Proof of the metric-error criterion and its transverse sufficient condition

For an actual sphere point,
\[
             \|y_i\|^2=1-(2c z_i+z_i^2)/\rho^2.
\]
If \(\|y_i\|\) is not in \([1/2,2]\), then \(|z_i|\) exceeds a fixed positive constant depending only on \(\rho_0\), since \(|z_i|\le2\). In that case (3) gives \(e_i h\gtrsim1\), so the physical distance to any one fixed reference sphere point is already \(O(e_i h)\).

Otherwise set \(p_i=y_i/\|y_i\|\). From the exact sphere relation and (3),
\[
                \|y_i-p_i\|\le C |z_i|
                                       \le C e_i s\le C e_i h .
\]
Do not transport an unnormalized term \(\zeta_iL(y_i)\) by this projection: it could introduce \(e_i^2\). Instead multiply each mixed row by \(\omega_i=1/(1+|\zeta_i|)\) first. Its new coefficients in \(y_i\) are uniformly bounded since \(\omega_i,\lambda_i\) lie in bounded intervals. On the bounded \(y\) region the derivatives of all pure and normalized mixed rows are therefore uniformly bounded, independent of the actual \(\zeta_i\). Equation (3) after normalization and replacement by \(p_i\) gives
\[
                              \|\mathcal G(p_i,\lambda_i)\|
                                                  \le C e_i h.
\]
By (5) choose an actual reference direction \(p^*\in Z\) within \(O(e_i h)\) of \(p_i\). Its corresponding physical reference point \(a^*=c n+\rho p^*\) lies in the original \(S^3\), and
\[
                \|x_i-a^*\|
                \le |z_i|+\rho\|y_i-p_i\|+\rho\|p_i-p^*\|
                                                    \le C e_i h.  \tag{6}
\]
This proof includes arbitrary high-error labels. The bounded reference family need not consist of actual stock labels; it is used only for the fixed geometric partition.

If (4) has finitely many common zeros, all with \(\lambda\in(-1,1)\), and the **unnormalized** reference system in local \((p,\zeta)\) coordinates has Jacobian rank three at every corresponding zero, then (5) follows automatically for this fixed reference system. Indeed at such a zero choose three row components with invertible \(3\times3\) local derivative, and use the inverse function theorem to bound the distance to that zero by a constant times the vector residual in a neighborhood. The maps between finite \(\zeta\) and \(\lambda\) are locally bi-Lipschitz and \(\omega\) is bounded below nearby. Thus the same local metric bound holds for the continuous compactified system, even at \(\lambda=0\). On the remaining compact set the continuous residual norm is bounded below by a positive constant. Take \(Z\) to be the projected common zeros. This proof needs no lower bound on \(\omega_i\) at arbitrary stock labels; it only uses such a bound near the finitely many reference roots. Boundary \(\lambda=\pm1\) must be excluded explicitly.

Finally partition the actual stock by its chosen reference point and its original dyadic \(e_i\) layer. By (6), a part of upper error \(E\) has actual physical chord diameter \(O(Eh)\), so the main spherical paired-projection separated-test theorem gives nets on the **actual part labels** of cost \(O((n/k')[1+\ln E])\). Square-root first-moment allocation over a fixed finite number of references yields total \(O(R)\), as before. This proves the theorem.

A simpler special case uses no mixed rows: if projected actual anchors approach the common reference zero set of two quadrics with transverse finite intersections on a fixed \(H\)-sphere, the pure rows themselves give (5). The more interesting example below has an actual full common circle of its pure equations, so one cannot appeal to this special case.

## 3. An explicit reference common-circle system with seven isolated lifted roots

Take \(H=\{x_4=0\}\), \(\rho=1\), and use triple coordinates \((x,y,w)\in S^2\). Choose five distinct equatorial unit directions
\[
                 p_j=(\cos\phi_j,\sin\phi_j,0),\quad j=1,\ldots,5,
\]
and the two poles \(p_6=(0,0,1)\), \(p_7=(0,0,-1)\). Give them reference normal parameters
\[
                       \zeta_j=x_j^2-y_j^2
\]
(in particular the poles have \(\zeta=0\)). The pure reference rows are
\[
                               P_1=xw,\qquad P_2=yw.               \tag{7}
\]
Their common zero set on \(S^2\) is the entire equator and both poles; they cannot themselves furnish the finite projected metric bound.

Let \(Q_0=x^2-y^2\). Interpolate two degree-two reference polynomials \(Q_x,Q_y\) in the seven-dimensional linear space
\[
                        \operatorname{span}\{1,x,y,x^2-y^2,2xy,w,w^2\}
\]
to take respectively the values \(\zeta_j x_j,\zeta_j y_j\) at those seven reference points. This interpolation is uniquely possible: the first five functions restrict to the degree-at-most-two trigonometric polynomials on the equator, and no nonzero such polynomial vanishes on five distinct equatorial positions (multiply by \(e^{2\mathrm i\phi}\) and use the degree-four polynomial root bound). The two remaining basis functions are then determined by their evaluations at the two poles. These polynomials are fixed once the five angles are chosen, with bounded coefficients for that fixed choice. Define the three mixed rows
\[
                  R_0=\zeta-Q_0(p),\quad
                  R_x=\zeta x-Q_x(p),\quad R_y=\zeta y-Q_y(p).      \tag{8}
\]
Their affine mixed factors are \(1,x,y\), with degree-two constant-normal terms as required. They vanish at all seven reference lifted anchors.

We prove that the reference compactified system from (7)–(8) has exactly the seven projected roots and that all are simple as lifted three-variable roots. First at \(\lambda=\pm1\), its normalized \(R_0\) row equals \(\lambda\ne0\), excluding both boundaries. Hence we may use finite \(\zeta\) on every zero. By (7) its projected point lies on the equator or at a pole.

At either pole the \(R_0\) equation fixes \(\zeta=0\), and the other two rows vanish by interpolation. The two pure-row differentials along the tangent \(x,y\) coordinates have independent coefficients \(w=\pm1\); \(R_0\) has derivative one in \(\zeta\). Thus the Jacobian has rank three there.

For the equator use the complex coordinate \(v=x+\mathrm i y\), \(|v|=1\). The \(R_0\) equation then fixes \(\zeta=(v^2+v^{-2})/2\). The restriction of \(Q_x+\mathrm i Q_y\) to the equator is a degree-at-most-two trigonometric polynomial, so \(v^2(Q_x+\mathrm i Q_y)\) is an ordinary polynomial of degree at most four. Its interpolated value at \(v_j=e^{\mathrm i\phi_j}\) is \((v_j^5+v_j)/2\), by the two prescribed mixed rows. Consequently the ordinary monic-leading-coefficient identity is
\[
 \boxed{\displaystyle
 v^2\bigl(\zeta v-Q_x(p)-\mathrm i Q_y(p)\bigr)
                            =\frac12\prod_{j=1}^5(v-v_j).}        \tag{9}
\]
The left difference is a polynomial of degree five with leading coefficient \(1/2\), vanishing at the five distinct interpolation nodes; this proves the identity. Its zeros on the equator are exactly the five nodes, all simple. At any such root, the pure-row derivatives in the transverse \(w\) direction have coefficient vector \((x,y)\ne0\). The \(R_0\) derivative fixes the variation in \(\zeta\) from any variation of \(p\). Along the remaining equatorial tangent direction with \(\zeta=Q_0(p)\), by (9) at least one of the two mixed-row derivatives is nonzero because \(v_j\) is a simple root. Thus the full derivative has rank three at every one of the five roots as well.

We have proved exactly the compactified finite-root hypothesis of §2 for this fixed system, with seven projected roots. In particular (5) holds globally. The geometric gain over the earlier generic finite-projected-root condition is genuine: the pure system (7) has a whole one-dimensional common component that is isolated only after the normalized normal-coordinate rows (8) are imposed.

## 4. Real rational actual anchors in the previously intermediate altitude regime

To exhibit a genuine shape family, take fixed rational equatorial directions as above (via the standard rational half-angle parametrization), and let \(h\to0\), \(s=h^{3/2}\). At each fixed reference \(p_j\) use the rational sphere rotation parameter \(\alpha_j=s\zeta_j/2\) and set
\[
       R_j=\frac{1-\alpha_j^2}{1+\alpha_j^2},\quad
       z_j=\frac{2\alpha_j}{1+\alpha_j^2},\quad
                              a_j=(R_j p_j,z_j)\in S^3 .
\]
These are actual unit sphere anchors, with real \(H\)-distance \(O(s)\). Their normalized coordinates \(y_j=R_j p_j,\ \zeta_j'=z_j/s\) differ from \((p_j,\zeta_j)\) by \(O(s^2)\). Therefore all reference-row residuals at the actual anchors are \(O(s^2)\le O(h)\), satisfying §1. The pure rows (7) even vanish exactly on these anchors.

The anchors have full affine span for all sufficiently small \(s>0\). Their normalized augmented coordinate rows \((1,R_jp_j,\zeta_j')\) converge to \((1,p_j,\zeta_j)\), of rank five: any affine relation among these restricts on the five equatorial nodes to a degree-two trigonometric polynomial of the form \(a+b x+d y+f(x^2-y^2)\), which must be identically zero. Its four coefficients vanish, and the poles then eliminate the remaining \(w\) coefficient. Hence some physical five-anchor affine four-volume is bounded below by a constant times \(s\), by scaling its normal column by \(1/s\). The maximum-volume simplex likewise has volume at least that large and at most \(O(s)\). All its face volumes are bounded above, so every altitude is at least \(c s\); at least one face has volume bounded below, by expanding the normalized determinant along its bounded normal-coordinate column. Thus its smallest altitude is also at most \(C s\). In particular it is comparable to \(s=h^{3/2}\), strictly between the previously closed \(h^2/[1+\ln(2+B)]\) and \(h\) scales.

For a stock whose real seven weighted actual anchors are of this shape, the theorem of §§1–3 gives \(O(R)\) separated-test strong nets for every original query direction, although those anchors do not fall into the previous affine-altitude end regimes and their limiting projected pure system has a common circle. In the independent replay the actual max-volume weighted evaluation basis is indeed those seven anchors, not a merely declared virtual scaffold.

## 5. Scope of the method

The general sufficient condition (5) may fail if the normalized mixed reference system has a residual common curve, nontransverse lifted zeros with uncontrolled projected errors, or actual row residuals at anchors larger than the allowed \(O(h)\). No assertion that every weighted-anchor affine degeneration admits such a system is made. This gives a new structural all-direction proof regime **inside** the previously intermediate seven-equation shape interval, including one class for which the obvious pure projected-quadratic approach fails.

The normal scaling uses \(s\ge c h^2\) and the degree-two rows linear in \(z/s\). Extending it to smaller affine radius scales or second-order normal rows would require additional quantitative information. In particular a \( (z/s)^2 \) row would have original coefficient norm \(O(1/s^2)\), and the present \(h^3/s\) error estimate would not apply to it.

## 6. Exact rational independent replay

The fixed five equatorial sample directions use half-angle parameters \(-2,-1/3,0,1/2,3/2\), plus the two poles. The exact rational seven-by-seven interpolation determinant is \(236544/21125\). The replay independently computes the coefficient vectors of \(Q_0,Q_x,Q_y\) in the stated seven-dimensional basis. It expands both sides of (9) as complex polynomials with exact rational real/imaginary parts and checks all 12 coefficient equalities. It constructs the actual local tangent/normal-parameter Jacobians at all seven reference roots and verifies a nonzero \(3\times3\) minor at each; the smallest of the seven maximum absolute minors is greater than \(0.841846\) (downward-rounded for display). The boundary exclusion follows from the literal normalized \(R_0\) row, not a numerical solver.

Two exact physical banks use \(h=2^{-20},2^{-40}\) and \(s=h^{3/2}\); each has seven original anchors, two near-anchor perturbations, and one extra equatorial direction deliberately not among the five reference nodes. At this last point both pure rows vanish, but at least one mixed row is independently checked strictly nonzero: the reference pure system has indeed not isolated it. The extra direction has high actual residual weight; the replay represents the bounded arithmetic mean over a legitimate stock multiset by exact symbolic copies of each real anchor (identical repeated rows, not materialized). The actual means are below \(8/7\).

Across both banks, the maximum-volume weighted evaluation basis is exhaustively selected from all ten distinct real stock positions (240 exact basis volume checks), and is exactly the original seven actual anchors. There are 140 Cramer bounds, 20 actual reconstructions, and independently computed maximum-volume affine-simplex minimum-altitude squared divided by \(s^2\) near \(0.554452\) in both banks. The replay checks strictly that the minimum altitude lies between \(\gamma\) and \(h\), so these are actual samples in the intermediate regime rather than a previously closed end. It verifies 70 normalized reference rows on the real anchors, 100 literal mixed/pure actual residual inequalities on all actual stock labels, 100 projection-change inequalities, 100 compactified residual inequalities with the exact normal rational parameter, 20 physical projection bounds and 20 actual distances to the fixed seven reference roots. The full original sphere norms hold exactly. The two extra equatorial directions outside the reference nodes are included in every stock inequality and weighted-mean accounting.

A bank of 64 actual separated affine tests supplies 640 true physical margin checks. The proof of all-query net cost follows from the metric-error criterion and actual spherical diameter allocation, not these finite query checks. In particular the small exact fixed reference system's transverse isolation proves the metric bound via the local inverse theorem and compactness; it is not an inference from finite sampled positions.
