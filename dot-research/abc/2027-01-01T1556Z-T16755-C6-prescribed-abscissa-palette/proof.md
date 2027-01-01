# C6: Prescribed abscissae in the square-coefficient quadratic palette

This strengthens the auxiliary palette lemma in the crossed quadratic trajectory construction. It is obtained by a projective time inversion of a generalization of the explicit pair residual in the main monograph. The double-exponentially separated abscissae of the first constructive proof are not necessary.

**Theorem.** For any ordered distinct real abscissae x_0<...<x_{k−1}, there exist quadratic profiles
    H_b(d)=x_b² d²+B_b d+C_b
such that every pair is a strict lower-hull edge of (x_b,H_b(d)) at some positive d. The abscissae may be fixed before designing the profiles, with no spacing, sign, or nonzero condition. Rational abscissae permit rational coefficients and chosen times. A common positive scaling of the time variable permits all activations to be arbitrarily close to zero without changing the coefficient x_b².

Proof. Put W=max(1,x_{k−1}−x_0), δ=min(1,min_{a≠b}|x_a−x_b|), η=δ³/(100W). Choose K≥max(1,W²/η), and S≥max(2,2W²/η,K²/δ²). Let Q_b=S^(k−1−b), and first use the profiles
    h_b(t)=x_b²−K t/Q_b+(t/Q_b)².
For a<h take t=Q_h(x_h−x_a)²/K and remove the affine tangent of x² at x_a. The residual is
    r_b=(x_b−x_a)²−K t/Q_b+(t/Q_b)².
For b<h, 0<t/Q_b≤W²/(KS), so the magnitude of the last two terms combined is at most W²/S+(W²/(KS))²<η. In particular |r_a|<η. At b=h the first two terms cancel and r_h=(x_h−x_a)^4/K²≤η. At b>h, t/Q_b≥δ² S/K≥K, so the last two terms sum to a nonnegative number. The affine interpolant of the residuals at a,h has absolute value at most η+2η W/δ≤3η W/δ=3δ²/100 at any x_b. For any other b, the residual is at least δ²−η if b<h, or δ² if b>h. This is strictly larger than the interpolant. Hence a,h are strictly exposed at the chosen t.

Now invert positive time, d=1/t, and multiply each height by the same positive d². The resulting profiles are
    H_b(d)=x_b²d²−K d/Q_b+1/Q_b².
All strict chord inequalities persist exactly, establishing the stated coefficient form. Replacing H_b(d) by μ² H_b(d/μ) for μ>0 scales every activation d by μ while preserving the coefficient x_b². All displayed choices may be rational. For rational inputs of bounded bit complexity, the explicit geometric Q sequence controls coordinate size through O(k log S); no uniform small-bit claim beyond this formula is needed.

## Consequence for the crossed trajectory

The crossed construction only used h^X_a(s)=x_a²s²+B^X_a s+C^X_a and h^Y_b(t)=y_b²t²+B^Y_b t+C^Y_b, not the special negative linear coefficients expressed as R_b x_b². The cancellation of undesired quadratic terms in the other coordinate remains exact for this general form; the linear leakage changes but is still an affine term in the local abscissa. The L² macro separation coefficients are unaffected. Hence the crossed quadratic trajectory theorem holds for any prescribed pair of distinct abscissa sets {x_a},{y_b} with pairwise distinct sums X_ab=x_a+y_b (or after arbitrarily small relative rescaling for sum distinctness). The row activation bands centered at L+x_a and column bands centered at y_b can be positioned arbitrarily subject to those finite coordinate conditions; local pair time offsets can be independently shrunk to preserve strict separation.

This does not make arbitrary pair-time permutations realizable, nor prove small independence of the tetrahedral facets. The within-gate catalogue is still the structured family t=Q_h(x_h−x_a)²/K or its reciprocal. The consequence is that the earlier requirement of extremely separated gate abscissae can be removed altogether.

## Exact controls

The checker uses only rational BigInt arithmetic to set dyadic K,S with the stated inequalities, construct the inverted profiles and compare all pair-support determinants. Four prescribed rational abscissa banks include twelve equally spaced integers, nonuniform very close gaps, negative and positive mixed abscissae, and harmonic spacings. There are 127 pair supports and 1002 strict outsider signs.

Replay: node check.js > actual.json ; cmp actual.json control.json
