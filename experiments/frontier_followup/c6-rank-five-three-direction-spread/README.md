# A necessary three-direction spread for arbitrary rank-five menu realizations

Let v_ij, 0≤i,j<N, be query vectors in R⁵. The **row depth** of a
nonzero linear form H is the number of rows on which the closed
interval of its values contains zero. This includes boundary contact.
Define column depth similarly. Suppose some linear test is strictly
positive precisely on the diagonal and strictly negative elsewhere.

**Claim.** Put D=floor((N−2)/3), N≥5. For at least one side
(rows or columns), every three-dimensional subspace of the dual
contains a nonzero test of depth ≥D+1=ceil((N−1)/3) on that side.
In particular that same side has three mutually orthogonal such
unit tests for *any* prescribed inner product: each orthogonal
complement after choosing at most two tests still contains a
three-space. No planar, ordering or symmetry assumption is required.

Suppose instead three-spaces U,V have all their nonzero tests
of row and column depth ≤D respectively. Take nonzero H in their
intersection. Drop ≤D rows with H touching zero, and drop the
matching column indices. All surviving rows have strict constant
H-sign, and these signs agree by looking at any good column of the
original grid. Flip H if necessary and rescale the retained entries
by 1/H(v_ij), leaving m≥N−D≥2D+2 indices.

For any F in U independent of H, the intervals I_i spanning its
normalized entries per row have overlap depth ≤D: a common u
would make F−uH touch zero on all these rows. Likewise for G in
V independent of H and column intervals J_j. No second independent
test K can belong to both spaces. Its row intervals would contain
some disjoint pair by interval Helly since m>D. All column intervals
would cover the gap between them. Thus U+V is five-dimensional,
so the diagonal test equals F+G with F in U and G in V.
If either summand is constant after normalization because proportional
to H, the other would have to be nonconstant, with all intervals
containing the negated constant, impossible.

Take r the second-largest of the m row minima of F counting ties.
In every column an off-diagonal position has F≥r. Thus all min J_j
are below −r, so at most D columns have max J_j>−r. All other
indices have max I_i>r by diagonal positivity. At most D rows
straddle r and at most one starts above it. This gives m≤2D+1,
a contradiction.

## Meaning for C6

On the affine menu y=c+jx mod p let q≤p, p an odd prime,
N=min(p,floor((b+1)/2))≥5. For *any* two columns of the same
parity x₀,x₀+2h, h>0, and any y₀, use the grid

    slope s=2N−2−i−j,  intercept c=y₀+2hi−x₀s.

The x₀ label depends just on i and the x₀+2h label just on j;
both lists are injective. At x₀+h the label y₀+h(2N−2) hits
precisely i=j. Thus the spread theorem applies to these actual queries.
It also applies to full classes (all queries reading the same
label on that column), since adding queries does not decrease
depth. At most two columns admit even one three-feature subspace
with all nonzero tests of full-class depth ≤D. Equivalently all
other columns have the stated three orthogonal witnesses across
distinct label classes per test. The label sets need not coincide
between tests. The above-grid version has the stronger localization
inside each pair and each translate; its witnesses may depend on
both. In a three-feature projection a test corresponds to a plane
through zero meeting the projected convex hulls of ≥D+1 classes.

This obstruction concerns **every** real rank-five factorization,
including lifted ball queries. It does not rule out systems with many
such contacts, and is not a proof that the unrestricted menu fails.
The grid statement uses only the diagonal sign test. The reason it
is informative is that its row and column groups also have their own
individual isolating tests in the incidence problem.

Run python3 check.py for the finite capacity arithmetic, full grid
incidence and an explicit control where the spread is attained in
all N classes in one direction family. These are not realization
claims for the entire menu.
