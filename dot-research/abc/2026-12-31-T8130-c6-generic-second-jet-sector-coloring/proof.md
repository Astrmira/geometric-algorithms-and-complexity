# C6 — Generic arbitrary second-order spherical refinement via one face sheet and edge sectors

## Actual geometric theorem

Let the old stock be a full-dimensional simplicial polytope \(\operatorname{conv}\{p_1,\ldots,p_m\}\subset\mathbb R^4\) with distinct unit sphere vertices. Let \(H\) be a graph on these macros containing an edge of every old tetrahedral facet. At macro \(i\) let \(U_i\subset p_i^\perp\) be any finite set of **distinct** velocity labels (of arbitrary affine dimension, including collinear edge-interior labels and coplanar nonvertices). Replace each macro by actual unit sphere paths
\[
 X_{iu}(\epsilon)=p_i+\epsilon u+\epsilon^2 W_{iu}+o(\epsilon^2),
 \qquad u\in U_i ,
\]
with one common scale \(\epsilon>0\). No requirement of the canonical stereographic chart is imposed. The sphere constraint forces
\[
        W_{iu}= a_{iu}-\tfrac12\|u\|^2p_i,\qquad a_{iu}\in p_i^\perp.
\]
The second-order tangential jets \(a_{iu}\) can vary independently. Only the explicit genericity conditions below are needed; higher-order terms can be arbitrary.

At each nominal velocity stock, call its proper two-dimensional supporting facets its planar faces (if the stock itself is planar, use its whole plane with the two choices of normal). Call the actual one-dimensional hull faces its edges (if the stock is a line, use the entire line). All boundary labels lying on a face/edge are included, not just its vertices. For a nominal edge \(E\) with line direction \(e\), define the old projected support polygon
\[
 R_{i,E}
   =\operatorname{conv}\Big\{\Pi_{e^\perp\cap p_i^\perp}r_{ij}:j\ne i\Big\},\qquad
 r_{ij}=\frac{p_j-(p_i\cdot p_j)p_i}{1-p_i\cdot p_j}.
\]
Here the denominator is strictly positive. Let \(K\) be the maximum number of extreme points of any such polygon, allowing a segment or point and using at least one by default. This number is computed from the old macro geometry and the nominal edge directions, and need not be bounded by the chromatic number of \(H\).

**Theorem.** Under the generic second-jet conditions below, for all sufficiently small common scales all actual fine facets meeting at least two old macros can be weakly colored by at most
\[
                              72K\chi(H)
\]
colors; if no velocity stock has affine dimension two, the bound improves to \(24K\chi(H)\). The coloring is chosen once from the old stock and the first two jets, uniformly over sufficiently small scales. The threshold may depend on the entire collection of paths. This covers arbitrary high-order sphere motions with the same generic jets, not just canonical uniform stereographic perturbations. It is a cross-facet theorem only; facets entirely in one old macro, high-order degenerate jets, or a bound independent of \(K\) are not claimed.

## Old support slope determined exactly by the tangent normal

For a repeated macro \(p_i\) in a convergent sequence of actual cross support facets, let \(n_0\) be the limiting unit outward normal and \(h=n_0\cdot p_i\). At least one distinct macro \(p_j\) lies on that same old support. The tangent component of \(n_0\) at \(p_i\) is nonzero: a normal proportional to \(p_i\) cannot have equal score at another distinct unit sphere vertex. Write
\[
                 n_0=h p_i+\nu v,\qquad \nu>0,\quad v\in p_i^\perp,\quad \|v\|=1.
\]
The old support condition for each \(j\ne i\) says
\[
 h(1-p_i\cdot p_j)\ge\nu\,v\cdot p_j .
\]
The equality at some distinct participating macro therefore forces the unique ratio
\[
             h/\nu=M_i(v):=\max_{j\ne i}v\cdot r_{ij}.
\]
This is exact and works for negative old support scores as well. In particular, for the fixed normal direction of a genuine planar velocity facet, there is **one** possible old support ratio, not a family depending on which neighboring macro participates. Along a one-dimensional velocity edge, \(v\) can vary in the perpendicular two-plane; the function \(M_i(v)\) is the support function of the projected polygon \(R_{i,E}\). It is linear on any normal cone of an extreme projected vertex.

For any fine facet label in a repeated macro, compare it with any other velocity label of that macro, divide the first-order score difference by \(\epsilon\), and take the limit. Hence its velocity lies in the maximizing face of \(\operatorname{conv}U_i\) in direction \(v\). In full dimension this is a proper exposed face. Two distinct repeated labels can only occur on some first-order face of positive dimension.

## The actual local lift on a two-dimensional face

For each planar face \(F\) with outward tangent normal \(v\), use the fixed lifted height
\[
                   q_F(u)=v\cdot a_{iu}-\tfrac12 M_i(v)\|u\|^2,
                   \qquad u\in F .
\]
The projected upper subdivision of the lifted planar stock \((u,q_F(u))\) is a planar regular subdivision. Impose the following generic condition: every minimal affine dependence among projected face labels is broken by their heights (the same signed sum of heights is nonzero). In particular collinear triples may exist in the projection, but not in their graph heights; and a projected two-dimensional four-point circuit never lies in a common affine graph plane. A nonvertical upper exposed face has at most three participating labels, affinely independent in the projected plane, so all their pairs are its graph edges.

Here is the limit justification connecting this lift to the **actual** repeated fine support, including singular normal motions. Let \(n_\epsilon\) be the convergent support normals, and divide the score difference for two labels \(u,u'\) of \(F\) by \(\epsilon^2\). Since \(n_0\) is orthogonal to the direction plane of \(F\), the effective linear functional on that plane is the projection of \(n_\epsilon\) onto it, divided by \(\epsilon\). If this is bounded, take its subsequential limit and compare to all labels of \(F\). The repeated set lies in the maximizing set of
\[
                        \ell\cdot u+\nu q_F(u),
\]
so any pair in it is an edge of the planar upper subdivision. If the effective functional is unbounded, normalize by its norm instead; the second-order heights become negligible and all repeated labels lie in a proper affine supporting subface of \(F\), hence on a nominal edge (a singleton cannot be repeated). This case will use the edge lift below. We do not assume that the support normals have a power-series expansion or move just at order \(\epsilon\).

Remove from each face graph the pairs belonging to the same nominal hull edge. The remaining edges of all two-dimensional boundary faces in a full three-dimensional velocity stock glue to a planar graph on the boundary sphere: the projected upper subdivision edges are straight noncrossing segments in each face, and after deleting boundary-side pairs none runs over an unused collinear side label. Adjacent faces meet only along their common hull edge and endpoints. Unused labels can be isolated. In a two-dimensional stock, the two normal choices give a union of two such planar graphs, 11-degenerate and 12-colorable; in a three-dimensional stock the one glued graph is four-colorable. An edge-free stock needs no face colors.

## Local lift on a nominal velocity edge, across old support sectors

Let \(e\) be the unit direction of a nominal edge and \(s\) an affine coordinate along its line. A repeated pair on it forces \(v\perp e\) because the first-order velocity scores agree. Choose any extreme projected vertex \(r=\Pi_{e^\perp\cap p_i^\perp}r_{ij}\) of \(R_{i,E}\) maximizing \(v\cdot r\), so \(M_i(v)=v\cdot r\). For this sector lift the **whole labelled edge** to an actual three-dimensional point set
\[
 z_{E,r}(u)=
       \left(s(u),\ \Pi_{e^\perp\cap p_i^\perp} a_{iu}
                    -\tfrac12 r\|u\|^2\right).
\]
Impose genericity that any up to four such lifted points are affinely independent (for stocks of fewer points use just the existing sizes). This is required for each extreme projected vertex, finitely many. Their convex hulls have planar one-skeletons, using the complete simplex graph for sizes two and three.

For any repeated actual pair on \(E\), compare all labels on \(E\), not only its two selected members. The first-order scores are identical on its line at \(n_0\). Dividing the second-order score comparison by \(\epsilon^2\), the effective affine functional on \(s\) cannot diverge: normalizing a diverging scalar would force the unique maximizing endpoint among distinct line parameters, not two repeated labels. Thus take a bounded subsequential limit. The repeated pair belongs to a maximizing face of the lift under the nonzero normal \((\ell,\nu v)\). For stocks of size at least four, genericity makes every proper exposed face simplicial; therefore the pair is an edge of its convex hull graph. For sizes two, three the complete graph handles it. This argument works even if a fine facet has other selected labels on a different nominal edge or face; only the presence of a pair in the edge is needed.

The genericity hypotheses are jointly open dense in the independent tangential jets for the fixed finite old macros/velocities: each affine face-circuit equation is a nonzero linear equation in those jets because \(v\ne0\); each edge-lift affine dependence equation is a nonidentically-zero polynomial because the two perpendicular tangent coordinates of each \(a_{iu}\) can be chosen independently and the height coordinate \(s\) is distinct. There are finitely many of both kinds. This also covers rational jets by density when the data are rational.

## Combining the bounded-degree coloring and the global cross argument

For each nominal edge take the union of the planar hull graphs for its at most \(K\) support sectors, and add the edge joining its two extreme endpoints if absent. Every induced subgraph on \(b\ge3\) vertices has at most \(K(3b-6)+1\) edges, so its average degree is strictly below \(6K\); sizes below three are trivial. Thus this augmented union is \((6K-1)\)-degenerate, \(6K\)-colorable. First properly color the ordinary velocity hull corner graph with four colors (a planar hull graph in dimension three, a polygon cycle or single edge below). For each nominal edge choose one proper \(6K\)-coloring of its local selector union and permute the palette to agree with the two different prescribed endpoint colors. This is possible because the edge union includes their endpoint pair. Different nominal edges share only endpoints, so edge interiors have consistent colors. Labels outside all edges can use any first-coordinate color. Combine this edge-coordinate with the one face-graph coloring described above. At most \(6K\cdot12=72K\) local colors suffice, \(6K\cdot4=24K\) without a planar velocity stock. A label in a zero-dimensional stock needs no nontrivial local colors.

For all sufficiently small scales, each repeated-macro cross facet contains a same-macro selector edge. Otherwise by finiteness choose failing facets with fixed label sets along scales tending to zero and pass to a convergent unit support normal. The preceding arguments apply. If any repeated pair lies on a nominal edge, use its sector lift. If no repeated pair lies on such an edge, its first-order maximizing face must be planar; the unbounded face-functional case would force an edge pair, so the bounded case gives an upper-subdivision edge between two selected labels, which was not deleted because they share no nominal edge. This contradicts failure of local selection.

If no macro repeats, a fine facet has at least four participating macros, all on a limiting proper old face. The old simplicial property forces exactly four old vertices in one tetrahedral facet, containing an edge of \(H\). Finally color each fine label by its macro's proper \(H\)-color and its local two-coordinate color. A transversal facet differs in the first, and a repeated-macro facet differs in the local coordinate by the proved edge selection. This proves the stated weak coloring.

## Exact sphere controls

Run `node check.mjs` (Node 18+, no dependencies). It selects independent integer tangential second jets, tests all specified face and edge genericity conditions, builds the actual edge-sector hull graphs and off-edge face graphs, and tests color gluing including agreeing endpoints. The actual fine sphere paths are inverse stereographic curves with chart argument \((\epsilon u+\epsilon^2 a+\epsilon^3 b)/2\) for independent third-order tangential perturbations \(b\). This is an explicit exact rational sphere realization of the permitted first/second jets, with further independent perturbations at the next order. At each of two positive exact scales the checker enumerates **all actual fine support facets**, verifies the edge witnesses and full weak coloring, and tests the old macro hitting graph.

The 4 macro/velocity banks include a full cube with face and edge interior labels, a displaced collinear stock, a displaced planar grid, and an off-center pyramid (negative supports possible). All eight rational fine stocks verify 346 cross facets and 240 repeated-macro events, with both face-witness and edge-only cases; the result files give 1,074 additional exact assertions. The continuum proof above is independent of these finite checks. A separate construction will show why the geometric-sector restriction cannot simply be discarded from a strategy requiring all repeated macro pairs themselves to receive distinct local colors.
