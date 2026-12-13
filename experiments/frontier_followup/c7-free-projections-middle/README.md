# Free projections recover 90 of the 108 skew-line layer-2 triples

The prior [projection obstruction](../c7-projection-middle-obstruction/README.md) forces ≥27 misses among these same 108 actual R(3,4,3) triples when every center projects exactly onto its selected endpoint on both skew lines. We now realize **90/108**, more than the 81 allowed in that family, on one 135-site placement with signed squared-distance slack at least 1/20. The endpoint lines remain exactly the same but the left projection is related to the chosen pair rather than fixed to the endpoint. It is not a realization of all 108, other layer combinations, or the entire table.

Let code(a,b,c)=a+3b+9c. The endpoints are L_x=(x,0,0), R_y=(0,y,1), x,y=0,…,26. In each fixed group (b,c), let X0=3b+9c and place the three layer-2 sites M_(a,b,c) on the left line at coordinates
```
 a=0: X0+3/2      a=1: X0−1/2      a=2: X0+1/2.
```
These 27 points are distinct half-integers spaced exactly 1. Park the remaining 54 layer-1 and layer-3 sites at (0,0,10^6+27 layer+code(a,b,c)), outside all witness balls.

For a=0 or 2 retain both admissible B1 choices x_digit≠a and both admissible A3 choices d≠c. For a=1 retain only x_digit=0 and both d choices. This is 10 queries per group. Their actual labels are (0,(x_digit,b,c)), (2,(a,b,c)), (4,(a,b,d)), as follows from A=(0,a,b,d,0) and B=(0,x_digit,b,c,0). Write x=X0+x_digit, y=a+3b+9d, and m for the chosen middle coordinate. Here |m−x|=1/2. Set
```
 X=x+(2/5) sgn(m−x),  Y=y,  Z=(1+2xX−x²−y²)/2.
```
The squared distances from center (X,Y,Z) to L_x and R_y are equal. Let the squared radius be that common value plus 1/20. The chosen left endpoint is 0.4 off the projection and the chosen middle only 0.1 off, so the three desired points are strict winners. Every alternative left integer is at least 0.6 from X and every alternative middle half-integer is at least 0.9, while right alternatives add at least 1 in squared distance. Parked sites are far outside the finite coordinate/size ranges. Exact rational replay certifies all 12,150 signs against **all** 135 competitors.

## Optimality within all-left-line middle placements and a right-line restriction

Suppose a group has M_(1,b,c) on the left line and all four of its designated triples realized. Intersect each witnessing ball with the left line: it is an interval that must include the chosen one of two left integers X0 and X0+2 and the same M coordinate, yet avoid the unselected integer X0+1 between those two. For M on or to either side of X0+1 this is impossible for at least one of the two choices, irrespective of center or radius. Thus at least two of the four witnesses for a=1 must fail in each such group. With every middle site on the left line this forces at most 90, so the construction is exact in that restricted geometric family. Similarly no layer-2 middle site can lie on the right line if **all** 108 are to be realized: one such middle is paired with two right integers separated by 9 or 18, with unselected intervening right sites, so at least one right choice (and its two triples) must fail. These interval arguments do not rule out off-line middle positions.

Replay: python -B check.py | diff - CHECK.txt. No numerical geometry or root tolerance is used.
