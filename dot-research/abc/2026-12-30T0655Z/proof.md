# A4 the small-value origin-exclusion threshold is sharp in every dimension

## Statement and relation to the navigation problem

The small-value theorem in the main manuscript, Chapter 17 ([17-depth.tex, G21](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/paper/geometric-transversals/chapters/17-depth.tex)), proves that \(W<d/(d-1)\) entails both the integer bound \(K\le d\) and exclusion of the origin from the convex hull of *all* inverted physical sites. The following family shows that the latter strict threshold cannot be increased in any dimension \(d\ge2\): there are \(2d+1\) distinct rational non-source sites whose inverted inventory contains a full-dimensional simplex with origin strictly inside, whose fractional optimum equals \(W=d/(d-1)\), and whose integer optimum is \(K=2\).

This does **not** show sharpness of the integer bound \(K\le d\). Nor does it concern the convex hull of the positive-weight support of an optimal LP: in our construction optimal support for \(d\ge3\) consists only of the \(d\) witness sites and remains in an open halfspace. The result specifically refutes an attempt to strengthen the manuscript's all-inventory origin-exclusion threshold as a route to the three-dimensional \(K=5,W<5/3\) frontier.

## Explicit construction in inverted coordinates

For original physical vectors \(p\ne0\), inversion is \(u=p/\|p\|^2\), and the literal candidate \(y\) covers target \(u\) precisely when
\[
 2y\cdot u>\|u\|^2.
\]
Use this genuine self-induced model: every vector below is both a candidate and a target. Write \(\mathbf1\) for the all-ones vector in \(\mathbb R^d\), and let \(v_i=d e_i-\mathbf1\), \(i=1,\ldots,d\). Then
\[
 v_i\cdot\mathbf1=0,\quad \sum_i v_i=0,\quad
 \|v_i\|^2=d(d-1),\quad v_i\cdot v_j=-d\ (i\ne j).
\]
Set \(b=d-1\), \(z=db\), \(h=1/(8d)\), and define
\[
 u_i=v_i+h\mathbf1\quad(1\le i\le d),\qquad
 u_0=-\mathbf1,\qquad
 y_i=-b v_i-z\mathbf1\quad(1\le i\le d).
\]
All \(2d+1\) vectors are nonzero and distinct. Within each family distinctness follows from the \(v_i\)'s. Different families have different sums of coordinates, namely \(dh\), \(-d\) and \(-dz\), with \(z\ge2\). They are rational; applying inversion gives rational physical points, and uniform rational scaling to clear denominators gives integer physical points. Scaling everything simultaneously preserves all comparisons.

The \(u_i\) and \(u_0\) form a full-dimensional simplex: differences of the \(u_i\)'s span \(\mathbf1^\perp\), and \(u_0\) lies outside their common affine hyperplane. Further,
\[
 0=\frac{h}{1+h}u_0+\sum_{i=1}^d\frac{1}{d(1+h)}u_i
\]
has strictly positive barycentric coefficients. Thus the origin is strictly inside the full inverted inventory's convex hull.

## Full comparison table and both optima

The designated targets are \(u_1,\ldots,u_d\). The witness candidate \(y_i\) covers every designated target except \(u_i\). In fact for \(i\ne j\),
\[
 \frac{2y_i\cdot u_j-\|u_j\|^2}{d}
 =2b-2zh-(d-1+h^2)=\frac34 b-h^2>0.
\]
For \(i=j\) the dot is strictly negative. Each \(y_i\) covers \(u_0\), since the corresponding margin divided by \(d\) is \(2z-1>0\). All witnesses cover all witnesses: for \(i\ne j\),
\[
 \frac{2y_i\cdot y_j-\|y_j\|^2}{d}
 =z^2-(d+1)b^2=b^2(d^2-d-1)>0,
\]
and every nonzero vector covers itself.

The other candidate \(u_i\) covers the designated target \(u_i\) itself but no other designated target: for \(i\ne j\) margin divided by \(d\) is \(h^2-d-1<0\). The candidate \(u_0\) covers no designated target because their dots are negative. None of these non-witness candidates covers any witness target. Indeed for \(i,j\ge1\) the largest possible \(2u_i\cdot y_j/d\) is \(2b-2zh\), which is strictly less than the squared witness norm divided by \(d\), \(b^2(d-1)+z^2\). For \(u_0\) as candidate the corresponding margin divided by \(d\) is \(2z-z^2-b^2(d-1)<0\). No \(u_i\) covers \(u_0\), as their dots are negative. The remaining comparison \(u_0\) with itself is positive. Thus all literal ordered signs are strict, not merely the signs needed by the LP argument.

Put weight \(1/(d-1)\) on every witness \(y_i\), zero elsewhere. Each designated target receives exactly one unit of covering weight; \(u_0\) and every witness target receive all \(d/(d-1)\) units. This is a feasible primal value \(W\le d/(d-1)\).

For an exact matching dual certificate, put weight \(1/(d-1)\) on every designated target, zero elsewhere. Every candidate covers at most \(d-1\) designated targets (each \(u_i\) covers one, \(u_0\) none, and each witness \(d-1\)). Hence the dual is feasible with value \(d/(d-1)\). Weak duality proves equality. No candidate covers all designated targets, so \(K\ge2\); two distinct witnesses cover the entire inventory, so \(K=2\).

For \(d\ge3\), optimality with this dual forces every positive primal candidate to be a witness, since all the other candidates have dual load strictly below one. The designated constraints force all witness weights to be exactly \(1/(d-1)\): from total optimum, weight on the sole missing witness at each designated target is at most \(1/(d-1)\), and summing forces equality. Thus the LP support is unique and is contained within the halfspace of negative coordinate sum. This underlines the all-inventory versus optimal-support distinction.

## Tie-free and generic transfer

Every comparison between original physical vectors is strict, and origin is strictly inside the inverted simplex. Inversion is continuous away from zero. Hence sufficiently small perturbations of the rational original physical sites preserve every covering sign and the origin-in-interior statement. The primal and dual certificates, as combinatorial certificates, preserve their values exactly. Avoid the finite algebraic zero sets describing equal unordered pair distances (including the source), affine degeneracy of \(d+1\) sites, and cosphericity of \(d+2\) sites. Each is a nonzero polynomial in the variable original site coordinates (with the source fixed); their complements are open dense. A rational perturbation in the resulting nonempty open neighborhood exists, followed by common-denominator scaling to integer original sites. Thus the sharp obstruction persists with all unordered distances distinct and affine/cospherical general position.

This is a mathematically explicit negative result for the proposed stronger all-site hemisphere argument; it leaves the full \(K=5\) gap question and stronger hypotheses on the optimal support open.

## Independent exact controls

The standalone replay reconstructs all literal integer inverted-coordinate vectors in 37 dimensions from 2 through 128, checking 209,725 ordered signs (including self signs), 2,003 primal and 2,003 dual covering constraints, the positive zero barycenter, and two-witness coverage/no singleton. Independently, for dimensions 2–5 it inverts to actual integer physical coordinates and finds explicit generic integer perturbations. It verifies 276 original-coordinate strict covering signs, 154 distinct unordered squared distances including the source, 1,266 nonzero affine determinants and 1,073 nonzero lifted cosphericity determinants. Exact rational inversion and linear solving recover positive barycentric coefficients for each perturbed site simplex. The JSON stores the exact original integer points for these four generic controls. The proof, not the finite range of these controls, gives the all-dimensional theorem.

