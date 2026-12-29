# Circle-only known evaluation span with two arbitrary unknown constraints: finite exceptional points and the physical saddle criterion

This is a partial structural classification of the remaining circle-only limiting geometry. It proves the first-moment linear bound for a broad two-unknown-constraint class and identifies precisely why the one-unknown circle-plus-outside theorem does not automatically extend. A rank-zero circle exception or a second constraint that directly kills the only mixed tangent/normal Hessian direction remains unresolved here; both are genuinely realizable normalized evaluation limits, not merely formal hypothetical constraints.

## 1. Original physical hypotheses and known circle span

Use the genuine seven-equation weighted actual-anchor reconstruction on \(S^3\), literal original degree-two evaluation error \(O(e_i h^3)\), \(h=\sqrt\gamma\), bounded first mean \(e_i\ge1\). All actual anchors have true heights \(O(h)\) relative to actual affine three-planes with sphere radius uniformly bounded below. Align frames and pass to a limiting plane and a limit \(W_0\) of the actual anchor evaluation spans as in the preceding unknown-seventh theorem. Rows in \(W_0^\perp\) may be projected to the exact actual annihilator \(W_h^\perp\), preserving bounded coefficient norm, exact actual anchor zeros, and literal original physical residual \(O(e_i h^3)\), with coefficient convergence \(o(1)\). No rate of convergence of the subspaces is presumed.

Assume \(W_0\) contains the physical degree-two evaluation span of an entire fixed proper circle of the limiting reference plane sphere, with **no outside evaluation assumed**. This known span \(W_C\) has dimension exactly five (trig-degree-two restriction dimension), so its known annihilator \(K\) has dimension nine. Using normalized projected coordinates \(y\), true physical height \(z\), and affine proper circle equation \(U(y)=0\), every row in \(K\) has unique physical expression
\[
                         F=U(y) M(y)+z\,L(y,z),                \tag{1}
\]
where now \(M\) is an unrestricted affine form in the projected triple (dimension four) and \(L\) is affine in projected triple and height (dimension five). This follows by dividing vanishing pure circle restrictions by the affine circle-plane equation modulo the sphere relation, as in the earlier theorem; the relation \(\|y\|^2-1=-(2cz+z^2)/\rho^2\) is absorbed into \(zL\). Uniqueness follows by setting \(z=0\) on the full reference sphere and then using an open physical-sphere patch with \(z\ne0\).

The true limiting annihilator is \(K'=\{F\in K:\Phi(F)=0\ \forall\Phi\in S\}\), for some constraint subspace \(S\subset K^*\) of dimension at most two. It is otherwise arbitrary: we do not assume these unknown constraints are evaluations, known height moments, or derivatives.

## 2. All real zero-height zeros and their gradients outside the circle

At a real projected direction \(r\) off the circle, the zero-height evaluation on \(K\) is \(U(r) E_{M,r}\), where \(E_{M,r}:M\mapsto M(r)\) is the affine evaluation functional, acting trivially on the \(L\)-space. It vanishes on \(K'\) exactly if \((E_{M,r},0)\in S\). The intersection of the two-dimensional-or-smaller \(S\) with the pure \(M\) dual subspace has dimension at most two; the normalized evaluations have constant coordinate one and projected coordinates \(r\). Consequently the possible \(r\)'s lie in an affine line or singleton in the three-space (or an empty set). A line meets \(S^2\) in at most two points. The common real zero-height set is therefore the circle plus at most two additional directions off it.

At any such extra \(r\) the full physical gradient rank of \(K'\) is at least two, as follows. If both hidden constraints act purely on \(M\), the admissible affine \(M\) subspace has dimension at least two and every such \(M\) vanishes at \(r\). Their coefficient gradients are independent in number at least two, because an affine form vanishing at one fixed point is determined by its gradient. Their angular tangent projections have rank at least one (radial kernel dimension one); multiplication by the nonzero \(U(r)\) preserves this. All \(L\) then remain free, supplying an independent true height derivative. If \(S\) has a non-pure-\(M\) component, since it already contains the nonzero \((E_{M,r},0)\), its other possible generator \(\Phi\) has a nonzero \(L\) component. For any affine \(M\) vanishing at \(r\), choose \(L\) to satisfy \(\Phi(M,L)=0\). Thus the pure angular gradient images of \(K'\) include the two-dimensional angular tangent gradient image of all affine \(M\)'s vanishing at \(r\), and again full gradient rank is at least two regardless of their height derivatives. This proves the off-circle regularization in all cases, including an arbitrary mixed hidden constraint.

## 3. Circle derivative loss can occur at only finitely many points

At a zero-height direction \(r\) on the proper circle, the full physical differential of a row in (1) is
\[
                          dF=M(r)dU+L(r,0)\,dz .                \tag{2}
\]
The physical tangent forms \(dU,dz\) are independent (proper circle positive radius), with common kernel the circle tangent line. Write their row-space in \(K^*\) as the two-dimensional space
\[
              D_r=\operatorname{span}\{(E_{M,r},0),(0,E_{L,r})\},
                       \qquad E_{L,r}:L\mapsto L(r,0).
\]
The physical gradient image rank of \(K'\) is exactly
\[
                              2-\dim(D_r\cap S).
\]
This is elementary restriction of two independent coefficient functionals to the annihilator of \(S\).

If rank is below two, some nonzero member of \(S\) lies in \(D_r\). At least one of its nonzero \(M,L\) components is proportional to that component's evaluation at \(r\). Each projection of \(S\) to the corresponding pure dual space has dimension at most two. Because the affine \(M\)-evaluations and the affine \(L\)-evaluations restricted to \(z=0\) each have constant coordinate one, the directions whose evaluation belongs to a fixed at-most-two-dimensional linear subspace lie on at most an affine line in the direction three-space. Such a line meets the proper circle in at most two points. Taking both possible components shows that the derivative-loss locus on the circle has at most four distinct points. This count does not assume the constraint plane consists of pure \(M\) or pure \(L\) functionals. Rank zero can occur at most once: it requires \(S=D_r\), and the independent affine evaluations in both components distinguish distinct real circle directions. Thus there are only finitely many exceptional reference points, not an uncontrolled critical arc.

## 4. Rank-one exceptional point: exact algebraic saddle criterion

Suppose a circle point \(r\) has physical gradient image rank one on \(K'\). Choose a row \(F_1\in K'\) with nonzero gradient at this point. Its true level tangent plane is two-dimensional and contains a nonzero circle tangent \(\xi\); choose \(\eta\) within this plane independent of \(\xi\). At least one of \(dU(\eta),dz(\eta)\) is nonzero.

Let \(K_{r,0}\subset K\) consist of all rows whose full gradient is zero at this point, equivalently \(M(r)=L(r,0)=0\). The first hidden constraint responsible for rank one vanishes on \(K_{r,0}\) since it belongs to \(D_r\). The further unknown constraint restricts to at most a single nonzero linear functional on \(K_{r,0}\). Define on this subspace the mixed tangent-plane Hessian functional
\[
                  J_r(F)=dU(\eta)\,dM(\xi)
                                    +dz(\eta)\,dL(\xi).        \tag{3}
\]
For these rows the factors vanish at the reference point, and \(dU(\xi)=dz(\xi)=0\). Thus (3) is their actual physical Hessian entry in the pair \((\xi,\eta)\), and their \(\xi,\xi\) Hessian entry is zero. The functional \(J_r\) is not the zero functional on \(K_{r,0}\): choose the nonzero \(dU\) or \(dz\) factor and an affine multiplier with zero value but nonzero tangent derivative there.

If \(J_r\) is nonzero on \(K'\cap K_{r,0}\), choose \(F_2\) in that intersection with \(J_r(F_2)\ne0\). Its physical Hessian restricted to the tangent plane of the first row has negative determinant because of the nonzero mixed entry and zero first diagonal entry. This is exactly the physical nondegenerate saddle configuration used previously.

For a purely linear-algebraic check of the condition, extend (3) to all of \(K\) by the same coefficient expression. It is nonzero on \(K'\cap K_{r,0}\) **if and only if** this extended functional is not in \(S+D_r\). Adding any derivative-value functional from \(D_r\) does not change its restriction to the zero-gradient space. Thus the possible rank-one failure is explicit: the second unknown constraint restricted to zero-gradient rows may kill exactly the only desired mixed Hessian direction. It is not justified to assert a saddle in every rank-one configuration.

## 5. Partial uniform first-moment result

Assume no rank-zero point on the reference circle and at each of the finitely many rank-one circle points the mixed Hessian condition of §4 holds. Then the banks have a common \(O(R)\) all-direction margin-separated strong net along their limiting sequence.

For each selected \(F\in K'\) project its original bounded coefficient vector to the actual anchor-span annihilator, giving exact actual anchor zero rows with coefficient convergence \(o(1)\) and true physical errors \(O(e_i h^3)\). Using a basis of these rows and the actual stock height \(O(e_i h)\) from the original weighted reconstruction, all fixed-low-error labels have directional residual \(O(e_i h)+o(1)\) in the limiting zero-height \(K'\) system. Therefore by compactness they localize to neighborhoods of the circle and its at most two other real roots. The high-error labels have the immediate diameter protection.

At every point with full gradient rank at least two, choose two reference rows with independent full physical derivatives. Their projected actual rows preserve a nonzero two-coordinate Jacobian minor in a fixed small physical chart. At fixed third coordinate, correct both literal actual errors \(O(e_i h^3)\) by local inverse to a true regular common root, within \(O(e_i h^3)\le O(e_i\gamma)\) physical distance. These regular one-dimensional actual joint-zero pieces have bounded semialgebraic format, so the established curve first-moment theorem applies.

At a rank-one exception satisfying §4, eliminate one physical coordinate by the nonzero gradient of the first projected actual row. The reduced second row's reference gradient equals zero and its Hessian is the above nondegenerate physical saddle, since its full gradient vanishes. Actual coefficient convergence and bounded chart derivatives give a nearby actual (possibly \(o(1)\)-drifting) critical point with gradient comparable to distance. For a true label first correct the eliminated coordinate by \(O(e_i h^3)\); the reduced error stays \(O(e_i h^3)\). If its parameter distance to the actual critical point is less than \(h\), it is in an actual diameter-layer part of radius \(O(e_i h)\). Otherwise distance \(r_i\ge h\) gives gradient at least \(c r_i\) and error \(O(e_i\gamma r_i)\), so fixed-coordinate IVT after taking small low-error cutoff corrects to an actual regular root at physical error \(O(e_i\gamma)\) exactly as in the prior critical-point lemma. Use the actual curve first moment there. Compactness of the circle plus its finite extra directions gives finitely many such regular/corner charts, and fixed threshold division combines their nets.

This result includes, for example, the following two-unknown-constraint classes at two **distinct** circular points \(r_1,r_2\):
* Both hidden constraints are pure angular normal evaluations \(M(r_1),M(r_2)\). The full gradient has rank one at these points, with true height derivative available. There is an affine \(M\) vanishing at both but with nonzero circular tangent derivative at each, because a chord between two distinct circle points is transverse to the circle tangents at both endpoints; the resulting product \(U M\) is the required saddle row.
* Both hidden constraints are true normal evaluations \(L(r_1,0),L(r_2,0)\). The symmetric product \(zL\) gives the Hessian direction.
* One constraint is \(M(r_1)\), the other \(L(r_2,0)\). At the first point choose a physical height row whose affine \(L\) vanishes at \(r_2\) but not \(r_1\), and use a product \(U M\) with appropriately vanishing \(M\) at \(r_1\); at the other point use the symmetric construction. Distinctness permits both independent normal choices.

These are not the only covered cases; the linear condition \(J_r\notin S+D_r\) applies to arbitrary real hidden constraints satisfying it. They illustrate that the two-unknown situation is not intrinsically singular or always rank-zero.

## 6. Genuine remaining reference exceptions

Two simple realizable constraints show why the new theorem is partial:

* \(S=\operatorname{span}\{(E_{M,r},0),(0,E_{L,r})\}\). Then the full derivative image at \(r\) is rank zero: every row is a product with both factors zero there. One cannot select a first row of nonzero physical derivative for the graph-elimination saddle proof. There are many second-order rows, but their simultaneous quantitative regular-curve correction at moving actual critical configurations is a new task.
* \(S=\operatorname{span}\{(E_{M,r},0),(\partial_\xi E_{M,r},0)\}\). The gradient rank at \(r\) is one (only true height derivative remains, with \(\eta\) the circle-transverse direction in the first row's tangent plane). The needed Hessian functional (3) is exactly proportional to the second hidden pure tangent derivative of \(M\). Thus every allowed zero-gradient row has mixed Hessian zero along that first-level tangent plane, so the nondegenerate saddle condition genuinely fails. Higher-order curvature or additional physical moment structure is necessary. This is not evidence of a superlinear geometric net.

The replay described next verifies that both exceptions can arise from actual anchor configurations, as can the three regularizable examples; it does not infer a geometric lower bound from either exception.

## 7. Independent exact controls, including realizable obstruction limits

The replay starts with five rational equatorial projected reference directions giving pure circular evaluation rank five. In all seven banks two additional **actual** rational anchors give rank-seven transformed physical limit evaluations. The three regularizable families are two transverse projected deviations attached to distinct circle directions (hidden \(M\) evaluations), two true height deviations at distinct directions (hidden \(L\) evaluations), and one of each. Their two reference exceptional points each have gradient rank one, and the explicit mixed-Hessian functional adds rank one beyond the actual two hidden constraint rows and both gradient-value rows at that point. The selected reference row pairs have reduced Hessian determinant exactly \(-1\); after exact actual physical anchored-row adjustment the actual reduced Hessian determinants at the corresponding zero-height representatives remain approximately \(-1\), including at \(h=2^{-40}\).

The separate rank-zero control uses a transverse deviation and a true height deviation **at the same circle point**, exactly yielding the hidden span \((M(r),L(r))\). The actual transformed limit matrix has rank seven and the reference full physical gradient rank there is zero. The separate mixed-Hessian obstruction control has two true transverse angular deviations at nearby circle directions: subtract their exact circular interpolation values in the five-point reference span, normalize the transverse displacement at scale \(h^{3/4}\), and take the difference of these two normalized value residuals at angular separation \(h^{1/4}\). Its actual transformed limit is exactly \(\operatorname{span}(M(r),\partial_\xi M(r))\). The reference gradient has rank one, but the desired Hessian functional adds zero rank to the hidden constraint plus gradient-value rows. These controls use actual sphere points and exact transformed rows; the last model is not an abstract incompatible choice of dual functionals. They show specific proof obstructions, not actual geometric net-size lower bounds.

Across the seven banks the replay checks 63 real physical labels, 252 true weighted basis volume tests, 441 Cramer bounds, 63 original weighted reconstructions, and 1,737 exact separated-score margin inequalities. In the regularizable banks it additionally checks 70 exact adjusted actual row zeros and 90 true physical row residual inequalities. The obstruction banks are deliberately not reported as successful actual saddle repairs.