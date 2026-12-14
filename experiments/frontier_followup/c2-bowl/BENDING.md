# Arbitrary radii: a necessary bending condition with no negative-kink exception

This uses the order-free projection argument in [TRIPLES](TRIPLES.md).

For **any** hypothetical sequence of o(m²/log m)-bit rational queries on the product table, with unrestricted centres and squared radii, fix D>0, η=m^(−D), δ=η/1000. Eventually in all but <η of the vertical fibres, every subset of at least η of the labels contains the following triple.

Write d_ij=|c_i−c_j|, w_i=R_i², and number the triple so d_ik is longest, breaking ties arbitrarily. Put R=max(R_i,R_j,R_k), κ the reciprocal circumradius (zero for collinear), and
```
 V = ((w_k−w_j)/d_jk − (w_j−w_i)/d_ij) / d_ik .
```
Then
```
 d_ik ≤ δR,                  R κ + max(V,0) > 1−η.
```
Greedily removing such triples leaves <η of the labels. This allows arbitrary downward kinks of the squared-radius profile, but they cannot on their own pay for low centre curvature. No common order, parameter mesh, diameter or arc hypothesis is required. This necessary condition does not prove that short queries are impossible.

## Finding a common comparison shape

Suppose instead ≥η of fibres each have an η-dense subset avoiding every indicated triple. Singleton anchors imply |R_i−R_j|<d_ij (no nesting), so centres are distinct. Bin the positive radii dyadically: there are O(1+b)=poly(m) bins for b-bit rational squared radii. Retain a most populous bin [r,2r]. By the common hit at height m all its centres are in a ball of radius 2r; restrict to a most populous box of diameter ≤δ r, still keeping an inverse polynomial fraction. Each triple in this S_t now has Rκ≤1−η and V≤1−η−Rκ.

Use the longest-chord projection e of [the order-free proof](TRIPLES.md), and the same notation a,v,W. All chord angles to the line are ≤2δ, |v|≤3δ. In projection order i<j<k the longest side is ik (the two forward edges have positive dot product), and
```
 |v_jk−v_ij| ≤ (1+9δ²) d_ik κ/2,     2|W| ≤ (1+9δ²)^(3/2) κ.
```
Write h_ab=d_ab/(a_b−a_a)=√(1+|v_ab|²), 1≤h_ab≤1+5δ². Then
```
 |h_jk−h_ij| ≤ 3δ |v_jk−v_ij| ≤ 2δ d_ik / R .
```
The second divided difference of w in the projected parameter is
```
 h_ik h_jk V + h_ik (h_jk−h_ij) (w_j−w_i)/(d_ij d_ik).
```
The last term has magnitude ≤5δ by non-nesting, and the first is ≤1−η−Rκ+12δ². At a row x with any retained hit, |c_j−x|≤R(1+2δ) by non-nesting and the box diameter. The [unweighted identity](TRIPLES.md) for the squared distance gives second divided difference at least 1−Rκ−4δ and at most 3. Subtracting the squared-radius contribution gives a power divided difference ≥η/2. There is **no upper bound** required: for any two such rows their second divided differences on this triple differ by at most 4 because the squared radii cancel.

Use [short algebraic replacement data](PATCH.md) before continuing; all estimates just proved apply to them too. Let G_s=F_s(x_ref), using the height-m row for this fibre. In particular G has positive second divided differences. At any retained-hit row x the second divided differences of the power sequence are within a multiplicative factor B=1+8/η of those of G, in either direction, triple by triple. Their variation across different triples may be arbitrarily large.

## Replacing the uniform-curvature span

Use the [partial power-curvature proof](PATCH.md) with these changes. For every consecutive induced block I with ≥3 labels put L(I)=parameter span, S(I)=last minus first consecutive slope of G in I, U(I)=L(I)S(I); use zero U with fewer than three. The induced blocks are consecutive by convexity on each matching row. Both L,S are monotone, their child sums are at most parent values (take S=0 for fewer than three), and U has the same properties. Every nonzero quantity has O(b) log range directly by algebraic height: a is projection onto the direction of two short centres and G uses one short algebraic row. Every slope span at any retained-hit row is between S/B and BS by adding the successive slope jumps.

If K is flanked inside I, the absolute powers on I at x_K are bounded by BU(I). Indeed boundary slopes straddle zero, so all slopes have absolute value at most BS(I), and a sign crossing is present. If K=I_v and p is inside I_{v−1} with at least two whole populated siblings on each side, then
```
 −F_p(x_K) ≥ min_child L · min_child S / (2B)
```
for children of I_v. To see this, if the incoming slope at p is nonpositive, then the rightmost slope of the immediately preceding sibling is nonpositive. Its leftmost slope is thus ≤−min_child S/B. Across the next sibling farther left the decrease is at least min_child L · min_child S/B, and values continue nonincreasing to p. If the incoming slope is positive, reflect and use the two siblings on the right, since the outgoing slope is positive. All endpoints used are hits. This proves the displayed inequality.

For chord anchors P,Q in alternating children of I_f use instead **every third** interior child, ensuring two intervening siblings. For p<q' the slope from p toward the first intervening block at x_p is positive, as only p is hit there. After the first intervening sibling all slopes are ≥min_child S/B, so traversing the second yields F_{q'}(P)≥min_child L · min_child S/B, and similarly in reverse. Enough representatives remain for the short chord by the same bounding cube count. These estimates replace each use of μL² in the mixture proof.

## Band details

At v use
```
 M_v = log(L(I_v)/min_child L) + log(S(I_v)/min_child S).
```
If a child U is zero use infinite loss. Conditional on the current node a uniform next child realizes a drop in log U of at least M_v/2 with probability ≥1/q, by choosing a child realizing the larger loss. Thus in the retrospective proof each success consumes at least D_v/10 rather than D_v/5, still O(log m) successes. The density argument needs no changes. Record dyadic bins of min_child L · min_child S instead of minimum U, take g_v to be its lower bin endpoint divided by 2B, and W_v as before with the new U. Then g_v/W_previous ≥exp(h/4)/(64B²)→∞ with the sufficiently large logarithmic spacing already allowed. All record counts, the common short chord, equalizing convex mixture, affine transport, and planar support comparisons in [the original proof](README.md) follow verbatim with these bounds. This proves the two-term alternative.
