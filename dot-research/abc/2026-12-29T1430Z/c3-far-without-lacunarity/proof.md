# C1/C3: far-dominant integrated bound without any axial lacunarity; necessary near-rich traces across a whole polynomial window

## Scope and statement

This result removes the axial *multiplicative lacunarity* hypothesis for the entire far-dominant component of the corrected boundary/far decomposition. It retains a one-coordinate logarithmic span-to-minimum-positive-difference bound, and imposes no numerical precision or span assumption on the other coordinate.

Let \(P=\{(X_i,Y_i):1\le i\le N\}\) be a finite labeled planar stock. Write
\[
      \Delta_X=\frac{\max X_i-\min X_i}
                    {\min\{|X_i-X_j|: X_i\ne X_j\}},
       \qquad \ln\max(1,\Delta_X)\le N^C,                  \tag{1}
\]
where the ratio is one if there is only one distinct first coordinate. The \(X_i\)'s may be arbitrarily densely and nonuniformly spaced subject to (1); no multiplicative gap hypothesis is made. The \(Y_i\)'s are arbitrary real coordinates and may have arbitrary multiplicity and spread. Consider tests
\[
                        f(X)+g(Y)<0                       \tag{2}
\]
with real polynomials of degree at most a fixed \(b\), or with bounded-degree rational functions whose denominators on the respective fixed charts lie in \([1,C_0]\) after positive rescaling. Physical balls on a circular cylinder fall in this class directly (axial quadratic and the bounded-positive-denominator stereographic angular expression).

We define an exact query-dependent bounded-piece decomposition, described below. It has elementary pieces, far-dominant pieces, and a remaining near-cancellation band. The elementary pieces include a bounded number of exceptional coordinate rows or columns and rectangles. The far pieces have a fixed multiplicative safety gap between the *actual axial magnitude* \(|f(X)|\) and the angular factor-product magnitude. These names do not refer to absolute Euclidean margin; an actual ball's power may be numerically tiny even when its relative magnitude dominance is arbitrarily large.

For each threshold \(r\), let \(\mathcal F_\delta(r)\) be the family of original *traces* of size at least \(r\) which have **some witness** (2) for which at least a fixed fraction \(\delta>0\) of its true hits are elementary or far-dominant. We prove
\[
     \boxed{\displaystyle
       \sum_{r=1}^{N}\tau(\mathcal F_\delta(r),P)
                    =O_{b,C_0,C,\delta}\!
                \left(\frac{N(\ln(2N))^2}
                            {(\ln\ln(3N))^{1/64}}\right).}       \tag{3}
\]
The bound concerns hitting the entire original traces, even if some selected labels lie outside the marks used to certify their membership in this family. The witnesses and qualifying components may change with the threshold. It holds with arbitrary original angular precision, without requiring any bound on how many angular slopes, roots, or direction bands occur. It does not handle traces for which every witness has its mass primarily in the near band.

In contrast to our preceding one-axis far theorem, the proof does not approximate the axial polynomial by a monomial in a fixed shifted coordinate. Instead it uses the **actual value** \(|f(X_i)|\). The key new observation is that one may delete only the bounded number of coordinate rows nearest the real parts of the axial numerator's roots. On the other labels this suffices to control all ratios of actual axial magnitudes by a polynomial in \(\Delta_X\), regardless of the polynomial's coefficients, root separations, or proximity to a complex root. This allows the angular gap-compression lemma to work on the whole stock even with non-lacunary \(X\).

Equation (3) uses the interval-clipped version of the integrated separable theorem from main `paper/geometric-transversals/chapters/12-separation.tex`, with bounded-degree polynomial or bounded-positive-denominator rational summands. This is exactly the domain adaptation recorded in Section 4 of our earlier angular-gap-compression note: start with the given product interval, split into monotone products and full/empty sections, and keep those actual product-domain restrictions throughout the algebraic comparisons and contained fine-cell estimates. The adaptation uses arbitrary endpoints and does not assume fatness or use any sublogarithmic bound for skinny right triangles. For the present theorem the transformed axial summand is the original \(f\) and the angular summand is a signed single fixed-degree polynomial in the compressed ordinate. We keep this dependence explicit; the fixed-degree clipping argument rather than a per-threshold triangle theorem is what is needed. No new assertion for all range families or for nonseparable tests is made.

## 1. Remove a bounded number of axial rows and bound the actual magnitude ratio

If there is one distinct axial coordinate, all original tests reduce to bounded unions of intervals in the angular order, so linear nets suffice. Otherwise write \(D=\max X_i-\min X_i>0\), \(\epsilon_X=\min_{X_i\ne X_j}|X_i-X_j|>0\), so \(\Delta_X=D/\epsilon_X\).

For a nonzero axial polynomial \(p(X)=A\prod_{j=1}^{d}(X-z_j)\), write \(r_j=\Re z_j\), \(h_j=|\Im z_j|\). For every root's real part choose one nearest distinct sample coordinate \(x_j^*\) (ties arbitrary), and set aside that entire row of labels. This removes at most \(b\) distinct rows. If \(f=p/q\) with the positive bounded denominator, use the roots of its numerator in precisely the same way. The numerator zero case is univariate and elementary. Constant nonzero numerator has no roots to remove.

For any retained axial coordinate \(x\) and any real part \(r_j\), nearest-coordinate minimality gives
\[
          |x-r_j|\ge |x_j^*-r_j|,\qquad
          \epsilon_X\le |x-x_j^*|\le2|x-r_j|.
\]
Thus \(|x-r_j|\ge\epsilon_X/2\), independently of where \(r_j\) lies (it may be far outside the data). For any two retained coordinates \(x,y\),
\[
    |x-r_j|\le |y-r_j|+D\le(1+2\Delta_X)|y-r_j|.
\]
The same ratio bound holds for complex-root distances, since adding the same squared imaginary part to both squares cannot enlarge a ratio bounded below by one. Multiplying over the numerator roots yields the uniform ratio bound
\[
         \boxed{\displaystyle
          \frac{|f(x)|}{|f(y)|}\le
                C_0(1+2\Delta_X)^b=:U_f.}                 \tag{4}
\]
All retained values are nonzero. For a polynomial the factor \(C_0\) may be omitted. The denominator comparison uses only its prescribed chart bound, not root estimates or a derivative hypothesis. This proof includes real, nonreal and repeated roots; the actual values can individually be extraordinarily small, but their ratio after these row deletions is controlled. There is no assumption that \(x,y\) are in one monotonicity interval.

These deleted rows depend on the query. Their exceptional cost is still \(O(N/r)\) when they supply a fixed positive fraction of hits: a test on any given axial row is a bounded union of intervals in the angular label order (clear its positive denominator), and there are only \(b\) exceptional rows per query. Put rank-stride interval nets at the appropriate absolute row depth on every row, summing the actual row populations once. If this depth is less than one, the trivial whole-stock cap obeys the same asymptotic bound. Repeated rows cause no difficulty.

To ensure that later transformed subtraces do not accidentally hit removed rows, split the remaining axial sign domains at the removed coordinates. There are only boundedly many intervals, on each of which the sign of \(f\) at retained labels is fixed. A real numerator root supplies just one extra cut. Thus the domain restriction is literally an interval excluding all removed rows; it is not just a condition on the marked labels.

## 2. Angular factorization, and using the actual axial magnitude in the far comparison

For the angular numerator \(G(Y)=B_0\prod_{j=1}^{d'}(Y-\zeta_j)\) of \(g\), choose a nearest real part \(s\) among its complex roots. On each side of \(s\) write \(d_Y=|Y-s|\). Set \(\rho_j=\max(|s-\Re\zeta_j|,|\Im\zeta_j|)\). The nearest-root property gives, for each factor,
\[
           \tfrac12\max(d_Y,\rho_j)
                     \le |Y-\zeta_j|
                     \le 3\max(d_Y,\rho_j).                \tag{5}
\]
Indeed \(d_Y\le|Y-\Re\zeta_j|\), and the distance between the two real parts is at most \(2|Y-\Re\zeta_j|\). The upper side is the triangle inequality. The same argument treats conjugate pairs and repeated roots. Split the line into nearest-root intervals, sides of \(s\), intervals cut at the finitely many values \(d_Y=\rho_j\), and constant-sign intervals. For each such angular domain \(J\),
\[
             \alpha\, B\,d_Y^{\,e}
                     \le |g(Y)|\le\beta\,B\,d_Y^{\,e},\qquad
             e\in\{0,\ldots,b\},\quad B>0,                 \tag{6}
\]
where \(\alpha,\beta>0\) depend only on \(b,C_0\), and \(B\) is fixed on that component. The denominator bound of \(g\) merely changes these constants. The query-specific columns with \(Y=s\) are elementary, by the same interval-net argument on columns (here the univariate axial threshold), and the constant numerator case uses \(e=0\).

Consider each product \(I\times J\) of a retained axial sign interval and such an angular component. Equal signs either accept or reject the entire product (elementary). For opposite signs put
\[
                         Q_i=\frac{|f(X_i)|}{B d_Y^{\,e}}.
\]
Choose a common safety constant \(D_0>\max(\beta,1/\alpha)\), and a wider far constant \(D_1=8^bD_0\). If \(f<0,g>0\), actual membership is guaranteed by \(Q_i>D_0\) and a sufficient **far** mark has \(Q_i>D_1\). If \(f>0,g<0\), actual membership is guaranteed by \(Q_i<D_0^{-1}\) and a sufficient far mark has \(Q_i<D_1^{-1}\). These comparisons are one-sided sufficient tests, not asserted to characterize all hits. The remaining actual hits of an opposite-sign product are the near-cancellation marks for this decomposition. When \(e=0\), the safe far comparison is univariate \(|f(X)|\) versus a constant, so the accepted far pieces in that case are unions of a bounded number of rectangles within \(I\times J\). The actual non-far hits remain classified near if appropriate.

For \(e>0\) define widths on the retained labels by
\[
 w_i=\begin{cases}
       (|f(X_i)|/(D_0B))^{1/e}, & f<0,g>0,\\
       (D_0|f(X_i)|/B)^{1/e}, & f>0,g<0.
     \end{cases}                                         \tag{7}
\]
The width formulas use the actual axial magnitude, not a dominant monomial or an assumed origin. In the first case \(d_Y<w_i\) is safe membership and every far mark has \(d_Y<w_i/8\). In the second case \(d_Y>w_i\) is safe and every far mark has \(d_Y>8w_i\). By (4), the ratio of largest to smallest \(w_i\) over retained labels is at most \(U_f^{1/e}\le U_f\).

This is the crucial difference from the earlier one-axis-lacunary proof. No requirement that \(|f(X)|\) has one dominant monomial on a large interval remains, and no query-dependent transformation of the first coordinate is needed.

## 3. Compress the angle coordinate once for all queries and use contained polynomial-sum traces

Apply the angular gap compression of the preceding note, Section 1, with a **fixed stock parameter**
\[
                           U=C_0(1+2\Delta_X)^b.
\]
It sorts distinct adjacent angular gap sizes, caps every consecutive size ratio at \(T=3200NU\), reinstalls their compressed lengths in the original order, then normalizes span to one. The resulting single angular coordinate list \(Y'_i\) preserves exact label rank order and has
\[
                        \ln\Delta_{Y'}=O(N\ln(NU))
                                      =O_{b,C_0}(N(N^C+\ln N)).
                        \tag{8}
\]
No original bound on angular gap spread or the real part's query-dependent offset is used.

For a far-dominant component and its width list (7), assign arbitrary widths within the same min/max interval to the deleted labels if necessary (these labels are excluded by the axial domains anyway). Apply the compression lemma to obtain one \(\lambda>0\) and one compressed angular root \(s'\) for that component. Recall its exact alternative for \(d_i=|Y_i-s|\), \(\bar d_i=|Y'_i-s'|/\lambda\):
\[
       d_i,\bar d_i\ge4w_{\max}\quad\text{or}\quad
                           |d_i-\bar d_i|\le w_{\min}/100.
\]
The root-side sign of \(Y_i-s\) is preserved in the compressed stock by mapping \(s\) into the same coordinate gap, or outside the same extreme, and angle interval \(J\) has an exact transported interval \(J'\) on the label order. It follows from the strict safety margins in (7) that:
\[
\begin{array}{ll}
 f<0,\ g>0 : & d_i<w_i/8
              \ \Rightarrow\ |Y'_i-s'|<\lambda w_i/2
              \ \Rightarrow\ d_i<w_i,\\[2mm]
 f>0,\ g<0 : & d_i>8w_i
              \ \Rightarrow\ |Y'_i-s'|>2\lambda w_i
              \ \Rightarrow\ d_i>w_i .
\end{array}                                               \tag{9}
\]
All original axial sign and domain restrictions \(I\) (including the removed rows) remain unchanged. Within the corresponding product \(I\times J'\) and root side, these transformed comparisons are exactly
\[
\begin{array}{ll}
 f<0,\ g>0 :
     & f(X)+D_0 B(2/\lambda)^e\,|Y'-s'|^e<0,\\[1mm]
 f>0,\ g<0 :
     & f(X)-\dfrac{B}{D_0(2\lambda)^e}\,|Y'-s'|^e<0 .
\end{array}                                               \tag{10}
\]
On the fixed side of the root, \(|Y'-s'|^e\) is an ordinary signed polynomial of degree \(e\). The other term is the original axial \(f\), not a query-dependent coordinate map. Thus (10) is the permitted clipped polynomial-sum family on the **one fixed stock** \((X_i,Y'_i)\) with both log-spans polynomial by (1),(8). Every actual far mark of the original component is inside its compressed subtrace. Conversely every label of that compressed subtrace is in the original query (2), by (9) and the corresponding safe inequality. We deliberately do not claim that other, near labels preserve their classification under compression.

This argument works for f polynomial, and also for f rational with the stated positive denominator bound, because (10) leaves that denominator unchanged and the main integrated theorem has exactly that rational extension. It does not assert the same reduction for arbitrary axial rational denominators without a chart bound.

## 4. Summation and the genuine all-window consequence

Apply the main integrated clipped-sum theorem to the single stock \((X_i,Y'_i)\). By (1),(8), for a possibly increased fixed exponent \(C'\) it gives
\[
       \sum_{j=1}^{N}
            \tau_j(P',\text{clipped separable family})
          =O_{b,C_0,C}\!
                       \left(\frac{N(\ln(2N))^2}
                                      {(\ln\ln(3N))^{1/64}}\right).
          \tag{11}
\]
Here and in the earlier gap-compression theorem the clipping version is the domain adaptation of the proof of `12-separation.tex`: split initial supplied intervals into monotone products, strip full/empty sections to rectangles, keep the actual interval products in the horizontal suffix/domain overlap comparisons and in the late fine-cell contained-witness estimates. This statement is not the false general per-threshold fat-triangle extension.

For every original heavy trace in \(\mathcal F_\delta(r)\), pick any witness whose elementary-or-far marks supply at least \(\delta\) times its depth. The decomposition into coordinate rows, columns, rectangles and retained far components has boundedly many types per witness. Thus one of these components contains at least a format- and \(\delta\)-dependent constant fraction of \(r\) labels. Row/column interval nets and rectangle nets hit the elementary case, at \(O(R[1+\ln\ln(3N)])\) cost for \(R=N/r\). In the far case a net for the compressed clipped-sum stock at an appropriate constant fraction of threshold \(r\) hits (10), hence the original trace. So
\[
        \tau(\mathcal F_\delta(r),P)
              \le O_{\delta,b,C_0}(R[1+\ln\ln(3N)])
                  +\tau_{\lceil c_{\delta,b}r\rceil}
                          (P',\text{clipped separable family}).
\]
Taking \(c_{\delta,b}>0\) sufficiently small and summing counts each compressed threshold only a bounded number of times. The elementary sum is \(O(N\ln N[1+\ln\ln(3N)])\), dominated by (11), which proves (3). This argument hits every far-rich trace with *any* qualifying witness, not only a predesignated representation.

The following is a more concrete necessary condition for a full C1 polynomial-window construction. Put \(L=\ln N\), \(J=1+\ln L\), \(I=[N^\alpha,N^\beta]\cap\mathbb Z\) for fixed \(0<\alpha<\beta<1\). Suppose a stock satisfying (1) has full three-dimensional order on this whole window:
\[
                            \tau_r(P)\ge c\, (N/r)\ln(N/r)
                                    \qquad(r\in I)
                                    \tag{12}
\]
with fixed \(c>0\). Let \(\mathcal G_\delta(r)\) be the complementary family of heavy traces having **no** witness with at least a fraction \(\delta\) of elementary-or-far marks. Thus *every* witness of a trace in \(\mathcal G_\delta(r)\) has more than \(1-\delta\) of its true hits in the near band described after (6). Since
\[
            \tau_r(P)\le \tau(\mathcal F_\delta(r),P)
                                     +\tau(\mathcal G_\delta(r),P),
\]
the thresholds where the first cost is at least \((c/2)(N/r)\ln(N/r)\) have total harmonic weight bounded by
\[
 \sum_{\substack{r\in I:\\
      \tau(\mathcal F_\delta(r),P)\ge(c/2)(N/r)\ln(N/r)}}
                \frac1r
   \ \le\
     \frac{2}{c(1-\beta)NL}
           \sum_{r\in I}\tau(\mathcal F_\delta(r),P)
   \ =\ O_{b,C_0,C,\delta,c,\beta}(L/J^{1/64}).              \tag{13}
\]
The whole window has harmonic weight \((\beta-\alpha)L+o(L)\). At every other threshold in the window the complementary near-rich traces alone must still require at least \((c/2)(N/r)\ln(N/r)\). Thus a full-window sample with one controlled-coordinate logarithmic spread necessarily has genuine near-cancellation hardness at almost all its harmonic threshold scales, not just arbitrarily many far-interior witnesses with growing angular precision.

This is consistent with main's full-log interval-switch construction (our earlier exact control showed its nonzero hits are overwhelmingly far-dominant, and can have arbitrarily large relative dominance). That construction achieves the full-log price at selected thresholds, and the present conclusion does not contradict it. Rather, if a single stock of controlled axial gap spread is to achieve the full-log price on an entire polynomial window, the far-only interval-switch mechanism cannot account for almost all of that integrated price. Near-cancellation marks (or a failure of the one-axis log-spread assumption) must supply the missing structural ingredient. The condition concerns absolute trace depth and witness choices, not an assertion about relative Euclidean boundary distance. The near-cancellation integrated theorem without axial lacunarity remains open here.

## 5. Independent exact controls

The dependency-free `replay.js` generates two stocks with 16 distinct **non-lacunary** first coordinates each: ordinary densely spaced rational values and very narrow axial perturbations near selected roots. Each stock has 32 labels and angular gaps spanning very different precisions. It tests 50 queries including actual unit-cylinder ball powers (axial quadratics) as well as bounded-degree polynomial/rational sum controls with repeated real roots and complex conjugate root pairs.

For each query it removes precisely the rows nearest the numerator-root real parts, verifies the actual global magnitude ratio on the retained stock, constructs the angular gap compression and maps the query root at the scale of the actual width list (using dyadic lower/upper enclosures for potentially irrational \(e\)-th roots), and evaluates the safe compressed polynomial comparisons (10) on all compatible label components. This uses normalized rational BigInt arithmetic; the check does not rely on floating polynomial roots or an approximate dominance model.

There are 98 removed coordinate-row occurrences, 1,728 retained-root nonzero-distance checks, 50 actual global axial magnitude ratio checks, 2,176 angular factor inequalities, 1,312 angular magnitude checks, and 1,024 independent literal actual three-dimensional sphere powers. On 117 compressed components all 219 designated deep inner marks and all 11 designated deep outer marks are retained, while every one of the 222 transformed inner and 11 transformed outer hits is an actual original hit. Three genuine remaining near hits are seen as well; they are not included in the far theorem. Both actual sphere and polynomial/rational control stocks exhibit both signs of the far comparison. Thus the core compression mechanism is not restricted to multiplicatively separated axial values. Finite counts verify its exact inequalities and contained traces, while (11) remains the cited analytic integrated packing theorem.

The work is a necessary-condition and partial integrated result, not an unconditional solution for arbitrary one-axis-controlled near cancellation. It deliberately keeps those traces out of (3).

