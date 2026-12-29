# C1/C3: two-axis arbitrary precision, but local far-distance concentration is compressible

The one-axis controlled-precision integrated theorem does not address stocks where **both** original axes have arbitrarily large logarithmic span-to-gap ratios. This note proves a further sufficient condition that does not impose a numerical bound on any original stock coordinate. It also isolates a quantitative necessary condition for genuinely difficult far-dominant traces on a hypothetical full polynomial threshold window.

The results are for bounded-degree polynomial/rational separable tests (positive normalized denominators in \([1,C_0]\)), optionally clipped to an actual interval product, and hence the corresponding physical cylinder-ball subclass. They use the earlier gap compression lemma and the main integrated theorem with its actual clipped extension. No assertion for arbitrary free three-dimensional data is made.

## 1. Symmetric factorization and true far marks

Perform the nearest-real-part factorization previously used for the angular numerator on **both** coordinates. For a nonzero univariate numerator choose the nearest real part \(s\) of its complex roots at the coordinate value \(Z\), and put \(d=|Z-s|\). A real-part column or row with \(d=0\), and constant/zero numerators, can be treated by elementary univariate or rectangle ranges. For \(d>0\), the root product estimates give, on finitely many actual intervals,
\[
                  \alpha B\,d^e\le |f(Z)|\le\beta B\,d^e,
          \qquad e\in\{0,\ldots,b\},\quad B>0.             \tag{1}
\]
The constants \(\alpha,\beta>0\) depend only on degree and the prescribed denominator bound. For completeness, a root \(s'+ih\) contributes a distance between fixed constant factors of \(\max(d,|s-s'|,|h|)\). Split at the nearest-root boundaries, the fixed root side, and the bounded list of distances at which these maxima change. This makes the product in (1) a monomial with constant \(B\) on that component. Split further if needed for the actual sign. All interval restrictions are literal, with their coordinate rank cutoffs, not merely conditions on the marked labels.

Take the corresponding products of such intervals in the two coordinates. Equal signs give whole rectangles or empty products, and the original actual zero rows/columns are elementary. For a nontrivial opposite-sign component use the notation
\[
       A_X d_X^p,\quad A_Y d_Y^q,\qquad
       d_X=|X-s_X|,\quad d_Y=|Y-s_Y|,
       \qquad Q=\frac{A_X d_X^p}{A_Y d_Y^q}.               \tag{2}
\]
Choose \(D_0>\beta/\alpha\). If \(f<0,g>0\), \(Q>D_0\) suffices for original membership. If \(f>0,g<0\), \(Q<D_0^{-1}\) suffices. Fix a stronger constant \(D_1\) as specified below. The symmetric **far marks** are those satisfying \(Q>D_1\) in the first sign case, \(Q<D_1^{-1}\) in the second. They are all actual hits. The far sign threshold is only a sufficient condition, not a complete description of the original range.

If \(p=0\) or \(q=0\), the sufficient comparisons are one-variable tests on the appropriate clipped product. A fixed fraction of these far marks can be hit by the corresponding contained rectangles or intervals, making them elementary for the purposes of this note. Hence it suffices to consider \(p,q>0\).

All these rulings allow arbitrary additive constant shifts between the original summands, which preserve the actual trace and keep the degree and positive denominator format. Define a genuinely near-rich trace using these *symmetric* far marks: no allowed witness has at least a fixed sufficiently small fraction \(\delta_*\) of its original true labels elementary or symmetric far. The precision-free near theorem from `c1_near_boundary_precision_free` applies unchanged to this definition. Its only dependence on the far definition was the conversion of the sample-origin shifted actual magnitudes \(G,H\) with \(G/H>M\) to far-or-elementary marks. Under (1) applied to both original summands, choosing \(M\) sufficiently large makes this ratio imply the relevant strong \(Q\) comparison in (2), in either sign orientation. All other grouping steps of that theorem depend only on the true near relation \(\frac1M G\le H<G\), not on which far factorization supplied it. Consequently the symmetric genuinely near family still has the precision-free per-threshold cost \(O((N/r)\sqrt{LJ})\), \(L=\lceil\log_2(2N)\rceil,\ J=1+\log_2(2L)\).

## 2. One local distance band is sufficient, in either axis

Fix a stock-wide number \(U\ge1\) with \(\ln U\le N^C\) for some fixed \(C\). The original coordinate stocks may be arbitrarily spaced in both axes; there is no global spread assumption. A far-distance-band witness means the following data:

* one allowed representation of the original trace;
* one of its symmetric far monomial components (2) with \(p,q>0\);
* one chosen coordinate, and a distance interval \([a,b]\) from its component's fixed root on the fixed side of that root, with \(0<a\le b,\ b/a\le U\).

The marked portion consists of all original far marks of that component in this distance band, with **no restriction on the other coordinate's distance spread**. A chosen band need not be from a preassigned sequence; its boundaries and root can depend arbitrarily on the witness. Intersect the band's rank interval with that component's actual interval product and the original supplied clip. This is still an actual coordinate product, not a marking-only restriction. In particular every label in it has the chosen axis's root distance between \(a\) and \(b\).

We construct one compressed stock for all such witnesses, in either orientation. Apply the earlier adjacent-gap size cap map independently to each original axis, with the common global parameter
\[
                              U'= (2U)^b\,C_b,             \tag{3}
\]
where here \(b\) in the exponent is the fixed maximum degree, not the upper endpoint of a distance band; \(C_b\) is a fixed constant large enough for the bounds below. These maps are constructed once from the full data before any queries. They preserve the two exact rank orders, and their new coordinate span-to-minimum-gap logarithms are \(O(N\ln(NU'))=O(N(N^C+\ln N))\). The same two compressed coordinates are used when the chosen controlled axis changes.

First suppose the chosen band is in X, written \([a,b_{\rm dist}]\) to disambiguate the degree. Use the gap compression lemma for X with the given root \(s_X\) and width range from \(a\) to \(b_{\rm dist}\) (its ratio is at most \(U\le U'\); widths of excluded labels can be filled arbitrarily in this interval). It provides a root \(s'_X\) and scale \(\lambda_X>0\). On the actual clipped band product, every label has \(d_X\le b_{\rm dist}\), so the distant alternative of the lemma cannot occur. The additive distance alternative instead gives
\[
       \bar d_X=|X'-s'_X|/\lambda_X,\qquad
       |\bar d_X-d_X|\le a/100,\qquad
       (1-\epsilon)d_X\le\bar d_X\le(1+\epsilon)d_X,
       \quad \epsilon=1/100.                            \tag{4}
\]
This holds for **all labels in the transported domain**, not just its original far marks. The root side is preserved.

Choose a fixed \(D_s>D_0\max\{(1+\epsilon)^b,(1-\epsilon)^{-b}\}\). Increase the symmetric far constant \(D_1\), once for all witnesses, so that
\[
      (1-\epsilon)^b D_1>D_s\,8^b,\qquad
      (1+\epsilon)^b/D_1<1/(D_s\,8^b).                   \tag{5}
\]
Choose these before defining the far families. For each retained label set the positive target width for the Y distance to
\[
 w_i=\begin{cases}
       (A_X \bar d_X^{\,p}/(D_s A_Y))^{1/q}, & f<0,\ g>0,\\
       (D_s A_X \bar d_X^{\,p}/A_Y)^{1/q}, & f>0,\ g<0.
      \end{cases}                                       \tag{6}
\]
The ratio of maximum to minimum of these widths on the entire clipped product is at most
\[
       \left(\frac{1+\epsilon}{1-\epsilon}\,U\right)^{p/q}
                                            \le(2U)^b\le U'.  \tag{7}
\]
Widths outside the transported domain may again be assigned arbitrary values in the same range. Thus apply the very same gap compression lemma to the already constructed Y stock, using this width list and the original root \(s_Y\). Write \(\lambda_Y,s'_Y\) for its selected scale and root.

For \(f<0,g>0\), original strong far means the actual ratio \(Q>D_1\). By (4),(5) this implies \(A_X\bar d_X^p/(A_Yd_Y^q)>D_s8^q\), so \(d_Y<w_i/8\). The Y compression's interior sandwich ensures
\[
       \{\text{far marks in the given band}\}
            \ \subseteq\ \{|Y'-s'_Y|<\lambda_Y w_i/2\}
            \ \subseteq\ \{d_Y<w_i\}                    \tag{8}
\]
inside the transported component product. A label in the last set has the actual monomial ratio
\[
           Q> D_s/(1+\epsilon)^p>D_0,
\]
so is a **true original hit**. Similarly if \(f>0,g<0\), original \(Q<D_1^{-1}\) implies \(d_Y>8w_i\) and the exterior sandwich gives
\[
       \{\text{far marks in the given band}\}
            \ \subseteq\ \{|Y'-s'_Y|>2\lambda_Y w_i\}
            \ \subseteq\ \{d_Y>w_i\}.                   \tag{9}
\]
In the last set the actual ratio is \(Q<(1-\epsilon)^{-p}/D_s<D_0^{-1}\), also a true original hit. These inequalities retain a constant safety margin in original units and do not assert classification of any boundary label.

In the compressed coordinates the middle tests in (8),(9), using (6), are respectively
\[
 \begin{split}
       - A_X \lambda_X^{-p}|X'-s'_X|^p
          +D_s A_Y(2/\lambda_Y)^q |Y'-s'_Y|^q &<0,\\
        D_s A_X \lambda_X^{-p}|X'-s'_X|^p
          -A_Y(1/(2\lambda_Y))^q |Y'-s'_Y|^q &<0.
 \end{split}                                             \tag{10}
\]
Each is a bounded-degree polynomial sum on the fixed side of each compressed root. Both actual interval restrictions and root-side signs are preserved by exact coordinate rank transport. The controlled band is an actual interval on that root side, so it too is transported as an interval, just like any supplied domain restriction. The maps and scales may vary with the root, but the compressed label coordinates do not. With a band in Y, exchange the roles of the two coordinates in this proof and finally write (10) back in the original order; the simultaneously compressed stock needs no change. This is why **only one local band** per witness suffices, despite both complete data axes having unrestricted precision.

We have constructed contained clipped subtraces in one stock with polynomial log-spans, preserving all qualifying far marks. This claim uses previous gap compression only in its certified additive-distance and safe inner/outer regimes; in particular the first compression does not attempt to preserve the numerical value of an arbitrary high-degree polynomial at arbitrary coordinates. The fixed monomial factor and actual distance band are essential.

## 3. Integrated far-band family and a quantitative lower-window necessary condition

Let \(\mathcal B_\eta(r)\) be original traces of depth at least \(r\) having some far-distance-band witness in Section 2 with at least \(\eta\) times their original depth in qualifying far marks. The fraction \(\eta\) can depend on \(N\) and is positive. Both coordinate orientations, all allowed witnesses and all band intervals are included in this family.

Because (10) contains every designated far mark and contains no original miss, a net in the single doubly compressed stock for all clipped degree-\(b\) polynomial sums at depth \(\lceil\eta r\rceil\) hits every \(\mathcal B_\eta(r)\) trace. The main integrated theorem, together with its previously recorded actual-clipped extension, gives
\[
        \boxed{\displaystyle
          \sum_{r=1}^N\tau(\mathcal B_\eta(r),P)
             =O_{b,C_0,C}\left(\eta^{-1} N L^2/J^{1/64}\right).}
                                                        \tag{11}
\]
Indeed each compressed threshold is counted at most \(O(1/\eta)\) times. The implied constant in (11) is independent of \(\eta\); the stock-wide cap depends only on \(U\), degree and the fixed geometry constants, not on the fraction or any query. Empty or one-value coordinate axes are elementary. The same statement covers an originally supplied clip by retaining its rank intervals throughout, as done in (10).

Define three low-integral families on an arbitrary-precision two-axis stock:

* genuinely near-rich traces for the symmetric factor definition of Section 1;
* traces with some witness having at least \(\delta_*/2\) of its labels elementary (including the exponent-zero pieces); the bounded decomposition gives cheap rectangle/univariate nets for them;
* the far-distance-band family \(\mathcal B_\eta\).

Choose, for instance, \(\eta=\eta_0 J^{-1/128}\) with any sufficiently small fixed \(\eta_0>0\). The first two classes have cumulative net costs respectively \(O(N L^{3/2}\sqrt J)\) and \(O(NLJ)\), and (11) bounds the third by \(O(NL^2/J^{1/128})\). Their union therefore has a strict integrated saving even with no original coordinate precision bound.

Every original heavy trace in the complementary family has actual widespread symmetric far mass. Since it is not genuinely near-rich, some allowed witness has elementary plus far marks on at least \(\delta_*\) of its original depth \(n\). Since it is outside the elementary-rich class, at least \(\delta_* n/2\) of these are far. One of the boundedly many opposite-sign monomial components has at least \(c_b n\) far marks for a fixed positive constant \(c_b\). Because the trace is outside \(\mathcal B_\eta\), **in either coordinate**, for every allowed witness and every one of its such components, no distance band \([a,b_{\rm dist}]\) of ratio at most \(U\) contains \(\eta n\) of its far marks. In the chosen heavy component at least \(c_b/\eta=\Omega(J^{1/128})\) such distance bands are needed to cover its far-mark distances separately in each coordinate. Equivalently, when \(U>1\), the logarithmic spread of those marked root distances in *each* coordinate is at least \((c_b/\eta-1)\ln U\), up to integer rounding: all distances in a shorter log interval could be covered by fewer bands. This is a mark-distribution condition on a literal true witness, not merely a statement that one unused gap of the global stock is extremely small.

For a fixed polynomial threshold window \(N^\alpha\le r\le N^\beta\), \(0<\alpha<\beta<1\), suppose a stock of this subclass has lower price \(c(N/r)\ln(N/r)\) at every integer threshold. Summing against this price, the set of thresholds on which the union of the three low-integral families already costs at least half of that price has harmonic weight \(O(L/J^{1/128})\), whereas the whole window has harmonic weight \((\beta-\alpha)\ln N+o(\ln N)\). At every other threshold the complementary family itself still requires at least half of the full-log price. This follows by taking the union of a net for each subfamily, and by \(\ln(N/r)\ge(1-\beta)\ln N\) on the window. Taking \(U=\exp(N^C)\) for any fixed \(C>0\) gives the explicit necessary condition that throughout almost all such harmonic scales the remaining hard traces are supported on far-mark root-distance distributions spreading over \(\Omega(J^{1/128})\) bands of this enormous log width in *both* axes. The statement is for each fixed \(C\) with its corresponding compressed map and family; it does not claim one finite-stock asymptotic for all \(C\) simultaneously.

Thus a hypothetical two-axis arbitrary-precision full-window lower construction in this geometry cannot be obtained just by putting one extreme outlier gap in either stock or by using distance-localized far marks. The remaining class is genuinely dispersed far mass with both axes contributing arbitrarily large logarithmic ranges. This does not establish that such a class is empty or cheap, and does not settle C1.

## 4. Exact two-axis controls

The dependency-free `replay.js` constructs two full \(8\times8\) labeled coordinate products. Both axes have scrambled adjacent gaps ranging from ordinary dyadic scales down to scales such as \(2^{-1000}\) or \(2^{-1100}\), with independent capped size maps. It uses actual circular-cylinder power queries with linear/quadratic angular numerator and axial quadratic, as well as bounded-degree rational controls with complex-conjugate roots. The symmetric monomial factorizations and rank interval components are evaluated exactly. Each component is split in either chosen coordinate into a local logarithmic distance band of binary width 28, with no imposed restriction on the other coordinate.

The 20 queries have 336 independent actual 3D squared-power comparisons, 496 factor bounds, 264 magnitude comparisons, 155 band components and 310 exact root/gap-scale selections. In 49 band components the **uncontrolled** coordinate's within-component distance ratio exceeds the band's prescribed bound, exercising the one-sided-local rather than simultaneous-bounded-distance hypothesis. The two coordinate compressions cap 11 size jumps exceeding the global cap. There are 832 exact first-axis distance approximations and real product rank checks, and 1,664 root side comparisons. All 314 true designated far marks survive the compressed tests, 157 in each controlled-term sign orientation; every one of the 356 compressed hits is a true original hit. Both coordinate orientations are exercised. Arithmetic is rational BigInt; the required width roots are enclosed by dyadic lower and upper bounds, with the extra factor in the map parameter allowing this enclosure. These are independent finite checks of the contained trace mechanism; the integrated cost (11) is an analytic consequence of the main theorem, not a measured asymptotic.
