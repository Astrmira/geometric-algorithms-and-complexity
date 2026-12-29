# C1/C3: score-overlap and coarse common-order necessity for the genuinely near-rich trace family

## Statement and connection to the far-integral bound

Use the separable-sum trace setting of the preceding result `c3_far_integral_no_lacunarity`: a bounded-degree polynomial or bounded-positive-denominator rational test
\[
                            f(X)+g(Y)<0
\]
on a finite labeled planar stock, with only the first coordinate's logarithmic span-to-minimum-positive-gap ratio bounded by \(N^C\). Angular precision and axial lacunarity are unrestricted. The far/elementary trace family at any threshold consists of traces for which **some valid separable representation** marks at least a fixed fraction \(\delta\) as elementary or far-dominant, as defined in that result. Since equivalent separations of the same trace may be used, this includes adding a constant to \(f\) and subtracting it from \(g\), even if the original query has a named physical realization such as a cylinder ball. The transformed signs are exactly those of the same physical test and retain bounded-degree rational or polynomial format. Removing rows nearest roots in the far decomposition or exceptional angular columns only makes these rows/columns elementary, so they do not invalidate the argument below.

Let \(H\) be an original trace of \(n\ge1\) labels which is **not** in the far-rich family: every valid representation of it has strictly fewer than \(\delta n\) elementary/far marks. We prove a new geometric necessary condition on every representation and every bounded monotonicity product of its coordinate domains. It does not prove a near-boundary integrated upper bound.

In one representation set
\[
       A_i=g(Y_i),\qquad B_i=-f(X_i),\qquad
       m_i=B_i-A_i>0,\quad i\in H .
\]
The positive \(m_i\) is the magnitude of the negative score, not a Euclidean distance. Define the score interval \(I_i=(A_i,B_i)\). There is a small constant \(\kappa>0\), depending only on the degree and angular denominator bounds used in the far definition, such that the expanded score intervals
\[
                 I_i^+=[A_i-\kappa m_i,B_i+\kappa m_i]
\]
satisfy
\[
           \boxed{\displaystyle
          \max_{h\in\mathbb R}|\{i\in H:h\in I_i^+\}|<\delta n.}
          \tag{1}
\]
The same holds for the unexpanded intervals. Let \(D\) be their maximum overlap depth (integer, so \(D<\delta n\)). For any subset of \(m\) hit labels lying in one strictly monotone product where \(f\) decreases and \(g\) increases (reflect coordinates to obtain these directions if needed), let \(I\) be the number of strictly inverted coordinate pairs amongst those labels. Then
\[
                    \boxed{I\le (D-1)m.}                   \tag{2}
\]
Sort the labels by the two increasing coordinate orders in this product, breaking ties as specified below, and let \(p_i,q_i\in\{1,\ldots,m\}\) be their ranks. The rank-displacement bound is
\[
             \boxed{\sum_i |p_i-q_i|\le 2(D-1)m.}          \tag{3}
\]
For every integer \(1\le q\le m\), subdivide each order into \(q\) consecutive nearly equal rank buckets, both using the same size cuts in the two orders. Then the number of labels which do not lie in corresponding diagonal buckets is at most
\[
                   \boxed{\displaystyle O(\sqrt{Dmq}+q).}
                   \tag{4}
\]
For a monotonicity product of size \(m\ge\gamma n\), this is at most \(O(m\sqrt{\delta q/\gamma}+q)\). Thus a far-poor trace forces coarse common-order structure in each positive-mass monotonicity component, uniformly across its different valid witnesses. It is not the assertion of a globally fixed order across different queries, nor the assertion that almost all labels form one coordinatewise increasing chain. The examples below demonstrate why these would be stronger and unjustified.

## 1. Constant-shift invariance gives the expanded-interval depth bound

For any real \(h\), replace
\[
                  f_h(X)=f(X)+h,\qquad
                  g_h(Y)=g(Y)-h .
\]
Their sum is unchanged. For rational summands adding/subtracting a constant also preserves their positive bounded denominators and the fixed degree bound. At a label \(i\in H\), \(f_h=h-B_i\) and \(g_h=A_i-h\). If \(h\in[A_i,B_i]\), both quantities are nonpositive and at least one is strictly negative. These labels are elementary for the shifted representation (same-sign accepted product, or an exceptional zero/root row or column). Thus if a witness has many score intervals containing one \(h\), it admits one shifted representation with those hits elementary, regardless of individually tiny margins.

The slight expansion in (1) also works. Recall the constants in the far decomposition of the preceding theorem: on any nonexceptional angular component the actual \(|g_h|\) lies between \(\alpha C_1 d^e\) and \(\beta C_1 d^e\), with \(\alpha,\beta>0\) depending only on bounded format, \(C_1>0\) its component coefficient, and the far ratio threshold is \(D_1\) in \(|f_h|/(C_1d^e)\). This includes exponent zero, whose far pieces are handled by univariate rectangles. If \(h\in[A_i-\kappa m_i,A_i)\), then \(0<g_h\le\kappa m_i\), \(f_h=-m_i-g_h<0\), and
\[
          \frac{|f_h|}{|g_h|}\ge1+\frac1\kappa,\qquad
          \frac{|f_h|}{C_1d^e}\ge\alpha(1+1/\kappa).
\]
For \(h\in(B_i,B_i+\kappa m_i]\), the inequalities are reversed: \(0<f_h\le\kappa m_i\), \(g_h=-m_i-f_h<0\), and
\[
         \frac{|f_h|}{C_1d^e}\le \beta\,
                              \frac{\kappa}{1+\kappa}
                              \le\beta\kappa.
\]
Choose once and for all \(0<\kappa<\min\{\alpha/(2D_1),1/(2\beta D_1),1\}\). Thus the left expansion gives a genuine far-interior mark, and the right expansion a genuine far-exterior mark, except where a removed axial root row or exceptional angular column makes the label elementary anyway. This uses actual values of the shifted functions and hence does not need either precision or regular spacing of the data.

For any \(h\) all labels of \(H\) whose expanded intervals contain \(h\) are therefore marked elementary or far under this **same** shifted witness. The near-rich hypothesis, which quantifies over all witnesses, gives (1).

This also implies a score-residual moment bound. Let \(W=\max_{i\in H} B_i-\min_{i\in H} A_i\). Integration of the expanded interval depth gives
\[
 (1+2\kappa)\sum_i m_i
                =\sum_i |I_i^+|
                \le \delta n(1+2\kappa)W ,
          \qquad\text{so}\qquad
                 \boxed{\sum_i m_i\le\delta n W.}          \tag{5}
\]
For every score window \([p,q]\), similarly \(\sum_i|I_i\cap[p,q]|\le\delta n(q-p)\). This measures a relative residual density in score space; it is not the C2 moving-equation mean endpoint.

## 2. Overlap graph bounds coordinate inversions

Take any subset of \(m\) score intervals. Its overlap graph is an interval graph of maximum open-interval depth at most \(D\). Order by increasing right endpoint. For an interval \(I=(a,b)\), all of its neighbors later in this order have right endpoints at least \(b\) and left endpoints strictly below \(b\). Together with \(I\), they share some point just below \(b\): take a point above the largest of their finitely many left endpoints and below \(b\). Therefore there are at most \(D-1\) such later neighbors. Counting edges at the earlier endpoint gives at most \((D-1)m\) edges, including arbitrary right-endpoint ties.

Now consider a strictly inverted coordinate pair \(X_i<X_j,\ Y_i>Y_j\) in a monotonicity product where \(f\) decreases and \(g\) increases. Then \(B_i<B_j\) and \(A_i>A_j\). Both labels are genuine hits, so
\[
                       A_j<A_i<B_i<B_j.
\]
In particular \(I_i\) is contained in \(I_j\); this pair is an overlap edge. This proves (2). For decreasing/decreasing or increasing/increasing directions, reflect the appropriate coordinate first to put the hit relation in the decreasing/increasing form. All original rank multiplicities remain valid. On a constant-function product the original trace there is already a union of rectangles and hence elementary; the nontrivial near components are taken in strictly monotone pieces. A nonconstant polynomial or rational with isolated derivative zeros is still strictly monotone on the corresponding monotone interval, so there is no need to discard all tangencies.

Define the first rank order by sorting the reflected \(X\), then reflected \(Y\), then a fixed distinct label identifier. Define the second by sorting reflected \(Y\), then reflected \(X\), then the same identifier. An inversion between these two complete label orders is exactly a strict coordinate inversion. In particular ties in either coordinate do not add artificial inversions, and repeated positions tie in the same order.

Starting from the first ordering, adjacent swaps can sort it into the second in exactly \(I\) swaps (standard inversion sorting). The sum of absolute displacements from the target ranks changes by at most two per adjacent swap, and is zero at the target order. Hence the initial footrule is at most \(2I\le 2(D-1)m\), proving (3) independently of tie multiplicities.

For (4), choose an integer distance \(h_0\ge1\). A label whose first rank lies farther than \(h_0\) from every internal bucket boundary, and whose rank displacement is at most \(h_0\), cannot land in a different bucket in the second order. There are at most \(O(qh_0+q)\) ranks within \(h_0\) of the boundaries, and (3) gives at most \(2Dm/h_0\) labels with displacement greater than \(h_0\). Take \(h_0=\lceil\sqrt{Dm/q}\rceil\), or the trivial cap \(m\), to obtain (4). If \(m\ge\gamma n\), use \(D<\delta n\le\delta m/\gamma\).

This gives a fixed quantitative interpretation of "almost common order": at any coarse rank resolution \(q\) with \(\delta q/\gamma\) small, most of the component lies in matching diagonal rank blocks. It does not imply small displacement for every label, or few exceptional labels when \(q\) is much finer than \(1/\delta\).

## 3. Consequence for the genuine C1 full-window obstruction

The preceding far-integral theorem gives, for any fixed \(\delta>0\), total cost \(O(N L^2/J^{1/64})\) of hitting all elementary/far-rich traces, where \(L=\ln N\), \(J=1+\ln L\), under the one-coordinate log-gap-span hypothesis and arbitrary angular precision. Suppose a single stock has full-log price throughout a fixed polynomial threshold window \([N^a,N^b]\), \(0<a<b<1\). As established there, except for thresholds of total harmonic weight \(O(L/J^{1/64})\), removing the far-rich family leaves a near-rich family with a fixed positive fraction of the full \(R\ln R\) price.

Equations (1)–(4) now apply to *every trace in that expensive residual family*, for every valid witness of the trace and every heavy monotone product component. Thus a hypothetical all-window full-log construction on one-coordinate-controlled stocks cannot simply reuse the existing far-only lacunary lower mechanism. The remaining family must present score intervals of low overlap under all constant reassignments between the separated summands, and simultaneous near-monotone rank structure within its components. One may choose any fixed arbitrarily small \(\delta\) first (with consequent constants in the far bound), so this is an asymptotically stringent necessary condition. In a sequence of such hypothetical stocks one can let \(\delta\) tend slowly to zero by a standard diagonal choice of sizes so that the far-integral term remains negligible; no quantitative uniformity in those constants as \(\delta\downarrow0\) is asserted.

These near-rich, almost-common-order structures may help a future multi-query grouping estimate, but no such estimate is inferred solely from (1)–(4). In particular each trace's monotonicity domains and order buckets may vary, and different traces may use completely different rank rectangles and witness functions. The open near-cancellation problem is precisely about controlling that simultaneous family, not merely the per-trace inversion count.

## 4. Independent controls, and limitation of the structural condition

The script `replay.js` constructs isolated score intervals, separated blocks of nested score intervals in a linear polynomial-sum model, and an actual true circle-cylinder Euclidean-ball realization of the same nested-block behavior. The physical realization takes a fixed quadratic axial score decreasing on the chosen small interval, and a rational stereographic angular function increasing on its chart. Rational bisection selects actual angular coordinates giving the desired descending scores inside each block. The script independently compares the literal three-coordinate Euclidean power to the separated expression, with 40 exact physical powers.

In the four controls there are 202 strict hits, 5,941 pair-overlap tests, and 378 strict coordinate inversions, all 378 accompanied by verified interval containment. The shift-expanded intervals are explicitly tested at their endpoints and inter-endpoint midpoints; 5,002 expanded membership checks include 4,194 elementary two-negative cases and 808 actual opposite-sign far-dominance cases. Every shift preserves the actual total score. The maximum overlap depth is exactly the chosen block size (1, 4, 7, 4 respectively), even after the fixed small expansion. The edge/inversion numbers attain \(\frac12 n(D-1)\) in each nested-block example, so the order of magnitude \(Dn\) in (2) cannot be improved using interval-depth information alone. The four residual integral inequalities are independently verified. The fine-rank bucket control also shows why coarse resolution is essential: matching original block buckets have zero off-diagonal labels, while substantially finer buckets can have almost every label off-diagonal because each individual block reverses its internal order.

These examples verify sharp-order local structure given low score overlap under one representation and all its constant shifts. They are **not** asserted to be traces with no other far-rich witness. In fact a trace may have another representation not sharing these score intervals. The necessity theorem uses the stronger every-witness assumption, which is exactly what remains after paying for the far-rich traces. The physical example is a finite algebraic control of the mechanism, not an asymptotic lower construction for the near-rich family.

