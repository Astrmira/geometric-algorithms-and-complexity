# Exact artificial-ball obstruction: a finite packing of variance witnesses

Use the common shift table, threshold-filtered endpoint rosters and
fixed marker choices from [physical crowding](../c1-allshift-physical-crowding/README.md).
For a triple of target hit cells X,U,Y let x,y be the chosen
endpoint representatives and m the fixed external marker at U.
Permit **any** artificial 3D ball selecting x,y,m and at most B
other competitors at either endpoint level. No selected menu
membership, center/radius restriction, or incidence elsewhere is
imposed. Keep the ordinary selected-form payments too.

The integrated estimate for tests admitting R paid runs remains
exactly the same as in [physical crowding](../c1-allshift-physical-crowding/README.md):
replace H by max(H,B,1). Indeed at a fixed median U put these
geometric edges in one extra group and use the actual artificial
form, with ≤2B blockers on the endpoint classes. Random thinning
retains endpoints and removes these blockers as previously.
There is no need to include the target form in this artificial
witness. For a radius with a boundary tie, shrink slightly to
make exclusions strict, preserving all finitely many strict hits.
The earlier two artificial certificate types are special cases.

Consequently on the previous inverse grid, B=H_j, we still obtain
at least floor(R_j/2) disjoint bad triple spans on each residual
hard path and at every grid point. Here is an exact new
description of what **even arbitrary artificial balls** fail to
do in these spans.

## 1. Ball separation is precisely a variance comparison

Fix an arbitrary finite competitor subset C to be excluded,
excluding x,y themselves. Denote P={x,y,m}. Then there exists
a ball taking P strictly and missing all of C strictly if and
only if there do NOT exist convex combinations μ on P and ν
on C with the same physical barycenter p and
```
    Σ_{v∈C} ν_v ||v−p||² ≤ Σ_{u∈P} μ_u ||u−p||².
```
If C is empty the separating ball always exists. Necessity
follows by expanding squared distances at the shared barycenter:
the average interior power on C would be at least the strictly
positive average on P.

For sufficiency lift to R⁴ by v↦(v,||v||²). Let K_P be the
convex hull of P's lifts extended by a downward vertical ray,
and K_C the convex hull of C's lifts extended by an upward ray.
They intersect exactly when the displayed variance obstruction
exists: for a shared physical barycenter the lift height equals
physical squared norm plus variance, and the downward and upward
rays meet just when the C height is no greater. The difference
K_P−K_C is a compact polytope plus a downward ray, hence closed.
For example, a converging sequence of such differences must
have bounded ray coefficients because the polytope is bounded.
If zero is absent, the nearest difference point to zero
strictly separates zero from this closed convex difference.
Its separating functional has nonpositive last coefficient
because the difference contains unbounded downward rays. If
that coefficient is zero, perturb it slightly negative:
strict separation of the two **finite** lifted rosters survives.
Translate the threshold strictly between the two sides and
normalize to last coefficient −1, giving
2c·v+s−||v||². Its positivity on P implies the radius squared
s+||c||² is strictly positive. Thus the functional is a real
ball power exactly as needed.

Every obstruction has a witness supported on **at most four
competitors**. Keep the shared barycenter and minimize ν's
lift height among probability vectors on C with that
barycenter. A minimizer exists by compactness. At an extreme
minimizer the 4-row columns (1,v) for positive ν are
independent (else perturb in a dependence in both signs;
optimality makes the objective slope zero). Thus at most four
columns suffice. This is an exact rational linear feasibility
test when site coordinates are rational.

In fact one may choose a witness with **at most five sites
combined**, including the reference sites with nonzero μ
weights. Minimize the height difference of ν and μ jointly
under the two probability-sum equations and three barycenter
equations. The bounded feasible polytope has an extreme
minimizer of support at most five by the same dependence
argument for the five equality rows. The original target
necessarily separates x and y from all competitors, so every
witness gives m strictly positive μ weight, or else average
target powers at the shared center contradict the variance
ordering. After a strict trace-preserving perturbation into
affine general position, the combined support cannot contain
fewer than five: that would be an affine dependence on four
or fewer distinct nominally generic labels. The certificate
is then the unique oriented Radon circuit on five sites,
of type (reference, competitor) = (3,2), (2,3) or (1,4).
If also no five sites are cospherical, the height test is
strict (equivalently the sign of the corresponding lifted
circuit residual is nonzero). No general position assumption
is needed for the theorem or the exact linear test.

## 2. Deleting blockers is a two-budget transversal problem

Form the hypergraph on actual competitor representatives whose
edges are all size ≤4 supports admitting the obstruction in
§1. Colors are the two endpoint levels. The following are
equivalent:

* some artificial ball takes x,y,m and takes at most B other
  sites in each endpoint level;
* the hypergraph admits a transversal taking at most B sites
  of each color.

For the forward direction, delete the positive competitors
and shrink slightly so all remaining exclusions are strict;
every edge meets the deletion. Conversely delete the proposed
transversal. No variance obstruction can remain by the four-
site reduction, hence §1 gives a ball.

If no such artificial ball exists, take an inclusion-maximal
collection of pairwise disjoint witness supports. Their union
is a transversal. Therefore its cardinality in at least one
color exceeds B, and there are **at least ceil((B+1)/4)
disjoint variance witnesses**, each with ≤4 sites. In an
inverse triple all these sites are chosen representatives of
moderate nonflat competing cells missed by the target. They
are also distinct across the disjoint spans for any fixed
grid point, since those spans have different endpoint levels.
The comatching barycenter and weight vectors can vary per
witness; only the reference triangle is kept fixed in a span.

There is also an exact obstruction kernel comprising at most
Σ_{r=1}^4 r!(2B+1)^r witness edges: the original colored
transversal problem and the kernel have the same candidate
transversals of at most 2B total sites. For a uniform size-r
subfamily above r!(K−1)^r, there is a K-petal sunflower:
if fewer than K disjoint sets are greedily available, their
union of at most r(K−1) elements meets all sets, an element
is in more than (r−1)!(K−1)^(r−1) sets, and induction applies
after deleting it. Take K=2B+2 and omit one petal whenever an
oversize uniform subfamily is found. A set of size ≤2B hitting
the remaining K−1 petals must hit the core, hence also the
omitted edge. Iterate. This lemma requires neither an efficient
enumeration of all huge rosters nor any random or general-
position assumption.

Combined with the previous grid costs, the conditional inverse
is therefore not merely a supply of nearby outsiders. At each
disjoint unpaid span it forces a collection of disjoint exact
four-or-fewer-site blockers whose convex combinations beat
the endpoint-marker triangle at common barycenters. There is
no claim that this happens in arbitrary free C1 or that the
witnesses give a common cut across different paths or grids.

## 3. Tight finite real obstruction for every B

The geometric nonpayment can genuinely occur even with distinct
rational sites in general position. Put
x=(-1,0,0), y=(1,0,0), m=(0,1,0), and the actual middle hit
u=(0,-1,1/2). The target center (0,-1,0) and radius 3/2
include x,u,y and miss m. At x's level put B+1 competing
pairs z_j±w_j, with z_j near (0,3/4,0) in the open triangle
(x,y,m), and w_j small with nonzero transverse component.
Choose all positions so the target strictly misses the
pairs, and ||w_j||²<1−||z_j||². The latter is exactly the
triangle variance at z_j since x,y,m are all unit points.
Then any ball taking x,y,m strictly must take at least one
competitor of each pair: average the two pair powers and
use §1 or the common barycenter identity. Conversely a
through-sphere far enough along the positive normal,
expanded by a sufficiently small amount, takes exactly one
site from each pair and takes x,y,m. Thus the optimal
blocker count at the x level is exactly B+1 (none at y).

This can be a literal shift roster. At a=0 put levels
0,1,2 for x,u,y and use a target with both words zero.
Competitors at level 0 use distinct nonzero X; choose d
large enough. Put m at level 1 with the same vertical word
and flip just the last horizontal bit of u so m is in
its a+1-parent. Select no later tests. Geometric choices
above can be rational with no four sampled sites coplanar.
For four choices from different competitor pairs, or with
only one full pair, the individual singleton sites can move
in open three-dimensional neighborhoods, and a full pair's
line through its interior triangle midpoint can be tilted
freely to avoid coplanarity with two fixed anchors. The
midpoint can be chosen off the line of those two anchors.
For two complete pairs, their two lines through different
triangle midpoints can be made skew. The four fixed anchors
are already noncoplanar. Thus each of the finitely many
noncoplanarity determinants is a nonzero polynomial on the
open parameter neighborhood; avoid their zero sets and use
a rational point. This is a local sharp obstruction, not
a multi-scale lower-bound construction.
