# A1 practical ANN: sharp planar worst out-degree exponent for arbitrary-stock external-query approximation

## 1. Result and model

For any finite planar Euclidean stock P and factor λ>1, one can choose a directed outgoing neighbor set at EACH source x so that every actual external query q at which x is a strict greedy sink satisfies
    ||q−x|| ≤ λ min_{p∈P}||q−p||.
Thus exact greedy descent on the resulting directed graph, from any entry, returns a λ-approximate nearest station when it stops. Here all actual pair edges are available. There is a universal bound on the necessary per-source outdegree
    O( (1−λ^{−2})^{−1/2} ).
The exponent 1/2 is sharp as λ decreases to 1, by genuine planar equal-radius target stocks. No dependence on n, coordinate range, nearest-distance aspect ratio, convex position, or distribution is required. This improves the elementary nearest-in-angular-cone O((1−λ^{−2})^{−1}) planar bound. It is a worst-degree theorem, separate from the existing exact minimum-cost planar augmentation DP and from exact nearest-neighbor adjacency. It does not assert a production index time or length optimum.

Below put α=1−λ^{−2}∈(0,1). A concrete (nonoptimized) absolute upper count is
    6 (ceil(8π/√α)+1)+4
outgoing neighbors at each source. The proof works by two angular partitions of the *inverted* convex hull, not just source-direction spacing.

## 2. Exact inversion and required support deficit

Translate x to the origin. For any other station with displacement u≠0 form w=u/||u||². This is a one-to-one inversion of the physical candidate points. Write W=conv({0}∪{w}), and let selected outgoing labels correspond to a subset Q of its nonzero vertices. For query q=t e with t=||q||>0 and ||e||=1, strict sink at x means
    q·w ≤ 1/2 for each w∈Q,
so h_Q(e):=max_{w∈Q} e·w ≤1/(2t).
(For q=x itself, nearest answer is already exact.)

Suppose a true station u is **bad** for this sink ratio, that is ||q−u||<||q||/λ. For its inverted point w let r=||w|| and a=e·w/r. Expanding the strict inequality gives
    h_p:=e·w > 1/(2t)+α t r²/2,
hence a>√α by AM–GM. The required support deficit is therefore strictly
    h_p−h_Q > α t r²/2 > α r²/(4h_p)=α h_p/(4a²).       (1)
(The second inequality uses 2t h_p>1.) To rule out bad ratios it suffices to obtain a data-dependent support approximation strong enough in exactly those directions with positive cosine a>√α. This relative term is the reason one can do better than a simple one-neighbor angular replacement.

## 3. Selecting a small set of actual inverted vertices

If W is lower-dimensional, all inverted points lie in one line through 0 (or there are no other stations). Select its at most two nonzero extremes; their support already equals the support of the whole stock whenever needed. So suppose W is a two-dimensional convex polygon.

Traverse its nonzero vertices in cyclic polar order about 0. If 0 is strictly inside, cut the cyclic traversal anywhere and select the first and last vertex (the omitted closing arc is then a single real edge). If 0 lies on the boundary, exclude the vertex 0 and any boundary edge containing 0 from this traversal. The remaining nonzero outer arc has monotone polar order of span at most π (if 0 is on an edge, its two endpoints are the extremes of this arc). Select both nonzero endpoints of that arc. Any boundary portion incident to 0 is then represented exactly by a selected nonzero outer endpoint on its ray. These claims follow from convexity and the unique maximum radial point on a ray from 0. Redundant collinear polygon side labels are not vertices and need not be retained.

Let φ=ψ=√α/4. Make two selections, and take their union with the above few endpoints.

- Partition the polar direction angles into consecutive bins of width at most φ, with at most ceil(2π/φ)+1 bins including the cut. Select the first and last nonzero vertex in each occupied bin of the traversal.
- The true outward normal directions of the polygon EDGES are cyclic monotone in the same boundary traversal. Partition their angles into bins of width at most ψ. For each occupied bin select the endpoints of its first and last edge (ignore the artificial vertex 0 if present). Include endpoints of an edge incident to 0 as above.

One may implement this with unwrapped traversal angles or contiguous bin runs; cuts are handled as described, never treating disjoint wrap-around pieces as a single unselected arc. The resulting Q has at most 2(ceil(2π/φ)+1)+4(ceil(2π/ψ)+1)+4 points. Every boundary arc between consecutively selected nonzero vertices that contains at least one omitted vertex has:
    polar angular span ≤φ;
    outward edge-normal span ≤ψ.
Indeed a transition in either partition creates a selected endpoint at the transition. An arc consisting of a single actual polygon side is represented exactly by its selected endpoints. Q consists only of physical candidate labels after inverse transformation.

## 4. The local angular-product support estimate

Assume a bad candidate w as in §2 and consider the boundary end w* of its ray from 0, so w*=r* dir with r*≥r, and a=e·dir is unchanged. Let H=e·w*=r* a>0. If w* is on a retained polygon edge or is a selected vertex, h_Q≥H≥h_p and we are already done. Otherwise it lies on one of the arcs from §3 with selected endpoints u and v, polar span≤φ and normal span≤ψ.

If e·w*≤max(e·u,e·v), we are done likewise. Otherwise the linear functional e·z has a strict-above-endpoints maximum somewhere internal to this arc. Since its outward edge normals vary monotonically over an interval of length ψ<π/2, e belongs to that interval: at an interior maximum an incoming edge's functional directional derivative is nonnegative and outgoing one's nonpositive, hence e lies in the supporting outward normal cone of an arc vertex (or the normal direction of an interior maximizing edge). More explicitly, as outward normals rotate through the contiguous arc, edge tangent functional derivatives change from positive to negative only when the normal crosses e, not its antipode. Thus all arc edge normals are within ψ of e.

Use orthonormal coordinates with normal axis e and tangential axis e_perp. The arc is monotone in its tangential coordinate and each edge has absolute normal/tangential slope at most tan ψ (the orientation follows from the common normal range). Therefore between w* and a selected endpoint u,
    |e·w*−e·u| ≤ tan ψ |e_perp·w*−e_perp·u|.           (2)
Let θ_* be the signed polar angle of w* relative to e, so cos θ_*=a>√α, and let θ_u be that of u. Its difference from θ_* is at most φ, and all intermediate cosine values are at least a−φ≥3a/4>0. Thus u has positive height H_u=e·u. We are in the only remaining case H_u<H. Set g=H−H_u>0. The exact tangential difference is
    e_perp·w*−e_perp·u = g tan θ_* + H_u(tan θ_*−tan θ_u).
The elementary bounds |tan θ_*|≤1/a, derivative of tan≤16/(9a²) throughout this interval, give
    |tangential difference| ≤ g/a + 16 H_u φ/(9 a²).
Also tan ψ≤4ψ/3 for 0≤ψ≤1/4 (e.g. integrate sec², which there is below 4/3). In particular tan ψ/a≤1/3. Combining with (2),
    g ≤ (tan ψ/a) g + (16/9)tan ψ·H_u φ/a²,
    g ≤ (32/9) φψ · H_u/a²
      ≤ (32/9) φψ · H/a²
      = (2α/9) H/a².                                (3)

Therefore
    h_Q ≥ H(1−2α/(9a²))
        ≥ h_p(1−2α/(9a²)),
since the factor is positive (a²>α) and H≥h_p. This implies
    h_p−h_Q ≤ (2α/9)h_p/a²,
contradicting the strictly larger required deficit α h_p/(4a²) in (1). This rules out every bad actual external query and every actual station, including those whose inverted point is not a hull vertex (we used their true radial boundary extension, never assumed a bad target was an exposed inverted point).

This proof handles e outside the arc's normal range by the earlier endpoint case, and handles near-tangential query directions by deriving a>√α from the actual bad-ratio condition before applying the angular estimate. It does not silently approximate those difficult directions by a uniform Hausdorff bound.

## 5. Sharp lower exponent by a dense equal-radius ring

For source 0 take other stations dense on the true Euclidean unit circle. A selected outgoing subset that guarantees λ must angularly cover every actual ring label by some selected direction within
    θ_λ = arccos((1+1/λ)/2).
Indeed let an actual label u have minimal selected angular separation θ. If every selected dot u·v≤1/2 (including the case of no selected labels), query q=u is a strict greedy sink at the origin despite a true zero-distance neighbor, a failure. Otherwise set c=max_selected u·v∈(1/2,1], q=u/(2c). It is a strict-descent sink because all selected q·v≤1/2. Its true nearest station is u, with distance 1−1/(2c), while the origin distance is 1/(2c), giving ratio
    1/(2c−1).
This exceeds λ exactly if c<(1+1/λ)/2, equivalently θ>θ_λ. Thus every ring label must be covered by a selected angular arc of radius θ_λ.

Choose a finite ring with angular mesh at most 2η (every direction is within η of a ring label), then these selected arcs expanded to radius η+θ_λ must cover the circle. Any sufficient selected set has at least π/(η+θ_λ) labels. Take η≤θ_λ and λ close to 1. Since 1−cos θ_λ=(1−1/λ)/2 and α=(1−1/λ)(1+1/λ), θ_λ=Θ(√α). This proves Ω(α^{−1/2}). Rational unit-circle labels with arbitrary fine mesh exist, yielding exact finite physical lower examples. The conclusion concerns the exponent and not the upper constant of §3 or a minimum degree for every stock.

## 6. Exact controls without query sampling

The deterministic replay implements the selection in an entirely rational way: angular bins come from uniform steps of the stereographic parameter t∈[0,1] in each quadrant, whose consecutive ray angle differences are ≤2/M. Taking integer M with M² α≥64 makes these bin widths ≤√α/4. Polar and normal bins are assigned by exact integer cross products. Inverted hull points are scaled by one common positive integer denominator; the actual query geometry remains the original Euclidean displacement stock.

To independently verify ALL external queries in each finite control, use the Apollonius ball of a bad query for station u:
    center C_u = u/α,
    squared radius R_u²=(1−α)||u||²/α².
The required condition is precisely that the closed selected sink polygon (2q·v≤||v||² for selected physical v) be disjoint from the OPEN ball. The nearest point of the closed convex polygon to C_u is either C_u itself, an orthogonal projection onto a boundary line that satisfies all constraints, or a feasible intersection of two boundary lines. Enumerating these finite candidates and comparing exact squared distances to R_u² proves the condition for all q, including unbounded polygons and equality sinks. The control does not just sample query points.

The replay exercises origin interior/boundary and collinear inversion, widely varying physical radii, actual omitted inverted interior points, and densely sampled rounded rings with nontrivial pruning. Separate genuine rational equal-radius rings verify the lower-bound arc cover and physical bad queries for angular misses. The theorem is established by §§2–5, not by finite empirical support.

Default exact replay: {"asserts":3875749,"banks":64,"physicalCandidates":2790,"invertedVertices":2100,"selectedEdges":1902,"prunedHullVertices":198,"invertedInterior":690,"rationalBins":14588,"arcChecks":100,"feasibleSinkVertices":1870,"centerTests":2790,"footTests":314389,"feasibleFeet":3676,"exactBallSeparation":317519,"lowerBanks":4,"lowerLabels":3776,"lowerBadQueries":3776,"originInterior":36,"originBoundary":24,"collinear":4}. The equal-radius lower rings give certified minimum degrees [{"lambda":["11","10"],"labels":704,"maxCovered":84,"certifiedMinDegree":9},{"lambda":["101","100"],"labels":1024,"maxCovered":47,"certifiedMinDegree":22},{"lambda":["1001","1000"],"labels":1024,"maxCovered":15,"certifiedMinDegree":69},{"lambda":["10001","10000"],"labels":1024,"maxCovered":5,"certifiedMinDegree":205}]. Data parts `-data-basic.json`, `-data-rings.json`, `-data-inverse1.json`, `-data-inverse8.json`, `-data-inverse64.json` contain the complete exact banks in native order (basic then rings then inverse1/8/64). Each has common stats; the first also has all four lower controls.
