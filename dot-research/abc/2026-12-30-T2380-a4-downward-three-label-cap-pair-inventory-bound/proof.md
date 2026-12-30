# A4 — The three-label downward cap pair bound down to ten labels

## Theorem

For a set of \(n\ge5\) labeled spatial sites with a fixed upward vertical axis (arbitrary projected positions, including degeneracies), let \(F_3\) be the unordered pairs lying together in some downward closed cap with at most three labels. Then
\[
                              |F_3|\le6n-18.                 \tag{1}
\]
For \(n=4\) the same inequality follows trivially from six possible pairs.

The monograph's main \`paper/geometric-transversals/chapters/17-segment.tex\` already proves this bound for **arbitrary unoriented** halfspaces when \(n\ge11\). The new result is its one-sided downward version without that large-\(n\) premise. The crucial new facts are that obstruction certificates for a non-exposed lower site have only three vertices, and that the lower-hull triangulation deletion count includes the projected hull boundary. In particular ten labels cannot have every pair in a downward cap of at most three: 42 is less than 45. This excludes a natural attempted ten-center, two-full-cluster-plus-one-isolated-endpoint blowup aiming at \(1/5\) with uniform macro weights (and more generally whenever the least three macro weights sum to more than the paid threshold). The theorem does not improve the already known global weighted depth bound from a larger sample size and does not assert the analogous unoriented ten-label case.

## 1. Preparation, exact two-label cap graph

First assume distinct projections, no three projected labels collinear, and no four lifted labels coplanar. For a general finite stock, take one cap witnessing each of its pairs of interest, shift each intercept slightly to make all labels strictly in or out without changing traces, then perturb all coordinates generically, preserving all those finitely many strict signs. The number of shallow pairs of the original is no greater than that of the perturbed stock. It therefore suffices to prove the bound under these assumptions.

Call a label **exposed** if some downward slope makes its affine score uniquely smallest, or equivalently it is a vertex of the lower envelope of the spatial convex hull over the horizontal convex hull. All projected hull vertices are exposed. Write \(h\) for the number of exposed sites, \(H\) for the number of projected hull vertices, and \(E=3h-H-3\) for the number of edges of their projected lower triangulation.

For a hidden label \(p\), let \(A_p\) be the set of labels whose single deletion makes \(p\) exposed, and let \(a_p=|A_p|\). Every such label is exposed in the original stock: deleting a hidden site cannot change the lower envelope or lower exposure of another site.

Two exposed labels lie in an isolating two-label cap iff they are joined by a lower triangulation edge. For the nontrivial direction take a generic slope of the isolating cap and its higher-score endpoint \(i\), move the boundary down to pass through \(i\), then interpolate the slope toward a strict exposing slope for \(i\). The pair scores tie somewhere in that interpolation, and every other score remains strictly greater than \(i\)'s score. It is therefore an actual lower edge. Conversely a lower edge is exposed as an edge by some supporting downward plane and its cap can be strictified to isolate the two labels.

An isolating two-label cap containing a hidden label \(p\) must rank \(p\) second and its other label first, so deleting the other label exposes \(p\). Conversely any label of \(A_p\) can serve this role with a suitable exposing slope in the deleted stock. Hence the exact two-label pair graph consists of the lower triangulation edges together with edges \(p i\) for hidden \(p\), \(i\in A_p\), and has size
\[
                              E+\sum_p a_p .                 \tag{2}
\]

## 2. The three-vertex deletion certificate

For a hidden \(p\), define a graph \(D_p\) on labels other than \(p\) and \(A_p\) by joining \(x,y\) iff deleting both exposes \(p\). Discard isolated vertices. Whenever \(p\) remains hidden after any deletion, its projection lies strictly inside a lower triangle of the remaining other sites, and its height is strictly above the affine interpolation of their heights. Such a triangle is a certificate of nonexposure. Strictness follows from the generic-position assumptions, which also hold after deletions.

Every original nonexposure triangle must contain all labels of \(A_p\), and meet every edge of \(D_p\), because avoiding a corresponding deletion set would leave a certificate contradicting exposure after that deletion. In particular \(a_p\le3\). For each vertex \(z\) of \(D_p\), \(p\) is still hidden after deleting \(z\) (since \(z\notin A_p\)). A nonexposure triangle in that deleted stock contains \(A_p\), meets every edge of \(D_p\), and avoids \(z\). Removing its \(A_p\) vertices therefore gives a vertex cover of \(D_p\) of size at most \(3-a_p\) avoiding \(z\).

Here is the small graph lemma used in main, included explicitly. If a graph has no isolates and each vertex can be avoided by some vertex cover of size at most \(k\), let \(C\) be a minimum cover, \(t=|C|\), and \(I\) its independent complement. For any omitted set \(S\subseteq C\) from one of the size-at-most-\(k\) covers, \(S\) is independent and its neighbors in \(I\) are all in that cover, giving
\[
 |N_I(S)|\le k-t+|S|.
\]
For every subset \(S'\subseteq S\), minimality of \(C\) implies \(|N_I(S')|\ge |S'|\) (otherwise replace \(S'\) in \(C\) by its neighbors in \(I\)). Enlarge a union of omitted sets until all of \(C\) is covered, adding a set with at least one new vertex at each step. Its intersection with the previous union has at least its own size in old neighbors, so the increase in neighbors is at most \(k-t\) plus the increase in the omitted-vertex union. At most \(t\) steps suffice. Every vertex of \(I\) has a neighbor in \(C\), so \(|I|\le t(k-t+1)\). Hence the total number of vertices is at most \(\lfloor(k+2)^2/4\rfloor\).

Apply this to \(D_p\) with \(k=3-a_p\). For \(a_p=0,1,2,3\), respectively, its vertex bound is \(6,4,2,0\), and its independence-number bound is \(4,2,1,0\). This step is the essential advantage of downward caps: no auxiliary fourth enclosing vertex or an assumption \(n\ge11\) is needed.

## 3. The lower-hull deletion multiset and the projected boundary

Start a multiset with all two-label pair edges from (2). For every originally exposed label \(i\), delete it and add the edges of the new lower triangulation that were not in the original two-label pair graph. Every such entry is witnessed by a cap of size at most three in the original stock.

Let \(t_i\) count the hidden sites newly exposed by deletion of \(i\). Then \(\sum_i t_i=\sum_p a_p\). Let \(H_i\) be the number of projected hull vertices after deleting \(i\). The new lower triangulation has
\[
                         3(h-1+t_i)-H_i-3
\]
edges. The \(E-\deg(i)\) surviving edges of the original lower triangulation persist. Also for every newly exposed \(p\) there are \(a_p-1\) further original two-label edges \(p j\), \(j\in A_p\setminus\{i\}\), which are lower edges after deletion because both endpoints are now exposed and their two-label trace survives. These entries are distinct, and account for all original two-label edges that can occur in the new lower triangulation. Subtracting them, and summing the new entries over exposed \(i\) together with (2), gives multiset size
\[
 \underbrace{3E-3h+\sum_i(H-H_i)}_{\mathcal B}
                     +\sum_{p\text{ hidden}}(5a_p-a_p^2).          \tag{3}
\]
The boundary term satisfies
\[
                         \mathcal B\le6h-18.                     \tag{4}
\]
Indeed deleting an interior projection vertex does not change the projected hull, and deleting a projected hull vertex decreases its hull size by at most one. If \(H=3\), there are still at least three noncollinear projected labels after any deletion, so \(\sum(H-H_i)\le0\), giving (4). If \(H\ge5\), the bound \(\sum(H-H_i)\le H\) gives \(\mathcal B\le6h-2H-9\le6h-19\). If \(H=4\), there is at least one other projected label because \(n\ge5\). The intersection of the four triangles obtained by omitting a vertex from a convex quadrilateral is exactly the intersection of its diagonals, and the extra label cannot be that point by no-three-collinear projections. Thus deleting at least one projected hull vertex leaves a new additional projected hull vertex, rather than merely the other three. Consequently \(\sum(H-H_i)\le3\), giving (4) also in this case.

## 4. Missing pairs and no double spending

Suppose a pair in \(F_3\) does not occur in the multiset (3). It has a three-label cap with third label \(w\). Delete \(w\). If both endpoints are now exposed, their isolating two-label trace is a lower triangulation edge. If \(w\) was originally exposed it was counted, whereas if \(w\) was hidden its deletion did not change the lower hull and the pair was already an original two-label edge. Both contradict missingness.

Thus one endpoint \(p\) remains hidden after deleting \(w\); call its partner \(x\). Deleting both \(x,w\) exposes \(p\). Neither is in \(A_p\): deleting \(w\) did not expose it, and \(x\in A_p\) would make \(p x\) an original two-label pair. So \(xw\) is a \(D_p\) edge. Charge the missing pair to \(p\). Distinct missing pairs charged to a fixed \(p\) have distinct partners.

* If \(a_p=0\), there are at most six charged partners by the vertex bound on \(D_p\).
* If \(a_p=3\), \(D_p\) is empty.
* If \(a_p=1\), let \(i\in A_p\). For any \(xy\in D_p\), choose a generic exposing slope for \(p\) after deleting \(x,y\). Both \(x,y\) have smaller scores than \(p\) in this slope (otherwise deleting just the other would expose \(p\)), and all remaining labels higher. In the stock after deleting \(i\), \(p\) is exposed. Every nonminimum vertex of a convex lower-envelope triangulation has a strictly descending neighbor for any chosen affine slope: follow the projected segment to a lower minimizer and use affine interpolation on the incident triangle. Hence at least one of \(x,y\) is a lower neighbor of \(p\) in that deletion triangulation and is counted. The missing partners form an independent set in \(D_p\), of size at most two.
* If \(a_p=2\), \(D_p\) has at most one edge \(xy\). The same descending-neighbor argument works after deleting either of the two labels \(i,j\in A_p\). If \(p y\) is missing, \(p x\) must be added in both deletion triangulations. Spend this duplicate; \(p\) cannot also have \(p x\) missing.

There can be no double spending of a duplicate \(p x\). A second claimant must be \(x\), also hidden and with \(A_x=\{i,j\}\) as it was exposed in both deletion triangulations. Its corresponding \(D_x\) edge has the form \(p w'\). After deleting \(y\), \(p\) is still hidden; a lower triangle certifying this must contain both \(i,j\) and meet edge \(xy\), and as \(y\) was deleted it must contain \(x\). Thus the projection of \(p\) lies strictly inside triangle \(i j x\). Likewise after deleting \(w'\), a certificate for \(x\) requires triangle \(i j p\) strictly containing the projection of \(x\). This is impossible: each strict inclusion would make the perpendicular distance to line \(i j\) smaller than the other's. (This is again simpler than the full spatial tetrahedron argument.)

Combining the missing-pair charges with the \(5a_p-a_p^2\) count in (3), deducting the unshared duplicates where \(a_p=2\), every hidden point contributes at most six: respectively \(0+6,\ 4+2,\ 6+1-1,\ 6+0\). With (4),
\[
                         |F_3|\le 6h-18+6(n-h)=6n-18.
\]

## 5. Reproducible reality controls

The self-contained companion JS replay generates 34 deterministic integer banks of sizes 5–16, including arbitrary-hidden configurations, low outer triangles/quadrilaterals, and mixed low/high spatial lifts. It rejects all collinear projected triples or coplanar spatial quadruples. Strict actual cap traces of size two or three are exhaustively reconstructed from projected-noncollinear triple planes and all subsets of their three tied labels. The dual-parameter arrangement exhaustiveness argument is the same as in the preceding X28 single-vertical-escape packet: every strict trace is represented near a vertex of its pointed parameter-cell closure.

The replay independently constructs the lower triangulation after every single and double deletion from exact signed supporting-triple tests, checks its Euler count, computes each actual \(A_p,D_p\), checks the exact two-label graph formula, the multiset count and boundary correction, and charges every actual missing pair. It verifies the independence/degree bounds and checks all duplicate spend edges occur in both required deletion hulls and are spent once. The controls genuinely exercise all four hidden types:
\[
 \begin{array}{c|rrrr}
 a_p&0&1&2&3\\\hline
 \text{hidden points}&56&68&36&7\\
 \text{actual missing-pair charges}&90&26&3&0
 \end{array}
\]
There are 119 actual missing pairs and three actual duplicate spends across the banks, 6,548 supporting triples in the base inventories, and six 10-label banks. The finite \(n=10\) upper 42 follows analytically; the replay is not an enumeration of every possible geometric order type.
