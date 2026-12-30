# Shifted ellipsoid strengthening of fixed-ray affine-cap conversion

Fix a ray origin \(c\), distinct labeled points \(x_i\) whose nonzero rays \(v_i=x_i-c\) are pairwise distinct up to positive scalar multiple, and a finite family of strict affine cap witnesses. Suppose along each positive ray all the prescribed score signs are retained precisely for the open radius interval \(t\in(L_i,U_i)\), with zero and infinity allowed as endpoints. The intervals are obtained by intersecting the strict linear inequalities in \(t\) from all witnesses. They contain 1 whenever the original stock satisfies the witnesses.

The earlier centered ellipsoid test required \(Q\succ0\) and placed its center at the ray origin. The following stronger convex test allows a different ellipsoid center without making the ray origin variable. Use an arbitrary symmetric positive-definite \(A\) and arbitrary vector \(b\), with quadratic
\[
 f(c+v)=v^TAv+b\cdot v-1.
\]
The origin of the rays is strictly inside the ellipsoid \(f=0\). Completing the square gives its center \(c-\frac12 A^{-1}b\) and positive squared scale \(1+\frac14 b^TA^{-1}b\). Conversely every positive-definite ellipsoid containing \(c\) strictly inside has such a representation after dividing its quadratic equation by the positive number \(-f(c)\).

On every nonzero positive ray, the upward quadratic \(t^2v_i^TAv_i+t b\cdot v_i-1\) has one strictly positive root and one negative root (their product is negative). Its positive root is in \((L_i,U_i)\) if and only if
\[
 L_i^2 v_i^TAv_i+L_i b\cdot v_i-1<0,
 \qquad
 U_i^2 v_i^TAv_i+U_i b\cdot v_i-1>0 .
\]
The lower test is automatic at \(L_i=0\); the upper is automatic at infinity. Every finite test is strict affine linear in the entries of \((A,b)\). Thus radial realization of all the fixed witnesses on a common ellipsoid containing the ray origin is exactly the intersection of these open halfspaces with the positive-definite cone on \(A\), with no nonlinear coordinate fitting needed in the feasibility stage. This is exact for given scores and rays, not a general necessity when scores or rays may change.

The ambient dimension is \(d(d+1)/2+d\); applying Helly to each label's allowed set intersected with \(A\succ0\) gives at most \(d(d+1)/2+d+1\) labels as an infeasibility subfamily. In dimension four there are fourteen variables and the label Helly threshold is fifteen. Rational feasible data admits rational coefficients by strict openness, although the ray roots may be quadratic algebraic numbers. Applying the nonsingular ellipsoid-to-sphere affine map retains all cap witness signs. If one label is strictly excluded from all these caps, stereographic projection from its image produces the requested ordinary balls on the other labels, by the same inverse-projection calculation as for a centered ellipsoid.

## Actual strict three-cap control separating centered from shifted feasibility

Use center/ray origin zero and the following six rational 4D labels:
\[
 (1,0,0,0),\quad(-2,0,0,0),\quad
 (-1/2,1,1/4,1/4),\quad(-1/2,1/4,1,-1/4),\quad
 (-1/2,-1/4,1,1/4),\quad(-1/2,-1,-1/4,1/4).
\]
Their four prescribed affine score witnesses (coordinates denoted \(x,y,z,w\)) are:
\[
 x+20y-9/10,\quad x+20z-11/10,\quad
 -x+20y-19/10,\quad -x+20z-21/10 .
\]
There are six labels, so exactly 24 score-label inequalities are checked, all strict. The positive sets (zero-based labels) are respectively \(\{0,2,3\},\{2,3,4\},\{1,2,3\},\{2,3,4\}\). Label 5 is excluded from every cap. Two witnesses deliberately certify the same triple; this is a fixed-witness retention test. The constraints on the positive and negative \(x\)-axis labels require their absolute projected radii to lie respectively in \((9/10,11/10)\) and \((19/10,21/10)\). A centered ellipsoid necessarily has equal absolute radii in opposite directions; these two disjoint intervals therefore prove centered infeasibility, independently of all the other labels.

In contrast, all six labels already lie on the shifted ellipsoid
\[
 \tfrac12x^2+y^2+z^2+w^2+\tfrac12x-1=0.
\]
It strictly contains the ray origin and has center \((-1/2,0,0,0)\). Its positive ray roots are exactly 1 on the listed raw points, hence all score intervals are respected. The exact replay verifies all finite endpoint tests, the strictly signed affine scores, distinct positive rays, and the explicit unit-sphere map
\[
 (x,y,z,w)\longmapsto ((2x+1)/3,(2\sqrt2/3)y,(2\sqrt2/3)z,(2\sqrt2/3)w).
\]
The squared norm identity is checked using rational arithmetic. Stereographic projection from the sixth transformed label makes the prescribed three-label traces on the other five labels actual ordinary balls. This shows the enlargement from centered to shifted metric feasibility is strict for actual cap witnesses. It does not show centered realizability fails for those traces if one changes the witnesses, and is not a solution of the unrestricted H16 problem.
