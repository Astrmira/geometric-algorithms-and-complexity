# Exact pair pseudodisk compatibility, axis-translation window and prescribed shape-table width

**Scope.** C4, two planar axis-parallel ellipse shapes with arbitrary translations. This is independent of the solved seven-site critical quotient. It answers the exact pairwise geometric compatibility question for an arbitrary prescribed shape palette, gives a new computable global upper bound in terms of its minimum pseudodisk partition, and quantifies the loss of clearance at the affine slope-three boundary. It does not close the unrestricted inner-affine primal strong-net order.

The current main source `paper/geometric-transversals/chapters/05-global.tex` establishes the pseudodisk sufficient criterion for affine laws of absolute slope at least three; it applies the triangle circumradius product and planar support theorems. The new result treats any two distinct axis vectors, proves the converse, and yields exact translation intervals.

## 1. Pair characterization

For a shape with positive horizontal and vertical semiaxes (a,b), set
```
u(a,b)=a/b², v(a,b)=b/a².
```
Two shapes are **compatible** if every pair of their distinct translated ellipse boundaries has at most two common points. Identical sets, if repeated, are treated as one geometric boundary; distinct translates of equal shape cause no problem.

**Theorem.** The two shapes are compatible exactly when the points (u,v) are comparable in the product order. Equivalently, after possibly exchanging the labels, their axes satisfy a'≥a,b'≥b and
```
a'/a ≤ (b'/b)²,  b'/b ≤ (a'/a)².
```
When they are incomparable, there are translations with exactly four transverse intersections.

*Proof of sufficiency.* Let A=ln a,B=ln b and s=(A−B)/2,g=(A+B)/2, and similarly for the primed pair. The displayed log cone is equivalent to |g'−g|≥3|s'−s|. Indeed comparability of u,v is comparability of (A−2B,B−2A); inverting this two-by-two map shows the log axes are ordered oppositely to those coordinates, with the stated cone. If s'=s, a common anisotropic linear transformation sends both ellipses to circles, and distinct circles meet at most twice. Else suppose there were three common points. They are noncollinear, as a line meets a strictly convex ellipse boundary at most twice. The linear map diag(exp(−s),exp(s)) has determinant one, thus preserves the triangle area, and transforms the three common points to a triangle on a circle of radius exp g. Its side-length product equals four times its area times the circumradius. For a fixed side vector (h,k), the derivative of its transformed log length with respect to s is
```
 (exp(2s) k²−exp(−2s) h²)/(exp(2s) k²+exp(−2s) h²).
```
Its absolute value is at most one and strictly less than one if both components are nonzero. A noncollinear triangle has at least one non-axis-aligned side. Integrating the sum of its three log derivatives over a nonzero interval therefore gives the strict opposite inequality |g'−g|<3|s'−s|. Contradiction.

*Proof of necessity.* If the semiaxes order oppositely strictly, the concentric ellipses meet four times transversely. Indeed solving their two linear equations in X=x²,Y=y² yields X,Y>0, and the gradient determinant is nonzero. If only one semiaxis is equal, exchange axes so b'=b,a'>a. Translate the larger horizontally by any d with 0<d<a'−a. The left-left and right-small/left-large boundary equations in each half-plane give one root each:
```
sqrt(1-y²/b²)=d/(a'−a) and d/(a'+a),
```
both strictly in (0,1) and distinct, hence four transverse intersections. If both axes strictly increase but the cone fails, exchange axes if needed so a'/a>(b'/b)². The exact theorem below supplies the four intersections. This proves both directions, including equality in the cone.

## 2. Exact one-axis translation interval and finite-clearance behavior

Normalize by scaling axes separately, so the smaller shape has semiaxes (1,1), the larger (A,B), A≥1, B>1. Their centers are (0,0) and (d,0), d≥0. Define for 0≤y≤1:
```
D(y)=A sqrt(1-y²/B²)-sqrt(1-y²),
S(y)=A sqrt(1-y²/B²)+sqrt(1-y²).
D0=A−1, Db=A sqrt(1−1/B²), S0=A+1.
```
At positive y<1 the only possible intersections are left-left when d=D(y), or right-small/left-large when d=S(y). The other large boundary cannot meet the smaller by A≥1, B>1, d≥0 (right-large strictly outside except trivial A=1,d=0,y=0). Every interior positive-y root has its negative-y reflection. S strictly decreases between its endpoints S0,Db.

If A/B²≤1, D strictly increases on positive y<1. Its positive root domain between D0 and Db is disjoint from that of S between Db and S0. Thus horizontal translations never give four transverse crossings, irrespective of whether vertical translations might.

Now put k=A/B²>1. The strictly increasing ratio sqrt(1−y²/B²)/sqrt(1−y²) starts at one and tends to infinity. The derivative of D has the sign of that ratio minus k; consequently D strictly decreases and then increases, with unique interior minimum at
```
y*²=(k²−1)/(k²−1/B²).
Dmin=sqrt((B²−1)(A²/B²−1)).
```
The formula follows by sqrt(1−y*²/B²)=k sqrt(1−y*²). In particular 0<Dmin<min(D0,Db). This also follows from exact identities
```
D0²−Dmin²=(A/B−B)²,
Db²−Dmin²=B²−1.
```

**Exact theorem.** There are four transverse boundary intersections precisely for
```
Dmin < d < D0.
```
For d below min(D0,Db) but above Dmin there are two positive D roots. If Db<D0, then for Db<d<D0 there is one positive D root and one positive S root. At Db in the open window the two upper/lower small apex intersections are transverse (small gradients vertical, large gradients with nonzero horizontal component), and there are two other interior intersections. Outside the window there are at most two crossings, or at the endpoints at least one tangency; the endpoint d=Dmin has two tangent intersections at ±y*, while d=D0 has tangency at y=0. This list exhausts all intersection possibilities, because the horizontal intervals already enumerate the boundary sides. Every interior root away from y* is simple; d=D0 and d=Dmin are excluded from the transverse claim.

The window width in normalized center distance is exactly
```
W_x=(A/B−B)²/(A−1+sqrt((B²−1)(A²/B²−1))).
```
In physical units multiply by the smaller horizontal semiaxis a. At B=1, A>1, the formula continuously gives the exact interval (0,A−1) and width A−1, by the equal-vertical-axis argument above.

For a fixed B>1 and A=B²(1+ε), ε↓0, write J=1−1/B²:
```
y*²=2ε/J+O_B(ε²),
W_x=B² ε²/[2(B²−1)]+O_B(ε³).
```
This follows directly from the rational expression in k and the square-difference formula; no numerical optimization is needed. In a horizontal aligned-center drawing the onset of four intersections has height scale sqrt(ε) but a quadratically small permissible center translation window. This is a scoped geometric clearance law, not a universal finite-precision lower bound for arbitrary translations/orientations or arbitrary nets. In particular the near-threshold window may be smaller than a fixed coordinate lattice even though the pair is geometrically incompatible.

## 3. Exact combinatorial partition and strong-net consequence

For an arbitrary finite palette of prescribed axis vectors, consider the product poset on the positive points (u,v). A subpalette is pairwise compatible iff it is a chain. Therefore the minimum number of palette groups each giving a pseudodisk family under all translations is exactly
```
w = maximum cardinality of a pairwise incomparable subpalette.
```
This is more explicit than an appeal to Dilworth. Sort by nondecreasing u with nondecreasing v ties. A pair of distinct positions is incomparable exactly when its v values descend strictly. Set L_i = 1+max_{j<i, v_j>v_i} L_j, taking maximum of the empty set as zero. Then w=max L_i is the length of a longest strictly decreasing v subsequence. For equal L_i the v coordinates are nondecreasing, giving a partition into w chains, while a longest descending subsequence requires w groups. All comparisons use only rational cross products for rational axes, not log evaluations. A reverse-rank Fenwick maximum tree computes the labels and predecessors in O(n log n) total comparisons after sorting, with exact chain and antichain witnesses.

Equivalently, a chain's logarithmic points (g,s) lie on a graph s=f(g) with Lipschitz constant at most 1/3; g is injective on distinct shapes and |s'-s|≤|g'-g|/3 is exactly the cone. Linear interpolation or a Lipschitz extension gives a shape law indexed by log geometric mean, even if the aspect s itself backtracks. Thus w also equals the minimum number of these inverse-parameter Lipschitz laws needed to cover a finite palette. An infinite palette of finite width gives the same conclusions on every finite instance.

Apply the source's pseudodisk planar support/linear strong-net theorem to each of the w classes. In the primal orientation all classes use the same threshold n/R and common point sample; the union of their linear nets is a valid net. In the dual orientation a point of total depth at least n/R is of relative depth at least 1/R in at least one nonempty group, because otherwise summing the group depths gives less than n/R. Union of the classwise nets again works. Consequently
```
P(S,R), D(S,R) = O(R min{w,1+ln R}),
```
using the universal fixed-VC-dimension upper bound in the second term (with absolute constants for pseudodisk families). This bound is independent of the span, number of centers, or palette size beyond w. Repeated identical shapes do not affect the palette poset. It is an upper bound, not a claim that w characterizes or lower-bounds the strong-net cost. Infinite width can occur within a compact regular law of linear net cost; the open inner-affine primal asymptotics are not resolved by this bound.

## 4. Independently reproducible rational controls

`c4-shape-poset-replay.py` uses Python fractions plus exact integer square roots to bound every radical. It checks 81 integer axis pairs and all 3,240 unordered distinct shape pairs: 596 compatible, 1,296 strictly opposing, 648 one-axis-equal, and 700 nested four-crossing witnesses with positive rational center-distance clearance. For the nested case it computes rational y*² and uses strict rational enclosure D(y*)<d<min(D0,Db). For opposed axes it checks exact positive squared crossing coordinates and nonzero gradient determinant. For one-axis-equal it checks exact distinct y² roots. The 16 near-cone tests use B in {101/100,2,10,51/50}, ε=B^{-2}10^{-m} for m in {3,6,12,20}; the exact equality and compatible-side controls are separate. The worst required square-root decimal precision is 64. On 200 seeded random palettes of at most nine of the same shapes, dynamic width and its chain/antichain witnesses agree with exhaustive subset enumeration.

Run `python3 c4-shape-poset-replay.py`. The exact output is in `c4-shape-poset-replay.txt`. These controls independently witness the strict geometry and the combinatorial formula on finite cases; the universal statements follow analytically from sections 1–3.
