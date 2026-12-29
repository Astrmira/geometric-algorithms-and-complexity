# Seven all-circle anchors: the full-rank double-multiplier-zero regime via a weighted height second moment

This completes the fixed-reference seven-circle class with one-dimensional admissible multiplier space (hence full normalized lifted evaluation rank). The prior physical saddle lemma handled a unique multiplier without circular roots or with only simple roots, but its mixed Hessian degenerates at a double root. Here we use a crucial **extra weighted second-moment constraint on the actual height**, plus two elementary scale splits. It restores a regular true-height root solve away from a small physical-budget neighborhood of the double root. This is a genuine original seven-equation first-moment result for the fixed reference family, not a general theorem for changing or rank-deficient reference geometry.

## 1. Shell of the argument and exact normalized row

Keep the fixed proper-circle reference geometry of the preceding seven-equation circle theorems: reference affine three-plane \(H=\{x:n\cdot x=c\}\) of sphere intersection radius \(\rho>0\) fixed, a fixed proper circle \(\mathcal C\) in the unit \(S^2\) of its orthogonal triple coordinates, and seven distinct fixed reference nodes on that circle with fixed real scaled normal offsets \(\zeta_j\). The actual real anchors are the radial-normal sphere perturbations at scale \(s\) of the preceding reference-family definition, with \(c_0 h^2\le s\le C_0 h\), \(h=\sqrt\gamma\). We assume these are the seven actual weighted reconstruction anchors of the genuine seven-equation system at bare first-order residual scale \(h^3\). In particular
\[
       V(x_i)=\sum_{j=1}^7\beta_{ij}V(a_j)+E_i,\qquad
        |\beta_{ij}|\le e_i,\quad \|E_i\|\le C e_i h^3,\qquad
                        \sum_i e_i=O(N).
\]
The circle coordinates and normalized mixed rows are those from the preceding classification. Denote the circular admissible multiplier space by \(\mathcal A\). For seven nodes \(\dim \mathcal A\ge1\). Suppose \(\dim\mathcal A=1\) and its nonzero multiplier \(L\) has a double circular zero at angle \(\phi_0\). Such a unique real trig-degree-one multiplier has just that one real circular zero (it is a tangent-level form proportional to \(1-\cos(\phi-\phi_0)\), up to sign). Its degree-two circular interpolant \(Q\) has the values \(\zeta_j L_j\) at the fixed reference nodes. After choosing a bounded ambient quadratic extension of \(Q\), the reference mixed row is \(\zeta L-Q\).

The projected quadratic circle-evaluation rank is five, and \(\dim\mathcal A=1\) means exactly two further independent mixed affine-factor evaluation directions are added; hence the normalized quadratic-plus-mixed reference evaluation has full row rank seven. As in the preceding normalized-row construction, choose a fixed invertible seven-column reference evaluation minor and adjust the mixed row on those columns by \(O(s)\) coefficients so the resulting normalized row vanishes at the **actual real anchors**. Write its physical version as
\[
                 f_s(x)=sQ_s(y)+zL_s(y),\qquad
         y=\operatorname{proj}_{n^\perp}x/\rho,\quad
         z=n\cdot x-c,\quad \zeta=z/s.                             \tag{2}
\]
Here \(Q_s\to-Q\), \(L_s\to L\), with uniform coefficient differences \(O(s)\). The original physical row has bounded coefficient norm and truly vanishes on all seven actual anchors. Therefore \(|f_s(x_i)|\le C e_i h^3\).

If \(s\le C_1 h^{3/2}\) for a fixed \(C_1\), the actual adjusted circle affine plane residual already suffices: its values at all seven circular actual anchors are \(O(s^2)\), so its pointwise stock residual is \(O(e_i(s^2+h^3))=O(e_i h^3)\). The earlier approximate global three-flat mean theorem gives a full linear net in that case. Below take \(s\ge h^{3/2}\) (constants can be adjusted at equality), still \(s\le C_0h\).

## 2. The actual height moment and tilted baseline

In addition to the original first-moment affine height residual, use its square as a true degree-two restriction. Each actual anchor height belongs to \(O(s)\). Weighted reconstruction, now applied to \(z^2\) with its bounded nonzero anchored values, gives
\[
          z_i^2\le \sum_j|\beta_{ij}|\,z(a_j)^2+C e_i h^3
                      \le C e_i(s^2+h^3)\le C'e_i s^2 .
\]
Together with the affine-height bound this yields
\[
                    |z_i|\le C e_i s,\qquad
                    |\zeta_i|\le C\sqrt{e_i}.                      \tag{3}
\]
The second inequality uses the original weighted *quadratic* moment representation, not an assumed second moment of \(e_i\). It will control how near-pole coordinates can appear at a given actual point error.

Recall the actual adjusted circle-plane residual
\[
                   L_2(x)=m\cdot\operatorname{proj}_{n^\perp}x
                                           -\rho a+(ca/\rho)z
\]
whose seven anchor values are \(O(s^2)\) by the physical radial-normal identity. As all reference anchors are circular, the weighted reconstruction directly gives \(|L_2(x_i)|\le C e_i(s^2+h^3)\le C e_i\gamma\). The pure circular plane \(m\cdot y=a\) itself has original anchor values \(O(s)\), so every label projects to the reference circle at physical distance \(O(e_i h)\) by the sphere radius relation. More explicitly, the true global height is \(O(e_i s)\), and the projection to the fixed \(H\)-sphere changes physical position by \(O(e_i s)\) whenever the projected norm is bounded below. If not, \(e_i h\gtrsim1\) and the reference-diameter bound is trivial. On the \(H\)-sphere the fixed proper circle has a global distance error bound by its affine residual (the transverse derivative on the circle is nonzero), proving the asserted near-circle metric bound.

As in the physical saddle theorem, first assign all labels with \(e_i h\ge\epsilon_0\) for a sufficiently small fixed cutoff to one fixed reference physical point (distance \(O(e_i h)\)). For the remaining labels, their true geometry is close to the proper circle. With its orthonormal frame \(e_1,e_2,m,n\), put
\[
\begin{split}
    w(z)&=\rho a-(ca/\rho)z,\qquad
    r(z)=\sqrt{1-(c+z)^2-w(z)^2},\\
    X(\phi,z)&=r(z)(e_1\cos\phi+e_2\sin\phi)+w(z)m+(c+z)n .
\end{split}
\]
It has bounded derivatives and a positive bounded-below radius on a fixed small height interval about zero. For each small-error label take its actual angular coordinate \(\phi_i\) and actual physical height \(z_i\); its true distance to \(X(\phi_i,z_i)\) is \(O(e_i\gamma)\), by the adjusted plane residual and the exact sphere radius equation. Thus with \(Y=\operatorname{proj}_{n^\perp}X/\rho\), the actual row pulled back to this baseline satisfies
\[
\begin{split}
 f_s(\phi,z)&=s Q_s(Y(\phi,z))+z L_s(Y(\phi,z)),\\
 |f_s(\phi_i,z_i)|&\le C e_i[h^3+\gamma(s+|z_i|)],\\
 |G_s(\phi_i,\zeta_i)|&\le C e_i[h^3/s+(1+|\zeta_i|)\gamma],
                         \quad G_s=f_s/s.                          \tag{4}
\end{split}
\]
The first residual comparison retains the factor \(s+|z_i|\) because the actual baseline projection keeps the true height \(z_i\) exactly. The normalized coefficients are bounded, so this is a direct polynomial score estimate. We will solve \(f_s(\phi,z)=0\) in the **true physical height** at fixed angle.

## 3. The only two possible numerator orders at a unique double multiplier zero

In the all-seven-circle case the one-dimensional admissible space consists of the affine-on-circle \(L\) whose product values \(\zeta_j L(v_j)\) admit a trig-degree-two interpolant at seven distinct nodes. Let \(v=e^{\mathrm i\phi}\). Write
\[
                     \ell(v)=vL(v),\qquad q(v)=v^2 Q(v).
\]
The ordinary polynomial \(\ell\) is a nonzero constant times \((v-v_0)^2\), where \(v_0=e^{\mathrm i\phi_0}\); \(q\) has degree at most four. If \(Q\) also had a double zero there, then \(q\) would be divisible by \(\ell\), so the circular quotient \(Q/L\) would extend to a real trig-degree-one function. All nodes except possibly \(v_0\) would have these affine offset values. If \(v_0\) is not an exceptional node then every affine multiplier is admissible (dimension three). If \(v_0\) is a node with exceptional offset, all affine circular multipliers vanishing at \(v_0\) are admissible: their products of the affine regular quotient have degree at most two and zero values at the exception. This gives dimension at least two, again contradicting uniqueness.

Consequently the numerator has either no zero or a simple zero at the double multiplier root. In a sufficiently small fixed angular coordinate \(t=\phi-\phi_0\), let \(\nu\in\{0,1\}\) be this order. There are fixed constants with
\[
       c\,t^2\le |L(p(\phi))|\le C t^2,\qquad
                     |Q(p(\phi))|\ge c |t|^\nu .                  \tag{5}
\]
If \(\nu=1\) and \(v_0\) is not a node, in fact the simple cancelled reference pole admits all affine multipliers vanishing at \(v_0\); thus the genuine unique-multiplier simple-numerator possibility requires a node at \(v_0\) with finite reference offset, while the other six lie on the rational simple-pole graph. This is one reason not to assume a priori that reference node offsets extend continuously at every root of a multiplier. The following metric argument works for both numerator orders, irrespective of that extra classification detail.

The actual adjusted coefficients converge at order \(s\), and \(Y(\phi,z)=p(\phi)+O(|z|)\) uniformly. Thus throughout a fixed near-root domain at small height,
\[
 \begin{split}
   |L_s(Y)-L(p(\phi))|+|Q_s(Y)+Q(p(\phi))|&\le C(s+|z|),\\
                  |\partial_z f_s(\phi,z)-L(p(\phi))|
                                                &\le C(s+|z|).     \tag{6}
 \end{split}
\]
For the second line use (2) and the original physical-coordinate expression
\(\partial_z f_s=L_s(Y)+(s\nabla Q_s(Y)+z\nabla L_s(Y))\cdot Y_z\).
All its spatial derivative bounds are uniform on the true positive-radius baseline interval. That line, rather than a scaled-coordinate Hessian estimate, is the mechanism we will use away from a small critical region.

## 4. Away from the double circular root

In a fixed angular region bounded away from \(\phi_0\), \(L\) is bounded away from zero. The small-error height is small in absolute value, so (6) gives a uniformly nonzero true-height derivative on a fixed small interval around the target. Equation (4) gives actual baseline residual \(O(e_i\gamma)\). As in the physical saddle lemma, the intermediate value theorem at fixed angle gives a nearby regular true-height zero at distance \(O(e_i\gamma)\), using a sufficiently small cutoff \(\epsilon_0\) on \(e_i h\). This uses the actual row (2), not an arbitrary reference graph denominator. We need only the small angular neighborhood in (5).

## 5. Genuine double pole: numerator nonzero

Let \(\nu=0\). In the small-error part \(e_i h\le\epsilon_0\), (3) and \(s\ge h^{3/2}\) imply that the right hand side of the normalized residual estimate in (4) tends uniformly to zero:
\[
     e_i h^3/s\le \epsilon_0 h^{1/2},\qquad
     e_i(1+|\zeta_i|)\gamma
                  \le C(\epsilon_0 h+\epsilon_0^{3/2}h^{1/2}).
\]
The true \(Q_s(Y)\) has magnitude bounded below near the double root for small \(h\), so (4) forces
\[
                                    |\zeta_i L_s(Y)|\ge c_1>0.     \tag{7}
\]
Here the use of the true quadratic moment in (3) is essential for uniform smallness even when the scaled normal \(\zeta_i\) becomes arbitrarily large.

If \(|t_i|\le K e_i h\) for a large fixed \(K\), assign the label to the physical pole reference point \(X(\phi_0,0)\). Its angle and true height \(z_i=O(e_i s)\) are both within its \(O(e_i h)\) budget, and baseline discrepancy is \(O(e_i\gamma)\).

Otherwise \(e_i h<|t_i|/K\). By (3) and \(s\le C_0h\),
\[
              |\zeta_i|\le C\sqrt{|t_i|/(K h)},\qquad
              |z_i|\le C\sqrt{h |t_i|/K}.
\]
The true multiplier upper bound in (5)–(6) then yields
\[
 |\zeta_i L_s(Y)|\le C\sqrt{|t_i|/(K h)}
                   (t_i^2+s+C\sqrt{h|t_i|/K})
       \le C'\left[\frac{|t_i|^{5/2}}{\sqrt{K h}}
                 +\frac{\sqrt{h|t_i|}}{\sqrt K}+\frac{|t_i|}{K}\right].
                                                                         \tag{8}
\]
For \(|t_i|\le c_2h^{1/5}\), the first term is bounded by a small constant (choose \(c_2\) sufficiently small), the second tends to zero and the third is uniformly small for large fixed \(K\). This contradicts (7). Consequently every target not already assigned to the pole reference has \(|t_i|\ge c_2h^{1/5}\).

On this remaining region (3) and \(e_i h\le\epsilon_0\) give \(s+|z_i|\le C\sqrt h\), while \(|t_i|^2\ge c_2^2 h^{2/5}\). Thus \(s+|z_i|=o(t_i^2)\), and (5)–(6) imply
\[
                           |\partial_z f_s(\phi_i,z_i)|\ge c_3 t_i^2.
\]
The actual physical residual in (4) is then at most \(C e_i\gamma t_i^2\), using \(h\le t_i^2\) and the same bound on \(s+|z_i|\). Vary the physical height by an interval of length \(K_1 e_i\gamma\) at fixed angle. The true row derivatives have uniformly bounded first changes with height (the baseline has fixed positive radius). Their changes on this interval are \(O(e_i\gamma)\le O(\epsilon_0 h)\ll t_i^2\), so the derivative retains sign and magnitude comparable to \(t_i^2\). For fixed sufficiently large \(K_1\) the IVT gives a regular root within \(O(e_i\gamma)\) physical height of the target. The actual baseline discrepancy is also \(O(e_i\gamma)\). This closes the genuine double pole.

## 6. A one-order-cancelled double zero: simple numerator zero

Let \(\nu=1\). Fix a much larger constant \(K\), and again assign all targets with \(|t_i|\le K e_i h\) to the pole reference. On the rest, \(|t_i|\ge K h\). Since \(s+|z_i|\le C h+C e_i h\le C'|t_i|/K\), (5)–(6) imply \(|Q_s(Y)|\ge c|t_i|/2\) for large enough \(K\). Divide the normalized residual bound in (4) by \(|t_i|\). Using \(e_i\le |t_i|/(K h)\), \(s\ge h^{3/2}\), and (3),
\[
 \frac{|G_s|}{|t_i|}
     \le C\left[\frac{h^2}{K s}+\frac{h}{K}
                   +\frac{\sqrt{h|t_i|}}{K^{3/2}}\right]=o(1).
\]
Thus for small \(h\) we have \(|\zeta_i L_s(Y)|\ge c_4|t_i|\). On the other hand,
\[
\begin{split}
 |\zeta_i L_s(Y)|
   &\le C\sqrt{e_i}(t_i^2+s)+C|\zeta_i z_i|\\
   &\le C'\left[\frac{|t_i|^{5/2}}{\sqrt{K h}}
                    +\frac{\sqrt{h|t_i|}}{\sqrt K}
                    +\frac{|t_i|}{K}\right].
\end{split}
\]
The last term follows from \(|\zeta_i z_i|=s\zeta_i^2\le C s e_i\le C' e_i h\). Divide this bound by \(|t_i|\). If \(|t_i|\le c_5 h^{1/3}\), the first term is bounded by \(C c_5^{3/2}/\sqrt K\), the second by \(C/K\) since \(|t_i|\ge K h\), and the third by \(C/K\). With \(K\) large enough and \(c_5\) small enough these contradict the lower bound. Therefore every target not already in the pole-reference part satisfies
\[
                                  |t_i|\ge c_5 h^{1/3}.            \tag{9}
\]

There are two possibilities for its actual height.

* If \(|z_i|\ge\kappa_0 t_i^2\) for a small fixed \(\kappa_0>0\), the true height moment in (3) gives \(e_i h\ge c t_i^4/h\), because \(s\le C_0 h\). By (9), \(t_i^3/h\ge c_5^3\), so \(e_i h\ge c' |t_i|\). Its actual height already satisfies \(|z_i|\le Ce_i h\), and the physical angle and baseline error imply actual distance \(O(e_i h)\) to the same fixed pole reference point. This case can be assigned to the diameter part as well.
* Otherwise \(|z_i|<\kappa_0 t_i^2\), while \(s\le C_0h=o(t_i^2)\) by (9). Choose \(\kappa_0\) small enough in (6) that the true-height derivative has magnitude at least \(c_6 t_i^2\). The physical residual (4) is again at most \(C e_i\gamma t_i^2\). The derivative varies by \(O(e_i\gamma)\) on a true-height interval of that length around the target, negligible relative to \(t_i^2\), so IVT furnishes an actual regular zero at fixed angle within \(O(e_i\gamma)\). This is the same actual curve approximation as in §5.

This proves the one-order cancellation case without treating it incorrectly as the preceding simple multiplier pole. The underlying multiplier has a **double** zero even though its numerator has a simple one; the weight/angle split is what makes a regular physical-height root possible.

## 7. Strong-net conclusion and scope

All labels assigned to the fixed pole reference point lie within \(O(e_i h)\); the main spherical diameter layer theorem and first-moment allocation cover their actual labels. The same is true for globally large-error labels. Every other target belongs within \(O(e_i\gamma)\) of a regular zero of the actual baseline row \(f_s\) on its fixed bounded-format domain, by §§4–6. As in the physical saddle theorem, in rational circle angle charts the regular-zero set of this bounded-format semialgebraic equation decomposes into a uniformly bounded number of parameterized curve branches; our true-height regular roots lie on such branches. Assign each target to a qualifying actual curve point/branch. The prior bounded-format curve arbitrary-vector first-moment theorem gives linear nets for all original query directions on these actual labels. A fixed division or square-root weighted allocation of the threshold across the finitely many parts gives total \(O(R)\).

Thus every fixed seven-circle reference with full lifted normalized evaluation rank seven (equivalently one-dimensional circular admissible multiplier space here) is now covered: its unique multiplier either has no real circular root, one double circular root, or simple circular roots; the physical saddle theorem covers the first and third, and §§5–6 cover the second. The affine-offset case had the separate tilted two-plane theorem. At this point **nonaffine low normalized rank** (two-dimensional admissible space for seven circular nodes), changing reference geometry, and the unrestricted original seven-equation problem remain separate tasks. In particular no division by a second-order normalized height row \( (z/s)^2 \) was used: we used the true original quadratic \(z^2\) in (3), whose coefficient norm is bounded, and the scale split \(s\ge h^{3/2}\) is crucial.

## 8. Exact independent actual double-root controls

The standalone rational replay uses two fixed seven-circle reference configurations. In the first the offsets are \(\zeta_j=1/(1-X_j)\), all nodes avoid the double-zero pole \(X=1\), and the mixed row has \(L=1-X,Q=1\) (genuine double pole). In the second one node is exactly \(X=1\), with finite reference offset zero, while the other six have the simple-pole values \(\zeta_j=\sin\phi_j/(1-\cos\phi_j)\). Its mixed row has the same double multiplier zero and \(Q=\sin\phi\), simple at the pole node. Both normalized reference evaluation matrices are independently row-reduced to rank seven. All reference rows vanish exactly. The physical reference circle has radius \(4/5\) in the unit triple sphere, nonzero plane offset \(3/5\); the original global affine sphere-slab also has radius \(4/5\) and offset \(3/5\). Thus the actual tilt row includes a genuine nonzero radial correction, not just the equator-through-origin case.

Four actual physical weighted-anchor banks use these two reference shapes at powers \(h=2^{-20},2^{-24},2^{-32},2^{-32}\); the first two take \(s=h/2\), the latter two take \(s=h^{5/4}\). Each bank contains the seven real radially rotated actual anchors, one very near projected double-root direction, one farther fixed-angle target, and one small actual perturbation of an anchor. The two additional target labels lie on an exactly rational parametrization of the original tilted baseline sphere: its squared circular radius is \(r(z)^2=r_0^2-Bz-Az^2\), and using the rational secant through \((0,r_0)\) gives \(z=-(B+2r_0 q)/(A+q^2)\), \(r=r_0+qz\). Their real original sphere norms are tested exactly. The actual max-volume weighted evaluation basis is independently selected from all ten distinct physical sites in each bank (480 determinant checks); it is exactly the intended seven actual anchors in all four. Large point-error weights are included by an explicitly computed symbolic multiplicity of each weight-one anchor in a legitimate actual labeled multiset, with exact mean below \(8/7\).

The actual normalized row is corrected on the seven reference pivot feature columns and is verified exactly zero on all 28 true real anchors. Across the 40 distinct actual sites there are 280 Cramer bounds, 40 reconstructive bounds, 40 true physical mixed-row residual bounds, 40 genuine quadratic height-moment inequalities, and 40 actual tilted plane residual bounds. The four very near-pole target positions satisfy their physical \(O(e_i h)\) distance budgets; these intentionally include high-error labels, which the theorem also treats without dropping them.

For the four farther targets the true actual row is solved at fixed physical angle in the rational height parameter of the actual positive-radius baseline. There are four exact sign-changing root brackets, 85 exact rational bisections, and four literal physical curve-distance checks in units \(e_i\gamma\), with sphere root surrogates and bounded final bracket uncertainty. The two lower-scale banks exhibit genuine small-error farther targets with \(e_i h<0.046\) and \(e_i h<0.0035\); the other controls have larger budgets and are not claimed as samples of the small-error differential branch. They test the same genuine geometry and root algebra without implying more than the analytic theorem. The original query family in the banks contributes 174 true separated affine tests and 1,740 exact original margin checks.

The full near-pole/regular-root error dichotomy is established by the analytic weighted second moment, numerator-order inequalities and physical derivative estimates. The finite banks test both valid rank-seven double-root numerator cases and actual fixed-angle root solves; they are not a finite simulation of the asymptotic near-pole proof or an unrestricted new all-circle answer outside this fixed-reference full-rank family.
