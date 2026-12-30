# Sharp global literal envelope of arbitrary two-template cubics: 3h−1

This removes the strict-interlacing restriction from the
preceding two-template winding result, and solves the
whole-axis maximum exactly in the arbitrary affine
coefficient-rank-at-most-two cubic class.

**Theorem.** Let

```
p_i(t)=p_common(t)+a_i f(t)+b_i g(t),
```

where f,g,p_common are real polynomials of degrees at most
three. Let h be the number of vertices of the planar convex
hull of distinct coefficient points (a_i,b_i). Use the literal
whole-axis strict-winner sequence, compressing consecutive equal
labels across isolated ties as in the DS3 definition.

For h≥3 the maximum possible run length in this rank-two
class is exactly

```
3h−1.
```

For h=2 it is four (the ordinary two-cubic bound), and for
h=1 it is one. In particular the sharp maximum for N≥3
labels in this affine coefficient-rank-two class is 3N−1.
No claim is made for arbitrary coefficient rank or for a
general marked-pair bound.

## 1. Reduction to a generic direction curve

The common score polynomial has no effect on winner labels.
Only hull vertices of the coefficient points can be strict
maximizers for a nonzero direction v(t)=(f(t),g(t)); if the
direction is zero, no unique label is obtained from the
coefficient scores. Nonvertices may be removed.

For an upper bound it suffices to consider generic f,g and
generic h-vertex coefficient polygons. Indeed choose one
strict rational/real sample in each original winner run.
All the finitely many winner-other comparisons at those
points have positive gaps. Small coefficient perturbations
of f,g and the hull vertices preserve them, and the
perturbed actual word has at least the original number of
runs. The h genuine vertices remain vertices under
sufficiently small perturbation when h≥3. Thus we may
assume:

* f,g have no common zero; their degree-three coefficient
  vector is nonzero and its degree-two vector is not parallel
  to it.
* Their Wronskian f g'−g f' is a nonzero square-free quartic
  after an invertible planar coordinate change (indeed it
  has degree at most four in any coordinates).
* No polygon edge normal is parallel to the degree-three
  leading direction, and all roots of the corresponding
  edge difference are simple.

These generic conditions are available arbitrarily close:
their failures are finite polynomial-zero conditions on
the template and point coefficients, each nonidentically zero.
For example the explicit templates in the sharp construction
below have no common root, independent cubic and quadratic
coefficient vectors and four distinct Wronskian roots.
The simple-edge-root and leading-ray conditions are likewise
nontrivial polynomial conditions for each nonzero edge pair.
Thus their common generic complement is dense. The proof
will only use that there are at most four Wronskian sign
changes and that the actual edge-normal crossings are
transverse.

The never-zero vector v(t) has a continuous unwrapped
polar angle θ(t) on the real line. Its limiting directions
are opposite, since the highest nonzero degree is three.
Its angle derivative has the sign of

```
W(t)=f(t)g'(t)−g(t)f'(t).
```

Because both templates have degree at most three the
degree-five terms cancel, so deg W≤4.

For any projective direction (a line through the origin)
not parallel to the leading direction, intersections of
the direction path with that line satisfy a single
nonzero cubic equation, hence there are at most three
distinct crossings. In particular, its **signed** crossing
count is the odd integer (θ(+∞)−θ(−∞))/π: this follows
from the changes in the integer part of (θ−φ)/π
for any angle φ representing the line, since the endpoints
differ by an odd multiple of π and avoid its crossings.
One may choose a generic φ for this computation.
Consequently the net angle is ±π or ±3π. A reflection
of both the direction and the coefficient polygon preserves
all dot products and allows us to assume the net angle
is positive.

A winner switch in a generic bank is exactly a crossing
of one of the h outward edge-normal rays of the coefficient
polygon. Thus we need bound how often these h rays are
crossed. Each ray is crossed at most three times, and
the sum of the crossings of a ray and its opposite is
also at most three.

## 2. Net angle 3π

For each projective direction the signed crossing count
is three, and its total cubic-root count is at most three.
All its crossings are therefore positive. For a single
ray (as opposed to its undirected line), the oriented
crossing count under a 3π net turn is either one or two.
Thus there are at most two switches per edge normal,
for total ≤2h≤3h−2.

## 3. Net angle π: at most one backwards crossing per projective line

Normalize the initial angle to zero and final angle to π
by a rotation of the angular coordinates. Call rays with
angles in (0,π) active and those in (π,2π) inactive.
The signed crossing count of an active ray is +1 and
that of an inactive ray is zero. Every projective line
has signed count one and at most three real crossing
roots, so **at most one negative crossing exists on each
projective line across both of its rays**. Thus, for a
transverse edge normal,

```
active ray:   1 or 3 crossings;
inactive ray: 0 or 2 crossings.
```

An active ray with three crossings and an inactive ray
with two crossings both have one negative crossing.
On any maximal strictly decreasing interval of θ,
the unwrapped angle image has length at most π.
Otherwise two interior angle values differing by π
would give two negative crossings of the same projective
line, which is impossible. This argument uses transverse
crossings inside such an interval and does not depend on
any geometric sampling. Distinct decreasing intervals
also cannot contain negative crossings of the same
projective line.

Suppose, seeking the only potential violation of
3h−2 switches, that all but one of the h polygon edge
rays have three crossings. They are all active. Outward
polygon normals cannot all lie in an open halfcircle:
the sum of their length-weighted unit normals is zero
(rotate its closed edge-vector sum by ninety degrees).
So the remaining edge ray is inactive. If it has no
crossing, the total is only 3h−3. The sole dangerous case
is an inactive ray ψ+π with two crossings,
where 0<ψ<π.

The positive combination of the other active normals,
with their strictly positive edge-length weights, equals
the negative of this inactive normal's weighted vector.
Because the h−1≥2 active rays are distinct and lie
in one open halfcircle, their combined direction
lies strictly between their extreme directions.
Consequently there are three-crossing active rays at
angles φ_- and φ_+ such that

```
0<φ_-<ψ<φ_+<π.
```

We now show that the negative crossings of φ_-,φ_+,
and ψ+π must belong to three different decreasing
angle intervals.

* If the two active crossings belong to one decreasing
  interval, their unwrapped representatives must have
  the same 2π lift: any different lift puts their
  distance above π. The interval therefore also contains
  the active ray ψ between them. This is an additional
  negative crossing on the line of the inactive ψ+π,
  contradicting uniqueness on that projective line.
* If the φ_- crossing and ψ+π crossing belong to the
  same decreasing interval, the only lifts fitting in
  angular length ≤π place ψ−π below φ_-. Their interval
  contains φ_+−π, since ψ<φ_+<π and φ_->0.
  That would give a negative crossing of the opposite
  ray of φ_+, in addition to its actual negative
  crossing. This is again impossible.
* Similarly, if φ_+ and ψ+π are crossed in one decreasing
  interval, the lifts fitting a length ≤π span φ_-+π
  between them, contradicting the negative crossing of
  φ_- on its actual active ray.

Thus there must be three distinct decreasing intervals,
two of which contain active rays.

But W has degree at most four. There are at most three
negative-sign intervals, and if there are three then
both tails are negative and there is only one internal
negative interval (four sign changes). A negative
initial tail starts from θ=0 and decreases into angles
below zero over a length at most π, hence contains
only inactive rays. A negative final tail decreases
toward θ=π from above, again over a length at most π
and hence also contains only inactive rays. So three
decreasing intervals cannot include two distinct
active-containing intervals. The dangerous case is
impossible.

Finally, all h rays having three crossings is impossible
since then all polygon normals are within the active
open halfcircle. If precisely h−1 have three, the
preceding argument gives total at most 3h−3. If at
most h−2 have three, the others have at most two
each, so the total is at most 3(h−2)+4=3h−2.
Including the initial winner gives at most 3h−1 runs.
The generic perturbation in section 1 extends this
bound to all original stocks, including common-root,
coincidence, tangent and lower-degree cases.

## 4. An explicit sharp cubic bank for every h≥3

Set

```
f(t)=t³−t/10,
g(t)=t²−1,
κ=1/1000.
```

Take h−1 lower-chain coefficient points

```
a_i=−1+2i/(h−2),
b_i=κ a_i²,    i=0,...,h−2,
```

and one upper vertex (0,10+κ). All h points are strict
convex polygon vertices. Its bottom chain has h−2
edges, and its two other edges connect the endpoints
to the upper vertex.

For a bottom edge, write Δb/Δa=μ. Here |μ|≤2κ.
The crossing line equation is f+μg=0. At the four
rational times −1/2,−1/5,1/5,1/2, the signs of
f alternate −,+,−,+ with absolute values at least
3/250. The perturbation μg has magnitude at most 1/500,
so these signs persist. Thus there are three distinct
simple real roots, all in (−1/2,1/2), where g<0.
These are precisely crossings of the downward
outward normal of the bottom edge, rather than its
opposite ray. Hence each of the h−2 bottom edges
contributes three true winner switches.

The upper-right edge line is f−10g=0. Its signs in
the three disjoint brackets (−1,0), (1,2), (2,11)
show one root in each. Exactly the last two have g>0,
so they cross the upper-right normal direction (10,1);
the first lies on the opposite ray. Its three roots
are simple by degree. The upper-left edge is symmetric
with line f+10g=0 and contributes exactly two true
crossings of its upper-left ray.

The templates have no common root (at g=0, t=±1
and f≠0). Distinct outward edge rays are therefore
not simultaneously crossed; every such normal crossing
makes the adjacent coefficient vertices exchange
unique strict dominance. Counting gives

```
3(h−2)+2+2=3h−2 true switches,
3h−1 actual runs.
```

This attains the general upper bound. The construction
uses genuine rational cubic polynomials, not arbitrary
abstract words.

## Independent literal exact controls

The attached checker builds the physical bank for every
h=3,...,12, grouping proportional pair differences
(some secant directions repeat) as exact polynomials.
It isolates all roots of all distinct differences by
rational Sturm isolation; all roots are simple, all
different root groups globally separated. It evaluates
every open root cell, including both unbounded tails,
and checks every actual winner switch against its
source pair group. It confirms exactly three switches
for each bottom edge and two for each upper edge.

The ten controls have 490 globally separated root
groups and 500 evaluated cells. Literal lengths are
8,11,14,17,20,23,26,29,32,35, exactly 3h−1.
Run `python check.py`.

The interlacing two-template subclass remains separately
sharp at 2h for cubic quadratic/cubic templates; the
additional nonmonotone direction excursions here explain
the larger constant. This coefficient-rank-two theorem
does not settle the unrestricted rank-three/four cubic
extremum or the constant-offset marked-pair general
problem.
