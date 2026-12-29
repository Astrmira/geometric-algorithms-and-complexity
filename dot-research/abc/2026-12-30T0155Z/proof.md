
# The two end regimes of common-anchor collapse

This note builds on the fixed weighted actual-anchor theorem and the joint halfspace mean-slab theorem. It gives a full linear upper bound even when four selected anchors collapse, provided their squared diameter is at most a fixed constant times the separation margin. It also improves the quantitative diameter-dependent bound in the intermediate collapse regime. It does **not** assert a linear upper bound in every intermediate regime.

## 1. A collapsed actual anchor controls the mean squared physical radius

For ten moving orthonormal quadratic restrictions on \(S^3\), with mean residual at most \(C\gamma\), choose actual weighted anchors \(a_1,\ldots,a_r\) by the previous maximum-volume construction, \(r\le4\). It gives for each label
\[
 V(x_i)=\sum_{j=1}^r\beta_{ij}V(a_j)+E_i,\qquad
 |\beta_{ij}|\le e_i/e(a_j)\le e_i,\qquad
 \|E_i\|\le C_0e_i\gamma,\quad
 e_i=1+\delta_i/\gamma.
\]
Their mean \(e_i\) is at most \(1+C\). Set \(a=a_1\) and \(D=\max_{j,l}|a_j-a_l|\). The quadratic restriction \(F_a(x)=\|x-a\|^2\) has a bounded coefficient norm uniformly in \(a\in S^3\). Each anchor satisfies \(0\le F_a(a_j)\le D^2\). Pairing the representation with \(F_a\) therefore gives the pointwise estimate
\[
        \|x_i-a\|^2
              \le \sum_{j}|\beta_{ij}|D^2+\|F_a\|\|E_i\|
              \le C_1 e_i(D^2+\gamma).
\]
In particular
\[
             \boxed{\frac1N\sum_i\|x_i-a\|^2
                        \le C_1(1+C)(D^2+\gamma).}                  \tag{1}
\]
This is a statement about the full stock (including arbitrarily high residual outliers), and does not require any sign condition on the interpolation coefficients. If \(r=0\), that case is handled by the two-flat argument in the weighted-anchor theorem and need not use the anchor radius.

## 2. Full linear endpoint when \(D^2=O(\gamma)\)

The main monograph's Theorem “Paired projections,” in chapters/11-paired.tex, establishes for separated affine tests on \(S^3\) that a stock of diameter \(\rho\) has net bound
\[
                     O\bigl((n/k)\ln(2+\rho^2/\gamma)\bigr).
\]
All test directions are allowed; no coefficient transversality restriction occurs. The same file's “Power margin in three dimensions” theorem gives the corresponding arbitrary-radius real-ball bound when the physical squared-power margin is fixed relative to the mean squared radius.

For clarity, the required mean squared radius consequence follows immediately from the diameter estimate, with no geometric conversion. Let
\[
 \rho_0=\max\left\{\sqrt\gamma,
                 \left(N^{-1}\sum_i\|x_i-a\|^2\right)^{1/2}\right\},
 \qquad \rho_j=2^j\rho_0 .
\]
Group the labels into the initial ball of radius \(\rho_0\) about \(a\), and successive radial layers with outer radii \(\rho_j\). Let \(p_j=N_j/N\) be the nonempty layer fractions. Then
\(\sum_j p_j 2^{2j}\le5\): for \(j\ge1\), \(2^{2j}\le4\|x_i-a\|^2/\rho_0^2\) on that layer, and the initial layer contributes at most one. Every layer has diameter at most \(2\rho_j\). Its net cost at assigned threshold \(k_j\) is
\[
        O\bigl((N_j/k_j)[1+j+\ln(2+\rho_0^2/\gamma)]\bigr).
\]
Allocate \(k_j\) proportionally to the square root of the mass times this bracket. Cauchy--Schwarz with the \(2^{2j}\) weights gives total cost
\[
                O\bigl(R[1+\ln(2+\rho_0^2/\gamma)]\bigr)
        = O_C\bigl(R[1+\ln(2+D^2/\gamma)]\bigr),                     \tag{2}
\]
where (1) was used. This is valid for unrestricted real coordinates, without assuming small coordinate spread.

In particular if the actual weighted-anchor diameter satisfies \(D^2\le C_2\gamma\) for a fixed \(C_2\), then \(\tau=O_{C,C_2}(R)\) for the full ten-equation first-moment separated-test problem. This permits the four anchors to collapse arbitrarily fast. It is crucial that the anchor radius is small relative to \(\sqrt\gamma\), not merely that it tends to zero in absolute coordinates.

## 3. Geometric interpretation by real balls, with no hidden direction restriction

The same end regime is equivalent to a familiar power-margin problem. Rotate \(a\) to the north pole. In its near hemisphere \(x_4\ge0\) use stereographic coordinates \(t=x_\perp/(1+x_4)\), then set \(t=\sqrt\gamma\,y\). Since
\[
           \|t\|^2=\frac{1-x_4}{1+x_4}\le\tfrac12\|x-a\|^2 ,
\]
(1) with \(D^2=O(\gamma)\) gives mean \(\|y\|^2=O(1)\) on the retained near hemisphere (when it has a constant fraction of the stock).

A separated affine spherical test \(u\cdot x_\perp+v x_4+b\) maps exactly to the sign of
\[
           \frac{v+b}{\gamma}+\frac{2u\cdot y}{\sqrt\gamma}
                                      +(b-v)\|y\|^2.                 \tag{3}
\]
The magnitude at every mapped sample is at least \(1\), because the original magnitude was at least \(\gamma\) and the positive stereographic denominator is \(1+\gamma\|y\|^2\). For a normalized nonconstant test on \(S^3\), \(|v|,|b|\le1\). If \(b=v\), (3) is an affine halfspace. Otherwise complete the square and divide by \(|b-v|\le2\), obtaining an open ball or the strict complementary side of a ball, with absolute squared-power margin at least \(1/2\). Empty/all-hit degeneracies are harmless. This statement has no lower bound on \(|b-v|\) or on tangential coefficients. The two-box proof underlying the monograph power-margin bound is sign symmetric in the height coefficient, so the same upper-bound argument works for complements (but the direct paired spherical proof in §2 is simpler).

The omitted far hemisphere has mass \(O_C(\gamma)\) by (1). If \(\gamma\le1/\ln(2R)\), its contribution at threshold \(k/2\) is at most \(O_C(R\gamma\ln(2R))=O_C(R)\) by the general VC net. If \(\gamma>1/\ln(2R)\), the monograph's unrestricted support-representative estimate \(O(\gamma^{-3/2})\) for separated affine tests on \(S^3\) is already \(O(R)\). Thus no mass of far high-residual outliers is silently ignored. This route is not needed for (2), but identifies the precise power-margin interpretation of the collapsed end regime.

Conversely, any finite real 3D point/ball-or-complement table with absolute squared-power margin at least one and mean \(\|y\|^2=O(1)\) lifts by \(t=\sigma y\) to separated spherical tests with margin \(\Omega(\sigma^2)\) and ten fixed independent quadratic restrictions of mean \(O(\sigma^2)\), by taking \(\sigma\) sufficiently small for the finite table. Use the six independent degree-two stereographic numerator modes, the three \(t_iL\) modes, and \(L^2\), where \(L=\|t\|^2\); these ten modes vanish to order at least two. Their span admits a fixed orthonormal basis. On \(\|t\|\le1\) each evaluation is \(O(\|t\|^2)\). The exact spherical affine numerator is \(\sigma^2 b+\sigma u\cdot t+cL\) for a ball-power polynomial \(u\cdot y+b+c\|y\|^2\), \(c=\pm1\); normalized coefficients stay bounded as \(\sigma\to0\). Thus the mean-concentrated spherical regime is consistent with the already established linear power-margin bound, rather than a source of a new lower counterexample.

## 4. A sharper upper bound for any nonzero anchor diameter

Now let \(r=4\), the anchors have three-dimensional affine span, and \(D>0\) may shrink. Use the diameter-\(D/4\) anchor partition and nearest-anchor assignment of the fixed-anchor theorem. Every nonempty component \(A\) has at most three anchors, and the pointwise local affine-factor argument gives
\[
        |L_A(x_i)|\le C_3(1+D^{-3})e_i\gamma
\]
for every unit affine normal \(L_A\) vanishing on its local affine span (this constant dominates the singleton and larger-component cases).

Because the four-anchor affine span has dimension three, there is a common global affine normal \(z=0\) vanishing all anchors; (2) of the weighted-anchor theorem gives \(|z_i|\le C_4e_i\gamma\). In each part \(P_A\), choose a unit spatial normal \(w\) to its local affine span that is also perpendicular to the global normal. This is possible since \(\dim\operatorname{aff}(A)\le2\) and the global normal already lies in its codimension-at-least-two normal space. Translate coordinates so the affine equations are \(z=0,w=0\); their constants may differ between parts.

Put \(\theta=(1+D^{-3})^{-1}\). In each part, under the invertible scaling \(w'=\theta w\) keeping all other coordinates, the two **orthogonal** affine residuals \(z,w'\) have local mean \(O(\bar e_A\gamma)\), where \(\bar e_A\) is the original part's mean weight. For normalized tests on the original coordinates, let \(u_w\) be the coefficient of \(w\). Split them into:
* \(|u_w|\le\theta\). In the scaled coordinates the coefficient of \(w'\) is at most one in magnitude, and the whole spatial coefficient norm is at most \(\sqrt2\). After normalization the separation margin is still at least \(\gamma/\sqrt2\). The two-mean-orthogonal-slab theorem therefore supplies a linear net for all such tests, of cost \(O((1+\bar e_A)N_A/k_A)\) in the part.
* \(|u_w|>\theta\). Return to the common global slab \(z=0\). The largest tangential coefficient is at least \(\theta\), so test ratio magnitudes occupy at most \(O(1+\ln(1/\theta))\) dyadic bands. The refined joint-halfspace band theorem supplies a net of size
\[
 O\left((1+\bar e_A)(N_A/k_A)
                 [1+\ln\ln(3+\ln(1/\theta))]\right).
\]

Use the union of these two nets per part. Assign absolute thresholds \(k_A\) proportionally to \(\sqrt{p_A(1+\bar e_A)}\). There are at most four parts and \(\sum p_A\bar e_A\le1+C\), so their total cost is
\[
              \boxed{\tau\le O_C\left(R
                       [1+\ln\ln(3+\ln(2+1/D))]\right).}           \tag{4}
\]
This is a triple-log dependence on the actual geometric diameter's reciprocal, sharper than the earlier single-log diameter dependence, even when \(\gamma\) is astronomically small. It remains an unbounded function as \(D\to0\), and is **not** a uniform linear bound for arbitrary collapse.

## 5. Exact remaining regime and combined estimate

Combining (2) and (4) with the existing general logarithm-of-logarithm first-moment bound in the main monograph yields the useful structural upper bound
\[
 \tau\le O_C\left(R\min\left\{
     1+\ln(2+D^2/\gamma),\
     1+\ln\ln(3+\ln(2+1/D)),\
     1+\ln\ln(3+R)
                         \right\}\right).                         \tag{5}
\]
For fewer than four anchors or a rank-deficient affine span there is already a full linear bound.

The four-anchor noncollapsed regime \(D\ge d_0>0\) and the collapsed-at-margin regime \(D=O(\sqrt\gamma)\) are both fully linear. Any remaining genuine counterexample to the linear endpoint must have
\[
                         D\longrightarrow0,\qquad
                         D^2/\gamma\longrightarrow\infty
\]
along a subsequence of weighted actual-anchor bases with three-dimensional affine span. In this intermediate regime neither the geometric anchor separation nor their mean squared stock radius relative to the margin is uniformly controlled. None of the displayed bounds removes both possible logarithmic losses simultaneously. This is the exact residual target, not a claim that arbitrary shrinking anchors have been solved.

The deductions use the fixed weighted-anchor theorem, the monograph's extant paired-projection (and optional physical power-margin) theorem, and the preceding new joint halfspace band argument. No additional general-position or numerical assumptions are made.

## 6. Exact collapsed-regime and physical-margin controls

Three independent rational \(S^3\) banks of twelve points each use the same exact maximum-volume weighted anchor reconstruction as the preceding weighted-anchor package: one has \(D^2/\gamma\) bounded, a second has the same tiny anchor geometry but \(\gamma=2^{-100}\) so the ratio is enormous, and a third contains a distinctly near triple plus fourth while all anchors approach the pole. The replay checks 1,485 exact basis volumes, 144 Cramer coefficient bounds, 36 actual weighted reconstruction and radius inequalities, 72 scaled local affine residual inequalities and 108 exact affine-test scaling identities. It computes the global/local normals by rational nullspace elimination and uses a rational scale \(D^4/(1+D^4)\), which has the same iterated-log order as the proof's \(D^3\) scale and is sufficient for the residual inequality. Each actual transformed score is identical and the scaled test normal stays bounded.

An independent physical-power bank has twenty rational 3D stock points with actual mean squared radius \(4633/720\) and 28 strict original ball/complement tests at squared-power margin at least one. Sixteen of the tests have enormous centers, with coordinates up to \(2^{400}\). The exact stereographic lift with \(\sigma=2^{-450}\) checks 560 literal power-to-spherical affine score identities and separation margins, 20 exact coordinate round trips, and all 200 evaluations of the ten second-or-higher-order numerator modes. This tests precisely the fixed-power-margin interpretation of the fully collapsed regime, while not asserting that the intermediate banks satisfy a fixed \(D^2/\gamma\) bound.
