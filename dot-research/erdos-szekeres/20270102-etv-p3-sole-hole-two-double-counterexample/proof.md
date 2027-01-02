# Actual p=q=3 two-double sole-row-hole stock

The stronger sole-hole assertion d≤1, proved for cup budget p=2 in the preceding packet, does NOT extend to p=3.

## Exact actual stock

Use these thirteen points in increasing x order:

|i|x|y|outgoing ideal (row widths)|
|---:|---:|---:|---|
|0|0|0|3,3,3|
|1|11239|0|2,2,2|
|2|111963|54451789|3,2,1|
|3|129440|58379939|2,2,1|
|4|161186|92085586|3,3,0|
|5|192442|91497560|2,2,0|
|6|638596|310573881|3,1,0|
|7|773407|377347971|3,0,0|
|8|801684|381166363|2,1,1|
|9|801721|381182924|1,1,1|
|10|832773|405009511|1,1,0|
|11|888579|433325885|1,0,0|
|12|889116|433587659|0,0,0|

All numbers are integers. The standard ordinary outgoing rank of a directed segment(i,j) is (U_ij,C_ij), the maximum edge count of a cup or cap respectively beginning with that edge. Its downset contribution is the U_ij×C_ij rectangle. Union these over j>i for the actual Ferrers ideal. Independent exact-integer DP verifies precisely the displayed ideals.

Maximum cup length is three edges; maximum cap length is three edges. The maximum convex polygon has five vertices. The minimum absolute orientation determinant among all 286 triples is 88701371, so the points are genuinely GP. The independent verifier enumerates all nonempty subsets and checks the lower and upper hull vertex counts: 286 three-point, 441 four-point and 231 five-point subsets are convex; no subset of cardinality≥6 is convex.

## Sole row hole, full column bank, two genuine doubles

In the 3×3 ordinary outgoing ideal lattice, the fullwidth-only row boundary consists of
(3,0,0),(3,1,0),(3,2,0),(3,3,0).
Exactly (3,2,0) is absent.

The fullheight-only column boundary consists of
(1,1,1),(2,1,1),(2,2,1),(2,2,2).
All four are present.

For a common-small inner ideal D=(d1,d2,0), its outer partner is W_D=(3,d1+1,d2+1); both labels present is a double. Here both D=(2,2,0) and D=(1,0,0) are genuine doubles, their outer partners being (3,3,3) and (3,2,1). These are precisely the top/bottom support pair of the sole row hole. The cross segment from actual W_(1,0,0) (index2) to D=(2,2,0) (index5) has exact (U,C)=(3,1); the residual HIGH order is W_F < (3,3,0) and E < (3,0,0).

Other inner types (2,0,0) and (2,1,0) are genuinely absent together with their outer partners (3,3,1) and (3,3,2). Hence m=2, d=2. This is NOT a counterexample to the already proved sole-row-hole bound d−m≤1; nor does it violate the ordinary ETV bound. It refutes only the stronger d≤1 generalization and the suggested rank-one per-hole explanation.

## Discovery and controls

An abstract exact signotope CSP suggested this type order, but its first SAT sign pattern was not assumed geometrically realizable. A separate fixed-x LP compatibility gate inside the CSP found a different full sign pattern, and the resultant rational inequalities were rounded at strict margin to the integer stock above. Neither abstract SAT nor floating feasibility is used as the proof: the supplied standalone BigInt verifier checks the actual coordinates, ranks, convex polygons and inventory, with no solver dependency. This provides the first actual d≥2 sole-row-hole witness found on this line.
