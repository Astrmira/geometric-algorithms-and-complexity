# Independent binary orders cannot occur on a positive density of planar fibers

Use the integer menu y=c+jx mod p, all labels/intercepts mod p,
0≤x<q, 0≤j<b, and actual halfspaces in affine R⁴. Suppose
p/q→∞, q→∞ and b≥16. Then only o(q) fibers can have both:

* all their sites planar;
* at each depth the residues of the ordinary labels modulo powers
  of two are circular intervals in that fiber's polygon order.

This includes completely independent binary tree flips at every
fiber and every prefix. No common order or score symmetry is
assumed. It does not address unconstrained permutations or
nonplanar placements. The planar polygon and arc argument apply
also to lifts of 3D circles or straight lines.

## A finite test

Let Q=360360=lcm(1,…,15). It suffices to have planar binary
fibers at x=x₀+h t for all integer t from −240Q to 7Q,
with h a positive integer and p>5600Q h. Only depths through
v₂(h)+6 are needed here. Positive density supplies this fixed
progression by Szemerédi's theorem (or its [density Hales–Jewett
consequence](https://annals.math.princeton.edu/2012/175-3/p06)):
h≤q/(247Q), so the size condition is automatic eventually.

Use six affine queries
    y=3600Q h+h Q a+j(x−x₀).
The integers a,j will be chosen below. At twelve distinguished
columns use t=Q v/w for

    (w,v)=(1,0),…,(1,7),(8,1),(2,1),(4,1),(6,1).

The six queried labels are a common translate of
(hQ/w)(wa+vj). Thus the eight classes of wa+vj modulo 8
are read in some binary circular order: subtract the common
translate and remove v₂(hQ/w) fixed low bits, then multiplication
by the remaining odd factor permutes the tree preserving all
nested partitions. This induced order is fixed before choosing
the six queries. More formally use the ordinary labels in the
whole residue modulo the power of two removed; their child
classes have the asserted interval property even after restriction.
The size bound allows all eight classes. Since v₂(Q)=3,
depth v₂(h)+6 suffices.

There are 32 such orders modulo rotation and reversal. Place the
even half first by a rotation, and orient so its first child is
0 mod 4; five binary flips remain. A 3:3 split is covered by an
order when one arc of the eight classes includes the three desired
labels and none of the other three. Repetitions inside either side
are permitted. The two seeds of six pairs modulo eight are

    (4,4),(3,0),(2,2),(7,3),(2,5),(0,6)
    (6,7),(4,0),(2,4),(0,2),(1,3),(7,2).

Transform all pairs (a,j) in a seed to (u a+r,u j+s) modulo
eight for any odd unit u and shifts r,s. The exact checker verifies
that for **every assignment of the 32 orders at the three columns
(1,0),(1,1),(8,1)** one transform of one seed covers all ten
unordered 3:3 splits. For each split it uses either one of those
three orders or a column at which that split succeeds under
**every** order. Thus the other nine orders are unrestricted.
The proof is a 32³-bit truth table: each split takes a union
of covering events, then the ten events are intersected before
taking a union over transforms. There is no independence assumption.
The first seed leaves 512 assignments, the second zero.

## Completing all smaller subsets

Lift the winning residues j to distinct 0,…,15 by adding eight
on a second occurrence. The largest multiplicity is two. Replace
each least nonnegative a residue by a+8j². The queried labels
stay in [0,5600Q h] for the entire progression, and all pair
intersections occur at integral t=Q(a−a')/(j'−j) in the range.
No third line passes through any such intersection. These facts
are checked for all transforms by integer arithmetic. The lifts
do not change the twelve residue tests. At an intersection the
actual site test isolates that pair among the six queries. At
t=7Q all six are distinct, so every singleton is also isolated.

The [polar-arc proof, §1](../c6-planar-fiber-order-obstruction/README.md)
makes covered triples into strict linear tests on homogeneous query
vectors in R⁵. If actual labels repeat within a triple, one may
use cyclic separation by class arcs when intervening boundary
labels exist, but this is unnecessary here: pair intersections
are strictly negative t since a increases strictly with j. Hence
the actual six labels are distinct at all twelve nonnegative
test columns, whether their residues repeat or not. Pair and
singleton tests above are also strict linear tests; flip signs
for complements. All signs equal are possible by taking a site
missed by all six. A linear dependence among six vectors in R⁵
forbids shattering by testing its coefficient signs, contradiction.

Run python3 check.py. All computations are elementary integers.
