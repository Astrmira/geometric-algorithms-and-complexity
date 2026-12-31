# Genuine collapsed bad-axis curvature localization: all-direction residual interpolation on close/far tubes, when the second transverse coefficient is small at its actual scale

This addresses part of the remaining unfavorable direction family from the direct four-tube/affine-row packet `c2_nondegenerate_affine_row_four_tube`. It includes arbitrarily large transverse-to-affine-row-component ratios, so it is not another bounded-angle or near-normal endpoint. The additional restriction is on the *other* transverse query coefficient at the actual tube scale. In this subclass we get a now genuinely linear bare-first-mean theorem by the main curvature localization: one true bounded-coefficient slab residual can be interpolated on every required close or far paired pool without an additional precision or query-ratio loss. The more intermediate query slopes, defined below, remain open.

## 1. Physical setting and statement

Take the exact original low-residual layer \(\delta_i\le\rho,\ \rho\ge\gamma\) of a ten-equation sphere stock, and one of its actual four-tube groups as in the previous packet. Its actual affine row is \(n_0\cdot x-d\), normalized, with \(|n_0\cdot x_i-d|\le A\delta_i\) and \(d\ge0\). Let \(r=\sqrt{1-d^2}\) in the genuinely collapsing case \(d<1\). Write \(w=B\sqrt\rho\) for the tube radius with fixed B, and focus on the remaining regime \(w\le\eta r\), \(r\) less than a sufficiently small fixed constant. If \(r\lesssim w\) or \(d\ge1\), the previous squared-distance result already gives the logarithmic pointwise bound. If positive r is bounded below, the previous noncollapse theorem already gives it for all directions.

Use the previous packet's rotated line-tube coordinates \((t,y_1,y_2,h)\), line \((t,0,0,d_\ell)\). The branch \(d_\ell\le1/2\) is already treated there. On \(d_\ell>1/2\) and small w, \(h\ge1/4\), \(\|y\|\le w\), \(g(t)=\sqrt{1-t^2}\) has all needed derivatives bounded on the actual key interval, and \(|h-g(t)|\le C\rho\). Rotate the two y axes so the actual affine normal is \((n_t,s_y,0,n_h)\). The branch \(s_y\le r/4\) is already easy by derivative signs as proved there; retain \(s_y>r/4\).

Define the true affine residual
\[
             e=n_t t+s_y y_1+n_h h-d=O_A(\rho).
\tag{1}
\]
For the original unit query normal \(q=(q_t,q_1,q_2,q_h)\), its strict score is \(q\cdot x-k_q\) of margin \(\gamma\). The preceding packet already covers arbitrary directions with \(|q_1|\le K s_y\). Here take the opposite, large-axis regime with additional quantitative second-axis restriction, namely
\[
          |q_1|\ge K_0 s_y,\qquad
          |q_2|s_y\le K_1 |q_1|w,
\tag{2}
\]
where \(K_0\) is a sufficiently large absolute constant and \(K_1\) any fixed bound. The result is
\[
                   \boxed{\tau_k=O_{A,B,K_1}(R\ln(2+\rho/\gamma))}
\tag{3}
\]
for all these true separated queries on the layer, without dependence on the ratio \(|q_1|/s_y\), r, coordinate spread, or the stock's key precision.

Consistently with absolute threshold splitting among layers, the same summable logarithmic layer payments give the linear bare first-mean endpoint for families whose qualifying layer portions are captured by this or the other already covered local direction regimes. The proof does not assume that every arbitrary query satisfies (2) in some qualifying layer. The missing intermediate regime is \(|q_1|/s_y\) unbounded while \(|q_2|s_y/(|q_1|w)\) is also unbounded. In particular the pure strong transverse axis q2=0 is covered here, even when the affine plane radius and sample precision are arbitrarily small.

## 2. True one-dimensional curvature localization

First \(n_h\) is bounded away from zero on this genuinely collapsing radial-band case. Indeed (1) and the physical unit sphere give \(\|x-n_0\|^2=2(1-n_0\cdot x)=O(r^2+\rho)=O(r^2)\) on the chosen layer. As \(h\ge1/4\) and \(r\) is sufficiently small, \(n_h\ge1/8\). The normal's component along the circle tangent at \((t,0,0,g(t))\) is \(O(r)\): the tangent vector is orthogonal to that ideal unit circle point, and it differs from the actual site by \(O(w)\) by the tube bound and (4) of the previous packet. As \(w\ll r\), the distance from the ideal point to \(n_0\) is \(O(r)\). These bounds are uniform.

Eliminate \(y_1\) using the exact affine row (1), just as before. The exact physical score is
\[
 A't+q_2 y_2+C'g(t)+C'[h-g(t)]+D'e+K',
 \quad D'=q_1/s_y,\quad C'=q_h-n_hD'.
\tag{4}
\]
All constants including \(K'\) are actual query coefficients. By the first condition in (2), \(|C'|\asymp |D'|\) with absolute constants (choose \(K_0\) using \(n_h\ge1/8\) and \(|q_h|\le1\)); in particular \(D'/|C'|\) is bounded. Divide (4) by \(|C'|\), for purposes of scalar localization only, and put
\[
                 f(t)=\frac{A't+K'}{|C'|}
                             +\operatorname{sgn}(C')g(t).
\tag{5}
\]
The difference between the actual normalized score and f(t) is \(O_{K_1,A,B}(\rho)\). The residual ordinates in (4) have that bound already, and the second condition in (2) gives
\[
       |q_2 y_2|/|C'|\le C |q_2| s_y w/|q_1|
                       \le C K_1 w^2=O(\rho).
\tag{6}
\]
Moreover \(f''\) has a fixed sign and absolute magnitude between two fixed positive constants, since \(g''=-(1-t^2)^{-3/2}\) and \(g(t)\ge1/4\). This holds irrespective of the values of the affine coefficients and actual query threshold. The physical margin is not rescaled in any ensuing projection/count; (5) is used only as a genuine hit/miss proximity test.

Apply the independently verified convex/concave shallow pair localization from dot `2026-12-30-T1845-c2-moving-K2-indefinite-curvature-endpoint`, §4, in the notation \(\epsilon=\rho,\ w\asymp\sqrt\rho\) and a fixed perturbation constant as in (6). On every restriction of m actual labels and for every fixed shallow depth \(L_0\), all co-hit pairs of (2) are either \(O_{L_0}(m)\) directly counted exceptions, or belong to fixed candidate pools whose total label membership is \(O_{L_0}(m)\). Each pool is either one key interval of width \(O(w)\), or a wide interval of width \(O(w)\) and one far narrow interval of width \(O(\rho/\Delta)\le O(w)\) at gap \(\Delta\gg w\). For completeness, convex f confines shallows except O(L_0) extreme-rank exceptions to two fixed end windows, since a hit forces all labels farther at least Cw in the sign-of-derivative direction into the trace. Concave f forces all intermediate labels farther than Cw from either co-hit endpoint, by its positive quadratic chord gap. In the latter case width-w occupied bins of the endpoints must be within bounded rank distance, so candidate bin-pair memberships sum linearly. For a far bin pair, derivative magnitudes differ by \(\Omega(\Delta)\), forcing at least one persistent-sign derivative of order \(\Delta\) in one full bin. Except for its O(L_0) extreme labels, any shallow hit then lies in the fixed first/last strip of width \(O(\rho/\Delta)\), again by the actual perturbation tolerance. Enumerating the sign and endpoint choices costs only a constant number of pools per original candidate pair. Equal keys, ties, and empty physical gaps are treated by that actual-label localization; no continuous fill-in is implied. We only need the resulting pool membership and widths.

## 3. New true three-base residual interpolation on every candidate pool

The difficult part is not merely that the affine-row residual e has values \(O(\rho)\); a single small fourth-coordinate value bound alone is insufficient for the needed pointwise logarithm. We show e has the required Lipschitz variation in **actual scaled affine base coordinates** on every localized window, including arbitrary far wide/narrow pairs. This is different from projecting artificial points onto the ideal plane.

On the true bounded local radial patch write the sphere coordinate function
\[
                 H(t,y_1,y_2)=\sqrt{1-t^2-y_1^2-y_2^2},
\]
choosing the actual positive root. Its derivatives through order two are uniformly bounded wherever the radicand is bounded away from zero. Write the ideal transverse curve
\[
                 b(t)=\frac{d-n_t t-n_h g(t)}{s_y}.
\tag{7}
\]
The actual affine row and the known radial discrepancy give, on actual sites,
\[
           y_1-b(t)=\frac{e-n_h[h-g(t)]}{s_y}=O(\rho/s_y).
\tag{8}
\]
Its derivative at an actual anchor u in a window satisfies \(|b'(u)|=O(1)\): its numerator is \(n_t+n_h g'(u)\), the unit-circle tangent component just bounded by \(O(r)\), divided also by \(g(u)\) in converting to a unit tangent; \(g(u)\ge1/4\) and \(s_y>r/4\). Also \(|b''|=O(1/s_y)\) uniformly on the whole radial key domain by the fixed g derivative bound.

Consider any one of the fixed candidate windows of length \(O(l)\) with \(l\le Cw\), and choose an actual anchor u in it. (An empty strip requires nothing.) In its true tangent base coordinates \(t,y_1,y_2\), use the affine rescaling
\[
  T=\frac{t-u}{l},\qquad
  Q_1=\frac{y_1-b(u)-b'(u)(t-u)}{\rho/s_y},\qquad
  Q_2=\frac{y_2}{w}.
\tag{9}
\]
The labels occupy a uniformly bounded box: Taylor's second derivative bound and (8) control \(Q_1\) since \(l^2\lesssim\rho\), and the other two widths are direct. On the entire associated bounded scaled box, \(y_1,y_2=O(w)\). Indeed at the real anchor \(|b(u)|\le|y_1(u)|+O(\rho/s_y)=O(w)\); the slope of b there is bounded, the t-width is \(O(l)\), and \(\rho/s_y\lesssim w^2/r\lesssim w\) in the retained regime. For sufficiently small w, the positive root H and its first two derivatives are uniformly controlled also on this whole box, not just at actual hit labels: the radial variable differs by a small amount from that of its actual anchor which is bounded below.

Let \(e(t,y_1,y_2)=n_t t+s_y y_1+n_h H(t,y_1,y_2)-d\) be the exact residual function on the base. Its partial derivatives on (9) obey
\[
\begin{aligned}
 \partial_{Q_1}e&=(\rho/s_y)(s_y+n_h H_{y_1})=O(\rho),\\
 \partial_{Q_2}e&=w n_h H_{y_2}=O(\rho),\\
 \partial_Te&=l[n_t+s_y b'(u)+n_h(H_t+b'(u)H_{y_1})]\\
             &=l n_h[H_t-g'(u)+b'(u)H_{y_1}]
               =O(lw)=O(\rho).
\end{aligned}
\tag{10}
\]
Here \(H_{y_1},H_{y_2}=O(w)\); \(H_t-g'(u)=O(w)\) by the smooth derivative bounds, \(y=O(w)\), \(t-u=O(l)\); and the exact b'(u) cancellation comes from (7). Since \(w\ll r\) and \(s_y>r/4\), every constant in (10) is uniform, without a ratio factor. This proves that \(e\) is Lipschitz with constant \(C\rho\) in the window's actual scaled affine base keys. At the actual label points its values are already \(O_A(\rho)\). The calculation uses physical coefficients, not the normalized curvature scores of §2.

Subdivide any window's bounded scaled box into boxes of side at most \(c\min(1,\gamma/\rho)\), yielding \(O((2+\rho/\gamma)^3)\) boxes per window. Pick one actual representative in each occupied box.
- For two boxes in the **same window**, interpolate e at their representatives by the affine secant in the scaled affine coordinates. Equation (10) bounds its slope uniformly by \(C\rho\), using a constant interpolant if representatives coincide. Throughout the union of the two boxes at actual labels the interpolation error is at most \(C'\rho\) times their tiny scaled box width. Choose c sufficiently small to make it at most a fixed small multiple of \(\gamma\).
- If the pool has two far windows, take any occupied fine box in each. Their representatives differ in actual t by \(\asymp\Delta\); match the two actual residual values by an affine function of t alone. The slope is \(O(\rho/\Delta)\) since both representative values are \(O(\rho)\). A fine box's actual t-width is at most \(c\min(1,\gamma/\rho)l\). Both wide and narrow window scales \(l\) are \(O(w)\ll\Delta\). Thus the interpolant on either box varies by at most \(O(c\gamma)\) and the true e varies by at most \(O(c\gamma)\) by (10); its error is again sufficiently small. This construction does not assert any Lipschitz bound in a shared coordinate box spanning a large empty key gap, nor need a common radial Hermite interpolant between the far anchors.

Each interpolation just constructed is affine in the three **actual** base coordinates \((t,y_1,y_2)\). In the original physical score eliminate h, not \(y_1\), using the affine residual (1):
\[
 q\cdot x-k_q
 = (q_t-q_h n_t/n_h)t
   +(q_1-q_h s_y/n_h)y_1+q_2 y_2
   +(q_h/n_h)e+q_hd/n_h-k_q .
\]
The sole remaining residual coefficient satisfies \(|q_h/n_h|\le8\). Replacing e on the two chosen fine boxes by their affine interpolant therefore preserves every original separated sign there at margin at least \(\gamma/2\) when c is small enough. This is true independently of how large was \(|q_1|/s_y\) in the *scalar localization* step §2. We are left with ordinary three-dimensional affine halfspace tests on the actual base labels. The hereditary 3D shallow-pair count on that two-box union is \(O_{L_0}\) of its population. Summing over box pairs counts at most \(O_{L_0}(m_{\rm pool}(2+\rho/\gamma)^3)\) pairs on a candidate pool, since its total box count is polynomial in \(\rho/\gamma\) and the sum of box-pair populations is its box count times a fixed multiple of its label count.

Finally the curvature localization in §2 gives total candidate pool populations \(O_{L_0}(m)\) on every restriction of m original labels. Its direct exceptions are linear. Thus the original test family's hereditary shallow co-hit pair count is
\[
               O_{A,B,K_1,L_0}\bigl(m(2+\rho/\gamma)^3\bigr).
\]
Apply main `11-paired.tex` counting-pairs/shallow-packing proof exactly as in T3515 or T2035 to get (3). This is an actual geometric paired reduction, not the false implication that a uniform O(rho) slab alone preserves all actual tests at margin gamma. Dyadic mean summation, when the relevant heavy portions are covered by the direction families stated in §1, proceeds with the geometric threshold shares in the previous packet and costs \(O(R)\) under the bare first mean.

## 4. Independent exact physical controls

The replay uses three genuine rational collapsing sphere systems. On each there are two explicitly separated key windows, one of width \(O(w)\), the other of width \(O(\rho/\Delta)\) with \(\Delta>20w\). The sphere sites are actual rational stereographic sites from the physical pole near the plane-sphere point, with signed nonzero y1-plane displacement. Their real four-space basis is the true normalized rank-one construction from the earlier K3 packet. It computes exact Gram projection distances verifying the actual residual cutoff \(\delta\le\rho\) and \(|e|\le C\delta\). No fictitious external noise is substituted for either residual.

Across 72 true sphere labels it checks actual residuals, relative scaled affine boxes (9), 396 exact same-window Lipschitz pair comparisons, and 792 true residual interpolation-error comparisons across same-window and far cross-window fine boxes, with 429 nonzero interpolation errors. All box representatives use actual e values and the actual tangent affine coordinates. In addition there are 36 original strict bad-axis queries and 864 exact original score identities (4) on the three actual stocks, testing the stated ratio bounds and genuinely large \(|q_1|/s_y\). Each bank constructs an actual far two-trace with one endpoint in each window from a rational upper support edge of the \((t,q_1y_1+q_h h)\) bank, including nonzero physical radial coefficient \(q_h=1/4\). Its tailored fine-box projections preserve every original sign in the union containing the two actual hit labels at that pair's exact strict margin (17 actual labels checked in total). The replay checks a finite subset of the continuous derivative estimates; the analytic proof supplies uniform constants on the full scaled boxes and invokes the previously independently checked scalar-curvature pool localization, not a finite extrapolation.

This closes a further specific genuine collapsed direction family. In particular, neither the small residual ordinate nor the large transverse coefficient alone is a blocker when the second transverse component satisfies (2). It remains necessary to treat the mixed bad directions without (2), at the same bare first mean, before asserting the general ten-equation endpoint.
