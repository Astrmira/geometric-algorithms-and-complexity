# Affine-multiplier terminal and removing the projected-ruled branch of the main seven-equation proof

This complements the preceding coarsened corrected-cubic theorem by handling the terminal in which the cubic coefficient can be arbitrarily small, using domination of the physical key by the affine multiplier. It also shows how the terminal projection/ruled-line step in the main seven-equation proof can be bypassed: the same first-order escape argument already supplies either this direct terminal or the nonzero-cubic terminal, if the projection cutoff is replaced by a sufficiently strong smallness test. Thus the previous \(O(E)\) offset bins from the projected-ruled terminal are unnecessary. The earlier variable slab/regular graph stages of that proof are separate and are not claimed resolved here.

## 1. A direct affine-multiplier controlled model

Use the same bounded physical chart, \(h=\sqrt\gamma\), key \(t\), transverse coordinate \(Y\), and lift \(L=t^2+\|Y\|^2\). Let the actual labels obey
\[
\begin{split}
  \|Y_i\|&\le\epsilon h,\quad \|P(t_i)\|\ge c_P |t_i|,\\
  |A_2(t_i)+ d t_i^3+P(t_i)\cdot Y_i|
                  &\le C_0 e_i h^3+\epsilon h^2\|P(t_i)\|,
\end{split}                                                     \tag{1}
\]
where \(P\) is an affine two-vector, \(A_2\) quadratic, all coefficients bounded, \(c_P>0\) fixed, and \(d\) arbitrary bounded, including zero. The errors \(e_i\ge1\) have bounded first mean. \(P\) may have both coefficients small; only its literal pointwise lower bound in (1) is needed. Use the original main score argument omitting the transverse squares, losing \(O(\epsilon^2 h^2)\) of the actual margin.

**Theorem.** This model has a common \(O(R[1+\alpha(R)])\) bare-first-moment all-direction strong net. It has pointwise cost \(O((1+\ln E)R[1+\alpha(R)])\) on a layer \(e_i\le E\). No \(d\)-lower-bound, nonzero cubic term, or true-line projection is used.

First assign labels with \(|t_i|\le K_0 E h\) to a diameter part. Its actual physical diameter is \(O(E h)\) using the bounded physical chart and its \(\epsilon h\) transverse coordinates, so its margin-separated net payment is \(O((n/k')[1+\ln E])\). In the other part all labels have
\[
                            \|P(t_i)\|> c_P K_0 E h .          \tag{2}
\]
Work on this actual restricted stock, so any guards or replacements also satisfy (2).

Use the same marked-interval colors, parity tiles of length at least \(h\) (or the coarsened \(K E h\) tiles of the preceding proof), endpoint replacement and separated score perturbations of main 11-seven.tex. Give each tile its actual physical diameter net; coarsened tiles cost at most \(O((n/k')[1+\ln E])\). For an alleged five-private alternation in distinct tiles, express \(P=R_i v_i+R_j v_j\) and define \(M,V,D\) exactly as there:
\[
    M=|R_i|+|R_j|,\quad V=-R_iS_i-R_jS_j,\quad
    D=A_2+dt^3-\sum_{l=i,j}R_l(a_l+b_lt+c_lt^2).
\]
The original sign and guard argument gives alternating \(V\)-signs and magnitude at least \(c h^2 M\). Because \(v_i,v_j\) are bounded, (2) gives \(M\ge c_1 K_0 E h\) at every selected label. The true model residual gives
\[
                         |D-V|\le C_0 E h^3+C'\epsilon h^2M .
\]
Choose small \(\epsilon\) as usual. The fourth divided difference of the actual cubic \(D\) is zero, even if its leading coefficient is zero. Align the five alternating signed weights with the literal alternating \(V\)-signs and absorb the \(M\)-proportional residual. As in the preceding corrected-cubic high-slope proof this implies \(\sum w M\le C_2 E h W\), for positive absolute weights \(w\) and their sum \(W\). But every label has \(M\ge c_1 K_0 E h\), so taking \(K_0\) sufficiently large contradicts it. No slope lower bound and no third-derivative argument is needed.

The main ordered counting cost variant therefore gives \(O((1+\ln E)R[1+\alpha(R)])\) on this far-key part. The diameter part has smaller payment. Apply the same first-moment dyadic square-root allocation \(k_j/k\propto\sqrt{p_j(1+j)}\) with \(\sum p_j2^j=O(1)\), as in the coarsened corrected-cubic theorem, to obtain the stated bare first-moment bound. If the affine multiplier vanishes at a key, that label is either in the diameter part or is excluded by (2); the finite score-color perturbation steps do not assume global nonvanishing.

## 2. Replacement of the terminal ruled projection in main 11-seven.tex

Here we use the precise scaled escape argument already proved in main chapter 11 (the coordinates, equations and scale facts stated in its 11-seven.tex, following 11-ranks.tex). The replacement concerns the **terminal** after the twelve-monomial stage has reduced to \(u\ll h\) in that argument. It does not alter the earlier regular-triple graph or variable slab estimates.

At an escaping point of the same real-closed-field compactness construction, the established transverse correction gives a bounded physical chart with \(t\asymp s>0\), \(y=O(u)\), \(z=O(v)\), \(u\ll h\ll s\), and
\[
       u|z|,\ |z|^2\ll h s^2,\qquad E h^3=\rho h\ll s^3,
                           \quad\rho=E h^2.
\]
The main proof constructs an original unit bounded-coefficient row
\[
       F=A_2(t)+dt(t^2+\|Y\|^2)+P(t)\cdot Y,\qquad
                            |F|\le C E h^3.                   \tag{3}
\]
Its distinct scale classes for \(1,t,t^2,t^3\) give the main monomial estimates
\[
       |A_2(t)\text{ monomials}|,\ |d t^3|
                                  =O(E h^3+\|P(t)\|u)
\]
after the same absorption of \(O(|d|s u^2)\). In particular \(P\not\equiv0\), and when \(d\) is infinitesimal the main argument proves \(\|P(t)\|\gtrsim s\). We retain these existing facts; the following is a refinement only of the terminal's choice of geometric piece.

### 2.1 Infinitesimal cubic coefficient

The main lower \(\|P(t)\|\gtrsim s\asymp |t|\) is precisely the first-row multiplier condition in (1), with strict slack after reducing a fixed positive constant. Also
\[
           |dt|\|Y\|^2 /(\|P(t)\|h^2)\ll1,
\]
because the multiplier is at least constant times \(s\), \(t=O(s)\), and \(u\ll h\). Thus (3) directly gives (1) with \(G=0\), rather than projecting \(L\) to \(t^2\) and then moving the normal coordinate onto a ruled line. The condition \(\|P(t)\|\ge c_P |t|\) is a definable strict-bound piece on the chart; it does not require the affine coefficient norm of \(P\) bounded away from zero. The latter stronger statement would not follow merely from the main scale comparison (for example an infinitesimal constant coefficient can dominate the infinitesimal key scale). The direct fourth-divided-difference terminal of §1 is the appropriate replacement.

### 2.2 Noninfinitesimal cubic coefficient: strengthen the projection cutoff

Now \(|d|\gtrsim1\), and the established scale estimates give \(s^3\lesssim\|P(t)\|u\). If \(s u^2=O(E h^3)\), omit the transverse term \(dt\|Y\|^2\) into the actual \(O(E h^3)\) error in (3). This is the corrected-cubic model with \(G=0\), and the preceding coarsened-tile theorem applies.

Otherwise choose a sufficiently large fixed constant \(K_*\). If
\[
                          \|P(t)\|\ge K_* s u^2/h^2,
\]
then
\[
                       |dt|\|Y\|^2\le\epsilon h^2\|P(t)\|
\]
by taking \(K_*\) large relative to the fixed bounds and the desired small \(\epsilon\). Again (3) gives the coarsened corrected-cubic model with \(G=0\); no binning of the projected normal offset is needed. This strengthens the old condition for taking its ruled projection branch by a fixed multiplicative cutoff, moving the former constant-size uncertainty range into the following already valid small-root correction branch.

For the remaining case \(\|P(t)\|<K_* s u^2/h^2\), use exactly the main small-root correction; the change of cutoff from a fixed O-constant to a larger fixed O-constant preserves all its infinitesimal strict inequalities. To recall the crucial steps: write \(P=(p,q)\) in the main transverse coordinates. Its \(z\) term satisfies
\[
              |qz|\lesssim K_*(s u^2/h^2)|z|
                                  \ll s^3u/h\ll s^3
\]
by \(u|z|\ll h s^2\) and \(u\ll h\). The distinct monomial separation and (3) then give \(|p|u\gtrsim s^3\), \(su/|p|=O(u^2/s^2)\ll1\) and \(B_0=A_2+dt^3=O(|p|u)\). Define the same actual small root on the bounded-format open interval of its strict discriminant and derivative bounds:
\[
                f=\frac{-2B_0}{p+\operatorname{sign}(p)
                                     \sqrt{p^2-4dtB_0}},
                            \qquad B_0+pf+dtf^2=0 .
\]
The main derivatives remain valid: \(f=O(u)\), \(f^{(j)}=O(u/s^j)\) for \(j\le3\), by differentiating the true root equation with \(|p+2dtf|\asymp |p|\), the same separated derivative bounds on its coefficients, and \(su/|p|\ll1\). Consequently \(G=dtf^2\) obeys \(|G'|=O(u^2)\ll h^2\) and \(|G'''|=O(u^2/s^2)\ll1\). Subtraction of the root equation and the identical main remainder estimates leave
\[
                |A_2+dt^3+P\cdot Y+G|
                        \le C'E h^3+\epsilon h^2\|P\|
\]
with strict slack at the escaping conjugate. The fixed increase in \(K_*\) is harmless in every preceding \(\ll\) inequality. This is precisely the coarsened corrected-cubic model with nonzero \(d\), now handled without the E residual bins.

Together these branches replace the **terminal** projected-ruled path by two true models: the dominant affine multiplier of §1 and the nonzero-cubic coarsened-tile theorem. The same first-order compactness cover argument of the original proof can be run with these terminal allowed pieces (defined by the same polynomial/semialgebraic row and strict derivative/chart conditions), with scalar model parameter \(E\) permitted. An escaping terminal point belongs to one of these pieces by the arguments above. Their required cost is \(O((1+\ln E)R[1+\alpha(R)])\), rather than the former terminal \(O(E)\) signed normal-offset bins. The earlier regular-graph/variable slab branches enter before the condition \(u\ll h\) and have not been treated by this replacement. A full original seven-equation endpoint claim still requires their bare-first-moment control.

## 3. Independent actual dominant-multiplier controls

The exact rational replay uses two physical stereographic \(S^3\) banks with \(h=2^{-40},2^{-80}\), \(E=2^{10},2^{20}\), exactly \(d=0\), \(A_2=0\), \(P(t)=(t,0)\) and deliberately unbinned original residual \(t\,y\) of magnitude up to \(E h^3\). The true transverse bounds and the multiplier's exact key domination are checked. In each bank six additional small-key actual sphere sites have literal \(O(E h)\) physical diameter to the chart reference point, verifying the near-part criterion even where the multiplier is small. The far part has 27 labels in nine actual separated coarse tiles; its physical candidate scores are genuine original affine sphere tests with checked exact margin and sign after the small transverse-squared omission.

Across the two far banks there are 6,240 candidate actual witnesses and 168,480 literal physical margin/sign checks. The replay retains distinct mask/slope witnesses of the common determinant color, verifies 87,808 exact distinct-slope pair alternation checks across ordered physical tiles, and finds maximum sampled private alternating run length two. Both far-bank true physical tile diameter bounds are checked. These finite tests exercise the \(d=0\) direct terminal (not the already covered \(d\ne0\) cubic model) and the separate small-key diameter part. The fourth-divided-difference proof and the original main escape reduction above supply the general result.