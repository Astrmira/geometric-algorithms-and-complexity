# The weighted free-reprojection pair-depth domination principle is false at six sites

## Statement and exact scope

For a finite positively weighted spatial stock P, write d_P(i,j) for the least total weight of any downward halfspace containing distinct labels i,j. Here a downward halfspace has a nonvertical boundary z=A x+B y+C, with z below it. Strict and closed finite traces are equivalent after intercept adjustment. Call P all-visible if every singleton is such a trace.

The previously formulated conjecture demanded that **every** weighted stock could be replaced by an all-visible stock (arbitrary new projections and heights, unchanged labels and weights) simultaneously satisfying all pair-depth inequalities d_new(i,j)≤d_old(i,j).

This is false for six sites, and six is the smallest possible cardinality by the independently proved n≤5 theorem. This counterexample does **not** disprove equality of the free all-visible and hidden global max-depth infima: one cannot infer a conflict at the maximum from incompatible individual pair constraints.

## 1. Actual integer stock

Labels 0,…,5 have coordinates

    0: (131,139,84)
    1: (-3,-4,-1)
    2: (-4,-5,-3)
    3: (-32,0,0)
    4: (0,-32,0)
    5: (0,0,0)

and weights (2,1,1,2,2,1). In the lexicographic pair order 01,02,03,04,05,12,13,14,15,23,24,25,34,35,45 the exact d values are

    4,3,4,4,3,2,4,3,3,3,3,2,4,3,4.

There are exactly eleven isolated pairs: all except 01,13,15,45. For each of the eleven present pairs, and for the four missing pairs augmented by one light blocker, here are strict rational cap witnesses (A,B,C,D) meaning z<(A x+B y+C)/D, D>0:

    02: (11,0,-2,16)
    12: (0,0,-1,2)
    03: (-139,1507,-2224,2224)
    23: (-1,1,-1,1)
    123: (-1,0,-3,3)
    04: (7,-5,-1,1)
    14: (163,-151,-115,3)
    24: (12,-1,-16,32)
    34: (-5,-5,-137,23)
    05: (1,44,16,64)
    015: (2,16,63,8)
    25: (4,61,64,128)
    125: (4,1,16,16)
    35: (-8,22,3,24)
    245: (2,0,1,4)

Every sign can be independently verified by multiplying by D. The 15 witnesses alone suffice to impose the constraints used below; we also give exact full trace enumeration as a control.

No projected triple is collinear and no lifted quadruple is coplanar. For a triple I of projected noncollinear labels, there is a unique plane through its three lifts; evaluate its strict downward side B on the other three labels by oriented area determinants. The 8 subsets of the triple can independently be included/excluded by small slope/intercept perturbations, giving traces B∪J for J⊆I. This produces exactly 42 traces, with bitmasks in the replay. It is exhaustive: in the three-dimensional plane parameter space (A,B,C), each chamber has closure a full-dimensional polyhedron whose lineality space is zero, since the site-plane normals (x_i,y_i,1) span R³. Such a nonempty pointed polyhedron has a vertex, at the intersection of three parameter planes. By genericity these are exactly three and the chamber signs are among the 8 completions. The only hidden singleton is 1.

## 2. Lower triangulation facts used for the impossibility

For any generic all-visible spatial stock, let D₂ be the graph of exact two-label downward cap traces. Its projected straight graph is exactly the regular triangulation of its lower hull.

Indeed if a slope places i,j strictly below every other label, suppose i's score z_i−s·p_i is smaller than j's. At another slope t, j is uniquely lowest by lower visibility. Along the segment of slopes s→t, j's strict inequalities versus every other label except i persist by affinity. At a point of equality with i, the two scores tie strictly below all others; this is a supporting lower edge. The case where i,j were already tied is immediate. Conversely every lower edge has a strict exposing slope because of the generic triangular lower hull (for hull boundary edges, choose a supporting direction with finite slope in the adjacent normal sector). Its pair is a strict cap trace. Thus D₂ is a planar straight triangulation on all sites, with E=3n−3−h edges where h is the projected hull size.

Every subset of an all-visible stock remains all-visible. Deleting labels preserves any existing exact pair trace not involving them. Moreover a cap containing exactly i,j and at most one allowed blocker a is equivalent to exact pair isolation after deleting a (or already exact isolation).

It is enough to rule out generic all-visible candidates: choose finite strict witnesses for the required pairs, required small-weight caps, and singleton exposures in any alleged degenerate candidate. A sufficiently small joint perturbation preserves these strict traces while removing projected collinear triples and lifted coplanar quadruples. The resulting candidate still satisfies all the required upper depth bounds.

## 3. Forced edges and topology

Suppose an all-visible stock with these six labels and weights dominates the displayed stock. Every one of the original eleven isolated pairs must remain isolated: their depth is just their two endpoint weights, and all weights are positive. Thus the projected D₂ of the alleged stock contains:

* On five labels C={0,2,3,4,5}, the nine-edge maximal planar graph K5−45, a triangular bipyramid with base triangle {0,2,3} and tips 4,5;
* Edges 12 and 14.

Pair 45 cannot be an exact pair trace in the alleged stock, for adding it to the nine core edges would be a planar K5. Pair 15 cannot be isolated either. In every planar embedding of the maximal planar five-vertex core, each face is a triangle and no face contains both 4 and 5, because 45 is not an edge. The new vertex 1 lies in one face of the core (possibly unbounded) and all its core neighbors must lie on that face boundary. Connecting 1 to 2,4,5 is therefore impossible.

The original upper bound d(15)≤3 permits only one extra unit of mass beyond the two light endpoints; the only other light label is 2. Since 15 is not isolated, deleting 2 must make 15 an exact pair trace.

The original upper bound d(45)≤4 also permits only one extra unit beyond the endpoint masses 2+1. Its other light labels are 1 and 2. Deleting 1 cannot isolate 45, since the surviving core still has its nine forced edges and K5 would violate planarity. Thus deleting 2 must make 45 an exact pair trace as well.

Only the two missing pairs 01 and 13 may still be isolated in the original candidate. At most one can be isolated, since the eleven forced edges plus both would be thirteen edges on six planar vertices. For either missing pair its bound permits exactly one extra light label, namely 2 or 5 (unless the pair is isolated already).

## 4. Case analysis: no all-visible candidate

**Case A: 01 is isolated.** There are then twelve edges in the six-site graph, so 13 is not isolated. To attain its permitted depth, 13 must become isolated after deleting 2 or deleting 5.

After deleting 2, the labels {0,3,4,5} contain a completely forced K4: all six pairs except 45 were core edges, and 45 is forced in this deletion by the preceding argument. In addition 10,14,15 are all isolated (10 and 14 survive, 15 becomes isolated). These nine distinct edges saturate the planar five-vertex maximum. Consequently 13 cannot be isolated.

After deleting 5, the core labels {0,2,3,4} contain a surviving K4; 10,12,14 also survive. Again nine distinct edges saturate the bound, so 13 cannot be isolated. Contradiction.

**Case B: 13 is isolated.** Interchanging the equal-weight labels 0 and 3 in the preceding argument gives the identical contradiction for 01.

**Case C: neither 01 nor 13 is isolated.** The original all-visible graph then has exactly the eleven forced edges, with degree 2 at vertex 1. Since it is a straight lower triangulation on six generic projected sites, its hull has h=3·6−3−11=4 vertices. Vertex 1 is on the hull (an interior triangulation vertex has at least three neighbors). The five core vertices alone have nine edges, hence form a triangular hull: this follows both from the plane triangulation formula or maximal planarity and strict general position. Inserting 1 outside this triangle gives exactly four hull vertices, so all three former hull vertices remain and 1 has hull neighbors 2 and 4 (its only two neighbors). The third former hull vertex cannot be 5 because 45 is not an isolated core edge and all hull edges are such edges. Therefore 5 is strictly interior to the original projected hull.

Deleting 5 preserves the four hull vertices. On the five remaining generic all-visible sites the lower triangulation therefore has precisely 3·5−3−4=8 edges. Eight edges already survive from the original graph (the vertices adjacent to 5 were exactly 0,2,3). Thus neither 01 nor 13 can become isolated by deleting 5.

Their upper depth bounds consequently force both 01 and 13 to become isolated after deleting 2. But the five sites remaining after that deletion contain the already forced K4 on {0,3,4,5} and the two forced edges 14,15: eight distinct edges before adding 01,13, hence ten afterward. This exceeds the planar five-vertex bound nine. Contradiction.

All cases contradict planarity and the actual hull vertex count. We have disproved the free-reprojection pairwise matrix conjecture. In view of the earlier exact weighted n≤5 theorem this is cardinality-sharp. The unrestricted A4 extremal maximum and unweighted matrix-domination questions remain open here.

## Discovery method (not a proof dependency)

This witness came from an exhaustive oriented-matroid trace enumeration of 6 ordinary labels plus a vertical infinity element: rank-four primal, rank-three dual on seven elements. With fixed pivot angle order there are 20 free signs, 105 three-term Grassmann–Plücker tests; 908 accepted normalized sign vectors fall into 11 reorientation/label orbits, all 11 separately realizable by explicit integer rank-three vectors. All possible marked infinity elements, feasible affine charts and vertical orientations yield 4928 raw trace banks, 2432 distinct fixed-label banks and 1221 modulo label permutation, 174 all-visible. Of the 1047 hidden classes, 934 can be dominated for all weights using a single all-visible cap-subset template, whereas 113 fail that stronger condition. A weight enumeration among these found the displayed obstruction. The human proof above is independent of this large enumeration; only the explicit physical cap witness arithmetic is needed.
