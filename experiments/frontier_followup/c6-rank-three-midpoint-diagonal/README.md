# Two rank-three label families cannot carry a midpoint diagonal

Consider the strict sign test of y=c+jx in F_p for 0≤x<q≤p,
0≤j<b and arbitrary labels y and intercepts c. For a factorization
of real rank at most five write the query vectors in R⁵ and the site
forms L_{x,y} in its dual; scores are positive precisely at hits and
strictly negative elsewhere. Call a subset of labels on a fixed x
thin if its forms span dimension at most three.

**Theorem.** For odd prime p>7 and b≥15 there are at most **two**
columns whose full label sets are thin. For q→∞ even the sum over
columns of their *largest* thin-subset sizes is o(qp). There is no
order, conditioning, or symmetry hypothesis. Thus arbitrary circular
orders are covered. For affine halfspaces in R⁴ this applies to
coplanar subsets of a column by homogeneous lifting; for 3D balls
it includes subsets on a common circle or line by paraboloid lifting.
Finite affine thresholds can be made strict without changing the
selected sets. No exclusion of unrestricted nonplanar C6 follows.

## Local obstruction, independent of arithmetic

Suppose there are 8×8 query vectors v_ij. Eight row forms and eight
column forms isolate their respective rows and columns by strict signs.
A further linear form is positive just on the diagonal, strictly
negative off it. The two groups of eight forms cannot both have
span dimension ≤3 in the dual of R⁵.

Indeed write U,V for these spans. Restricting a query to U gives a
point in U*. For each row form the convex hull of the eight points
in its row has the same strict row label signs at every point.
**Any three representatives from distinct row hulls are linearly
independent.** A nontrivial dependence with coefficients of one
sign contradicts evaluation on a spare row form. For mixed signs
isolate a singleton side by its row form, again a contradiction.
The same holds for columns. Consequently dim U=dim V=3.

Choose a nonzero H in their intersection. At most two row hulls
meet H=0, since three representatives there would be dependent.
The same holds for columns. Drop these at most two bad row indices
and their matching diagonal columns, retaining six indices if more
survive. Every remaining row has strict constant H-sign, and these
signs agree by looking at one original good column (even if it was
dropped). Change sign to make H positive and divide each retained
query by its H-value.

For any F in U not proportional to H, the six intervals I_i
spanned by its normalized values in each row have depth ≤2.
Indeed a value u shared by three intervals gives three representatives
in the kernel of F−uH by convex combination, impossible by the same
independence (normalization preserves the strict signs). Similarly
for any G in V not proportional to H and its column intervals J_j.

There cannot be another common independent form K. Its six row
intervals have a disjoint pair, since pairwise intersection on the
line implies a common point. Every column interval for K must meet
both intervals at the corresponding grid entries, so all six column
intervals cover the gap, contradicting depth. Hence U+V has dimension
five, and the diagonal test is F+G with F in U and G in V.

If one term is proportional to H it is constant after normalization.
The other must then be nonconstant, with every interval straddling
the same threshold, impossible. Otherwise let r be the second-largest
of the six row minima of F, counting ties. Two rows have minima ≥r.
In every column one such row is off the diagonal. Negativity there
gives min J_j<−r for every j. Thus **at most two** columns have
max J_j>−r, by depth. On all other matching diagonal positions
positivity requires max I_i>r. Of those rows at most two contain r,
and at most one has min I_i>r by choice of r. This accounts for
at most 2+2+1=5 indices, a contradiction. This argument allows the
values of both summands to vary within their intervals.

## Embedding

For x₀,x₀+h,x₀+2h in the column interval with h positive,
choose the following two lists at the endpoints and the intervening
queries (0≤i,j<8). Each list has eight distinct labels modulo p:

    A_i=y₀+2hi,  B_j=y₀+2h(14−j),  slope=14−i−j,
    intercept=A_i−x₀·slope.

The midpoint label is y₀+h(14+i−j), equal to y₀+14h precisely
on the diagonal. This supplies the local obstruction whenever the
two lists are thin; the midpoint requires **no** thinness. Two
full thin columns of the same parity therefore already contradict it.

Finally choose one largest thin subset per column. If their union
had density bounded below, it would contain a translated positive
integer dilate of the fixed pattern

    {(0,2i),(2,2(14−i)): 0≤i<8}.

This follows by multidimensional Szemerédi, applied on a dense
square of growing side: partition the p labels into intervals of
length q and possibly a remainder covered by a final overlapping
length-q interval, so total area is at most twice the original.
For the density theorem see the [density Hales–Jewett
paper](https://annals.math.princeton.edu/2012/175-3/p06).
The pattern gives exactly the forbidden two lists.

Run python3 check.py. It checks the finite menu identities and
exhausts the rank-of-minimum case split in the interval argument.
The proof of the dimension and density statements is above.
