# Crossing four midpoint labels and a one-query gap on three full columns

For p=5 consider the affine menu y=c+jx mod 5, x=0,1,2, with
all endpoint labels. There are two different integer 3D layouts:

* **four.txt**: midpoint labels 0,1,3,4. All **25/25** queries use
  literal strict balls, including 20 distinct three-site hits.
  A constant translation of field labels gives any four markers.
* **columns.txt**: all 15 sites on three full columns. **24/25**
  queries, all except (c,j)=(0,4), use strict balls. In particular
  every query with 0≤j<4 is covered, with no missing label.
  On this very layout the omitted query is provably impossible,
  even allowing arbitrary real centers and radii. This is not an
  upper bound on other layouts.

These are strict inclusions, not equal-radius or exact boundary
incidences. Both genuinely leave the cyclic order setting. Distinct
triple hits intersect in at most one label, since two column values
fix an affine function. Each would consume a distinct adjacency if
it were the union of ≤2 circular arcs. But 20>14 and 24>15.
Thus no single circular order works for either layout. In particular
points all on (t,t²,t³) cannot suffice, since a ball residual on
the curve has positive fourth derivative and hence ≤4 real roots.

## Replay

In each file the first 14 or 15 lines are x y X Y Z with (x,y)
the field label and (X,Y,Z) the actual integer site. The remaining
lines are c j Cx Cy Cz R2, with R2 an integer **squared** radius.
For the missed test in columns.txt, if a is a requested site and
b an outsider, a ball would give

    2 C·(b−a) < ||b||²−||a||².

The positive combination of four such inequalities in check.py
has left side zero and right side −1068365431334096.
This obstruction survives arbitrary redesign of that ball, but
not necessarily a change to the sites.

Run python3 check.py; no dependencies. The search used stochastic
changes of free 3D coordinates with a score counting feasible
center systems, then center optimization and integer rounding.
The receipt checks all signs directly and does not depend on
floating-point decisions. Neither finite result asserts an
asymptotic construction.
