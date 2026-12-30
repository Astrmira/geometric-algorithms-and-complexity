# C6: planar and outerplanar cross-cut graphs of quadratic kinetic lower-chain chords

## Theorem

Let s_1<...<s_k be distinct real horizontal coordinates and let height functions be arbitrary quadratics

    H_i(t)=a_i t^2+b_i t+c_i.

Call an unordered label pair exposed at t if the line through (s_i,H_i(t)),(s_j,H_j(t)) lies strictly below all other height points. This is exactly a strict lower-hull chord, with no intermediate or outsider point on its line. Its exposure set is open, because strict chord residuals are continuous functions of t.

For any real cut t0 form G(t0) whose edges are all pairs that are strictly exposed at some t^-<t0 and also at some t^+>t0. Then:

1. G(t0) is a subgraph of the lower hull edge graph of the single projected three-dimensional stock

       Q_i(t0)=(s_i,a_i,b_i t0+c_i).

   It is planar, with at most 3k-6 edges for k>=3.
2. If (s_i,a_i) are in strict convex planar position, the graph is outerplanar in their circular order, with at most 2k-3 edges and proper chromatic number at most three.
3. In this convex-position case, two geometrically crossing chords cannot have overlapping interiors of their exposure-time spans. In particular one cannot expose a chord, then a crossing chord, then the first chord again. This includes exposure sets with multiple disconnected windows.

The outerplanar edge bound is exactly attained by actual rational quadratic kinetic banks in which the full exposure graph, over the entire real axis, is K_k. Moreover these sharp examples may be taken with a_i=s_i^2, precisely the leading condition of the smooth quartic reciprocal kinetic-chord lift.

## Proof

At t^- and t^+, take strict supporting lines ell^- s+d^- and ell^+ s+d^+ of the same exposed pair. There is a unique 0<theta<1 with theta t^-+(1-theta)t^+=t0. Form their positive convex combination of support inequalities. All outsiders retain their strict positive gaps, and the two selected labels remain zero. Let

    u=theta (t^-)^2+(1-theta)(t^+)^2,
    ell=theta ell^-+(1-theta)ell^+,
    d=theta d^-+(1-theta)d^+.

The resulting strict support is exactly

    (b_i t0+c_i) + u a_i - ell s_i - d >= 0,

with equality precisely at the pair. This is a lower supporting affine function for Q(t0), with **positive unit coefficient of its height coordinate**, regardless of the slope signs or of the values u. Thus the pair is a true exposed lower edge of the three-dimensional convex hull.

The vertex projection onto (s,a) is injective. The lower hull projects to the regular subdivision of its planar projected stock: over each planar location in the convex hull, the lower boundary has a unique height. Projected lower edges therefore cannot cross in relative interior except by being the same edge. Indeed crossing projected edges would intersect at their common lower height, contradicting the face intersection property of distinct edges. Projection of one lower edge containing a distinct projected lower-hull vertex in its relative interior is similarly impossible for a strict two-contact support. This also covers a lower-dimensional hull. Thus all edges of G(t0) lie in a planar straight-edge graph, and when all projected sites are in strict convex position it is outerplanar. The conventional planar and outerplanar edge bounds, and outerplanar three-colorability, prove the first two claims.

The exposure span of a pair is the open interval between infimum and supremum of its nonempty exposure set, possibly unbounded. Every parameter in that interval admits exposed times on both sides (including any originally exposed parameter, by openness). If the spans of crossing chords overlap in interior, choose a cut in their intersection. The outerplanarity just proved forbids the two crossing projected edges. This proves the lifetime-order statement.

No optimality assumptions on the kinetic envelope or generic coefficient assumptions occur. Simultaneously visible chords merely represent different strict supporting lines, and each lower-hull pair remains valid under the positive convex combination.

## Sharpness and a genuine full complete local graph

Use the local strict-pair micro profile from the monograph tree. Choose k>=3, M>=max(16,k+2), Q_i=M^(12(k-i)), s_i=i, and

    H_i(T)=i^2 - (16k^2/Q_i) T + T^2/Q_i^2.

For any pair a<h write D=(h-a)^2, rho=D/(16k^2), and take the two positive witness times

    T^-_(a,h) = Q_h rho,
    T^+_(a,h) = Q_h(16k^2-rho).

At either witness the large adjustment of the h-th height is

    -16k^2 (T/Q_h)+(T/Q_h)^2 = -D+rho^2.

Subtract the line 2a i-a^2 from all heights. Its residuals at a,h are both small: at a because Q_a/Q_h>=M^12, and at h because the residual is exactly rho^2<=1/256. For every i<h other than a, the last two adjustment terms have absolute value at most

    16k^2 * (16k^2/M^12) + (16k^2/M^12)^2

which is smaller than 1/64 with the stipulated M (and much smaller for the original large M). For i>h, the ratio T/Q_i is at least M^12/(16k^2), greater than 16k^2, so the adjustment is nonnegative. Consequently every other residual is at least (i-a)^2-1/64. The line interpolating the two actual residuals at a and h has absolute value at i at most 1/64 plus ((1/64+1/256)/(h-a))*|i-a|. It lies strictly below (i-a)^2-1/64 whenever i differs from a,h, as |i-a|>=1. Hence both witnesses are strictly exposed lower chords. This proves every pair in K_k appears over the time axis, with two explicit rational witness times.

At the cut T0=Q_k=1 every star edge (a,k) has T^-<1<T^+, so belongs to G(1). The quadratic leading coefficients 1/Q_i^2 form a strictly convex increasing sequence in i. As T tends to either positive or negative infinity every consecutive pair is strictly exposed (divide heights by T^2 and use the strict convex sequence). Thus G(1) also contains the consecutive path edges. Their union is the fan triangulation of the old convex polygon, with exactly (k-1)+(k-2)=2k-3 edges. The proved bound forces equality. In particular the cut bound is sharp even for a bank exposing the full K_k over all parameters.

On positive times transform t=1/T and multiply all heights by t^2>0:

    H'_i(t)=t^2 H_i(1/t)=s_i^2 t^2-(16k^2/Q_i)t+1/Q_i^2.

Every pair still has both reciprocal witnesses, and cut t=1 contains the same fan. Thus sharpness holds even with the leading coefficient a_i=s_i^2 that arises in the actual quartic macro realization bridge.

## Geometric implication for C6

In the smooth quartic macro realization, for a fixed macro leaf a and its opposite macro coordinate t, the common normal is

    (p,q)=(3(a+t)/D,6/D), D=a^2+4at+t^2>0.

Any micro stock (s_i,B_{i,1},B_{i,2}) has normalized local heights

    D(s_i^2-p B_{i,1}+q B_{i,2})
    = s_i^2 t^2+(4a s_i^2-3 B_{i,1})t+
      (a^2 s_i^2-3a B_{i,1}+6 B_{i,2}).

Thus the projected coordinates are always (s_i,s_i^2), strictly convex. The theorem rules out letting all local chords be exposable through macro neighbors on both sides of the same macro-coordinate cut: only an outerplanar graph of such two-sided chords is possible. The complete set of pairs can still be exposed over all neighbors' parameter positions, as the sharp construction shows. Hence this is a genuine restriction on reciprocal pair scheduling, not a ban on the smooth macro construction or a general C6 independence lower bound.

## Independent exact replay

The native checker computes the exact strict exposure windows of every local pair by isolating the roots of every outsider chord residual quadratic, then evaluating rational points in all intervening open cells. Root intervals with a common root are joined only after an exact polynomial gcd check; every pairwise support evaluation is rational. It tests cuts separated from nonexact isolated roots, chooses actual strict exposed times on both sides, and computes the explicit convex-combination support of the projected three-dimensional pair. All outsider gaps are checked exactly. For convex projected stocks it additionally tests every pair of cross-cut chords for proper crossing, and verifies that the t=1 graph is **exactly** the sharp fan, not just equal in edge count.

There are four original and four reciprocal complete-K_k stocks with k=4,7,10,13, and three unrelated arbitrary rational quadratic-height stocks k=7,10,13. In total 1232 exact cut tests, 818 full per-pair strict exposure windows, 15375 actual projected lower-edge certificates and 146424 strict projected outsider gaps all pass. All eight complete-pair banks expose every one of their pairs and attain exactly the outerplanar edge bound at cut 1; the independent arbitrary banks satisfy the general planar bound. This is not merely a sampled approximate kinetic envelope.

Run `python3 check.py`.
