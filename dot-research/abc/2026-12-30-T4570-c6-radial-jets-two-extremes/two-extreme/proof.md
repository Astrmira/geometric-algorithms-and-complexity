# C6 radial-jet addendum: at most two exterior first-jet parameters per angular face

The preceding angular-polygon radial-shell theorem allowed B
different second-lift parameters θ per angular face, giving
18+12B supporting-graph colors. In fact true sphere support
forces at most TWO such parameters per face, regardless of
how many exterior first jets are present. This removes that
external complexity parameter from the local constant bound.

## Theorem

Use exactly the setting of the preceding packet:
fixed angular points a_i on a sphere of radius R with full
three-dimensional hull, local radial perturbations

$$p_i=(1+\varepsilon z_i/R)a_i$$

with fixed heights, and a finite exterior stock

$$w(\varepsilon)=w_0+\varepsilon v+o(\varepsilon),
\qquad \|w_0\|\ne R.$$

For each angular polygon face F, use the first lift graph in
(u_i,z_i) and at most two second lift graphs in

$$(u_i,z_i^2-2\theta z_i).$$

The two possible θ values can be computed from the fixed
angular face and exterior first jets alone, by the interval
rule below. Only these extremal second lifts need the previous
generic triangular-hull assumption. For sufficiently small
ε, their local graph union with the angular hull graph
supports every true facet having at least two local
contacts and at least one exterior contact. In particular
it contains every such local pair for simplex facets.
It admits a proper coloring with at most 42 colors,
independent of exterior count, angular facet size, and
number of exterior first-jet parameters.

If all exterior limit radii lie on the same side of R,
at most one second lift is necessary, giving 30 colors.
For fixed or o(ε)-moving exterior witnesses, the previous
30-color result is recovered (θ=0). These are local
asymptotic bounds, and give the corresponding O(h)
bound under the specified radial-shell hierarchy
hypotheses, not a universal bound for all inscribed
four-polytopes.

## 1. Determine the osculating support orientation

Let n be the unit outward normal of F and λ its support
height, so n·a=λ on F. If λ=0 there is no second branch
by the preceding proof. Assume λ≠0 and set c_0=R²/λ.

In the second-jet branch the actual support sphere center
has expansion

$$c=c_0n+\varepsilon\beta n+o(\varepsilon)n+
                    O(\varepsilon^2)_{\parallel}.$$

The tangential bound and radial derivative limit were
proved in the preceding packet. On the unperturbed
angular stock, the base score

$$L_{c_0n}(a)=c_0 n\cdot a-R^2/2$$

is R²/2 on F. If λ>0 then c_0>0, and this score is
strictly LOWER at every angular vertex outside F.
Because the angular stock hull is full-dimensional,
such a vertex exists. A farthest (minimum-score)
support with contacts approaching F is therefore
impossible. Only nearest (maximum-score) sphere
support can have this osculation limit.

If λ<0, c_0<0 and all outside angular vertices have
strictly higher base scores. Only farthest support
can occur. Thus for each fixed F only ONE of the
two sphere orientations is relevant to its second
branch. This point is needed to get two rather than
four possible extremal parameters.

## 2. Interval of feasible first center derivatives

Define the fixed finite set of tangent-limit witnesses
by

$$
c_0 n\cdot w_0-\|w_0\|^2/2=R^2/2.
$$

For such a witness define two real numbers

$$
s_w=n\cdot w_0-\lambda,\qquad
B_w=(c_0 n-w_0)\cdot v .
$$

Every s_w is nonzero since the base equality gives
2c_0 s_w=||w_0||²−R², and the exterior witness was
assumed off the angular radius.

For any actual local contact p_i in F, its base
score is exactly R²/2−ε² z_i²/2 by osculation.
The actual center displacement contributes
ε βλ+o(ε) to that score. A tangent-limit
exterior witness has base score
R²/2+ε B_w+o(ε), and the actual center
displacement contributes εβ(n·w_0)+o(ε).
Consequently their difference, exterior
minus local, is

$$L_c(w(\varepsilon))-L_c(p_i)
=\varepsilon(B_w+\beta s_w)+o(\varepsilon).$$

This calculation applies to EVERY tangent-limit
exterior witness, not merely the selected one
tying the actual sphere.

For nearest support every such difference is
nonpositive; taking the first-order limit gives

$$B_w+\beta s_w\le0.$$

For farthest support the inequalities are
all reversed. Thus the possible β values lie in
an intersection of closed half-lines on the
real line, hence in one closed interval I
(possibly empty, a point, or unbounded).
One can ignore nontangent-limit witness
constraints in forming this interval; they
can only further eliminate an osculation
branch if inconsistent at order zero.

An actual facet in the considered local
family contains at least one exterior
contact. In a second-jet limit that
contact necessarily comes from this
tangent-limit witness list, and its
constraint is an EQUALITY:

$$B_w+\beta s_w=0.$$

Since s_w≠0, a zero of one of these
nonzero-slope half-line inequalities cannot
lie in the strict interior of a nonempty
interval satisfying it. Therefore β is
one of the at most two finite endpoints
of I. If it is a point there is just
one, and if a ray one finite endpoint.
If the interval is empty no second
branch occurs. The same conclusion
applies uniformly over the finite
exterior list.

This is the missing restriction in
counting the candidate second lifts:
one cannot freely use all exterior
first jets at one angular face,
because all of their simultaneous
support inequalities must hold.

The only necessary lift parameters
are thus

$$\theta=\lambda\beta/R$$

at those finite extremal β values.

If all exterior limit radii are
strictly above R or all strictly
below R, all tangent-witness slopes
have the same sign, by
2c_0s_w=||w_0||²−R².
Then the intersection interval has
at most one finite endpoint.
For fixed/o(ε)-moving witnesses
B_w=0, so every possible selected
threshold is the single value β=0.

## 3. Color bound and hierarchy application

By the preceding radial first/second-jet
theorem, use the angular hull graph,
first lift hull graph on each polygon,
and only the one or two extremal
second lift hull graphs. Assume these
indicated local lifts have triangular
facets or at most four labels.
The previous exact induced-edge
count was

$$|E(G[S])|<(9+6B)|S|$$

for any nonempty set of s local labels
when at most B second lift graphs
per angular polygon are needed.
Substitute B≤2 to obtain degeneracy
at most 41 and proper 42-coloring.
For B≤1 the bound is 30.

The earlier finite-pattern contradiction
proof transfers unchanged: take a
sequence of violating actual support
facets, pass to fixed local pair and
fixed selected exterior witness;
the normalized first jet gives the
first lift, or the bounded first jet
gives the second lift. In the latter
case the simultaneous support
inequalities just proved put its
parameter at a finite extremal
value computed in advance.
The same planar whole-face exception
for nonsimplicial support planes
is harmless for selecting at least
one local pair.

Along a cluster partition hierarchy
with depth h, at most three children
per node and the stated radial
shell/first-jet conditions at a
qualifying first-divergence child
of each true facet, sum these
induced-edge capacities over the
disjoint clusters at each level.
This gives a proper coloring with
at most 42h colors (or 30h in the
one-extreme classes), so a largest
weighted color class is facet-independent.
No claim is made that arbitrary
inscribed stocks admit such a
hierarchy.

## 4. Genuine simultaneous two-endpoint transfer

Both extremal branches can genuinely
be present in the same physical stock.
This is not only a count of possible
parameters.

Use the preceding actual top angular
polygon at z=3/5, R=1 and its bottom
angular stock. The osculating center
is c_0n=(0,0,5/3) and the osculating
sphere radius is 4/3. Its two axial
points are

$$w^-_0=(0,0,1/3),\qquad
w^+_0=(0,0,3).$$

They have opposite radial sides
and hence opposite slopes
s_-=-4/15, s_+=12/5.
Choose any θ_-<θ_+ and first jets

$$v^-=(0,0,\theta_-/3),\qquad
v^+=(0,0,3\theta_+).$$

The threshold formulas give
β_-=5θ_-/3, β_+=5θ_+/3,
so the feasible nearest-support
interval is [β_-,β_+].

One can add arbitrarily many further
fixed distinct tangent-limit witnesses
on the same osculating sphere but
off the angular radius, with thresholds
strictly BELOW β_- if their slope is
negative, or strictly ABOVE β_+ if
positive. A prescribed threshold β_w
can be realized by choosing

$$
v=-\frac{\beta_w s_w}{\|c_0n-w_0\|^2}
              (c_0 n-w_0).
$$

This is a rational vector for rational
tangent witness points and parameters.
It makes B_w=-β_w s_w as required.

At the lower endpoint, the selected
w^- witness ties to first order and
every other tangent witness has a
strictly negative exterior-minus-local
score coefficient. At the upper endpoint
the analogous statement holds for
w^+. The difference is strict because
θ_-<θ_+, and the additional thresholds
were chosen strictly outside the interval.

The previous lower-triangle transfer
construction therefore works at both
endpoints simultaneously. For every
strict lower triangular face of the
top lift (u,z²−2θ_- z), solve the
unique sphere through those three
perturbed top vertices and w^-(ε).
Its center expansion has β=β_- and
tangential order ε², so its other
top comparisons have precisely their
strict second-lift order. All bottom
angular labels have strictly lower
sphere score at order zero. All
other exterior witnesses have
strictly lower score at order ε.
Hence this is a true strict
empty-interior four-contact facet.
Likewise every lower triangle for
θ_+ transfers with w^+(ε).
Finitely many triangles allow one
common sufficiently small ε for both
families.

Note that the two endpoint witnesses
lie on opposite sides of the angular
top polygon's plane, so even when
the same lower triangle is present
in both lifts, its two transferred
tetrahedra are geometrically
on opposite sides. No assertion of
a third branch is made; additional
witnesses can still create other
first-jet or angular-edge facets.

## 5. Independent exact physical replay

Run python3 check.py, standard library.
As before it uses rational projected
points and exact inverse-stereographic
S³ images, all homogeneous supporting
cofactors and exact outsider signs.

The stocks have the same seven-label
angular top polygon and five-label
bottom polygon as in the preceding
packet. They add SIX exterior
witnesses: the two opposite-side
axial extrema and four nonextremal
rational directions on the
osculating sphere, with rational
first jets assigned thresholds
strictly outside the feasible
interval. Four different parameter
pairs (θ_-,θ_+), two radial-height
banks each, give eight genuine
physical full inscribed 4-hulls.

The exact replay checks every actual
facet (all simplex) and every
designated lower-triangle transfer
for both endpoints, with all
additional exterior witnesses
participating in the support test.
There are 559 actual global facets,
40 lower-endpoint and 40 upper-endpoint
transferred triangles (80 total),
502 actual crossing facets with
at least two local contacts,
1,142 local contact-pair checks in
the angular/first/two-extreme
second graph, and 42 actual pair
occurrences absent from both the
angular and first-lift graphs.
Maximum perturbation denominator
power 6. Complete rational radial
heights and all six witness position/
first-jet pairs are recorded for
four representative stocks.

Thus the two-extreme branch theorem
has a genuine simultaneous
two-sided physical control.
It strengthens the local shell
hierarchy obstruction substantially
but leaves unrestricted C6 open.
