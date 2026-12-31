# A hull-neighbor correction for physical common-repair splits

Fix a finite ordinary Euclidean stock P in R^d in affine and full paraboloid general position. For 2≤k≤d let r=d−k+1, and let R be an r-label Delaunay face. Write v_R for the number of actual vertices in its lower Delaunay link and t_R for the number of inclusion-minimal absent k-targets of which R is a subset of the single-deletion repairs. For a boundary R let h_R be the number of sites w outside R for which R∪{w} is a physical convex-hull face. Then

* interior: t_R≤v_R−k−1;
* boundary: **t_R≤v_R−h_R** (h_R≥k).

The preceding polar theorem only gave v_R−k on boundary cores. The improvement can hold with an actually nonempty set of missing targets. This refinement alone does not solve H(16,3).

## Proof and the equality obstruction

Recall the model, to fix both meanings of “boundary”. The (d−k)-dimensional face indexed by R has a k-dimensional polar Q_R in the equidistance-coordinate space, with one nonzero extreme for every actual link label; in the boundary case there is one extra, exposed vertex o=0. Nonzero facets not containing o are the actual full lower Delaunay cofaces of R, and the facets containing o come from ordinary physical hull supports through R. Indeed the projected site differences all have positive rescalings; a plane through the polar origin supporting them is equivalent to a linear functional constant on the physical core and supporting the actual physical hull. Full affine GP makes both corresponding hull facets simplicial (if R has d−k+1 labels this plane can contain only k−1 outside labels). Consequently the vertices adjacent to o in Q_R are exactly the h_R hull-link sites: if an edge contains o and w some facet contains them; conversely if a hull facet contains R+w the corresponding simplicial polar facet has edge o,w. In particular h_R≥k, as every vertex of a full k-polytope has at least k neighbors.

Actual common-repair targets in this dimension correspond to a family of pairwise noncrossing full hyperplane sections of Q_R, each a (k−1)-simplex S with k original nonzero vertices and ∂S⊂∂Q_R. The entire affine section, not just an arbitrary interior chord or a target's regular face, equals S. Distinct sections meet only in common faces. Cut Q_R by each of these sections. Every cut splits one k-polytope into two, creates no new vertices (the new cut facet itself is a simplex of original vertices), and doubles exactly the k vertices of the section. If the final cells have vertex counts V_i, then
Σ_i(V_i−k−1)=V−k−1−t_R,
where V is the original polar vertex count; this follows by subtracting k+1 per cell, since each cut adds k to the sum of the vertex counts and one to the cell count. This observation also reproves the interior bound.

On the boundary, no section plane can contain o. Otherwise the section equals S and its vertex o must be one of S's vertices, impossible. Hence o belongs to a unique final cell C_o. Every original edge o,w of Q_R is contained in C_o: if a cutting plane met the relative interior of that original edge without containing the edge, its intersection would be an extreme point of the full hyperplane section. To see this, the edge is a face with an exposing linear functional attaining its maximum exactly on the edge; on the section its maximizer would then be the single interior point of the edge, which is not an original vertex. All section vertices are original, ruling this out. Cutting through w itself does not remove the edge from the o-side closed cell. This proves {o}∪N(o)⊂C_o and V_o≥h_R+1. The cell surplus identity gives v_R−k−t_R≥h_R−k, i.e. the desired result.

The identity also characterizes equality inside this particular geometrically realized partition: all other cells must be k-simplices and the o-cell must have precisely the original vertex set {o}∪N(o). In the interior case saturation requires every cell to be a k-simplex. These are combinatorial necessary conditions on the actual decomposition (and sufficient given the decomposition), not sufficient tests for existence of ordinary ball repair targets on any proposed abstract hull.

## Relative global incidence law

Put f_j^int=f_j−f_j^boundary, where f_j counts ALL j-dimensional Delaunay faces and f_j^boundary counts those that are faces of the physical hull. Summing over all r-label cores now gives

Σ_(minimal absent |T|=k) binom(|Rep(T)|,r) ≤ (r+1) f_r^int − (k+1) f_(r−1)^int.

Indeed Σ_R v_R=(r+1) f_r, Σ_(R boundary) h_R=(r+1) f_r^boundary, and the constant k+1 is paid only at interior R. Every r-subset of the repairs of a minimal target is a genuine physical Delaunay face by the established repair-star lemma. Compared with the previous global expression this subtracts Σ_(boundary R)(h_R−k). In 3D for k=3 the relative law is at most 2 times the number of non-hull Delaunay edges minus 4 times the number of interior sites; for a convex-position stock this reduces to twice the number of non-hull edges. No summed sharpness is asserted. The k=2 case has h_R=2 on the simplicial (d−1)-sphere, as expected from the original codimension-two exposed-chain count.

## Exact controls

The replay reconstructs every full Delaunay simplex by ordinary Euclidean norm interpolation, every physical hull facet independently by literal oriented determinants rather than just Delaunay boundary multiplicities, every strict ball trace from physical lifted sign rays, and all actual missing targets (including their proper-subset conditions) and designated repair incidences. It checks the stronger local and relative summed capacities over 12 prior physical GP stocks and, when a previous polar bank is present, checks every hull star is on the same closed side as zero for each actual selected split. These cover 1,607 cores, of which 1,243 are on the actual hull; 510 improve strictly. The previous total capacity of 2,063 becomes 1,265, with all 429 actual incidences covered. These were 34 stock/k pairs, 236,800 full sign masks, and 185,608 literal score comparisons. The original 3D tetrahedron-hull H16 controls do not improve here.

Four additional small literal 3D GP stocks give strictly stronger bounds that are nevertheless attained with actual positive targets: (h,v,t)=(5,6,1),(4,5,1),(6,7,1),(5,7,2). The last has a five-neighbor physical hull star, seven genuine link vertices and exactly the two minimal absent triples (0,2,8) and (0,7,8) repaired by core label 1. Its old v−3 capacity was 4; its new v−h capacity is exactly 2. All four include independent affine Radon-circuit reconstruction of the complete ordinary sign table. The witness coordinates and physical certificates are printed in the replay data. This is positive evidence for meaningful improvement with h>k, not a general existence theorem at every prescribed h.

## Replay

Use the ordinary polar regular repair-split packet as dependency. Pass its directory to `python -B verify.py PATH_TO_POLAR_PACKET`; that directory must include its five source/bank files, its own generated replay.json, plus the codimension-two predecessor's codim-replay.json. The verifier performs no filesystem writes; its EVIDENCE line is canonical compact JSON followed by one newline.
