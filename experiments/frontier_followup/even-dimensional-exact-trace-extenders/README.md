# Even-dimensional exact-trace extenders: at most one

Let \(k\ge1\), set \(d=2k\), and fix a core \(B\) of \(2k+2\) sites in a finite set in \(\mathbb R^d\). A complete extender is a site \(x\notin B\) such that every \(A\cup\{x\}\), \(|A|=k+1\), \(A\subset B\), is the exact trace of a bounded open ball on the full set. There is **at most one** complete extender. This upper bound is attained for every even \(d\ge4\). We make no attainment claim in dimension two.

The result uses the same empty-cap definition as [the odd-dimensional two-extender theorem](../odd-dimensional-exact-trace-extenders/README.md), but here the core has two more sites than the ambient dimension rather than one. Both proofs tolerate degenerate inputs via the strict witness argument.

## The upper bound

Suppose there are two complete extenders \(x,y\). Preserve the strict signs of all witness balls by a sufficiently small simultaneous perturbation, so the sites are in affine general position. (To get strict exclusions before perturbing, shrink every witness a little.) Disjoint exact traces have disjoint convex hulls: subtract the two squared-distance ball scores to obtain a strict affine separator.

Consider the straight complete \(k\)-skeleton on the \(2k+3\) sites \(B\cup\{x\}\). Any disjoint \((k+1)\)-subsets of it can be enlarged to disjoint exact traces:

* If both are in \(B\), append \(x\) to one and \(y\) to the other.
* If one contains \(x\), append to it the only core site unused by the two subsets, and append \(y\) to the other.

Thus all pairs of disjoint \(k\)-simplices have disjoint hulls. This contradicts the linear van Kampen–Flores theorem, whose short linear argument in this case is as follows. The augmented columns \((p_i,1)\) of \(2k+3\) points in \(\mathbb R^{2k}\) have a two-dimensional nullspace by general position. On its unit circle no point can have two zero coordinates, because every \(2k+1\) augmented columns are independent. Nor can a coordinate vanish on the entire nullspace (the remaining \(2k+2\) columns have nullity one). As a dependence moves continuously to its antipode, the number of positive coordinates away from zeros changes from \(m\) to \(2k+3-m\). At some simple crossing it moves between \(k+1\) and \(k+2\). At that crossing the dependence has exactly \(k+1\) positive and \(k+1\) negative entries. Normalizing both sides gives a common convex combination of disjoint \(k\)-simplices, as required.

## Attainment for \(k\ge2\)

Take the orthogonal direct sum of a line and \(\mathbb R^{2k-1}\). Put the two points of the unit zero-sphere on the line and a regular \(2k\)-vertex simplex of unit circumradius in the orthogonal subspace, both centered at zero. This is the core. Put \(x=0\).

Given a balanced subset \(A\) of \(k+1\) core vertices, prescribe signed scores on the two line vertices, positive for points in \(A\) and negative otherwise. The large simplex must contain both a selected and an excluded vertex, because both \(A\) and its complement have \(k+1>2\) sites. Choose its scores with those prescribed signs and with average equal to the average of the two line scores; one can freely obtain any average by increasing a positive or a negative magnitude. Equal group averages are exactly the condition for the scores to be the values of a single affine functional \(g\): assign this average to the origin, and fit the independent centered linear slopes in the two orthogonal subspaces.

The common sphere contains every core vertex on its boundary. The ball score \(1-\|p\|^2+\epsilon g(p)\), with positive sufficiently small \(\epsilon\), makes precisely \(A\cup\{x\}\) positive because it has the prescribed strict signs on the core and positive value at zero. It describes a bounded nonempty ball by completing the square. This proves exact sharpness, without relying on a degenerate tie or a perturbation that changes the installed roster.

Run python -B check.py to replay the affine-score construction for several dimensions using rational arithmetic; the upper proof is independent of that finite check.
