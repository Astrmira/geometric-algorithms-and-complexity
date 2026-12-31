# Bounded-contact weak support extension of the degenerate tangent-pair bound

Retain the unit-spherical macro stock and its distinct tangent lines. In the graph definition of the main packet, replace strict two-macro support by the following weaker condition: the supporting hyperplane contains both tangent lines, is nonnegative oriented on the whole macro stock (sign chosen consistently), and contacts between 2 and h macro labels in total, for some fixed integer \(h\ge2\). The two lines must still be coplanar. We show
\[
 |E(G_h)|\le \frac m4\left(1+\sqrt{1+4(9h-4)(m-1)}\right)
             =O(\sqrt h\,m^{3/2}+m).
\]
This is useful only when the cap is meaningful, in particular subquadratic for \(h=o(m)\). For h=2 the main packet gives its sharper explicit constant and K3,3 exclusion. No K3,3 exclusion is claimed in this weak extension.

## A. A common three-flat has internal degree at most 2(h-1)

As in the main proof project a common affine three-flat of tangent lines along the direction of a chosen line i onto a plane. The distinguished projection \(P_i\) is not shared by another macro, by unique tangent point. If an exposing support restricts identically to that flat, the entire subfamily lies in its contacted macro set, so its degree is at most \(h-1\). Otherwise a support contacting i and j descends to a supporting line through two distinct projected points. If the projected hull is two-dimensional, at most two boundary supporting lines through \(P_i\) contain any other projected point: two incident edges if \(P_i\) is a vertex, only its boundary side if it is a non-extreme boundary point, and none if interior. If the projected hull is a segment, the support through two points contains the whole projected stock, so again there are at most h labels. The projection cannot be a point with several labels. Each supporting line containing another projection has at most h contacted original labels in this subfamily because the score is a nonconstant affine functional on the quotient with that zero line. This includes coincident projections of non-i labels: they all count in the same support's cap. Hence the degree is at most \(2(h-1)\).

When the two endpoint tangent lines are skew, all common neighbors lie in their spanned three-flat, just as in the main proof. Their codegree is consequently at most \(2(h-1)\).

## B. For coplanar endpoints, at most h-2 common neighbors escape the shared class

The distinct endpoint lines span a plane \(\Pi\) and are either concurrent at their unique point or parallel in their common direction. Every third line coplanar with both either belongs to that same class or lies in \(\Pi\). If any common graph neighbor's line is outside the class, its line is in \(\Pi\), and its pair support with the first endpoint contains the whole plane spanned by two distinct lines, hence all macro points of ALL tangent lines contained in \(\Pi\), including both endpoints. Thus the total number of those other lines is at most \(h-2\). Consequently every coplanar endpoint pair has at most \(h-2\) common neighbors outside its unique class.

## C. Graph induced by one class has at most 3hs edges

For any class of s lines the class macro points all lie in an affine three-flat \(z\cdot p=1\) if concurrent at z, or \(v\cdot p=0\) if parallel to v. They are extreme in their convex hull. If \(s\le h\), the trivial edge bound \(\binom{s}{2}\le (h-1)s/2\) suffices. Otherwise no admissible support restricts identically to their affine hull. Any qualifying pair belongs to an exposed face of the class hull with at most h vertices, including the pair itself. In dimension three a proper exposed face is a vertex, edge, or polygonal facet. Count the 3D hull edges separately, at most \(3s-6\). For all polygonal facets with at most h vertices, sum their pair counts:
\[
 \sum_{F:\,k_F\le h}\binom{k_F}{2}
       \le \frac{h-1}{2}\sum_F k_F
       = (h-1) f_1
       \le 3(h-1)s .
\]
Here the sum of polygon side counts over all facets is twice the number of polytope edges, and planarity gives \(f_1\le3s-6\). A pair in more than one face is harmlessly overcounted. In lower dimension the only nontrivial proper exposed faces of the convex hull are its edges, and the same weaker \(3hs\) bound holds. Therefore every class's induced graph has at most \(3hs\) edges even if graph edges are not literal hull-edge pairs.

## D. Sum wedges using exact class multiplicity

As in the main packet, different classes share at most one line and \(\sum_C\binom{s_C}{2}\le\binom m2\). The total length-two wedges with skew endpoints is at most \(2(h-1)\binom m2\). With coplanar endpoints the out-of-class centers contribute at most \((h-2)\binom m2\). All other wedges belong to a unique class, and for that graph
\[
 W_C\le(s_C-2)e_C\le3h s_C(s_C-2)\le6h\binom{s_C}{2}.
\]
Consequently \(W\le(9h-4)\binom m2\). The universal degree-sum inequality \(W\ge2e^2/m-e\) gives the displayed bound.

## Scope

One hyperplane per edge with at most h total macro contacts suffices; no uniqueness or general position assumption is required. Arbitrarily large weak common-support classes remain uncontrolled when h is comparable to m. Likewise edges with three independent direction/difference constraints (rank-three, no extra normal freedom) are not part of this graph. This proof is an analytic extension of the exact geometry in the main packet, not a new claim about all physical tetrahedra.
