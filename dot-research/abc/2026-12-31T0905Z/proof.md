# Conditional sharp leading coefficient for unrestricted C5 exact-three ball traces via edge-disjoint triangular faces

**This is a conditional theorem.** The new elementary reduction is independently proved here; the purported recent external packing theorem (P) below has not been independently audited. No unconditional sharp leading coefficient is asserted.

Let P be an n-point finite Euclidean stock in R³ in affine and spherical GP, no four coplanar/no five cospherical. Any degenerate input can be slightly perturbed while retaining all strict exact-three traces (each has a sphere with strict inequalities, and only finitely many are needed), so GP upper bounds also cover arbitrary stocks. Use the established C5 strong-pair theorem:

 b3(P)=(n−2)²+n−h+s−m1−2m0,

where h is hull vertex count, m_i counts missing pairs with i third-label unlockers, and s=m3. A strong missing pair T={p,q} has three distinct blockers S={a,b,c}; its two old Delaunay tetrahedra S+p,S+q share the triangle S. Distinct strong cores cannot share four labels and therefore cannot share either old tetrahedron. Owner pairs are distinct.

Use homogeneous rows V_i=(1,x_i,y_i,z_i,||p_i||²) and V_N=(0,0,0,0,1). A positive normalization by first+last coordinate places them in an affine 4-plane. Their convex hull Q has V=n+1 vertices (the usual stereographic inscribed realization after affine coordinate change). All five-row bases are independent: a five-row finite determinant is nonzero by no cospherical five and affine GP, and five rows containing N give a nonzero affine four-row determinant. Hence Q is simplicial. Facets excluding N are exactly the finite empty-sphere Delaunay tetrahedra; the upper boundary facets are the affine hull triangles plus N. In particular the two tetrahedra of each strong core are literal facets of the original convex Q. For its edge and tetrahedral facet counts E,F, the triangulated 3-sphere boundary gives F=E−V≤V(V−3)/2. Each triangle is in exactly two facets. The link of an edge is a simplicial cycle, so its number of incident facets equals its number of incident triangular faces.

## External hypothesis and elementary reduction

Define L(V) as the largest number of pairwise edge-disjoint triangular faces of a simplicial convex 4-polytope in GP with at most V vertices. Assume only

 (P) L(V)=o(V²).

This concerns CONVEX polytopes, not arbitrary triangulated spheres. For any fixed integer D≥3, mark a Q-edge high if its facet degree is ≥D, low otherwise. Let H be the high-edge set and H_v the high neighbors of vertex v. The sum of edge degrees is 6F, giving |H|≤6F/D.

Let A_D count all-low triangular faces. Greedily choose one such triangle and discard every all-low triangle sharing one of its edges. Each of three low edges lies in fewer than D triangles, so each choice discards at most 3D; a pairwise edge-disjoint triangular family of size at least A_D/(3D) follows. Therefore A_D≤3D L(V).

Let B_D count triangles with at least two high edges. Each such triangle has a vertex v with both incident edges high. Its corresponding edge is in the planar link graph of v induced on H_v. This simple planar graph has at most 3|H_v| edges (also holds when there are fewer than three vertices). Summation gives B_D≤Σ_v3|H_v|=6|H|.

A triangle is regular if exactly one edge is high, and a tetrahedral facet is regular if all four of its triangle faces are regular. A regular facet contains exactly two high edges because each high edge occurs in exactly two of the four triangles. They are opposite edges (not adjacent, else the common triangle would have two high edges). Any nonregular facet is incident to a triangle counted in A_D+B_D, each in exactly two facets, so the number of nonregular facets is at most 2(A_D+B_D)≤2A_D+12|H|.

A strong core is irregular if either of its two old facets is nonregular. Since distinct strong cores consume disjoint old facets, the number of irregular cores is at most 2A_D+12|H|.

For a regular core both old facets S+p and S+q are regular. Up to renaming, the shared triangle S={a,b,c} has exactly one high edge ab; its two respective opposite edges cp,cq in the facets must both be high. Assign the core to c, its unique blocker opposite the high edge of S. The owner endpoints p,q are high neighbors of c.

For fixed c, all assigned owner pairs form a simple planar graph ON THE HIGH NEIGHBORS H_c. In the ORIGINAL convex Q, the two-sphere link of c contains adjacent triangular faces pab,qab for each such core. Draw the owner pair as the two paths from p to midpoint(ab) and midpoint(ab) to q, in those respective face interiors. Distinct assigned cores consume distinct link triangles, since otherwise their old tetrahedra of Q coincide. They cannot cross the same link-edge interior midpoint either, because that would require consuming the same two link triangles. Thus different paths meet only at common owner endpoints, establishing the planar graph drawing without assuming the reverse-flipped complex is regular or polytopal. Its edges number at most 3|H_c|. Summing c, the number of regular strong cores is at most 6|H|.

Consequently the new deterministic inequality, requiring no external asymptotic theorem, is

 s ≤ 2A_D+18|H| ≤ 6D L(V)+108F/D.                                    (1)

For fixed D, under (P), limsup s/n² ≤ 54/D from V=n+1 and F≤V(V−3)/2. Let D→∞ and s=o(n²). Then b3(P)≤(n−2)²+n−h+s≤(1+o(1))n² uniformly. The known physical cyclic/moment-curve construction already gives at least (n−2)² exact-three traces, so the true unrestricted leading coefficient is 1 CONDITIONALLY ON (P). This does not close the exact finite H(16,3), any finite lower-order coefficient, or every b_j. An explicit uniform rate transfer follows. For L(V)>0, if sqrt(18F/L(V))≥3 take its ceiling as D in (1), obtaining s≤36 sqrt(2F L(V))+6 L(V). Otherwise F<L(V)/2 and the disjoint old-facet packing gives s≤F/2<L(V)/4, so the same upper bound holds trivially. Hence always s≤36 V sqrt(L(V))+6 L(V). This transfers any rate establishing (P) without a new regularity argument.

## Claimed external theorem and exact statement matching

A recent AI-led anonymous preprint, Laughing Bear, *The maximal degree of vertex maps of simplicial 4-polytopes, and edge-disjoint triangular faces*, Hexagonmath 2612.09366v1, 2026-12-27, https://hexagonmath.org/2612.09366v1, claims exactly (P). Public source https://github.com/laughingbear/topological-degree-n3k3, observed commit 2c51f7865930377d5b093bb23b9b0e93ec0821da. Its own README explicitly says no human has checked the proofs or definitions and nothing is peer reviewed, notwithstanding claimed AI reader and Lean checks. We have NOT independently run the external Lean project or vetted its long underlying proof chain. We therefore keep (P) as an explicit hypothesis, not an unconditional asserted external fact.

We did read the publicly stated FORMAL DEFINITIONS and verify model and quantifier alignment:

- File n4-one-eighth/lean/LeanShapes/Defs.lean: Config X requires every at-most-five subset linearly independent and a linear function strictly positive on all vectors. Our homogeneous physical rows V_i and North V_N satisfy exactly this (five-row independence shown above, smaller subsets extend to five; functional first+last is positive).
- IsFace X t requires a three-element subset and a linear function zero on its elements and positive on every other label of X. Every triangular surface face of convex Q has exactly such an exposing functional, and positive homogeneous normalization does not change the zero/strict sign pattern.
- LinFam requires IsFace for every member and at most one common label between distinct members, exactly pairwise edge-disjoint triangular faces here. famSizes n maximizes over configurations with at most n vectors, not one particular configuration. Our input uses V=n+1.
- LOWstar is the little-o at infinity assertion for the supremum family cardinality L(n) vs n², exactly the uniform-over-configurations asymptotic needed by (P).
- File n4-one-eighth/lean/Bend/UPFin.lean, theorem lowstar, claims LOWstar with an epsilon/eventually-ge-atTop argument; file Bend/UPMain.lean theorem final includes it. File lean/README.md claims all source files compiled with standard axioms only. Our independent check is of statement/definition/quantifier matching, not kernel execution/proof-chain audit.

For comparison, Nevo–Santos–Wilson, *Many triangulated odd-spheres*, arXiv:1408.3501 (2014), Thm1.1/1.3/1.4 and Cor4.8/4.9, construct arbitrary polyhedral 3-spheres with order V² bipyramidal facets and true convex (not necessarily inscribed) 4-polytopes with order V^(3/2) bipyramidal facets or degree-three edges. This is consistent with (P) and warns that a pure 3-sphere bound cannot substitute for convex packing. Our original-link reduction avoids any assertion that all reverse strong flips can be made convex simultaneously.

## Exact finite physical replay

The code enumerates all empty-sphere finite facets and affine hull triangular facets with North adjoined; checks each actual ridge has exactly two facets and Euler F=E−V; recovers all exact ball trace pairs/triples and strong unlocker inventories; tests all 15 degree thresholds D=3,4,5,6,7,8,9,10,12,14,16,20,24,32,64. It independently checks every high-neighbor induced link bound, computes a literal greedy edge-disjoint all-low triangle packing, checks every regular facet's high-edge matching, and charges each strong core exactly as proved. Every tested regular group consumes distinct actual link triangles and uses only high-neighbor owner endpoints.

There are 38 actual stocks, 219 actual strong cores, 2,983 lifted tetrahedral facets, 3,582 lifted edges, 5,966 triangular faces. The replay has 78,714 physical affine determinant computations, 1,193,195 sphere powers, 8,985 threshold-link checks, and 3,285 core-threshold checks (one regular, 3,284 irregular). Summed across stocks/thresholds: 40,490 all-low triangles, 15,495 multiple-high triangles and 5,885 selected greedy triangle occurrences. The nonvacuous actual regular-core example is lex-16-2-scale13 at D=6, 19 high edges, seven all-low triangles, 21 multiple-high, 25 bad old facets, one regular and zero irregular strong cores, assigned blocker c=4 with two high-neighbor owners and one restricted planar graph edge. Other controls include the actual H16 best stock and its neutral physical variant, cyclic, near-neighborly and other real stocks. No finite data is interpreted as proving (P).

Run node replay.js on each input shard in manifest.json. All determinant decisions use BigInt coordinates. The elementary inequality (1) is proved analytically, independently of the finite controls or any numerical approximation.
