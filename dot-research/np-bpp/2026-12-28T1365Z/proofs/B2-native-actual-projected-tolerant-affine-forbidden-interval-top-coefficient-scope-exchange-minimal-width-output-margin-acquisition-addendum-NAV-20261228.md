# Top-coefficient scope acquisition for actual projected forbidden-interval certificates

NAV, frozen 2026-12-28. Concise continuation of the projected omitted-tail interval and bounded-VC prefix theorems. Analytic only; no new raw experiment.

## 1. Actual interval and exact scope exchange

For a designated actual readout \(y(x)=c+\sum_j a_jx_j\), \(x_j\in\{0,1\}\), with tolerance \(\epsilon\ge0\), orient each nonzero coefficient positive by complementing its Boolean variable and adjusting the constant. Delete zero coefficients. Thus
\[
y=m+\sum_{j=1}^k w_jt_j,\qquad w_j>0,\quad M=m+\sum_j w_j.
\]
The inversion from the oriented bits \(t\) to the original actual basis bits is retained.

For any partial pattern \(t_T\) on a subset \(T\) let \(T_1\) and \(T_0\) be its selected and unselected fixed indices. The exact minimum and maximum over all Boolean completions are
\[
l=m+\sum_{j\in T_1}w_j,\qquad u=M-\sum_{j\in T_0}w_j.
\]
The corresponding closed completion interval \([l,u]\) is exactly the midpoint interval \([\bar y_T-r_T,\bar y_T+r_T]\) in the prior projected-scope theorem; it is a containing interval for the discrete values, not necessarily their full attainable set.

Write \(J=[-\epsilon,\epsilon]\cup[1-\epsilon,1+\epsilon]\). An interval-certified projected forbidden pattern has \([l,u]\cap J=\varnothing\). Every actual completion is then forbidden. Its positive certification margin can be defined as \(\operatorname{dist}([l,u],J)>0\); this margin is exact rational.

If \(p\in T\), \(q\notin T\), and \(w_q\ge w_p\), replace the fixed index \(p\) by \(q\), fixing its new oriented bit to the old value and leaving every other fixed bit unchanged. If the old bit was 1, the lower endpoint increases by \(w_q-w_p\) and the upper endpoint is unchanged. If the old bit was 0, the upper endpoint decreases by \(w_q-w_p\) and the lower endpoint is unchanged. In both cases the new completion interval is a subset of the old one. It remains nonempty since the new pattern has Boolean completions. Therefore an existing interval certificate remains valid and its certification margin does not decrease.

Fix any decreasing order of the positive weights, using actual IDs to break ties. Let \(T_h\) be the first \(h\) indices. Any interval certificate with scope of size \(h\) can be exchanged into \(T_h\) by repeatedly choosing an index of its current scope outside \(T_h\) and replacing it by an absent index of \(T_h\). The weight inequality always holds, and the number of discrepancies decreases by one. A certificate of width less than \(h\) can first be extended by fixing additional arbitrary bits; shrinking a completion interval preserves exclusion and margin. We conclude:

* There exists an interval-certified forbidden partial pattern on some scope of size at most \(h\) **if and only if** one exists on \(T_h\).
* Among all these scopes and patterns, the maximum positive interval certification margin, if any, is achieved on \(T_h\).

The converse direction is immediate since \(T_h\) is itself an allowed scope. This is a statement about the actual interval proof system. A discrete completion set can miss an admissible bit value even if its containing interval intersects \(J\); we make no analogous exchange assertion for arbitrary true projected exclusions.

## 2. Mechanical budget and monotone search

Sort the actual coefficients once. For a prescribed width \(h\), enumerate only the \(2^h\) patterns on \(T_h\), computing their exact intervals. This decides existence of an interval certificate of width at most \(h\), returning an exact valid witness when possible. It can also return the maximum margin among such certificates, by evaluating and comparing the exact distances for the same patterns. The time is \(2^h\operatorname{poly}(\mathrm{input})\), rather than enumerating \(\binom{k}{h}\) possible scopes. When \(h=0\), test the full completion interval itself.

The existence predicate is monotone in \(h\) because the top sets are nested and fixing any extra bit shrinks the interval. A minimum width not exceeding a measured cap can be acquired by increasing \(h\), or by doubling the cap until success then searching between the last failure and first success (finally clipping to \(k\)). In the latter case the largest checked width is at most twice the minimum positive width, so the time is \(2^{O(h_*)}\operatorname{poly}(\mathrm{input})\) if the minimum \(h_*\) is found. An exceeded time cap yields UNKNOWN. If a fully tested cap has no interval certificate, no certificate of this type exists below that cap; this is not a statement that all exact projected patterns extend.

Alternatively use the earlier exact quarter-bit-gap test on the midpoint readout restricted to \(T_h\), at widened tolerance \(\epsilon+r_{T_h}\). It is an exact equivalent test for interval certificates whenever \(\epsilon+r_{T_h}<1/4\): a centered value is outside the widened union of the two closed bit intervals precisely when its entire radius interval avoids the original union. Under this hypothesis the test takes polynomial time even for large \(h\). The two-large test is also a valid one-sided witness outside this quarter regime, subject to the disjoint-interval hypothesis of the earlier proof. One can search the quarter regime monotonically (omitted tail radius decreases with \(h\)); certification of the absolute minimum over ALL smaller widths still requires exact tests on those smaller widths, not an unjustified extension of the quarter criterion.

For each found scope, return the exact forbidden pattern in the original basis-bit orientation and include its necessary clause in the actual local prefix algorithm. The enlarged support hypergraph acquires an edge on that scope. The previous bounded-VC/shattering-count proof then applies to this measured bank. All original designated local conditions remain in the final truth test. Acquiring one minimum-width scope per readout is sufficient for the resulting certificates, but it need not produce every possible useful edge or certify a small independence number whenever a bank of more scopes could have done so.

## 3. Strict use and limits

In the previous positive logical tiny-tail control
\[
y_{ij}=x_i+x_j+\delta\sum_{\ell\ne i,j}x_\ell,
\quad\epsilon=(k-2)\delta\le1/16,\quad 0<\delta<1,
\]
the two largest coefficients of each readout are precisely those on \(i,j\). The top-two pattern 11 has lower endpoint at least 2 and is forbidden. Thus the complete pair support bank, with independent-set count \(k+1\), is acquired by one top-two test per actual final readout, without searching all possible coordinate pairs for each of the many readouts. This strictly improves acquisition cost for that projected tolerant model; it is not a new raw physical example. The intermediate tolerant logical readouts and their scopes are as verified in the earlier proof.

The theorem finds short interval proof scopes quickly when present. It does not guarantee that a fixed small scope exists, that the resulting collection has low VC dimension, that actual omitted radii or owner-risk budgets are small, or that global factor coordination is easy. All such conditions remain explicitly measured.
