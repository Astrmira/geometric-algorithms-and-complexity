# An intrinsic second-moment threshold for power-separated 3D balls

There is a version of [paired projections](paired-projections.md)
directly in physical ℝ³, **without bounding the centers, radii or the
norms of the linear score coefficients**. The margin here is in units
of squared distance, not signed Euclidean distance to the boundary.
Use N original labels x_i and a family of open balls with

    |r_B² − ‖x_i−c_B‖²| ≥ η > 0      for every B and i.

Let τ be the minimum number of labels hitting all the traces of size at
least N/R, R≥2. Fix q>0 and write

    V_q = inf_a (Σ_i ‖x_i−a‖^q / N)^(1/q).

Then

    τ ≤ C_q min{ N, R log(2R), R log(2+V_q²/η) }.                     (1)

For instance at q=2 the squared numerator inside the ratio is precisely
the ordinary total variance about the centroid. This condition concerns
the **original 3D data**, not a normalized Veronese singular value. It
also works with a single witness per trace, so the power separation
may be a gap certificate for the same signs. A gap at least 2η between
the squared distance of the nearest miss and the farthest hit suffices:
put the squared radius at their midpoint. Trivial all-hit or no-hit
traces need no such certificate.

## Proof

On a group with ‖x_i−a‖≤D translate a to zero, translating all centers
as well. In the scores

    (r_B²−‖c_B‖²) + 2 c_B·x − ‖x‖²

only the coefficient of the graph height ‖x‖² matters for the
approximation, and it is exactly −1. The height is 2D-Lipschitz on
the closed D-ball. Use boxes of diameter at most η/(16D) and on each
box pair interpolate both representative heights by a single affine
function with gradient norm ≤2D, as in paired-projections §2. Zero
diameter takes one label. The approximation error in **power** is
at most η/4 even for arbitrarily large centers. Thus all restricted
co-occurrence graphs are sparse with factor O((2+D²/η)³), and the
four-dimensional graph lift gives VC dimension at most five. By
paired-projections §1, the cost on n such labels with arbitrary
absolute threshold b>0 is O((n/b) log(2+D²/η)).

Choose a minimizing center for V_q (continuity and coercivity), then
split at radii 2^j max{√η,V_q} for j≥0. Use the geometric threshold
shares of paired-projections §4. The log cost in shell j is bounded
by C[log(2+V_q²/η)+j], proving (1). For q=2 the usual variance identity
establishes the stated minimizing center.

## Sharp uniform threshold, and a distinction from bounded normals

For 0<η≤1 and positive finite budgets V_q≤b(η), the worst order at R,
taking the supremum over margins, is Θ(R) when b(η)/√η is bounded
**on the whole domain**, and Θ(R log R) otherwise. Boundedness only
near zero suffices if budgets are also bounded away from zero margins.
In particular for fixed K>0 and b(η)=Kη^p, p>0, the transition is
exactly p=1/2 for every q>0.

Indeed given R, take a finite strict hard 3D ball table at R, e.g.
the full-log lift in [rank-staircase §6](rank-staircase.md). It has
some positive minimum power margin η₀ and finite V_q=W. If the
budget ratio is unbounded, choose η with b(η)/√η≥W/√η₀ and dilate
the sites, centers and radii by √(η/η₀). This gives the very same
traces and exactly the required units. This scaling argument does
not provide a tight quantitative lower bound at every prescribed
ratio. Matching the unrestricted upper uses ordinary VC theory.

For a linear lower bound at **any** fixed positive η and arbitrarily
small positive budget, take ⌊R⌋ distinct sites x_j=s u_j on a circle
with unit directions u_j and 0<s≤b(η). To isolate j use center L u_j
and squared radius (L−s)²+η. Its power at j is η, and elsewhere is

    η − 2 L s (1−u_i·u_j) ≤ −η

for sufficiently large finite L. The threshold is at most one.
This explains the absence of a sublinear regime here: unlike bounded
spherical normals, these power tests allow arbitrary magnification
of tiny tangential differences. There is no claim for logarithmic
coordinate bit length.

Run `python3 -B power_margin.py | diff -u POWER-MARGIN-CHECK.txt -`
for exact checks of the physical units and the large-center example.
