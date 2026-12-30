# Metric transport of the interior-parameter plane navigation FPT

## Statement and scope

The independently reviewed virtual-bridge-tree FPT algorithm (A3-general-interior-FPT-virtual-bridge-tree) extends from Euclidean distance to the following ordinary planar geometric metrics, retaining the same 2^{O(k²)} n^{O(1)} operation bound for exact rational signed-price plane navigation with k strictly interior sites and no three collinear in the straight-edge chart:

1. **Every normed plane**, including nonstrictly convex, nonsmooth, and distance-tied norms such as ℓ₁ and ℓ∞. Count exact distance comparisons as an oracle if the norm is unspecified; polynomial bit complexity holds for norms with polynomial-bit exact comparison on rational sites (e.g. the standard integer-p norms and rational polyhedral norms).
2. **Hyperbolic plane in the Klein disk**, with geodesic edges represented by straight chords. Rational Klein coordinates permit exact rational distance comparisons.
3. **Spherical plane in a gnomonic chart of an open hemisphere**, provided all pairwise site distances are nonobtuse (≤π/2, including equality). Its short geodesic edges are straight chords in the chart, and rational chart coordinates permit exact rational comparisons.

The price model remains rational signed prices, including required/forbidden purchases. True geodesic/metric length prices are supported in the exact-real comparison model, not a new polynomial-bit result for sums of irrational lengths. Parameter k is the number of strictly interior sites of the chart convex hull (equivalently geodesic convex hull in the stated straight-geodesic models).

The extension is proved below rather than assuming Euclidean angular formulas remain valid. In fact the Euclidean shortcut “all responder rays make an acute Euclidean angle with the target ray” fails even for a simple norm, and the open-semicircle premise itself fails for unrestricted spherical hemisphere stocks. The new ray preprocessing is different.

## 1. Exact local conditions actually used by the FPT proof

The geometric proof of the FPT solver needs three metric-dependent facts.

**(A)** Each true response set for s→t lies in an open angular semicircle at s, and replacing the true set by its smallest angular interval preserves the feasible plane graphs when all ordered demands are retained.

**(B)** A nonempty bought interior-induced component of a feasible graph must attach to at least two distinct hull vertices.

**(C)** The smaller-distance comparisons used to construct these intervals can be performed in the claimed computational model.

All other parts of the proof use only straight noncrossing geometric graphs, the convex hull, virtual connecting triangulations/bridges and their outer boundary orders, angular-gap feasibility, and additive prices. In particular none of its flip, annulus, child-cap, or tree-state arguments uses a Euclidean formula for distance. We establish (A) and (B) directly, then (C) for each metric.

## 2. General convex-ball angular lemma, including flat boundaries

Work in an open convex plane chart. Suppose every strict metric ball needed for the proof is an open convex subset of the chart; for any site x, target t, the point x belongs to the closure of its strict ball B(t,d(x,t)) and not its interior, and these strict balls are nested by their radii. These facts are true for the metrics specified below. Edges are straight segments in this chart.

For a demand s→t, let D=B(t,d(s,t)). A supporting line at its boundary point s puts the open convex D strictly on one side, so every true responder ray lies in an open angular semicircle, even when the ball is not strictly convex. The smallest closed angular interval containing them is unique if there is more than one distinct ray and is a singleton otherwise (no three sites collinear). The target itself is a responder, so the interval is never empty.

We show that a false response edge cannot occur in **any** plane graph serving all interval rows. Suppose a ray to u lies in the response interval for s→t but u is not a true responder. It is strictly between the two extreme true rays (the no-collinear condition also handles a singleton interval). Its ray meets the segment joining the two extreme responders at a positive point v∈D, since the angle spans less than a semicircle and D is convex. As s belongs to the closure of D, the entire segment (s,v] lies in D (open convexity). Since u is outside D, u is beyond v on this ray. In fact the intersection of the full line su with D lies in the relative interior of segment su: the supporting line at s puts the negative ray outside, and any point of D beyond u would force u∈D by convexity. This proves the crucial finite-segment property without circularity or strict convexity.

The target t is not one of s,u and does not lie on their line (no three collinear). The two extreme responder rays straddle this line, so choose p to be a site on the side opposite t minimizing d(p,t). At least one true responder lies there, hence d(p,t)<d(s,t) and p∈D. Let D'=B(t,d(p,t))⊂D. No site on p's side lies in D' by the choice of p. Neither s nor u lies in D', and no third site is on their line. Therefore every true responder for p→t lies strictly on t's side.

Consider any candidate w whose ray at p lies in this latter angular interval. Its ray meets a positive point v' in the segment of its extreme true responders (or the unique responder in the singleton case), inside D' on t's side. If w lies no farther than v', the closure/interior convexity property gives w∈D', so as a *site* it lies on t's side by p's minimizing property. In that case segment pw crosses line su in the interior of D (both p and w lie in D). If w lies farther than v', the initial segment pv' already crosses the line inside D. In either case pw crosses it properly at a point of D; the earlier finite-segment property implies it properly crosses su, not just the extension of the line. Thus if su is bought, row p→t has no interval responder that can be bought without a proper crossing. Since every row is retained, any plane graph meeting all interval rows cannot buy su.

This excludes every fake response edge, establishing (A). Actual-feasible graphs trivially satisfy all interval rows and conversely interval-feasible plane graphs now have only true hits. This is the main Euclidean false-ray argument with each geometric dependency stated explicitly; no curvature or strict convexity was silently used.

**Exact angular preprocessing differs from Euclidean:** sort all rays CCW, then sort the true responder rays in that order. In a non-singleton set within an open semicircle, there is exactly one gap between consecutive cyclic responder rays of angle >π. Remove this gap and take its complementary closed interval. No three collinear excludes angle π; the long gap is recognized by a negative determinant of its two consecutive ray vectors. This uses the supporting semicircle without claiming it is centered on the target ray. A singleton is handled directly. The old dot-positive-to-target shortcut is not generally correct.

## 3. Attachment lemma for *every* planar norm, including nonstrict norms

There is a simple directional lemma specific to dimension two. Fix a norm ||·|| on R², a nonzero vector v, and a linear functional w with kernel span(v). Choose a vector z with w(z)=1 minimizing ||z|| on that affine line; it exists since the norm is coercive. Every x has a unique expression x=bz+τv. For any real b, bz minimizes the norm on the line w(x)=b: if b≠0 divide by b and use norm homogeneity and symmetry, and if b=0 the zero vector is a minimizer. Thus the convex function f_b(τ)=||bz+τv|| has a minimum at 0. For τ≤0, convexity implies f_b(τ−1)≥f_b(τ) (the function is nonincreasing as τ moves toward its minimum from the left). Consequently

    ||x−v|| < ||x||   implies   τ>0.

All such x lie in a common open halfplane bounded by the line span(z) through the origin. This argument needs neither differentiability nor strict convexity; a minimizing interval is allowed.

Suppose p lies in the convex hull of hull sites h_i and another distinct a is strictly closer than p to **every** h_i. Set v=a−p and x_i=h_i−p. Then ||x_i−v||<||x_i|| for each i; the directional lemma puts all x_i in the same open halfplane through 0. This contradicts 0 being a convex combination of x_i. So p cannot be strictly dominated in all hull directions. In a strictly progressing navigable graph, a bought interior component with only one hull attachment a forces this forbidden dominance for any p in that component, since every path to a distinct hull target must pass a. Zero attachments contradict connectedness. This proves (B) for all planar norms.

Norm balls are open convex by definition; their boundaries have the claimed closure property by homogeneity (or the segment toward the center). Thus §2 proves (A), and for a norm admitting exact comparison we obtain (C). For integer-p norms compare sums of |coordinate differences|^p, and for a rational polyhedral norm use its specified finite maximum of rational linear functionals. In these cases rational coordinates give polynomial-bit exact comparisons. For arbitrary norms the claim is relative to an exact distance-comparison oracle, not a uniform bit-complexity assertion about all norm representations.

## 4. Hyperbolic plane in the Klein model

The chart consists of |x|<1 in R²; take the standard hyperboloid lift (1,x)/sqrt(1−|x|²) in Lorentz coordinates. Geodesics are intersections of the hyperboloid with planes through the origin, hence their central projections are straight segments in the chart. The distance formula is

    cosh d(x,t) = (1−x·t) / sqrt((1−|x|²)(1−|t|²)).

The projected geodesic convex hull is the Euclidean convex hull. With target t and radius r, put A=cosh²(r)(1−|t|²)>0. The open ball in the Klein chart is precisely

    (1−x·t)² + A|x|² < A,   |x|<1.

Indeed both factors in the distance comparison are positive. It is an open convex sublevel set of a strictly convex quadratic, intersected with the open disk. Smaller balls remain nested; the source at equality lies in their boundary with the required closure property (strict interior contains t, and convex interpolation toward it enters the ball). Thus §2 applies in the Klein chart.

For any fixed pair a,p, the set of target positions x closer to a than to p is the affine-open halfplane

    (1−a·x)/sqrt(1−|a|²) < (1−p·x)/sqrt(1−|p|²),

intersected with the disk. This follows by cancelling the common positive x factor and monotonicity of cosh. If it contained every hull vertex, convexity would put p in it, contradicting d(p,p)=0. This proves (B). For rational Klein coordinates compare two candidates' exact rational values (1−u·t)²/(1−|u|²); the shared target denominator cancels and square preserves the positive order. Thus strict distances, ties, supporting interval comparisons and all geometric halfplane predicates remain exact polynomial-bit operations. The FPT algorithm applies to plane geodesic navigation in this chart.

## 5. Spherical plane in a gnomonic chart: nonobtuse stocks, including equality

On the open hemisphere use the lift (1,x)/sqrt(1+|x|²); great-circle geodesic arcs within the hemisphere project to straight segments. The spherical angle-distance comparison uses

    cos d(u,t) = (1+u·t) / sqrt((1+|u|²)(1+|t|²)).

For r≤π/2 let A=cos(r)sqrt(1+|t|²)≥0. The strict spherical ball of radius r within this hemisphere projects to

    1+x·t > A sqrt(1+|x|²).

Since A≥0 the right side is convex, and subtracting the left affine function makes an open convex sublevel set. At r=π/2, A=0 and the set is an ordinary affine-open halfplane. Nesting and the closure property hold; t is interior, and the source at equality is approached along its convex segment to t. Since every source-target pair is nonobtuse, all smaller response balls occurring in §2 have radii ≤π/2 as well. The angular lemma therefore applies including boundary right angles.

The preference set of targets x closer to a than to p is the open affine halfplane

    (1+a·x)/sqrt(1+|a|²) > (1+p·x)/sqrt(1+|p|²),

by monotonic decrease of cos on [0,π]. Its convexity again gives (B). For rational chart coordinates with all site pairs nonobtuse, the numerator 1+u·t is nonnegative. Hence compare the exact rational keys (1+u·t)²/(1+|u|²) in **reverse** order (larger means closer), including zero numerators. Thus (C) holds.

The nonobtuse hypothesis is not dispensable by the same argument. For the exact gnomonic sites

    s=(−2,0), t=(2,0), a=(−3,3), b=(−3,−3),

with no three collinear, the source-target distance is obtuse. The candidate numerators of s,a,b against t are all negative. Their squared cosine keys without the common target denominator are 9/5, 25/19, 25/19, respectively. Since the numbers are negative before squaring, the lower magnitude gives the larger cosine: a and b are both true responders, as is t. Their rays from s are (4,0), (−1,3), (−1,−3), with strictly positive dependence

    (4,0)+2(−1,3)+2(−1,−3)=0.

They cannot fit in an open semicircle. Also the midpoint c=(−3,0), a test location not an added site, has negative numerator and squared key 25/10>9/5, so is not in the response ball even though a,b are. Thus the projected obtuse response ball need not be convex, and the actual semicircle premise fails on a four-site stock. This does not show that a different algorithm for unrestricted spherical stocks is impossible; it defines exactly the limit of this transport.

## 6. Independent exact metric replay

The companion integer/BigInt replay uses the full virtual-bridge-tree FPT algorithm with a new metric comparator and the corrected semicircle preprocessing. It independently enumerates every plane edge subgraph in each bank and checks **both** literal true distance-row feasibility and filled angular-row feasibility, asserting their equivalence at every complete graph leaf. It computes the actual optimum from true rows only, checks the DP cost against it, and checks every recovered mask directly. It also checks the interior dominance obstruction on every tested pair, exact comparison ties and target-dot failures.

The 59 banks use n=5–7 (plus targeted small boundary banks) across Euclidean comparison, ℓ₁, ℓ∞, ℓ₃, the rational hex norm max{|x|,|y|,|x+y|}, hyperbolic Klein and nonobtuse spherical gnomonic metrics. All coordinates and costs are integers or rational-chart integer scalings; Klein and spherical comparisons use signed BigInt rational cross products and no floating hyperbolic or trigonometric evaluation. The bank generator includes an exact gnomonic nonobtuse boundary stock with two ordered zero-cosine candidate pairs, near-Klein-boundary points at 0.99 and 0.98 horizontal radius, and a normed-plane bank where an actual responder ray fails the Euclidean dot-positive-to-target shortcut.

Across these banks: 54 feasible and 5 infeasible optima, 1,753,344 complete independent graph leaves with **exact true/interval equivalence at every leaf**, 31 distance ties, 2 zero-cosine ordered candidates, 25 true-response violations of the old Euclidean target-dot shortcut (including ℓ₁,ℓ∞,hex and one gnomonic case), 144 fake angular response incidences, and 658 direct interior/other-site dominance checks. The FPT run made 662,084 physical spoke-order checks, 459,018 scan states and 30,318 sector pairs; all optima and recovered masks matched. A separate tiny exact replay verifies the unrestricted obtuse spherical counterexample.

The proof extends the metric classes, not the general-position assumptions: proper straight/geodesic crossings and no three collinear in the appropriate chart are still required. The spherical nonobtuse bound is a scope condition, not stated as necessary for every possible stock or other algorithm.