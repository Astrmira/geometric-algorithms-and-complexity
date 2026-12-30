# Sharp exterior-ellipse nets on arbitrary planar stock

**Theorem.** For $R\ge2$, the worst strong $1/R$-net size for strict exteriors of genuine planar axis-parallel ellipses on arbitrary finite planar stocks is
\[
 \Theta(R(1+\alpha(R))).
\]
The upper bound includes arbitrary nonnegative real weights, coincident labels, and both strict and non-strict exteriors. The lower bound already holds on strictly convex rational stocks, with all ellipses arbitrarily close to one prescribed ellipse in any nonempty open ratio interval, as for the existing interior convex-carrier lower theorem. The contrast is important: interiors on arbitrary planar stock have worst order $R\log R$. This resolves one branch of our C1 local diagonal pencil only, not the entire free ball problem.

## 1. Complementing a convex-carrier theorem

Read main `paper/geometric-transversals/chapters/05-ratios.tex`, Theorem `thm:convex-carriers`. Its primal upper is proved for each monotone convex/concave chain by forbidding five-term **exclusive** alternation between two trace labels. The chord-ratio argument forces a strict ratio order on any four-term alternation, and the fifth would reverse it. Straight pieces are interval tests.

For complementary traces (E'=Y\setminus E), (F'=Y\setminus F),
\[
 E'\setminus F'=F\setminus E,\qquad F'\setminus E'=E\setminus F.
\]
Hence the same no-five exclusive alternation holds for exterior marks. Neither the counting, guard, nor endpoint-repair lemmas of main `05-bucket.tex` Sections `sec:guards`, `sec:ends` need convexity of the individual full trace in their applications on one ordered carrier: they use the full trace and the order, constant VC dimension, an interval (J_i) of the common carrier, and the alternation exclusion. Here take (J_i=Y), (B_i=C_i), one group. The copies stay consecutive, and cannot create a new exclusive alternation. In particular the same (O(R(1+\alpha(R)))) upper applies verbatim to the exteriors. On a straight piece each exterior is a union of at most two intervals and regular rank sampling is linear.

Given fixed finite stock, exterior of an open or closed ellipse may be made strict by a small increase or decrease in the constant quadratic term. Both retain a genuine ellipse (positive level and positive definite quadratic part). Rational weights reduce to integer copies after scaling, and the chain argument is explicitly invariant under consecutive copies. For real weights approximate all weights simultaneously by rational values, e.g. total L1 error less than (1/(4R)) on normalized unit mass. Every old heavy range still has rational mass at least (1/(2R)) relative to a unit rational mass. Apply the upper at (2R). The finite-label hitting conclusion is for the old traces, which are unchanged. As usual $\alpha(CR)=O(1+\alpha(R))$ for any absolute constant (C).

## 2. Moving all mass to actual hull sites

This reduction works for the exterior of **any convex body** in fixed ambient dimension, regardless of the range family's VC properties. For each original point (p\in P) fix one convex representation in a set (S_p) of at most (d+1) actual extreme vertices of \(\operatorname{conv}P\), using Carathéodory. A hull vertex can represent itself. For a point with multiple labels, choose one actual label per vertex and transfer the masses of all labels in the same fashion. Each original weight (w_p) is split **equally**, not by the barycentric coefficients, among the elements of (S_p). Let (\nu) be the resulting weight measure. Total mass is preserved.

If a convex body (K) excludes (p), then not all of (S_p) belong to (K). This uses convexity both for open and closed bodies. Thus the transferred exterior mass satisfies
\[
 \nu(P\setminus K)\ge \frac{1}{d+1}\sum_{p\notin K}w_p.
\]
No geometric approximation or threshold margin is needed. In dimension two, if a test had original mass at least (1/R), its exterior has transferred mass at least (1/(3R)) on the convex carrier. Use the previous upper with (3R). Its chosen labels are original stock labels, so this is a **strong** net. Collinear or one-point hulls are simpler (at most two extreme points). The equal split prevents arbitrarily tiny barycentric masses from invalidating the absolute factor.

This reduction applies uniformly at all thresholds: the same vertex representatives and transferred measure are chosen before specifying (R). For a polynomial threshold window (k\in[N^{a},N^{b}]) with (0<a<b<1), each fixed-stock exterior family therefore contributes (O((N/k)(1+\alpha(N/k)))), uniformly sublogarithmic relative to ((N/k)\ln(N/k)) throughout the window. Unioning a net for this family with nets for other branches costs only this term.

## 3. Matching lower by reversing the cubic patch

Main `04-cubic.tex` provides the primal cubic table lower of order (R(1+\alpha(R))), and Section `sec:patch` realizes any finite strict cubic table (y_i<c(x_i)) by ellipses arbitrarily close to a common prescribed ellipse, on strictly exposed sites. Apply precisely its local change of coordinates to the **negated heights and cubics**: (y'_i=-y_i), (c'=-c). Let
\[
 D(s)=1+s^2,\quad X=(1+2s-s^2)/D(s),\quad Y=(1-2s-s^2)/D(s),
\]
and use its (t,u>0) small and the same (H_t) defined from coefficients (c'_j). The site's second coordinate is (Y(tx)-ut^3 y). Physical quadratic power
\[
 Z^2+W^2-2-2uH_t(Z,W)
\]
divided by (2ut^3) tends to (-y+c(x)). Hence a **strict exterior** of the actual ellipse realizes (y<c(x)), the original hard table. The quadratic coefficients remain (1-u c_3/4,1>0) for small (u). Its negative constant near (-2) confirms a genuine ellipse. The original strict-exposure and rational-rounding argument is unaffected by the sign of the perturbation. Positive axis scaling and translation preserve exteriors and set the prescribed ellipse. This is a direct transfer of the main cubic lower theorem, not a fresh independent proof of that combinatorial lower bound.

## 4. C1 scope and controls

Our fixed generic tangent shape on a nonumbilic surface has, for sufficiently small homothetic scale, exactly the local diagonal pencil traces with positive spherical-power coefficient (previous local trace limit packet). Negative definite quadratic part followed by an affine term and threshold is either an exterior of a genuine ellipse, full, empty or an exterior of a point (the latter has a constant-size net). Hence its entire negative definite branch now contributes only the sublogarithmic order above, including arbitrarily flat curvature ratios. Quadratics of zero determinant with one nonzero square and affine terms are 3-dimensional affine halfspace tests after a single monomial lift, and are linear (one lift per possible nonzero diagonal). This does **not** settle the indefinite branches or positive definite ellipses, nor the generic-shape limit's required stock-dependent small scale.

`replay.js` independently uses exact reduced rational arithmetic for a hull triangulation representation on seven physical planar stocks, then tests strict and non-strict exteriors of 665 actual axis-parallel ellipses. It verifies equal mass conservation, representative inclusion and the factor-three transfer; 28,420 label implications, 1,264 heavy transfers. The second control uses the reversed explicit cubic patch on six banks, a total of 1,920 exact signs and 96 strictly extreme physical sites. It also verifies 1,140 pair-exclusive words have length at most four. These are physical geometric controls, not numerical simulations or a large inverse-Ackermann lower series; that series is supplied by the stated main theorem.
