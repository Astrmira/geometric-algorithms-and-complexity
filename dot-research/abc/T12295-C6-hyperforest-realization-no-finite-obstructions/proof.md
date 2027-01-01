# C6: Every hyperforest is actual tetrahedral facet geometry; no finite forbidden-subhypergraph basis

## 1. Exact geometric realization theorem for forests

Every finite 4-uniform hypergraph with no Berge cycles (of any length ≥2) is realizable as a selected family of true strict empty-sphere tetrahedra of a finite set of rational sites in R³. The sites can be taken in general position, and after a common dilation integral. Consequently its edges also occur as actual tetrahedral facets of an inscribed simplicial 4-polytope (when there are at least five labels and at least one edge). There is no restriction on the maximum number of hyperedges at a vertex.

This result is about strict actual tetrahedra on the specified labels; additional unselected tetrahedra/facets are allowed. No bit-size bound is asserted.

### A local center-direction fan

Fix a site p that already belongs to one parent tetrahedron, whose sphere has rational center C₀, and whose other future child tetrahedra have not yet been attached. Set w₀=C₀−p, a nonzero rational vector. For a root with no prior sphere use any artificial nonzero rational w₀. Choose rational independent vectors a,b spanning w₀^⊥ (for example a cross product of a suitable standard basis vector with w₀, and b=w₀×a). Suppose p has h future child edges. For j=0,…,h set

w_j=w₀+j a+j² b.

Every w_j is nonzero and lies on the affine plane w₀·w=||w₀||², which does not contain the origin. For any j≥1 choose the unique rational vector u_j satisfying

u_j·w₀=1/2−j²,
u_j·a=2j,
u_j·b=−1.

It exists because w₀,a,b are an independent basis. Then for every integer i=0,…,h,

u_j·w_i = 1/2−(i−j)².

In particular this is strictly positive at i=j and strictly negative at all other i. This is the explicit homogeneous separating direction for the j-th exposed point of the center fan. By continuity an open cone of directions around u_j preserves all these finitely many strict inequalities. Choose three linearly independent rational directions u in that cone; explicitly u_j, u_j+δ a, u_j+δ b are independent and have the required signs for sufficiently small positive rational δ, because u_j·w₀≠0.

Plan all w_j once at p when it is first created. Its future child sphere centers will be p+ε_j w_j for suitably tiny positive rational ε_j chosen at the time of attachment. The previously incident centers at p will thus be positive scalar multiples of their corresponding directions from exactly this fan, together with the original parent center w₀ (omitting the artificial direction if a root).

### Attach one new tetrahedron

Inductively assume a finite set of distinct existing rational sites and one strict empty circumsphere for every already attached selected tetrahedron, affinely independent contacts, and every other existing site strictly outside that sphere. Let p be the sole already existing contact of a new selected tetrahedron, planned to use w_j at p. Its new sphere has center C=p+ε w_j and radius ||ε w_j||, hence contains p on its boundary. For the three independent rational directions u chosen in the separator cone, put

q=p+2ε (w_j·u)/||u||² · u.

These points are rational, distinct from p and each other, and lie exactly on the new sphere: the sphere-power equation is ||q−p||²−2ε w_j·(q−p)=0. Their three differences from p are positive nonzero multiples of independent directions, so the tetrahedron is nondegenerate.

Every earlier designated sphere containing p is incident to p by the induction invariant; its center vector from p is a positive multiple of a different w_i (or is w₀), and the new direction u has negative inner product with it. Thus for any new point q its power relative to such an earlier sphere is

||q−p||²−2(C_old−p)·(q−p)>0.

Any earlier sphere not incident to p excludes p strictly, and therefore excludes all the new q when ε is sufficiently small, by continuity. Finally the new closed sphere lies within distance 2ε||w_j|| of p. Choose ε so small that no old site other than p lies in it. There are finitely many old sites/spheres, and all relevant gaps are strict, so a positive rational ε meeting every condition exists. The three new sites are thus strictly outside all old selected spheres; the new sphere excludes every old noncontact; all four new contacts are independent. The induction invariant is preserved.

At each new site q the new sphere is its unique existing incident selected sphere. Its rational center from q is nonzero and may be used as w₀ for planning that site's own fan. This permits recursive branching and arbitrary finite local degree.

### Complete the forest

The bipartite incidence graph of the given hypergraph (site vertices and hyperedge nodes) is a forest: a simple cycle in it would be exactly a Berge cycle, including the length-two case of two hyperedges sharing two or more labels. Root each nonempty component at a site vertex, with isolated sites treated as roots. Every hyperedge node then has exactly one parent site and three new child sites. Traverse the finite rooted forest, attaching each tetrahedron once its parent site exists as above. For a new disconnected root choose a rational point sufficiently far outside all earlier spheres and distinct from all previous sites. This handles every component.

The resulting finite rational stock has all desired strict empty-sphere, nonzero-volume tetrahedra. These finitely many strict inequalities are open in the site coordinates: the circumsphere center and radius depend continuously on the four affinely independent contacts. Make an arbitrarily small rational generic perturbation of the entire stock, avoiding all four-site affine dependences and all five-site cosphericalities, preserving the designated strict signs. Such points exist because these are finitely many proper algebraic zero sets. A common dilation clears all denominators and preserves the ordinary empty-sphere certificates. Applying the standard stereographic map from the main C6 construction supplies the inscribed tetrahedral facets in R⁴. If exactly four labels form a single edge the strict Delaunay statement still holds; a full-dimensional 4-polytope needs at least five vertices, so the facet version in that degenerate size is understood with an added auxiliary vertex if desired. The nonlocal consequences below concern unbounded sizes.

## 2. No bounded-size incidence obstruction for actual tetrahedral facet families

Consider the class F of finite 4-uniform hypergraphs realizable as a subfamily of actual tetrahedral facets of a convex 4-polytope on their vertex labels, permitting additional auxiliary vertices if necessary for small trivial sizes. For normal sizes at least five and with at least one edge, strict tetrahedral supporting inequalities survive deletion of every unused auxiliary vertex, as proved in c6-abstract-versus-facet-entropy. Thus this convention does not change the large-size counting obstruction.

The class is hereditary under taking subhypergraphs (remove selected edges and, if desired, vertices; the strict actual tetrahedral faces on surviving labels persist, and auxiliary vertices may be retained to ensure dimension four). Every finite Berge-acyclic 4-uniform hypergraph belongs to the class by §1.

The preceding entropy theorem, c6-abstract-versus-facet-entropy, produces nonrealizable linear 4-uniform hypergraphs with Berge girth arbitrarily large, even with α/N→0 and maximum degree of the same order as the average. Fix any integer g. Take one such nonrealizable hypergraph whose Berge girth exceeds g. Every subhypergraph with at most g edges has no Berge cycle, since a Berge cycle uses distinct edges, and is therefore realizable by §1. Also every subhypergraph restricted to at most g site vertices is acyclic, since a Berge cycle uses distinct site vertices.

It follows:

- For every fixed g there are nonrealizable hypergraphs all of whose ≤g-edge subhypergraphs are facet-realizable (and likewise all ≤g-vertex induced subhypergraphs).
- There is no finite family of forbidden (not necessarily induced) subhypergraphs characterizing F. If such a finite list existed, each forbidden hypergraph would itself not belong to F, and its edge count would be bounded by a common g. The above nonrealizable high-girth example contains no such nonrealizable bounded-size subhypergraph, contradiction.
- There is likewise no finite forbidden induced-subhypergraph characterization. The same argument uses the bounded number of vertices.

Combining with the earlier actual high-girth positive construction gives a particularly clear local/global distinction: linearity, any fixed lower bound on Berge girth, and even all possible finite acyclic incidence patterns are compatible with strict geometric facet realization; nevertheless there are global nonrealizable high-girth examples and in fact they dominate the abstract count. Thus there is no bounded incidence-pattern test that completely captures facet-realizability. We do not claim undecidability, nor anything about arbitrary proper straight tetrahedra without a common Delaunay or supporting-hyperplane realization, for which the entropy upper bound was not proved.
