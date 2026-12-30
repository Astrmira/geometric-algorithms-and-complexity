# A3 strictly convex six-site residual length premium with exact analytic limit

## 1. Statement and relation to the monograph

Use all ordered strict Euclidean navigation rows on a strictly convex planar stock. Every undirected edge costs its ordinary Euclidean length once. Let W0 be the sum of edges forced by nearest-other-site demands (all nearest ties, if any); let U and C be the unrestricted and plane minimum lengths. This is precisely the residual model of main chapter 19-length.tex / R19CL. That chapter establishes the 41.64 universal upper bound, C=U through five convex sites, and a particular six-site strict gap. The following new family gives the uniform constant an explicit analytic lower bound:
        sup (C-W0)/(U-W0) >= 3/(1+sqrt(3)) = 1.098076211... .            (1)
It already uses six strictly convex sites and persists under arbitrary sufficiently small generic perturbations chosen to break all distance ties. This is a lower bound for the strict-convex residual constant, not the unrestricted interior-point result and not a proof that (1) is globally sharp.

## 2. Coordinates, strict comparisons and forced edges

Write s=sqrt(3)/2 and let epsilon>0 tend to zero. In cyclic order a,b,c,d,e,f take
 a=(0,1), d=(0,0),
 b=(-s/2-1/10, 3/4+s/5), e=(-b_x,1-b_y),
 c=(-s-epsilon,1/2+epsilon), f=(-c_x,1-c_y).
Thus the stock is centrally symmetric under a<->d, b<->e, c<->f. The limiting core a,c,d,f is two equilateral triangles on the common diagonal ad. The intermediate sites b,e are outside the ac and df sides at normal distance 1/5 from their midpoints.

For rigor of strict convexity, at epsilon=0 the oriented determinants of all triples, multiplied by 400 (coordinates scaled by 20), are among
 80, 40+200s, -40+200s, 400s, 80+400s, 120+200s.
All are strictly positive, as is checked by direct substitution in the cyclic ascending label order. Continuity preserves them for sufficiently small epsilon. The squared pair distances at epsilon=0, multiplied by 400, group exactly as follows:
 ab,bc,de,ef: 116;
 ac,ad,af,cd,df: 400;
 ae,bd: 316+160s;
 be: 464+320s;
 bf,ce: 716+160s;
 cf: 1200.
The first group is strictly shorter than all other pairs, and at the four outer-endpoint sites a,c,d,f their respective first-group neighbor is unique. It follows at sufficiently small epsilon that the forced edge union is exactly F={ab,bc,de,ef}: each is forced at an outer endpoint, and b,e have no nearest candidates outside their respective two neighbors. In particular F consists of two noncrossing three-vertex paths.

The only distances near one in the residual graph are
 |ad|=1,
 |ac|^2=|df|^2=1+(2s-1)epsilon+2epsilon^2,
 |af|^2=|cd|^2=1+(2s+1)epsilon+2epsilon^2,
 |cf|^2=3+8s epsilon+8epsilon^2.
Hence for epsilon>0 sufficiently small,
            1 < |ac|=|df| < |af|=|cd|,
and |ae|,|bd| and all other residual edges except these core edges are strictly farther than |ac|. The three cheapest residual edges are exactly ad,ac,df. The long residual cf crosses ad properly by the strict cyclic order.

## 3. Exact unrestricted and plane optima, not only feasible graph comparisons

The four rows a->d, c->d, d->a, f->a are unpaid by F. For example the forced helper b for a or c is farther from d than both a and c; the other half follows by central symmetry. Their residual options are exactly
 a->d : {ad,ae},
 c->d : {ac,cd,ce,cf},
 d->a : {ad,bd},
 f->a : {af,bf,cf,df}.
These lists follow directly from the pair-distance table and the perturbed strict inequalities above. The only edge paying two of these four distinct source marks is ad for a,d or cf for c,f. Thus any feasible graph with at most two residual edges must contain exactly ad and cf. In particular no plane solution can have at most two residual edges.

It remains important to check that these two edges really pay every row, not merely the four marks. Add ad,cf to F. For source a, its neighbors b,d directly pay their own targets; target c is paid by b (bc<ac); target e by d (de<ae); target f by d (df<af). For source b, its forced neighbors a,c pay themselves and the three targets on the opposite path can all be paid by a, by the limiting strict comparisons ad<bd, ae<be, af<bf. For source c, its neighbors b,f pay their own targets; target a by b, target d by f (df<cd), target e by f. Central symmetry supplies the other fifteen rows. Hence F+ad+cf is a genuine navigable graph. Every solution with at least three residual edges costs at least 1+2|ac|>1+|cf| for all sufficiently small epsilon (strict at the limit 3>1+sqrt(3)). Therefore U-W0=1+|cf| exactly.

For the plane graph take F+ad+ac+df. Its added chords do not cross one another or F by cyclic order. Sources a,b and their images under central symmetry retain all rows already paid in the unrestricted solution. Source c now has neighbors a,b: targets a,b direct, d via a (ad<cd), e via a (ae<ce), f via a (af<cf). Symmetry handles f. Thus this is a genuine plane solution. Since every plane solution requires at least three residual edges and these are the three cheapest, C-W0=1+2|ac| exactly.

The resulting residual ratio on this analytic family is
    [1+2 sqrt(1+(2s-1)epsilon+2epsilon^2)] /
    [1+   sqrt(3+8s epsilon+8epsilon^2)],
whose limit is (1).

All relevant progress comparisons used in the two solutions and in the four marks are strict for each sufficiently small positive epsilon; the nearest union remains unchanged even if a nearest tie at b or e resolves, since outer endpoints force all four edges. The strict cyclic order, distinct core cost ordering and the gap between two-edge cost and the three-edge minimum are also strict. Consequently any sufficiently small perturbation preserving these finite strict inequalities retains the marked options, both feasible witnesses, and the exact minimum-edge argument. Rational perturbations avoiding the finite union of pair-distance equality hypersurfaces give distinct pair distances, unique nearest neighbors and the same limiting premium. This does not rely on any limiting ties to force an edge.

## 4. Independent finite exact replay

The companion replay is a separate BigInt geometric checker. It chooses q=30,50,100,300,1000,3000,10000,100000,1000000, epsilon=1/q and a rational s_q=floor(sqrt(3 q^6))/(2q^3). Coordinates are constructed at denominator 20q^3; this converges at error O(q^-3), smaller than the strict epsilon-order core gaps. For each q it builds the symmetric family and an independent small integer perturbation at higher denominator with all 15 pair distances distinct. It checks the exact nearest forced edge union, all triple orientation signs and the four marks. It enumerates each of the 2^11 possible residual subsets from actual comparison rows, and independently rejects crossing pairs by cyclic alternation. For the real edge lengths it uses exact integer-square-root outward intervals at denominator 10^15 in the scaled coordinate units, with no floating comparison.

All 18 stocks pass; 270 pair distances, 360 orientation determinants, 108 nearest rows, all 36,864 candidate subsets, 762,192 individual exact row tests, 20,340 successful unrestricted masks and 324 successful plane masks are recorded. The unique two-residual-edge solution is always ad,cf, and the cheapest plane three-edge witness length agrees with the three-smallest-residual lower bound in every bank (the replay requires exact interval equality for the symmetric banks). There are 63 cost controls and nine generic all-pair-distance-distinct stocks. The limiting ratio is certified by the analytic family above; the finite bank is not offered as a universal extremum search.
