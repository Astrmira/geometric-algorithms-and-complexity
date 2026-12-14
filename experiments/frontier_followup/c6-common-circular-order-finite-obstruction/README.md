# A finite planar-fiber obstruction for every common nine-residue order and every common four-bit tree

Consider exact affine R⁴ testing of y=c+jx mod p on all labels and
intercepts mod p, columns 0≤x<q and slopes 0≤j<b. Choose d=9 or 16
with b≥d. Write x=x₀+u on a block of length L≥d and suppose
p≥d+(d−1)(L−1). Only the local site labels t=0,…,(d−1)L
are needed (or a common translate modulo p).

The following is impossible. There is one **planar** fiber from the
block for each residue of u mod d. On those fibers read local labels
in their convex polygon order. Up to a rotation and reversal per
fiber, each residue class of t mod d forms one circular interval,
with the **same** cyclic order of these intervals across the chosen
fibers. For d=9 there is no restriction whatsoever on that order.
For d=16 assume only that, at every depth h=1,2,3, the classes mod
2^h are also intervals. This allows every binary prefix tree child
order, not just digit reversal. Inside the finest classes the orders
may be arbitrary and need not agree.

In fact the same exclusions hold if the ordered class key at u is

    (t−C−Du)/(A+Bu) mod d

for fixed A,B,C,D, with A+Bu invertible for all residues u. This
allows a common drift and even fiber-dependent multiplicative
scrambling. Neither arbitrary unrelated fiber orders nor general
nonplanar placements are excluded. No symmetry of real scores is
assumed. A circle or straight line in a 3D-ball realization has
a planar lift, so this test applies also to those fibers.

## Proof and finite certificate

A row of either certificate is a list of six (a,j) pairs. For one
fixed cyclic order of the d residues, evaluate the six labels
a+jv mod d as v runs through all residues. Ignore any v giving a
repeat. For each other v, record every circular interval of the six
indices in the induced order. A winning row covers **all 64 subsets**
including empty and full.

Why does a win contradict realization? Use six actual queries whose
local labels at u are t=i+k u, with i,k the least nonnegative residues
of C+aA and D+aB+j, respectively. Use actual slope k, intercept i−kx₀
mod p, shifting by the common vertical translation if appropriate.
Then 0≤t≤(d−1)L<p. The ordered key is a+jv with v=u/(A+Bu).
This v permutes the residues: cross-multiplication uses the unit A.
So every distinct six-key order used in the win occurs at one
selected fiber. By the [planar polar argument, §1](../c6-planar-fiber-order-obstruction/README.md),
each circular interval gives a strict linear dichotomy on the same
six homogeneous query vectors in R⁵. They cannot be shattered since
the signs of a nonzero linear dependence are forbidden.

For d=9 fix residue 0 as first and orient so the second entry is
smaller than the last: 8!/2=20,160 orders. For d=16 rotate to the
start of the even half. Orient so the first child in the even half
is 0 mod 4 rather than 2 mod 4, reversing and then rotating if
necessary. The remaining 13 internal binary tree nodes can be
flipped independently, giving 8,192 orders. In this tree the root
is 1 and the node for residue r mod 2^h is 2^h+r.

Run python3 check.py. It generates every normalized order and
checks the fixed tuples by integer arithmetic; no SAT solver,
numerical fit or random seed is needed. The 244 rows in nine.txt
and 39 in binary.txt leave zero survivors. The lists were found by
sampling independent uniform pairs and retaining any row that
eliminates another order; minimality is not claimed.
