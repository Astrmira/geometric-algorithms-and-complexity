# A3 strict-convex Euclidean residual length premium: six-site 2/sqrt(3) and eight-site 3/2 lower bounds

## Model, result, and relation to earlier work

Use all ordered strict Euclidean navigation demands on a strictly convex planar stock. An undirected edge is bought once at its ordinary Euclidean length. W0 is the sum of the union of edges forced by nearest-other-site demands, including all tied nearest sites where applicable. U and C are the unrestricted and plane minimum navigation lengths, respectively. We study (C-W0)/(U-W0), exactly the residual model of main chapter 19-length.tex / R19CL (universal 41.64 upper, no gap with <=5 convex sites, an explicit six-site strict gap). The earlier dot T2835 rhombus six-site packet proved limit 3/(1+sqrt(3))=1.098076..., not the constants here.

New:
- Six strictly convex sites, unique nearest neighbors and all pair distances distinct, have residual ratio tending to 2/sqrt(3)=1.154700538... .
- Eight strictly convex sites, unique nearest neighbors, have residual ratio tending to 3/2. Generic arbitrarily small perturbations give all pair distances distinct, with the same limit and identical strict navigation table. Thus the full strict-convex uniform coefficient is at least 3/2.

These are lower bounds, not a universal upper or an assertion that 3/2 is the global sharp coefficient. They are also different from the one-interior-point linear obstruction. The exact analytic families below are accompanied by a Q(sqrt(3)) symbolic-polynomial certificate for each entire sufficiently small parameter interval, and independent rational-stock enumeration.

## 1. Six-site family with one forced crossing blocker

Let X=sqrt(3), e>0, and define in cyclic order (indices 0..5):

    p0=(-X,2+e), p1=(-X-3e,e/10), p2=(0,-1),
    p3=(6/5,-6/5), p4=(X,-6e), p5=(0,1).

These are all strictly convex for sufficiently small e. The symbolic orientation check below covers every ordered-in-index triple; quadratically perturbed comparisons are lexicographically strict. The nearest-other-target rankings, ascending by distance, are

    target0: 5 1 2 4 3
    target1: 0 5 2 3 4
    target2: 3 4 5 1 0
    target3: 2 4 5 1 0
    target4: 3 2 5 1 0
    target5: 2 0 1 4 3.

They prove that the union of forced edges is F={01,05,23,25,34}. F is a plane tree, including the diagonal 25. For each source i and target t an improving neighbor is exactly one earlier in target t's ranking than i (or t itself). Inspection of these six strict rankings therefore checks every one of the 30 ordered rows. The ONLY rows remaining after F and their complete allowed edge lists are

    1->2, 1->3, 1->4: {12,13,14,15}
    4->0, 4->5:       {04,14,24,45}.

In particular the shared single edge 14 completes every row. The edge 14 crosses forced 25 because 1<2<4<5. Any solution not using 14 needs at least one edge for each of the two sources. The cheapest choices are 15 and 24, respectively: the rankings above show |15|<|12|,|13|,|14| and |24|<|04|,|14|,|45|. They are compatible with F and each other by cyclic alternation (one is a chord on each side of 25). Hence the two-edge completion F+{15,24} is plane and is cheapest possible among completions without 14.

At e=0, |14|->2X, while |15| and |24|->2. The strict inequality 2X<4 persists for small e. We have proved the exact optima on this family:

    U-W0=|14|,    C-W0=|15|+|24|,

and the residual ratio tends to 2/X. No limiting equality is used to force an edge: every local comparison is strict for e>0. The symbolic certificate covers all pair distances as well, with no identically equal distinct pairs.

## 2. Eight-site family with two incompatible single-source covers

Let h=sqrt(3)/2 and e>0. In cyclic order indices 0..7 choose

    p0 = (-1, e/(2h))
    p1 = (-e, e^2/100)
    p2 = ( e, e^2/100)
    p3 = (4e, 4e^2/25)
    p4 = (1+e, 6e/(2h))
    p5 = (1/2, h)
    p6 = (-1/2, h)
    p7 = (-3/2 + 3e/4, h - e/(20h)).

The first five points form a slightly curved lower chain and the last three an upper chain. At the limit the middle three lower helpers collide at O=(0,0) and the two residual sources p5,p6 and O are the vertices of a unit equilateral triangle. The quadratic helper heights are essential: a generic affine homotopy preserving the row table can fail strict convexity. Here all 56 oriented triples are strictly positive for sufficiently small e, as checked exactly in section 3. All nearest rankings at a fixed target are strict.

The complete rankings are

    target0: 1 7 6 2 3 5 4
    target1: 2 3 0 6 5 4 7
    target2: 1 3 5 4 6 0 7
    target3: 2 1 4 5 6 0 7
    target4: 3 5 2 1 6 0 7
    target5: 4 3 2 6 1 0 7
    target6: 7 0 1 5 2 3 4
    target7: 0 6 1 2 3 5 4.

These rankings establish the exact forced edge union F={01,07,12,23,34,45,67}, i.e. the hull path omitting edge 56. They certify every one of the 56 ordered demands, with exactly the following ten unpaid rows and complete option lists:

    5->0: 05 15 25 35 56 57
    5->1: 05 15 25 35 56
    5->2:    15 25 35
    5->6: 05 15       56 57
    5->7: 05 15 25 35 56 57
    6->1: 06 16 26 36
    6->2:    16 26 36 46 56
    6->3:    16 26 36 46 56
    6->4:    16 26 36 46 56
    6->5:       26 36 46 56.

The residual graph only needs edges appearing in these lists. Every such edge has limiting length >=1; in particular the arbitrarily short edges among the lower helpers cannot help either source and have no residual row to pay. Extra edges serving no unpaid row can be dropped at strictly lower cost.

No one edge serves all ten rows. The only shared edge 56 fails rows 5->2 and 6->1. The two-edge completion {15,26} serves all ten rows and both edges have lengths tending to one. It follows U-W0 -> 2.

A plane completion with <=2 residual edges is impossible:
- with neither edge 56, the two sources must each have their own edge. The intersection of all five lists for source 5 is exactly {15}; the intersection for source 6 is exactly {26,36}. But 15 crosses both 26 and 36 properly by the cyclic order.
- with 56, the one other edge can be incident to at most one of sources 5 and 6. Since 56 alone fails at least one row at each source, this cannot complete F.

Hence a plane completion costs at least three times the cheapest relevant residual edge, tending in lower limit to 3. Conversely F+{06,35,56} completes every row (row lists above) and is plane: 06 encloses 35 within the same arc, 56 is a side, and all forced edges are sides. Its three residual edge lengths tend to one. Thus C-W0 -> 3. Combined, the ratio tends to 3/2.

For each small positive e the target-local rankings have no ties. Two equalities persist between pair distances with disjoint endpoint sets, irrelevant to rankings; they need not be retained. Because all local comparisons and oriented triples are strict, any small enough generic perturbation preserves the full table, forced edge union and the count lower bound. Choosing perturbations tending to zero gives the same limiting lengths. Rational points with all pair distances distinct can be chosen in each such open neighborhood (the finitely many nonzero pair-distance equality polynomials have empty interior). This preserves unique nearest without substituting artificial limiting ties for forced edges.

## 3. Exact uniform certificate and independent rational realizations

The companion replay uses exact rational arithmetic in the field Q(sqrt(3)), with comparisons decided by rational squares of opposite-sign components. Every orientation and squared-distance difference is a polynomial in e of degree <=4. Each nonzero polynomial's leading-in-e coefficient determines the exact sign near zero. For the uniform interval, if c_j is its first nonzero coefficient, verify

    |c_j| > 2^(-K) sum_{k>j}|c_k|.

For 0<e<=2^(-K) this gives the strict leading sign because e<=1. The code checks this for every triple orientation and every pair of distinct pair distances, except identical distance polynomials, and independently checks that none of those identical pairs shares a target. It computes the whole rankings and unpaid rows, not only selected inequalities.

- Six-site: all 20 orientations plus all 105 pair-distance comparisons (125 polynomials); K=8; no identical pair-distance polynomials and no target-local ties.
- Eight-site: all 56 orientations plus 376 nonzero comparisons (432 polynomials), K=5; two identical pair-distance polynomials, neither target-local.

The exact rational-stock controls choose e=2^-k for six k=8,12,20,32 and eight k=5,9,17,29. Replace sqrt(3) by its floor rational approximation at denominator 2^(2k+80). Recheck all true pair distances, full rankings, all triple orientations and every row using these rational coordinates (not Q(sqrt(3)) arithmetic reused as coordinates). For all four eight-site banks, also perturb at much smaller denominator, certifying every actual pair distance distinct, and recheck everything.

For each physical stock enumerate EVERY subset of the residual edges appearing in unpaid rows, which is sufficient since all other nonforced edges can be dropped. Each candidate's coverage is checked from all unpaid lists after all ordered rows were computed. For plane feasibility, test crossing by cyclic alternation against all forced and added edges. For ordinary real length, use integer-square-root outward bounds at scale 10^32 on every rational squared distance; summing the lower and upper endpoints and taking minima over all feasible masks gives rigorous optimum intervals. The code additionally confirms the unique optimum mask in each finite control by separating every other feasible mask's lower interval from the chosen mask's upper interval. This finite uniqueness check is not needed for the eight-site asymptotic theorem.

Totals: 12 genuine rational stocks, 4 six-site and 8 eight-site (4 of the latter generic); 4*128+8*2048=16,896 masks; 4*113+8*1515=12,572 feasible unrestricted masks, 4*9+8*48=420 feasible plane masks. 4*20+8*56=528 actual triple orientation checks; 4*30+8*56=568 ordered rows. All six choose U={14}, C={15,24}; all eight choose U={15,26}, C={06,35,56}. Representative exact ratio interval lower endpoints (units 10^-12) are

    six k=32: 1154700538116
    eight k=29, also in generic perturbation: 1499999996274.

Each corresponding upper endpoint is exactly one unit greater. Run node A3-convex-residual-three-halves-replay.js and compare the JSON to the compact data file. The JSON includes complete rational coordinates, all rankings and residual rows, mask counts, and outward intervals. The uniform Q(sqrt(3)) sign certificate and analytic limiting-count proof, not extrapolation of these finite ratios, establish the claimed lower bounds.
