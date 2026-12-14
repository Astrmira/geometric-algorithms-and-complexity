# The off-curve coefficient reader really costs linear coordinate bits

Take all p² queries on two complete endpoint columns and three
distinct midpoint labels (odd prime p≥5). Suppose the 2p endpoint
sites and two markers lie at arbitrary distinct parameters of
X(t)=(t,t²,t³), and the third marker is D=(0,1,0). If 3D balls
realize this menu with rational curve parameters of bit length at
most L, then **p=O(L)**. More precisely use |numerator| and
denominator ≤2^L with L≥1. The conclusion allows arbitrary order,
uneven spacing, and balls of arbitrary real precision. It applies
both to strict incidence and to exact contacts with strict outsiders.
Thus the exponential scale range of the three-marker construction
cannot just be replaced by a polynomial-height set of parameters
in this architecture. The lower bound does not extend here to
a freely moving off-curve point or to other site families.

## 1. From balls to four roots

Each midpoint marker asks for a different perfect matching of the
two endpoint sets, with no repeated pair. Make all hits strict
by increasing radii slightly if needed. On the cubic curve a ball's
squared-distance residual is

    g(t)=t⁶+t⁴+t²−r₃t³−r₂t²−r₁t−r₀.

Its fourth derivative is positive. Therefore there are at most four
real roots counting multiplicity, and at most two negative runs
on the ordered samples. Each of the 2p triple hits using one of
the two on-curve markers must consume a neighboring pair in the
linear list of 2p+2 curve sites. No pair can be spent twice.
At most one neighboring pair is left for the D matching.

Ignore that possible adjacent D pair, and pairs with an endpoint
at zero or at an extreme of either same-sign parameter list. These
discard only O(1). For each remaining D pair the negative samples
on the curve are the two endpoints only, with a positive sample
between. Four roots surround them in the two pairs of neighboring
gaps. In particular each pair of roots has the sign of its endpoint.

Write P for the monic quartic on the four roots, e_j for their
elementary symmetric polynomials. Polynomial division gives
g=P Q where Q=t²+e₁t+1+e₁²−e₂. Evaluation of the sphere residual
at D gives exactly

    1−r₂−r₀=(1+e₁²−e₂)e₂−e₁e₃+(2+e₁²−e₂)e₄.

This is positive if all four roots have the same sign:
e₁²≥2e₂ and e₂²≥e₁e₃ (expand after taking absolute values).
Thus D pairs under consideration must have opposite signs.
Pass to a group of size ≥p/2−O(1) with the positive endpoint
consistently in the same column. Write the positive and negative
parameters of each such pair as a and −b, with a,b>0. Any
unmatched cross choice in this group is an available query
with D outside, regardless of whether a side marker is requested.
When using crossings below, a possible side marker must not join
an endpoint's negative run; for this purpose discard every pair
having an endpoint adjacent in the full list to a side marker.
This costs at most four pairs. The four surrounding roots still
exist for the crossings used below: the endpoint runs are isolated
by neighboring positive samples, and there are no other roots.
In fact an isolated additional marker run would already be impossible.

## 2. Polynomial and critical anchors

Write F(x,X,y,Y) for the above residual at D on roots x,X,−y,−Y,
and f(a,b)=F(a,a,b,b). Then

    f=3a⁴b²−4a³b³+3a²b⁴
      +3a⁴−12a³b+16a²b²−12ab³+3b⁴
      +a²−4ab+b².

At a positive zero of f where f_a=0, we have f_b≠0 and f_aa≠0.
There are only finitely many such algebraic points. Indeed the
resultant in a of f,f_a is

    48 b² (b²+1)(3b²+1)(3b⁸−2b⁶−14b²−3)
      (45b¹⁰−213b⁸+14b⁶+594b⁴+357b²+3).

After removing b² it is squarefree (exact check below).
The leading a coefficient is 3(b²+1)>0. A triple root implies
Sylvester corank ≥2 and hence a multiple resultant zero.
For a double root, write the polynomial resultant as U f+V f_a
by the Sylvester adjugate. Differentiating in a gives V=0 at
the root since f_aa≠0. Differentiating in b now proves f_b≠0
by simplicity. The argument exchanging a,b is identical.

Use as anchors zero and every coordinate of these two finite
critical lists. For each positive anchor α, distinct rational
parameters z of height ≤2^L satisfy either z=α or
|z−α|≥2^(−O(L)), by evaluating its fixed integer minimal polynomial
at z and bounding the derivative near α. The same separation
holds at zero and all distances are ≤2^O(L).

## 3. Zooming without a uniform-spacing assumption

Suppose p/L→∞ along a sequence. For each anchor α and either
coordinate sort the chosen group by that coordinate z. Except
for O(1+L/ε) positions, the eight predecessors and eight successors
exist, are on the same side of α, and all differ from z by at
most ε|z−α|. Indeed on each side log|z−α| is monotone of range
O(L); summing the spans of the 17-point windows counts each gap
at most 16 times. Discard an exact anchor hit and the boundary
positions. Taking ε→0 slowly enough leaves a matched central pair
(a,b) satisfying all these requirements simultaneously.

Its sphere roots x,X (and y,Y) are in the indicated coordinate
neighborhoods by the nearest-neighbor brackets. Moreover we can
move either root pair **strictly in either chosen direction** by
selecting the third or fifth neighbor on that side instead of
the central endpoint. Both new roots lie beyond both old roots:
the intervening same-column group neighbors are positive samples.
There is always a choice making the new pair unmatched. For every
such cross the same root brackets hold, since near each endpoint
there are other group neighbors of that sign on both sides,
and no marker adjacent to the endpoint. Thus in these shrinking
boxes F is negative for the central four roots but positive for
the cross roots. Two ways to contradict this are:

* F has a fixed strict sign throughout the boxes;
* its two positive-coordinate partials have a common strict sign
  throughout, and its two magnitude-of-negative-coordinate partials
  have a common strict sign throughout (not necessarily the same
  as for the positives). Move each pair in its decreasing direction.

## 4. Exhausting the scales

Pass to subsequences as needed; all statements on boxes are uniform.
Put M=max(a,b). The boxes have relative widths o(1) by the zero
anchor.

* If M→∞ and min(a,b)/M→0, then e₂ is asymptotic to M²,
  e₁²−e₂ to 3M², and e₁e₃=o(M⁴). The e₄ term is positive,
  so F>0. If the ratio tends to a positive limit, the positive
  degree-six term dominates since e₁²−e₂ is half the sum of
  e₁² and the squared roots.
* If M→0, divide by M². In scaled variables the limit polynomial
  is e₂, on the repeated-root locus a'²−4a'b'+b'² with
  max(a',b')=1. Unless this vanishes the sign is fixed. At either
  zero both coordinate derivatives are nonzero and each splits
  equally between the two repeated entries by symmetry, giving
  the second contradiction.
* For finite nonzero M limit, take (a,b)→(a*,b*). A zero coordinate
  makes the limiting f positive. Otherwise proceed as before if f
  is nonzero or both derivatives at a zero are nonzero.
* At a critical zero suppose f_a=0. Write u=a−a*, v=b−b*.
  Both are nonzero by anchor exclusion, and perturbations in the
  boxes are o(|u|) and o(|v|) respectively. If |v|/u²→∞,
  Taylor expansion gives F=f_b v+o(|v|), of fixed sign. Otherwise
  pass to |v|=O(u²). Then the two positive-coordinate derivatives
  each equal f_aa u/2+o(|u|), and the two remaining derivatives
  each equal f_b/2+o(1), by symmetry and Taylor expansion at the
  repeated-root point. Both signs are strict. Interchange the
  coordinates for f_b=0.

This rules out p/L→∞ and proves the bound. The proof uses only
linear-list adjacency, actual ball residuals and fixed-degree
algebraic arithmetic. Run python3 check.py with SymPy for the
polynomial, resultant and squarefreeness calculations.
