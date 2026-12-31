# A3: The sharp 2 beta defect law holds even at the unique length optimum

The earlier exact graph-merging argument gives q <=2 beta for any strict navigating graph, for q the number of open-lune RNG-defective edges, and hence also for closed-diametral Gabriel-defective edges. The earlier sharp family used merely feasible cycles. This packet strengthens sharpness to **actual unique unrestricted Euclidean length optimizers**: for every integer b>=1 there are 6b distinct planar sites in general position with all pair distances distinct, whose unique unrestricted minimum-length strict navigating graph has beta=b and exactly q_RNG=q_Gab=2b. This rules out a possible improvement to beta based on taking an optimizer rather than arbitrary feasible graph. It does NOT prove a crossing-removal lower of 2b for optimizers; our present stock has fewer crossing pairs.

## 1. Exact six-station optimizer

Use site coordinates in row order:

0=(-17,12), 1=(-19,8), 2=(-12,-9), 3=(15,-3), 4=(-11,-11), 5=(-11,3).

All fifteen unordered squared distances are distinct and no three points collinear. Exact strict navigation rows force edges F={01,24,15,35}. The remaining unpaid rows and candidate edges are:

- 0->3: 02,03,04,05.
- 2->0,1,5: 02,12,25.
- 4->3: 34,45.
- 5->2,4: 25,45.

Relevant squared costs: 02=466, 03=1249, 04=565, 05=117, 12=338, 25=145, 34=740, 45=196.

Any solution omitting 45 must buy 34 and 25, sum sqrt(740)+sqrt(145)>sqrt(466)+14 (since sqrt(740)>27, sqrt(145)>12 and sqrt(466)<22, the left exceeds 39 while the right is below 36). With 45 bought, all 4- and 5-source rows paid. The remaining 0- and 2-source groups can be covered jointly only by 02, or separately by edges costing at least sqrt(117)+sqrt(145)>sqrt(466). The latter comparison follows upon squaring: 262+2sqrt(16965)>466 since sqrt(16965)>102. Thus the unique minimum graph is G=F union {02,45}, which pays every row. It has six edges on six sites and connected, so beta=1. Edge 02 has strict Gabriel witness 5: 145+117=262<466, and edge 45 has witness 2: 145+5=150<196. They are also strictly RNG-defective. The earlier universal upper 2 beta proves exactly two defective edges of either type. Edge 02 properly crosses compulsory edge 15; this is an actual nonplane optimum.

The unique plane optimum exists and adds 05,25,45 to F; 02 cannot be used due to 15. Omitting 45 requires 34 and 25, as before, sum sqrt(740)+sqrt(145)>sqrt(117)+sqrt(145)+14 since sqrt(740)>sqrt(117)+14. Thus residual plane versus unrestricted gap at the base is positive. Exact values and all feasible-mask lower bounds are independently checked.

## 2. Gluing arbitrary b optimizers without changing their optimality

Apply the common similarity (x,y)->(10x+y,-x+10y). The six stations are

0=(-158,137),1=(-182,99),2=(-129,-78),3=(147,-45),4=(-121,-99),5=(-107,41).

The x projections are all distinct, order 1<0<2<4<5<3. Along the graph G every vertex except 3 (rightmost) has a neighbor with larger x, and every vertex except 1 (leftmost) has a neighbor with smaller x. Specifically the path 1-0-2-4-5-3 is monotone and each consecutive edge is in G; the extra edge 15 closes its cycle.

Take b identical copies translated by (k D,0), k=0,...,b-1, D=10^6. Insert exactly b-1 inter-copy links from rightmost site 3 of copy k to leftmost site 1 of copy k+1. Denote new graph G_b. It navigates:
- local targets within a copy are already served by its G;
- target in a copy to the right, source not at rightmost gate: take local edge of increasing x. For s,u in own translated copy, subtract the local translation. Improvement in squared distance is 2 t dot (u-s)+|s|^2-|u|^2. The first x contribution exceeds 2(D-182)*8 since every x difference is >=8 and the target's relative x at least D-182. The remaining y contribution and squared-norm difference in absolute value are at most 2*137*236+2*(182^2+137^2), strictly less than that x contribution.
- if source is the rightmost gate, move via the added bridge into the next copy. If target belongs to that copy this decreases distance because within-copy diameter is <1000 and between-copy distance >D-329. If target farther, the x separation decreases by D-329 while y differences remain bounded by 236; the squared-distance gain is at least (D-329)^2-236^2 >0. The leftward analog uses decreasing-x local edges and the preceding bridge.

The graph has 6b+b-1 edges on 6b sites, beta=b.

**Optimality decouples exactly.** Any strict navigating graph H on the aggregate must have each induced local subgraph itself strict navigating: when target and source lie in a single local copy, every point from outside that copy is farther from the target than the source is (the preceding within/outside diameter bound). Hence local cost at least b times the transformed base U, with equality iff each local graph is exactly G.

Also H must be connected. Its cross edges form a connected graph on the contracted b copies. Their minimum cost is achieved uniquely by the b-1 prescribed bridge edges. Indeed between two distinct copies i<j the shortest possible pair is unique (rightmost, leftmost), since its x separation is (j-i)D-329 and every alternative has strictly larger x separation by at least8; the squared y difference is bounded by236^2, less than the gain in squared x distance for D=10^6. Its distance strictly increases with j-i. For each cut of copy indices {0,...,k} vs {k+1,...,b-1}, the unique cheapest cross segment is the adjacent prescription. The standard MST cut property forces each such bridge into the unique minimum contracted spanning tree; any connected cross graph has cost at least that tree, with strict inequality if additional edges purchased. Thus G_b is the unique global unrestricted optimum, not merely feasible.

In every copy both strict Gabriel witnesses persist. Therefore q_Gab>=2b and q_RNG>=2b. Applying the previously proved universally valid upper 2 beta=2b establishes equality for both. The b local crossing pairs likewise persist, but we do not assert they form 2b independent pairs.

## 3. General position / all distances distinct

The translated copies might have coincident distance values or collinear triples across copies. There is an open neighborhood of the constructed stock where:
- local strict row comparisons remain unchanged (all original within-copy distances are distinct);
- all local optimality comparisons remain strict;
- external points still cannot serve an internal target;
- adjacent gate bridges still uniquely minimize the same copy cuts;
- all rows of G_b remain strict, all strict Gabriel witness inequalities persist.

These are finitely many open conditions for each fixed b. Hence a sufficiently small generic rational perturbation of all coordinates avoids collinear triples and equality of all unordered distances while preserving the exact global optimizer decomposition. The polynomial equations defining collinearity or distance equality are nonzero polynomials and cannot cover an open set. This preserves unique nearest neighbors too. Thus the full claimed family is genuine no-three-collinear and tie-free, even though its simple precursor is translated. No numerical arithmetic is used in the proof.

## 4. Native independent validation

check.js first exhausts all 2^15 subsets of the six-stock complete graph, checking strict rows and crossing exactly and enclosing edge lengths by integer square roots at denominator 10^9. There are 1088 feasible unrestricted and 48 feasible plane graphs. Unique base U is enclosed by [78412546335,78412546340]/10^9; every other feasible unrestricted graph has lower endpoint >=79683761595. Plane optimum [79683761595,79683761601]/10^9; every other plane feasible lower endpoint >=86026943327. Then construct b=1,2,3,5,10,20 (41 total copies, 19158 ordered rows), verify all unperturbed gate pair choices and exact cut minima, and both strict defect counts 82=2*41. Finally actual deterministic tiny rational perturbations are realized as integer coordinates scaled by10^6 with jitter <=1000; exact BigInt checks confirm no-three-collinear and all distinct lengths (9579 pair distances,320176 triple orientations), every global navigation row and all strict defects, unique cut gates, no external helper for local target, and exhaustive local optimum length bounds across 44608 feasible perturbed local graphs (44567 strict competitors). The perturb replay corroborates the open-neighborhood argument for all b, which is independently proved above.

## 5. Open harder distinction

For unrestricted feasible graphs, both defect count and minimum number of edges to remove to eliminate all crossings have worst-case 2 beta. This packet proves that 2 beta is still sharp for the defect count of actual length minimizers. It leaves open whether the *crossing-vertex-cover number* of an actual unique unrestricted optimizer can be larger than beta. An exploratory floating cost search on 10000 random six-to-eight site banks found no such example; this is not an exact proof and is not part of the packet's claim. A structural conjecture (unproved) is that Euclidean optimization halves the worst crossing-cover constant but cannot halve the raw defect constant. A genuine optimizer with two crossing pairs requiring distinct edge removals and only one independent cycle would be a meaningful falsifier.