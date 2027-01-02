# Exact ambient insertion-cost oracle and a genuine cost-two obstruction

For a pair-generic additive point stock S=A union B, A its full ordinary-minimal layer in role0, the preceding coordinate-preserving Ferrers completion theorem inserts an inclusion-minimal hole of the pure F-chain pair rank image while keeping every old (a,c,d) coordinate literally unchanged. All newly inserted roots remain ordinary-minimal and preserve the old and new pure-A ranks; the pure-A pair body stays fixed.

We give an exact finite arrangement test for the minimum possible increase of the FULL surrounding actual three-role body volume V when doing one such physical insertion, and a stock where that minimum is two. Thus one cannot universally fill the pure-A pair surplus at unit ambient cost. No direct count counterexample is claimed.

## 1. Complete admissible physical insertion region and ambient arrangement

Fix an inclusion-minimal hole h=(p,q). Let X be last old rank-code dominator and Y first old dominated label in increasing a-order; let (L,U) be the strict d interval determined by its other grid partial order (delta predecessors and successors). The full physical open insertion domain preserving the original A orders and giving the prescribed minimal hole code is the union over consecutive A gaps between X and Y of the open rectangles

    a_i<a<a_(i+1),  c_(i+1)<c<c_i,  L<-a-c<U.

Finite excluded stage ties against all S are also disallowed. These exactly describe the order-extension conditions and true F0-chain insertions for a minimal hole; the preceding physical completion theorem proves they are nonempty.

Let z=(a,c,d), d=-a-c, denote the inserted point. For each stage r form the finite line-level set

    Theta_r = {old score x_r} union {-x_(r+1)-y_(r+2): x,y old roots},

where subscripts are cyclic, and x,y may coincide. Partition the plane by the three-direction lines z_r=t with t in Theta_r.

Inside every open arrangement cell, the three stage orders of the extended stock are fixed, so every ordinary role chain comparison, chain-rank table on root-order grids, and actual critical arc label pattern is fixed. For any triple of these arc labels, feasibility consists of three coordinate endpoint inequalities and two additive sum inequalities:

    lo_r<=hi_r for all r,  sum lo_r<=0<=sum hi_r.

Each endpoint is a stage coordinate of either an old root or the new point. A coordinate inequality can only change sign at an old stage-level line (or is constant/same-root). Each sum uses one score at each of the three stages. If it contains exactly one new-point score, its zero is one of the second family of lines; if exactly two, their sum equals the negative of the omitted new score and the zero is an old stage-level line; if three, it is identically zero; and if none, it is constant. Thus the full compatible critical triple relation on labels, and hence V, is constant throughout every open cell. The admissible hole domain boundaries themselves are arrangement lines (old a,c,d values). There are O(n^2) lines and O(n^4) open cells.

If the new point lies on an arrangement boundary without violating stage distinctness, the nearby open cells have the same stage orders, hence same critical arc labels. Every triple compatible in a sufficiently near open cell stays compatible at the boundary by closed interval inequalities. In particular boundary V is at least the minimum neighboring open-cell V. The insertion domain is open apart from excluding stage ties, so its global minimum V occurs in an open cell (one of the finitely many cell values). It suffices to enumerate those cells; no lower-dimensional boundary can give a smaller value. For tasks imposing additional exact-equality constraints one would need to handle their faces explicitly; this oracle concerns the open physical hole domain and minimum full V.

A convenient exact all-cell sampling method for integer old scores is to enumerate intersections of any two nonparallel arrangement lines. For each intersection vertex use the six sector directions in (a,c):
    (1,1),(2,-1),(1,-2),(-1,-1),(-2,1),(-1,2),
each multiplied by 1/4. Their projections on all three stage coordinates are nonzero and have absolute value <=2 before multiplying by 1/4. All intercepts and vertices are integers, so the perturbation cannot cross any nonincident arrangement line. Incident lines split into sectors, and the directions include a point in every sector of the possible incident directions. Every open arrangement cell meeting the admissible domain is contained in one bounded A-gap rectangle, so its closure has a vertex; a sector sample from that vertex lies inside the cell. Filter samples by the physical hole conditions and all distinct scores, deduplicate if desired, and recompute V exactly. For rational old scores first apply a common denominator scale; computed sample offsets in original units divide by that scale. This is a finite full-domain certificate, not a heuristic real grid.

## 2. Concrete counterexample to the universal cost-at-most-one rule

Use the following old coordinates (a,y) with scores (a,y-a,-y), all integer exact:

    (0,0),(2,-6),(4,-15),(18,-3),(20,-9),(22,-12),
    (21,-4),(6,-10),(1,9).

The full stock has nine roots, g=(2,2,4), V=12. Its ordinary0 minimum layer is exactly the first six labels, in increasing a-order. Its pure rank codes in that order are

    (1,4),(2,3),(2,1),(1,3),(1,2),(1,1).

Pure pair Ferrers widths (by increasing q) are [2,2,2,1], with exactly one hole (2,2). The allowed a-gap is uniquely between old A labels 1 and 2 (a=2 and a=4); their c values are -8 and -19. The allowed strict new d interval is (9,15). Therefore every physical completion preserving old coordinates and the given hole code must be in the open rectangle a in (2,4), c in (-19,-8) intersect d=-a-c in (9,15).

The exact arrangement has 50,43,52 distinct levels in the three families and 3,882 distinct intersection points. Six-direction sampling as proved above yields 72 distinct admissible rational sample points (not a count of distinct cells: a cell may have multiple samples). For every sample, the actual enlarged minimum layer is exactly the old A plus the new root, each old A rank code is preserved, the new code is (2,2), and its pure-A pair body is unchanged. Full-stock V increases by:
    cost 2: 24 sample points;
    cost 4: 12 sample points;
    cost 6: 36 sample points.
Thus its minimum over ALL admissible real placements is exactly 2, attained for example at new (a,c)=(9/4,-67/4) and d=58/4=14.5. The complete uncompressed sample records with their exact costs and resulting ranks are in expected.json; coordinates in these records are multiplied by 4.

This is a genuine obstruction to using coordinate-preserving Ferrers saturation as a universally free or unit-cost reduction in the full ambient count proof. It does not refute the original V>=n conjecture, which is already true in this stock (12>=9), nor the pure physical completion theorem. It also does not prove that every way of changing the old coordinates/order types has positive cost. In any exact reduction the possible extra ambient body growth must be accounted for quantitatively.

## Exact replay
check.js recomputes chain tables by longest-chain dynamic programming and critical nonnegative mixed differences, all actual compatible arc triples via integer endpoint and sum tests, the full arrangement samples, the prescribed pure layer rank codes and ambient minimum layer. It uses 4-times scaled coordinates for every placement, preserving original exact ratios, and compares all 72 sample records. The analytic arrangement argument ensures completeness over the real continuum, not just these sample points.
