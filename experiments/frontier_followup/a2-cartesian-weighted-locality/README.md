# A2: exact finite locality and width algorithm for weighted quasi-uniform Cartesian grids

Let \(P=X\times Y\) in the Euclidean plane, with finite strictly ordered rational axis menus. Any undirected edge is a candidate with arbitrary nonnegative rational price. A selected \(su\) pays source-target demand \((s,t)\) iff \(\|u-t\|<\|s-t\|\), with exact strict comparisons. Let \(h\) and \(H\) be the smallest and largest consecutive gaps across the two nontrivial coordinate axes, and put \(\Gamma=H/h\). For \(\Gamma<3\), choose an integer \(K>12/(3-\Gamma)\).

**Theorem.** It suffices to retain only demands with \(\|s-t\|_\infty\le(K+1)H\), and then only physical edges of length \(<2\sqrt2(K+1)H\). Consequently a sweep gives the exact arbitrary-weight optimum in time
\[
 2^{O(w L^3)}\operatorname{poly}(n,\text{bit length}),\qquad
 w=\min(|X|,|Y|),\qquad L=\lceil3(K+1)\Gamma\rceil .
\]
This is FPT in sweep width and the reciprocal gap from \(\Gamma=3\), in particular polynomial for fixed thinness and ratio bounded away from 3. It permits genuinely nonseparated spacings, including meshes where the [axis-only LP](../a2-axis-menu-exact/README.md) has unbounded weighted approximation ratio. No bounded integer-coordinate range, bounded total span, or metric edge-weight model is assumed. We do not claim a sharp algorithmic transition at ratio 3.

## 1. Two complementary exact dominance tests

Write \(\delta=u-s\). An edge paying the true nearest axial target in direction \(i\) with gap \(g\) satisfies
\(\|\delta\|^2<2g|\delta_i|\le2\delta_i^2\), with \(\delta_i\) correctly signed; the Cartesian menu ensures \(|\delta_i|\ge g\). In particular \(|\delta_{\perp}|<|\delta_i|\). Reflect axes so that the target offset from \(s\) is \((X_0,Y_0)\ge0\). If \(X_0-Y_0\ge H\), every edge paying the nearest horizontal axis demand also pays this target: its target dot product is at least \(|\delta_i|(X_0-Y_0)\ge g|\delta_i|\), which strictly beats \(\|\delta\|^2/2\). The vertical case is symmetric. Targets with one coordinate zero are already handled by the true near axial demand. Therefore a far target not covered by these rules has \(|X_0-Y_0|<H\); if it lies outside the claimed box, then **both** coordinates exceed \(KH\).

It remains to cover those genuinely far near-diagonal targets. Let \(a,b\) be the nearest positive grid gaps, and \(c,d\) the nearest negative gaps (take virtual gap \(H\) in an absent direction). With origin at \(s\), every edge's closed nonpaying halfplane contains the **actual local rectangular** box
\[
 V=[-c/2,a/2]\times[-d/2,b/2].
\]
Indeed, in any coordinate the same-sign projection on this box contributes at most \(\delta_i^2/2\) by the nearest-gap inequality, and opposite signs only reduce it. Thus an edge which does not pay \(t\) does not pay any point of \(\operatorname{conv}(V,\{t\})\), including boundaries.

Let \(r=Y_0/X_0\), so \(|r-1|<1/K\). At \(x=a\), the rays from rectangle corners \((-c/2,b/2)\) and \((a/2,-d/2)\) to \(t\) intersect at heights
\[
 ra+(1-\lambda_+)(b+rc)/2,\qquad ra-(1-\lambda_-)(d+ra)/2,
 \quad
 \lambda_+=\frac{a+c/2}{X_0+c/2},\quad
 \lambda_-=\frac{a/2}{X_0-a/2}.
\]
Both lambdas are nonnegative and at most \(3/(2K)\). The true **nearest corner** \((a,b)\), not a synthetic ray point, lies between those heights if
\[
 r(2a+(1-\lambda_+)c)\ge(1+\lambda_+)b,\qquad
 2b+(1-\lambda_-)d\ge(1+\lambda_-)ra.
\]
For the first compare \(h(3-4.5/K)\) to \(H(1+1.5/K)\); for the second compare \(h(3-1.5/K)\) to \(H(1+3/K)\) using \(K\ge3\). Both inequalities follow strictly from \(K>12/(3-\Gamma)\). Hence the physical nearest corner \((a,b)\) is in the convex hull and within \(H\) in the infinity norm. **Any** edge paying it pays the original far target, by the nonpaying-halfplane contrapositive. This uses the separate four local gaps; using only an inner symmetric square gives a weaker ratio-2 test. Exact ties and all weights are respected.

This gives an equivalent family of original demands even when two-faced local axis overlaps obstruct a pure matching reduction. If an edge pays a retained target, the strict triangle bound \(\|u-s\|\le\|u-t\|+\|t-s\|<2\|s-t\|\) yields the stated edge crop. Nonnegative costs allow every other edge to be omitted. The test is a safe sufficiency theorem, not a necessary condition for local representability.

## 2. Exact sweep, including long-range geometry and rational costs

Orient the sweep across the longer of the two index axes, retaining \(w\) sites per column. As successive coordinates are separated by at least \(h\), every useful candidate edge spans at most \(L\) indices in each axis. Each source has at most \(O(L^2)\) retained demands. At column \(c\) introduce and choose once each edge whose rightmost column is \(c\) (including within-column edges). These \(O(wL^2)\) binary choices update the satisfaction bits of all retained demands at either endpoint. A source at column \(c-L\) is forgotten after checking its entire demand mask, because no later choice can touch it. A mask for the at most \(w(L+1)\) active sources plus the least sum spent in this state is sufficient: all past effects on future choices are mediated by the mask. At the end require every remaining live demand satisfied. Rational cost addition/comparison and the initial exact squared-distance tables use polynomial bit complexity. The physical edge graph is not approximated: the crop is proved by §1.

## Replay

Run python -B check.py and compare stdout with RESULTS.json, with no third-party dependencies. Forty random nonuniform rational-cost grids are compared to exhaustive full-geometry optimum; the nine-point weighted instance with zero axis-relaxation cost has exact true optimum one. A 2,704-site irregular rectangle of gap ratio 2.3 checks far non-axis convex-hull witnesses directly against every candidate at their source using integer/Fraction arithmetic. These are algorithm controls, not a lower bound for ratio \(\Gamma\ge 3\) or a solution for arbitrary planar coordinates.
