# C6: bounded-contact tangent substitutions and a linear normal-edge selector budget

## 1. Geometric statement

Let \(P=\operatorname{conv}(p_1,\ldots,p_m)\) be a fixed full-dimensional simplicial inscribed 4-polytope on the unit sphere \(S^3\). Let \(k_i\) be arbitrary positive integers. At each macro vertex \(p_i\), choose distinct tangent velocity labels \(u_{ia}\in p_i^\perp\), \(1\le a\le k_i\), and actual sphere points
\[
        x_{ia}(\epsilon)=p_i+\epsilon u_{ia}+o(\epsilon)
        \quad(\epsilon\longrightarrow0^+).
\]
The finite velocity stock at each macro is required either to have at most \(r\) labels, or to have full affine dimension three inside its tangent space and at most \(r\) **labels** on each of its proper two-dimensional hull facets. Labels in the relative interiors of hull edges or facets are counted. The cap \(r\ge3\) is fixed only when an asymptotic consequence is desired. In particular the no-four-coplanar full-rank case has \(r=3\).

Let \(H\) be any graph of actual macro edges such that every old tetrahedral facet of \(P\) contains an edge of \(H\), and let \(\Delta\) be its maximum degree. Taking all macro edges is always permitted, with \(\Delta\le m-1\).

There is a graph \(G\) on all fine labels, defined entirely from the macro stock, velocity stock and \(H\), with the following properties:
1. For all sufficiently small \(\epsilon>0\), every true fine-polytope facet touching at least two different macro stocks contains an edge of \(G\). In particular this holds for every strict tetrahedral facet. It even allows nonsimplicial fine facets.
2. Every induced subgraph on a subset \(U\) of labels satisfies
\[
                   |E(G[U])|\le C(r+r^2\Delta)|U|              \tag{1}
\]
for a universal constant \(C\).
3. If at every old facet normal the maximizing velocity within each incident macro is unique, that old tetrahedron has exactly one actual four-distinct-macro fine facet for sufficiently small \(\epsilon\). The chosen vertices at the endpoints of any fixed old edge occur in only \(O(k_i+k_j)\) distinct pairs across all its incident old facets. This linear state count is sharp in order.

Thus the entire new cross-macro facet family, not merely preselected \(2+2\) constraints, has uniformly bounded weak chromatic number for bounded \(r,\Delta\). No conclusion is asserted for new facets entirely inside a single macro stock without a separate internal constraint. The bounded contact cap is a substantive condition: arbitrarily large tied velocity faces, higher-order degeneracies, and nonseparated multiscale constructions are not covered.

## 2. Fine facet limits and repeated macro labels

For a true fine-polytope facet choose an outward unit supporting normal \(n_\epsilon\). For any arbitrarily-small sequence of such facets we can pass to a subsequence with the same finite label set and a convergent sequence of normals \(n_\epsilon\to n\in S^3\). The supporting inequalities limit to
\[
                n\cdot p_i=\max_j n\cdot p_j
\]
for every included macro \(i\). For any included fine label \((i,a)\), comparison with another label from the same macro and division by \(\epsilon\) gives
\[
                           n\cdot u_{ia}\ge n\cdot u_{ib}
                           \quad\text{for all }b.              \tag{2}
\]

If there are at least two included macros, the projection of \(n\) to \(p_i^\perp\) is nonzero at every included macro. Indeed \(n=p_i\) exposes only \(p_i\) among distinct unit sphere points, while \(n=-p_i\) does not maximize at \(p_i\) when there is any other macro. These are the only unit normals perpendicular to the tangent space. Therefore (2) exposes a proper face of a full-dimensional tangent velocity hull. Every such proper face lies in a two-dimensional facet of that hull, so all its velocity labels number at most \(r\).

Define an internal-macro graph by putting a clique on the label set of each two-dimensional facet of the velocity hull (or the whole clique when \(k_i\le r\)). Whenever a multi-macro fine facet includes two or more labels from one macro, (2) implies it contains an edge of this graph. Compactness of the unit normals and finiteness of all fine label sets show that the implication holds uniformly for every sufficiently small scale: otherwise a counterexample sequence would yield a limiting exposing normal satisfying (2) and contradicting the definition of the graph. This argument uses only a uniform \(o(\epsilon)\) remainder for the fixed finite stock, so it also holds over all realizations with a prescribed vanishing relative error bound.

### Hereditary budget of proper-face cliques

For a three-dimensional convex polytope with \(s\) true vertices, its planar boundary graph has \(O(s)\) edges and face incidences. Among a stock of \(k\) labels, a label in the relative interior of a hull edge belongs to exactly two facets, a label in the relative interior of a facet belongs to exactly one, and an interior label belongs to none. Thus the total facet-label incidence count is \(O(k)\), even when there are labelled nonvertices. The sum of edge-label incidences is also \(O(k)\). With at most \(r\) labels per facet, the sum of the clique sizes in edges is \(O(rk)\).

This bound is hereditary, despite new hull facets possibly becoming larger after deletion. Take a retained set \(U_i\) of velocity labels. Any surviving old clique edge came from a supporting plane of an old facet \(F\). That plane now exposes \(U_i\cap F\), still of size at most \(r\). If all retained labels lie in that plane, \(|U_i|\le r\), and the entire graph has at most \((r-1)|U_i|/2\) edges. Otherwise the exposed set is a proper face of \(\operatorname{conv}(U_i)\). Because the two surviving labels have distinct velocity points, this proper face has dimension at least one; in dimension three it is a facet or an edge, and in dimension two it is an edge. Count the cliques on new proper faces having at most \(r\) stock labels only. The same linear incidence argument bounds all these edges by \(O(r|U_i|)\). If the retained hull has dimension at most one, a proper face cannot contain two distinct labels, so either no edge survives or the preceding all-in-one-plane case applies. This proves the required hereditary linear term for all repeated-macro cases.

## 3. Four distinct macros: the genuine normal polygon of a macro edge

In the remaining case all included fine labels come from different macros. Their limiting exposed old face must contain at least four old vertices because a true 3D facet of a full-dimensional fine 4-polytope has at least four. Since \(P\) is simplicial, that face is an old tetrahedral facet \(F\), and there are exactly four included macros. Its outward unit normal \(n_F\) is unique. Equation (2) says that each fine label used belongs to the set of velocities maximizing the corresponding old facet-normal score.

For a fixed actual edge \(e=\{i,j\}\) of \(P\), take its pointed three-dimensional normal cone
\[
       C_e=\{n:n\cdot(p_i-p_j)=0,\quad
                      n\cdot(p_l-p_i)\le0\ \forall l\}.
\]
Let \(z\) be any point strictly inside \(P\), and slice by the positive functional \(h(n)=n\cdot(p_i-z)=1\). It is strictly positive on the nonzero cone, by the supporting inequality and interiority. The slice is a compact two-dimensional convex polygon \(K_e\). Its vertices are precisely the outward normals of the old facets containing \(e\), normalized to \(h=1\). To see this directly, the extreme rays of this 3D cone are just rays with at least two independent active linear constraints in the edge-orthogonal subspace. Together with \(p_i-p_j\) these constrain three independent vertex differences and expose an old 3D face containing \(e\). Conversely each such facet supplies these three independent equalities and hence an extreme ray. The cone has dimension three by the ordinary supporting-face dimension property (equivalently the dual face of an actual edge has dimension two in the polar 4-polytope).

On the affine plane of \(K_e\), the scores \(n\cdot u_{ia}\) form a bank of \(k_i\) affine functions of two real parameters; the other endpoint similarly has \(k_j\) functions. We bound the number of distinct synchronized maximizing **label sets** along the polygon boundary, including ties. The argument is not a bound on the entire 2D overlay, which can be quadratic.

An affine function bank on \(\mathbb R^2\) is the linear evaluation of its coefficient points in \(\mathbb R^3\) against \((s,t,1)\). Its maximum is supported by an exposed face of their coefficient convex hull. Labels attaining the maximum are exactly the labels on that exposed face, including nonvertex ones and possible coincident coefficient points. The space of parameters with any one fixed exposed face is the slice of the relative interior of its normal cone. A nontrivial tie between distinct coefficient points is confined to an affine line (or has no solution); faces of coefficient dimension at least one give convex one- or zero-dimensional tie strata. A 3D hull has \(O(k_i)\) edges and facets by planarity; lower-dimensional hulls have the same linear face bound. Identical coefficient copies can be grouped and all their labels kept. Thus the one- and zero-dimensional strata separating maximum-set regions have total count \(O(k_i)\). Each line interval, ray or line stratum meets a convex polygon boundary in at most two points or lies along one boundary segment; the endpoints of an overlap are counted as breaks, and its relative interior has fixed maximum set. Isolated point strata give at most one additional break each. Apart from these \(O(k_i)\) points, maximum-set labels are constant on every open boundary arc, or on an entire boundary if there are no breaks at all.

Applying this to the two banks produces only \(O(k_i+k_j)\) distinct pairs of maximizing label sets on \(\partial K_e\), counting the open arcs and their breakpoints separately. Each set has size at most \(r\) for the original banks: any nonzero normal in the edge cone supports both macros, so it is nonconstant on each full-dimensional tangent hull by the sphere argument in §2. Small banks satisfy the cap automatically. Hence the total number of distinct fine-label pairs, one from each incident macro and both maximizing at some old incident facet normal, is at most
\[
                          C_0 r^2(k_i+k_j).                   \tag{3}
\]
When all relevant maxima are unique, the factor \(r^2\) can be replaced by one: only \(O(k_i+k_j)\) strict winner states occur. This proof covers both linear-stratum tangencies and exact ties, without assuming generic normal positioning on the boundary.

Include in \(G\) all such cross pairs for each macro edge \(e\in H\). Every old tetrahedron has an edge of \(H\) by hypothesis; every all-distinct-macro actual fine facet is therefore hit by one included cross pair. The same finite subsequence argument as §2 proves the uniform sufficiently-small assertion for all such actual facets.

### Hereditary cross-pair budget

If a cross pair survives a deletion, use an old facet normal at which its two velocity labels were both maximizing. At that normal either endpoint's new maximum equals its original maximum because an original maximizing label survived; the complete reduced maximizing set is exactly the original one intersected with the retained labels. Its size is still at most \(r\). Rebuild each of the two affine function banks on the retained subset. The boundary-state bound remains \(O(|U_i|+|U_j|)\), regardless of possibly larger new tie sets at other directions. Every reduced boundary state used by a surviving old pair has both tie counts at most \(r\), for the reason just given. Thus the surviving pairs on \(e\) number \(O(r^2(|U_i|+|U_j|))\). If one bank is empty, there are no surviving cross pairs. Summing over edges of \(H\) charges each label at most \(\Delta\) times. Together with §2 this gives (1).

## 4. Actual four-distinct-macro lifts and sharp selector order

When all relevant old facet-normal maxima are unique, for an old tetrahedron \(F\) choose the four maximizing fine labels. They are affinely independent for sufficiently small \(\epsilon\) because the four macro vertices are affinely independent. Their hyperplane normal can be chosen continuously to converge to \(n_F\). Every outsider from a macro not in \(F\) has the old positive supporting gap. Each outsider within an included macro loses by \(\epsilon\) times its strict first-order velocity gap plus \(o(\epsilon)\). Thus the chosen four labels form an actual true strict fine facet. Conversely the limit argument forces these particular maxima for any all-distinct-macro actual facet lifting \(F\), so this lift is unique. This proves that the pair count above governs actual, not formal, supports in the strict case.

The linear pair-state order cannot be improved to \(o(k_i+k_j)\) in general. Inscribed cyclic 4-polytopes with arbitrarily large vertex number have edges on arbitrarily many old facets. For a direct rational family use stereographic sites \((t,t^2,t^3)\) with positive distinct rational \(t\), producing unit sphere points. The equivalent homogeneous lift rows are \((1,t,t^2,t^3,t^2+t^4+t^6)\). Subtract the \(t^2\) column; all ordered five-determinants have the same strict Vandermonde sign because the fourth divided difference of \(t^4+t^6\) is positive on the positive axis. In particular any four roots formed by two disjoint consecutive index pairs have a supporting score of constant strict sign on outsiders (the determinant sign is the product of the four root differences times the strict divided difference). Fix the first adjacent pair; every other consecutive pair disjoint from it gives one such facet, so its genuine normal polygon has unbounded vertex count.

Choose any \(k\) different target vertices \(z_1,\ldots,z_k\) of that normal polygon in two affine coordinates. The scores \(2z_a\cdot z-\|z_a\|^2\) make each \(a\) the unique maximum at its own target vertex \(z_a\). Every affine function on the normal slice can be represented by scalar product with a true tangent velocity at endpoint \(i\): the linear projection from the three-dimensional subspace \(n\cdot(p_j-p_i)=0\) onto \(p_i^\perp\) is invertible because its kernel would be a multiple of \(p_i\), which is not in the subspace (\(p_i\cdot(p_j-p_i)=p_i\cdot p_j-1\ne0\)). An affine function on the \(h=1\) slice is a linear functional on this subspace. Therefore the \(k\) scores are realized by \(k\) tangent velocity labels. Arbitrarily small generic perturbations preserve the finitely many strict target inequalities, can enforce full velocity general position and can avoid all remaining old facet-normal ties. Give endpoint \(j\) a singleton velocity bank, and use singletons at the other macros if desired. Section 4's strict lifting argument gives at least \(k\) distinct actual selected pairs at the fixed macro edge. All choices can be rational when the sphere macro points are rational. This is the claimed sharp linear order for the one-edge state budget.

## 5. Balanced projective recursive construction obstruction

There is a useful real multilevel consequence. Consider a finite rooted cluster tree of maximum depth \(D\) in which each internal node is constructed by a sufficiently small instance of the above substitution on a fixed simplicial inscribed macro stock, with at most \(B\) children. Child point stocks are actual inscribed finite stocks, not hypothetical hypergraphs. Assume every local substitution has the stated full-dimensional velocity contact cap \(r\), or its small-bank exception, and that the internal facet structures used for the substitutions persist in the final point stock. Then the final actual simplicial fine 4-polytope has
\[
          \alpha \ \ge\
        \frac{N}{1+C_1 D(r+r^2(B-1))}.                         \tag{4}
\]
Here \(\alpha\) denotes a largest label subset containing no full facet tetrahedron.

For each internal node \(v\) form the cross-facet graph proved above, taking all its macro edges if necessary. Transfer the graph to the corresponding unchanged label set in the final stock. Every genuine final tetrahedral facet, viewed in its smallest containing cluster tree node, is a strict supporting tetrahedron also in that node's point substock. If the node has a full-dimensional hull, it is a facet there and spans at least two of that node's child groups by minimality; the node graph meets it. If that node has only four labels, a single arbitrary pair can be added; smaller nodes cannot contain the tetrahedron. We use the full-dimensional node assumption for stocks with at least five labels, as in the generic physical subclass below. Since the tetrahedron is strictly exposed in the whole stock, all outsider inequalities remain strict on deleting other labels; no inference from an arbitrary convex-hull subdivision is made.

Take the union of node graphs. For any retained global subset \(U\), sum the hereditary bound (1) over nodes on each depth level. Their label sets are disjoint on a level even in unbalanced trees. Thus the induced union graph has at most \(C D(r+r^2(B-1))|U|\) edges (including the harmless four-label cases). Its degeneracy is at most twice this coefficient. Greedy coloring avoids monochromatic tetrahedra; selecting a largest color proves (4). In particular, bounded \(r,B\) and depth \(D=O(\log N)\) imply \(\alpha=\Omega(N/\log N)\). Recursive generic tangent clustering of bounded branching and balanced depth cannot give a polynomial independent-set saving.

The physical hypotheses are nonvacuous and cover the usual bottom-up stereographic cluster recursion with a generic pole. In a chosen sphere orientation let a child stock have coordinates \(x=z p+v\) with \(v\perp p\), and project from \(-p\) to \(u=v/(1+z)\). Dilating \(u\) by \(\rho>0\) and inversely projecting gives
\[
       x'=\frac{((1-\rho^2)+(1+\rho^2)z)p+2\rho v}
                    {(1+\rho^2)+(1-\rho^2)z}.
\]
This is an invertible projective transformation of homogeneous sphere coordinates; the denominator is strictly positive on the entire unit sphere (its minimum on \(z\in[-1,1]\) is \(2\min(1,\rho^2)>0\)). It preserves all convex supporting-face incidence of its finite stock and of all its subsets, because a supporting affine form transforms with one common positive row denominator factor. Its first-order expansion is \(p+2\rho u+O(\rho^2)\). A child may first be rotated so that the pole is not a child label. If that child stock is generic, any four child sphere points are affinely independent and determine a proper hyperplane section of the sphere. Four stereographic points are coplanar exactly when the pole lies on this same section (the inverse image of an affine plane is a sphere hyperplane section through the pole, by the stereographic formula). Avoid the finitely many such sections when choosing the pole. This gives full tangent general position when the child has at least four labels, and hence contact cap \(r=3\). One can also avoid finitely many old facet-normal tie equalities by small rotations, although the theorem does not require doing so.

At each bottom-up step choose the next scale sufficiently small after all child projections and velocities are fixed. Arbitrary additional generic rational sphere perturbations of \(O(\rho^2)\) size preserve the one-step graph guarantee by the limiting argument of §2; choose them small enough also to preserve all earlier generic descendant face inventories (their finite determinant signs are strict). This produces actual full-dimensional generic stocks and preserves the local node graph statements in the final projective stock. The recursive conclusion is not asserted for a degenerate arbitrary family whose internal face data might change, or for an unbalanced hierarchy with depth comparable to \(N\).

## 6. Exact independent controls

The companion literal Python replay constructs genuine rational unit-\(S^3\) points by stereographic scaling and rational orthogonal Householder tangent frames. It computes the old and actual fine facet sets from homogeneous integer cofactors, verifies cyclic edge normal polygon orders by exact signed planar orientation of the normalized actual outward normals, checks all fine cross-facet coverage, and independently recomputes the maximum-label sets when many arbitrary subsets of the banks are retained.

The replay includes generic full-rank banks with all four actual fine-facet distribution types (\(1+1+1+1,\ 2+1+1,\ 2+2,\ 3+1\)); an actual bottom-up two-level stock whose entire child facet inventory survives the genuine projective stereo dilation; a rational cyclic-4 macro stock where the actual edge-cone score construction reaches eight different chosen pair states on a ten-vertex normal polygon and all eight lifted tetrahedra exist; and a bounded-contact rank-three velocity cube with a labelled proper-face-interior point and five tied first-order winners at a genuine old facet normal. The last stock uses smaller-order physical perturbations retaining its tied first-order structure. The result is the analytic theorem above; the finite controls are not substitutes for the boundary-stratum or hereditary proofs.
