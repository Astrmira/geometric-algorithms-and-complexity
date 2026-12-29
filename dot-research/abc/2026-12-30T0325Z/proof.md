# C6: constructive one-sided product theorem without genericity, including complete weak-contact hyperedges

This is a strengthened version of c6-polynomial-one-sided-independence. It retains the same exponent \(\theta\), removes the generic perturbation, directly constructs both independent witnesses in O(n³) real arithmetic operations, and handles complete degenerate supporting contact sets. It is important not to confuse the latter with taking an arbitrary subset of a weak face's contacts.

## 1. Complete-contact form of the result

Given distinct increasing abscissas \(x_i\) and arbitrary kinetic heights \(H_i(v)=x_i^2v^2+\beta_i v+\gamma_i\), a local complete contact set at a parameter v means the entire set of labels on one affine line below all local height points, required to have at least two labels. A point alone is not a forbidden set. No general position is assumed; a supporting line may contain several collinear labels.

For a fixed cut v_0 let \(\mathcal H_-\) and \(\mathcal H_+\) consist of such complete contact sets at parameters strictly below and strictly above the cut. Let \(\alpha_-,\alpha_+\) be the independence numbers of these hypergraphs (an independent vertex subset contains no entire contact set). In particular a strict lower hull edge is a two-element contact set. Then
\[
\alpha_-\alpha_+\ge ((n+1)/4)^\theta,
\qquad \max(\alpha_-,\alpha_+)\ge ((n+1)/4)^{\theta/2},
\quad 6^{-\theta}+3^{-\theta}=1.
\]
The theorem gives an explicit pair of independent subsets, one for each side, with product satisfying the same estimate, in O(n³) arithmetic operations/comparisons (real arithmetic model); it does not require listing either hypergraph or its edge-exposure times.

A claim about individual weak pairs (arbitrary two contacts of a longer line) would be false: for example heights \(H_i(v)=x_i^2(v^2-1)\) put all labels on a line at v=−1 and +1, so the graph of all weak pairs is complete on both sides, with both independent numbers one. The complete contact hypergraph does not have this problem.

Shift the cut to zero as before.

## 2. Auxiliary triangulation with simultaneous insertions

Consider \(K_i(y)=x_i^2y+\gamma_i\) for all real y. For any interior label i its strict lower hull vertex threshold is
\[
t_i=\max_{a<i<c}(-\gamma[a,i,c]).
\]
The strict vertex criterion \(y>t_i\) follows from comparing all left and right secant slopes, exactly as in the preceding theorem. Thus strict lower hull vertices grow monotonically from the two endpoints to every label, with possible multiple simultaneous insertions at a threshold value y*.

Start by recording the outer edge (1,n), a strict supporting edge for sufficiently negative y. Consider one batch of tied insertions at y*. In each interval (a,c) between consecutive active labels just before this threshold, let \(i_1<\cdots<i_r\) be the labels inserted by this batch in that interval. If r=0 no operation is needed there. The line ac is weakly supporting at y* by continuity from just below y*. Every inserted label \(i_j\) lies on that same line at y*: it cannot lie below it by this weak support; if it lay strictly above it, continuity would keep it above the chord ac immediately after y*, when both a,c remain active and the inserted label is required to be strict active, contradiction.

Record the path of consecutive labels \(a,i_1,\ldots,i_r,c\), and triangulate the abstract polygon with those vertices and its closing edge ac by any fan triangulation. All recorded edges and new internal diagonals join pairs on the same weakly supporting line at y*. Hence each has a known weak supporting parameter in the auxiliary family. The number of new edges is (r+1)+(r-1)=2r, including the r+1 consecutive edges and the r-1 internal fan edges. They are all genuinely new. They fit inside the previously unrefined interval (a,c): earlier edges do not cross this active boundary edge, and future refinements occur only in subintervals of its new consecutive edges. Equivalently, the construction recursively triangulates the abstract polygon by filling its uninserted runs, so no two newly recorded chords ever cross. Finally all vertices have been inserted, and the edge count is \(1+2(n-2)=2n-3\), with every cyclic boundary edge present; the resulting graph is a full triangulation J. This holds with arbitrary simultaneous threshold equalities, including all thresholds equal.

Take a balanced separator diagonal bd of J when n>=4, obtained as in the previous proof from a centroid of its degree-at-most-three dual tree. Its two open arcs A (indices strictly between b and d), B (other indices excluding b,d) have sizes t and n−2−t, both at least (n−3)/3. By the construction bd joins two labels on some weakly supporting auxiliary line; they may be accompanied by other collinear contacts.

## 3. Cross-arc complete contact sets and one scalar order

For i not equal to b,d put \(g_i=\beta[b,i,d]\). Let q in A,p in B. If p<b<q<d, the affine-in-time third divided difference \(L(v)=H[p,b,q,d](v)\) has
\[
L(0)\le0,\qquad L'=(g_q-g_p)/(x_q-x_p).
\]
The first inequality follows by evaluating at the auxiliary weak supporting line through b,d, subtracting it, and observing that the remaining heights p,q are nonnegative and their Lagrange divided-difference weights both negative. The y x_i² term vanishes in this third divided difference, so the value is indeed L(0). The slope formula follows from symmetry and recursion of divided differences. For the other order b<q<d<p, use \(L(v)=H[b,q,d,p](v)\), which has \(L(0)\ge0\), \(L'=(g_p-g_q)/(x_p-x_q)\).

Suppose g_q>=g_p and v<0. In the first order L(v)<=0. If p,q are contacts of any lower supporting line in the actual kinetic bank, subtract their supporting line: the remaining heights at b,d are nonnegative and have positive divided-difference weights, so L(v)>=0. Therefore L(v)=0, and since these two weights are nonzero and of the same sign, **both b and d are also contacts of that same supporting line**. In the second order the first inequality becomes L(v)>=0 and the supporting-contact inequality becomes L(v)<=0 (the remaining b,d weights are negative); the same zero conclusion holds. Reversing the g inequality and using v>0 similarly proves: whenever g_q<=g_p, any actual complete plus-side contact set containing p and q must also contain the separator endpoints b,d.

Choose upper/lower median halves of A and B exactly as in the earlier proof. If median_A>=median_B, use upper half A', lower half B', so every cross pair has g_q>=g_p. For any minus-side complete contact set that crosses from A' to B', it must contain b,d, which are excluded from both selected subsets. Thus no such set can be wholly contained in their union. If the medians have the other order, choose lower A', upper B' and obtain the analogous plus-side conclusion. This proves the needed cross-subset avoidance for complete contact hyperedges without any strictness assumption on the auxiliary separator.

## 4. Recursive witnesses and running time

Inductively construct witnesses \(S_-(A'),S_+(A')\) in the restricted bank on A', and correspondingly on B'. A complete contact set in the original bank lying wholly in one of these subsets remains exactly a complete contact set for the same supporting line after restriction to that subset, so the restricted independent witnesses avoid all its original contact sets. On the side just proved to have no complete cross-subset contact set, take the union of the two witnesses; on the other side take the larger of the two witnesses. Thus the product F of constructed witness sizes satisfies \(F\ge F(A')+F(B')\), as in the earlier theorem. For n<=3 use any singleton for both sides; their product 1 is at least ((n+1)/4)^theta.

For larger n, both median half sizes n_i are at least (n−3)/6 and their sum is at least (n−2)/2. Thus \(r_i=(n_i+1)/(n+1)\ge1/6\), \(r_1+r_2\ge1/2\). The concavity argument gives \(r_1^\theta+r_2^\theta\ge6^{-\theta}+3^{-\theta}=1\). Induction proves the same product formula for the explicitly constructed witnesses.

Computing the n−2 thresholds by examining all triples takes O(n³) real arithmetic and comparisons, streaming maxima if desired. Sorting thresholds and maintaining the active insertion list, recording a fan per batch interval, finding a balanced diagonal by its two index-arc sizes, computing its g_i, and taking median halves all take at most O(n²+n log n) elementary operations with simple implementations. The two child sizes sum to at most n/2 (both are ceil(half their respective sizes), and the separator endpoints are omitted). Therefore the sum of all cubic node costs is O(n³), since at depth j the sum of child sizes is at most n/2^j. There is no need to compute actual exposure roots, know the side graphs, enumerate the contact hyperedges, or perturb coefficients.

## 5. Architecture scope

As before, blocks with distinct cuts/abscissas and different local banks can each provide one large one-sided independent witness. Keep a common direction by total retained weight. This avoids every reciprocal designated hyperedge that is the union of the **complete** local contact sets at the applicable opposite target parameters, with at least two contacts on each side. For the strict 2+2 special case it is exactly the original polynomial bound. Local cyclic-neighbor constraints can be included with the same factor-of-two loss for the wrap pair, because naturally adjacent labels are strict lower hull edges on both far tails.

If an actual four-dimensional realization obtains a higher-order facet using only a subset of the contacts of a weak limiting local support line, that subset is not covered by this complete-contact extension. One must distinguish such geometric perturbation facets from the abstract complete weak-contact architecture.

## 6. Independent controls

The replay deliberately induces simultaneous thresholds (including all equal), records fan-triangulated weak separator witnesses, verifies every inserted diagonal has a literal weak supporting line, and checks noncrossing and edge counts. It directly computes all complete contact sets on observed rational times, including multi-label degeneracies, and verifies the recursively constructed independent witnesses on them; exact algebraic signs are used throughout.
