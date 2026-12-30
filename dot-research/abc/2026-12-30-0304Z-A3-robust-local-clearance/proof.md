# Weighted robust plane constraints reduce exactly to local edge–vertex clearance conflicts

This is a structural consequence of the fixed-graph weighted robust-radius theorem. It concerns geometric proper crossings under independent closed disks of radii ε w_i, not the additional robust navigation rows. Nominal sites are distinct and no three collinear. We start with a nominally plane purchased graph; nominal crossing must otherwise be excluded separately.

For a bought edge e=ab and a site v distinct from a,b put

    δ(v,e) = dist(0, segment{
        (p_v−p_a)/(w_v+w_a),
        (p_v−p_b)/(w_v+w_b)
    }).

Its square is rational for rational coordinates and positive rational weights. Call v near e at scale ε if **ε>δ(v,e)** (strict comparison). Then:

**Exact local characterization.** A nominally plane graph stays proper-crossing-free for every independent perturbation at the given scale iff, whenever a site v is near a bought nonincident edge ab, **every bought neighbor of v belongs to {a,b}**.

For any nominally navigating plane graph satisfying this clearance condition, a strictly interior near site has exactly the two bought neighbors a,b. It is near at most one bought nonincident edge. In uniform disks, each bought edge can have at most one such near interior vertex on either side (at most two in total). The last capacity statement is only uniform; the stronger exact local characterization is weighted.

## 1. Endpoint reduction of the weighted crossing formula

For two disjoint-endpoint nominally disjoint plane edges ab and cd, the preceding theorem gives their first possible intersection scale as the distance from 0 to the convex hull K of the four normalized endpoint-difference vectors. It is also the infimum of proper-crossing scales, **not attained** as a proper crossing.

We show this minimum can be attained at rectangle parameters where at least one of α,β is an endpoint (0 or 1). The fractional affine map

    F(α,β) = [(1−α)p_a+α p_b−(1−β)p_c−β p_d] /
             [(1−α)w_a+α w_b+(1−β)w_c+β w_d]

has strictly positive denominator and maps the rectangle onto K. If K is two dimensional, the homogeneous 3×3 linear matrix that represents F is invertible: rank below three would place the normalized image in an affine line. Hence F is locally open and injective there, so at an interior parameter point its image cannot be on the boundary of K. Since 0∉K its closest point is on the boundary and is attained at a boundary parameter. If K is a segment or point, it is the convex hull of the images of the four corners and its extrema are among them. The continuous image of the connected rectangle boundary includes these extrema and consequently its entire segment. Again a boundary parameter suffices.

Fixing α=0 or 1 reduces F to the fractional affine image of a one-dimensional interval with positive denominator. Its image is exactly the segment of the corresponding two normalized corners. This is the δ(v,e) formula for that endpoint v and the other edge e. The other parameter boundaries similarly give the other two endpoints. Therefore

    ε_ab,cd = min{δ(a,cd),δ(b,cd),δ(c,ab),δ(d,ab)}.

This is a weighted extension of the familiar unweighted endpoint-to-segment distance property; in uniform radii δ(v,e)=dist(p_v,segment e)/2 (or divide additionally by the common positive uncertainty weight).

By the proper-crossing endpoint theorem, pair ab,cd can cross properly at scale ε precisely if ε exceeds this minimum. Equality with the minimum alone does not permit a proper crossing. Thus a bought edge ab near a nonendpoint v forbids any other bought edge vu whose other endpoint is outside {a,b}. Conversely any pair capable of proper crossing has an endpoint near the other edge, giving exactly such a violating neighbor. This proves the local characterization. Edges meeting at a physical endpoint cannot have a proper transverse crossing, and are correctly exempted.

Equivalently, the robust-clearance conflict graph on physically available purchases is obtained by adding, for each edge ab and each near site v, conflicts with all vu for u outside {a,b,v}; plus one must keep nominal noncrossing. This can be precomputed in polynomial time from exact rational squares. It does not by itself solve the optimization with those additional conflicts.

## 2. Consequences for nominally navigating plane graphs

Every strict interior site in a navigating graph has at least two actual bought neighbors. If it had only one, every ordered row to a hull target would force that neighbor strictly closer than the interior site; the convex-hull dominance argument gives contradiction. (A graph with no neighbor also fails all rows.)

If an interior v is near a bought ab, the local condition permits only a,b as its neighbors, so both va and vb must be bought. If it is near a different bought nonincident edge e', its neighbor set would have to lie in the intersection of two distinct two-element endpoint sets, of size at most one. Impossible. This proves the degree-two and uniqueness statements for arbitrary positive weights.

For the uniform-weight capacity claim, suppose two distinct interior vertices v,w on the same side of line ab are both near the bought edge ab. Both have bought spokes to a,b by the preceding result. Since the graph is nominally plane and all four positions are in general position, one of v,w must be strictly inside the triangle formed by a,b and the other. Otherwise the four points are strictly convex with ab a hull side and the two families of spokes include crossing diagonals. Say v lies inside triangle abw. The outward perpendicular from v toward the side of w (perpendicular to line ab which we use as horizontal base) meets one of the sides aw,bw, at a distance less than the height of w above line ab. That height is at most dist(w,segment ab), which is strictly below twice the uniform perturbation radius by nearness. Therefore v is also near the bought edge aw or bw. This contradicts the uniqueness of its near nonincident edge (or directly conflicts with v's bought spoke to the other endpoint a/b). Thus no such same-side pair exists. The proof uses uniform physical clearance and does not automatically generalize that capacity to arbitrary weights.

## 3. Independent exact replay and a counterexample to stronger pruning

The companion replay checks the endpoint reduction and local conflict equivalence on 45 exact general-position integer banks, n=5–7, with alternating uniform/heterogeneous positive weights and rational uncertainty scales. For 2,088 pairs of disjoint-endpoint nominally disjoint segments it computes both the full four-corner normalized-polygon threshold and the minimum of four independent endpoint-to-segment rational thresholds, asserting equality. It independently builds both conflict conditions and compares them at every complete nominally noncrossing graph leaf. Among 1,716,736 such graphs, 347,323 pass robust clearance, and 1,498 of those also navigate in the nominal original strict-distance rows. On these it tests the interior degree-two/uniqueness consequences (43 near interior occurrences), and 13,448 uniform same-side capacity checks. All pass.

The local condition is weaker than demanding that every bought edge have geometric clearance from **every other site**. That stronger pruning rule is false even for a robust navigating graph. The following exact uniform example uses hull a=(-10,0), b=(10,0), c=(10,10), d=(-10,10), and interior v=(0,1). Buy the hull rim and va,vb only. With ε=3/5, v is near ab since its nominal distance to segment ab is 1<2ε. But its only neighbors are a,b, and every nonincident bought edge pair has clearance ≥2ε. Every nominal ordered row has a bought witness whose Euclidean distance margin exceeds 4ε, so the graph is strictly navigating under all perturbations as well. The exact replay directly checks both facts. Thus near-edge sites are not a reason to discard that bought edge in a robust optimum.

This theorem does not optimize robust navigation at arbitrary radius, and does not claim the same-side bound for nonuniform weights. It is a standalone useful structural pruning/must-neighbor characterization that remains valid even outside a common order-type perturbation cell.