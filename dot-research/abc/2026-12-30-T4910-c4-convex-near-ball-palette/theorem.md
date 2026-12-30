# C4 — Strengthening full palette lower to convex-position stocks and arbitrarily small complete ball-parameter neighborhoods

This is a direct companion corollary to `c4_full_metric_palette_all_dimensions` (theorem SHA 28e363f1027bf0a06d76435cf18a38ef212316d17ea19e56a1353b84d9dd562f), using its actual spherical/off-spherical root-mask constructions and quantitative palette separation proof. The sharp exponents do not change: d(d+3)/2 for arbitrary stock and one less for exactly spherical stock. Additional restrictions are now both simultaneously allowed:

1. all stock labels are vertices in strictly exposed convex position; in the plane they may lie on a single arbitrarily small fixed real-analytic strictly convex arc close to a unit circle;
2. all designated query ellipsoids have their entire parameter vector arbitrarily near the same unit ball (not just near-round shape): choose scores with Q close to I, center close to zero, and squared radius close to 1.

Thus even restricting the query family itself to any positive open neighborhood of the unit ball in this full parameter space leaves the worst complete trace-retention palette power unchanged. The lower against arbitrary SPD palettes still holds by the companion proof. The rational, affine-GP, logarithmic-bit stock construction is retained. This is not a theorem for exact radius, exact volume or a lower-dimensional parameter subset.

## Convex position

For the sphere curve p(t) the usual outward radius p(t) is its strict support vector, because distinct unit points have dot product strictly less than 1.

In the off-sphere case the companion actual curve is q(t)=(1+η(t−t0)^D)p(t), D=d(d+3)/2≥5. Its value and first two derivatives at t0 agree with those of p. The tangent p'(t0) is nonzero, since the stereographic curve with first coordinate parameter t has nonvanishing derivative. For t near t0 define the normal
N(t)=q(t)−(q(t)·q'(t)/||q'(t)||²) q'(t).
It is perpendicular to q'(t) and nonzero after shortening the interval. At the base point,
N(t0)=p(t0),  N(t0)·q''(t0)=p(t0)·p''(t0)=−||p'(t0)||²<0,
using the two derivatives of ||p||²=1. By continuity shorten the interval J so N(t)·q''(s)<0 simultaneously for all s,t∈J. For any distinct t,s in this interval the scalar function x↦N(t)·q(x) is strictly concave on the interval and has derivative zero at t. Hence it strictly decreases in value away from t on either side:
N(t)·(q(s)−q(t))<0.
This supplies a strict global supporting hyperplane of the finite stock at each of its distinct labels, with all other stock points on the other side. In d=2 the signed curvature is strictly nonzero and constant sign on this shorter analytic arc as well, either by the same normal condition or direct continuity from p. Therefore the lower can be taken on an ordinary locally strictly convex analytic curve, and all finite stocks are in strict convex position. Shrinking J is harmless to the original ECT, generic root-set and rational-grid arguments.

## Entire witness parameter neighborhood

In the off-sphere proof, as all D roots approach t0, the entire score coefficient line tends to the sphere score ||x||²−1 (not just its matrix part). Normalize its actual positive quadratic sign and trace so Q→I, linear term l→0 and constant c→−1 uniformly across root tuples. Completing the square has center −Q^(-1)l/2 and squared radius centerᵀQ center−c, continuous at the base. Thus every actual query witness can be chosen with all three parameter pieces as close as desired to the same unit-ball values. The sign patterns and shape projection separation survive exactly, since these are positive scalar normalizations of the same root scores.

For the spherical stock, normalize each restriction score f_A to a coefficient vector of sup norm one. For any small positive ε, use the actual score
||x||²−1+ε f_A(x).
On the sphere its strict signs are exactly those of f_A. Uniform boundedness of all coefficients gives Q close to I, center close to zero, and squared radius close to one as ε→0, uniformly over all A; its nonempty negative set and SPD Q are automatic for sufficiently small ε. Positive ε does not alter the anisotropy projective direction. Both proofs retain the original rational near-round log-bit implementation (take fixed rational tolerances and sufficiently small rational ε).

## Exact supplemental control

The self-contained `replay.py` repeats the six finite d=2,3,4 on/off-sphere root-bank constructions with a separate near-unit-ball test: all entries of Q−I, center entries, and squared-radius deviations are each at most 1/100. The code independently computes rational derivatives of the rational point curve and the displayed normal N(t), and verifies N(t)·(q(s)−q(t))<0 for every ordered pair of distinct labels in all six stocks. It verifies every strict actual power sign and completing-square identity, and the exact split gap index sets of all 165 near-ball ordinary ellipsoids. Native exit 0: 2,782 strict exposed support tests, 165 genuine near-unit-ball parameter witnesses, and 3,426 exact label scores. This is a separate geometric control; the full root-set shape separation and logarithmic-bit quantitative proof are in the companion packet.
