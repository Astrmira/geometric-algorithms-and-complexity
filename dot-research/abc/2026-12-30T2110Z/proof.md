# A literal true-Delaunay counterexample to diagonal-cell hitting for near-parallel two-skew-line cavities

_Method negative result associated with the angle-uniform O(L log L) independent-cavity upper. This does not refute a possible universal linear upper._

A tempting stronger shortcut for obtaining O(L) independent cavities in general skew-line grids is to argue that every inserted point's original grid conflict set contains at least one diagonal cell, meaning an old-grid tetrahedron whose A-coordinate interval intersects its B-coordinate interval. There are only O(L) such cells. In particular, for a same-sign diagonal-parameter point q=(1-t)A(a)+tB(b), the diagonal parameter h=(1-t)a+t b lies between a and b and minimizes the continuous gap expression on the diagonal. One might hope that if h lies in the COMMON scalar range of the two old lines, a diagonal grid cell necessarily conflicts. This is false.

Use unit directions u=(1,0,0), v=(99999999/100000001,20000/100000001,0), perpendicular connector w=(0,0,1). Old line coordinates A and B are the literal lists in input.json. Take a=13421, b=27519 and t=27/80, so a,b>0 and the self grid cell has zero-based indices (6,5). The diagonal weighted mean h=1454326/80=18179.075 lies strictly inside the common scalar range [98,58706]. The original Delaunay join grid consists of 63 literal tetrahedra; as in the prior theorem each true old circumsphere is strictly empty outside its four contacts.

Among these 63 grid cells, fourteen have old A and B intervals whose closed ranges overlap, the proposed diagonal hitting set. The exact physical monic power of q is strictly POSITIVE at ALL fourteen corresponding spheres -- none is in its conflict cavity. The conflict inventory is exactly nine cells, the Cartesian block i=4,5,6 and j=4,5,6 (zero-based), including its own cell (6,5). The smallest of the fourteen diagonal powers, after the common positive integer scale used by the replay, is the strictly positive integer 973336694910813292674464409. Thus this is not an equality or a floating-point uncertainty. It is also not merely a continuous ellipse that intersects the diagonal: the actual conflict inventory involves concrete physical true circumpheres of the discrete grid.

For completeness, the exact replay scales all Cartesian coordinates by 80*100000001, computes every old circumsphere by integer Cramer determinants, verifies all 252 zero contacts and 882 strict old noncontact powers, and independently checks the exact general skew-power factorization
\[
 f_{ij}(q)=(1-t)(a_i-a)(a_{i+1}-a)+t(b_j-b)(b_{j+1}-b)-t(1-t)(a²+b²-2cab+H²).
\]
Here c=u.v and H=1, and multiply by the common scale squared to get integer values. It verifies every diagonal cell's strict positive power, and the entire nine-cell negative cavity. Run node replay.js input.json > results.json. No numerical optimization is involved in the final assertion.

This counterexample does not decide whether a more elaborate linear-size hitting family or a linear independent-cavity upper bound exists. It does show that the single diagonal-cell shortcut fails even with the weighted mean h strictly inside the common coordinate range, and is a useful control for proposed improvements of the rigorous angle-uniform near-linear bound.
