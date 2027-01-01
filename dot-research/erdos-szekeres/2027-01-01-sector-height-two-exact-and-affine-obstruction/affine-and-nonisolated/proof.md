# Two further geometric boundaries for the d=1 sector

These results concern the two-direction sector T(K;a,b,d) of main sector.md. All points are GP with distinct coordinate projections; B/C are positive/negative slope edges in x-order. They do not prove or refute the general ES conjecture.

## 1. Affine rotations/shears do not suffice to reduce arbitrary d1 stocks to the layered theorem

A real stock is layered if its x order partitions into positive-B-only consecutive blocks with all interblock edges C. Its relative y permutation necessarily avoids 132 and 213 patterns: three labels from one block increase; three from distinct blocks decrease; if exactly two lie in one block, the only possible mixed patterns are 231 or 312. Conversely avoiding these patterns characterizes skew sums of increasing blocks, but only the necessary direction is used in the exclusions below.

The stock
```
(0,54816),(1,12142),(2,72794),(3,99927),(4,39067),
(5,93736),(6,42500),(7,69401),(8,70938),(9,42591),(10,75206)
```
has actual directional cup bounds a=b=3, largest convex subset K=6, and no two-edge negative cup (d=1). Nevertheless no nonsingular affine coordinate change with distinct projected coordinates makes it layered while retaining both directional bounds ≤3 and d≤1. A smaller six-point stock in input.json gives the analogous a=b=2 obstruction.

### Exhaustive direction-cell reduction (not a finite angle sample)

An oriented ray v=(v_x,v_y) can be the positive vertical direction in new affine coordinates. The order of the x projection is determined by the signs relative to the linear functional x_v(x,y)=v_y x−v_x y. Its only critical rays are the positive and negative directions of all differences P_j−P_i, since projections tie iff the chosen ray is parallel to their segment. The directed critical rays form a centrally symmetric finite set, with successive gaps strictly less than π on a GP noncollinear stock. Choosing primitive integer rays, the sum of two adjacent rays lies strictly inside their open angular cell. Every possible ray with no ties lies in one such cell.

For each cell, sort labels by x_v and calculate h(v), the maximum cup length in that order using original orientation determinants. This equals the directional cup length viewed from positive v: another coordinate y′=v_x x+v_y y gives determinant v_x²+v_y²>0, and any positive vertical direction coordinate system differs by an x reversal and/or a positive scaling/shear without changing lower chains. Thus the order and h(v) are constant throughout the cell.

Let v and w be the rays chosen for the positive y and x axes respectively. If det(w,v)>0 then new x order is the order of x_v, and new y order is reverse of x_w. If det(w,v)<0, both orders reverse; layerability is invariant under simultaneous reversal (132 and 213 exchange under reverse-complement), and the orientation sign along the reversed x order reverses while the transformation determinant reverses again. Hence the d≤1 test (no three labels with decreasing y in x order forming a cup) is also unchanged by simultaneous reversal. The directional h values are unchanged for the same reason. This argument does not require a representative pair to be linearly independent: two rays in the same or antipodal open cells can be chosen independently, and the same order/sign test applies to any nonsingular choices. We include all ordered cell pairs, even same/antipodal cells, so no axes can be missed.

Enumerate all pairs with h(v)≤a,h(w)≤b. In each, compute the relative permutation and first look for 132 or 213. If not found, search a strictly decreasing-y triple in the x order with positive original orientation, hence a two-edge C cup. Both tests are exact, independent of coordinates' magnitudes after affine change.

The six-point a=b=2 stock has 30 critical cells, 121 eligible ordered pairs: 92 nonlayered and 29 layered candidates, every one of the latter has a forbidden C cup. The central 11-point a=b=3 stock has 110 cells, 400 eligible ordered pairs: 302 nonlayered and 98 layered candidates, every latter case again has a forbidden C cup. Thus even allowing both axes to vary independently through all real affine directions is insufficient for reducing the central d1 problem to the layered subclass. This says nothing about more general nonaffine reductions or the actual sector binomial upper bound.

The frozen input contains the ray-order/h tables and a forbidden cup triple for each of the 29+98 layered candidates; the native verifier independently regenerates primitive critical rays, representative orders, original-orientation cup ranks and exclusions. No numerical angle sorting, slope tolerance, or abstract order type is used.

## 2. Full count for negative-order height two with no isolated labels, including interleavings

Let the C partial order be p≺q iff x_p<x_q and y_p>y_q. Assume its height is at most two (no three points in a C chain), and every label belongs to some C edge. Then all labels partition into sources U (has C outgoing edges, no incoming) and sinks V (has C incoming, no outgoing). Each class is B-only, since a C edge inside one class would give one label both an incoming and an outgoing C edge, making a chain of length three. No geometric separation/contiguous blocks is required.

For U, every positive cup is bounded by a. Every cap of U starts at a source p, choose any C edge p→q. In swapped coordinate order the edge q→p is negative and precedes the positive edges of the cap. A positive cap has decreasing positive slopes, hence increasing reciprocal slopes in swapped coordinates. The resulting lower chain has length one more than the cap, so the cap has length≤b−1.

For V every cap (positive slopes) gives a swapped lower chain, hence length≤b. Every cup starts at a sink p, choose an incoming negative C edge q→p. Prepending it to the positive cup gives an actual lower chain one edge longer, hence the cup has length≤a−1.

By ordinary cup-cap theorem,
```
|U|≤binom(a+b−1,a),  |V|≤binom(a+b−1,a−1).
```
Thus the exact upper is binom(a+b,a). It does not require any bound on the largest convex subset, and d≤1 is immediate from C height≤2. For K≥a+b this bound is attained by two small positive cup-cap blocks of parameters (a,b−1),(a−1,b), with all cross edges C (the s=0 layered construction). Both classes nonempty and every label has a C edge. This closes this whole nonisolated height-two subclass, including arbitrarily interleaved U/V. Isolated labels require additional work and are not covered: they are B comparable to all and separate consecutive inversion components, but their insertion can interact with both ranks.

Native controls test 150 actual nonisolated height-two stocks, including 66 nonlayered, independently recomputing all directional ranks, positive-class ranks and counts. No conjectural generalization is included.
