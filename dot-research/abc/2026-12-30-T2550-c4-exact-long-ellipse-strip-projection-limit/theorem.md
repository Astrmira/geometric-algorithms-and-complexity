# Exact long-axis limit of planar rotating ellipse weak piercing, with finite strip certificates

Let C be a nonempty compact planar center region, b>0 fixed, and let τ_a(C,b) be the least size of a finite arbitrary planar point set meeting every **open** ellipse of semiaxes a≥b with center in C and arbitrary rotation. Let τ_∞(C,b) denote the analogous weak piercing number for the infinitely long open strips

    {(x): |v·(x−c)|<b},    c∈C, |v|=1.

The piercing points need not be centers or belong to C. Strong ε-nets and finite-stock metric palettes are different problems.

## 1. Exact stabilization, not just an order-of-magnitude limit

For a finite nonempty inventory S define its projection covering radius

    r(S,C) = max_{c∈C, |v|=1} min_{p∈S} |v·(p−c)|,

which is a maximum by continuity and compactness. Define also M(S,C)=max_{p∈S,c∈C}|p−c|. Then S covers all these open strips iff r<b, with strict uniform margin. Since all ellipses lie inside their corresponding strips, every finite ellipse piercing inventory is also a strip piercing inventory. Conversely if r<b, for every pair (c,v) a minimizing p∈S has actual squared ellipse power at most

    r²/b² + M²/a².

Thus the very same inventory covers all open ellipses whenever a²>M²/(1−r²/b²), a≥b. In particular τ_a is nonincreasing in a and **eventually equals τ_∞ exactly**: τ_∞ is finite (a finite b-disk cover of compact C suffices) and, being a positive integer minimum of a nonempty set of cardinalities, is attained by some finite S. There is no assertion that one a threshold works for all C, or for simultaneous changes of C or b. The strictness and compactness prevent a boundary-equality limit from masquerading as an open-strip cover.

## 2. Finite angular certificate for arbitrary rational inventories

Suppose C is the convex hull of h rational vertices (including possible one-point or segment cases), S={p_i}_{i=1}^m arbitrary rational points. For each unit v write [L(v),U(v)] for the projection interval of C, and x_1(v)≤...≤x_m(v) for the sorted S projections. The maximum nearest-point projection error over [L,U] occurs at either endpoint or at a consecutive midpoint (x_i+x_(i+1))/2 in [L,U]. This follows because nearest-point absolute distance is piecewise linear in the projected coordinate with slopes ±1; local maxima can occur only at consecutive midpoints. Thus for a fixed v one evaluates the endpoints exactly and all such included midpoints.

One needs only the following explicit finite set of projective directions to find r(S,C) exactly:

* perpendiculars to all nonzero differences p_i−p_j, c_i−c_j of inventory or center vertices;
* perpendiculars to all nonzero differences 2c_l−p_i−p_j for i≤j (including i=j);
* parallels to all nonzero differences p_i−p_j and c_l−p_i.

Indeed partition the circle by the first two kinds of directions, each with both signs. In any open angular interval all projection orders, fixed endpoint labels, nearest-point labels at interval ends, signs of their endpoint differences, and inclusion of each consecutive midpoint are fixed. Persistent identical linear forms only give permanent ties; they can be assigned a fixed label. There r(v) is the maximum of finitely many fixed linear functions of the unit vector v: positive-signed endpoint differences or consecutive half-differences. Their maximum over the closed arc is attained either at a boundary ray or where v aligns with the nonzero function vector. If a function identically vanishes no extra ray is needed. Arc-boundary formulas agree with actual values by continuity of r(v), independently of ties. This proves the finite certificate even in degenerate cases. If no nonzero listed vector exists then C and S coincide at one point and r=0.

Evaluation at rational nonzero direction w needs no normalized radical: use raw rational dot products, calculate the maximum unnormalized nearest error t≥0 on the projected interval, and compare t²/(w·w). The candidate count is O(m²h+h²+mh), and per candidate sorting and evaluation use O(m log m+h) arithmetic. A maximizing center can be exhibited rationally: choose the supporting vertex for an endpoint, or interpolate rationally between vertices minimizing and maximizing w·c to produce any desired midpoint coordinate. The maximizing direction is the normalization of a rational vector, so its rank-one orthogonal projector is rational. This is an exact witness of failure when r≥b. This algorithm evaluates a prescribed inventory, not a minimum-inventory optimization.

## 3. Exact partition formula for inventories inside the center domain

If S⊂C and C is compact convex, then

    r(S,C) = max{ max_{c∈C} dist(c,conv S),
                   (1/2) max_{∅≠A⊊S} dist(conv A,conv(S\A)) }.   (★)

For |S|=1 take the second maximum as zero. First, since [L,U] contains all inventory projections, the outer-endpoint errors are exactly differences in support function between C and conv S, at ±v. Their maximum over v equals max_{c∈C} dist(c,conv S): one inequality is Cauchy-Schwarz for distances to points of the convex hull; for the other, take the normal from the nearest convex-hull point to an exterior c, whose supporting property follows from the projection optimality condition. Interior points have distance zero.

All consecutive midpoints of the inventory projection order lie inside [L,U]. For any gap between consecutive projections in direction v, partition S into points up to this gap and points after it. The directional gap does not exceed distance of the two convex hulls (every difference of cross-hull points has at least that projected separation). Conversely if two partition hulls have positive distance d, take nearest points a*,b*, and orient v=(b*−a*)/d. Convex projection optimality gives v·a≤v·a* for every a in the first hull, and v·b≥v·b* in the second. Thus their separating gap in the actual projection order is exactly d. Zero-distance partitions cannot increase the maximum. This proves (★) with no generic-position assumption.

Only linearly strictly separable partitions can contribute a positive distance. In the plane there are O(m²) such partitions: rotate a directed normal once, sweeping the projection order. Generic isolated crossings swap two adjacent entries, changing exactly one prefix subset. At a simultaneous tie block of k distinct points, reversal changes at most k−1 prefix subsets; ties arising at separate levels are disjoint and charge to distinct pair swaps. Each distinct pair changes order twice, so all encountered strictly separable prefix sets, counting initial m−1 prefixes, total O(m²). Any strict separation persists to an open angular interval. The hull-distance formula is therefore also a finite polynomial certificate; it can be more convenient than the direct general angular formula. For rational polygon C, squared distance to conv S is a convex function of c, so its maximum occurs at a vertex. All needed squared hull distances are rational, even if their roots are irrational.

The inclusion S⊂C matters in (★): with points outside C, a large inventory gap might be outside the center projection interval. Section 2 does not require this inclusion.

## 4. Thin bounded domains: exact line case and additive-one gap

Let C be compact convex contained in a rectangle [0,W]×[-h,h], and let W be its actual horizontal width; let Δ=sqrt(W²+4h²) be the enclosing rectangle diameter. For a>Δ put β=b sqrt(1−Δ²/a²). Assume h<β. Choose any 0≤δ<sqrt(β²−h²). If W≤2δ take the one midpoint (W/2,0). Otherwise choose

    N=floor((W−2δ)/(2β))+2

points along the center axis from (δ,0) to (W−δ,0), equally spaced, including endpoints. Their consecutive distances are <2β, so their projected open β-intervals overlap in every direction, forming a single interval. The rectangle lies in the open β-neighborhood of the sampled center segment: at the corners its distance is <=sqrt(δ²+h²)<β; everywhere else the distance is at most the same. Thus the projected intervals cover its whole projection in every direction, including the endpoints. In the one-point case the Euclidean distance bound follows directly. For all C and these stock points the axial displacement is at most Δ, so the actual ellipse power is strictly below β²/b²+Δ²/a²=1. The conclusion applies to all continuous centers, including rectangle corners. If an axis point lies outside C this is permitted weak piercing.

In particular for h<b and fixed C,b, sufficiently large a give β>h and floor(W/(2β))=floor(W/(2b)) (also if W/(2b) is an integer). With δ=0 the construction uses at most floor(W/(2b))+2 points. The ordinary finite disjoint-ellipse lower by projecting a diameter segment gives τ_a≥floor(diam(C)/(2b))+1≥floor(W/(2b))+1, so the general optimum lies in a range of **at most one integer**. This is not an exact optimum claim for every nonzero-width rectangle, and certainly not for h≥b.

If C is itself a segment of length L, a stronger exact result holds for every a≥b:

    τ_a(C,b) = τ_∞(C,b) = floor(L/(2b))+1.

The upper uses midpoints of that many equal pieces of C (their maximum distance to a center is strictly less than b; every ellipse contains its open minor-radius disk). The lower uses that many centers spaced exactly 2b along C with all major axes perpendicular to C, giving pairwise disjoint open ellipses, or open strips. At L=0 one point suffices. Thus the strict integer endpoint behavior is included.

## 5. Exact controls

The independent standard-library rational replay checks actual finite angular witnesses for arbitrary inside/outside stocks on rational convex polygons, rational directional sweeps, and against a separately implemented exhaustive hull-distance partition control for all S⊂C instances; degenerate stocks and boundary equalities are included. It then picks an actual finite positive a² using the certified strict strip margin and verifies literal ellipse power <1 on a grid/interior/vertex ensemble of C and rational unit rotations. The narrow-rectangle center-axis construction is also verified using conservative rational β and δ at actual finite aspect ratios, with exact disjoint projection lower controls. No synthetic trace signs are used in place of Euclidean configurations.
