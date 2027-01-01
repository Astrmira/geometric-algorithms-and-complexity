# Complete plane insertion exclusion for one actual central 20-point sector extremizer

Scope: fixed real stock P in input.txt, with 20 distinct x/y-projected integer points, no collinear triple, actual a,b≤3,d≤1,χ≤6. There is no additional point satisfying all these conditions with P. This is not the unrestricted T(6;3,3,1) upper bound, since other 20-point stocks may differ. Both axes are those of the stated sector model.

## Exact finite coverage of all admissible points

Consider the arrangement of all pair lines through original points, plus the vertical and horizontal lines through every original point. Normalize each line to primitive integer coefficients (A,B,C) with A x+B y+C=0 and fixed first-nonzero sign; deduplicate. Any admissible new point q must avoid all these lines: pair lines by planar GP, vertical/horizontal because sector.md assumes distinct projections on both axes. No assertion is made here for a different model allowing equal x or y with ambiguous directional lengths; pair-collinear positions are always inadmissible.

Within each open arrangement cell, every orientation sign involving q and two original points, and every coordinate comparison of q with an original point, are fixed. Thus cup/cap/directional/convex-size tests depend only on the cell.

Each cell closure has a vertex. Indeed the vertical/horizontal grid imposes at least one finite bound on each coordinate (the cell is in a product of open intervals between consecutive fixed x and y values, possibly unbounded at either end, but never all of R). Its closed polyhedron contains no full line, and minimizing a generic linear objective consisting of suitable signed positive coordinate weights gives a compact sublevel and a vertex minimizer. One may also use the standard pointed polyhedron vertex fact. Therefore enumerating every local sector incident to every arrangement vertex reaches every open region.

For distinct nonparallel lines l,m, compute their homogeneous integer vertex (X,Y,W)=l×m, normalize W>0 and divide by gcd(X,Y,W). At each distinct vertex collect all incident lines from all generating pairs. Their tangent direction rays (B,−A), (−B,A) are sorted by exact integer half-plane/cross product, normalized by gcd. Since at least two nonparallel lines meet, each neighboring directed-ray gap is strictly less than π. The sum d of the two neighboring primitive rays lies strictly inside that sector.

For each sector choose the positive integer
```
T = 1 + max_all_lines |A d_x+B d_y|,
q_hom = (X T+d_x, Y T+d_y, W T).
```
Thus q=v+d/(W T). For a nonincident line, its homogeneous evaluation at the vertex is the nonzero integer A X+B Y+C W, whose magnitude is at least1. At sample q the evaluation is T times this integer plus A d_x+B d_y, so its strict sign is unchanged. For an incident line, the first term vanishes and the second gives its desired strict sector sign. Hence this rational q is a genuine point of exactly that local arrangement cell. No floating angles, perturbation tolerances or numerical genericity assumption.

Deduplicate by the complete bit vector of exact signs of all lines (an open cell is uniquely a strict sign-vector intersection, convex). For independent coverage counting, a real arrangement of L distinct lines with finite vertices v of multiplicities m_v has exactly
```
1 + L + sum_v (m_v−1)
```
open regions: adding one line meeting previous lines in r distinct points adds r+1 regions, and each vertex counted at multiplicity m_v contributes m_v−1 across that process. This count includes unbounded cells and parallel lines. The computed deduplicated number must match it.

## Independent geometry predicates

For q homogeneous (X,Y,W), original p_i,p_j,
```
ori(p_i,p_j,q) = sign[(x_j−x_i)(Y−y_i W) − (y_j−y_i)(X−x_i W)].
```
All comparisons q.x vs x_i,q.y vs y_i are likewise integer comparisons with W. Precompute original orientations, fill all new triple signs with parity, and sort both x/y orders.

First check for x-ordered i<j<k decreasing y with positive orientation (a forbidden two-edge C cup). This exactly detects d>1, since any longer negative lower chain contains two consecutive negative edges. Then compute ordinary longest cup on x order with dynamic states (last two indices); reject a>3. Compute the same on y order with orientation sign reversed (axis swap), reject b>3. Finally for every x-endpoint pair compute maximal cup and cap edge ranks by independent last-two-edge dynamic recurrence; their sum is exactly the maximum convex subset size with those endpoints (internal cup points below chord, cap above). Reject if any sum>6. If no check rejects, the rational representative is an actual survivor.

Everything is exact signed integer arithmetic in the included C++ verifier. Magnitude audit for this particular input: |x|<100100, |y|≤200000, normalized line coefficients |A|,|B|<2.1×10^5, |C|<5×10^10. Homogeneous vertex numerators <2.2×10^16 and denominator <9×10^10; hence fit signed 64-bit, as code checks. Primitive tangent sums magnitude <4.2×10^5; T<1.8×10^11. Sample numerators <4×10^27 and all orientation/line products <10^33, far below signed 128-bit limit (~1.7×10^38). Thus no overflow/approximation in this fixed control.

## Exact results

The stock itself is checked against all sector constraints. The arrangement has:
- 230 distinct lines;
- 21,682 distinct vertices;
- 87,504 incident sector samples;
- 22,301 distinct strict cells, equal to the independent region formula (not merely a partial sample).

Classify by first failed test:
- 15,981 forbidden C cup (d>1);
- 3,631 first-direction cup>3;
- 1,882 swapped-direction cup>3;
- 807 convex subset≥7;
- 0 survivors.

All 22,301 cells rejected. The exact coordinates are short integer representatives of the known 20-point two-layer sharp construction; replacing the large interlayer center separation by 100000 preserves its verified sector property. Re-run standalone:
```
g++ -std=c++17 -O3 insert.cpp -o insert
./insert < input.txt
```
Keep assertions enabled (do not compile with -DNDEBUG). The program asserts actual stock feasibility, nonzero line evaluations, vertex arithmetic bounds, and exact region count. Each rejection is determined by actual orientation and rank predicates, independently of the SAT relaxation.
