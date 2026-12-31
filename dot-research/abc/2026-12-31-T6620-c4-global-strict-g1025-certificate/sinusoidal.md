# Reciprocal anisotropic midpoint directions obey an exact common sinusoidal motion law

Let r>1 be the common true axis scaling of the two reciprocal endpoint maps relative to their geometric midpoint, diag(1,1/r) and diag(1,r). For a nonzero midpoint chord v=(X,Y), let θ be its direction angle relative to the physical horizontal principal axis modulo pi. Let u,v' be the signed actual low and high angular motions in radians (each lies in (−pi/2,pi/2), opposite signs), and S=v'−u, D=−u−v'. The angle S is itself the relative endpoint motion, within (−pi/2,pi/2), because the two endpoint chord vectors have strictly positive dot product.

Represent planar vectors as complex numbers. If z=X+iY, the product of the high endpoint chord and conjugate of the low endpoint chord is exactly

 (X+i rY)(X−iY/r) = X²+Y² + i(r−1/r)XY.

Its argument is S, so the **literal common sinusoidal law** is

 tan S = ((r−1/r)/2) sin(2θ).                       (1)

In any shared midmetric chart with unknown principal axis angle α, replace θ by θ_chart−α. Therefore all tan S values of a physical chord inventory belong to the same two-dimensional harmonic form A sin(2θ_chart)+B cos(2θ_chart), where A²+B²=(r−1/r)²/4. This is stronger than simply bounding every chord independently in the signed convex hull. In particular, for any three chord angles the literal trigonometric determinant condition is

 tan S1 sin(2(θ2−θ3)) + tan S2 sin(2(θ3−θ1)) + tan S3 sin(2(θ1−θ2))=0.   (2)

This follows by linear dependence of the sine/cosine column vectors and remains valid if some directions are parallel.

Similarly the product of the two endpoint signed motion complex numbers, relative to the midpoint, is

 ((X+i rY)(X−iY)) ((X+iY/r)(X−iY))
  = (X²−Y²)²+2C X²Y²+i(C−2)XY(X²−Y²),

where C=r+1/r. Its argument is the sum of the endpoint motions, −D, which lies in (−pi/2,pi/2). Hence

 tan(−D) = [ (C−2) sin(2θ) cos(2θ)/2 ] /
            [ cos²(2θ)+(C/2) sin²(2θ) ].             (3)

This recovers the sign of the imbalance directly from the sign of the sine and cosine factors. Wherever S and D are nonzero, D<0 precisely when |S| strictly increases with θ, and D>0 when |S| strictly decreases, since differentiating (1) shows sign S' = sign cos(2θ). Thus (S,D) determines which of the four principal angular quarter-arcs contains the chord. This complements the explicit single-chord r and slope inverse.

## Exact four-chord LP disjunction (no unknown axis or contrast)

Since atan is strictly increasing, the strict superlevel set of S in the physical projective direction circle is always empty, full, or a **single circular arc** (a sine wave of one period around that circle). It cannot contain two alternating directions and omit the other two. More formally, for any cyclic order θ1,θ2,θ3,θ4 (distinct), we cannot have min(S1,S3)>max(S2,S4), nor its opposite. A threshold between those values would give an impossible disconnected cyclic arc. This remains true for ties or r=1 (all motions zero).

For four labels whose angular order is known by transitive closure of the strict triple order in the chart, each prohibited pattern therefore has four closed linear alternative children: one of the two purported highs is <= one of the two purported lows. The actual S comparison requires no axis variable and no explicit phase term because S_e−S_f=(θH_e−θL_e)−(θH_f−θL_f) in common normalized angular units; the common phase adjustments cancel. The checker directly regenerates these four exact affine rows, with prefix complements for the first-success partition. Selection of the quartet, high/low sense and numeric bottleneck score changes no geometric coverage.

## Independent exact physical controls

replay.py uses the exact real class4 KKT-nearby strict upper witness and two independent rational coordinate banks (one with parallel chords). It checks (1) and (3) as literal rational complex products, without angle approximations, for four actual positive reciprocal metric anisotropies. Equation (2) uses the rational sin-double-angle identity 2 det(v_j,v_i) dot(v_i,v_j)/(norm²v_i norm²v_j). All three-chord identities are recomputed exactly. For three rational rotations of each stock's projective chart cut, the chord directions are sorted by oriented determinant signs within the half-turn, and both four-label strict alternating patterns are independently excluded using the exact rational tan S values. Results: 336 literal reciprocal motion formulas, 39312 exact three-direction sinusoid equalities, and 1474200 four-direction no-alternation checks. This is an actual geometric motion law, not a proof that an arbitrary compatible angular vector is a physical stock.

This exact law gives a new coupled condition for C4; no global eight-point contrast bound is claimed before the full seven-class certificate.