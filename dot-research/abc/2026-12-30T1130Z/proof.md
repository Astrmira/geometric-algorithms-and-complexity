# Complete five-circle-plus-two-outside reference offset family for seven equations

This extends the preceding normalized-transverse-jet example to an entire natural fixed reference shape: five arbitrary distinct points on a proper circle of a reference \(H\)-sphere and two distinct sphere points outside that circle. For this reference shape **every fixed choice of the seven normalized normal offsets** has a full linear first-moment proof under the indicated actual spherical perturbation, including the exactly degenerate affine-on-circle case where the lifted jet system still has a common curve. The proof splits on the second Fourier harmonic of the five circular offset values. This is not a classification of all seven-anchor degenerations.

## 1. Reference geometry and genuine actual perturbation

Let \(H=\{x:n\cdot x=c\}\subset\mathbb R^4\), \(\|n\|=1\), with fixed positive radius \(\rho=\sqrt{1-c^2}\) on the unit sphere. Identify its orthogonal direction space with \(\mathbb R^3\), and consider unit reference directions \(p_j\in S^2\) as follows:

* \(p_1,\ldots,p_5\) are five distinct points of one fixed proper circle
\[
                           \mathcal C=\{p\in S^2:m\cdot p=a\},
                   \quad \|m\|=1,\ |a|<1 .
\]
* \(p_6,p_7\) are distinct points of \(S^2\setminus\mathcal C\).

Fix arbitrary bounded real offsets \(\zeta_1,\ldots,\zeta_7\). Put \(h=\sqrt\gamma\) and consider a genuine intermediate normal displacement scale \(c_0h^2\le s\le C_0h\). One concrete actual anchor family is
\[
\begin{split}
  \alpha_j&=s\zeta_j/(2\rho),\\
  R_j&=\frac{\rho(1-\alpha_j^2)-2c\alpha_j}{1+\alpha_j^2},\\
  c_j&=\frac{c(1-\alpha_j^2)+2\rho\alpha_j}{1+\alpha_j^2},\\
  a_j&=R_j p_j+c_j n\in S^3 .
\end{split}                                                       \tag{1}
\]
This is a physical rotation in the two-dimensional radial-\(n\) plane, rational for rational reference data and \(s\). Its true signed global height is \(z_j=c_j-c=s\zeta_j+O(s^2)\), and its orthogonal physical projection divided by \(\rho\) is \(p_j+O(s)\). Any actual perturbation satisfying these same estimates and the radial identity is permitted in the proof. We assume these seven real \(a_j\)'s are the fixed weighted actual anchors of the seven-equation problem, not selected virtual limit points. Its reconstruction is
\[
                V(x_i)=\sum_j\beta_{ij}V(a_j)+E_i,\qquad
                |\beta_{ij}|\le e_i,\quad
                           \|E_i\|\le C e_i h^3,
\]
with bounded first mean of \(e_i\ge1\). Consequently any original degree-two restriction \(Q\) obeys
\[
                     |Q(x_i)|\le e_i\sum_j|Q(a_j)|
                                             +C e_i h^3\|Q\| .    \tag{2}
\]
The actual global signed height of every label is \(z_i=n\cdot x_i-c=O(e_i s)\), by (1)–(2). Everything below works for arbitrary true original test directions at separation margin \(\gamma\).

Write \(y=\operatorname{proj}_{n^\perp}x/\rho\), \(\zeta=z/s\). For actual labels with projected norm comparable to one, let \(p=y/\|y\|\in S^2\). The exact sphere equation implies \(\|y-p\|\le C e_i s\) as in the preceding normalized-jet theorem. If the projected norm is not comparable to one, \(e_i h\gtrsim1\) and such labels may always be assigned to any fixed physical reference point with error \(O(e_i h)\), since the sphere diameter is two.

## 2. Two pure reference rows and their exact common set

Let \(L_C(p)=m\cdot p-a\). Choose two independent normalized affine functions \(M_1,M_2\) vanishing on the actual reference secant line \(\mathcal L\) through \(p_6,p_7\) in \(\mathbb R^3\), with orthogonal spatial normal directions. Define pure rows
\[
                        P_1(p)=L_C(p)M_1(p),\qquad
                        P_2(p)=L_C(p)M_2(p).                        \tag{3}
\]
Their common real zero set on the reference \(S^2\) is exactly \(\mathcal C\cup\{p_6,p_7\}\). Indeed \(L_C=0\) gives the circle; otherwise both \(M_i=0\) gives the reference line, whose only sphere intersections are the two distinct outside points.

The line \(\mathcal L\) is disjoint from \(\mathcal C\), because a line cannot contain a third distinct unit-sphere point. Thus they are separated by a fixed positive distance. The product norm in (3) is
\[
                \|(P_1(p),P_2(p))\|
                            = |L_C(p)|\operatorname{dist}(p,\mathcal L).
\]
Near the proper circle, \(L_C\) has nonzero derivative transverse to \(\mathcal C\) on \(S^2\), while \(\operatorname{dist}(p,\mathcal L)\) has a positive lower bound. Near either outside point, the secant line direction is not tangent to the sphere, since it meets the sphere in two distinct points; the two normal forms \(M_1,M_2\) have independent tangent derivatives there, while \(L_C\ne0\). Thus a local metric-error estimate holds near each of these zero components, and compactness away from them gives
\[
                 \operatorname{dist}(p,\mathcal C\cup\{p_6,p_7\})
                        \le C\|(P_1(p),P_2(p))\|
                                             \quad(p\in S^2).      \tag{4}
\]
Equivalently it follows by the separate circle and transverse secant distance bounds and the positive lower bound on the larger factor. All constants are fixed by the reference geometry.

Since the actual projected anchor values differ from the reference \(p_j\)'s by \(O(s)\), the two pure rows on actual anchors are \(O(s)\). Their original restriction coefficient norm (using \(y\)) is bounded because \(\rho>0\) is fixed. Equation (2) gives \(|P_\nu(y_i)|\le C e_i(s+h^3)\le C e_i h\). Then (4) and the actual radial projection bound imply that every physical label lies within \(O(e_i h)\) of the actual reference circle \(c n+\rho\mathcal C\) or one of the two outside reference sphere points \(c n+\rho p_6,c n+\rho p_7\). The latter finite-point parts, and all labels with \(e_i h\) above a fixed positive constant, have linear nets by reference-point diameter and first-moment allocation. We need only the near-circle labels with small \(e_i h\).

## 3. The unique circular offset interpolation

Choose orthonormal axes of the proper circular plane and define the two affine functions \(X(p),Y(p)\) whose values on \(\mathcal C\) are \(\cos\phi,\sin\phi\), respectively, in its ordinary angle parameter. The circle has a fixed positive radius, so these affine functions have bounded coefficients. Put \(v=X+\mathrm i Y=e^{\mathrm i\phi}\) on the circle, and denote by \(v_j\) the five distinct node values.

There is a unique real degree-two trigonometric polynomial \(P(\phi)\) satisfying \(P(\phi_j)=\zeta_j\) at the five nodes. This is the usual degree-five interpolation space of real dimension five, invertible because a nonzero degree-two trig polynomial has at most four distinct unit-circle zeros. Write its two second-harmonic Fourier coefficients as \(c_2,\overline{c_2}\) (positive and negative frequencies). For any prescribed real values at the seven reference anchors there is a degree-two polynomial in the ambient triple \(p\) realizing those values: first interpolate its degree-two trig restriction on \(\mathcal C\) using \(1,X,Y,X^2-Y^2,2XY\), then add a polynomial \(L_C(p)M(p)\) with \(M\) affine to match the two remaining outside values. This last interpolation is possible because \(L_C\) is nonzero at both outside nodes and those nodes are distinct.

Use this to choose polynomials \(Q_0,Q_X,Q_Y\) matching reference values \(\zeta_j,\zeta_j X(p_j),\zeta_j Y(p_j)\), respectively, at the seven nodes. All their coefficients are fixed and bounded for the chosen reference geometry and offsets. On the circle \(Q_0=P(\phi)\).

## 4. Nonzero second harmonic: lifted transverse isolation

Suppose \(c_2\ne0\). Add mixed reference rows
\[
                \zeta-Q_0(p),\qquad
                \zeta X(p)-Q_X(p),\qquad
                \zeta Y(p)-Q_Y(p) .                                \tag{5}
\]
These vanish at the seven reference lifted anchors. They admit the previous normalized transverse-jet theorem: original row coefficient norm is \(O(1/s)\); their actual anchor values under (1) are \(O(s)\), sufficient for the \(O(h)\) reference row premise since \(s\le C_0h\).

On the compactified normal boundary \(\lambda=\pm1\), the first normalized row in (5) equals \(\lambda\ne0\), so no common zeros occur there. For finite \(\zeta\), the pure rows locate every projected zero on the circle or one of the two outside points. At the outside points the first mixed row determines \(\zeta=\zeta_j\), the other rows vanish by interpolation, and the two pure-row tangent derivatives are independent by the secant argument of §2. Thus the full local three-variable Jacobian has rank three there.

On \(\mathcal C\), the first mixed row fixes \(\zeta=P(\phi)\). The function
\[
                   v^2\big(P(\phi)v-Q_X(p)-\mathrm i Q_Y(p)\big)
\]
is a polynomial in \(v\) of degree at most five, with leading coefficient \(c_2\). It vanishes at the five distinct \(v_j\) by interpolation. Therefore the exact identity is
\[
              \boxed{\displaystyle
              v^2\big(P(\phi)v-Q_X(p)-\mathrm i Q_Y(p)\big)
                          =c_2\prod_{j=1}^5(v-v_j).}               \tag{6}
\]
This proves there are exactly five projected mixed-system zeros on the common circle and they are simple along its angular direction. At every such point at least one pure row has nonzero derivative transverse to the circle, the first mixed row fixes the \(\zeta\) derivative, and (6) gives nonzero derivative in the remaining circle tangent direction after eliminating \(\zeta\). Thus rank is three at every one of the five lifted roots. The compact metric-error criterion of the preceding normalized-jet theorem now applies, proving the full \(O(R)\) linear net for these offsets. The constants may depend on the fixed nonzero \(c_2\), including its magnitude; the statement is not uniform as \(c_2\to0\) by this argument.

## 5. Zero second harmonic: exact tilted approximate plane and the thin-slab argument

Suppose instead \(c_2=0\). Because the offset interpolation is real, the negative second harmonic is also zero. Consequently the five circular offsets are the restriction of one real affine function \(A(p)=A_0+A_1\cdot p\) on the reference direction space:
\[
                             \zeta_j=A(p_j),\qquad j=1,\ldots,5.
\]
The mixed system from (5) can then retain the entire lifted circle \(\zeta=A(p)\): the products \(P(\phi)X,P(\phi)Y\) have trig degree at most two and their interpolants agree on the full circle, not just at the five nodes. Thus the previous finite-root method cannot simply be applied to this degeneracy.

Use the physical anchor geometry instead. In original coordinates let \(\widetilde y=\operatorname{proj}_{n^\perp}x\), \(z=n\cdot x-c\). Consider the two actual affine forms
\[
 \begin{split}
             L_1(x)&=z-s A(\widetilde y/\rho),\\
             L_2(x)&=m\cdot\widetilde y-\rho a+(ca/\rho) z .
 \end{split}                                                       \tag{7}
\]
At every circular actual anchor (1), \(z_j=s A(p_j)+O(s^2)\), \(\widetilde y_j/\rho=p_j+O(s)\), so \(L_1(a_j)=O(s^2)\). Also the exact radial relation \(R_j^2+(c+z_j)^2=1\) and \(R_j\to\rho>0\) imply
\[
                    R_j-\rho=-c z_j/\rho+O(s^2).
\]
Since \(m\cdot p_j=a\) for those five circular anchors, \(L_2(a_j)=O(s^2)\) as well. The spatial normals of (7) are uniformly independent for small \(s\): their limit vectors are \(n\) and \(m+(ca/\rho)n\), where \(m\perp n\) with unit norm. Orthonormalize them by a bounded invertible two-row change, including the corresponding affine constants. Their new unit orthogonal residual forms \(L'_1,L'_2\) vanish on a fixed actual affine two-plane for this bank and satisfy
\[
                 |L'_1(a_j)|,|L'_2(a_j)|\le C s^2
                              \quad(j=1,\ldots,5).                \tag{8}
\]
One must include the linear radial correction in \(L_2\) for a nonzero global-plane offset \(c\); simply tilting \(L_1\) while keeping the old circular plane is not generally \(O(s^2)\)-accurate.

Return to the near-circle stock from §2 with its fixed small \(e_i h\) cutoff. Since the original reference circle is separated from the reference outside secant, and the two **actual outside anchors** in (1) converge to those reference points, every such label has distance at least a fixed \(d_0>0\) from the true actual affine line through \(a_6,a_7\), for small enough \(h\) and cutoff. At each target choose a unit affine factor \(G_i\) vanishing on that actual outside line and attaining its distance there. It has bounded coefficient norm and \(|G_i(x_i)|\ge d_0\).

For either of (8), the original quadratic product \(L'_\nu G_i\) has values \(O(s^2)\) at the five circular anchors (since the multiplying factor is bounded on the unit sphere), and zero at both actual outside anchors. Its coefficient norm is uniformly bounded. By (2),
\[
                   |L'_\nu(x_i)G_i(x_i)|
                                   \le C e_i(s^2+h^3).
\]
Divide by \(d_0\) and use \(s\le C_0 h\):
\[
                     |L'_\nu(x_i)|\le C e_i\gamma
                                          \quad(\nu=1,2).          \tag{9}
\]
The entire fixed near-circle label part thus has two orthogonal true affine residuals with bounded first moment in margin units. The previous two-orthogonal-slab first-moment theorem gives a linear strong net for **all** original queries on that part. Add the finite-point and large-error diameter part nets from §2, dividing the threshold into fixed shares and accounting for global weighted masses. The union is \(O(R)\). This completes the previously degenerate zero-second-harmonic case.

This branch uses actual tilted affine planes and actual outside line factors, not a false assumption of a finite lifted zero set. It covers arbitrary fixed affine-on-circle offsets and arbitrary outside offsets. Together §§4–5 prove the all-offset assertion for the fixed five-circle-plus-two-outside reference shape.

## 6. A related pure-circle protection for larger circular subsets

The same local outside-factor cover has a useful simpler corollary that does not require the circular offsets to be affine or the mixed system to isolate the circle. Suppose at least five of the at most seven references are on one proper circle and the remaining references consist of one or two fixed distinct outside points (or the outside set is empty). Keep the same actual perturbation (1) and all constants fixed. The pure rows \(L_C M\), where the affine factors \(M\) vanish on the outside points, give metric bound (4) to the circle and the outside point(s): for a singleton use its three independent affine spatial coordinate factors; for the empty set use \(L_C\) itself. The line/point outside set is separated from the reference circle.

Regardless of the circular values \(\zeta_j\), the second affine form \(L_2\) of (7) still has residual \(O(s^2)\) at every circular actual anchor, by the radial identity alone. Multiplying by a target-dependent bounded unit affine factor vanishing on the one outside point or true outside secant (or the constant one when there are none), the same argument gives the **one affine plane** residual \(O(e_i(s^2+h^3))\) throughout the near-circle stock. Therefore the preceding quantitative near-three-flat lemma applies to this part, with \(A=(s^2+h^3)/\gamma\). It proves linear cost when
\[
                       s^2\lesssim \gamma/[1+\ln(2+B)],
                 \qquad B=1+\ln(2+\ln(2+1/\gamma)).
\]
In particular any fixed power-scale intermediate perturbation \(s=h^\beta\), \(1<\beta<2\), satisfies this condition. Thus many of the explicit mixed-isolation examples admit a second, purely local-slab proof. The mixed-jet result matters beyond the narrow one-slab bound (for example \(s\) close to order \(h\)); the affine-offset branch supplies two thin slabs even there. One must not claim that the fixed polynomial-scale examples uniquely require mixed jets.

No classification of six-circle or seven-circle **arbitrary nonaffine normalized offsets** at \(s\) comparable to \(h\) is implied by this corollary. Nor does the all-offset five-circle theorem handle arbitrary changing angle geometry, near-coalescent reference points without uniform constants, or the global unrestricted seven-equation first-moment endpoint. These are further genuine questions.

## 7. Exact independent affine-offset control

The preceding nonzero-second-harmonic package already gives the exact rational interpolation identity, seven transverse lifted Jacobians, and physical weighted-anchor controls for one nonaffine offset choice. The replay here supplies the complementary **degenerate** branch. It uses the same five distinct rational equator directions and two poles, with circular offsets \(1/3+x/2-y/4\) and outside offsets zero. The reference interpolation determinant equals \(236544/21125\). It checks 22 additional distinct equatorial reference positions outside the original nodes, with the affine lifted \(\zeta\); the pure and all mixed rows vanish exactly there. Thus the finite lifted zero set criterion genuinely fails in this branch, and we do not infer finite root isolation from the seven nodes.

Two actual physical banks take \(h=2^{-20},2^{-40}\), \(s=h^{3/2}\). The true seven weighted anchors' global height rotation produces a maximum-volume simplex altitude squared comparable to \(0.444444s^2\), strictly between the previously closed altitude scales. Each bank has two extra near-circle perturbations including nonzero transverse \(w\) displacements, and one extra equatorial physical direction with a deliberately incorrect (nonaffine) actual lift. The latter has large actual error weight; exact symbolic integer copies of each original anchor give a legitimate bounded-mean repeated-label stock. Both means are below \(8/7\). Exhaustive weighted maximum-volume selection among the ten distinct physical positions in each bank again selects the real original seven anchors (240 determinant checks); 140 exact Cramer and 20 actual reconstruction checks pass.

In this equatorial control \(H=x_4=0\), the actual affine forms for the tilt are \(L_1=x_3\) and \(L_2=x_4-s(1/3+x_1/2-x_2/4)\) (relabeling the two forms in (7)); their normals are exactly orthogonal even before normalization. Their 20 true circular-anchor squared-order residual bounds are checked. Across the two banks the replay additionally checks 40 pure circle/outer residual bounds, 20 exact projected circle/outer classification inequalities, four actual outer-point near-distance bounds, two explicitly large-error labels, and 14 true positive lower bounds on distance to the actual outside secant line for the small-error circle labels. These last points yield 28 literal actual tilted-affine-factor times outside-distance product bounds and 28 actual \(O(e_i\gamma)\) doubly thin affine-plane inequalities. No artificial circle interpolation values are used as actual labels. There are 66 genuinely separated original affine tests and 660 actual physical margin checks.

The combined result for arbitrary fixed five-circle-plus-two-outside offsets follows analytically from the nonzero Fourier harmonic identity and the zero harmonic tilted-plane argument; this second replay tests the affine-offset degeneracy and the actual geometric route that avoids relying on a false finite lifted zero set.
