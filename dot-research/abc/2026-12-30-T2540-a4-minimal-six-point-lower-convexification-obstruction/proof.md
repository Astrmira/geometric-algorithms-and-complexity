# Lowering the sole lower-hidden support point can strictly worsen maximum downward-pair depth

**Scope.** The local quantity is the maximum, over distinct pairs in a fixed uniformly weighted finite support of ℝ^3, of the minimum number of labels in a downward closed halfspace containing both. A downward halfspace has the form z <= a x + b y + c. Strictification on a finite stock preserves its trace. This is a falsification of an iterated vertical lower-convexification strategy, NOT a new bound on the global infimum delta_down. Only one height changes and all projected locations remain fixed.

## 1. The six-point example

Label A,B,C,D,E,F as 0,...,5, with coordinates
 A=(-2,0,0), B=(0,1,2), C=(-1,0,t), D=(1,-2,1), E=(1,1,-2), F=(0,-2,0).
The projected convex hull consists of A,F,D,E,B in circular order, and C is the sole interior projection. There are no three collinear projections. In particular B and F have the extremal x=0 chord with y in [-2,1]. All five outer sites are lower-exposed whatever t.

The lower face of the other five containing the projection of C is AEF: its affine height is -(x+y+2)/2, and the other two sites lie strictly above. The projection of C has strictly positive barycentrics (5/8,1/4,1/8) in AEF, with height -1/2. Thus C is lower-hidden for t>-1/2, lies in the interior of the lower face at t=-1/2 (not a lower hull vertex), and is strictly lower-exposed for t<-1/2. This last assertion follows because at its projection the minimum of all convex combinations of the other five has height -1/2, and strict vertical separation of C below the lower envelope yields a downward supporting slope.

## 2. Exact upper at t=2

At t=2, every pair has a strict downward cap of at most three labels. A compact certificate is the table where the triple specifies a plane through those stock points; the mask is the cap after an arbitrarily small affine perturbation of that plane (listed in labels 0,...,5):
| pair | triple | mask |
|--|--|--|
|01|014|01|
|02|124|02|
|03|024|035|
|04|014|04|
|05|034|05|
|12|023|124|
|13|023|134|
|14|014|14|
|15|013|145|
|23|024|235|
|24|023|124|
|25|024|235|
|34|135|34|
|35|024|35|
|45|013|45|

For each row the plane's strictly below labels are precisely the mask outside the triple, and the chosen pair's labels in the triple are exactly the mask intersection with the triple. No fourth site lies on any of these planes. Because the projections of the three sites are noncollinear, interpolate a small height perturbation +epsilon at the desired triple labels and -epsilon at the undesired ones. Sufficiently small epsilon preserves all nonzero signs and makes the entire mask strict. The independent BigInt replay constructs these perturbations explicitly, verifying each sign.

BF crosses the projection of AE at (0,2/3). Its height there is 16/9, whereas AE has height -4/3. Every downward cap containing BF must contain at least one of A,E: otherwise its affine ceiling at that intersection lies strictly below the interpolation along AE but at least as high as the interpolation along BF, a contradiction. Thus the maximum is exactly 3 at t=2.

## 3. A uniform obstruction even before C becomes lower-exposed

BF also crosses CD at (0,-1), at height 2/3 along BF and (t+1)/2 along CD. For every real t<=1/3, the same argument forces a BF-containing downward cap to contain at least one of C,D. The two blockers {A,E} and {C,D} are disjoint, so every such cap has at least four labels. Equality of heights at t=1/3 is included: if both blocker endpoints were strictly outside a closed downward cap, their interpolation would still be strictly outside. The obstruction holds also when C is still lower-hidden, e.g. t=0. Every height t<=-1/2 making C at least lie on the lower surface also satisfies this obstruction. Consequently lowering the only hidden point to the lower surface, or below it to expose it, strictly increases the original maximum pair depth from 3 to at least 4. The exact finite controls give maximum 4 at t=0 and t=-1. It does not claim that changing several heights, projections, or weights cannot obtain a better stock.

## 4. Six is the smallest possible generic-projection size of this type of monotonicity failure

For n=2 or n=3 every pair can be isolated by a sufficiently steep slope separating the projection of its segment from the remaining point, since no three projected sites are collinear. For n=4 and nonconvex projections, every pair segment is projected disjoint from the complementary segment; their projected strong separation permits isolation by a steep downward cap, so the maximum is 2. For four convex projections, the diagonals cross; the higher diagonal needs at least one endpoint of the lower. Conversely at least one of the other two labels can always be excluded by a steep slope on the appropriate side of the pair line. Hence the maximum is always 3, independent of heights. For n=5, projected K5 must have a crossing (no three collinear, and 10 > 3*5-6 planar edges), giving the same lower bound 3. For any pair, among its three other labels two lie on the same strict side of its projected line, and a steep slope excludes them both, giving upper bound 3. Thus for n<=5 with generic projections maximum depth is independent of heights. The six-point stock above is genuinely the first possible size.

## 5. Exact replay

Files: A4-lower-convexification-six-point-obstruction-replay.js and -data.json. Run Node on replay.js to obtain the exact JSON. On each of t=2,0,-1, enumerate all 20 projected noncollinear triples and use integer residual D z - (z_i L_i+z_j L_j+z_k L_k), with positive D and integer oriented barycentric numerators L. All other residues are nonzero. To strictify a chosen subset of the triple, use residual M*r - e where e = sum(+/- L_i) and M = 1+max_label |e|. At the triple this gives the desired strict signs; nonzero r retains its sign. All 60 triple tests, 90 explicit strict cap updates, 45 final pair witnesses and the lower-face barycentric checks pass. The minimum enumeration is exhaustive because each strict trace cell in the three-dimensional slope/intercept parameter arrangement has pointed closure: the normals (x_i,y_i,1) span ℝ^3. Its closure therefore has a vertex, and precisely three planes meet there by genericity. The signs at the non-tied labels remain fixed; exactly the required tied labels can be selected by the same affine perturbation.

The proof of the obstruction itself uses only the compact t=2 table, the lower face formula, and the two disjoint blockers. It does not rely on the completeness characterization for the enumeration.

Prior source: main paper/geometric-transversals/chapters/17-segment.tex and 17-depth.tex distinguish unrestricted general support from convex-position pair-depth arguments. The exact delta_down conversion and blocker equality are preceding dot results; this construction directly shows why an unconditional height-only push of hidden labels onto the lower surface cannot bridge them.