# C7: exactly 516 of the 621 prescribed traces on the full endpoint layout

Keep the **same 135 rational sites** of the [full endpoint construction](../c7-all-324-endpoint/README.md), all three masks 70. Its 324 endpoint traces survive unchanged. Among the other 297 prescribed triples **exactly 192** can be cut out by strict Euclidean three-dimensional balls. Thus this one configuration realizes **516/621** designated triples. The remaining 105 are impossible **on these fixed coordinates**, even for arbitrary centers/radii. Nothing here excludes another layout with more traces or all 621.

| Layers (zero-based) | Realized | Prescribed |
|---|---:|---:|
| 012 | 9 | 27 |
| 013 | 54 | 54 |
| 014 | 108 | 108 |
| 023 | 38 | 54 |
| 024 | 108 | 108 |
| 034 | 108 | 108 |
| 123 | 0 | 27 |
| 124 | 19 | 54 |
| 134 | 54 | 54 |
| 234 | 18 | 27 |

The literal word equality construction enumerates all interior words twice,
varying the two exterior match bits independently. At each matching layer h
take the first h interior letters from the first word and the remaining
three−h letters from the second. Keep exactly-three-layer outputs and
deduplicate their labeled site triples. This independently reconstructs
all 621 labels. For every extra positive ball the checker returns a
rational center and verifies directly that max of its three squared
distances is less than min of its 132 outside squared distances.
The midpoint of these two numbers is a strictly positive squared radius.
Together with the inherited endpoint replay this is 69,660 exact site
checks. The selected endpoints are not required to be equidistant, and
no common projection, spherical centers, or restricted radii are imposed.

## Complete strict feasibility decision on these fixed sites

For every chosen point q and nonchosen point p, the exact criterion is
`||p||²−||q||²−2(p−q)·C > 0`. A `segment` failure is already certified
when an excluded point lies strictly between two included sites. Otherwise
write each criterion in the integer coordinate scale as
`h(X,Y)+gamma*Z>0`. Intersect the necessary closed two-dimensional
polygon with all inequalities having gamma zero. A positive gamma supplies
a strict lower bound on Z, a negative gamma an upper bound. For a lower
plane (a,p), p>0, and an upper plane (b,q), q<0, the necessary
projected strict cut is `p*b−q*a>0`. Conversely if every such pair is
strict and the zero-gamma inequalities are strict, a feasible height is
any point in the open interval between the extrema. A one-sided interval
uses a rational height strictly inside that side.

The start polygon does **not** exclude otherwise feasible centers:
with a selected layer-0 or layer-4 endpoint we may impose its nearest
same-line endpoint bisector bounds (every other endpoint on that line
is excluded). The other coordinate limits come from a general rational
linear-program bound. Let M bound absolute integer coefficients and
constants, including 1. If the strict linear inequalities are feasible,
append a common slack δ in [0,1], replace strict by weak inequalities
with right side δ, and append a harmless variable t≥|C_i|. The resulting
five-variable polyhedron is pointed; maximizing δ attains a positive
optimum at a vertex. Five independent integer equations then give each
center coordinate absolute value ≤5! M^5 by Cramer's rule. Hence the
initial cube with that bound contains a strictly feasible center whenever
any center exists. The code uses M=8 Pmax²+1 for largest absolute point
coordinate Pmax, sufficient for the pairwise affine differences.

The complete clipper enumerates all projected lower/upper pairs. The
separate accelerated clipper generates only the pair from the maximum
lower and minimum upper bound at the average of the current polygon's
rational vertices. A violated pair is a valid necessary halfplane.
If the closed polygon is empty the target is impossible. If some
strict inequality has zero at the average and is weakly satisfied by
all current vertices, it vanishes throughout their convex hull, also
proving impossibility. Otherwise every nontrivial proposed cut removes
the average, and decisions repeat until exact feasibility or impossibility
is proved. No floating computation or tolerance is used. The two
clippers agree on **every label**, not only aggregate counts: 27 negatives
have a segment obstruction, 51 fail the height-independent projection,
and 27 fail a necessary height cut. These counts are for the specified
full-324 mask-70 configuration only.

## Reproduce

The exact source argument is the upstream `c7-all-324-endpoint/verify.cjs`
with SHA-256 `bd56dd20735d6bba7b9bcf5e373aa0872fbfc099512672f35205dfcedddfbfba`.
Its complete endpoint checks first run in the same lexical scope as the
new audit, which reads (and never modifies) its coordinates.

```text
node check-fast.cjs ../c7-all-324-endpoint/verify.cjs | diff - FAST.jsonl
node check.cjs ../c7-all-324-endpoint/verify.cjs | node compare.cjs
```

The second check is slower and does literal Fourier-projection elimination;
it verifies identical successful triples and the same failure set, with
independently recovered exact centers. The receipt carries labeled
coordinates for rational ball centers in the integer source coordinate
frame, not a claim that all triples in the designated combinatorial
hypergraph are realizable on another point set.
