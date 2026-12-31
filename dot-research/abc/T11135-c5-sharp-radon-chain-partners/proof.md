# Sharp radial two-graph partner bound for a clique noncap triangle with no signed repairer

## Theorem and scope

Let P be the vertex set of a convex four-dimensional polytope in affine general position (every five sites affinely independent). Let A={a,b,c} be three vertices whose three pairs are genuine exposed edges of conv P, but whose triangle is not a strict signed halfspace cap on P. Put m=|P|-3. For each three-label B disjoint from A call B a **Radon partner** if conv A and conv B intersect. The single-label **signed repair set** R(A) consists of x outside A for which A becomes a strict signed cap after deleting x from the stock. This is signed separation in the four-dimensional lift, not the weaker hypothesis that no deletion produces an ordinary bounded ball in some fixed chart.

Then the partners form an origin-containing-triangle hypergraph of a rank-two projected vector stock, in particular a two-graph with 0 or 2 on every four labels. If R(A) is empty, m>=5 and

    number of Radon partners >= 3m-10.

This is sharp for every m>=5, including by actual rational ordinary three-dimensional ball stocks whose inverse stereographic lifts satisfy the hypotheses. For m=13 (the sixteen-site stock), a clique missing triangle with **no signed repairer** has at least 29 distinct actual 3+3 Radon partners. Equality is rigid: after isolating a minimum-degree label in the associated Seidel graph, the graph is P4 plus isolated vertices, except at m=6 where K_{2,2} plus one isolated vertex is a second possibility. Both m=6 types are realized.

This is a structural necessary condition for individual triangles, not a proof of free H(16,3), and no assertion is made that the no-repair hypothesis follows just from no ordinary-ball repairer.

## 1. Radon partners and deletion repair

The strict signed cap condition is strict affine separation of conv A from conv(P minus A). If these compact hulls intersect, choose a nontrivial affine dependence supported on disjoint inside and outside labels with the prescribed weak opposite signs and with inclusion-minimal support. Equivalently take an extreme positive dependence among the signed homogeneous rows (1,p). Such a minimal dependence has at most six rows in homogeneous rank five, and no at most five rows are dependent by general position. It is therefore a six-label affine circuit producing a Radon intersection.

The side supported in A cannot have one label (all vertices exposed) or two (all three pairs in A exposed edges). Consequently it is exactly A, and the other side is exactly three outside labels B. Thus the partner family is nonempty, and the same argument on any deletion stock shows that A becomes a signed cap after deleting x exactly when x lies in every Radon partner. In symbols,

    R(A) = intersection of all partner triples.

For actual inscribed four-polytopes this is a signed spherical-cap property. Under a stereographic chart the signed caps correspond to ordinary ball interiors, ball exteriors and halfspaces. A failure of signed separation implies failure of ordinary bounded-ball separation, but that implication is not reversed without further conditions.

## 2. Exact quotient geometry

Write L=aff A, an affine two-plane. Each edge of A has a supporting hyperplane exposing just that edge in conv P. Restricted to L this supporting inequality is the closed halfplane bounded by the edge line and containing the third vertex of A. The three restricted halfplanes have intersection exactly conv A. Since A is contained in P's hull, this proves the key identity

    conv P intersect L = conv A.

Take the affine quotient pi:R^4→R^2 with kernel direction L and pi(L)=0. Put z_x=pi(x) for each outside label x. Every z_x is nonzero and any two are linearly independent: otherwise aff(A union {x,y}) would have dimension at most three, violating independence of these five distinct sites. Thus no two projected directions are parallel or antipodal.

For every outside triple B, conv B intersects L exactly when 0 belongs to conv{z_x:x in B}, and the identity above says that this intersection is exactly the required intersection with conv A. It cannot lie on A's exposed edges, and the projected origin condition is strict interior because it cannot occur in a one- or two-vector convex hull. Hence

    ell(B)=1  iff  0 is strictly inside the projected triangle B.

This is a true geometric quotient, not an abstract oriented-matroid relaxation.

## 3. The two-graph parity and Seidel chain graph

For any four outside vectors Q, consider the barycentric solutions lambda_x>=0, sum lambda_x=1, sum lambda_x z_x=0. If none exist there are no partner triples in Q. If feasible, the origin lies in the interior of a nondegenerate triangle of Q (Carathéodory and no feasible one-/two-vector support). Starting from its three strictly positive coefficients, give the fourth vector a sufficiently small positive weight and solve the remaining three affine equations; all four can be made positive. The solution set is a nondegenerate closed line interval, because the three affine equation rows are independent and there are four variables. Its two endpoints have exactly three positive entries (no one-/two-vector supports); their missing labels differ, and each gives exactly one origin-containing triangle. Conversely any origin-containing triangle of Q is one of these endpoints. Therefore every four-set contains exactly 0 or 2 partners.

Fix any outside label v. Define a graph G_v on the remaining m-1 labels by ij an edge iff ell({v,i,j})=1. The parity on v plus any other three labels gives

    ell({i,j,k}) = E_ij + E_jk + E_ki  mod 2.

Together with an isolated vertex v, this is the standard graph representation of a two-graph by odd edge parity on all triples. We use only this explicit formula.

There is stronger rank-two geometry. Measure the angular directions relative to v, at angle zero. Other directions lie in one of the two open semicircles because none is parallel to v. For an upper angle alpha in (0,pi) and a lower angle beta in (pi,2pi), the three directions with v contain the origin exactly when all successive circular gaps are less than pi, which reduces to alpha > beta-pi. Two directions in the same open semicircle cannot make a partner with v. Thus G_v is bipartite, with nested neighborhoods on each side ordered by the angles: a chain (Ferrers) graph. It is triangle-free and has no induced 2K2.

For completeness the nonempty common-intersection cases have a simple row description. If two labels u,w lie in every partner, one partner uwx and parity on uwxy forces every uwy; the row is exactly the star of the fixed pair, weight m-2 and repair set {u,w}. If a unique label u lies in every partner, parity on each uabc forces the graph on the other labels defined by partner uab to be a cut graph: after fixing one basepoint, E_ab=s_a+s_b mod2. Both cut parts are nonempty; both must have size at least two for the common intersection to be exactly {u}. Thus the partner weight is |X||Y|. These observations are separate from the empty-repair theorem.

## 4. Empty-repair lower bound

Write w for the partner count. If m<=4, a nonempty row has a common label (for m=3 there is one triple; for m=4 parity and the geometric 0/2 condition leave two triples sharing a pair). Hence empty repair requires m>=5.

Choose v of minimum degree among the partner triples. Let e be the number of edges of its chain graph G_v. Then e is that degree and e<=3w/m. If G_v were empty the parity representation would give no partners at all. If all its edges shared one endpoint, every odd-edge triple would contain that endpoint, giving a repairer. Therefore G_v is nonempty and not a star in this sense. As it is a chain graph, e>=3: one edge or two adjacent edges form a star, and two disjoint edges form a forbidden induced 2K2.

Let W be the number of unordered pairs of edges of G_v sharing a vertex, equal to sum_x binom(deg_G(x),2). Odd-triple counting on the graph with the isolated v gives

    w = (m-2)e - 2W + 4 t_3 = (m-2)e - 2W,

where t_3=0 since G_v is triangle-free. Indeed each edge contributes m-2 triple incidences; a triple with two edges must be removed twice and one with three edges added back four times after this subtraction.

For any triangle-free nonstar graph with e>=3 edges, there are at least e-2 unordered disjoint edge pairs. If the maximum degree is Delta>=2, it is at most e-1. Each of the e-Delta edges not incident to a maximum-degree vertex can meet at most one leaf edge of its Delta-edge star (meeting two leaves would create a triangle). Hence the number of disjoint pairs between that star and the external edges is at least

    (e-Delta)(Delta-1) >= e-2,

since the concave quadratic has value e-2 at both endpoints Delta=2,e-1. If Delta=1 all edge pairs are disjoint. Thus

    W <= binom(e,2)-(e-2)=binom(e-1,2)+1,
    w >= e(m+1-e)-4.

Suppose w<=3m-10. Minimum-degree selection gives

    3 <= e <= floor(9-30/m).

For m=5 this forces e=3. For m=6 it permits e=3 or 4, and either gives e(m+1-e)-4=8=3m-10. For m>=7 the integer upper bound is at most m-3 (check m=7,8 directly; for m>=9 use m²-12m+30>=0). For 3<=e<=m-3,

    [e(m+1-e)-4] - (3m-10) = (e-3)(m-e-2)>=0,

strictly if e>3. This proves the lower bound for all m>=5.

## 5. Equality classification

For m=5 or m>=7 equality requires e=3. A triangle-free chain graph with three edges and not a star is exactly a path of length three, P4, together with isolated vertices. Indeed disconnected nontrivial components would induce 2K2, and a connected triangle-free three-edge graph is a star or P4.

For m=6, the e=3 case is the same P4 type. If e=4, equality w=8 and minimality of the degree e imply every one of the six partner-degrees is four, since their sum is 24. A chain graph on the five other labels with four edges cannot have degree four (a star), and is connected after removing isolated vertices. If its maximum degree is three, it is a three-edge star plus a single additional edge meeting one of its leaves (otherwise it contains a triangle or induced 2K2). In its odd-triple two-graph, either of the two nonextended leaves has degree three: its triples with the isolated base contribute one, and its remaining odd triples are with the star center plus the new endpoint, or with the extended leaf plus that endpoint. This contradicts every degree being four. If maximum degree is two, the only possibilities for four connected edges are P5 or C4, and P5 contains an induced 2K2. Thus the second type is C4=K_{2,2} plus the remaining isolated vertex. It indeed gives eight odd triples and every degree four.

These are equality descriptions of an actual rank-two Radon row. They do not classify the entire four-polytope or its other triangle rows.

## 6. Sharp real rational construction

On the unit sphere S^3 in R^4, place A at (1,0,0,0), (-3/5,4/5,0,0), (-3/5,-4/5,0,0). Their triangle contains the origin in its first two coordinates. Place the outside vertices very close to the orthogonal last-coordinate unit circle. Choose one base direction v of angle zero, two upper semicircle directions a1,a2 and two lower semicircle directions b1,b2 with

    0 < beta1-pi < alpha1 < beta2-pi < alpha2 < pi.

Then G_v on these four labels is the path with edges a1b1,a2b1,a2b2. Place all other m-5 directions in the interval (0,beta1-pi), distinct; they are isolated in G_v. For the m=6 second type, put both lower shifted angles beta1-pi,beta2-pi below both upper angles; G_v is K_{2,2} plus one isolated label. The graph with the base v isolated has no common endpoint of its three or four edges, so any common label of all odd triples would have to be v. But there are odd triples avoiding v (e.g. the three directions a1,a2,b2 in the P4 case, and an edge with the extra isolated label in the K_{2,2} case). Hence the repair set is empty. The parity formula gives respectively 3m-10 and 8 partners.

All directional inequalities and the condition that every outside first-plane projection lies strictly inside A are open. Realize the angular orders with rational unit-circle directions, and use rational inverse stereographic coordinates near these points. Explicitly, for p in R^3,

    U(p)=(2p_x,2p_y,2p_z,||p||²-1)/(||p||²+1).

The three fixed physical sites are (1,0,0),(-3/5,4/5,0),(-3/5,-4/5,0). The chosen outside directions can start at p=(0,0,t) with t=1,3,-3,-2/3,0 in the P4 case, or replace 0 by -1/2 in the K_{2,2} case; extras have t=(1+s)/(1-s), s=1/(100+2j). These give quotient directions v=(1,0), a1=(3/5,4/5), a2=(-3/5,4/5), b1=(-12/13,-5/13), b2=(0,-1) or (-4/5,-3/5), with the extra directions close to v on its upper side. Perturb each outside p in a sufficiently small open three-dimensional neighborhood. The finite exceptional four-coplanar and five-cospherical determinant polynomials are each nonzero polynomials on these neighborhoods: at most the three noncollinear fixed A sites are fixed, and the remaining coordinates can successively avoid dependent planes and the unique sphere through four independent points. Their zero sets have empty interior. Rational physical p can therefore be chosen in the open directional neighborhoods with full general position. All first-plane projections of U(p) remain strictly inside the fixed triangle, so the three A edges are exposed on conv U(P). This also proves ordinary exact pair traces in the physical chart: the supporting linear form depending only on first coordinates is strictly positive at the north pole (whose first projection is the interior point 0); shift its threshold slightly to include the two edge endpoints and stereographically convert to an ordinary sphere power with positive squared-norm coefficient.

The exact replay provides actual rational finite stocks for m=5,6 (both types),7,8,9,13,17. Every physical stock uses denominator 10^8 and literal integer coordinates. It verifies 8022 nonzero spatial determinants and 21686 nonzero norm-lift determinants, 339 projected pair determinants, all 1191 projected origin triangle/Radon sign comparisons, and 3361 four-label parity checks. In each stock every outside first-plane projection has strictly positive barycentric coordinates in A, the repair set is empty, and the partner row equals the claimed P4 or K_{2,2} type. It independently constructs 24 literal ordinary pair-trace balls for the three pairs of A in all eight stocks, with strict powers at every physical site. The sixteen-site stock has exactly 29 partners, attaining the asserted new lower bound. These controls do not claim no safe five on the whole stock.
