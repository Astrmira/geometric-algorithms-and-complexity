# Facet incidence versus two-dimensional fiber complexity in every actual 4-polytope

**Theorem.** Let Q be a full-dimensional 4-polytope with N vertices, and fix any rank-two affine projection π onto a plane. Let L be the largest number of edges of a two-dimensional fiber polygon Q∩π^{-1}(x), over x in the interior of π(Q). Then

Σ_F |V(F)| ≤ (12L+4)N,

and the rich-facet excess obeys

Σ_F (|V(F)|−4) ≤ (4L+4)N.

More generally the analogous nonzero-direction inequalities for any subfamily of facets hold using only the maximum number of its projected polygons whose interiors contain one point, or equivalently the maximum number of fiber edges contributed by that subfamily.

In particular, if the vertical components of all facet outward normals use at most k distinct nonzero **oriented rays** (allow also zero components), then L≤k and these estimates hold with k. A fixed finite direction palette forces a linear-size independent set in the true all-facet hypergraph. Conversely, every projection direction of a cyclic 4-polytope on N vertices admits some translated two-plane section in that kernel direction with at least (N−5)/6 polygon edges, by its N(N−3)/2 tetrahedral facets. These conclusions concern all actual supporting facets, not only a prescribed 2+2 or macro facet catalogue.

## 1. Facets projected to polygons and their fiber edges

Let the two-dimensional kernel direction space be V. Classify each actual facet by the restriction of its outward normal to V (a vector of the dual V). A facet with nonzero restriction projects to a full two-dimensional convex polygon: its affine hyperplane has kernel intersection of dimension one, so its 3-dimensional affine direction space maps with rank two.

For x in the interior of the overall planar projection π(Q), its fiber Q_x has nonempty relative interior in the two-plane. If x belongs to the interior of one facet polygon π(F), some point in the relative interior of F projects to x (projection of relative interior equals relative interior of the projection). At that point the fiber intersects the facet hyperplane in a segment with nonempty relative interior. More precisely, among all points of Q_x the facet's restricted linear normal is maximized exactly on this fiber segment: the source coordinates x are fixed, so equality of the restricted score is exactly equality in the original facet support. Thus every facet polygon containing x in its interior contributes an actual nontrivial edge of the fiber polygon.

Distinct original facets contributing at the same x give distinct fiber edges. Otherwise the common fiber segment would contain a point in the relative interior of one original facet, which cannot also lie in another facet's supporting hyperplane. The interior overlap depth of the facet polygons is therefore at most the fiber edge number L. Conversely each edge of Q_x lies in at least one original facet with a nonzero vertical normal, so it is accounted for by some projected facet; for the stated upper incidence bounds only the forward depth≤L implication is needed, without any generic fiber equivalence requirement on accidental multiple facet origins of one edge. Also a fiber polygon has at most one edge for any fixed oriented outward normal ray, giving L≤k when all original nonzero restrictions use a k-ray palette.

At any projected point x (even on the boundary of π(Q) or a facet polygon), a nonzero-vertical-normal facet can have at most **two original vertices above x**. The original facet's maximizing set in the fiber lies on a line (the fixed-value nonzero linear functional on the fiber plane), hence is a segment or point. Any original polytope vertex in that set is extreme therein, so must be one of its endpoints. This remains true if the fiber itself has dimension one or zero.

## 2. A planar bounded-ply polygon incidence bound

Let S be the finite set of distinct projected original stock points, of size N_0≤N. Take any family of two-dimensional convex polygons with vertices in S, whose open interiors have depth at most L. Each polygon may contain further S labels in its interior or on its sides. For polygon P count b_P≥3 distinct points of S on its whole boundary (including collinear side subdivision points). At a boundary stock point p, its open angle into P has length θ_{P,p}∈(0,π], with angle π at a non-corner on a side.

At a fixed p, the sum of these angles over all family polygons whose boundary contains p is ≤2π L. Indeed choose a sufficiently small circle about p so that the membership in the interior of each such polygon, away from its finitely many tangent directions, agrees with its open inward angular sector at p. This follows from each polygon's finite half-plane descriptions; inactive constraints at p remain strict near p. Their angular sectors have depth at most L because each circle point belongs to at most L open polygon interiors. Integrating angular measure yields the bound.

For each P the sum of its subdivided boundary angles is exactly π(b_P−2), by the ordinary convex polygon angle formula with collinear side labels contributing π. Summing over stock points and polygons gives

Σ_P(b_P−2)≤2L N_0.

Since b_P≥3, we also have Σ b_P≤3Σ(b_P−2)≤6L N_0. This proof does not assume polygon boundaries are noncrossing and works for overlapping polygon families with bounded interior depth. In the same-ray (depth one) case the result also has an independent planar graph proof: subdivide all polygon edges at S boundary labels, merge equal segments, and use that interiors cannot cross, at most two polygons share each boundary segment, and a simple planar graph on N_0 vertices has ≤3N_0−6 edges.

## 3. Actual original vertex incidences and rich excess

Apply Section 2 to any desired subfamily F of nonzero-vertical-normal facets. For each F let b_F count all projected stock points on the polygon boundary, and let I_F be the number of actual vertices of F projecting into the interior of its polygon. The previous general two-feature incidence theorem (c6-two-feature-incidence-angle-budget, Section 3) gives Σ I_F≤2N, valid for the actual all-facet family and hence for any subfamily: interior projected points are in the relative interior of the convex hull of the other projected facet labels. There are at most two actual vertices above each projected boundary point of F, by Section 1. Therefore

Σ |V(F)|≤2Σ b_F+Σ I_F≤(12L+2)N,

and, more sensitively to richness,

Σ (|V(F)|−4) ≤2Σ(b_F−2)+Σ I_F≤(4L+2)N.

Zero-vertical-normal facets depend only on the two projection coordinates. Each projects to a supporting edge of the overall planar polygon π(Q): its image cannot be zero-dimensional since its own dimension is three and the kernel has dimension two, and it is a proper exposed face of the planar projection. Each such projected boundary edge determines at most one original facet hyperplane. Any original vertex projects to at most two planar boundary edges, so all zero-vertical-normal facets together have at most 2N original vertex incidences. Adding this gives the stated full inequalities. In particular, the number of actual rich facets of size ≥r>4 is at most (4L+4)N/(r−4), which also bounds a strong transversal hitting just that rich family.

## 4. Consequences for directional palettes, independent sets and unavoidable section complexity

If the k nonzero restricted normal directions are fixed oriented rays, then polygon overlap depth ≤k directly (at most one fiber edge for each ray). Hence total facet count f_3≤(12k+4)N/s if every facet has at least s vertices (s≥4). Include each original vertex independently with probability p and delete one from each entirely selected facet. This gives

α(Q)≥N[p−((12k+4)/s)p^s].

Take p=(12k+4)^(-1/(s−1)), yielding α(Q)≥(1−1/s)(12k+4)^(-1/(s−1))N. Thus uniform finite directional palette precludes transversal ratio tending to one, with or without simplex facets.

Conversely, on any 4-polytope the total facet incidence is at least 4f_3. Thus for every rank-two projection,

L ≥ f_3/(3N)−1/3.

On the cyclic 4-polytope f_3=N(N−3)/2, this gives L≥(N−5)/6 (round upward if positive). Equivalently for **every fixed two-plane direction** there is some translated plane with that direction whose true section polygon has linearly many edges. This concerns possibly different translations for different directions; no statement about a fixed section through the origin or a fixed facet construction is implied.

These are genuine unrestricted geometric incidence inequalities conditional on a measurable fiber complexity parameter. They do not imply a fixed universal L for inscribed or arbitrary 4-polytopes; the cyclic example shows no such uniform bound exists.

## 5. Independent exact same-ray controls

check.py enumerates all actual facets of five true rational ordinary 4-polytopes by homogeneous integer cofactor support signs (cube, cross-polytope, moment4, and two products of rational polygons including nonsimplicial facets). For 16 rank-two rational projections per stock it solves the exact kernel, groups every actual outward facet normal by its oriented restricted ray, checks the complete projected convex polygons in each group are pairwise weakly separable (interiors disjoint), verifies physical fiber multiplicity at most two, subdivides boundary segments at all projected original labels and checks their actual planar noncrossing graph and edge multiplicity, and audits interior/boundary incidence counts. It also checks all zero-ray facet projections and each vertex's zero-ray incidence cap. This is an independent exact check of the important same-ray case. The bounded-ply extension above is analytic via angles and does not require pairwise noncrossing.

The preceding two-feature projection interior budget is independently controlled in its own proof package.