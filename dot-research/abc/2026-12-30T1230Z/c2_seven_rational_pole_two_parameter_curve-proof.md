# Seven equations: genuine simple-pole six-circle reference branch via two regular curve parameterizations

This closes the genuine one-pole case identified in the preceding six-circle-plus-one-outside mixed-eliminant classification, for fixed reference geometry and actual radial-normal perturbations in the original intermediate affine-altitude range. The lifted reference zero set is a rational graph with a genuine pole, so the compactified finite-root argument is unavailable. The remedy is to use actual *exactly vanishing* normalized mixed rows and switch which coordinate is solved for: normal height when the scaled height is not too large, and circular angle when the scaled height becomes large. Both physical approximation errors become \(O(e_i\gamma)\), so the earlier bounded-format curve mean-net lemma applies.

## 1. Setup and the simple-pole reference condition

Use the fixed seven actual weighted anchors and their genuine quadratic evaluation representation (1) of the preceding weighted-anchor results. Their pointwise error weights have bounded first moment, with true residual scale \(h^3\), \(h=\sqrt\gamma\). The fixed reference global affine plane \(H=\{x:n\cdot x=c\}\) has positive radius \(\rho=\sqrt{1-c^2}\) on \(S^3\). In its unit triple coordinates, six distinct reference points \(p_1,\ldots,p_6\) lie on a fixed proper circle \(\mathcal C\), with plane equation \(m\cdot p=a\), \(|a|<1\); a seventh distinct reference point \(p_7\) is outside this circle. Fix the seven normalized normal offsets \(\zeta_j\) and the actual anchors obtained by the radial-normal sphere perturbation of the preceding circle-reference theorem at scale
\[
                                c_0 h^2\le s\le C_0 h .             \tag{1}
\]
All constants in this result may depend on the fixed reference geometry, interpolation data, and \(c_0,C_0\), but not on \(s,h,R\).

Suppose the six-circle admissible real multiplier space has dimension two and its identically zero eliminant is the **genuine common simple-pole case**. Choose its two linearly independent affine-on-circle multipliers \(L_1,L_2\) and trig-degree-at-most-two circular interpolants \(Q_1,Q_2\), so that reference mixed rows \(\zeta L_i-Q_i\) vanish at all circular nodes. Extend them to ambient affine/quadratic functions of the unit triple coordinates \(y\), choosing each quadratic's value at the outside reference node as in the preceding classification. The two circular multipliers share one common unit-circle factor at angle \(\phi_0\) not among the six reference nodes; their common quotient \(Q_i/L_i\) has a genuine simple pole there. In particular:

* Away from \(\phi_0\) the two \(L_i\)'s never vanish simultaneously.
* At \(\phi_0\) at least one multiplier has a simple circular-angle zero; otherwise two real independent degree-one trigonometric polynomials having double zeros at that same angle would be proportional.
* Choose a row \(i_*\) with this simple zero. Its corresponding \(Q_{i_*}\) is nonzero at \(\phi_0\), by the genuine common simple-pole property.

These are exactly the reference pole hypotheses established in the algebraic classification. They are uniform on the fixed reference family. We will not try to approximate this lifted reference graph at its pole by a bounded-normal-coordinate graph. Instead we use the actual real sphere and its scaled normal coordinate.

## 2. Adjust the reference mixed rows so they vanish exactly at all real anchors

Write \(y=\operatorname{proj}_{n^\perp}x/\rho\), true global signed height \(z=n\cdot x-c\), and \(\zeta=z/s\). As before the normalized actual anchor coordinates converge to \((p_j,\zeta_j)\) with error \(O(s)\).

The normalized evaluation feature space here consists of degree-two polynomials in \(y\) together with \(\zeta\) times affine functions of \(y\). The reference projected quadratic evaluation at six points of the circle plus one outside point has rank six: degree-two circle evaluations have rank five (any five nodes determine the trig polynomial), and the outside point adds one degree of freedom by a polynomial vanishing on the circle. The two-dimensional admissible multiplier space is a proper subspace of the three-dimensional circular affine multiplier space. Thus some affine \(L\) has data \((\zeta_j L(p_j))\) not in the reference projected quadratic evaluation column space. It follows that the complete normalized (quadratic plus mixed) reference evaluation on seven anchors has rank seven. In particular seven fixed feature columns have an invertible evaluation matrix, with a bounded inverse for this fixed reference tuple.

For small \(s\) the same columns give an invertible actual normalized evaluation matrix with uniformly bounded inverse. Correct the coefficient vector of each reference mixed row on just those seven columns to annul its values at the **actual seven anchors**. Since the reference rows have values \(O(s)\) on the actual normalized anchors, the corrections are \(O(s)\) and coefficients remain bounded. We obtain exact rows
\[
                          Q_{i,s}(y)+\zeta L_{i,s}(y),\qquad i=1,2,  \tag{2}
\]
where, absorbing the sign of the reference \(Q_i\), their limits as \(s\to0\) are \(-Q_i+\zeta L_i\). Each row is a degree-two restriction in original physical coordinates (since it uses \(\zeta\) only linearly), of coefficient norm \(O(1/s)\). Its vanishing at the real anchors and the weighted quadratic reconstruction give the **actual** pointwise bound
\[
                          |Q_{i,s}(y_i)+\zeta_i L_{i,s}(y_i)|
                                       \le C e_i h^3/s .           \tag{3}
\]
It is important to use these exact adjusted rows, not reference anchor values merely of order \(s\), because we will eventually require physical rather than rescaled error \(O(e_i\gamma)\).

## 3. Near-circle geometry with a true tilted thin slab

The original global height satisfies \(|z_i|\le C e_i s\) by the weighted reconstruction. The fixed pure circle/outer reference rows, as in the preceding circle theorem, locate all actual labels within \(O(e_i h)\) of the reference physical circle \(c n+\rho\mathcal C\) or the outside reference point. Briefly, the pure rows are the circle-plane affine form times three independent affine factors vanishing at the outside point; their common reference set is the circle plus one isolated point and they have a uniform distance-error bound to that union. Their original anchored values and residual are \(O(e_i(s+h^3))=O(e_i h)\) after weighting. Project the actual sphere to the reference \(H\)-sphere using the true height and its fixed positive radius to obtain that physical distance bound, as in the earlier normalized-jet theorem.

All actual labels with \(e_i h\ge\epsilon_0\) (a fixed sufficiently small cutoff to be chosen) may be assigned to any fixed physical reference anchor with distance \(O(e_i h)\), using the global sphere diameter. Labels near the outside reference point have the same finite-point distance control. The usual diameter layer argument gives linear nets on these fixed parts. We consider only labels with \(e_i h<\epsilon_0\) in the near-circle part.

Write \(\widetilde y=\operatorname{proj}_{n^\perp}x\), and use the actual tilted affine circle-plane residual
\[
                    L_C^\mathrm{tilt}(x)
                        =m\cdot\widetilde y-\rho a+(ca/\rho)z.
\]
At all six circular actual anchors this is \(O(s^2)\), since their actual radial scale obeys \(R_j-\rho=-(c/\rho)z_j+O(s^2)\). The outside reference point is a fixed positive distance from the reference circle, so every small-error near-circle target is a positive distance from the one actual outside anchor for sufficiently small \(\epsilon_0,h\). Choose a unit affine factor vanishing on that outside anchor and attaining the actual distance to it. Its product with \(L_C^\mathrm{tilt}\) has bounded coefficient norm, values \(O(s^2)\) on the six actual circular anchors, zero on the outside anchor. The weighted reconstruction and division by the actual fixed-distance lower bound give
\[
                       |L_C^\mathrm{tilt}(x_i)|
                                      \le C e_i(s^2+h^3)
                                      \le C e_i\gamma .             \tag{4}
\]
This uses only the physical tilted-plane row, with the normal height correction included, not any finite lifting of the rational graph.

Fix an orthonormal frame \(e_1,e_2,m,n\) where \(e_1,e_2\) span the circular plane direction. For a true height \(z\) put
\[
 \begin{split}
             w(z)&=\rho a-(ca/\rho)z,\\
             r(z)&=\sqrt{1-(c+z)^2-w(z)^2},\\
             X(\phi,z)&=r(z)(e_1\cos\phi+e_2\sin\phi)+w(z)m+(c+z)n .
 \end{split}                                                       \tag{5}
\]
This is an actual original sphere parametrization of the intersection with the tilted plane at that height. Since the proper reference circle has \(r(0)=\rho\sqrt{1-a^2}>0\), choose a fixed interval \(|z|<z_0\) on which the radius stays bounded below and all derivatives needed below are bounded. For our small-error labels, \( |z_i|\le C e_i s\le C' \epsilon_0\), hence they lie in that interval. Take \(\phi_i\) to be the actual circular angle of the projection of \(x_i\) onto the two-plane of \(e_1,e_2\) (there is nonzero radius on the near-circle region). The actual \(m\)-coordinate differs from \(w(z_i)\) by \(O(e_i\gamma)\) from (4); the exact sphere equation and the bounded-positive radius then imply the actual \(e_1,e_2\) radius differs from \(r(z_i)\) by the same order. Therefore
\[
                             |x_i-X(\phi_i,z_i)|
                                                \le C e_i\gamma.  \tag{6}
\]
This actual baseline approximation keeps the true \(z_i\) exactly, including high scaled values \(\zeta_i=z_i/s\).

## 4. Actual mixed row residuals along the baseline surface

Let \(Y(\phi,z)=\operatorname{proj}_{n^\perp}X(\phi,z)/\rho\). It is a fixed bounded-format smooth function on the baseline domain, with uniformly bounded derivatives in \(\phi,z\). In particular, on a fixed local chart of the circle
\[
 Y(\phi,z)=p(\phi)+O(|z|),\qquad
                     Y_\phi(\phi,z)=p'(\phi)+O(|z|).
\]
Define the two real functions
\[
       G_{i,s}(\phi,\zeta)
          =Q_{i,s}(Y(\phi,s\zeta))+
                          \zeta L_{i,s}(Y(\phi,s\zeta)).             \tag{7}
\]
Since (6) preserves \(z\), the actual row (3) can be compared to (7) at the same scaled \(\zeta\). The derivative bound in \(y\) here is allowed to be \(O(1+|\zeta|)\); we will compensate for exactly that factor. Put
\[
               \eta_i=e_i\bigl[h^3/s+(1+|\zeta_i|)\gamma\bigr].
\]
By (3), (6) and the bounded row coefficients,
\[
                   |G_{k,s}(\phi_i,\zeta_i)|\le C\eta_i
                                       \quad(k=1,2).               \tag{8}
\]
In particular the normalized residual divided by \(1+|\zeta_i|\) is at most \(C e_i(h^3/s+\gamma)\le C e_i h\), uniformly during the whole variation of \(\zeta_i\).

The actual baseline derivatives needed below have the exact forms
\[
\begin{split}
 \partial_\zeta G &=L_s(Y)+sY_z\cdot(\nabla Q_s(Y)+\zeta\nabla L_s(Y)),\\
 \frac{\partial_\phi G}{1+|\zeta|}
     &=\frac{Q_{s,\phi}}{1+|\zeta|}
                         +\frac{\zeta}{1+|\zeta|}L_{s,\phi}.
\end{split}                                                       \tag{9}
\]
The first line's correction to \(L_s(Y)\) is bounded by \(C s(1+|\zeta|)\). The second line is taken at fixed \(\zeta\), hence fixed true height \(z\). All constants depend only on the fixed reference geometry.

We now prove every small-error near-circle target is within \(O(e_i\gamma)\) of a **regular zero of one of the actual functions (7)**. The point of changing parameters is that \(h^3/s\) may exceed \(\gamma\), and the reference denominator near its pole may vanish.

## 5. Away from the pole: solve true height at fixed angle

Choose a fixed small angular neighborhood of \(\phi_0\) and a slightly larger one for the estimates near the pole below. On the compact complement of the smaller neighborhood the two reference \(L_i(p(\phi))\) cannot vanish simultaneously, so a row \(k\) has its magnitude bounded below by a fixed constant. The actual row coefficients differ by \(O(s)\), and actual baseline \(Y(\phi,z)=p(\phi)+O(|z|)\); take the small point-error cutoff \(\epsilon_0\) so that this lower bound persists for actual \(Y(\phi_i,z_i)\).

The numerators \(Q_s(Y)\) are bounded, and the normalized residual in (8) is at most \(C e_i h\le C\epsilon_0\). Thus \(|G|\ge c|\zeta|-C\) forces \(|\zeta_i|\le C_4\) on this angular region. On a fixed small interval of \(\zeta\) containing \(\zeta_i\), the first line of (9) has magnitude bounded below and fixed sign for all sufficiently small \(s\). In particular its correction term is \(O(s)\) there. Since \(\eta_i=O(e_i(h^3/s+\gamma))\le C\epsilon_0\), choose \(\epsilon_0\) sufficiently small; the intermediate value theorem yields a nearby root \(\zeta_*\) of the actual row at fixed \(\phi_i\) with
\[
            |\zeta_*-\zeta_i|\le C\eta_i,\qquad
             s|\zeta_*-\zeta_i|
                          \le C e_i(h^3+s\gamma)\le C e_i h^3.
\]
The row derivative at the root is nonzero. The physical baseline map (5) is uniformly Lipschitz in \(z\), so this root point is within \(O(e_i\gamma)\) of the actual label by (6). It is not a zero of a reference polynomial with the old coefficients: it is a zero of the actual exactly vanishing adjusted row on the actual tilted baseline surface.

## 6. Near the pole: two complementary regular solves

Choose the reference row \(i_*\) with simple \(L_{i_*}\) zero and \(Q_{i_*}\ne0\) at \(\phi_0\). In a fixed sufficiently small neighborhood, its actual \(Q\) is bounded away from zero, its \(L_\phi\) has fixed nonzero sign and magnitude, and its \(L\) itself is small. These properties persist for the actual rows and \(Y(\phi,z)\) when \(s,|z|\) are small.

Choose any sufficiently large fixed \(K_0\). By shrinking the smaller near-pole angular neighborhood and the cutoff \(\epsilon_0\), for every target there one must have \(|\zeta_i|\ge K_0\). Indeed if \(|\zeta|\le K_0\), make \(|L|\) so small that \(|\zeta L|\) is at most half the positive lower bound on \(|Q|\), whereas (8) bounds \(|G|\le C_{K_0}e_i h\), as small as necessary. This is impossible. Thus the following two branches both start with a scaled normal magnitude bounded below by a fixed large constant. The slightly larger angular neighborhood is retained for the short changes of angle in the second branch.

### 6.1 Scaled height not too large

Take a sufficiently small fixed \(a_0>0\), and consider the branch
\[
                           K_0\le|\zeta_i|\le a_0 h/s .             \tag{10}
\]
This branch may be empty for some scales. By (8),
\[
               |G|\le C e_i[h^3/s+(1+|\zeta_i|)\gamma]
                                      \le C' e_i h\le C'\epsilon_0,
\]
where we used \(s\ge c_0h^2\), \(s\le C_0h\) and (10). The \(Q\) term is bounded away from zero and bounded above. It follows that the **actual** value \(L_s(Y)\) at this target has magnitude comparable to \(1/|\zeta_i|\), since \(|Q+\zeta_i L|\) is small. The correction term in the first line of (9), relative to this lower bound, is at most a constant times \(s(1+|\zeta_i|)|\zeta_i|\), bounded by \(C a_0^2h^2/s\le C'a_0^2\). Choose \(a_0\) small enough that the derivative has magnitude at least \(c/|\zeta_i|\) and the same sign as \(L_s(Y)\).

This estimate persists on a neighborhood \(|\zeta-\zeta_i|\le a_1|\zeta_i|\) at the **same angle**, with small fixed \(a_1>0\). The change of \(L_s(Y)\) over that interval is at most \(C s a_1|\zeta_i|\), which after multiplication by \(|\zeta_i|\) is \(O(a_1a_0^2h^2/s)\); similarly the derivative correction stays small. True \(z=s\zeta\) remains in the baseline smooth interval. Since \(\eta_i\le C e_i h\le C\epsilon_0\), choose \(\epsilon_0\) so the intermediate value theorem can find the root inside this neighborhood:
\[
                  |\zeta_*-\zeta_i|
                          \le C |\zeta_i|\eta_i .
\]
The root is regular in this coordinate. Its **physical height** error is bounded by
\[
\begin{split}
      s|\zeta_*-\zeta_i|
                &\le C e_i\bigl[h^3|\zeta_i|
                       +s\gamma|\zeta_i|(1+|\zeta_i|)\bigr]\\
                &\le C e_i\bigl[h^4/s+\gamma h^2/s+\gamma h\bigr]
                 \le C e_i\gamma ,                                \tag{11}
\end{split}
\]
using (10) and \(s\ge c_0h^2\). This is the key compensation: solving the scaled coordinate costs a factor \(|\zeta|\), but physical height multiplies by \(s\), and the chosen crossover at \(h/s\) is exactly enough to retain the margin-scale error. Thus (5) and (6) put the label within \(O(e_i\gamma)\) of an actual regular curve root.

### 6.2 Scaled height large: solve angle at fixed true height

For the remaining near-pole targets we have \(|\zeta_i|\ge K_0\) and
\[
                                  |\zeta_i|>a_0 h/s .
\]
Hold the true \(\zeta_i\) (hence the physical height \(z_i\)) fixed and use the second formula in (9), the first angular derivative of the normalized row. The \(L_\phi\) term has fixed nonzero magnitude and sign throughout the slightly larger angular neighborhood, with factor \(|\zeta_i|/(1+|\zeta_i|)\) close to one. The \(Q_\phi\) term is at most \(C/(1+|\zeta_i|)\); choosing \(K_0\) sufficiently large leaves a uniformly positive lower bound on the absolute normalized angular derivative.

By (8) and the large-\(\zeta\) threshold,
\[
                \frac{|G(\phi_i,\zeta_i)|}{1+|\zeta_i|}
                     \le C e_i[h^3/(s(1+|\zeta_i|))+\gamma]
                     \le C_{a_0} e_i\gamma .                         \tag{12}
\]
The intermediate value theorem now gives a nearby actual zero at the same \(\zeta_i\), changing only the angle by \(O(e_i\gamma)\). Since the original \(\phi_i\) is in the smaller neighborhood and \(e_i h\le\epsilon_0\), this change stays inside the larger one. This root has nonzero angular derivative. The baseline's uniformly Lipschitz angle dependence and (6) again give physical error \(O(e_i\gamma)\).

Combining §§5–6 yields the all-target statement promised after (9). In the near-pole branch the two regular solves meet at the common scale \(h/s\); no interval of unconstrained large scaled heights has been omitted. The true normal height is never divided by a small circular multiplier in the large-height branch.

## 7. One fixed bounded-format curve family and the first-moment endpoint

For each of the two **actual** adjusted rows (2), consider the zero set of (7) on the actual baseline surface (5), retaining regular zeros (either the angle or scaled-height partial derivative nonzero). The original reference circle angular coordinate has a fixed pair of rational half-angle charts. The baseline radius is a positive square root of a fixed-degree polynomial in the true height. Thus (7) is a semialgebraic equation of fixed format in a rational angular chart and the true height, with its one positive square root retained as an auxiliary variable; numerical coefficients, including \(1/s\), may vary, but degree and number of variables do not. The regular locus of either partial derivative is a fixed-format semialgebraic one-dimensional set. By uniformly bounded cell decomposition it can be covered by a fixed bounded number of parameter graphs and intervals, using angular or height key where appropriate, together with finitely many boundary singleton points. The corresponding physical graphs under (5) are bounded-format curve parametrizations.

All the regular roots constructed in §§5–6 belong to this fixed curve family. For every small-error near-circle label select one qualifying branch and parameter. Its original physical distance from the associated actual spherical curve point is \(O(e_i\gamma)\). Assign all such labels to their selected finite branches. The earlier bounded-format curve arbitrary-vector first-moment theorem now applies to **all original affine directions** on each part: the base score along each fixed-format semialgebraic curve has a bounded number of monotonicity intervals and bounded predicate complexity, and the true physical vector residual has mean \(O(\gamma)\) times that part's mean weight. With fixed threshold shares or square-root mean-mass allocation, the complete near-circle stock costs \(O(R)\). The original high-error and outside-point parts from §3 also cost \(O(R)\) by true diameter allocation. These parts partition the actual labels; no virtual curve point is selected as a strong net label.

This proves the original bare first-moment \(O(R)\) bound for the fixed six-circle-plus-one-outside genuine simple-pole reference perturbation family throughout (1).

## 8. Scope and the distinct remaining exception

This proof uses a genuine common simple pole of the reference two-multiplier ratio. The actual mixed rows must vanish on the **actual anchors** after adjustment, and the pole's numerator is nonzero for a multiplier having simple zero. These conditions are exactly those of the classified genuine-pole branch. It does not assert that an identically zero eliminant with cancelled pole and six offsets lying on an affine graph except one exceptional node is the same case: there the reference lifted zero set contains a graph plus a vertical line over that node, whose crossing can defeat either simple derivative bound. Nor does it close seven-circle reference families or arbitrary changing reference geometry.

The standing first-moment assumption, positive fixed reference circle/plane radii and fixed distinct reference nodes are essential to the uniform constants of this argument. Changing reference geometry toward another degeneracy remains a separate question.

## 9. Exact independent physical root controls

The replay uses the concrete six-circle pole offsets \(\zeta=1/t\) at six distinct fixed rational half-angle nodes \(t=-2,-1,-1/3,1/2,3/2,3\) on the equator, and the north pole as the outside reference point of lifted height zero. Reference mixed rows are \(\zeta(1-x)-y\) and \(\zeta y-(1+x-w)\); they have the characterized genuine simple pole at the equatorial angle zero. It independently row-reduces the normalized quadratic-plus-mixed reference evaluation matrix to rank seven, selecting original coefficient columns \(0,1,2,3,4,5,10\), and corrects the two exact rows on those columns for the actual seven real anchors of each bank. All correction coefficients are verified \(O(s)\), and all 28 actual anchored row values are exactly zero.

There are two actual \(S^3\) weighted banks with \(h=2^{-40},2^{-60}\), \(s=h^{3/2}\). Each contains the seven genuine actual anchors and three real near-circle target positions: a fixed angle away from the pole, a near-pole target at physical scaled height approximately \(z/h=1/1000\), and a more extreme near-pole target at height approximately \(z/h=1/20\). Their scaled heights increase without bound between banks: the latter two are approximately \(1048,52428\) in the first bank and \(1073741,53687091\) in the second. The actual target error budgets \(e_i h\) are below \(2\cdot10^{-6}\) for the smaller near-pole height and below \(0.002858\) for the more extreme one (downward-rounded values are recorded with an additional displayed precision unit). This is not a control involving only bounded scaled height or a target with trivially enormous physical error budget.

The actual weighted maximum-volume basis is exhaustively selected including all three target positions; it remains the seven real original anchors in both banks (240 exact volume tests, 140 Cramer bounds and 20 actual weighted reconstructions). Large individual target weights are included by exact symbolic copies of the weight-one anchors so that each genuine labeled stock multiset has mean \(e<8/7\).

For the actual adjusted rows the replay checks all 40 target/anchor original normalized residual inequalities. The exact baseline in this equatorial case uses the rational normal rotation parameter \(\alpha\), so its physical height and circular radius are \(2\alpha/(1+\alpha^2)\) and \((1-\alpha^2)/(1+\alpha^2)\); the ordinary rational half-angle parameter \(t\) controls its circular angle. Solve the second actual adjusted row first at fixed angle for the ordinary and smaller near-pole targets, and at fixed true height for the more extreme near-pole target. There are six exact sign-changing root brackets, six midpoint-order controls, and two required rational interval bisections (other brackets already narrower than the imposed physical-margin tolerance). The six constructed actual spherical curve root surrogates have exact physical errors bounded in units \(e_i\gamma\), with root uncertainty bounded by the corresponding final parameter-bracket widths and the fixed physical Lipschitz constants. No approximate floating root selection is used.

Across the two real physical banks 90 original separated affine tests give 900 exact physical margin checks. The full directional upper bound comes from the analytic derivative estimates, regular semialgebraic curve and threshold allocation above; the replay independently exercises both distinct parameter solves, true weighted rows, and especially the unbounded scaled-height branch.
