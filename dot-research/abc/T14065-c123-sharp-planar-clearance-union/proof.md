# 280. Sharp planar multi-ball clearance dictionary via radial and normal angles

The one-containing tangent-ball dictionary of 277 needs order (1-eta)^(-(d-1)) angular sites in the worst case. If unions of a constant number of true regions are allowed, 277 gives the different lower order (1-eta)^(-(d-1)/2). We close this union exponent gap in Euclidean dimension TWO: every planar Voronoi cell has a dictionary of O((1-eta)^(-1/2)) genuine finite/infinite Delaunay regions, such that for every query with the supplied exact nearest site, a constant-size subfamily covers its entire open relative-shrunk empty query ball. The bound is independent of aspect ratio, radial spread, sites, cone-cell degeneracies and unboundedness. The result is geometric; it assumes the nearest site given, does not claim a full original conflict dictionary, and does not solve the corresponding exponent gap in dimension three or higher.

## 1. A planar convex polygon support approximation with two nearby marks

We first treat an arbitrary bounded full-dimensional convex planar polygon C containing the origin in its strict interior. A point y∈C will be a feasible center of a tangent empty ball when C is the relative Voronoi cell. Fix 0<eta<1 and put gamma=1-eta², eps=sqrt(gamma)/16. All angles in what follows are in radians; eps<=1/16.

In polar coordinates traverse the boundary of C counterclockwise as

    x(theta)=r(theta) u(theta), r(theta)>0,
    u(theta)=(cos theta,sin theta).

The radial angle theta is a continuous strictly increasing parameter around the boundary, because zero is interior. Along the open edges the outward normal angle phi is constant and makes a nondecreasing angular circuit with jumps at vertices; each vertex has the interval of intermediate outward normal angles. Choose a common unwrapped angular circuit for the comparisons below.

Mark a boundary point at every eps-sized grid threshold of radial angle. Also mark each vertex whose CLOSED outward normal-angle interval contains an eps-sized grid threshold of normal angle. One normal threshold belongs to at most two vertex intervals (two adjacent vertices when exactly equal to their common edge's normal). A large normal jump may contain many thresholds but that vertex is only marked once. Thus there are O(1/eps) total marked points. We may include a starting point at the wrap and use continuous angular lifts along each intervening arc. Every open boundary arc between consecutive marked points has both

    radial angle spread <=eps,
    spread of outward normals of its edge portions <=eps.     (1)

In the second statement, at an endpoint vertex only the edge direction going into that arc is relevant, not its entire outward normal interval. If a threshold is equal to a whole edge normal, its endpoint vertices are marked, so the assertion also holds there. Degenerate redundant collinear polygon points can simply be removed before this operation. Marks may be original vertices or relative interior points of edges; all are actual feasible centers.

We establish a uniform quantitative claim: for every nonzero y∈C, locate its radial boundary point y_b and the two marks a,b delimiting that boundary point (if itself marked, use that one). Put

    h=v·y, H=max(0,v·a,v·b),

for any unit v with h>0. Then

    if h>H,    h(h-H) <=16 eps² ||y||².                       (2)

The constant does not depend on the radial ratios of C.

## 2. Why the loss is quadratic in the angular mesh

First let y be a boundary point in the open arc delimited by a,b, let r=||y||, u=y/r, and a0=v·u>0. If H>=h there is nothing to prove. If a0<=4eps, then H>=0 gives directly h(h-H)<=h²<=16eps²r².

Now suppose H<h and a0>4eps. The strict inequalities v·(y-a)>0, v·(b-y)<0 force the normal direction v to lie between the outward normals to these two directed chords. Indeed along a counterclockwise traversal the chord tangent angles are nondecreasing and each lies in the angular cone of edge tangents it spans (a chord is a nonnegative sum of directed edge vectors on that arc). Their spread is at most eps by (1). Dot product of a unit direction of angle beta with a counterclockwise unit tangent equals sin(beta-phi), where phi is its outward normal angle. For the first dot product to be positive and the second negative, beta must lie between the two normal angles in this angular interval of width <pi. In particular the angle between v and every edge normal n along this arc is <=eps.

All radial directions u' along the arc have angle <=eps from u, so

    n·u' >= v·u - ||n-v|| - ||u'-u||
          >= a0-2eps >= a0/2.                                (3)

We need a quantitative arc-length estimate, not an assumption of bounded aspect. On an edge of support normal angle phi and positive support distance H_edge, its radial equation is

    r(theta) cos(theta-phi)=H_edge.

Differentiating on the open edge gives

    |d log(r)/d theta|=|tan(theta-phi)| <= 1/(n·u') <=2/a0,

and the arclength derivative satisfies

    ds/d theta = r(theta)/(n·u').

The radial function is continuous through vertices, so the first logarithmic bound integrates over the arc piecewise. Its angular width is <=eps, hence every radius there is <=r exp(2eps/a0)<=r exp(1/2)<2r. By (3) the total arc length is <=4r eps/a0.

As v differs in angle by at most eps from every outward normal along that arc, its absolute scalar product with every unit tangent is <=sin(eps)<=eps. Consequently

    |v·(y-a)| <= eps times arc length from a to y
              <= 4r eps²/a0.

This bounds h-H as well, so multiplying by h=r a0 proves h(h-H)<=4r²eps². The same bound works if a,b lie within edges, and if the boundary point is itself a mark there is no loss. Together with the small-a0 case this proves (2) for boundary points.

For a general interior y=s y_b with 0<s<1, let h_b=v·y_b. The same marks supply H>=0. If h>H, then h_b>H and h-H<=s(h_b-H), since h=s h_b. Applying the boundary estimate multiplies both sides by s², proving (2) with ||y||²=s²||y_b||². This proof allows arbitrarily large ratios between the origin-to-boundary radii in different directions.

## 3. Two marked tangent balls cover the whole shrunk query ball

Take any nonzero center y∈C, its marks a,b as above, and any z∈B(y,eta||y||). As eta<1 the point z is nonzero. Set v=z/||z||, r=||y||, h=v·y. The actual membership inequality implies

    2y·z > ||z||² + gamma r²,
    h - ||z||/2 > gamma r²/(2||z||)
                 > gamma r²/(4h),

where h>0 and ||z||<2h follow from the first inequality. If H<h, estimate (2) gives

    h-H <=16 eps² r²/h = gamma r²/(16h).

If H>=h there is no loss. In either case

    H > ||z||/2 >0.

Therefore one of the TWO selected marks a,b satisfies its tangent sphere strict inequality 2a·z>||z||² or 2b·z>||z||². The term 0 included in H is only an algebraic aid and cannot provide this positive inequality. Hence

    B(y,eta||y||) ⊂ B(a,||a||) union B(b,||b||).               (4)

The same pair of marks works for the ENTIRE query ball, not a different selected pair for each test point. The whole polygon's O(1/eps) marks give O((1-eta)^(-1/2)) candidate centers. This uses 1-eta²=(1-eta)(1+eta) comparable to 1-eta. The improvement is due to simultaneous radial-angle and normal-angle control, not a uniform approximation of support relative to an origin with potentially extreme asymmetry.

## 4. Arbitrary planar Voronoi cells, actual true Delaunay regions and full space

Let P be a finite planar stock affinely spanning the plane, p one of its sites, and C=C_p the relative closed Voronoi cell. It contains zero in its interior and is a pointed polyhedron, but may be unbounded. Its finite vertex set V is nonempty. Put H0=max_{v∈V}||v||>0 (vertices cannot equal zero). Its recession cone T is pointed in the plane, with at most TWO nonzero extreme rays. These correspond to actual hull edges incident to p when nonzero, as in 278; there may be only one ray, or none. Choose their actual empty outward open halfspaces. In the interior-cell case the cone is zero.

By the pointed-polyhedron representation C=conv V + T, every feasible y has y=a0+r0 with a0∈conv V, ||a0||<=H0, and r0∈T. If D=||y||>=2H0/sqrt(delta), where delta=1-eta, then r0≠0. Comparing its unit direction with that of y,

    || y/D - r0/||r0|| || <= 2H0/D <= sqrt(delta).

Thus their dot product is at least 1-delta/2 >eta. As a consequence r0·y>eta||r0||D, so its empty open halfspace contains the entire B(y,eta D). Since r0 is a nonnegative combination of the at most two extreme rays, the union of those actual hull-edge halfspaces covers that arbitrary recession halfspace. This handles ALL sufficiently far centers of an unbounded planar cell, with no limit argument or query box assumption. If T is zero, such large y cannot occur.

For the remaining centers choose any finite radius parameter L>=2H0/sqrt(delta) and truncate C by the square [-L,L]^2. This is a bounded convex polygon still containing zero in its interior; it contains all remaining y. Apply sections 1–3, obtaining O(delta^(-1/2)) feasible tangent-ball centers, each actual center lying in the ORIGINAL relative cell C. For each such center a, Minkowski–Weyl and Carathéodory/active-rank decomposition as in 274/278 give a as a convex combination of at most 3 (or at most 4 constructive decomposition leaves) actual Voronoi vertices plus a recession member. The entire tangent ball B(a,||a||) is covered by the union of those actual finite Delaunay circumballs together with the same at most two true extreme-ray hull halfspaces. Indeed at any z with 2a·z>||z||², either its recession contribution is positive so one ray halfspace contains z, or one finite vertex ball does. This is global union containment, with no clipping to a hull.

Thus per p we store altogether O(delta^(-1/2)) genuine actual finite Delaunay circumdisks and at most two actual infinite hull-edge halfspaces. For any x∈R² without P and any p certified as a nearest site, y=x-p belongs to its C. Either the far-center case uses at most two infinite regions, or the bounded case picks two marks and their constant-size finite/infinite replacement family. The whole open ball B(x,eta dist(x,P)) is covered by that subfamily. This handles interior, hull boundary and exterior queries, ties included.

If the stock is in general position, every finite selection is the circumdisc of a true Delaunay triangle and the infinite ones are actual hull-edge conflict halfplanes. With degeneracies these are actual full-dimensional Delaunay cell spheres/true outward hull facet halfspaces, not necessarily cells of an arbitrary chosen simplicial refinement (same qualification as 278).

## 5. Sharpness, construction and scope

The near-round planar Voronoi example of 277 (p=0, old neighbors 2u in a fine angular net) has no recession rays at p. Any dictionary of same-site empty balls covering every B(y,eta) with unit center y∈C must cover each outer radial limit point (1+eta)y in the finite union of the ball closures. Each allowable center is at most 1+delta/16 from zero, so can cover such directions only within an angular interval O(sqrt(delta)). Hence at least Omega(delta^(-1/2)) balls are necessary there, even if each query may use unrestrictedly many dictionary members. Combined with the new upper this gives the exact worst-order exponent for planar same-site union covers. The single-containing-ball exponent 1 remains different and sharp (277). We have not proved a matching sqrt-angular exponent in d>=3.

This is also constructive in the plane. Given the ordinary planar Voronoi diagram (standard O(N log N) construction with O(N) total complexity, e.g. S. Fortune, A sweepline algorithm for Voronoi diagrams, Algorithmica 2 (1987), https://doi.org/10.1007/BF01840357), enumerate each cell's finite vertices and its at most two rays, compute H0, truncate by its square, and sweep along the resulting polygon's radial and normal breakpoints. The marks consist of all normal-grid-crossing vertices and radial-grid intersection points; this costs linear polygon complexity plus O(delta^(-1/2)) per site. Each mark's true-center replacement may be computed by the active-rank linear scan of 274 on the sufficient Voronoi-edge constraint list at that site, or by direct bounded polygon triangulation / recession representation. The simple scan bound is O(delta^(-1/2)) times the total Voronoi constraint-list length (linear in N in the plane, for standard true Voronoi diagrams); sum output size O(N delta^(-1/2)). Thus with the already-built diagram and fixed eta the construction overhead is linear, and O(N log N + N delta^(-1/2)) real arithmetic suffices under ordinary planar Voronoi construction and fixed sector-grid generation. We do NOT claim a uniformly constant-time mark lookup independent of delta when delta itself varies; one can store mark order and find the radial interval by binary search. For any fixed eta all per-site list sizes are constant, so even scanning them is constant work. The underlying nearest site still needs an oracle or search.

The result does not extend exact unshrunk coverage to eta=1 (279 proves Voronoi-center rigidity there). It concerns range-wise union covering, not exact query traces, and yields no ordinary 3D strong-net lower/upper or full conflict enumeration by itself.

Native controls construct actual rational planar convex polygons with arbitrarily disparate radial lengths, mark an exact rational polygon by checking small radial/normal angle intervals, and check the two-mark covering predicates on exact rational shrunk-ball points. Their role is correctness and scale-stress testing; the angular cardinality and worst-order lower are analytical.
