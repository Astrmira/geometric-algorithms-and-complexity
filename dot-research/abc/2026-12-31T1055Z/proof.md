# C6: radial lexicographic lifting has an exact interval-side language and an \(\Omega(n/\log n)\) independence obstruction

## Theorem and scope

Take any finite sequence \(u_1,\ldots,u_n\in\mathbb R^3\setminus\{0\}\), with every triple linearly independent, without assuming the directions lie in a common hemisphere. Form physical points \(P_i=R_i u_i\), where the positive radii are sufficiently separated in their insertion order to have the following radial lexicographic determinant signs: for every sorted four-tuple the affine determinant is dominated by the term whose constant entry is from its smallest index, and for every sorted five-tuple the cospherical determinant is dominated by the term whose constant entry is from its smallest index and whose squared-norm entry is from the largest. This finite condition is realizable for every such stock by \(R_i=M^i\) with \(M\) sufficiently large (section 1). It also describes any radii, not necessarily chosen by that explicit power law, with these determinant signs.

Inverse stereographically project the physical stock onto \(S^3\) and add the pole, obtaining a rational inscribed simplicial four-polytope \(Q\) whenever the physical data are rational. If \(m\) of the directions lie in a common open hemisphere and \(m\ge4\), then
\[
 \alpha(Q)\ \ge\
 \left\lceil\frac{m-1}{6\lceil\log_2 m\rceil+1}\right\rceil.
\]
In particular some open hemisphere contains \(m\ge\lceil n/2\rceil\), so \(\alpha(Q)=\Omega(n/\log n)\) uniformly for this entire radial lexicographic architecture, even with freely changing directions. This rules out a polynomial independence saving \(\alpha=O(n^{1-\delta})\) by this architecture alone, for any fixed \(\delta>0\). The independent set constructed here consists exclusively of physical labels, not the added pole.

The new ingredient is an exact four-index interval-side language for the Delaunay tetrahedra, and a dyadic cover of that language by extended planar historical-hull graphs. It is not the prior fixed-direction extreme-height obstruction, nor a general obstruction for all inscribed four-polytopes. It includes directions not all in one hemisphere and projected directions not in convex position.

## 1. Literal dominant determinant signs

Write \(D(i,j,k)=\det[u_i,u_j,u_k]\) using the three direction vectors as rows. For the rows \((P_i,1)\), the affine four-row determinant on sorted indices \(i<j<k<l\) has leading term
\[
 -R_jR_kR_l D(j,k,l).                                    \tag{1}
\]
This is the Laplace term along the final column obtained by taking its entry in the first row. All other terms omit a larger radius and include the smallest radius instead. For the rows \((P_i,\|P_i\|^2,1)\), the cospherical five-row determinant on sorted indices \(i<j<k<l<h\) has leading term
\[
 +R_jR_kR_l R_h^2\|u_h\|^2 D(j,k,l).                     \tag{2}
\]
Here expand the last entry of the first row, and then the fourth entry of the fourth remaining row; both signs are positive. Every other term assigns the norm column to a smaller radius or the constant column to a larger radius.

For \(R_i=M^{i}\), the exponent of the term (1) is uniquely largest because the omitted smallest index minimizes the omitted power. In (2) the exponent is the sum of the five indices plus the index assigned to the norm column minus the index assigned to the constant column; its maximum occurs uniquely at largest minus smallest. In both expansions all lower terms have at least one lower power of \(M\). The leading coefficients are nonzero by general position of the directions. A single sufficiently large \(M\) therefore gives these signs for every finite tuple. When all direction vectors are integers with coordinates bounded in magnitude by \(B\ge1\), the absolute coefficient bounds are \(6B^3\) for (1) and \(18B^5\) for (2), with at most 4 and 20 choices of the row(s) in the expansions. The integer leading coefficient has magnitude at least one, so for example \(M=1000B^5+1\) is more than sufficient simultaneously. Rational direction vectors may be independently cleared of denominators by positive scalings. This gives literal rational realizations at bit length \(O(n\log(2+B))\) for integer directions; no logarithmic-bit-in-\(n\) claim is made.

These signs ensure no physical four-point coplanarity and no five-point cosphericity. Inverse stereographic projection with the pole thus gives an actual inscribed simplicial 4-polytope: its facets without the pole are exactly the finite empty-sphere Delaunay tetrahedra, and its pole facets join the pole to each physical supporting hull triangle.

## 2. Exact interval-side language and bracketing

Fix a four-tuple \(i<j<k<l\). Its affine orientation sign is \(-\operatorname{sgn}D(j,k,l)\). For an additional label \(r\) append its cospherical row last; the sign of the resulting 5-row determinant equals the sign from (2) on the sorted rows times \((-1)^{|\{t\in\{i,j,k,l\}:t>r\}|}\). Because the norm column is fourth and the appended row is fifth, its ratio to the affine determinant is the **negative** sphere power at \(r\). This can be checked by subtracting the affine interpolant of the squared norm on the first four rows, then expanding along the norm column. Thus \(r\) lies strictly outside the circumsphere if and only if those two determinants have opposite signs.

Put \(s=\operatorname{sgn}D(j,k,l)\). The preceding signs give precisely these cases:
* \(r>l\) always lies outside.
* \(r<i\) (if any): the condition is \(\operatorname{sgn}D(j,k,i)=s\), independent of \(r\).
* \(i<r<l,\ r\ne j,k\): the condition is \(\operatorname{sgn}D(j,k,r)=-s\). For the three possible positions of \(r\), this follows by the odd/even row reordering and the corresponding permutation of the three middle direction rows; for example \(j<r<k\) uses \(D(j,r,k)=-D(j,k,r)\).

Hence the four-tuple is a genuine Delaunay tetrahedron **if and only if**
\[
 \begin{split}
 &i=1\quad\text{or}\quad \operatorname{sgn}D(j,k,i)=
                      \operatorname{sgn}D(j,k,l),\\
 &\operatorname{sgn}D(j,k,r)=-\operatorname{sgn}D(j,k,l)
       \quad(i<r<l,\ r\notin\{j,k\}).
 \end{split}                                             \tag{3}
\]
This includes the genuine exceptional first-label case, not just the intended or designated contact quadruples.

For fixed \(j,k\), and a sign \(s\) to be used at \(l\), there is no such tetrahedron if any \(j<r<k\) has sign \(s\). Otherwise \(l\) must be the first subsequent index after \(k\) of sign \(s\). The index \(i\) must be the last preceding index before \(j\) of that sign, or index 1 when there is no preceding such index (whether or not index 1 has that sign). Consequently at most two tetrahedra have these middle indices, and at most one if \(k-j>1\). Conversely this bracketing rule gives exactly (3). It is a second finite way to list all tetrahedra without any circumsphere numerical calculation.

For reference the pole facets may similarly be read from (1): a sorted physical triangle \(i<j<k\) is a supporting triangle exactly when the signs
\[
 \operatorname{sgn}D(i,j,k)\quad(r<i),\qquad
 -\operatorname{sgn}D(j,k,r)\quad(r>i,\ r\ne j,k)
\]
are all the same. We do not need to control them when constructing an independent set, since that set omits the pole.

## 3. Hemisphere projection gives ordinary planar side tests

Choose an open hemisphere containing \(m\) directions, and restrict the physical stock to those labels, in their original relative order. Any originally empty-sphere tetrahedron whose four labels survive is still empty-sphere on the restricted stock; the sign rules (1),(2) are also hereditary. Relabel its directions in their relative insertion order. Choose a linear functional positive on these directions and divide each vector by its value. In suitable affine planar coordinates on the resulting normalization plane, the direction determinant signs become ordinary oriented triangle-area signs, possibly with one fixed global orientation reversal. All three-direction determinants remain nonzero, hence these planar projections \(a_1,\ldots,a_m\) have no three collinear. A generic plane through zero divides the original directions into two open hemispheres, and one has at least \(\lceil n/2\rceil\); thus this restriction loses at most half of the labels.

Now omit the first label of the selected stock from the eventual independent set, so any relevant tetrahedron \(i<j<k<l\) has \(i>1\). By (3), the endpoints \(a_i,a_l\) lie strictly on the same side of the line through \(a_j,a_k\), and every other projected direction whose index is strictly between \(i,l\) lies strictly on the opposite side. This is the entirely planar interval-side language we will cover.

If the directions' planar projections are in convex position, there is a useful exact interpretation. Plot the cyclic angular rank of each direction as the circular horizontal coordinate, and its insertion index as vertical coordinate. The two sides of chord \(a_j a_k\) correspond to the two open cyclic arcs between the labels. For \(i>1\), (3) is precisely an empty cylindrical axis-rectangle with four distinct points on its four sides: \(i,l\) on the lower and upper edges and \(j,k\) on the two vertical edges, with no other point in that rectangle. The selected cyclic arc is the one containing \(l\). The exceptional first index may permit an extra outside bottom label, exactly as in (3). Neither this interpretation nor any rectangle-coloring theorem is needed for the following general planar proof; in particular we make no inference from arbitrary rectangle traces whose four extrema may be attained by only two points.

## 4. Extended historical visibility graph

For any ordered finite planar point stock with no three collinear, construct its *extended historical visibility graph* as follows. Insert points one by one. At the first two nontrivial steps connect the new point to all previous points (up to two). Later, if the new point is inside the old convex hull, add no edges. If it is outside, connect it to all old hull vertices visible from it, including the two tangency endpoints. Equivalently take the vertices on the visible boundary path of the old hull.

This graph is planar as a straight-line graph in the original projection coordinates. Every old added edge lies in the old convex hull, while the open segment joining the new exterior point to any of the indicated visible boundary vertices lies outside that old hull. (Visibility over a strictly convex polygon follows either from a separating support line or directly from the visible-chain characterization.) General position prevents overlap or unwanted intermediate collinear vertices. All newly added edges have a common endpoint and so cannot cross each other. The two tangent vertices become new boundary neighbors; every other old visible boundary vertex retires into the strict interior of the enlarged hull and can never return to any later larger hull. Thus there are at most two tangent edges per insertion, and at most one retirement edge charged to any old label over the whole history. The graph has at most \(3v-6\) edges for \(v\ge3\) by planarity, with the usual small-size interpretation, and **each induced subgraph also obeys the planar edge budget**.

The visibility property needed here is: if a line separates a new point strictly from all old points except one or two tied old boundary vertices, each such tied vertex is visible and gets an edge to the new point. The line supports the old polygon along a vertex or edge, and the open segment from the new point to that vertex is strictly on the opposite side of the support line from the old polygon. If there are fewer than three old points the statement follows from the initial complete connection rule.

This is stronger than the earlier ordinary historical-boundary graph: the additional retirement edges are needed if a chord endpoint becomes interior immediately when the outside direction is inserted.

## 5. Dyadic interval cover and independence

Build a balanced binary subdivision of the ordered selected indices into contiguous intervals, stopping at singletons. At every internal node \([p,q]\) with split between \(c,c+1\), insert the left block's directions in **reverse** index order and construct its extended historical visibility graph. Insert the right block's directions in **forward** index order and construct its extended historical visibility graph. Take the union \(G\) of these graphs for all internal nodes. This is only a graph on the direction labels; it is not claimed to be a geometric edge graph of the 4-polytope.

Consider a physical Delaunay tetrahedron \(i<j<k<l\) in the hemisphere stock that avoids index 1. Let the lowest dyadic node containing both \(i,l\) split them across its two children. Then \(i\) is in the left child, \(l\) in the right child, and all four indices are in this node's interval.

If \(j\) is in the left child, examine the **reverse** insertion at \(i\) in that block. Its old planar direction stock is exactly the indices \((i,c]\). By (3), the line through \(a_j,a_k\) places \(a_i\) on its own side and all old directional labels on the opposite side except \(a_j\) (and \(a_k\), if \(k\) is also in the left child), which are on the line. The line therefore supports the old stock at \(a_j\). The preceding visibility property forces the edge \(\{i,j\}\) into this reverse-insertion graph.

If \(j\) is in the right child, \(k\) is too. Examine the **forward** insertion at \(l\) in that block, whose old stock is the indices \((c,l)\). The identical line supports that stock at \(a_k\), separating \(a_l\) from all its other old labels except \(a_j,a_k\). Thus \(\{k,l\}\) appears in this forward-insertion graph. The two cases exhaust all possible splits of the four indices. So every relevant physical Delaunay tetrahedron contains a graph edge of \(G\).

At any one recursion level the generated child subblocks are disjoint vertex sets, each with a planar extended historical graph. There are \(L=\lceil\log_2 m\rceil\) levels. For every subset \(U\) of selected indices, the induced union graph \(G[U]\) has at most \(3L|U|\) edges, by summing its planar induced subgraph bounds at each level. Hence every nonempty induced subgraph has a vertex of degree at most \(6L\); the graph is \(6L\)-degenerate and can be properly colored with \(6L+1\) colors. Remove index 1 and take the largest color class. It has size at least \(\lceil(m-1)/(6L+1)\rceil\) and contains no entire relevant tetrahedron. It also contains no pole facet because it contains no pole. An actual facet of the original full inscribed stock on these labels would have been a surviving Delaunay tetrahedron in the restricted hemisphere stock. Thus the same independent set works in the original full hull. This proves the theorem.

## 6. A much stronger random product-direction obstruction

Suppose instead the directions are given by \(u_i=(a_i,1)\) with independent identically distributed planar \(a_i\) from a product of two non-atomic one-dimensional laws (up to any fixed invertible choice of hemisphere chart). Consider any radii realizing the radial lex signs, chosen separately for each prefix if necessary.

For a pair of middle indices \(j,k\) with \(k-j>1\), the existence of a tetrahedron in (3) requires that all direction projections with indices strictly between \(j,k\) lie on the same side of their chord. That is, \(\{a_j,a_k\}\) is an edge of the convex hull of the \(d=k-j+1\) consecutive directions. By exchangeability, its probability is exactly \(E h_d/\binom d2\), where \(h_d\) is the hull-vertex count of those \(d\) planar points. For \(d\ge3\) the projections are in general position, and a hull polygon has as many edges as vertices; each unordered label pair is equally likely to be an edge. The earlier product-distribution Pareto argument gives \(E h_d\le4H_d\) (four sign quadrants, and one-dimensional records after independently sorting the first coordinate). Every nonadjacent middle pair contributes at most one tetrahedron by section 2, while an adjacent middle pair contributes at most two. Therefore the expected number \(F_n\) of finite Delaunay tetrahedra is at most
\[
 E F_n\le 2n+4n\sum_{d=3}^{\infty}\frac{H_d}{\binom d2}
       =12n.
\]
The equality uses \(\sum_{d=2}^{\infty}H_d/[d(d-1)]=2\), by telescoping with \(H_d-H_{d-1}=1/d\); the \(d=2\) contribution is \(3/4\). This estimates actual tetrahedra, not just the designated examples.

In fact the same bound holds asymptotically almost surely for an infinite iid direction sequence. For each starting index \(j\) define the nonnegative infinite-window random variable \(X_j=2+\sum_{d\ge3}\mathbf1\{\{a_j,a_{j+d-1}\}\text{ is a hull edge of that window}\}\). It is stationary ergodic under the iid shift and has expectation at most 12 by the preceding summable calculation. Birkhoff's ergodic theorem implies \(n^{-1}\sum_{j=1}^nX_j\to E X_1\le12\) almost surely. Since \(F_n\le\sum_{j=1}^nX_j\) for every prefix, eventually \(F_n\le13n\) almost surely. The assertion is uniform over the post-chosen radii as long as they satisfy the specified finite sign condition, not an assertion that one geometric ratio \(M\) stabilizes all random infinite prefixes.

For a fixed realized stock with \(F_n\) physical tetrahedra, choose each physical label independently with probability \(1/4\) (do not choose the pole) and delete at most one label per fully selected tetrahedron. The expected remaining independent-set size is at least \(n/4-F_n/256\). Thus the expected independence number under iid product directions is at least \(13n/64\); for almost every iid infinite direction sequence, all sufficiently large prefix radial-lex stocks have \(\alpha\ge51n/256\). In particular this random regime cannot even give vanishing independence fraction. This stronger random conclusion is distribution-specific; the deterministic dyadic theorem is unrestricted on direction geometry in the radial-lex class.

## 7. Independent, literal exact controls

The standalone Python replay constructs integer physical points with the displayed \(M\), and tests 3,614 affine and 4,921 cospherical sorted minors against the independent direction-only expressions. It uses 18 actual stocks (168 physical sites) covering arbitrary planar point sets, arbitrarily permuted convex-direction polygons, and mixed signs with directions not all in the fixed test hemisphere. It enumerates all actual Delaunay tetrahedra by exact determinant powers (24,605 signs), and all actual inverse-stereographic hull facets including the pole using homogeneous integer supports (42,675 signs). All 302 Delaunay tetrahedra and 496 actual facets agree with formulas (3) and the pole formula, including the first-index boundary cases. Independent bracketing agrees exactly.

For the larger z-hemisphere in each stock the replay recomputes the literal restricted Delaunay signs (10,710), verifies all 181 surviving original tetrahedra lie among the 208 restricted tetrahedra, and applies both the chord signs and the graph proof. It constructs the two extended history graphs at every dyadic split (258 subblocks), checking the actual visible polygon chains, two tangents and one-time retirement events (eight actual retirement edges), and 132 strict segment noncrossing comparisons. The relevant 113 nonfirst restricted tetrahedra each have the predicted specific \(\{i,j\}\) or \(\{k,l\}\) edge at their lowest split. The union-graph degeneracy coloring supplies independent sets of total 50 labels across the stocks and the literal surviving facet inventory is checked. The angular-rank cylindrical rectangle characterization is independently compared with the direction-bracketing rule on all normalized convex-direction permutations of sizes 4–8, totaling 2,955 permutations and 28,945 rectangle/edge incidences. Every test passed native Python using exact determinant/integer arithmetic.

This package supplies a rigorously scoped new obstruction to another broad family of proposed C6 constructions, with no claim of having solved the unrestricted inscribed four-dimensional independence problem.
