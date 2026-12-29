# A physical saddle lemma closing the common-root crossing in normalized circle jets

This closes the remaining single exceptional-node crossing from the six-circle-plus-one-outside weighted-anchor reference classification. It also unifies the genuine-pole branch previously treated by two regular scaled-coordinate parameterizations: one may instead work in the **actual physical height coordinate** and exploit a nondegenerate saddle near any common simple zero of the affine circular multipliers. The same argument supplies a useful additional sufficient criterion for seven circle anchors with no outside point. The original seven-equation endpoint remains open outside these fixed reference families.

## 1. General fixed reference family and row hypothesis

Keep the fixed weighted actual-anchor setup of the preceding seven-equation results: \(h=\sqrt\gamma\), bounded first mean of \(e_i\ge1\), and
\[
                 V(x_i)=\sum_j\beta_{ij}V(a_j)+E_i,\qquad
             |\beta_{ij}|\le e_i,\quad \|E_i\|\le C e_i h^3.
\]
Assume at most seven distinct fixed unit reference directions in \(S^2\), at least five on a fixed proper circle \(\mathcal C=\{p:m\cdot p=a\}\), \(|a|<1\), the remaining at most two outside it. The actual anchors are the prescribed radial-normal perturbations at scale \(c_0h^2\le s\le C_0 h\) of fixed reference scaled offsets \(\zeta_j\), in a fixed global slab \(H=\{n\cdot x=c\}\) of positive spherical radius \(\rho\). This is exactly the actual perturbation model in the earlier five-circle and six-circle notes, including \(H\) not passing through the origin. The actual height is \(z=n\cdot x-c\), the normalized height is \(\zeta=z/s\), and normalized tangential triple is \(y=\operatorname{proj}_{n^\perp}x/\rho\).

Use a finite set of reference mixed rows \(Q_k(y)+\zeta L_k(y)\) vanishing at all fixed reference lifted nodes, with \(Q_k\) quadratic and \(L_k\) affine in \(y\). Assume their circular multiplier restrictions are not all zero and satisfy:
\[
 \text{at every common circular zero of all }L_k,\text{ at least one }
             L_k\text{ has nonzero circular-angle derivative}.       \tag{1}
\]
The common zeros are finite (each non-identically-zero affine function on a proper circle has at most two). Require further that the reference evaluation of normalized degree-two-plus-mixed features on the fixed lifted anchors has full row rank equal to their number. This permits the exact actual row-adjustment construction from the genuine-pole theorem: choose fixed invertible feature columns and correct each row on those columns by \(O(s)\) coefficients so the actual rows
\[
                               Q_{k,s}(y)+\zeta L_{k,s}(y)
\]
vanish at every real anchor. Here \(Q_{k,s},L_{k,s}\) converge to the fixed reference coefficients at rate \(O(s)\), since the actual normalized anchor coordinates do. No exact weighted basis of virtual points is used: the theorem assumes the actual perturbed anchors are the weighted actual reconstruction anchors. The reference interpolation is only a way of obtaining rows for those actual anchors.

**Theorem.** Under these hypotheses there is a common strong net of size \(O(R)\) for every original separated affine spherical test. In particular no finite projected lifted-zero assumption is necessary.

The key regularization differs from the scaled-normal metric estimate: multiply a true row by \(s\) to form an original bounded coefficient restriction,
\[
                           f_{k,s}(x)=sQ_{k,s}(y)+z L_{k,s}(y).
                                                                         \tag{2}
\]
It vanishes on the actual anchors and is a degree-two restriction with coefficient norm \(O(1)\), because \(y\) involves only a fixed inverse radius and \(z\) is an affine form. The weighted original residual bound is the true physical estimate
\[
                                |f_{k,s}(x_i)|\le C e_i h^3.      \tag{3}
\]
This change to physical height will allow a saddle of (2) rather than a potentially divergent scaled-height graph.

## 2. True tilted baseline and the useful physical residual

We recall briefly the geometric reductions, since their order of error is essential.

All actual anchor heights are \(O(s)\), so actual stock height \(z_i=O(e_i s)\) by the weighted reconstruction. The reference pure rows \(L_C M_\nu\) vanish on the reference circle plus the at most two outside points. Here \(L_C=m\cdot p-a\); \(M_\nu\) vanish at the outside set (in the two-point case choose orthonormal spatial normals to the outside secant, in the singleton case all three spatial normals at the point, and if no outside points use \(L_C\) alone). The reference circle is separated from this outside line or point, and the secant has only its original sphere endpoints, so their common reference zero set is exactly the circle plus the outside points. Their metric distance bound on \(S^2\) follows from the transverse proper-circle gradient and transverse secant intersection (or singleton normals), and compactness away from zeros. The actual anchor pure row values are \(O(s)\), so by weighted reconstruction and radial projection the full true stock is within \(O(e_i h)\) of this reference physical union. These are the arguments from the previous circle-reference theorem.

All labels with \(e_i h\ge\epsilon_0\) for a sufficiently small fixed cutoff can be assigned to one fixed reference point with distance \(O(e_i h)\); labels physically near the outside reference points have their finite-point diameter protection as well. We restrict to the fixed small-error near-circle part.

Use the true tilted affine circle-plane form
\[
                       L_2(x)=m\cdot\operatorname{proj}_{n^\perp}x
                                      -\rho a+(ca/\rho)z.
\]
At all circular actual anchors its value is \(O(s^2)\), by the radial-normal perturbation identity \(R_j-\rho=-c z_j/\rho+O(s^2)\). If outside anchors exist, the actual near-circle points have a positive fixed distance from their true line or point. Multiply \(L_2\) by a unit affine factor attaining that distance and vanishing on the outside anchors. On all actual anchors this true degree-two product has values \(O(s^2)\); dividing the weighted residual by the fixed lower distance gives
\[
                         |L_2(x_i)|\le C e_i(s^2+h^3)\le C e_i\gamma .
                                                                         \tag{4}
\]
If there are no outside anchors, apply the same weighted evaluation bound directly to \(L_2\), with the same conclusion. This is a genuine affine correction, not a discarded quadratic height.

With a fixed circle frame \((e_1,e_2,m,n)\), set
\[
\begin{split}
 w(z)&=\rho a-(ca/\rho)z,\qquad
 r(z)=\sqrt{1-(c+z)^2-w(z)^2},\\
 X(\phi,z)&=r(z)(e_1\cos\phi+e_2\sin\phi)+w(z)m+(c+z)n .
\end{split}                                                       \tag{5}
\]
On a fixed small physical-height interval around zero the true baseline radius is bounded below positively, since the reference circle is proper. A near-circle label has a true angle \(\phi_i\) of its \(e_1,e_2\) projection and actual height \(z_i\), both in the baseline's domain for small \(\epsilon_0\). By (4) and the exact sphere equation determining its circular radius, its actual difference from the baseline is
\[
                            |x_i-X(\phi_i,z_i)|\le C e_i\gamma.     \tag{6}
\]
In (6) the actual **physical height \(z_i\) is unchanged**, not approximated by a chart model.

Use the same symbol for the row pulled back to the baseline:
\[
                 f_{k,s}(\phi,z)=s Q_{k,s}(Y(\phi,z))
                                      +z L_{k,s}(Y(\phi,z)),
                 \quad Y=\operatorname{proj}_{n^\perp}X/\rho .
\]
All these functions are uniformly smooth with bounded derivatives of every fixed finite order in the prescribed fixed local angle and physical-height domains. Reference limits are
\[
                                  f_{k,0}(\phi,z)=z L_k(Y(\phi,z)).
\]
Uniform coefficient closeness gives \(C^2\) closeness \(O(s)\) (also higher fixed derivative orders if needed). At the actual target and baseline the \(z\) coordinate is the same. Thus replacing the actual \(y\) by baseline \(Y\) changes (2) by at most \(C(s+|z_i|)e_i\gamma\), not merely \(C e_i\gamma\); this factor is central near the crossing. By (3)–(6),
\[
           |f_{k,s}(\phi_i,z_i)|
                   \le C e_i[h^3+\gamma(s+|z_i|)] .               \tag{7}
\]

## 3. Away from common roots: solve directly in physical height

Cover the complement of fixed small neighborhoods of the finite common circular zeros of the reference \(L_k\)'s. On this compact angular region some reference multiplier has magnitude bounded below. For a fixed target there choose such a row. Small \(s\) and the small-error cutoff \(|z_i|\le C e_i s\le C'\epsilon_0\) ensure its actual baseline multiplier remains bounded below. Moreover,
\[
                 \partial_z f_{k,s}
                =L_{k,s}(Y)+(s\nabla Q_{k,s}+z\nabla L_{k,s})\cdot Y_z
\]
has fixed nonzero sign and magnitude on a fixed small interval of height near the target, by bounded derivatives and small \(s,z\). The residual (7) is \(O(e_i\gamma)\) there, since \(h\le1\) and physical height is bounded. The intermediate value theorem gives a root at fixed angle,
\[
                    f_{k,s}(\phi_i,z_*)=0,\qquad
                                  |z_*-z_i|\le C e_i\gamma.
\]
Choose \(\epsilon_0\) small enough that the interval needed for this change remains inside the baseline domain. The derivative is nonzero at the root. Hence this target lies within \(O(e_i\gamma)\) of a regular actual baseline-row zero by (6) and the bounded geometry of (5). This proof uses the actual physical polynomial row (2); no scaled-normal ratio division is needed away from the common root.

## 4. Near any simple common multiplier zero: the actual saddle

Let \(\phi_0\) be a fixed common circular zero, and choose a row whose reference multiplier has a simple zero there, as required by (1). Use a local real angle coordinate \(t=\phi-\phi_0\) and physical height \(z\). The corresponding reference \(f_0(t,z)\) satisfies
\[
       \nabla f_0(0,0)=0,\qquad
       \partial_{tt}f_0(0,0)=0,\qquad
       \partial_{tz}f_0(0,0)
                          =\frac{d}{d\phi}L_k(p(\phi_0))\ne0 .
\]
The \(zz\) second derivative may be nonzero, but the determinant of its real symmetric \(2\times2\) Hessian is exactly the negative square of the nonzero mixed derivative. Hence this limiting physical-coordinate critical point is a nondegenerate saddle, irrespective of the reference numerator's value on the circle.

Here is a uniform quantitative version for the actual functions \(f_s\). Put \(A=\operatorname{Hess} f_0(0,0)\), invertible. On a sufficiently small convex coordinate rectangle and for sufficiently small \(s\),
\[
                 \|\operatorname{Hess} f_s-A\|
                                      \le \frac{1}{4\|A^{-1}\|},
                        \qquad |\nabla f_s(0,0)|\le C s .
\]
This uses the \(C^2\) coefficient/format closeness above. The map \(u\mapsto u-A^{-1}\nabla f_s(u)\) is a contraction of factor at most \(1/4\) there, by the derivative bound. It maps a ball of radius \(C_1s\) about zero into itself for large enough fixed \(C_1\) and small \(s\). Thus the actual \(f_s\) has a unique critical point \(u_s=(t_s,z_s)\) in that ball, with \(\|u_s\|=O(s)\). On a fixed smaller convex rectangle containing \(u_s\) and the target neighborhoods the exact line-segment integral of the Hessian difference gives
\[
 \begin{split}
  \nabla f_s(u)&=A(u-u_s)+
       \int_0^1(\operatorname{Hess} f_s(u_s+\tau(u-u_s))-A)(u-u_s)\,d\tau,\\
                 c_1\,\|u-u_s\|&\le \|\nabla f_s(u)\|
                                        \le C_2\,\|u-u_s\| .       \tag{8}
 \end{split}
\]
This proof does not assume any analytic dependence of the coefficients on \(s\); uniform \(O(s)\) coefficient closeness suffices. It also does not assume the actual saddle critical value is zero.

For a near-root small-error target set \(u_i=(\phi_i-\phi_0,z_i)\) and \(q_i=\|u_i-u_s\|\).

* If \(q_i<h\), assign its actual physical label to the single actual baseline reference sphere point \(X(\phi_0+t_s,z_s)\). By (5), (6) it is within \(O(e_i h)\) of this reference. All such labels for this fixed critical point have a true diameter-layer linear net.

* Otherwise \(q_i\ge h\). Because \(|z_s|=O(s)\) and \(s=O(h)\), we have \(|z_i|+s\le C q_i\). Equation (7) becomes
\[
                             |f_s(u_i)|\le C e_i\gamma q_i.        \tag{9}
\]
This is the crucial residual-gradient matching: the baseline evaluation error comes with the actual coefficient \(s+|z_i|\), at most \(O(q_i)\), whereas (8) gives a gradient of the same order.

Select a coordinate \(t\) or \(z\) with partial derivative at \(u_i\) of magnitude at least \(c_1 q_i/\sqrt2\). The Hessian is uniformly bounded on the larger coordinate rectangle. Over a single-coordinate change of length \(K e_i\gamma\), its derivative changes by at most \(C_3 K e_i\gamma\le C_3 K \epsilon_0 h\le C_3 K\epsilon_0 q_i\). First take \(K\) large enough compared to the constants in (8), (9); then take the common cutoff \(\epsilon_0\) sufficiently small. The chosen derivative retains fixed sign and at least half its lower magnitude on this interval. The interval stays in the chosen larger rectangle, since \(e_i\gamma\le\epsilon_0 h\) and targets were restricted to a smaller fixed neighborhood. By the intermediate value theorem there is an actual zero \(u_*\) of this row with that coordinate changed by at most \(K e_i\gamma\), and the derivative remains nonzero at the root.

Thus \(\|u_*-u_i\|\le C e_i\gamma\) and the corresponding actual baseline root sphere point lies within \(O(e_i\gamma)\) of the physical target by (6) and the Lipschitz bounds of (5). All cases near the common multiplier root are covered by either a regular row root or a physical diameter ball of radius \(O(e_i h)\). There is no unaddressed intermediate scaled height or crossing arm. The saddle estimate does not require the row numerator to be nonzero at the root; in particular it applies at the affine-graph-plus-vertical-line crossing of the one-exception degeneration.

## 5. Conversion to one simultaneous strong net

Away from a common root we obtained regular row zeros at fixed angle; near a common root and outside its critical ball we obtained regular row zeros in one of two coordinate graph directions. For the finitely many actual rows, on the fixed domains in (5) use the rational circle chart (two charts suffice) and the positive square root \(r(z)\). Each row zero equation and its regular-locus condition is a fixed-format semialgebraic condition. Its regular locus has dimension at most one and can be partitioned into a uniformly bounded number of one-parameter semialgebraic graph pieces and singleton points by cell decomposition. All chosen regular root points lie in this fixed family of actual physical curves, independent of the queries. A positive-dimensional zero region of an identically zero row is not included as a regular curve; our roots were constructed with a nonzero partial derivative.

Assign each qualifying actual stock label deterministically to one approximating curve point/branch. The full physical discrepancy is \(O(e_i\gamma)\), as proved above. The previous bounded-format semialgebraic-curve arbitrary-vector first-moment net theorem covers **all original directions** simultaneously on each part. The parts assigned to the finitely many critical reference points, outside reference points and globally large-error targets instead have true distance \(O(e_i h)\) to their fixed reference points; their actual spherical diameter layer nets are linear by the earlier near-point first-moment argument. All parts form a bounded finite family. Divide the global threshold into fixed shares or use the square-root weighted allocation; local budgets times their part masses sum to the bounded global first moment. The union is \(O(R)\) as claimed.

## 6. Consequences for the remaining reference families

### 6.1 All fixed six-circle-plus-one-outside offsets

The earlier exact classification of the admissible multiplier space \(\mathcal A\) for six equatorial/circular nodes gives either dimension three (affine circular offsets) or dimension two. The affine case is already closed by the tilted two-plane theorem including the one outside point. In the dimension-two case the projected evaluation rank is six and at least one non-admissible affine multiplier provides a seventh independent normalized mixed feature, so the reference full-row-rank premise above holds. Two independent real degree-one circular polynomials are either without common circular zero or share one unit-circle zero at which at least one has nonzero derivative: two independent polynomials both having a double zero at the same circular point would be proportional. Thus (1) holds in every dimension-two case, including both the genuine-pole and single exceptional-node crossing degenerations of the identically zero eliminant, as well as the finite six-simple-root case. The theorem closes **all fixed six-circle-plus-one-outside reference offsets** throughout the described actual perturbation family. In particular it closes the prior single node exception, which the finite mixed-root and genuine-pole methods by themselves did not close.

### 6.2 A generic all-seven-circle reference regime

For seven distinct reference nodes on one proper circle and no outside point, the pure reference circle plane itself gives the preliminary near-circle metric reduction, and the actual tilted plane error proof directly uses its small anchor values (no outside factor). Degree-two circular interpolation has evaluation rank five. The admissible affine multiplier space has dimension at least one (at most two constraints on three coefficients). If it has dimension exactly one, the full reference normalized mixed evaluation has rank \(5+2=7\), so the actual adjustment premise holds. If its unique nonzero circular multiplier has no zero or only simple real circular zeros, condition (1) holds, and the theorem supplies the full first-moment linear net. For example, seven fixed distinct rational circle nodes avoiding \(X=0\), with offsets \(\zeta_j=1/X(p_j)\), have multiplier space exactly \(\operatorname{span}(X)\). Indeed if another affine multiplier \(L\) were admissible with degree-two circular \(Q\), then \(XQ-L\) of trig degree at most three vanishes at seven distinct nodes; multiplying by \(v^3\) gives a degree-six polynomial with seven roots, hence the identity. Since \(X\) has nonzero highest positive and negative degree-one frequencies, this forces \(Q\) to be constant when \(L\) has degree at most one. Thus \(L\) is proportional to \(X\), and its two circular zeros are simple.

The low-rank cases where the all-seven-circle admissible space has dimension two or three need a separate argument for the actual exact normalized row adjustment (affine offsets already have the tilted two-plane proof). The unique multiplier can also have a double circular zero. Then the limiting mixed derivative at the critical point vanishes and the Hessian is degenerate: the quantitative saddle estimate (8) does not apply. Those regimes, changing reference geometry, and the unrestricted general seven-equation endpoint remain open. This theorem is a full reference-family result, not a global resolution.

## 7. Independent exact actual exceptional-crossing and all-seven-circle controls

The standalone replay takes the explicit prior six-circle exceptional reference data, with a single changed offset at rational half-angle \(t_0=-1/3\). It uses a simple circular multiplier \(L=x-4/5\) and its exact circular interpolant, so the reference mixed graph has the one-node exception. It independently finds seven nonzero rank-pivot feature columns in the normalized quadratic-plus-mixed reference evaluation matrix and performs exact actual row correction on those columns in each physical bank.

For the critical-point control the replay differentiates the actual physical row \(f_s\) by exact second-order rational jet arithmetic. It uses the **physical** normal half-angle parameter \(\alpha\), with true height \(z=2\alpha/(1+\alpha^2)\), and the circular half-angle parameter \(t\); both maps have nonzero derivative near the target. The exact limiting Hessian determinant in these coordinates is \(-2916/625<0\). In each of the two actual banks the Hessian determinant at the reference parameter origin is again negative, with downward-rounded value \(-4.665600\). One certified-size Newton linear correction using the limiting Hessian has displacement about \(0.441666 s\), and produces a rational actual sphere reference point. The analytic gradient contraction shows the exact critical point differs from this single linear correction by \(O(s^2)\) (integrate the \(O(s+\|u\|)\) Hessian deviation along the \(O(s)\) critical displacement). This uncertainty is much smaller than \(h\); no exact algebraic location of the critical point is presumed.

The two physical banks have \(h=2^{-16},2^{-24}\), \(s=h^{3/2}\), and actual real anchors produced by rational sphere rotation of the six circular reference nodes and one outer point. Each has three distinct new real target labels with circular displacements of \(h/100,5h,80h\) from the exceptional node, plus small normal and off-baseline perturbations. All physical sphere norms are exact. Actual weighted maximum-volume basis selection among all ten distinct sites retains the seven original real anchors in each bank (240 volume comparisons, 140 Cramer checks, 20 actual weighted reconstructions). Exact symbolic copies of the weight-one anchors keep the actual mean error below \(8/7\), so no high-error target is silently discarded.

The two literal near-critical targets are checked at angular distance much less than \(h\) from the rational approximate saddle reference, with original physical distance bounded by their actual error budget times \(h\). The four noncritical targets are checked against nearby regular zeros of the actual adjusted row in the fixed true-angle parameterization: four literal sign-changing physical-height brackets, 32 exact rational root bisections and four actual original-coordinate curve-distance inequalities at margin scale. All 20 original bounded-coefficient row residual inequalities are checked on the complete actual stocks. The root surrogates lie on the exact physical sphere and have certified bracket uncertainty bounded by the coordinate step times the fixed Lipschitz constants. The all-direction proof of the alternative coordinate IVT and the semialgebraic curve conversion is analytic; this finite bank specifically exercises the near-saddle/regular-root split without pretending to exhaust all directions. There are 86 actual separated affine tests and 860 true physical margin checks.

An additional exact reference-only control for the all-seven-circle extension uses seven rational circular nodes avoiding the two zeros of \(X\), with \(\zeta_j=1/X(p_j)\). The actual normalized feature matrix has rank seven, all seven mixed row values vanish, and the two explicit limiting physical saddle Hessians have determinant \(-4\) in half-angle coordinates. This exercises the new reference hypothesis for seven circle nodes; no independent weighted physical bank for that extension is claimed in this particular replay.
