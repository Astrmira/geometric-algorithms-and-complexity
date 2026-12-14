# The entire seven-hole order type is blocked

Take the labelled integer configuration in `check.py`, the same
seven-hole candidate as in the preceding construction. No 16 sites
with this labelled affine order type (or the opposite orientation,
or after relabelling) have $\tau_3=12$. No in-sphere signs need
be fixed. The conclusion includes all invertible affine changes,
and even all distinct-site limits of these order-type realizations.

More generally, no collection of triples that are strict positives
against all other sites under tests $a\cdot x+c-f(x)$ with a **shared**
function $f$ can cover all five-sets on this order type. This
includes arbitrary fixed positive definite metrics or a common
site-weight lift, not independently varied ellipsoid shapes.

For disjoint triples $T,U$ admitting such tests, subtract their
scores. This strict affine separator of $T$ and $U$ implies their
convex hulls are disjoint. Open ball traces can be made strict by
shrinking a little. If $\tau_3=12$, every five-set must contain
some full triple trace: a ball avoiding the remaining eleven must
capture at least three among the five, and generic ordering followed
by shrinking suffices. Conversely, to rule out 12 it suffices to
rule out this positive covering property. At a distinct-site limit
one could keep finitely many strict ball witnesses alive on nearby
samples, so these too are excluded.

Use one Boolean variable per unordered triple, in lexicographic
order starting at one. For every five-set demand at least one of
its ten triples. For disjoint $T,U$ add a binary negative clause
if an edge of either pierces the other's triangle. The test for
segment $ij$ piercing $abc$ is that $i,j$ are on opposite sides
of the triangle plane and the three tetrahedral signs
$[ijab],[ijbc],[ijca]$ agree: intersect the line with the plane,
where the latter three determinants are proportional to the signed
barycentric coordinates, by affine linearity. Thus only signs
of ordinary spatial four-point determinants matter.

Run `python3 -B check.py` without optimization. It reconstructs
the 4,368 covering clauses and 17,886 distinct conflicts in exact
integer arithmetic and checks each clause of `conflict.rup` by
reverse unit propagation: negate all its literals and derive a
contradiction from earlier clauses. Finally it derives the empty
clause. The search solver (Glucose4) is unnecessary for verification.
This is a scoped impossibility, not a statement for arbitrary
order types, and does not prove the minimum possible number of holes.
