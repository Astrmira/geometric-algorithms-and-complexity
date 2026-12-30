# Weighted exact-carrier heavy-ball nets at the effective cubic-root threshold

This extends **c1_exact_carrier_heavy_nets** from distinct unit-weight sites to arbitrary positive site weights, under a precise effective threshold. It uses layer-cake integration of the unweighted point-curve incidence theorems. No arbitrary-weight linear endpoint at all thresholds is claimed.

## 1. Statement

Let \(P\subset\mathbb R^3\) be a finite set of distinct physical sites with arbitrary positive weights \(w_x\). Put
\[
W=\sum_x w_x,\qquad w=\max_x w_x,\qquad M=W/w.
\]
A heavy ball carries weight at least \(r>0\) on some one actual circle or line, counted using the given weights of its hits on that carrier. Its other hits are immaterial. There are universal constants \(C,C'\) such that if
\[
\boxed{\quad \frac r w\ \ge C M^{1/3}
\quad\text{equivalently}\quad r^3\ge C^3 W w^2,\quad}
\tag{1}
\]
one strong net of at most \(C' W/r\) actual distinct sites hits every such ball. For equal weights this is exactly the unweighted cubic-root threshold. Multiplicities at repeated physical positions can be collapsed into these weights; (1) then uses the maximum physical-position multiplicity. It is particularly natural for moderately nonuniform empirical weights.

## 2. Weighted rich-curve remainder from layer-cake integration

Use the same unweighted primary incidence bounds as **c1_exact_carrier_heavy_nets**: Sharir and Solomon, *Incidences with curves and surfaces in three dimensions, with applications to distinct and repeated distances*, arXiv:1610.01560, Theorem 1.6, https://arxiv.org/pdf/1610.01560 (circles); Guth–Katz line theorem as stated in the same paper's Thm 1.4 remarks, or Sharir and Solomon arXiv:1501.02544, https://arxiv.org/abs/1501.02544 . The weighted estimates below are derived here by integrating these unweighted formulas, not attributed to them as separate weighted theorems.

Write \(h=r/(2w)\) and call a carrier rich if its weight in the current remaining stock is at least \(wh=r/2\). In the residual stock after peeling, suppose no plane or sphere contains more than \(q\le h\) such rich circles. Let \(\mathcal C\) be the finite collection of them, \(n_c=|\mathcal C|\); its finiteness follows from \(h>2\), because every rich circle contains at least three distinct sites. Let \(I_w=\sum_{x\in P_{\rm rem}} w_x\deg_{\mathcal C}(x)\).

For every \(0<t\le w\), let \(P_t=\{x\in P_{\rm rem}:w_x\ge t\}\), and \(m_t=|P_t|\). Layer cake gives exactly
\[
I_w=\int_0^w I(P_t,\mathcal C)\,dt .
\tag{2}
\]
All incidence bounds use the same rich-curve collection; the condition on its planar/spherical concentration does not change with \(t\). The elementary bound \(m_t\le W/t\) uses the original \(W\), which is harmless as an absolute upper bound for every residual set. Also \(\int_0^w m_t\,dt=W_{\rm rem}\le W\). For every fixed \(0\le a<1\),
\[
\int_0^w m_t^a\,dt
\le \frac{W^a w^{1-a}}{1-a}
=C_a\, w M^a.
\tag{3}
\]
Empty layers contribute zero. In the logarithmic circle term bound the logarithm by \(\ln(2+m_t^3)\); this is the usual harmless positive-log version of the cited theorem, including small point subcollections. For \(a=6/11,b=2/11\), put \(t=w u\) and use
\[
\int_0^w m_t^a\ln^b(2+m_t^3)\,dt
\le w M^a\int_0^1 u^{-a}\ln^b(2+(M/u)^3)\,du
\le C\,wM^a\ln^b(2+M).
\tag{4}
\]
The last bound follows from \(\ln(2+(M/u)^3)\le C[\ln(2+M)+|\ln u|]\) and integrability of \(u^{-a}(1+|\ln u|)^b\) on \((0,1]\). In particular the weighted estimate has no unwanted dependence on the number of arbitrarily tiny-weight sites.

Divide the integrated circle bound by \(w\), and write \(J=I_w/w\). Equations (2)–(4) give exactly the unweighted expression with effective point count \(M\):
\[
J=O\left(M^{3/7}n_c^{6/7}
+M^{2/3}n_c^{1/3}q^{1/3}
+M^{6/11}n_c^{5/11}q^{4/11}\ln^{2/11}(2+M)
+M+n_c\right).
\]
Every residual rich circle contributes weight at least \(wh\), so \(n_c\le J/h\). For sufficiently large \(h\) absorb the linear \(n_c\) term. Solving the three remaining inequalities as in the unweighted proof yields
\[
J=O\!\left(M+\frac{M^3}{h^6}
+M\sqrt{q/h}
+\frac{M q^{2/3}}{h^{5/6}}\ln^{1/3}(2+M)\right).
\tag{5}
\]
Under (1), \(h\gtrsim M^{1/3}\). Since \(q\le h\), all right-hand terms are \(O(M)\); the last uses \(h^{-1/6}\ln^{1/3}(2+M)=O(1)\). Therefore \(I_w=O(W)\).

For lines use the same integration of the Guth–Katz expression (no logarithmic term). With no plane containing more than \(h\) residual rich lines, substitution \(n_\ell\le J/h\) gives
\[
J=O(M+M^2/h^3+M\sqrt{q/h})=O(M),
\]
again \(I_w=O(W)\).

## 3. Weighted rich-plane/sphere peeling with total global leakage

Start from the original weighted stock and consider circles. If a plane or sphere contains more than \(h\) distinct current rich circles, choose \(\lfloor h/4\rfloor\) of them. Each carries at least \(w h\) of current weight. Intersection with all previously chosen circles removes weight at most \(2w(\lfloor h/4\rfloor-1)\le wh/2\), because distinct geometric circles share at most two physical sites and each site weight is at most \(w\). Thus the chosen union in this surface carries \(\Omega(w h^2)\) weight. Adjust small fixed threshold constants trivially; in the nontrivial regime of (1), \(h\) is large.

On all currently remaining points of this plane or sphere select a weighted net at absolute threshold \(r/2=wh\), of size proportional to its current weight divided by \(r\), and delete that entire current surface stock. The usual planar disk and 3D halfspace linear-net theorems also apply to arbitrary positive real weights: for finitely many labels approximate weights by positive rational weights within a fixed relative error, replicate with common integer multiplicities, apply the unweighted theorem at a slightly reduced absolute threshold, and project selected labels back to actual sites. On a sphere ball traces are halfspace traces, exactly as before. No weights are added or reallocated by the peeling procedure.

Deleted surface point sets are disjoint. Therefore all paid surface nets sum to \(O(W/r)\), and the number of peeled surfaces is at most \(C_1 W/(w h^2)=C_1 M/h^2\).

Fix any original carrier circle carrying at least \(r=2wh\) actual hits of a specified ball. Before it is first contained in a peeled surface, each such peeled surface meets it in at most two sites, so its weight loss from all prior peeled surfaces is at most
\[
2w C_1 M/h^2.
\]
Choose the constant in (1) sufficiently large that this is at most \(wh=r/2\). If the carrier is ever contained in a peeled surface, at its first such step the original ball still has at least \(r/2\) actual weight on that current surface, and its chosen net hits. If it is never contained in a peeled surface, the carrier retains at least \(r/2\) actual ball-hit weight on the residual stock.

At termination no plane or sphere contains more than \(h\) current rich circles. By §2 their total weighted incidence is \(O(W)\). On each rich circle select an interval net at absolute threshold \(r/2\) in its circular order of residual weighted sites. For example take one initial actual site to hit all wrapping arcs containing it; on the remaining linear order select labels whose cumulative-weight intervals contain a multiple of \(r/4\). Every interval of weight at least \(r/2\) must contain such a label, including a single heavy label covering several multiples (select it just once). This costs \(O(W_C/r)\) for a rich carrier of weight \(W_C\ge r/2\). Summing over carriers costs \(O(I_w/r)=O(W/r)\). The exact ball trace on that circle is a circular interval, whole circle, or empty; hence every uncaptured carrier query is hit.

The line case peels planes carrying more than \(h\) rich lines, with at most one shared site for distinct lines and at most one leaked site per noncontaining plane, and uses the residual weighted line incidence bound. Its interval nets are linear in the line order. Union the two nets for either carrier type. This proves (1) with all labels chosen from the original physical weighted set.

## 4. Scope, threshold menu and controls

For arbitrary unequal weights condition (1) is a real restriction. If much of the total weight is carried by a small support, its effective count is \(M=W/w\), not the nominal clone count. One cannot substitute a large total number of clones to force this theorem to apply to a small unweighted support at very low physical count threshold. Conversely for weights within fixed multiplicative bounds of a common scale, the effective cubic-root range is unchanged in order.

The same dyadic union of threshold representatives as in the unweighted theorem gives nested nets of size \(O(W/r)\) for every weight threshold satisfying (1), with no requirement that the underlying weights be integer. This still only handles queries with a constant weight share on one exact carrier. The independent replay validates weighted layer-cake equality, the \(m_t t\le W\) bounds, geometric peeling and leakage mass on actual rational plane/sphere/circle/line data with unequal weights. It checks actual selected-label ball hits; the asymptotic incidence estimates are the established primary theorems integrated analytically above, not empirical incidence fits.
