# C6: a uniform zone-theorem obstruction for factored quadratic-pencil facets

## Statement and scope

Let \(P\) be any finite set of distinct points of \(\mathbb R^2\), and consider the four-dimensional quadratic graph lift
\[
 \Phi(x,y)=(x,y,q_1(x,y),q_2(x,y)),
\]
where \(q_1,q_2\) are real polynomials of total degree at most two. Count only actual vertices of \(Q=\operatorname{conv}\Phi(P)\), and assume \(Q\) has dimension four. Let \(n\) denote the number of these vertices. A facet is called **factored** if its supporting score, pulled back to the parameter plane and oriented nonnegative on the stock, is a product \(L_1L_2\) of two real affine linear forms. This includes fixed pencils containing a positive definite quadratic, but it also allows arbitrary other pencils or parameter degeneracies.

There are \(O(n)\) such facets, with an absolute constant independent of the stock and the pencil. Moreover, there is a graph \(G\) on these \(n\) vertex labels of universally bounded degeneracy such that every factored facet contains an edge of \(G\). In particular these facets admit a weak coloring with an absolute constant number of colors and a common independent set of size \(\Omega(n)\). Non-simplex facets are allowed in this statement.

This addresses a natural potential C6 construction based on products of primal lines or opposite vertices of dual arrangement cells: a fixed quadratic pencil cannot obtain the polynomial independent-set saving by these supports alone. It does **not** bound irreducible conic scores in the same pencil, all facets of an arbitrary quadratic graph lift, or all inscribed 4-polytopes.

## 1. The two fixed direction cuts

We may discard nonvertex stock labels before the argument. The affine dimension-four assumption implies that the remaining planar labels span the parameter plane. Write gradients \(u_i=(a_i,b_i)\) for \(L_i(x,y)=a_ix+b_iy+c_i\).

The space of homogeneous quadratic parts of all supporting scores pulled back from the lift is contained in a fixed subspace \(W\) of dimension at most two in the three-dimensional space of binary quadratic forms. Choose a nonzero real symmetric matrix \(S\) annihilating that pencil under the symmetric-matrix trace pairing. Because the homogeneous quadratic matrix of \(L_1L_2\) is \((u_1u_2^{\mathsf T}+u_2u_1^{\mathsf T})/2\), every factored support satisfies
\[
                       u_1^{\mathsf T} S u_2=0.                 \tag{1}
\]
We need a fixed list of at most two linear cuts through the origin in the gradient plane such that the closed segment joining \(u_1\) and \(u_2\) meets one cut whenever (1) holds. This elementary assertion is uniform even when the pencil is degenerate.

Use a real invertible linear change of gradient coordinates to put \(S\) into its Sylvester congruence normal form, up to a harmless nonzero scalar. If \(S\) is definite, take \(S=I\) and cut along the two coordinate axes. Two vectors in the same open quadrant have strictly positive scalar product, so any orthogonal pair either touches a cut or has opposite signs in some coordinate. If \(S\) is indefinite, take \(S=\operatorname{diag}(1,-1)\). Cut by \(a+b=0\) and \(a-b=0\); in the coordinates \(v=a+b,w=a-b\), equation (1) is \(v_1w_2+w_1v_2=0\). If both endpoint signs agree in both nonzero coordinates, the two summands have the same strict sign, a contradiction. If \(S\) has rank one, take \(S=\operatorname{diag}(1,0)\) and cut by the first coordinate zero; one endpoint necessarily lies on this cut. Pull the chosen cuts back by the fixed linear change.

All cuts are thus genuine linear equations \(\nu\cdot u=0\), chosen once for the entire stock. No dependence on the supporting line intercepts, precision, or individual facet is needed.

## 2. The projective dual sign cell

Use coefficient projective plane \([a:b:c]\). The planar label \(p=(x,y)\) determines its incident projective line
\[
                      D_p:\quad ax+by+c=0.
\]
These are distinct lines, and any two intersect at the coefficient point of the primal line through their two labels. A projective point on at least two stock lines is an arrangement vertex. The direction cut \(D_\nu=\{\nu\cdot(a,b)=0\}\) is a projective line containing the coefficient point \([0:0:1]\); no stock line \(D_p\) contains this point. Thus no cut or fixed-gradient-direction projective line coincides with a stock line.

Suppose \(L_1L_2\) defines a nonzero factored facet. A constant factor, or two proportional factors, could expose only labels on a single planar line. The quadratic lift restricted to a planar line is an affine-parametric polynomial of degree at most two, whose affine span has dimension at most two. It cannot define a three-dimensional facet. Thus the two factors are nonconstant and not proportional. The same observation shows both factors must have some stock contact; otherwise all facet labels lie on only one of their lines. Their union contains at least four labels, so at least one factor has at least two contacts.

Since \(L_1(p)L_2(p)\ge0\) for each stock label, the evaluations agree in sign whenever both are nonzero. Choose a sign \(s_p\in\{-1,1\}\) from their nonzero evaluation when available, and choose \(+1\) if both vanish. The open sign cone
\[
                  K_s=\{L:s_pL(p)>0\quad\forall p\in P\}
\]
is nonempty: \(L_1+L_2\) already has every nonzero required sign, and adding a sufficiently small positive constant makes the common zeros strictly positive, preserving the other signs. Its closure contains both coefficient vectors \(L_1,L_2\). This closure is exactly the corresponding non-strict system, since adding any small positive multiple of a strict feasible vector to a weak feasible vector gives a strict feasible vector. The coefficient segment, none of whose points is zero because the factors are not proportional, lies in this closure. By §1 its gradient crosses one of the fixed cuts. In projective language both factors are in the closure of one arrangement cell whose closure meets one of at most two fixed projective lines.

A factor with at least two contacts must be a vertex of that cell: two distinct stock incidence lines pass through its coefficient point, so it cannot be in the relative interior of a cell edge. This reasoning covers parallel primal lines, stock contacts shared by both factors, and arbitrary collinear planar substock. No choice of strict sign for an exact product zero is used without the explicit nonempty sign-cell argument.

## 3. Linear projective zone bound

We invoke the classical line-zone theorem in dimension two: the total boundary complexity of cells of an arrangement of \(n\) straight lines intersecting a specified line is \(O(n)\), counting a boundary edge or vertex per incident cell. This is the dimension-two case of H. Edelsbrunner, R. Seidel and M. Sharir, *On the Zone Theorem for Hyperplane Arrangements*, SIAM Journal on Computing 22(2), 418–429 (1993), [DOI:10.1137/0222031](https://doi.org/10.1137/0222031). Its statement does not need simple arrangements.

For completeness, we explain the precise projective and closure version used here. Choose an affine chart by a generic line at infinity avoiding all arrangement vertices. The stock lines and direction cut become ordinary affine lines. Each projective sign-cell closure is the projectivization of a closed pointed convex cone in coefficient space: if both \(L\) and \(-L\) belonged to the cone, all its evaluations would be zero, impossible for nonzero \(L\) on a spanning planar stock. The parts lying in either open half-space of the affine-chart linear functional correspond to ordinary affine arrangement cells. For any vertex of a cell whose projective closure meets the cut, either its affine portion's closure intersects the finite cut, or that portion is unbounded. Indeed choose compatible oriented representatives for the vertex and cut point in the same closed cone. If their chart functional values have the same strict sign, the finite affine cut point is in the closure of that portion. If the cut point has zero chart value, it is a nonzero recession direction. If the values have opposite signs, their segment gives a nonzero zero-chart vector in the cone, again a recession direction. One obtains an unbounded trajectory by adding this direction to any strict sign-cone point on the chosen affine slice.

The cells touching only the closure of a finite line are also covered by the usual strict-interior zone bound for two sufficiently near generic parallel translates. For each of the finitely many cells touching the line but not meeting its interior, its convex open interior approaches the boundary line from one side and has nonzero width on that side. Hence it intersects every sufficiently small translate toward that side. Choose the same sufficiently small displacement for all such cells and both orientations. Ordinary interior-intersecting cells persist under a sufficiently small translation as well. Finally all unbounded cells are covered by the zones of the four lines bounding a sufficiently large rectangle enclosing both every finite arrangement vertex and an interior point from every cell: any unbounded open convex cell then crosses some rectangle edge. This proves the needed linear bound also for projective closure-zones and multiple intersections, since every relevant projective cell component has been accounted for and the chart excludes its vertices from infinity. The same argument bounds total vertex and edge incidences: boundary arcs crossing infinity merely subdivide affine portions, and every projective boundary face is represented by an ordinary incidence.

Thus the union of closures of all cells touched by the at most two fixed cut lines has \(O(n)\) total cell-boundary complexity, and in particular \(O(n)\) distinct arrangement vertices.

## 4. The total facet count is linear, not just a graph sparsifier

For each cell \(K_s\), the affine normalization \(h(L)=\sum_p s_pL(p)=1\) of its closure is a compact convex polygon. The functional \(h\) is positive on every nonzero element of that cone, because its summands are nonnegative and the stock affinely spans \(\mathbb R^2\). Compactness follows by taking the positive minimum of \(h\) on the cone intersected with the unit coefficient sphere.

A projective line of one fixed gradient direction meets this polygon in a segment, point, or empty set. Its boundary intersection consists of at most two points: coincidence with an entire boundary edge would require the fixed-direction projective line to coincide with some stock incidence line, which is impossible because only the former contains \([0:0:1]\). This observation controls actual contacted coefficient points, not only their directions.

If \(S\) is nonsingular, fix either factored-support factor having at least two contacts. Its coefficient is a cell vertex. By (1) its partner's gradient direction is uniquely determined, because \(Su_1\ne0\). The partner must have at least one contact and hence lies on the polygon boundary. There are at most two such partner points in its prescribed projective direction. Thus there are at most twice the number of cell vertices distinct possible factor pairs in this cell.

If \(S\) has rank one, one factor gradient lies in its fixed kernel direction. That factor must have at least one contact. By the preceding polygon argument its coefficient point is one of at most two boundary intersections of the fixed kernel line with the polygon. The other factor can vary along the boundary, but the set of stock labels on which it vanishes is constant on each relative-interior polygon edge and fixed at each vertex. Therefore at most a constant times the boundary complexity of this cell distinct unions of factor contact sets occur. A facet is determined by its actual zero-label union, even if there are many supporting decompositions.

Every factored facet has a cell of one of these types in a fixed cut zone by §2. Summing over the zone complexity of §3 proves the asserted \(O(n)\) bound on the total number of factored facets, including nonsimplicial ones.

## 5. Hereditary graph, constant coloring

For every distinct arrangement vertex in the fixed cut zone, choose one arbitrary pair among the planar labels whose incidence lines meet there. These are distinct physical labels; the chosen pairs define a graph \(G\). Distinct arrangement vertices give distinct pairs, since two distinct labels determine a unique primal line. Its edge count is \(O(n)\).

Every factored facet has at least one factor with at least two labels, and the corresponding arrangement vertex belongs to a cut-zone cell by §2. All labels on that factor are zeros of the product score and thus genuine vertices of the facet in the reduced actual-vertex stock. Its chosen pair is contained in the facet.

The graph has the stronger hereditary linear sparsity property. Delete any set of labels, retaining \(U\subseteq P\). If an old chosen pair survives, its arrangement vertex is still the intersection of its two distinct retained incidence lines. The old cell expands into a cell of the subarrangement: the strict sign pattern restricted to the retained labels has the old interior and its closure contains the old closure. The same cut witness therefore remains in the closure of that enlarged cell. The old chosen pair still maps to a cut-zone arrangement vertex, and different surviving pairs map to different vertices. Hence \(|E(G[U])|=O(|U|)\) by exactly the same zone bound (if the retained labels are collinear, they determine only one primal line, so at most one chosen pair survives; the empty and singleton cases are trivial). There is no need to assert that original facets remain facets after deletion. A fixed universal linear edge constant \(C\) gives a vertex of degree at most \(\lfloor 2C\rfloor\) in every induced subgraph, so greedy degeneracy coloring uses at most \(\lfloor2C\rfloor+1\) colors. Each factored facet contains an edge and is not monochromatic. The largest color is the claimed linear independent set.

## 6. True inscribed controls and the scope of the transfer

When the pencil is spanned by a quadratic \(q\) and \(x^2+y^2\), a finite true ordinary graph-lift stock can transfer its strict tetrahedral facets to actual rational unit-\(S^3\) labels. For a small \(\epsilon=1/M\) use the physical sites \(p=(\epsilon x,\epsilon y,\epsilon^2q(x,y))\) and stereographically lift them to \(S^3\) (without adding the north pole). After positive projective row rescaling and fixed invertible column transformations, their homogeneous rows are exactly equivalent to
\[
                  (1,x,y,q,x^2+y^2+\epsilon^2q^2).
\]
In particular every 5-point determinant equals the corresponding \(\epsilon=0\) determinant plus \(\epsilon^2\) times a fixed coefficient. For one actual strict tetrahedral facet \(F\), every determinant of its four labels plus an outsider is nonzero and has a common sign up to the fixed ordering. All these signs persist for sufficiently small \(\epsilon\), and for a finite stock one positive threshold works simultaneously for every such facet. Equivalently the literal homogeneous sphere rows, for integer \(x,y,q\) and integer \(M\), are
\[
 (M^4+A,\;2xM^3,\;2yM^3,\;2qM^2,\;A-M^4),\qquad
 A=M^2(x^2+y^2)+q^2 .
\]
The first coordinate is positive and the other four squared coordinates sum to its square; dividing verifies true unit-sphere points. Cofactor outsider signs are checked directly for these rows in the companion replay. Strict tetrahedral supports can also survive arbitrarily small rational sphere perturbations avoiding all finite affine degeneracies, if desired.

Only the specified transferred facets are then controlled by the zone graph. Degenerate original faces may subdivide and other facets may appear under perturbation. The argument does not assert that all supports of the perturbed physical point stock remain quadratic products. The exact zone theorem itself applies to the original ordinary quadratic graph lift and all its factored actual facets.

The companion native replay uses independent dual zone membership via primal-line zero-label order, all ordered prefix/suffix sign cells, and the one-dimensional threshold intersection condition for each fixed cut. For 10 finite integer planar banks it enumerates actual hull facets by exact cofactor scores, detects every real factored support by polynomial division using a line through two contact labels, checks the cut crossing and the independent zone inventory, and rebuilds the zone inventory on many substocks for hereditary membership. It also makes literal rational \(S^3\) stocks from 8 positive-definite pencils and verifies every surviving strict tetrahedral facet by exact integer homogeneous outsider scores. Definite and rank-one annihilators are tested on ordinary quadratic lifts, not falsely called inscribed. The bank includes parallel null directions, nonparallel factors, three-plus-one contacts and contacts shared by the two factors.
