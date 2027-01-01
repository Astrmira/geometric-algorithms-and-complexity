# C6 — catalog-complete AG(2,3) owner-dual triangular face test: ordinary convex and weighted-regular positives

## Result

For the fully saturated linear degree-three tetrahedral system of ../T12805-c6-affine-plane3-saturated-proper-noncoherent/proof.md, the dual hypergraph is the Steiner triple system AG(2,3) on nine owners and twelve triples. The dual's necessary ordinary convex-face condition is **not** an obstruction: its twelve triangles are simultaneously genuine 2-faces of an inscribed neighborly 4-polytope on nine vertices. In the 23-type catalog of rational inscribed realizations, exactly four distinct labeled Steiner triple systems fit, spread over three catalog types.

Consequently the dual also admits a realization of all twelve triangles as strict lower faces of a weighted regular triangulation of nine points in R³, by projective Schlegel projection (proof below). This is an existential **dual** regular-face positive, not a proof of actual primal strict-Delaunay tetrahedra; its selected dual Voronoi edges need not all be pierced at a single spherical envelope section. That further common-level/metric requirement is precisely what remains in the current AG3 problem. In particular neither the primal fixed-stock noncoherence previously proved, nor the ordinary dual realizability here, settles the sparse coherence conjecture.

## Primary data and reproducible exact census

Known classification: A. Altshuler and L. Steinberg, Neighborly 4-polytopes with 9 vertices, J. Combin. Theory Ser. A 15(3), 1973, 270–287, DOI https://doi.org/10.1016/0097-3165(73)90074-5, gives exactly 23 combinatorial types. The rational inscribed realizations of the neighborly uniform-oriented-matroid catalog are supplied by Moritz Firsching, https://firsching.ch/polytopes.html (neighborly, n=9,d=4); data file https://raw.githubusercontent.com/mo271/polytope-data/main/inscribe/neighborly/neighborly9_4inscribed.txt, accessed as GitHub blob SHA be0a680cb1535d534515dcaeb10564420fff2075. The checker embeds those 23 rows of factual exact coordinate data. Its scope is that catalog; the classification's completeness is the cited result, not re-proved by this checker.

For each catalog row convert rational coordinates on S³ to homogeneous integer rows by common positive denominator. Verify their exact unit norms. For each 4-subset F take all five determinants with each outside vertex appended. Every sign is nonzero. F is a facet iff these five determinants share a sign; then every three-subset of F is a triangular face. All 23 catalog rows yield 27 facets and 54 triangular faces as expected for nine-vertex neighborly 4-polytopes.

Generate all 9! relabelings of the fixed AG(2,3) Steiner triple system, canonicalizing each as its set of 12 triples. This yields 840 different labeled systems (its automorphism group has size 432, also checked by the enumeration). For each catalog row and each of the 840 systems independently test that all 12 triples belong to the face set. Exact integer determinant and finite set containment, no geometry numerical tolerances.

Results by zero-based catalog indices:
- index 14: one labeled STS;
- index 15: one;
- index 21: two;
- remaining 20 rows: none.

All 4 labeled positives with their vertex permutations and triangle lists are in control.json. This includes ordinary actual inscribed convex 4D dual faces, not just proper straight triangles. A single positive would already suffice for the next theorem.

## From a convex 4-polytope's selected triangular faces to a strict weighted-regular dual stock

Let P⊂R⁴ be any one of the matched simplicial polytopes, with all 12 selected owner triangles actual 2-faces. Choose any tetrahedral facet F0. With inward facet affine supporting functions l_F positive on the polytope interior, take a viewpoint v just outside the relative interior of F0: l_F0(v)<0 and l_F(v)>0 for every other facet. Such an open choice exists by starting at an interior point of F0 and moving sufficiently slightly outward.

Write n0 for the spatial normal of l_F0. Set s(x)=n0·(x−v)=l_F0(x)−l_F0(v), positive on all of P. Choose a vector w with n0·w=1 and a 4×3 injective matrix U whose columns span n0^perp. Write uniquely
    x−v=s(x)(w+U c).
Projectively map each vertex x to spatial c∈R³ and height h=1/s(x). This projective transformation is well-defined and injective on P, because s>0, and sends v to the at-infinity pure-height direction. A facet equality becomes
    l_F(x)/s(x)=l_F(v) h+n_F·U c+n_F·w,
with positive side on every other vertex. For F≠F0 the h coefficient is positive, giving strict lower-facet support of the projected lifted points; F0 alone has negative coefficient.

Each selected triangle is a ridge of exactly two distinct tetrahedral facets in this simplicial 4-polytope. At least one is not F0. A positive combination of the two supporting affine functions exposes precisely their intersection, the triangle, with every other vertex strictly positive for the combined function. Choose its positive coefficients to emphasize the facet whose h coefficient is positive enough to make the combined h coefficient positive (trivial if both positive). Thus each selected triangle has a strict affine lower support in the weighted projected stock. The three projected spatial positions are noncollinear: one of its incident lower tetrahedral facets projects to a nondegenerate spatial tetrahedron since its height is an affine function of its three spatial coordinates and its four lifted vertices independent. Projective transformations preserve affine/projective face rank on this positive chart. This gives the genuine strict weighted-regular dual realization promised above. Rational data and a rational sufficiently close viewpoint/basis permit rational coordinates and heights.

The selected triple Voronoi edge is the locus of its supporting slopes. If its two neighboring facets are both lower, this is the open segment between their unique facet-support slopes; if one is F0, it is an open ray from the corresponding lower slope (the normalized combination tends to infinity as height coefficient tends to zero). This provides an explicit new finite pool of regular owner geometries for the separate open task of finding a spherical section meeting all 12 strict edges simultaneously. A section after arbitrary invertible affine transformation of the slope coordinates is equivalently an ellipsoid meeting every one of these open dual edges transversely. No success of that metric step is asserted in this packet.

Scope: ordinary convex and strict weighted regular **owner-dual** positives for the specific AG(2,3) system. No claim of actual unweighted primal Delaunay realization, no all-degree-three closure, no contradiction with prior fixed-stock Farkas certificate for different primal points.
