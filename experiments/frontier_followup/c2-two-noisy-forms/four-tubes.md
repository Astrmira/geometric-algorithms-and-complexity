# Four tubes from approximate Veronese rank four, by five-point interpolation

This replaces the six-product compactness step in
[rank-staircase §5](rank-staircase.md) and hence the only such input
in [mean-powers §4](mean-powers.md). It needs neither the sphere
relation nor a limiting field. The **four** here counts covering
lines, not the exponent of a residual.

Let X be a finite set of labels in the Euclidean unit ball of any
dimension. Use a Euclidean space of degree-at-most-two polynomial
restrictions on a fixed domain containing X, with all affine products
included. Identify evaluation with its representing vector V(x), and
let B>0 bound the norm of every restricted product

    (u·x+c)(v·x+d),      ‖u‖,‖v‖≤1,    |c|,|d|≤1.

Suppose every V(x) is within distance σ of the **same linear
subspace** of dimension at most r. Put w=√(30 B σ).

* If r=4, X lies in at most **four** closed tubes of radius w
  about affine lines.
* If r=3, X lies in one such tube or at most three closed balls
  of radius w.

All centers and defining pairs of distinct points can be chosen
from X. Singletons can always be covered by a ball or by a line
through the point. At σ=0 the claims hold with zero radii.

In the 14-dimensional S³ model with m=10 or 11, use the orthogonal
complement of the m specified directions and σ=√m δ under a
pointwise residual bound δ. Thus one may take respectively four
or three line neighborhoods of radius √(30 B √m δ), independently
of the moving system. For the usual quotient norm induced by
symmetric matrices on (1,x), one can take B=2 by symmetrizing the
outer product of two affine rows of norm at most √2. A different
fixed coefficient convention only changes B. These explicit
covers imply the constant-cost thresholds and the geometric
hypothesis used in the mean estimates; they do not give the same
radii for residuals controlled only on average.

## 1. Interpolation certificate

Suppose r+1 selected points have, for **each** target point, two
affine factors of the allowed kind whose product vanishes at all
the other selected points but has absolute value >w²/6 at the target.
This is impossible. Their r-dimensional projections admit a linear
dependence with maximum absolute coefficient one. The same
combination of evaluation vectors has norm ≤(r+1)σ, so pairing
with the product for an index attaining one gives an absolute
value ≤5 B σ=w²/6.

A factor zero on a pair and of absolute value at the target equal
to its distance from their **whole line** is obtained using the
unit residual of orthogonal projection as normal. Similarly one
can use distance to a singleton. Constants have magnitude at most
one. Below write d(X,YZ) for distance to the line and |XY| for
ordinary point distance.

## 2. A robust four-point core

Choose diameter endpoints A,B with |AB|=s>0, and C farthest from
AB with h=d(C,AB). If h≤w stop. Otherwise all altitudes of ABC
are at least h by the triangle area formula.

For r=3, suppose D lies outside the w-balls about A,B,C. Its
distance from at least one of AB,AC,BC is ≥h/3. Indeed project to
the triangle plane and sum the three unsigned triangle areas with
the projected point as apex; the sum is at least the area of ABC,
and each base has length at most s. In the original space distances
can only be larger. To isolate D use this line and the remaining
singleton. To isolate any of A,B,C use the opposite side and the
singleton D. Section 1 gives a contradiction.

For r=4 choose D farther than w from all of AB,AC,BC; if unavailable
these three lines suffice. Now **every triangle** on A,B,C,D has
all altitudes >w/3. For ABD this follows from the diameter property.
For ACD, use the following estimate, also with B replacing A:

* If |AD|≤2|AC|, the area formula and d(D,AC)>w give
  d(C,AD)>w/2 and d(A,CD)>w/3.
* If |AD|>2|AC|, project C onto the line AD. The projection is
  within |AC| d(D,AB)/|AD|≤h/2 of AB, since A lies on AB and
  d(D,AB)≤h. Thus d(C,AD)≥h/2, and
  d(A,CD)=d(C,AD)|AD|/|CD|>h/3.

The third altitude is d(D,AC)>w by construction. The farthest-height
choice of C prevents small angles from destroying this interpolation.

## 3. Only four lines need to be tested for a fifth witness

For each old point X in A,B,C,D choose P_X among A,B farthest
from X; then |XP_X|≥s/2. Use the lines

    AB,  CD,  C P_C,  D P_D.

Suppose E lies farther than w from all four. For the target E use
AB and CD. For an old target X use EP_X together with the line
joining the remaining two old points. The second factor gives
>w/3 by the robust core. The first gives

    d(X,EP_X) = d(E,XP_X) |XP_X| / |EP_X| > w/2

because XP_X is among the listed lines and |EP_X|≤s.
This contradicts §1 and proves the cover. In particular the choice
of the old pair complementary to EP_X is allowed to depend on X.

Run `python3 -B four_tubes.py | diff -u FOUR-TUBES-CHECK.txt -`
for integer tests of the altitude and interpolation inequalities.
These are regressions, not the proof of the arbitrary-dimensional case.
