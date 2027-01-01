# A3: one independent cycle can cost two Delaunay-restriction edges; six-point strict counterexample and 9/7 limiting count gap

## 1. Exact statement and relation to historical conjecture

Use the notation of A3-cycle-rank-conjecture.md: U is the minimum UNIT number of unordered edges in a strictly navigating Euclidean graph, C the plane straight-line restriction, D the strong-Delaunay-only restriction. The stock has distinct labels, all unordered distances different, no three collinear and no four cocircular. Navigation means every nontarget source has a neighbor strictly closer to every other label target, not every ambient query. This packet does not concern Euclidean length price.

The historical conjecture D−U≤β=U−n+1, where β is the cycle rank of a count-optimal navigation graph, is **false**. On the following literal six integer points (ordered labels 0 to 5),
                    (2,13), (0,11), (6,4), (20,18), (13,2), (12,0),
we have U=C=6, D=8. Thus β=1 and D−U=2. This disproves the proposed one-extra-edge-per-cycle law on an actual plane optimum, not on an abstract or nonoptimal graph. The earlier five-point equality examples remain valid and the bridge property is unaffected. For every m≥1 the same gadget gives rational strict-GP stocks of 6m sites with U=C=7m−1 and D=9m−1. Thus D−U=2β throughout the genuine asymptotic family and the asymptotic ratio D/U is at least 9/7 (already 4/3 at m=1). This is a lower bound only, not a corrected sharp universal upper bound.

## 2. Exact finite optimum

All squared distances are different (increasing consecutive gaps ≥1), all triple orientation determinants have absolute value ≥2 and all quadruple circle determinants abs≥308. Every nearest-neighbor pair is mandatory; equivalently every singleton strict-progress row forces that pair. Directly form every ordered source/target row as the set of unordered edges from source to any closer point. There are 30 rows of these six sites; all actual comparisons can be checked on the given integers. Exactly M={01,25,34,45} are mandatory. Drop rows already hit by M and inclusion-redundant supersets. The remaining minimal rows are:
                      {02,12}
                      {03,04}
                      {02,04,05}
                      {04,14,24}
                      {12,14,15}.
The first two rows are disjoint, forcing at least two residual edges. Choosing 04 and 12 hits every row. Therefore U=4+2=6 (indeed the unique residual optimum). All six segments of this graph are plane, checked by every pair's exact orientation tests; no third-site incidence since no three collinear. Hence C=6. Its actual unique cycle is 0–1–2–5–4–0, with leaf 3 attached to 4.

For an edge ij put p=P[i], q=P[j], v=q−p and w=Jv where J(x,y)=(-y,x). Any circle through its endpoints has center c=(p+q)/2+λw. A third site z is strictly outside iff
                 A_z−B_z λ>0,
             A_z=(z−p)·(z−q), B_z=2 w·(z−p).
The exact intersections of these scalar half-lines decide actual strongly empty circles. The only absent Delaunay pairs are 04,05,13,14,15,35. Each has incompatible strict lower/upper bounds, even allowing equality, as follows (bound witness labels in parentheses):
                    pair      lower       upper
                    04        23/55 (2)   103/253 (3)
                    05        15/19 (2)   −1/6 (4)
                    13        −1/26 (2)   −23/26 (0)
                    14        28/37 (2)   0 (0)
                    15        16/9 (2)    −1/14 (4)
                    35        −1/10 (2)   −39/4 (4).
In each row lower>upper (in particular 23/55>103/253 follows by integer cross multiplication). For the nine present edges explicit empty circle centers are given by
                    01: (61/26,277/26)
                    02: (106/13,269/26)
                    03: (181/26,781/26)
                    12: (−69/26,69/26)
                    23: (1405/117,1403/117)
                    24: (1543/144,2089/288)
                    25: (43/8,−55/16)
                    34: (505/18,89/18)
                    45: (91/8,25/16).
They are literally equidistant from the associated endpoints, with every other distance strictly greater. All nine verified by exact rational arithmetic. The five rows restricted to available Delaunay edges now contain singleton forced 03 (second row), 02 (third), 24 (fourth), 12 (fifth). These four are distinct and jointly cover all five rows. Thus D=4+4=8. The obstruction is that one genuinely useful non-Delaunay edge 04 replaces three distinct Delaunay choices 02,03,24 within the optimal graph's single cycle and adjacent geometry. No assumption that one may repair a cycle in isolation is involved.

## 3. Unbounded-size exact family

Translate m copies of the six-point stock by (1000i,0), i=0,…,m−1. Each stock's coordinate spans are 20 horizontally and 18 vertically; its squared diameter≤724. Label 1 is the unique min-x and label 3 unique max-x. In each of the two literal optimal local witnesses of Section 2, every site other than 1 has a neighbor of smaller x, and every site other than 3 has a neighbor of larger x (inspect the coordinates/edge lists). Connect copies using the consecutive bridge edges 3_i 1_{i+1}. They lie in disjoint x gaps except at endpoints, so both witnesses are plane when combined.

For a source s with target t in another copy to the right, if s is not max-x choose a local neighbor u with x increase ≥1. Using the progress expression
                       2(u−s)·(t−s)−||u−s||²
gives lower bound 2(1000−20)−2·18²−724>0. If s is max-x, the next bridge vector is (980,−7), yielding lower bound 980²−2·7·18−49>0. The symmetric argument holds on the left from a nonmin-x site or a min-x gateway. Therefore both global witnesses really navigate all cross-copy ordered rows, while internal rows are handled locally.

Each actual local Delaunay witness circle from Section 2 has center coordinates of absolute value <32 in the original stock and radius <50. It remains strictly empty after translating the copies by 1000. For each connecting bridge a=3_i,b=1_{i+1}, every other point z satisfies (z−a)·(z−b)>0: in the left copy every other point is at least 7 units left of a, in the right copy every other point is at least 2 units right of b, and all farther copies yield larger positive horizontal products. The negative vertical contribution has absolute value at most 18². Thus those bridges' diameter circles are strictly empty and the global Delaunay upper witness is valid.

Matching lower bounds: any internal target/source row can only use an internal improving edge because all external distances exceed 980 while all local distances are at most sqrt(724). Hence every copy's internal selected graph has at least 6 edges, or at least 8 under the Delaunay library because an empty circle globally is also empty within that copy. Any actual navigating graph is connected by strict iteration and has at least m−1 intercopy edges. Therefore the constructed upper counts and these lower counts agree:
                    U=C=6m+(m−1)=7m−1;
                    D=8m+(m−1)=9m−1.
Thus β=U−(6m)+1=m, gap=2m. These are exact optima, no numerical performance extrapolation.

For general position of the repeated stock, use arbitrarily small rational perturbation of all labeled coordinates. Every local row comparison is strict, local non-Delaunay obstructions have strict scalar gaps with nonzero denominators, and local empty-circle witnesses are strict (vary their λ continuously with perturbed endpoints). The global local-circle separation, bridge empty diameter dot inequalities, internal/external distance comparisons, gap-plane geometry, and actual progress all have strict margins. Hence all proofs persist under a sufficiently small common neighborhood. Specifically local strict neighborhoods are fixed constants, independent of m, and global integer strict signs can be maintained by displacement O(1/L), where L=O(m) is the original stock diameter (earlier A2-explicit-plane-stability-generic-upper-margin proof). To get rational strict GP with O(log m) bit length, as in the earlier five-point family, choose from a polynomial-size coordinate grid in such a neighborhood, avoiding all finitely many nonzero equality polynomials for squared pair distance ties, triple collinearity, and quadruple cocircularity. Each polynomial has bounded degree, their count O(m^4), so a grid with more than their total degree distinct entries in each coordinate suffices by elementary polynomial nonvanishing. A positive-radius strict neighborhood and open x-gap support both lower and upper, not merely upper feasibility; the generic proof does not claim perturbations preserve arbitrary original optima.

## 4. Independent ten-point discovery stock

The original adverse sample, before reducing to six points and simplifying coordinates, was
  (100,501),(-1,398),(298,96),(902,701),(601,-4),(729,-503),(814,-463),(710,-208),(188,-434),(549,-76).
It gives U=C=11, D=14, β=2, gap=3. The seven mandatory pairs are 01,29,34,49,56,79,89. The exact nine residual minimal rows are
  {02,12}, {03,04}, {57,67}, {04,14,24}, {12,14,19}, {25,58,59}, {46,67,69}, {25,45,57,59}, {02,04,05,06,07,08,09}.
The rows first, second, third, and sixth are disjoint, giving ≥4 residual edges and U≥11. The plane residual {04,12,59,67} is feasible. Upon restricting to actual strong Delaunay pairs, the fourth forces 24, fifth forces 12, sixth forces 58, seventh forces 67, eighth forces 57, ninth forces 02, second forces 03; all seven are different. They jointly supply the unique optimal D-restricted residual solution. The independent exact verifier enumerates all residual subsets up to these minima (unrestricted 1,20,190,1140,4845 subsets by count, D-restricted 1,7,21,35,35,21,7,1) and obtains two size-four free optima, exactly one planar, and one size-seven restricted optimum. All 45 pairwise squared distances, 120 triple and 210 quadruple determinants, all 45 circle intervals and actual witness centers are independently checked. It is included as a second geometric control, not needed for six-point proof.

## 5. Scope

The bridge cut-minimum theorem remains true, and the original five-point family remains an exact scoped result. The conjecture's falsification does not establish that 2β is sufficient, that each non-Delaunay edge requires three replacements in arbitrary stocks, or any general count/length/ANN graph price. Finding a genuinely correct growth law in β and n is open. In particular whether a fixed cycle rank bounds the additional Delaunay cost at all needs independent reasoning/counterexamples.