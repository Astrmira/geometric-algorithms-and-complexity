# Generic spherical tangent-line graphs have no non-diamond theta: a holonomy proof of planarity

This strengthens the preceding all-stock \(O(m^{3/2})\) strict rank-one degenerate pair graph bound dramatically on a generic fixed macro stock. Here no support assumption is needed for the graph theorem. It concerns the extra coplanarity/normal-freedom case of the rank-one two-macro tangent architecture, not every actual C6 facet. The exceptional macro configurations cannot be dismissed by generic perturbation in an argument requiring these exact degeneracies.

## 1. Chord reflection transports the tangent line

For distinct \(p,q\in S^3\), let
\[
 R_{pq}=I-2\frac{(q-p)(q-p)^T}{\|q-p\|^2}.
\]
It is a real orthogonal reflection, involutive and symmetric in the endpoints. It sends \(p\) to \(q\), since \(p\cdot(q-p)=-\|q-p\|^2/2\), and so maps the tangent vector space \(p^\perp\) orthogonally onto \(q^\perp\).

Equip p and q with any nonzero tangent vectors v and w respectively. Their affine tangent lines are coplanar if and only if
\[
                       \mathbb R w=\mathbb R R_{pq}v .
\]
Indeed coplanarity means \(w\in\operatorname{span}(v,q-p)\): the span has dimension two because the distinct sphere point q cannot lie on p's tangent line. Its intersection with \(q^\perp\) has dimension one because \(q\cdot(q-p)=\|q-p\|^2/2>0\). The nonzero vector \(R_{pq}v\) belongs to precisely this intersection. Conversely if w belongs there, all three direction/difference vectors have rank two. This covers parallel lines and antipodal macros without exception.

Thus coplanarity along a graph edge transports the *unoriented* one-dimensional tangent subspace at one endpoint to the other, by an explicitly given chord reflection. All reflection matrices have rational entries when the macro stock is rational.

## 2. A triangular detour creates any desired tangent reflection

Fix distinct endpoints p,q, and a third sphere point r distinct from each. Put
\[
 H(p,r,q)=R_{pq}R_{rq}R_{pr}.
\]
Since the rightmost two reflections tranport p to q and the leftmost maps q back to p, H fixes p. The three chord directions belong to the two-dimensional vector space \(W=\operatorname{span}(q-p,r-p)\); they always span two because three distinct sphere points cannot be collinear. H is the identity on \(W^\perp\). Its action on W is a product of three planar reflections, hence a reflection. It fixes the projection of p on W, which is nonzero because \(p\cdot(q-p)\ne0\). Therefore H on the whole ambient space is the reflection with normal equal to the one-dimensional intersection \(W\cap p^\perp\). For example, a specific nonzero normal is
\[
 w=\frac{r-p}{1-p\cdot r}-\frac{q-p}{1-p\cdot q}.
\]

This formula has a strong surjectivity property. The map
\[
 s_p(r)=\frac{r-p}{1-p\cdot r}
\]
maps \(S^3\setminus\{p\}\) bijectively to the affine hyperplane \(p\cdot x=-1\). Its inverse there is \(r=p+2x/\|x\|^2\), as is seen by direct substitution and unit norm. Given ANY nonzero vector \(w_0\perp p\), choose
\[
              x=s_p(q)+\lambda w_0,\qquad \lambda\ne0,
              \qquad r=s_p^{-1}(x).
\]
This realizes exactly the reflection with normal \(w_0\) on \(p^\perp\), not just an approximation. By choosing the nonzero scalar \(\lambda\) outside finitely many exceptional values the new sphere point r can also avoid any prescribed finite stock. If p,q,w0 and lambda are rational then so is r.

## 3. All path holonomies with the corresponding parity are accessible

For a simple path \(P=(p=p_0,p_1,\ldots,p_L=q)\) with specified endpoints, write its ordered transport and its relative-to-direct holonomy at p as
\[
 T_P=R_{p_{L-1}p_L}\cdots R_{p_0p_1},\qquad H_P=R_{pq}T_P.
\]
The latter fixes p and acts on \(p^\perp\) as an element of \(O(3)\) with determinant \((-1)^{L-1}\). The direct one-edge path has \(H_P=I\).

Suppose a path contains an existing segment a-b and insert a new point r into it. Let \(T_0\) transport p to a along the prefix. Section 2 gives
\[
 R_{rb}R_{ar}=R_{ab}H(a,r,b),\qquad
 H_{\rm new}=H_{\rm old}\,T_0^{-1}H(a,r,b)T_0 .
\]
Because \(T_0:p^\perp\to a^\perp\) is an isometry, the rightmost conjugate can be **any chosen reflection on \(p^\perp\)**. Simply request its normal transported by \(T_0\) in the exact inverse construction of section 2. Every insertion can avoid finitely many old, already inserted, and reserved points.

Inducting from the direct path proves that a length-L path between ANY fixed distinct endpoints can realize any specified ordered product of exactly \(L-1\) reflections on the root tangent space. All intermediate points can be chosen distinct, including across several paths when they are to be internally vertex disjoint. The converse, that every such path has the specified determinant parity, holds by its reflection definition.

In particular the accessible holonomies are exactly:
* length 1: identity;
* length 2: arbitrary individual tangent reflections through a plane;
* any length \(L\ge3\): the whole corresponding determinant component of \(O(3)\).

For the last statement an orientation-preserving three-dimensional orthogonal map is a rotation, expressible as two plane reflections (the identity is two equal reflections); an orientation-reversing map is a product of at most three reflections, with odd parity. One can also see the at-most-three assertion by fixing one direction with a suitable reflection and inducting on its orthogonal complement. Padding by equal reflection pairs realizes any required larger count of the proper parity. Rational unit sphere witnesses can be produced whenever the chosen factor normals and endpoints are rational, by the explicit insertion procedure.

## 4. A generic tangent graph excludes every theta graph except a diamond

Here a theta means three internally vertex-disjoint simple paths between two distinct common endpoint labels. A simple graph permits at most one path of length one. Call a theta forbidden if it is not of the length multiset (1,2,2), which corresponds to the four-vertex diamond consisting of two triangles sharing the direct edge.

Suppose the tangent lines are coplanar along all edges of a theta with paths \(P_1,P_2,P_3\). By section 1 the tangent line at the first endpoint is transported to the same tangent line at the last endpoint by all three paths. Equivalently the two relative tangent operators
\[
                 H_{P_1}^{-1}H_{P_2},\qquad H_{P_1}^{-1}H_{P_3}
\]
must have a **common invariant real line** in the three-dimensional root tangent space. An invariant line has eigenvalue +1 or -1, since the operators are orthogonal. No orientation choice for the original tangent vectors is being imposed.

We now show that for each fixed forbidden length triple there are actual distinct sphere points on its labeled vertices for which no such line exists. Choose any fixed distinct endpoints p,q and use the independent path accessibility of section 3. In a chosen orthonormal root tangent basis, a rotation of angle not 0 or pi has just its axis as an invariant real line; its negative is an orientation-reversing orthogonal map with that same unique invariant real line. Thus arbitrary determinant components contain maps with an arbitrarily specified sole invariant line. We enumerate all length cases:

* If the direct length-one path occurs, take it as \(P_1\), \(H_{P_1}=I\). A forbidden theta has at least one other path of length at least three. Give its allowed holonomy the sole invariant axis \(e_1\). If the remaining path is also long, give its holonomy sole axis \(e_2\); if it has length two, choose a reflection with normal \(e_1+e_2\), for which \(e_1\) is neither normal nor in the mirror plane and is not invariant. The required common line does not exist.
* If there is no direct path but a length-two path occurs, take it as \(P_1\) and give it reflection normal \(e_1\). If both other paths have length two, give them normals \(e_1+e_2\) and \(e_1+e_3\). The two relative products are nontrivial right-angle rotations with distinct unique axes \(e_3,e_2\). If only one other path has length two, use the first of those products and choose the long path holonomy (arbitrary in its determinant component) so that the relative product has sole axis \(e_2\). If both other paths are long, simply choose their two relative products in the required determinant components with distinct sole axes. 
* If all paths are long, select any allowed first holonomy and then the other two independently so that the two relative products have distinct sole axes.

This exhausts forbidden theta types. All choices can be made using products of reflections with rational normals in an ordinary coordinate tangent basis at \(p=e_1\in S^3\subset\mathbb R^4\), for example quarter-turn rotations and their negatives. The distinct \(q=e_2\) and all actual interior path vertices can therefore be chosen rationally. In contrast the allowed length pattern (1,2,2) has two triangle reflections whose mirror planes always intersect in at least a line, so this obstruction indeed does not apply.

## 5. Why the exclusion is genuinely generic and uniform over all tangent choices

Fix m and a forbidden labeled theta subgraph on that macro inventory. Its two relative operators A,B on the ambient four-space are rational functions of the macro coordinates, defined whenever all labels are distinct; both fix the first endpoint p. Along any compatible tangent assignments there must be some signs \(\sigma,\tau\in\{+1,-1\}\) such that the homogeneous linear system
\[
   (A-\sigma I)v=0,\qquad (B-\tau I)v=0,\qquad p\cdot v=0
\]
has a nonzero solution in \(\mathbb R^4\). This is equivalent to rank at most three for its stacked \(9\times4\) matrix \(M_{\sigma,\tau}\). In particular \(\det(M_{\sigma,\tau}^TM_{\sigma,\tau})=0\). Clearing the nonzero chord squared-distance denominators gives a polynomial in the macro coordinates with the same zero condition on the distinct stock.

At the actual path construction from section 4, for EACH of the four sign pairs that rank is four. Thus each corresponding polynomial is nonzero somewhere on the spherical coordinate stock space, and the product of the four is also nonzero there. Any remaining macro labels not in the theta can be filled with distinct rational sphere points. These polynomials therefore do not vanish identically on the connected, real-analytic manifold \((S^3)^m\). Each of their zero sets has empty interior, by the analytic identity theorem; it is closed. Excluding all coincident labels and the finitely many polynomials from ALL forbidden labeled thetas leaves a nonempty open dense subset of distinct macro stocks (indeed a relatively Zariski-open subset). This uses a single fixed m and no dependence on the tangent directions. Rational spherical macro stocks in that open set exist by density.

For EVERY macro stock in this generic set, for EVERY possible assignment of nonzero tangent line directions to the macro labels, the entire coplanarity graph has no forbidden theta subgraph. This is stronger than a result only for generic directions on a fixed stock. Additional actual supporting constraints may delete edges but cannot create a forbidden theta.

## 6. From theta exclusion to planarity and four colors

For clarity an elementary block argument suffices; no classification of general geometric intersection graphs is needed. Take any biconnected simple graph B from the no-forbidden-theta graph, with at least five vertices. It has a longest simple cycle C. If any graph vertex is outside C, some component of \(B-V(C)\) attaches to at least two distinct cycle vertices, otherwise an articulation vertex would separate it. Choose a path between two such cycle vertices with all internal vertices outside C. The two arcs of C between its endpoints and this ear form a theta. If the longest cycle has length at least four then this theta has at least five vertices, so its length multiset cannot be (1,2,2), contradiction. If the longest cycle has length three, this external ear has length at least two and combined with the longer length-two arc of C makes a cycle of length at least four, again contradiction.

Thus C spans B. With at least five vertices any additional chord of C would form a forbidden theta with the two cycle arcs. Hence every biconnected block on at least five vertices is exactly a cycle. Blocks on four or fewer vertices, including bridges and isolated labels, are automatically planar subgraphs of the corresponding complete graph. A graph whose blocks are planar is planar by gluing their planar embeddings at common cut vertices (or inductive addition along the block-cut tree). It is also four-colorable directly, without the general four-color theorem: each cycle is three-colorable and every at-most-four-vertex block four-colorable, and at each common cut root the block's color names can be permuted to agree. 

Accordingly, **generic fixed-macro rank-one degenerate tangent coplanarity graphs are planar and four-colorable, even before strict support selection**. In a given generic architecture this strongly obstructs attempts to program a high-chromatic graph solely by this extra-normal-freedom mechanism. This does not establish that arbitrary nongeneric stocks or arbitrary rank-three/generic-pair-contact mechanisms are four-colorable; the preceding all-stock codegree-two/wedge bound retains its different scope. Exact rank-two degeneracies are closed equalities and may disappear under an arbitrary perturbation, so one cannot assume generic macros when deriving a full C6 lower independence bound.

## 7. Exact controls

The checker uses independent exact four-dimensional rational matrix operations to construct actual sphere paths by stereographic insertions. It verifies each new inserted point, every transported reflection matrix, the full path holonomies, and the rank-four certificate for all four common-axis sign possibilities. It covers the finite determinant/reflection types of forbidden theta lengths (representatives 1,2,3,4) and additional longer lengths through cancelling reflection pairs. An exceptional diamond is also tested with a literal compatible tangent assignment on all five real edges; likewise a four-vertex concurrent tangent K4 has all six true strict macro supporting pairs by choosing a rational latitude tetrahedron. These macro controls are not a claim of a physical tetrahedral blow-up for all edges. The all-stock packet already supplies separate actual tetrahedral controls in the nongeneric skew-cycle and parallel-bipyramid families.

This is a first-principles reflection/holonomy transfer from orthogonal geometry to the specific C6 macro-pair model. It is not a claim about arbitrary tangent line intersection graphs on arbitrary surfaces, nor a proof of the full C6 polytope independence question.
