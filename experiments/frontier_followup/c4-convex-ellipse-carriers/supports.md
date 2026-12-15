# Two extensions: support complexity and the axis-flat exception

Notation, boundary conventions and proof dependencies are as in the
[main note](README.md). In particular n is the size of the **selectable**
side and R≥2. These statements concern axis-parallel ellipses.

## 1. Number of support components

For positive integer L, consider first the point side on at most L
arbitrary convex boundaries. With aspect ratios in [1/c,c], c>1,
the worst dual optimum is, uniformly,

    Θ( R [ ln(2+α(R)) + ln min{L,c,R} ] ).                        (1)

With **unrestricted** aspects but points on at most L horizontal lines,
both primal and dual optima have worst-case order

    Θ( R [ 1 + ln min{L,R} ] ).                                  (2)

By symmetry vertical lines work too. Horizontal lines may be selected
to suit the construction. For finite witnesses replace each line with
a sufficiently long flat side of a rectangle when applying (1).
We do not claim (2) for unions of lines in arbitrary directions or
the same dependence on L for primal nets on arbitrary convex boundaries.

**Dual upper bounds.** In the main note, §2, the shallow count for m
labels at fixed depth bound K becomes O_K(L m a(m)) by summing over
the L supports. For lines this improves to O(Lm) even without a depth
bound: split at at most 2m endpoints per line, including both endpoints
and intervening gaps. Thus in each layer the packing bound gains a
factor L, with a(m) removed for lines. The number of independent
global repair rounds gains O(ln L), giving respectively

    O(R [ln(2+α(R))+ln L])       and       O(R [1+ln L]).

Take the smaller of these and the usual bounded-VC upper in the
respective cases. In the first case also take the upper for the
unrestricted point side from [Note 130](../../../notes/130_uniform_dual_ellipse_aspect_bound.md),
O(R [ln(2+α(R))+ln c]). This gives both claimed orders from above
for the dual. At c=1 use the separate disk result O(R); the positive-
width assumption matters.

**Primal upper on horizontal lines.** Let P have n points and
k≤|E∩P|<2k in a fixed nonempty layer. Put W=n/k. For each trace choose
one realizing ellipse. Its intersection with **every horizontal line**
is an interval symmetric about the same horizontal coordinate h, or
empty. This is a condition on the whole range, not just each component
being an interval.

Partition possible h into O(W) consecutive cells. First place distinct
x values with multiplicity >k in their own singleton cells. In each
remaining gap group consecutive x values greedily with total count
≤k. Within a gap, consecutive groups have combined mass >k, so the
total number is O(W), including the cost of starting a group in each
gap. Extend to a partition of the real line, keeping heavy singletons
intact (empty cells between adjacent heavy singletons and outside the
extremes may be added). A single x value occurs at most L times.

For h in one cell all members of a trace in this layer belong to the
following fixed candidate set:

* all points whose x lies in the cell, at most max{k,L};
* on each line the nearest 2k points to either side of the cell,
  taking all if fewer are present.

Indeed a trace reaching farther on one side of h would contain all
intermediate points of that same line and exceed its size cap. The
candidate set has size at most 5kL. No lower bound on row spacing,
in-cell distances or number of points per line is involved.

Take a maximal family of layer traces with pair intersections <k/4.
In each cell its traces have pairwise symmetric differences ≥k and
lie on a ground set of size ≤5kL. Thus there are at most L^O(1)
(up to an absolute factor) in that cell. Here is a direct bounded-VC
argument: if there are p≥2 traces, O(L ln p) iid draws on that set
distinguish every pair with positive probability by a union bound.
The affine lift to four dimensions gives p≤C(L ln p)^v for an
absolute v≥1, hence p≤C' L^(2v) using ln p=O_v(p^(1/(2v))).
The total packing size is O(W L^(2v)). As in §2 of the main note,
each representative handles all traces meeting ≥1/8 of its size,
so O(1+ln L) global rounds of O(W) random points each leave O(W)
expected local repairs of constant size. Sum over k=ceil(n/R), doubled
up to n, and take the minimum with the VC bound O(R(1+ln R)).
This proves the primal upper of (2).

**Lower bounds.** The first summand of (1) is Theorem A of the main
note. For the second use [Note 130, §4](../../../notes/130_uniform_dual_ellipse_aspect_bound.md)
with grid size Q=2^d≤min{L,c^(1/3)/2,R}, taking the largest such power.
There are Q rows of query points, aspect ratios in [Q^(−3),Q³],
and M=Q(d+3)/4 input ellipses. Any selection of fewer than M/2 misses
a point of depth >M/Q. Place floor(R/Q) copies **only by horizontal
translation**, far enough that no copy's ellipses reach another
copy's points. The number of rows stays Q and the total depth threshold
is at most M/Q. The net must pay M/2 per copy, or Ω(R(1+d)).
If no Q≥2 fits, the desired second term is O(R).
With unrestricted ratios the same proof using Q≤min{L,R} gives the
dual lower of (2).

For the primal lower use instead the **point labels** of
[Note 36x, §§2–5](../../../notes/36x_multiscale_triangle_packing.md).
With Q=2^d, each label's ordinate Y² is determined by its level i
and its vertical block. There are at most Σ_{i=0}^d 2^i < 2Q
ordinates. The same M/2 cost holds for strict threshold M/Q.
Take the largest power Q≤min{L/2,R}, and replicate by horizontal
translations as before. This yields (2). Bounded parameter cases in
both orientations follow from ceil(R)−1 separated witnesses on one
line with one private small disk each. The dyadic proofs preserve a
strict heavier-than-threshold witness in each underselected component.

## 2. Axis-flat contact is necessary to exceed the convex-boundary orders

Let γ=(x,y) be a fixed compact regular smooth arc (on an open
neighborhood of a compact parameter interval I). Assume that, at
every t∈I, **each coordinate** has some nonzero positive-order
derivative there. Equivalently there is no infinite-order tangency
to a horizontal or vertical line. Then even for unrestricted aspect
ratios the support has

    primal O_γ(R a(R)),         dual O_γ(R ln(2+α(R))).             (3)

There is no curvature or convexity assumption. Infinite-order contact
with an oblique line is allowed. The orders are attained by the fixed
hard arc in §5 of the main note. Constants in (3) need not be uniform
over arcs.

**Compact charts.** Use the compact unit coefficient set for

    Q_w(z,u)=A z²+B u²+C z+D u+E,       A,B≥0,

allowing degenerate limits. Consider (w,t) in its product with I.
If some derivative of Q_w∘γ, including order zero, is nonzero there,
take a product neighborhood on which that derivative is nonzero.
Each nearby actual ellipse then has a uniformly bounded number of
boundary zeros on the parameter interval of this chart by Rolle.

If all derivatives vanish, the spatial gradient is nonzero. Indeed,
with zero gradient and zero value the expression would equal
A(z−x(t))²+B(u−y(t))². A=B=0 contradicts normalization, and
the first nonzero positive-order Taylor terms in the coordinates
with positive coefficients give a nonzero leading square or sum
of squares. This uses the axis-contact hypothesis precisely here.

Swap coordinates and reflect if needed to make the u derivative
positive at the contact point. In a small closed rectangle around
the point and for all coefficients in a neighborhood, that derivative
is strictly positive, and the value is negative on the bottom side
and positive on the top. First choose the vertical extent using the
derivative, then choose the horizontal extent and coefficient
neighborhood by continuity. Shrink the parameter interval so the
arc lies inside that rectangle. Hence the ellipse tests there have
the form u<f_i(z) with continuous graphs defined over the whole
horizontal extent. For actual ellipses these are the upper branches;
they share a common interior point on the bottom side. We may
strictify the finite memberships before taking the finite chart
assignment, or perturb a finite family inside its open neighborhoods.

**Primal in a graph chart.** For each copy layer of
[Note 38jr, §5](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md),
order all points by z. For each ellipse mark its members on the
more populous side of its horizontal center h_i, using z≥h_i or
z≤h_i. This is an interval restriction with at least k/2 marks.
Split the columns into those two groups. For the right-side group
five alternating exclusive marks of two columns would force their
upper graphs to cross four times. Indeed the differences have
alternating strict signs at the five points; there can be no tie
in z between adjacent opposite signs. All four crossings have
z≥min(h_i,h_j), hence lie in the closed upper right quadrant of
the ellipse with smaller horizontal center. This is impossible:
on its boundary parametrize by eccentric angle θ. Substitution
into the other equation gives

    a+b cos θ+c sin θ+d cos(2θ)=0.

If d=0 there are at most two intersections unless the equations
coincide, incompatible with strict differences. Otherwise multiply
by exp(2iθ) to obtain a quartic in exp(iθ) whose leading and constant
coefficients both equal d/2. The product of four roots is 1, whereas
four distinct angles in [0,π/2] have sum strictly between 0 and
2π. The left-side group follows by reflection. This is the quadrant
argument of [Note 38js, §3](../../../notes/38js_sharp_primal_strong_nets_in_fixed_ellipse_buckets.md)
without any common scale requirement. The sum of group union sizes
is at most twice the layer size. Thus Theorem 2 of Note 38jr applies
with D₀=2,D₁=0, proving the local primal bound. The local dual bound
follows from the **common-interior-point** case of
[Note 38jo, §4](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md),
whose upper bound is independent of the aspect span.

**Global assembly.** Take a finite product subcover of size J.
For the primal side choose a preimage of each point. Some chart
containing a heavy query's normalized coefficients has at least
n/(JR) hits in its parameter interval. Buy the indicated net in
each chart at relative threshold 1/(JR), restricted to its own
points and ellipses. For the dual, some chart containing any given
deep point's parameter has at least n/(JR) covering labels whose
coefficients are in that chart. Use that relative threshold on the
chart's own labels. At finite-zero charts the interval proof of
§3 of the main note applies in both orientations. Union across J;
as J is fixed, a(JR)=O_J(a(R)). This proves (3).

## 3. A single axis-flat endpoint restores the unrestricted plane

For every nonquasianalytic M of the main note, use its **same**
positive oscillatory perturbation F from §4. The fixed regular graph

    γ₀(s)=(s,F(s)),          0≤s≤s₀,

is analytic off zero, has a horizontal infinite-order contact at zero
and lies strictly above its tangent for s>0. Every individual nonzero
polynomial has only finitely many zeros on this graph: remove the
maximal power of the variable y from it, leaving a nonzero polynomial
on the x-axis; the remaining restriction has the same first nonzero
Taylor term as on that axis. The rest is compactness and analyticity
away from zero. In particular no other point can have infinite-order
axis-line contact.

**Every finite planar point versus axis-parallel ellipse table occurs
on each initial subarc.** On a finite table strictify all comparisons
and perturb to distinct abscissae. Apply separate positive affine
coordinate changes placing the abscissae in (1,2) and all ordinates
y_i≥1. Choose disjoint small intervals I_i about x_i in (1,2) such
that moving x_i anywhere in I_i preserves all signs. By the phase
argument of §5 in the main note, for all small t>0 there are s_i∈t I_i
satisfying F(s_i)=G(t)² y_i simultaneously. Use the common planar
map (x,y)↦(tx,G(t)² y) on all ellipses. These images are still
axis-parallel ellipses and all the desired point tests hold exactly.
The relative aspect stretch is **not** bounded below across t.

Consequently the worst primal and dual optima on this one graph equal
their respective unrestricted planar worst optima at **each R**, not
just in order. Indeed any finite planar source on the primal side has
only finitely many point traces, and on the dual side only finitely
many realized label patterns. Transfer one witness of each. Additional
traces on the graph cannot lower the cost, and restriction to a graph
cannot raise the planar supremum. For the dual, distinct input labels
remain distinct by strict perturbations as needed. Thus both orders
are Θ(R ln R) by Note 36x and Note 130 with growing aspect range and
the ordinary VC upper. The conclusion even holds on every initial
subarc. Interchanging the axes gives the vertical version.

This is a sharp *class* separation, not a criterion that every arc
with an axis-flat point is hard. A straight segment is still linear.
The argument transfers finite tables, not a single common sample
simultaneously extremal across all thresholds.

## Independent finite controls

Run `python3 -B check_supports.py | diff -u CHECK_SUPPORTS.txt -`.
The integer controls test the center cells (including overloaded
singletons and empty gaps), actual monotone implicit conic charts
with two-sided interval marking, and the dyadic labels, row counts
and dual ellipse memberships through depth six. They do not replace
the cited asymptotic incidence, net, or regularity arguments.
