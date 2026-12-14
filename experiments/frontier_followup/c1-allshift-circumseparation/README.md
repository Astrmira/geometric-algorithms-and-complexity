# Through-sphere crowding on both sides of the hit–hit–marker plane

Use [geometric marker payment](../c1-allshift-marker-payment/README.md)
and the threshold-filtered actual 3D roster from
[physical crowding](../c1-allshift-physical-crowding/README.md).
The following is an additional artificial certificate, which
can be accepted along with both previous ones in every paid
run. Let x,y be the endpoints and m the fixed marker. Suppose
the three are distinct and noncollinear. Consider all spheres
through these three points, and count other moderate nonflat
a-cell representatives at the two endpoint levels in their
**closed** balls. If one such sphere has at most B blockers
at each level, the triple is paid. Strictness is recovered by
a sufficiently small expansion, preserving all originally
strictly excluded finitely many representatives and counting
every boundary competitor as a blocker from the start.

As this gives at most 2B blockers with no forgotten bits to
group, the entire [physical crowding theorem](../c1-allshift-physical-crowding/README.md)
remains valid with this added artificial certificate and the
same bound. On the same grid, the inverse now yields the same
number of disjoint bad triple spans, each failing this test
as well as ordinary menu payment and the marker-centered
test. The following additional conclusions hold there.

## 1. Exact finite blocker cores

Let O be the triangle circumcenter in its plane, r_0 the
circumradius, and n a unit normal. Each through-sphere has
center O+t n and squared radius r_0²+t², t∈R. Its interior
power at a competitor v is exactly
```
 r_0² − ||v−O||² + 2t n·(v−O).
```
The closed-hit condition for nonzero signed elevation is
t≥h_v on the positive side and t≤h_v on the negative
side. Plane competitors are constantly counted or constantly
not counted according as they lie in the closed circumdisk.

At each endpoint level and in each of these three categories
keep only B+1 of the strongest competitors: those with the
smallest thresholds on the positive side, the largest on the
negative side, and any B+1 constant closed hits in the plane.
Use all when fewer. At every t the indicator that this level
has >B blockers is unchanged. Indeed the count in each
category truncated at B+1 is unchanged, which determines
whether their sum exceeds B. Thus nonpayment has a single
explicit core of ≤6(B+1) competitors (≤4(B+1) if no
competitors lie in the plane). Exact sorting and scanning the
constant-on-open-interval counts on distinct cutoffs decides
this test. At a cutoff both due positive-side arrivals and
negative-side departures are included; the closed count cannot
be smaller than both neighbouring interval counts there.

Using any nonzero normal in place of n changes only the
units of t and replaces the radius² correction by t²||n||².
For rational sites all quantities needed for the sort can
then be rational: solve the linear equations for O restricted
to the plane and take a rational cross product for n.

## 2. Two-sided physical witness

Let C be the total constant closed blockers on both endpoint
levels. If no sphere pays, **every** parameter t has total
blocker count at least B+1. If C≤B, take K=B+1−C.
At sufficiently large t only the positive side contributes
nonconstant blockers; at sufficiently negative t only the
negative side does. Hence there are at least K available on
either side. Let t_* be the first parameter where the
positive-side count reaches ceil(K/2). At the immediately
preceding open interval that count is ≤ceil(K/2)−1, so the
negative-side count is at least floor(K/2)+1. At t_* all
those negative-side blockers remain (the closed test includes
points whose departure occurs exactly there), and at least
ceil(K/2) positive-side blockers occur. The *same closed
sphere*, containing x,y,m on its boundary, therefore includes
at least ceil(K/2) competitors strictly on each side of the
triangle plane, across the two levels. In particular there are
either ≥B/2 coplanar blockers in the circumdisk or ≥B/4
blockers strictly on both sides inside one through-sphere.
This does not require a bound on t_* or on the radius.

For arbitrary finite distinct-position data and strict selected
incidences one may independently perturb the sites arbitrarily
little into general position, preserving the entire finite
selected table. For the perturbed sites every bad triple
is noncollinear and C=0, so both sides have at least
ceil((B+1)/2) competitors in the same through-sphere. This
does not imply the same generic alternative at nominal sites
or bounded limiting sphere radii as perturbations vanish.

Because the spans from the paid-run inverse are vertex-disjoint,
their endpoint levels differ. The competing cells from these
two-sided witnesses are therefore pairwise distinct across
spans at each fixed grid point. In general position there are
at least 2 ceil((H_j+1)/2) distinct outside-target cells per
span. The two endpoint levels contributing them can vary.
No common sphere across different spans is claimed.

## 3. Distinction from a radius loss bound

A non-paying triple may have arbitrarily far competitors
if the center t_* moves far enough. The previously proved
normalized marker-centered crowding and this two-sided
through-sphere conclusion hold together after allowing both
certificates; the close competitors generally need not coincide
with the two-sided ones. Conversely a paid through-sphere
can use a center not remotely close to the marker. This
certificate is based on actual 3D Euclidean equal-distance
geometry, not a new label-menu assumption or a conclusion
for arbitrary free balls outside the prescribed shift roster.
