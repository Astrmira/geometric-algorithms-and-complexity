# H57 four-diamond packing: a seven-swap orientation contradiction, including degeneracies

**Theorem.** Under the original sixteen-site C5 conditions, if the missing-pair graph H has 57 edges and is four-clique-free, it cannot pack four disjoint diamonds. There is no general-position assumption.

The [four-diamond enumeration](../c5-h57-four-packing-generic-obstruction/README.md) leaves five labeled charts, all isomorphic. Its tetrahedralization test suffices only in general position. Instead we use only the signs of seven tetrahedra, none of which has to be a Delaunay cell.

## Forced swaps

If ab is an H edge and three distinct sites T each see at least two members of the common H-neighborhood of a,b, these are [forced full triple completions](../c5-h12-strength/README.md). By the [saturation theorem](../c5-completion-flips/README.md#saturation-and-injection), T is noncollinear and a,b lie on **strictly opposite sides** of its plane, even in the cospherical equality case. Thus U=T∪{a} and V=T∪{b} are both affinely independent.

Give any such quadruple its orientation sign σ by stacking the homogeneous rows (1,x,y,z) in increasing vertex-label order. Let i,j be the positions of a,b in the sorted five-set, starting at zero. Then

    σ(V) = (−1)^(i+j) σ(U).

Indeed with T first in its fixed order, swapping the last vertex reverses orientation. For i<j, moving a to last in U takes 3−i exchanges and moving b to last in V takes 4−j; the combined exponent is 1+(3−i)+(4−j). The reverse direction is identical. Hence the product around every closed walk of forced swaps must be +1.

## Explicit obstruction

Use the first SURVIVOR in the earlier CHECK.txt. The next quadruple in each row is the following row, cyclically. In each case the two listed common neighbors of the exchanged edge are adjacent in H to all three shared sites, so the swap is forced. Labels are decimal.

| Quadruple | Exchanged H edge | Common witnesses | Transfer |
|---|---|---|---:|
|0,6,10,14|1,10|3,9|+1|
|0,1,6,14|11,14|9,13|−1|
|0,1,6,11|6,12|5,9|+1|
|0,1,11,12|1,4|2,9|−1|
|0,4,11,12|10,11|8,9|−1|
|0,4,10,12|12,14|9,15|−1|
|0,4,10,14|4,6|7,9|−1|

The product is −1, a contradiction. The obstruction uses no metric fitting, no orientability assumptions on a hypothetical triangulation, and no choice of diagonals in degenerate cells. In particular zero determinants cannot rescue the chart: each involved determinant is individually forced nonzero.

Run `python3 -B check.py | diff - CHECK.txt` from this directory, or pass the former four-diamond CHECK.txt as the first argument. Besides verifying the explicit walk the checker independently propagates orientation constraints for each of the five labeled survivors, finding a contradiction on each without relying on an isomorphism map.
