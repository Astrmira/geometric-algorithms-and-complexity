
# A curved first-moment terminal regime for ten equations near a common line

This closes an additional genuinely collapsing regime by using the polynomial/curve mean-net theorem rather than forcing all sites near the individual anchors. The anchors may have diameter \(D\gg\sqrt\gamma\) while tending to zero. The sufficient condition is a bounded cubic interpolation of their transverse coordinates in a local stereographic chart; the stock then fits one bounded-format algebraic curve with pointwise error \(O(e_i\gamma)\), not merely mean-square error.

## 1. Hypotheses on the actual weighted anchors

Use the fixed weighted actual-anchor representation of the ten-moving-equation problem, with four chosen anchors and mean weights \(e_i=1+\delta_i/\gamma\) bounded. If fewer anchors or an affine span of dimension at most two occur, the earlier theorem gives linear nets directly.

Rotate one selected anchor to the north pole and use its near-pole stereographic coordinates \((t,Y)\in\mathbb R\times\mathbb R^2\), \(L=t^2+\|Y\|^2\), with spherical point
\[
                       x=\frac{(2t,2Y,1-L)}{1+L}.
\]
Choose the \(t\)-axis independently of the tests. Let the actual anchor coordinates be \((t_j,Y_j)\), \(j=1,\ldots,4\). Their physical diameter is denoted \(D\), and we address \(D\to0\); a fixed nonzero lower bound was already solved.

Assume the four-by-four matrix of their values \((1,t_j,L_j,t_j L_j)\) is invertible, and both transverse coordinate interpolants have the form
\[
               Y_j=A+B t_j+C L_j+E t_j L_j,                        \tag{1}
\]
with vector coefficients \(A,B,C,E\in\mathbb R^2\) of uniformly bounded norms, independent of \(D,\gamma,N\). Because the first anchor is the north pole, \(t_1=Y_1=L_1=0\), so \(A=0\). Under these hypotheses **all separated affine tests have a linear strong net \(O(R)\)**.

A concrete sufficient condition for (1) is:
\[
 |t_j|\le C_0D,\quad |t_j-t_l|\ge \kappa D\ (j\ne l),\quad
                            \|Y_j\|\le C_0 D^3,                    \tag{2}
\]
for fixed \(\kappa,C_0>0\). It permits cubic-scale transverse perturbations of a collapsing tangent line, with four distinct longitudinal anchors. To see this, rescale the interpolation matrix columns by \(1,D,D^2,D^3\) respectively. Since \(L_j=t_j^2+\|Y_j\|^2\), its normalized entries differ by \(O(D^4)\) from the Vandermonde matrix with rows \((1,T_j,T_j^2,T_j^3)\), \(T_j=t_j/D\). The bounded and separated \(T_j\)'s give a uniformly bounded inverse (Vandermonde determinant bounded away from zero by the product of six gaps). Consequently the interpolant coefficients in the normalized columns have norms \(O(D^3)\); undoing the scaling gives \(|A|=O(D^3),\ \|B\|=O(D^2),\ \|C\|=O(D),\ \|E\|=O(1)\). This proves (1). Our main hypothesis allows more general bounded interpolation coefficients, for example transverse positions with bounded linear/quadratic trends as well.

The result does not assert that arbitrary near-collinear anchors satisfy (1). A transverse perturbation much larger than \(D^3\) may give a diverging cubic coefficient, and coalescing longitudinal keys may make the normalized matrix singular.

## 2. Weighted residual equations in the original sphere

The main monograph's stereographic quadratic numerator basis (chapters/11-witnesses.tex) contains \(1,t,L,Y_1,Y_2,tL\), all divided by \((1+L)^2\), as actual quadratic restrictions on \(S^3\). Thus each of the two coordinate functions
\[
                   \frac{Y-Bt-CL-EtL}{(1+L)^2}
\]
is a fixed finite-coefficient linear combination of quadratic restrictions, vanishing at all four chosen anchor positions by (1). Bounded coefficients and norm equivalence in the fixed fourteen-dimensional quadratic restriction space imply a uniform coefficient-norm bound, including after the rotation of the sphere.

The weighted actual-anchor residual estimate therefore gives pointwise, on any fixed small near-pole chart \(|t|,\|Y\|\le r_0\),
\[
             \|Y-Bt-(C+Et)(t^2+\|Y\|^2)\|
                                     \le C_1 e_i\gamma .            \tag{3}
\]
We have used only boundedness of the chart denominator \((1+L)^2\) to clear it. No approximation such as replacing \(L\) by \(t^2\) is made in (3), and no relation between \(D^4\) and \(\gamma\) is needed.

## 3. An exact nearby bounded-format curve

For each fixed \(t\) in a sufficiently small interval \([-r_0,r_0]\), write
\[
  B_0(t)=Bt+(C+Et)t^2,\qquad P(t)=C+Et,
             \qquad \Phi_t(Y)=B_0(t)+P(t)\|Y\|^2 .
\]
The coefficients are uniformly bounded by hypothesis. Choose a radius \(R_0=K r_0\) with a fixed sufficiently large \(K\) depending on those coefficient bounds; then choose the fixed \(r_0>0\) sufficiently small. Uniformly in the interval, \(\Phi_t\) maps the closed two-dimensional ball of radius \(R_0\) into itself and is a contraction with Lipschitz constant at most \(1/2\):
\[
 \|B_0(t)\|\le C_2 r_0,\qquad
 \|P(t)\|R_0^2\le R_0/2,\qquad
 2\|P(t)\|R_0\le1/2 .
\]
The first bound is absorbed by choosing \(K\) large, and the two remaining bounds then hold by choosing \(r_0\) small. Thus there is a unique small fixed point \(Y_c(t)\).

At every stock point in the chosen near-pole chart, both its actual \(Y\) and \(Y_c(t)\) lie in that contraction ball. Subtracting (3) from the fixed-point identity gives
\[
                   \|Y-Y_c(t)\|\le 2C_1 e_i\gamma.                   \tag{4}
\]
The inverse stereographic map is uniformly Lipschitz on this fixed chart. The actual physical stock point is therefore within \(O(e_i\gamma)\) of the common spherical curve
\[
             x_c(t)=\frac{(2t,2Y_c(t),1-t^2-\|Y_c(t)\|^2)}
                               {1+t^2+\|Y_c(t)\|^2}.                \tag{5}
\]
This is a pointwise physical error bound controlled by the original first-moment weights, not a square-root-thickness estimate.

Here the common curve really has a fixed algebraic format. Let \(s=\|Y_c(t)\|^2\), and write \(a(t)=\|B_0(t)\|^2\), \(b(t)=2B_0(t)\cdot P(t)\), \(c(t)=\|P(t)\|^2\). Then
\[
          c(t)s^2+(b(t)-1)s+a(t)=0,\qquad
          s=\frac{2a(t)}
           {1-b(t)+\sqrt{(1-b(t))^2-4c(t)a(t)}} .                   \tag{6}
\]
For sufficiently small fixed \(r_0\) the discriminant is uniformly positive and the denominator is bounded away from zero, since \(B_0(t)=O(r_0)\) and \(P(t)\) is bounded. Formula (6) includes the case \(c(t)=0\), and zero numerator causes no singularity. The small-root branch is the unique fixed point already proved. Thus \(Y_c=B_0+P s\) is rational in \(t\) and the square root of a bounded-degree positive polynomial.

Any affine score along (5) is an algebraic function of the same form, with fixed bounded degree of its defining numerator/denominator expressions, and no pole on the interval. Its derivative likewise reduces to rational functions in \(t\) and that square root. The zeros of a non-identically-zero such algebraic derivative have a bounded count on this interval, by polynomial elimination; to handle the case where elimination gives an identically zero polynomial, split first at the finitely many denominator or coefficient zeros, then on each component the sign branch is either identically zero or never zero. Equivalently one may use the standard bounded-format semialgebraic monotonicity decomposition. Hence every affine score on this single curve has a uniformly bounded number of monotonicity intervals. Its trace class after adding vector residuals has finite VC dimension directly, because it is a fixed-dimensional halfspace predicate on the feature vector consisting of \(x_c(t)\), the residual vector, and an optional key-interval restriction.

## 4. Near stock and far stock

The fixed weighted-anchor product estimate gives
\[
                      \prod_{j=1}^4\|x_i-a_j\|
                                      \le C_3 e_i\gamma.
\]
For sufficiently small \(D\), all anchors lie in an arbitrarily small neighborhood of the north pole. A point outside the chosen fixed near-pole chart is at some fixed positive physical distance from every anchor. It follows that \(e_i\gamma\) is bounded below there by a positive constant. The fraction of such far points is \(O_C(\gamma)\), since the mean \(e_i\) is bounded. These far points cannot be ignored merely because they are few: allocate half the desired absolute threshold \(k\) to them. The ordinary fixed-VC net on that far stock costs \(O(R\gamma\ln(2R))=O(R)\) if \(\gamma\le1/\ln(2R)\). If \(\gamma\) is larger, the main monograph's general separated support-representative bound \(O(\gamma^{-3/2})\) is already \(O(R)\) on the whole stock. This covers all possible margins.

On the near-pole points, (4)–(5) give a bounded-format one-parameter curve with mean \(O(\gamma)\) physical deviation, since the mean of the \(e_i\)'s is bounded and for sufficiently small \(\gamma\) the near-pole fraction is bounded below. More directly, the product of its fraction and its local mean error budget in units of \(\gamma\) is bounded by the global mean weight; the curve mean-net theorem's allocation costs only linearly in that budget. Use the previously proved polynomial/semialgebraic-key first-moment theorem on this curve, with the other half of the absolute hit threshold. Its linear net hits every heavy original trace on these near-pole labels. All query coefficient directions are allowed.

The two nets together give \(O(R)\), as claimed. If \(D\) is not sufficiently small for this fixed chart and coefficient condition, the preceding fixed-noncollapsed-anchor theorem already applies with the corresponding fixed positive diameter lower bound.

## 5. Exact remaining issue

This proves a genuine arc-like intermediate case even when \(D/\sqrt\gamma\to\infty\): four longitudinally separated actual anchors with transverse deviations at cubic scale \(O(D^3)\), or more generally bounded interpolation coefficients in \((1,t,L,tL)\), force a fixed-format curve approximating the entire stock to its first-moment separation budget.

The method does not show that arbitrary weighted-anchor degenerations admit such a chart. In particular transverse displacements may be \(o(D)\) but still arbitrarily larger than \(D^3\), giving unbounded interpolation coefficient(s); longitudinal keys may coalesce; and the actual small chart may require anisotropic choices whose coefficients are not bounded. In those regimes (3) cannot be claimed with a uniform \(O(e_i\gamma)\) error using this proof. The fully unrestricted ten-equation first-moment endpoint remains open.

## 6. Independent exact physical control

The companion BigInt rational replay creates two actual spherical stocks using the stereographic scales (D_0=2^{-8},2^{-16}) (their physical anchor diameters are comparable to (D_0)), absolute margin budget (gamma=D_0^4), and four anchors
[
 t_j=jD_0/3,qquad Y_j=(t_j^3/2,t_j^3/3),qquad 0le jle3.
]
Additional labels include independent transverse perturbations of size \(O(\gamma)\) at anchor keys and three distinct midpoint keys. The projection onto the actual four-dimensional quadratic-evaluation space is performed with exact rational Gram solves; the weight used in the replay is the one-norm of the orthogonal residual divided by \(\gamma\), plus one, which is an equivalent stronger fixed-coordinate norm budget. Both stocks have verified mean weight below 4, and the selected maximum-volume basis is the original four anchors in both cases. The interpolation coefficients have magnitude below 2 and the minimum key separation is \(D_0/3\). The margin is much smaller than the squared anchor diameter.

Each midpoint curve evaluation is certified by exact sign brackets for the small scalar root in (6), on a fixed interval with derivative at most \(-1/2\). The computed physical surrogate is itself exactly spherical, and differs from the true low-format curve by an error bounded by the final bracket width times a fixed Lipschitz constant. We check the literal reconstructed score residual and physical deviation inequalities, not a floating plot.

Replay totals: 22 labels, 660 volume comparisons, 88 Cramer bounds, 22 weighted reconstruction inequalities, 22 exact numerator-residual checks, 22 contraction/monotonicity checks, 1,144 bisections, 22 root brackets and 22 actual squared physical deviation bounds. The two reported mean weights are, rounded downward to six decimal places for display only, 3.052031 and 3.046846. The maximum squared physical surrogate error divided by squared weight budget is below 0.113 in each bank. All verification uses exact rational comparisons. This independently exercises the mechanism in a genuinely collapsing intermediate scale; it is not a proof by numerical limiting behavior.

