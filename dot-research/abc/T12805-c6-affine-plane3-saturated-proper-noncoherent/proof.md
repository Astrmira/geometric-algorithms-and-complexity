# C6 — smallest saturated degree-three affine-plane dual: exact proper geometry, fixed-stock noncoherence

## The incidence system

Use the nine points of the affine plane AG(2,3) over F_3 as owners, its 12 three-point lines as site labels, each owner incident to four sites. All labels have degree exactly3, no private labels. Every two owners share exactly one label, so the primal 4-uniform hypergraph is linear and its owner interaction graph is K9. It has 9 owners, 12 sites. This is the smallest possible nonempty linear 4-uniform system with all labels of degree exactly3: each owner has four distinct labels, each shared with two other owners, and those eight other owners must all be different by linearity, so at least nine owners.

The exact results in this packet are:
1. the primal has a genuine proper straight realization by nine nondegenerate tetrahedra in R³;
2. its owner-dual (the 12 Steiner triples on nine vertices) likewise has a proper straight realization by twelve triangles in R³;
3. the specific primal coordinates in §2 do not admit **any strict weighted regular lower lift**, certified by an eight-row positive linear dependence in the height inequalities.
The existence of some other actual strict-Delaunay or weighted-regular realization of this incidence system is not established here. The fixed-stock noncoherence is not a disproof of the sparse coherence conjecture. It is a particularly sharp finite test of the existential transfer and degree-three envelope universality because the incidence is fully saturated and there is no private or articulation escape.

## 1. Exact proper-simplex criterion for generic point stocks

Let all 4-point affine determinants of P in R³ be nonzero. For every 5-subset I, its unique affine circuit is the vector c of alternating 4-point determinants
    c_i=(-1)^i det(rows [1,P_j] for j in I except i).
All c_i are nonzero; sum c_i=0 and sum c_i P_i=0. Its positive and negative support sets both nonempty.

Two genuine simplices A,B (triangles or tetrahedra) whose common label set has size≤1 intersect beyond their allowed common point iff some 5-subset of their union has its circuit positive set contained in A and negative set contained in B, or vice versa. Sufficiency: normalize both sign sides to convex combinations, giving an intersection point represented on both sides. Since the two sign supports are disjoint and the simplices nondegenerate, the intersection cannot be just the shared vertex (a simplex vertex cannot be represented by other vertices of its simplex).

Necessity: an unwanted intersection supplies convex coefficients on A and B with same geometric point. Their difference yields a nonzero affine-kernel vector with positive support in A and negative support in B (combine the common label's coefficients when present). Every nonzero vector in such an orthant kernel contains a conformal support-minimal affine circuit. Elementary proof: intersect the pointed cone of such sign-constrained affine-kernel vectors with sum of absolute entries=1, a nonempty compact polytope. At a vertex, the support-restricted affine matrix kernel has dimension one, otherwise a nonparallel kernel variation preserving normalization yields a nontrivial segment through the vertex with all its nonzero signs unchanged. The affine matrix rank≤4 implies support size≤5. General position forbids any nonzero affine dependence on≤4 labels, so size exactly5. This gives the specified circuit with the same sign restrictions. This criterion includes disjoint simplex pairs and shared single-vertex cases without any generic intersection approximations.

## 2. Actual rational proper banks

The primal tetrahedra (labels 0..11) are
    [0,1,2,3], [0,4,5,6], [0,7,8,9],
    [1,4,7,10], [2,5,8,10], [3,6,9,10],
    [1,6,8,11], [3,5,7,11], [2,4,9,11].
The 12 site coordinates, in integer units (or divided by common 100), in label order, are
    (-948,254,-238), (66,-73,47), (99,-65,197),
    (-245,-158,-694), (-189,205,329), (204,169,-10),
    (194,4,-61), (358,492,126), (529,399,718),
    (-465,250,404), (112,-2,45), (395,-338,105).
All 495 four-point affine determinants are nonzero. For all 36 tetrahedron pairs (each shares exactly one label), the 21 5-subsets of the 7-label union are checked; none satisfies either forbidden circuit orientation (756 tests total). Thus all nine tetrahedra genuinely intersect exactly in their respective shared point and have nonzero volume.

The dual owner triangles, in the site-label order above, are
    [0,1,2], [0,3,6], [0,4,8], [0,5,7],
    [1,3,8], [1,4,7], [1,5,6], [2,3,7],
    [2,4,6], [2,5,8], [3,4,5], [6,7,8].
These are precisely the twelve lines on AG(2,3) for suitable point order. For the dual proper realization use integer owner coordinates
    (-15,-16,-43), (-23,-13,1), (-19,-12,-1),
    (-44,-30,6), (33,-19,26), (44,-15,35),
    (-37,50,26), (40,-30,-36), (-21,-1,-7).
All 126 four-point affine determinants are nonzero; 66 triangle pairs, including both disjoint and shared-one-label cases, pass every one of their 126 circuit tests. This is a separate dual proper bank, not circumcenters of the primal.

## 3. Exact positive dependence prohibits every strict weighted regular lift of that fixed primal bank

For any tetrahedron E and outside label j, let I=(four labels of E in displayed order,j). Compute its circuit as §1, with global sign chosen so outsider coefficient c_j>0, and extend by zero coefficients at all other labels. If heights h_i give a strict weighted lower tetrahedron face E, its interpolating affine function l_E agrees with h at the four labels and h_j>l_E(P_j) for any outsider. Since c annihilates all affine functions on the sites,
    c·h = c_j(h_j−l_E(P_j)) > 0.
Thus every one of the finite tetra/outsider pairs gives a homogeneous strict linear inequality in h. This is the necessary condition for a strict selected regular face system; for fixed nondegenerate tetrahedra it is also sufficient, since their four heights determine l_E uniquely.

The checker contains eight exact positive integer multipliers, each paired with one such (owner, outsider) row:
    (1,3), (4,7), (3,5), (2,4),
    (3,2), (1,1), (4,6), (5,0).
The explicit integers are in check.js and control.json. For the integer coordinate bank above it recomputes all circuit coefficients by determinants; the weighted sum of the eight 12-dimensional row vectors is identically zero in every coordinate, exactly. All eight multipliers are strictly positive. Consequently no height vector can make each of these eight c·h strictly positive, let alone the full 72 constraints.

This is a concise integral Farkas/Gordan alternative certificate of fixed-stock noncoherence. Scaling all coordinates by a common positive factor preserves it (all affine determinants scale by a common factor). It covers arbitrary real heights, not merely ordinary paraboloid lifting. Coordinate re-realizations may evade the certificate.

## Scope

These exact proper and noncoherent fixed-bank statements, plus the saturated incidence extremality, are established. No inference from the negative lift of this particular stock to all geometries of the same hypergraph is justified. No genuine actual Delaunay sphere of the nine-tetra system is claimed in this packet. This is a natural challenging target for the separate universal-degree-three and sparse coherence conjectures, alongside the previously proved Fano/private-expanded and mixed degree-three actual constructions.
