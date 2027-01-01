# 279. Sharp exact same-site range-cover rigidity by inversion

Packets 274–278 show that linear dictionaries of genuine finite/infinite Delaunay regions suffice for strict pointwise seeds and for every fixed shrunk-clearance factor eta<1. The limit eta=1 is genuinely different. Here is an exact algebraic characterization of containment of an entire unshrunk empty tangent ball in a union of selected same-site tangent balls and recession halfspaces. It implies that an exact full-range same-site dictionary must retain every Voronoi vertex, with a quadratic total-list lower in actual short-bit 3D stocks, even when the relevant empty query balls lie wholly inside the convex hull. We also give an exact inverse-space criterion for positive shrink factors, useful for auditing a proposed sparse dictionary.

The restriction to same-site lists is essential. We do NOT assert a quadratic lower for arbitrary global dictionaries pooling all sites, for pointwise seeds, for fixed relative shrink, or for approximate range traces.

## 1. Exact inversion characterization

Fix old site p and translate it to zero. Its true closed relative Voronoi cell and recession cone are

    C={c: 2(q-p)·c <= ||q-p||² for all old q!=p},
    T={r: (q-p)·r <= 0 for all old q}.

Any c∈C defines the actual open empty tangent ball B_c=B(c,||c||). A nonzero r∈T defines an open empty halfspace H_r={z:r·z>0}. The old point at zero lies on every nontrivial selected region boundary and never in its interior. Let A⊂C be a finite set of selected centers, R⊂T a finite set of nonzero selected directions.

For nonzero physical z, ordinary inversion w=z/||z||² is its own inverse. Direct expansion gives the exact equivalences

    z∈B_c  iff c·w > 1/2,
    z∈H_r  iff r·w > 0.

This is literal inversion of an open sphere through the old site into an open affine halfspace; no approximation is involved. Define the closed nonempty polyhedron

    K(A,R)={w: a·w<=1/2 for every a∈A, r·w<=0 for every r∈R}.

It contains zero. The entire actual tangent ball B_c is contained in the union of all selected B_a,H_r iff

    K(A,R) ⊂ {w:c·w<=1/2}.                                   (1)

Indeed inversion is bijective on nonzero vectors and w=0 cannot violate the desired inequality. This step requires WHOLE physical query-ball containment, not just a finite set of tested points.

By the ordinary Farkas implication theorem for a feasible system of linear inequalities, (1) is equivalent to existence of nonnegative coefficients lambda_a,mu_r with

    c=sum_a lambda_a a + sum_r mu_r r,
    sum_a lambda_a <=1.

Equivalently the precise characterization is

    B_c⊂(union_a B_a)∪(union_r H_r)
      iff c∈conv({0}∪A)+cone R.                               (2)

One may also derive the necessity by LP duality: the maximum of c·w over nonempty K is bounded by 1/2 iff the corresponding nonnegative dual certificate exists. The sufficiency follows by multiplying its inequalities. Both include boundary values correctly. No position assumption on the stock other than distinctness is needed for (2).

## 2. Exactly every Voronoi vertex is necessary at eta=1

Suppose the selected dictionary must fully cover B_c for every feasible center c∈C. Since convex combinations of feasible centers and addition of recession directions stay in C, equation (2) gives the necessary and sufficient equality

    C=conv({0}∪A)+cone R.                                     (3)

For a finite full-dimensional stock the relative C is a full-dimensional pointed polyhedron (274). Its origin lies in its interior. Minkowski–Weyl gives a representation by all its actual vertices and recession extreme rays. Conversely (3) forces every actual Voronoi vertex to occur as one of the selected centers. Namely let v be an extreme point of C. If v=a+r in a representation a∈conv({0}∪A), r∈cone R⊂T and r≠0, then v is the midpoint of distinct feasible a,a+2r, contradiction. Therefore r=0; extremality implies every positive-weight center in the convex mixture equals v. Since zero is interior, v≠0, so v must be selected.

Likewise the recession cone of conv({0}∪A)+cone R is exactly cone R: the convex-hull summand is compact, so dividing any recession-line sequence by its diverging parameter forces its direction into the closed finitely generated cone R; the reverse inclusion is immediate. Thus (3) also forces a generator on every extreme recession ray (up to positive scaling). Keeping all actual vertices and one direction per extreme ray is sufficient. In full dimension the extreme rays correspond to true hull-facet normal directions through p, as in 278.

These are exact minimum requirements for a full-range same-site dictionary of genuine tangent balls and homogeneous empty halfspaces. Arbitrary new feasible centers, not necessarily Delaunay vertices, do not help eliminate the requirement. In contrast to pointwise coverage of the complement, there is no constant-size per-site bound in general.

## 3. Quadratic real 3D stock, not an abstract incidence lower

Take N>=4 original inner sites

    x_i=(t_i,t_i²,t_i³) in R³, t_i=i/N.

All coordinates are rational with O(log N) bits. The same support polynomial from 272 exposes every pair on the lower paraboloid lift:

    F(t)=(t-a)²(t-b)²
          [t²+2(a+b)t+1+3(a+b)²-2ab]
        =t⁶+t⁴ + a polynomial of degree <=3.

It is nonnegative and vanishes precisely at the selected pair among old positive sample parameters. As F(t)=||x(t)||²+an affine linear function of x(t), its negative side corresponds to a true ball power. In particular F(x) is a squared sphere power up to completing the square; the two distinct zero sites ensure positive radius squared, and all other old sites are strictly outside. Thus each pair is an actual Delaunay edge (its lifted pair is precisely a face exposed by a lower support plane). The old Delaunay graph is complete.

No four old points are coplanar by the ordinary degree-three Vandermonde determinant, and no five old points are cospherical by the fourth-derivative argument in 272: any relation c0+c1t+c2t²+c3t³+c4(t²+t⁴+t⁶) with five roots is impossible unless trivial. Every old point is extreme in the R³ convex hull, e.g. (t-t_i)² is the restriction of an affine functional of x(t) supporting uniquely there. Thus the hull has N vertices and triangular boundary facets, with b=2N-4 boundary triangles by Euler. The actual Delaunay triangulation is generic with N vertices, e=binomial(N,2) geometric edges, true tetrahedra count T and all triangle count f. The three-ball Euler identity and tetrahedron incidences give

    N-e+f-T=1,      4T=2f-b.

Consequently

    T=e-N+1-b/2=binomial(N,2)-2N+3=(N-2)(N-3)/2.

Each tetrahedron has exactly four incident sites, and its unique empty true circumsphere center is a Voronoi vertex for each incident site. There are exactly 4T incidences between sites and these centers across the per-site lists. For exact whole unshrunk tangent-query cover using only the list of its own p (and allowing same-site empty recession halfspaces), section 2 forces all these actual centers to be retained. Thus the total number of selected center incidences is >=4T=Theta(N²), despite the stock's short-coordinate-bit bounds.

This lower is on per-site list incidences. Distinct-center storage, if shared among all four sites, is also >=T=Theta(N²) here: generic no-five-cospherical implies each center-radius sphere arises from its unique tetrahedron; two different Delaunay centers cannot coincide (otherwise their nearest stock sets would be the same, including the same radius and tetrahedral boundary). Thus pointer deduplication does not turn this lower into linear storage.

## 4. Guard hull strengthening: all forced query balls can lie inside the convex hull

To avoid a possible objection that some of the old tangent query balls extend far outside the hull, surround the entire original inner configuration by six guard points far away along the coordinate axes of R³. All old genuine Delaunay circumcenters and squared radii are rational with O(log N) bits by solving a fixed 3-by-3 linear system at four independent old sites. Hence their magnitudes and ball extents are uniformly bounded by N^C for an absolute constant C, by the fixed-dimensional rational determinant and coefficient bounds. Choose an integer M larger than sqrt(3) times all those extents and all inner point norms, of O(log N) bits (e.g. a sufficient fixed polynomial in N). Add the guard sites ±M e_i, i=1,2,3.

The octahedral guard hull contains the centered ball of radius M/sqrt(3), and all the old empty circumballs lie strictly within it. Every guard is strictly outside every old sphere. Thus every old Delaunay sphere remains strictly empty off its four original boundary sites in the enlarged stock, and its center remains a genuine vertex of the enlarged Voronoi cells of those sites (the old independent active normals still bind, extra constraints are strict). New degeneracies among the guards themselves are immaterial. Every original inner site now lies in the strict interior of the guard hull, with trivial recession cone.

For the enlarged concrete stock of N+6 sites, every old tangent candidate sphere from section 3 is entirely contained in its convex hull. Any claimed exact same-p finite union cover of all empty query balls CLIPPED TO THAT HULL must therefore cover each such whole old ball. Applying the individual-extremal argument following (2) in the enlarged Voronoi cell forces its old center to be selected in every incident inner site's list. Hence an Omega(N²) lower remains valid for hull-clipped exact full-range same-site covering, even at strictly interior stock sites, with integer O(log N)-bit guard coordinates and rational O(log N)-bit inner coordinates. All points can, if desired, be simultaneously scaled by N³ to make the inner coordinate denominators clear, with no change in geometric facts and still O(log N)-bit integers.

This is a sharp qualitative contrast to the O(N) same-site lists for pointwise seed queries and the finite-eta<1 shrunk-range cover. It is not a lower for the unrestricted global set cover pooling balls of unrelated boundary sites. In fact the whole global dictionary of 278 covers all non-stock points, so an entire empty range can always be covered by that dictionary as a whole; the difficulty is the constant same-nearest-site subfamily and preserving exact full-range coverage.

## 5. Exact inverted criterion for positive shrink

For completeness, take nonzero y relative to p, D=||y|| and eta∈(0,1). The actual query ball B(y,eta D) does not meet the old site zero. Under inversion z→w=z/||z||² its image is another actual open ball with center and radius

    g=y/[D²(1-eta²)],
    rho=eta/[D(1-eta²)].

Indeed dividing ||z-y||²<eta²D² by ||z||² gives 1-2y·w+D²(1-eta²)||w||²<0; completing the square yields the stated ball. It never contains zero.

As before the selected tangent balls/halfspaces are the complement of K(A,R) in inverted coordinates. Therefore

    B(y,eta D) fully covered by selected same-site regions
      iff dist(g,K(A,R)) >= rho.                             (4)

The distance is attained because the nonempty polyhedron is closed; equality is allowed since the inverted query ball is open. This gives an exact geometric audit of a proposed sparse dictionary for any one query center and shrink factor, via Euclidean projection onto its selected polar polyhedron rather than just testing the query center. As eta increases the physical target balls are nested, so the feasibility predicate in (4) is monotone; one can determine a per-query covered shrink tolerance by solving these small convex projection tests. No numerical production latency claim is made.

The limiting eta=1 representation must instead use the Farkas halfspace criterion (2), not substitute 1 into the singular inversion-ball formula. It precisely explains the loss of the bounded-size exact range-wise dictionary there, whereas 277's angular clearance margin remains valid for each strict eta<1.

## 6. Controls and scope

Native exact controls use actual rational Voronoi cells with exposed vertices and same-site sphere/halfspace inversion tests, construct the short-bit moment-curve Delaunay tetrahedra by independent exact linear-system empty-sphere enumeration, and verify the guard-hull preservation. A finite support-inequality certificate for omitted extremal centers provides explicit missed inversion queries in small examples. The quadratic asymptotic count and full inversion equivalence are analytical, not merely finite sample ranks.

The algebra in (2) is standard inversion and linear inequality implication, but its consequence for exact same-site Delaunay range dictionaries is the structural distinction made here. Nothing is inferred about an algorithm's ability to find a nearest site, real ANN latency, unrestricted C1/C2 strong-net lower/upper, or complete cavity enumeration.
