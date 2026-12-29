# C1/C3: compressing angular gaps without a precision bound; arbitrary slope-cutoff wedges and an extension to one-axis-lacunary separable sums

## Summary and separation of claims

The exact interval-switch geometry of main `notes/108_interval_switches.md` is lacunary in its axial coordinate and lives in far-dominant pieces. A previous unconditional one-axis upper candidate was therefore withdrawn; the corrected boundary-only theorem treats its true uncertain-band component and explicitly does not claim to cover arbitrary far pieces cheaply. This note supplies a different mechanism for the **integrated** question: a query-independent compression of adjacent-angular-gap ratios. It does not give a sublogarithmic bound at every individual threshold, so it is fully compatible with the existing full-logarithm single-threshold lower bound.

The first theorem below is unconditional relative to the monograph's already-proved integrated cylinder theorem. It covers all variable-slope truncated wedges
\[
          {\cal H}(a,s,c)=\{i:u_i<a,\ |Y_i-s|<c u_i\},
                         \qquad a,c>0,\quad s\in\mathbb R.
          \tag{1}
\]
The fixed-width-at-expiry dynamic model \(c=1/a\) is only a special case. Start with a finite stock of \(N\) labels with \(u_i>0\), sufficiently lacunary list of distinct \(u_i\), and
\[
                        \ln(u_{\max}/u_{\min})\le N^C.
                        \tag{2}
\]
The \(Y_i\)'s are arbitrary real values, with no bounds on magnitude, precision, coordinate differences, or order. Repeated positions are permitted. Then
\[
               \boxed{\displaystyle\sum_{r=1}^{N}\tau_r({\cal H},P)
                     =O_C\!\left(\frac{N(\ln(2N))^2}
                                         {(\ln\ln(3N))^{1/64}}\right).}
                \tag{3}
\]
No slope lower or upper bound is required. Thus the menu comparison against the free 3D-ball benchmark on a fixed polynomial threshold window gives \(\Omega((\ln\ln N)^{1/64})\) stocks for this restricted range family even with unbounded original angular precision. The explicit dynamic interval model of the monograph is covered with no assumption that the angle encoding is itself a bounded-bit representation.

Section 5 below gives the corresponding extension to arbitrary bounded-degree separable polynomial/rational tests, hence **all balls** on a common circular cylinder with the same one-axis lacunarity and *axial* logarithmic span bound (but no angular bound). This extension invokes the interval-clipped version of the proof of the main integrated theorem; that corollary and the reason each of its domain-sensitive steps survives clipping are explicitly separated in Section 4. Even without this further corollary, (3) for the complete variable-slope truncated wedge family follows by actual ball subtraces, not by any unproved result for skinny triangles.

## 1. Gap compression lemma

Fix any real \(Y_1<\cdots<Y_M\) consisting of the distinct angular values in the stock and let \(g_j=Y_{j+1}-Y_j>0\) be the adjacent gaps. Let \(U\ge1\) be a prescribed upper bound on the ratio of the largest to smallest positive widths in each query family to be compressed. In our theorem one may take \(U=u_{\max}/u_{\min}\). For general separable tests below take the maximum over the finite exponent set. Put \(T=3200 N U\).

Sort the *distinct numeric gap sizes* \(h_1<\cdots<h_q\), not their positions on the line. Define positive compressed sizes by
\[
       h'_1=1,\qquad
       \frac{h'_{k+1}}{h'_k}=
                  \min\left\{\frac{h_{k+1}}{h_k},T\right\}.
       \tag{4}
\]
Replace each original adjacent gap \(g_j\) by its corresponding compressed size, denoted \(g'_j\), and integrate these gaps in their original line order. Finally scale all compressed gaps together so that their sum is one. The compressed distinct coordinates \(Y'_j\) thus lie in \([0,1]\) and preserve exact order; identical original \(Y\)'s map to identical coordinates. If there is only one distinct value, map that value to zero and skip the construction. The compressed span to smallest-positive-gap ratio is at most
\[
               N T^{M-1},\quad
          \ln\Delta_{Y'}=O(N\ln(NU)).
          \tag{5}
\]
This single map is constructed from the stock and \(U\), before seeing any query.

Now consider any root coordinate \(s\) and any positive widths \(w_i\) on the labels with
\[
             w_{\min}>0,\quad w_{\max}/w_{\min}\le U.
\]
Define the query-specific thresholds
\[
              \ell=\frac{w_{\min}}{100N},\qquad
              h=16w_{\max},\qquad h/\ell<T.
\]
These quantities can be arbitrarily large or small in the original units. Call gaps in \([\ell,h]\) relevant. There exists a positive scale \(\lambda\) with all three properties:
\[
 \begin{array}{ll}
 \ell\le g_j\le h &\Longrightarrow g'_j=\lambda g_j,\\
 g_j<\ell        &\Longrightarrow g'_j\le\lambda\ell,\\
 g_j>h            &\Longrightarrow g'_j\ge\lambda h. 
 \end{array}                                                  \tag{6}
\]
If there are relevant gaps, consecutive size ratios within that block are at most \(h/\ell<T\), so (4) preserves every ratio within the block exactly. Take their common scale \(\lambda\). For the immediately preceding small gap, either the size ratio was preserved, so its compressed size is \(\lambda g_j<\lambda\ell\), or capped, giving at most \(\lambda h/T<\lambda\ell\). Monotonicity of the size map gives the same bound for all smaller gaps. For the immediately following large gap the reverse argument gives at least \(\lambda h\), and monotonicity handles all larger ones. If no gap is relevant and both small and large gaps exist, let \(g_-<\ell\) and \(g_+>h\) be the adjacent sizes on opposite sides. Their compressed ratio is \(\min(g_+/g_-,T)\ge h/\ell\). Therefore choose \(\lambda\) satisfying \(g'_-/\ell\le\lambda\le g'_+/h\). If only one side exists, choose the one required endpoint of that inequality. When there are no gaps, take any \(\lambda>0\).

Choose a specially mapped query root \(s'\), not by an arbitrary global interpolation:
* If \(s\) is a stock coordinate, take its compressed coordinate. If it is outside the angular span, map its distance to the nearest extreme endpoint with factor \(\lambda\).
* If \(s\) is within a small gap, map it by affine interpolation within that compressed gap. The partial lengths in both original and compressed scales are then bounded by the respective small-gap bounds.
* If it is inside a relevant gap, use factor \(\lambda\) within that gap, preserving both partial lengths exactly.
* If it is inside a large gap \(g>h\), and one endpoint lies at distance at most \(4w_{\max}\), map the distance from that nearest endpoint with factor \(\lambda\). The other endpoint is at distance at least \(12w_{\max}\) in original units and at least \(12\lambda w_{\max}\) after compression. If neither endpoint is close in that sense, place \(s'\) at the midpoint of the compressed gap. Both endpoints in original units exceed \(4w_{\max}\), and those in compressed units are at least \(8\lambda w_{\max}\) away.

The root stays in the same open gap, on the corresponding stock coordinate, or outside the corresponding extreme end. In particular its side relative to every stock label is preserved. An arbitrary angular-interval cutoff can also be transported exactly on the label set by using its corresponding start and end coordinate ranks in the compressed stock.

For every label set \(d_i=|Y_i-s|,\ \bar d_i=|Y'_i-s'|/\lambda\). We claim the following strict-scale alternative:
\[
   \boxed{\quad d_i,\bar d_i\ge4w_{\max},
       \quad\text{or}\quad
                    |d_i-\bar d_i|\le w_{\min}/100.\quad}       \tag{7}
\]
If the path from \(s\) to the point crosses a complete large gap, or is on the opposite far side of a large root gap, both distances are at least \(4w_{\max}\) by (6) and the root placement. In the large-gap midpoint case all labels are far. Otherwise all full gap summands are relevant or small, and the root partial-distance summand either scales exactly or is bounded by the small-gap error. Relevant contributions scale exactly. A small gap contributes error at most \(\ell\) between original and scaled-back compressed lengths, because both lie in \([0,\ell]\). There are at most \(N\) partial and complete gap terms, so the total additive error is at most \(N\ell=w_{\min}/100\). This proves (7), including queries with no relevant gap. It counts the actual distinct-coordinate gaps, not numerical exponent lengths.

In particular for arbitrary widths of ratio at most \(U\):
\[
 \begin{array}{lll}
 d_i\le w_i/8 &\Longrightarrow& |Y'_i-s'|<\lambda w_i/2,\\
 |Y'_i-s'|<\lambda w_i/2 &\Longrightarrow& d_i<w_i,\\
 d_i>8w_i &\Longrightarrow& |Y'_i-s'|>2\lambda w_i,\\
 |Y'_i-s'|>2\lambda w_i &\Longrightarrow& d_i>w_i .
 \end{array}                                                    \tag{8}
\]
For the two interior implications the far alternative of (7) cannot be relevant to the short side. In the remaining case use the additive error \(w_{\min}/100\le w_i/100\). For the exterior implications the far alternative gives both distances at least \(4w_{\max}\), so the conclusion follows (the premise of the third need not use that alternative), and the close-distance case again uses the error bound. The inequalities are strict with slack. Any specified axial interval restriction is unaffected, and any specified angular interval and root-side restriction are preserved exactly. The lemma does **not** claim exact preservation of boundary-near comparisons. Those labels may change membership and will be handled separately. This is why the compression is not a contradictory general order-type compression of an arbitrary plane range space.

## 2. Arbitrary variable-slope truncated wedges

Normalize \(u_{\max}=1\), rescaling \(a\) and \(c\) so (1) is unchanged. Put \(m=u_{\min}\). When \(a\le m\) the query is empty. When \(a>1\) the cutoff is absent, and query (1) is a threshold comparison against the V-functions \(|Y_i-s|/u_i\) with threshold \(c\). The linear-size net proof in the earlier dynamic-interval note applies to all such queries, however small or large \(c\): two V-functions have at most two intersections, hence linear lower envelope; fixed shallow depth by constant-rate sampling has linear number of shallow events; the hereditary shallow trace estimate from main `11-paired.tex` then gives \(O(N/r)\) nets. This uses no angle precision.

For \(m<a\le1\), decompose each original heavy trace into:
* axial-cutoff-near marks \(a/2<u_i<a\);
* near-boundary marks \(u_i\le a/2\), \(c u_i/8<|Y_i-s|<c u_i\);
* deep marks \(u_i\le a/2,\ |Y_i-s|\le c u_i/8\).

The first occupy a bounded number of axial rows by lacunarity; row interval nets cost \(O(N/r)\). The second are exactly the root-tree uncertainty model already proved in the corrected boundary-only note. There \(\nu=1,\ell=\lfloor\log_2 c\rfloor\). On each side of the root the actual comparison is one affine boundary with one axial cutoff. The common-cell path argument is unchanged: both roots are in the same smaller cell and all marks outside its prescribed side; different cutoffs can affect only an initial or terminal interval in the depth order, and the remaining two affine boundaries swap order at most once. Row nets and the population-loss bound give \(O((N/r)\sqrt{\ln(2N)})\) to cover the near-heavy queries; this bound is independent of \(c\).

Compress the angular stock once by Section 1 with \(U=1/m\). Within any remaining original query choose widths \(w_i=c u_i\), and obtain \(\lambda,s'\) from the lemma. The transformed angular coordinates are all in \([0,1]\), but \(s'\) may be arbitrarily far outside that interval. We can still use one actual ball on the fixed compressed unit circular cylinder to hit its deep marks and no original misses. Set
\[
 \begin{gathered}
 p_i=(x_i,V(Y'_i/4)),\qquad x_i=u_i^2,\qquad
 V(t)=((1-t^2)/(1+t^2),2t/(1+t^2)),\\
 C'=\lambda c,\quad t_s=s'/4,\quad \kappa=1/16,\qquad
 A=a^2/2,\quad \rho=\frac{a^2(1+t_s^2)}{4\kappa^2(C')^2},\\
 b=(A,\rho V(t_s)),\qquad R_b^2=A^2+(1-\rho)^2 .
 \end{gathered}
 \tag{9}
\]
The radius is positive. The exact power is \(x_i^2-a^2x_i+2\rho(1-V(Y'_i/4)\cdot V(t_s))\), as in the previous dynamic theorem. The extra factor \(1+t_s^2\) in the radial center cancels the query's stereographic denominator, so no bound on \(s'\) is required. The exact test is
\[
   |Y'_i-s'|^2 <
       16\kappa^2 (C'u_i)^2 (1-u_i^2/a^2)
                           (1+(Y'_i/4)^2).                     \tag{10}
\]
It forces \(u_i<a\). Since \(|Y'_i/4|\le1\), any ball hit has \(\bar d_i < 4\kappa\sqrt2\, c u_i <0.36w_i\); by (7) this implies \(d_i<w_i\), hence original membership. For a deep mark, (7) gives \(\bar d_i\le(1/8+1/100)w_i\), and \(u_i\le a/2\) gives the right-side distance threshold in (10), divided by \(\lambda\), at least \(4\kappa\sqrt{3/4}\,w_i>0.21w_i\). Thus every deep mark is strictly inside the ball. We obtain the subtrace sandwich
\[
                 \{\text{original deep marks}\}
                 \subseteq \{\text{compressed ball hits}\}
                 \subseteq {\cal H}(a,s,c).                    \tag{11}
\]
The same compressed stock works for all original queries and all slopes \(c>0\).

By (2) and (5), the compressed cylindrical parameter coordinates \(x_i=u_i^2\) and \(Y'_i/4\) have logarithmic span to minimum-positive-difference ratio \(O(N^{C+1}+\!N\ln N)\). For \(x_i\) this follows from lacunarity, which supplies min positive difference at least a fixed multiple of \(m^2\); for \(Y'\) it follows from the capped-gap construction. The main integrated separable theorem `12-separation.tex` and its bounded-positive-rational-denominator extension apply to all balls on this compressed unit cylinder, as stated in `12-cylinder.tex`. Repeated labels are allowed. Therefore the integrated net cost for all balls on the compressed stock is \(O_C(N(\ln N)^2/(\ln\ln N)^{1/64})\).

A net for those balls at depth \(\lceil r/3\rceil\) hits every original query with at least \(r/3\) deep marks by (11). Add the cutoff and near-boundary nets and the no-cutoff net. Summing over all integer thresholds counts each compressed threshold at most three times and adds \(O(N(\ln N)^{3/2})\), proving (3). The finite menu comparison follows by summing against the unrestricted benchmark on the polynomial window. This proof invokes the existing integrated theorem only for **literal balls on a compressed unit cylinder**, not for unsupported arbitrary rectangularly clipped tests. It is therefore an unconditional improvement of the earlier fixed-width dynamic theorem.

## 3. Exact controls

Three stock banks with adjacent gaps as disparate as \(2^{-5000}\) and \(2^{-16}\), including repeated sizes, scrambled gap ordering and repeated labels, use the query-independent compression (4). The compressed logarithmic gap spreads (binary) in these controls are 1350, 1186, and 207; no original gap height is used in that bound other than its rank and its capped size ratio. The standalone `gap_replay.js` checks 168 slope/root choices across all regimes: 14 cases without any relevant gap, 20 roots inside small gaps, 6 in relevant gaps, 17 close to one end of a huge gap, 23 in the distant middle of a huge gap, 30 outside the span, and 72 exactly at stock coordinates. There are 30 exact proportional-gap, 90 small-gap, and 104 large-gap checks; 920 additive-distance and 1,320 far-distance cases verify (7). There are 471 deep-interior, 476 interior-subtrace, 1,757 deep-exterior, 1,757 exterior-subtrace checks, and 6,720 angular-interval rank-cutoff checks. It independently forms literal three-coordinate squared-distance powers on 164 compressed actual ball cases, and checks that all 310 deep ball marks are contained and all 315 compressed-ball hits are original dynamic hits. The auxiliary ball in this control has \(a=1\) and wholly unrestricted original slope; the proof covers all intermediate \(a\).

The companion `slope_ball_replay.js` separately checks the ball formula for variable-slope cutoff wedges without gap compression, at slopes as small as \(2^{-181}\) and as large as \(2^{180}\), using an appropriately fine angular rounding grid. There are 80 configurations and 1,680 literal powers, 195 deep marks all contained and 234 rounded-ball hits all contained in the original ranges. This exercises 315 cases with \(|s|>1\), 105 with \(s<0\), 672 small-slope and 672 large-slope cases. This tests the explicit cancellation of the root denominator in (9), including query roots far outside the data chart. These finite controls audit the two independent geometric mechanisms, not the asymptotic theorem of the main monograph.

## 4. Explicit interval-clipped linear corollary of the main integrated proof

The extension in this section is the only extra proof adaptation needed for the more general separable theorem in Section 5. It is useful to state it explicitly rather than silently apply a theorem to a larger range family.

Let a fixed planar stock have logarithmic coordinate span to minimum-positive-difference ratios at most \(N^C\), allowing repetitions. The integrated theorem of main `12-separation.tex` has the same stated upper bound for the range family
\[
    \{(U,V):\,U\in I,\ V\in J,\ p(U)+q(V)<0\}
    \tag{12}
\]
when \(I,J\) are arbitrary intervals and \(p,q\) are affine functions. In fact the same proof permits bounded-degree \(p,q\), but the affine corollary is sufficient here. This is a domain version of its proof, not the assertion that arbitrary skinny right triangles have small per-threshold nets; their individual thresholds can still require the full logarithm.

We record where the domain restrictions enter that proof, to make the adaptation auditable.

* The shatter condition continues to hold: intersecting a fixed-dimensional affine sign-lift with two coordinate intervals retains a polynomial bound on the finite number of traces. The three grouping/repair estimates there only need this condition and the specified per-piece containment/private-alternation hypotheses.
* The proof's section Locating an origin already begins on a product of two intervals of monotonicity, with right/bottom endpoints \(v,c\); normalization subtracts the endpoint values, and the upper/lower cuts leave another interval product \([u,v]\times[c,d]\). For (12) the initial product is simply the intersection of these monotonicity intervals with the supplied \(I,J\). All same-sign and completely accepted products are rectangles. Reflections arrange the nontrivial opposite monotonic orientation. A zero affine slope yields rectangles as well. The normalizations, derivative/increment estimates, corner rectangles, and monotone suffix comparisons in that section concern only this chosen product, of arbitrary endpoints. They do not assume that its endpoints were algebraic critical points. In the affine case these estimates are particularly direct. As the proof already does, send full or empty vertical sections to the rectangle case (make the bounded additional cut where the affine boundary enters or leaves the upper/lower vertical interval). On the remaining coordinate product the boundary stays within \([c,d]\). Thus the initial given interval restrictions are retained throughout.
* For the rank-tree origin step the selected groups have all \(X\le v\). Their origins and all later labels used in that group's construction lie at \(X\ge o\ge u\); the suffix comparison explicitly includes the lower cutoff. Thus both original horizontal restrictions are respected. For horizontal suffixes ordered by \(Y\), the initial vertical domain is an interval; outside the overlap of two domains only one query can mark there, and within it the two actual affine endpoints and the included lower \(X\)-cutoff exchange order boundedly many times. The proof's algebraic comparison works with these arbitrary domain endpoints.
* The later boundary tree groups use a vertical root \(s_0\), and assigned queried sites above it. The auxiliary domains there are intervals. On a common prefix both lower roots are below the marks, and their true upper boundaries determine exclusivity in the common horizontal domain. Since the upper boundary on the retained product is within \([c,d]\), a mark above that product's upper endpoint is necessarily already above its upper boundary, rather than an extra unseen kind of miss. Complete vertical sections were sent to rectangles. The bounded private alternation and common-prefix hypotheses thus continue to hold in (12).
* The contained early-interior piece uses \(H_*\in I_0,\ Y>s_0,\ 2^{H_*}(Y-s')<2^{\xi-B-4}\). Its \(I_0\) is between the retained first/last times inside the horizontal domain. The slack estimate bounds its \(Y\) by the true upper branch \(F(X)\le d\), while \(Y>s_0\ge c\). So no label outside the imposed interval product has been counted as a hit. The same reason applies to the later special minimizing witness and the fine-cell counting estimate: the horizontal groups have \(o\le X\le v\); increasing \(X\) from an original mark remains above the cutoff \(u\). The one-sided monotonicity and fine-cell width slack imply membership above \(s_0\) and below \(F(X)\le d\). Thus the true-hit count used to bound coarse populations is a count within the original clipped trace. The four-corner/population estimates do not otherwise use query shape. Constraints from the angular interval are exactly the initial \(c,d\), not missing additional conditions.

These are the uses of the query domain in the proof: the rest of the integration and packing is unchanged. Therefore its bound applies to (12), with fixed degree and coordinate log-spans and possibly a different constant for the bounded clipping/partition count. Alternatively it suffices to read this as the affine specialization of that proof with preassigned monotone rectangles: no general outside-domain continuation is ever needed. It is logically distinct from the invalid use of the AES arbitrary-aspect triangle bound in the withdrawn candidate.

## 5. Extension to all one-axis-lacunary separable sums with only an axial log-span bound

Consider all tests \(f(X)+g(Y)<0\), with bounded-degree polynomial \(f\), and bounded-degree polynomial or bounded-positive-denominator rational \(g\). The rational-axial degree extension of the corrected near-boundary theorem also applies. Assume the distinct positive \(X\)'s are multiplicatively lacunary above a format-dependent ratio, and that \(\ln(X_{\max}/X_{\min})\le N^C\), but impose no numerical restriction whatsoever on \(Y\). Then the same integrated upper bound (3) follows.

Use the root-real-part nearest-region factorization and dominant axial monomial decomposition of the corrected boundary-only theorem. Its axial exponents \(a\ne0\) and angular distance exponents \(e\ge1\) lie in a bounded finite set. Exceptional rows/columns, accepted equal-sign/constant rectangles, and the uncertain band can be paid \(O((N/r)\sqrt{\ln N})\) per threshold. Here choose the uncertain-band constant larger than the safety dominance constant by \(8^b\) (or the corresponding finite exponent bound), so that all remaining far marks have a constant factor of interior slack relative to the safe sufficient sign comparison. This only changes a format-dependent constant in the near-boundary proof.

For a far component with dominant magnitudes \(|A|X^a\) and \(B|Y-s|^e\), let \(\nu=a/e\). In the sign case where the negative axial term truly dominates, there is a safe width \(w_i=c_0 X_i^\nu\) such that \(d_i<w_i\) implies original membership within the coordinate domains of this component, while every designated far mark satisfies \(d_i<w_i/8\). Concretely if the safety ratio is \(D_0\), choose \(c_0=(|A|/(BD_0))^{1/e}\) and take the far cutoff larger by \(8^b\). In the opposite sign case where the negative angular term dominates, choose \(c_0=(D_0|A|/B)^{1/e}\); any \(d_i>w_i\) is safe and the designated far marks satisfy \(d_i>8w_i\). The angular side of the root is fixed in each component.

For the single angular compression stock choose \(U=\max_\nu\max_i X_i^\nu/\min_i X_i^\nu\), over the bounded exponent set. This is at most \(\exp(O_b(N^C))\). The gap compression (4) is independent of the query. For each far component, (8) gives a contained compressed subtrace holding all its far marks, of the form
\[
       X\in I,\quad Y'\in J',\quad
       |Y'-s'|<\tfrac12\lambda c_0 X^\nu
             \quad\hbox{or}\quad
       |Y'-s'|>2\lambda c_0 X^\nu .
       \tag{13}
\]
Here the coordinate domains \(I,J'\) preserve exactly the old component domains, and the root-side restriction preserves label order relative to the root. Consequently on the fixed transformed stock \((X^\nu,Y')\), (13) is a single affine halfplane intersected with an axis-aligned rectangle. This support differs by only the finitely many fixed choices of \(\nu\), not by the query. Its two logarithmic span ratios are polynomial in \(N\): for the angular coordinate by (5); for \(X^\nu\) by axial multiplicative separation and its bounded exponent. The interval-clipped affine corollary of Section 4 therefore gives the desired integrated upper bound for all such transformed far-piece queries on each of these stocks. It is crucial that we use an **integrated** theorem on a bounded-spread compressed stock, not a per-threshold fat-triangle theorem for arbitrary aspect ratios. By (8), every chosen label belongs to the actual original query.

At every depth, a bounded-piece partition and fixed threshold sharing between these transformed nets and the elementary/uncertain class covers all original tests. Summation costs \(O(N(\ln N)^{3/2})\) for the latter class and \(O_{b,C}(N(\ln N)^2/(\ln\ln N)^{1/64})\) for all the transformed stocks, yielding (3).

This covers true balls on one fixed unit circular cylinder with positive lacunary axial coordinates of polynomial logarithmic span and completely arbitrary angular coordinates, by the standard bounded-positive stereographic denominator. It also applies to fixed polynomial-directrix cylinders and fixed rational meridian surfaces of revolution in the lacunary cylindrical radius, using the rational axial cancellation already proved. Chart splits are bounded; labels are retained and threshold shares split by a constant. The unrestricted precision C3 sample-divergence now holds for this subclass when only the axial logarithmic span is controlled, with no bound on angular spread or bit lengths. The remaining general questions allow arbitrary non-lacunary axial stocks and unrestricted axial logarithmic span, so no general C1/C3 closure is claimed.

The proof separates its dependence on the existing interval-clipped integral argument in Section 4 explicitly. The exact gap replay verifies the interior and exterior containment mechanism and angular rank-cutoff preservation; it does not serve as an experimental proof of that integrated argument. The complete variable-slope theorem of Sections 1–3 is additionally available directly via literal ball subtraces and does not require any extra clipped-integral interpretation.

