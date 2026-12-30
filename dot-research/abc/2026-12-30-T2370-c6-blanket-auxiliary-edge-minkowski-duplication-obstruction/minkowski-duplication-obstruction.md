# Why blanket Minkowski addition along auxiliary edges can duplicate almost every original vertex

This is a scoped obstruction to a proposed final step of edge-blocker-addendum.md, not a universal no-simplex impossibility theorem. It concerns adding a zonotope containing **all edge directions of the auxiliary polytope G** to the whole high-transversal polytope Q. It does not assert that any particular edge direction must occur in a surviving global simplex; selecting a much smaller subset of genuine offending edges remains open.

## Macro projection and a specific auxiliary edge

Use the DHJ word stock in \([k]^H\) with independently chosen letter reals and generic planar projection as in proof.md, additionally avoiding all finitely many false parallelisms of nonparallel difference vectors in the original word-coordinate space. Rational parameters preserving these finite nonzero determinant conditions exist. For a fixed nonempty varying-coordinate set S, two distinct original word points can differ along the corresponding projected combinatorial-line direction e exactly when their coordinate difference vector is a nonzero multiple of the indicator of S. By generic projection this is necessary as well as sufficient. Distinct nonzero letter differences can coincide only for the same ordered pair (for algebraically independent letter values; this finite inequality persists rationally). Thus a macro point has another macro on its line parallel to e only if its letters in all coordinates of S are identical. The converse holds by replacing all those letters by another. The proportion of macro labels constant on S is \(k^{1-|S|}\).

Take S with large cardinality, choose a long line L in that direction, and take distinct macros i,j on it with coordinate abscissas \(s_i,s_j\) in direction e. In the tangent-lift construction of the edge-blocker addendum, consider the four-label pattern \((i,0),(i,1),(j,0),(j,1)\). Their planar means form a parallelogram (d not parallel L), so the unique planar affine relation yields the nonzero direction
\[
w=(A_{i,1}-A_{i,0})-(A_{j,1}-A_{j,0})
 =\delta(D_dV(p_i)-D_dV(p_j))+2\delta^2(u_i-u_j)V_2(d).
\]
It has zero first two coordinates and is one of the recorded Z directions (up to nonzero scalar). In coordinates \((s,t)\) with base planar directions e and \(\delta d\), evaluating a quadratic
\[
\delta^2\big(c s^2+a st+t^2+\text{affine terms}\big)
\]
on w is \(\delta^2[a(s_i-s_j)+2(u_i-u_j)]\).

The auxiliary G is \(C+\tau Z\), with Z including w. This direction genuinely occurs as an edge direction of G: on \(w^\perp\) choose a generic normal avoiding the finitely many hyperplanes perpendicular to all groups of nonparallel Z generators and to all center differences not parallel w. The Z exposed face is an edge parallel w and C exposes either a point or a segment parallel w, so their sum is an edge parallel w. Whether this particular G edge survives as an offending edge in Q is *not* asserted.

## The same direction orthogonal to a strict exposing score at almost all original vertices

Fix any target original vertex \(A_{h,t_0}\) with macro h not constant on S. Define a quadratic q centered at its actual pre-lift planar position \(p_h+\delta t_0 d\), using planar coordinates relative to that point in the basis \((e,\delta d)\):
\[
q=\delta^2(c s^2+a st+t^2),\qquad
a=-2(u_i-u_j)/(s_i-s_j),\quad c>a^2/4.
\]
Here c is any fixed rational choice, and all parameters apart from δ and τ are fixed first. The form is positive definite and \(q(w)=0\) in the homogeneous affine-score evaluation of a zero-planar-component difference vector.

At the target label the tangent score is exactly zero because the pre-lift point is the center and its derivative is zero. At other suffixes of the same macro it is strictly positive, with value \(\delta^2[(t-t_0)^2+2u_h(t-t_0)]\), since \(|u_h|<1/4\) and integer t differs. At every other macro, its line in direction e does not pass through the center line (by nonconstancy on S and absence of false parallelisms). Its finite nonzero transverse displacement therefore gives a strictly positive limiting square as δ→0; the tangent correction tends to zero. This also proves strict exposure against the endpoint centers \(A_{h,0},A_{h,M+1}\) and those of other macros.

The ordinary lifted midpoint centers are strictly positive for this positive-definite q, as none equals the moving target planar point for sufficiently small δ (the target suffix is nonzero, d nonzero, and the finite list of fixed midpoints may be avoided). A cross covariance guard whose macro pair direction is not parallel e has strictly positive limiting covariance score, because q tends to the rank-one square of the line of direction e, and the guards were chosen strict on every designated macro direction, including e. A guard based on a pair parallel e lies on a distinct parallel line from the target macro (that macro has no other macro in its direction), so its ordinary square term is strictly positive in the limit. Its covariance term tends to zero since its nonzero tensor entries all involve e. Thus every auxiliary center has strictly positive q score. Choose τ sufficiently small, simultaneously for all these finitely many target labels, so every point of G remains strictly positive.

The conclusion is that each \(A_{h,t_0}\) with nonconstant macro on S has a strictly exposing affine score q for the full Q, and q annihilates w. In particular this normal lies in the interior of its original-vertex normal cone; small perturbations yield two strictly exposing normals with opposite nonzero evaluations on w.

## Linear duplication under whole-polytope Minkowski addition

On adding a nonzero segment parallel w to Q, each of these original vertices gives two distinct extreme vertices: for the two opposite nearby normals take the corresponding opposite endpoint of the segment. The same holds on adding any zonotope containing such a segment generator (with generic perturbations avoiding zero dot products with other generators). Different sign choices on w cannot yield the same exposed zonotope vertex: at a generic exposing normal each segment endpoint is uniquely forced, so any representation with an opposite choice would have strictly smaller score. Distinct original vertices cannot yield the same extreme sum point, because a normal strictly exposing one original vertex and the auxiliary summand would then also have to expose the other original vertex.

Thus the blanket auxiliary-edge-direction Minkowski sum duplicates at least
\[
(1-k^{1-|S|})\, nM
\]
original vertices. Taking the full varying-coordinate set \(S=[H]\) makes the duplicated fraction approach one. This directly obstructs a hoped-for sublinear number of additional original copies. It says nothing by itself about the ultimate transversal ratio of the much larger Minkowski sum, and does not rule out selecting only truly offending edges or using a different local completion of G.

## Related compression observations
The number of designated macro directions is at most \(2^H-1\), since a combinatorial line varies a nonempty subset of coordinates together. It is much smaller than \(n=k^H\). Every ordinary macro pair direction is different from every designated direction, by the same no-false-parallelism argument. A guard centered at the ordinary pair midpoint with covariance \(Aee^T-nn^T\) in that pair's direction e and perpendicular n, A large, is strict at all designated macro direction squares but has strictly negative evaluation on the pair-line limiting square. Adding such fixed-macro guards to the edge-blocker argument therefore excludes all original contact sets on ordinary pair lines (use the two-contact midpoint/cross argument from the addendum to get the limiting square). Counts of these guards can be large but are independent of M. This cannot eliminate the rich-direction case.

One can also take tangent offsets of the form \(u(w)=\epsilon\sum_j f(w_j)\) for generic rational letter values f and small epsilon, instead of separate macros. On any designated combinatorial line with varying subset S, offsets are \(u_\ell=u_0+\epsilon|S| f(\ell)\), with constant \(u_0\) determined by fixed-letter counts. The map from the k f values to the k offsets on that line is invertible (the scalar identity term plus a rank-one count term has eigenvalues \(|S|\) and H, times epsilon). Thus all original generic row and mixed-contact determinant nonvanishing conditions along any rich line remain proper finite polynomial exclusions, and distinct offsets along a rich line also persist. The number of possible constant-shift profiles \(u_0\) is polynomial in H for fixed k, not exponential in H. For four-label planar-null pattern generators on rich lines, translation of the planar macro line cancels exactly; their direction depends only on varying subset, the letter choices, suffix offsets and that count profile. These compression observations do not yet produce three-label translation-null generators; that missing dimension is precisely the remaining triangle-edge issue.