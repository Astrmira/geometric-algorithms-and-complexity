# A4 — Upper-face concentration for shallow downward pairs, and stronger geometric exclusions

## Theorem (arbitrary finite support, weighted)

Let \(P\subset\mathbb R^3\) be a finite labeled probability support with fixed upward vertical axis and at least two distinct support labels. Write \(\pi(x,y,z)=(x,y)\). For a pair of distinct supports define its downward depth as the minimum mass of a closed cap \(z\le ax+by+d_0\) containing both labels. Write
\[
 d(P,\mu)=\max_{p\ne q}\operatorname{depth}_{\downarrow}(p,q).
\]
This is the **local** value of one stock; \(\delta_{\downarrow}\) is the infimum of these quantities over all stocks and weights. All minima over cap traces are attained because the support is finite.

Suppose the horizontal projection has affine dimension two. Let \(u\) be the upper envelope of \(\operatorname{conv}(P)\), defined over the convex hull of the projections. Use **any** triangulation of its projected upper faces with vertices equal to projections of actual upper-surface support labels, not newly introduced virtual vertices. Coplanar-face refinements using additional actual support points are allowed. Let
\[
 \tau(T)=\max_{F\in T}\mu\{p:\pi(p)\in\operatorname{int}(F)\}.
\]

**Upper-face concentration.** If \(d(P,\mu)<1/3\), there is a projected triangle of this triangulation whose **strict interior** contains mass at least \(1-3d(P,\mu)\). In particular, for every such triangulation,
\[
                   d(P,\mu)\ge\frac{1-\tau(T)}3.                 \tag{1}
\]
A proposed improvement below the known EGSW value \(3/14\) must have, in every such triangulation, one upper face with strictly more than \(5/14\) of the entire probability mass projected into its interior. The actual support can be nonconvex with arbitrarily many hidden or spatially interior points; repeated projected coordinates are allowed. Thus the conclusion is a genuine geometric restriction on attempts to improve the unrestricted depth constant, not a reduction to a convex-position model.

**Convex projection corollary.** If every projected support is a distinct vertex of the projected convex polygon, then \(\tau(T)=0\); hence \(d(P,\mu)\ge1/3\) for every weight vector and arbitrary heights. This is stronger than the usual spatial-convex-position bound \(1/2-1/\sqrt{12}\); the hypotheses are strictly stronger. It does not apply automatically to every spatial convex support.

## 1. Upper-edge exclusion

Let \(C\) be a downward cap given by the affine threshold \(h(x,y)\), and let \(x\) be any projected point whose upper-surface point \((x,u(x))\) is contained in the cap. Then
\[
                    x\notin \operatorname{conv}\pi(P\setminus C).   \tag{2}
\]
Indeed, if a convex combination of excluded labels has projection \(x\), every one of those labels has height strictly greater than \(h\) at its projection. Affineness of \(h\) shows that their combination has height strictly greater than \(h(x)\ge u(x)\), contradicting the definition of the upper envelope. This argument uses only the strict outside inequality of a closed cap; it works for repeated projections and any multiplicities.

If a cap contains both actual endpoints of an upper-surface triangulation edge, it contains the whole lifted segment by convexity. That segment lies on the upper surface. Therefore the convex hull of the projections of its excluded labels is disjoint from the entire projected edge, including endpoints. This is stronger than excluding crossing chords.

More generally a downward cap containing any upper-surface point has mass at least the ordinary planar projected halfspace depth of that point. If a planar convex depth core is intersected by any upper triangulation edge, the two actual endpoint labels inherit this depth lower bound. The proof is (2), or equivalently comparison of the cap plane with an upper supporting plane.

## 2. A common centerpoint and three caps

Choose a weighted planar centerpoint \(c\) of the projected measure. For completeness, intersect the convex hulls of every subcollection of mass greater than \(2/3\). Any three such subcollections have a common label of positive mass, because the sum of the masses of their complements is less than one. Helly's theorem in \(\mathbb R^2\) gives a nonempty intersection, and any point in it serves as \(c\). This applies to arbitrary real weights, repeated projections, and affine spans of dimension at most two.

Assume \(d=d(P,\mu)<1/3\). For every pair of actual upper triangulation vertices, choose a cap of mass at most \(d\) containing it. In particular, such a cap exists for every upper edge. Its excluded support has mass at least \(1-d>2/3\); hence its projected convex hull contains \(c\). By (2) that convex hull is disjoint from the edge. It follows that \(c\) is on no edge of the triangulation, including the projected boundary. Thus \(c\) belongs to the strict interior of a unique projected triangle \(F\).

Let the three edges of \(F\) have shallow caps \(C_1,C_2,C_3\), and put
\[
 K=\bigcap_{i=1}^3 \operatorname{conv}\pi(P\setminus C_i).
\]
The set \(K\) is convex and contains \(c\). For each boundary edge of \(F\), one of the three factors is disjoint from that entire edge. Hence \(K\) is disjoint from the entire triangle boundary. If any point of \(K\) were outside the strict interior of \(F\), its segment to \(c\) would cross that boundary, contradicting convexity of \(K\). Consequently \(K\subset\operatorname{int}(F)\).

All labels outside the union \(C_1\cup C_2\cup C_3\) have projections in \(K\). Their mass is at least \(1-3d\), giving the concentration claim. If \(d\ge1/3\), inequality (1) is trivial because \(\tau(T)\ge0\). This establishes the entire statement. The same proof works with any common upper bound \(b<1/3\) on the masses of the chosen pair witnesses, giving concentration \(1-3b\), without requiring the witnesses to be minimum-mass.

The argument can also use the full projected depth core of level \(d\), defined as the intersection of projected convex hulls of subcollections of mass at least \(1-d\). Take the strict variant with mass bounds chosen consistently; the proof above only needs the centerpoint contained in every specific complement hull, and their intersection. In particular the intersection of all chosen pair-complement hulls is contained in the same strict face.

### Lower-dimensional projections

When projections are collinear but not all identical, use a weighted median projected point \(c\) in the intersection of the convex hulls of projected sets of mass \(>1/2\). The upper envelope over the projected line interval is a piecewise-affine concave chain. Some upper segment with actual endpoint labels contains \(c\) (or \(c\) itself is a vertex, in which case take that label and any other one). Equation (2) then prevents a cap of mass \(<1/2\) containing this chosen pair. Hence \(d\ge1/2\) in dimension one. If all projections coincide, a cap containing a top-height label contains all labels, so \(d=1\). No triangular concentration is asserted in these lower-dimensional cases.

## 3. Independent convex-projection proof via the upper dual tree

For strictly convex projections all original labels are upper-envelope vertices. Its projected upper triangulation is a triangulation of the convex polygon and the dual graph of its triangles is a tree of degree at most three. Assign each vertex's weight arbitrarily to one incident triangle. Take a weighted centroid node \(F\) of this tree, so each component after removing it has weight at most \(1/2\) (walk toward a component of weight greater than \(1/2\) until none exists).

For an edge \(e=ab\) of \(F\), write \(A_e\) for the open exterior arc beyond it (possibly empty for a boundary edge). Every vertex of \(A_e\) is incident only to triangles of the corresponding dual component, so its mass is at most \(1/2\). Every pair of vertices on opposite open arcs of a polygon diagonal has its projected segment cross the diagonal in its relative interior. As the diagonal is upper-surface, (2) shows a cap containing \(a,b\) cannot exclude a label from both open arcs. Equivalently it contains one full arc and both endpoints. Thus its depth is at least
\[
 \min\{\mu(A_e)+w_a+w_b,\ 1-\mu(A_e)\}.
\]
For the three edges of centroid \(F\), the first arguments sum to \(1+\mu(F\text{'s three vertices})\), while each second argument is at least \(1/2\). Some edge therefore certifies depth at least \(1/3\). This alternative proof is included to explain why a naive extension of the closed-arc sum to general interior projections would be incorrect; the upper-face concentration theorem above is the appropriate general replacement.

## 4. Independent crossing-group lower bound

Let disjoint groups \((A_i,B_i)\), \(i=1,\ldots,m\), of positive mass have the following projected crossing property: every segment connecting a label of \(A_i\) to one of \(B_i\) strictly intersects every such segment of a different group, with the intersection in both relative interiors. They need not exhaust \(P\). Write
\[
 t_i=\min(\mu(A_i),\mu(B_i)),\quad T=\sum_i t_i,\qquad
 s_i=\frac{\sum_{p\in A_i}w_p^2}{\mu(A_i)}
       +\frac{\sum_{q\in B_i}w_q^2}{\mu(B_i)}.
\]
Then
\[
 d(P,\mu)\ \ge\
 \frac{\sum_i t_i s_i+\sum_{i<j}t_i t_j}{T}.                    \tag{3}
\]
In particular, dropping the nonnegative self-mass term gives
\[
 d(P,\mu)\ge\frac12\left(T-\frac{\sum_i t_i^2}{T}\right).
\]

For each group draw its endpoints independently from the normalized restrictions to \(A_i,B_i\). For a realized segment \(e_i\), choose a minimum-mass cap containing it. Its mass inside its own group is at least the two selected labels' combined mass, whose expectation is \(s_i\). At a projected crossing with \(e_j\), if the lifted height of \(e_i\) is at least the lifted height of \(e_j\), the cap containing \(e_i\) must contain at least one endpoint of \(e_j\): otherwise both endpoints of \(e_j\) strictly above the cap plane give its interpolated height strictly greater than the cap plane at the crossing. Conditional on \(e_i\), the probability of this height comparison is therefore at most
\[
 \frac{\mu(C\cap A_j)}{\mu(A_j)}
 +\frac{\mu(C\cap B_j)}{\mu(B_j)}
 \ \le\frac{\mu(C\cap(A_j\cup B_j))}{t_j}.
\]
Sum over disjoint groups and average over \(e_i\), multiply by \(t_i\), then sum over \(i\). For each \(i<j\) the two comparison probabilities sum to at least one (ties cause no problem). Using the upper bound \(d\) on cap masses proves (3). The same argument applies to any selected caps and their common maximum mass.

For \(N=2m\) equally weighted points with strictly convex projections, pair opposite cyclic labels. All group segments cross one another; \(t_i=1/N\), \(s_i=2/N\), giving \(d\ge (m-1)/(4m)+2/N\). For arbitrary weights in convex projection this yields \(d\ge1/4\) by the following explicit clone approximation, though the stronger \(1/3\) result above supersedes it.

For each projected convex vertex \(p_i\), choose a strict exposing planar normal \(n_i\) in the interior of its outer normal cone, and let \(v_i\) be its right-angle rotation. Replace the point by several nearby projections
\[
 x_{i,t}=p_i+\epsilon t v_i-\epsilon^2t^2 n_i,\qquad 0\le t\le1,
\]
with distinct rational \(t\). For each such \(t\), \(n_i+2\epsilon t v_i\) strictly exposes that projection within its own cluster, since the relative dot difference for another parameter \(s\) is \(-\epsilon^2\|n_i\|^2(s-t)^2\). The strict separation from all other original vertices persists for sufficiently small \(\epsilon\), uniformly in \(s,t\in[0,1]\). Thus all new projections are strictly convex vertices. Give them the original support's height, or tiny perturbations thereof if desired. Strictify a chosen cap for every original pair, and use a cap containing its macro label for same-cluster pairs. Because these finitely many witnesses have positive margins, take \(\epsilon\) small enough to preserve every witness trace on all clones. Approximate the original weights by positive rational multiples of \(1/N\), with \(N\) even, and use those multiplicities. Each chosen-clone-pair witness has mass at most \(d(P,\mu)+o(1)\). Apply the equal-weight estimate then let \(N\) grow. This proves the claimed weighted special case without conflating convex projection with general spatial convexity.

## 5. Exact controls

The companion self-contained JS replay uses BigInt homogeneous rational lines and points. For each of the fixed exact EGSW 28 projected coordinates, lift to the paraboloid. For every pair enumerate the complete rational plane-through-pair slope-pencil intervals, and use an integer affine score perturbation to make both endpoints and the full chosen trace strict. For this paraboloid or any convex projection stock the pencil minimum is the true cap-pair minimum, by interpolation to an exposing slope of the higher-score endpoint; for the general crossing-group bank only a valid selected cap is needed.

The replay checks uniform and perturbed unequal weights, constructs every upper face from actual supporting triples, and intersects all chosen pair-complement projected convex hulls by exact rational polygon clipping. It chooses an actual rational point in this nonempty intersection, verifies strict containment in a single upper triangle, checks every upper edge is disjoint from its chosen complement convex hull, and computes the three edge-cap union and all strictly interior projected labels. A further bank creates a new actual coplanar upper-face support point by an arbitrarily small rational move from a vertex into that face. All old strict witnesses are retained on the new label by explicit sign-preserving integer scaling (and used for its new pair witnesses), and the upper face is triangulated using that coplanar point. This explicitly tests a nontrivial upper-face refinement without relying on general-position assumptions.

The three concentration controls are:
\[
\begin{array}{l|r|r|r|r}
 &\text{total mass units}&b\text{ units}&\text{strict interior mass}&
       \text{guaranteed mass}\\\hline
 \text{EGSW uniform}&2800&700&2500&700\\
 \text{EGSW unequal}&2908&741&2594&685\\
 \text{EGSW coplanar refinement}&28001&7001&25000&6998
\end{array}
\]
There are eight further arbitrary-height integer convex-projection banks with 5–12 labels, each verifying the exact maximum upper-edge closed-arc lower bound is at least a third of the total weight, and every individual bound is below its actual pair minimum. A 16-label crossing-group bank has four disjoint groups, 96 exact projected crossings and lifted-height comparisons, and verifies all higher-cap endpoint implications. Total counters include 24,540 plane-pencil intervals, 623,976 exact strict score signs, 220 polygon clipping steps, and 296,696 upper support comparison tests.

These are exact finite reality controls for the proof, not evidence of a new universal numerical value of \(\delta_{\downarrow}\). The value \(3/14\) is still the global known upper bound used here; the new results restrict possible improvements and improve bounds on the named geometric subclasses.
