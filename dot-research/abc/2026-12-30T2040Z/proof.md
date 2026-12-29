# Angle-uniform near-linear obstruction to disjoint unweighted Delaunay cavities in arbitrary two-skew-line grids

_C5 physical construction-method theorem. Generalizes the two earlier orthogonal-grid estimates to every nonparallel skew angle uniformly, including angles converging to zero with problem size. It does not address arbitrary physical point stocks or coordinated overlapping cavity insertion._

## Theorem
Take two nonparallel skew affine lines in R³, with strictly increasing arbitrary old coordinate sequences on them, and their original Delaunay tetrahedral join grid of consecutive segment pairs. Consider proposed interior insertion points anywhere in the convex join, each associated with one self-grid tetrahedron containing it. Let l_A and l_B be the number of selected old intervals on the first and second line eligible as associated rows or columns for the proposed points. Put L=l_A+l_B. Any collection of proposed insertions whose sets of strictly conflicting ORIGINAL grid tetrahedra are pairwise disjoint has cardinality at most
\[
  (3\lceil\log_2 L\rceil+4)L.
\]
This is independent of the skew angle, distances, interval spacing (even arbitrarily nonuniform or exponential), and the individual locations or mixing fractions of the proposed vertices. Choosing the orthogonal angle recovers the stronger earlier O(L) bound, but this estimate suffices to exclude L² independent old-grid cavities even if using nearly parallel lines as an alternative transfer of a dense weighted-grid construction.

## 1. Actual sphere power factorization for any skew angle
Choose unit directions u and v of the two lines and their closest-point connector w, orthogonal to both, of length H>0. Translate the first closest point to the origin, so the line sites are A_i=a_i u and B_j=b_j v+w. Reverse v and reorder the b coordinate sequence if needed to assume c=u.v is in [0,1) (nonparallel). The four vertices of every consecutive-segment join T_{ij} are affinely independent because u,v,w are linearly independent. These joins triangulate the convex hull (the join of both old segments), by unique interior mixing coordinate along w and independent line parameters. The true monic circumsphere through each such T_{ij} restricts to (a−a_i)(a−a_{i+1}) and (b−b_j)(b−b_{j+1}) on the two lines: these are monic quadratic polynomials in the unit coordinate with the two indicated roots. They are strictly positive on all other old sites because consecutive intervals have no other old sites between endpoints. Thus every grid tetrahedron is a literal actual Delaunay tetrahedron with an empty monic sphere, no regular weights assumed.

Any q in the interior of a self grid cell T_{rs} has a representation
\[
   q=(1-t)A(a)+t B(b),\quad 0<t<1,
\]
with a in its row's closed A-interval and b in its column's closed B-interval. On grid interfaces choose an incident self cell. The true self-tet monic sphere contains q strictly, since q is a nontrivial convex combination of sphere-contact vertices and that sphere is strictly convex. For any monic squared Euclidean sphere power, the convex combination identity yields
\[
 f_{ij}(q)=(1-t)(a_i-a)(a_{i+1}-a)
              +t(b_j-b)(b_{j+1}-b)
              -t(1-t)D_q^2,
 \qquad D_q^2=a^2+b^2-2cab+H^2.
\]
This is an exact power formula with the angle included. In the original orthogonal argument the two squared radius budgets (1-t)D_q² and tD_q² sum to D_q²>a²+b², giving a row or column dominance relative to anchor 0. For general skew angle the latter inequality need not hold when ab>0. Instead we use an adaptive anchor h separating the two self intervals.

## 2. The opposite-sign case is still linearly bounded
If ab<=0, then D_q²>a²+b² since c>=0 and H>0. Hence at least one of (1-t)D_q²>b² (row-type) or tD_q²>a² (column-type) holds; choose row if both. Exactly as in the previous arbitrary-position orthogonal proof, among row-type candidates sharing a row, at most one can have its B-interval entirely nonnegative and at most one entirely nonpositive. If two are on the same side, choose the outer center on that side: the other self B-interval lies between 0 and its b, so its product is <=b². Its self A-interval product is <=0. The displayed power formula and row-type strict inequality force the outer point's conflict cavity to include the inner point's self cell, contradicting disjointness. At most one B-interval strictly straddles zero, yielding at most one extra per row (multiple points in a single self-grid cell are automatically not independent). Likewise columns. Thus the ab<=0 candidates contribute at most 3L independent cavities in total, even if their accompanying same-sign candidates are ignored. Here intervals ending/starting at zero count with their respective nonnegative/nonpositive sides.

## 3. Uniform adaptive anchor for same-sign candidates
If ab>0, then
\[
 D_q^2=(a-b)^2+2(1-c)ab+H^2>(a-b)^2 .
\]
For any h between a and b, (a-h)²+(b-h)² <=(a-b)². Hence at least one of the two strict inequalities
\[
 (1-t)D_q²>(b-h)^2\quad\hbox{(row-type at anchor h)},
 \qquad
 tD_q²>(a-h)^2\quad\hbox{(column-type at anchor h)}
\]
holds. Crucially this does not deteriorate as c approaches 1. It remains to choose only a small number of shared anchors for all cells rather than one arbitrary anchor per candidate.

Build a balanced binary search tree on the distinct midpoint coordinates of the l_A selected A-intervals and l_B selected B-intervals together. These midpoint values are distinct within each line family, with at most two intervals (one of each line) sharing a leaf. At each internal node divide its ordered distinct midpoint values into two halves with an anchor h strictly between the last left and first right value, e.g. their average. Depth is at most ceil(log2 L). For any self cell (r,s) assign its candidate to the lowest common ancestor of its row midpoint leaf and column midpoint leaf. If these coincide the leaf can account for at most one independent cell, and there are at most L such leaves. At an internal node, their two midpoint values are on opposite sides of that node's anchor.

At node N let l_A(N),l_B(N) be the numbers of selected old row/column interval representatives in its subtree and L_N their sum. We consider only same-sign candidate points assigned to this node.

* Exceptional cells: either of their actual associated CLOSED intervals contains h. There can be at most two such old intervals per line family, since consecutive intervals have disjoint interiors (the anchor might be their common endpoint). Thus there are at most 2 l_B(N)+2 l_A(N)=2 L_N possible exceptional cells at the node. Each contributes at most one independent cavity by the strict self-tet conflict.
* Ordinary cells: neither actual interval contains h, so their whole intervals lie on the opposite sides of h indicated by their midpoints. The actual a and b are therefore on opposite sides of h, regardless of their location within their respective intervals. Apply the strict adaptive-anchor row-or-column test above.

For a fixed row r at node N, any two ordinary row-type candidates have their column intervals strictly on the same side of h (opposite the fixed row), and either the very same column, or one farther outward from h than the other. In the first case their self tets equal. In the distinct case choose the outer candidate q; the inner candidate's entire B-interval is between h and q's coordinate b, so its two B factors have product <=(b-h)². Their A-interval is the same row so the A term at q is nonpositive. The strict row-type inequality yields
  f_inner(q) <= t(b-h)²−t(1−t)D_q² < 0.
Thus the two cavities strictly share the inner self tet. There is at most ONE ordinary row-type independent candidate for this row at this node. Similarly at most one ordinary column-type independent candidate per column at this node. The ordinary independent total is therefore <=L_N. Including the exceptional cells gives <=3L_N at this internal node. No equality or zero-power case is used.

Across nodes at each depth, the representative sets are disjoint subtrees, so their L_N sum is at most L. The internal depths number at most ceil(log2 L). Summing, then adding at most L same-representative leaves and the earlier 3L opposite-sign candidates, establishes the claimed bound. Summing disjointness classes over the cases is valid even if they hide additional pair conflicts across classes: a pairwise independent family cannot exceed the independently proved bound in each class. This proof is finite geometric counting; it does not rely on a genuine or fictitious continuous cavity region having positive area overlap (the conflict witnesses are the other point's actual original self-grid tetrahedron). The tree uses only order of scalar midpoints, so arbitrarily large coordinate ratios are harmless.

All power comparisons used above as shared-grid-tetrahedron witnesses are strict. For any fixed finite configuration small perturbations can preserve these original tetrahedra's strict old-empty conditions and the strict conflict witnesses. Thus the obstruction is robust for those original inventories; no assertion that all perturbed full Delaunay cavity sets have the same combinatorics is needed. New grid-exterior tetrahedra can only provide additional possible conflicts, not remove the already witnessed shared grid tetrahedra.

This limits the route of transferring l² independently located regular weighted grid holes to actual Euclidean unweighted insertion cavities: modifying the skew angle even arbitrarily close to parallel cannot recover quadratic many disjoint original-grid conflict zones. It does not exclude another mechanism based on overlapping or coordinated cavities (nor arbitrary real point constructions), and does not settle unrestricted exact three-ball counts.

## 4. Exact nonorthogonal physical controls
We use four true skew-angle grids with rational unit directions u=(1,0,0), v=(c,s,0), where (c,s) is respectively (3/5,4/5), (12/13,5/13), (399/401,40/401), (999999/1000001,2000/1000001), including a nearly parallel pair. The old line coordinates include uniform, irregular, signed and exponentially separated intervals. For each old grid cell choose four different rational interior points with a,b at variable fractions (denominator 4) in their respective intervals and t variable (denominator 10). The actual Cartesian points and old sites are scaled by 40 times the direction denominator, making all coordinates literal integers. The replay independently solves every true old sphere by integer Cramer determinants and checks strict old noncontacts. It compares every physical new-point power to the exact analytical skew-angle formula after scaling, with exact equality of integer numerators. It builds the balanced midpoint tree, assigns each actual candidate to its opposite/leaf/exceptional/ordinary row/col class, and directly verifies every pair of candidates in the same conflict class has a common self-grid tetrahedron conflict in the actual Cramer catalogue. The class counts obey all local node bounds and the global explicit bound. This tests the near-parallel angle without any assumption of approximate orthogonality.

There are 968 literal arbitrary-position candidates in the four controls. Aggregate exact counters: {"tet":242,"contactZero":968,"strictOutside":3350,"powerEqual":61072,"self":968,"opposite":493,"same":475,"leaf":3,"exception":316,"row":103,"col":53,"sameClassConflict":2411}. In every grid every proposed point conflicts with its own self tet, all physical power equalities hold, and all same-class pairwise conflict assertions pass.

Run node replay.js input.json > results.json. All computations in the replay are exact BigInt and integer comparisons/counts. The theorem is a structural obstruction for the arbitrary two-skew-line original-grid disjoint cavity route, not a general statement about the maximum number of strong missing pairs of a physical point stock.
