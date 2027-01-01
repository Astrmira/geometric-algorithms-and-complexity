# C6: Outerplanar owner side plus an independent side, with simultaneous acute spheres

## Theorem

Let H be a finite linear 4-uniform hypergraph of maximum label degree at most two. Suppose its simple owner graph admits a partition A∪B with B independent and G[A] outerplanar. Then H is realizable by genuine strict Delaunay tetrahedra in R³, with the two incident circumsphere-center directions at every shared label simultaneously inside any prescribed positive angular aperture. It follows H is realizable by an actual selected tetrahedral facet family of an inscribed simplicial 4-polytope.

This strictly extends the red linear-forest side theorem. The red geometry is now a thin weighted planar power diagram realizing an arbitrary outerplanar triangulation; the blue geometry uses a smaller-scale near-tangent ball family. It does not cover an arbitrary planar (not outerplanar) red subgraph, or arbitrary adjacency within the blue side.

## 1. Regular weights for the desired red adjacency

Order the vertices of the outerplanar red graph, adding dummy red owners for tiny sizes if necessary, as vertices of a convex polygon whose noncrossing straight diagonals include all red edges. This follows by augmenting an outerplanar graph to a maximal outerplanar graph on an outer-cycle ordering; if desired one may use additional dummy polygon vertices. Take distinct positive rational parameters t_i in this order and polygon positions (t_i,t_i²), which are in strictly convex position with the same boundary ordering (including the closing edge). Choose rational regular heights w_i so that all desired red edges are edges of a regular triangulation of this convex polygon.

For completeness every triangulation of a strictly convex polygon is regular, by ear induction. Remove an ear vertex v with its one ear triangle in the chosen triangulation; assign strict lower-support heights to all remaining vertices by induction. Add v with a sufficiently large height so that it lies strictly above every old lower triangle support plane. The affine plane through v and its two polygon neighbors, the ear triangle, lies arbitrarily low when extrapolated to every other polygon vertex as the height at v increases, since all those vertices are strictly on the opposite side of the diagonal between its neighbors. Thus this ear plane strictly supports below all other points, while old supports remain. The base triangle is immediate. Choosing at every step a sufficiently large rational height yields strict rational support data.

For every desired red edge ij, fix a planar coefficient vector ξ_ij for which the affine score w_i−2ξ_ij·(t_i,t_i²) attains its minimum exactly at i,j. Such a vector exists from the regular lower hull: take a lower facet containing the edge and slightly adjust its supporting normal towards any strict edge-exposing normal, retaining a negative last coordinate. This gives a lower support with only the two edge contacts. All these finite witnesses can be rational for rational input, or chosen real; precise rationality is inessential in the existence proof.

## 2. Small red weighted balls

Introduce a positive small parameter s and put α=s⁴, β=s⁶, γ=s¹². Red ball i has center C_i=(α t_i,β t_i²,0), weight height h_i=α² t_i²+γ w_i, and squared radius

R_i²=1+||C_i||²−h_i=1+β²t_i⁴−γ w_i.

It is a positive genuine ball for sufficiently small s, with power

p_i(x,y,z)=x²+y²+z²−2α t_i x−2β t_i² y + α²t_i²+γ w_i−1.

For a desired red edge ij, let
x=γ ξ_(ij,1)/α,
y=α²/(2β)+γ ξ_(ij,2)/β.
Then the part of this power depending on i, apart from the common x²+y²+z²−1, is exactly γ[w_i−2ξ_ij·(t_i,t_i²)]. Thus the two designated red owners tie strictly ahead of every other red owner at these horizontal coordinates. They are small coordinates: x=O(s⁸), y=s²/2+O(s⁶). Put z equal to the negative square root making their common power zero. It exists and tends to −1, because x,y and the common γ score tend to zero. This is a strict exposed red-red pair point among the red balls. The two red spheres intersect transversally: their center distance is of order s⁴ for fixed distinct parameters, their radius difference is O(s¹²), and their radii sum tends to two. Thus strict exclusions persist on an open arc of their intersection circle.

We will place all blue balls near the positive vertical pole, so the just-constructed negative-pole red-red exposures remain strictly outside every blue ball.

## 3. Blue balls and every red-blue exposure

Take distinct fixed real constants b_j for blue owners. Choose unit directions v_j in the yz-plane near +e_z, with rational half-angle parameters b_j s³, i.e. v_j=(0,2b_j s³/(1+b_j² s⁶),(1−b_j² s⁶)/(1+b_j² s⁶)). Their pairwise distances are Θ(s³) with positive constants for each fixed pair. Set ρ=κ₀ s³ where κ₀>0 is a sufficiently small fixed constant so the blue closed balls are pairwise disjoint for small s, and let ε=s⁴, κ=1−ρ+ε. Blue owner j has center D_j=κ v_j and radius ρ. Blue balls therefore converge to the positive vertical pole as s→0, disjoint from every chosen negative-pole red-red contact. For sufficiently small s, ε<ρ/2.

Fix any red i and blue j. On the plane x=x_i=α t_i, the yz section of red sphere i is the circle centered at (β t_i²,0) of radius R_i=1+O(s¹²). The blue section is centered at the yz part of κ v_j, of radius ρ_i=sqrt(ρ²−α² t_i²)=ρ−O(s⁵). Their planar center distance is d_ij=κ+O(s⁶)=1−ρ+ε+O(s⁶), by the triangle inequality for the tiny red y-center displacement. Hence

|R_i−ρ_i| < d_ij < R_i+ρ_i

for sufficiently small s: the lower inequality has a margin ε+O(s⁵)>0 and the upper has leading margin 2ρ≫ε. They intersect transversally in two points. Any such point has y=O(s³) since it lies in the blue ball near that direction.

At x=x_i and y=O(s³), each other red l has strictly larger power than red i, because

p_l−p_i = α²(t_l−t_i)² − 2β(t_l²−t_i²)y + γ(w_l−w_i).

The leading positive term is Θ(s⁸), while the other terms are O(s⁹) and O(s¹²). The common red-blue point therefore strictly excludes every other red ball. It also excludes every other blue ball because those closed balls are disjoint. Consequently every red-blue pair has an exposed circle arc. We use only desired cross edges as labels, and arbitrary additional exposures do not matter. Distinct spheres have a nondegenerate intersection circle by the transversal section test.

Private patches exist too. At x=x_i, y=0 on red sphere i choose its negative z solution (it tends to −1). The same power difference excludes every other red owner, and blue owners lie near +z. For blue j, its outward radial point (1+ε)v_j is strictly outside all red balls: the red power there is 2ε+ε²+O(s⁸) (the red center dot with v_j is O(s⁹)), positive for small s. It also excludes every other blue ball by disjointness. Exclusions persist on open spherical patches.

## 4. Distinct planes, simultaneous acute angles, actual tetrahedra

For a fixed red owner, radical plane normals for different red partners are differences of distinct points on the parabola (α t,β t²,0), with slopes proportional to distinct t_i+t_j, hence nonparallel. Red-blue radical normals have nonzero vertical component, unlike red-red. Between different blue partners at a fixed red owner they are also nonparallel: the blue centers form a circle arc in the plane x=0, and the red center has x=α t_i>0, so three such centers cannot be collinear. At a blue owner, distinct red partners lie in z=0 and the blue has nonzero z, again avoiding collinearity. Thus all relevant radical planes are distinct.

For red-red pairs the center distance tends to zero and both radii tend to one, so their center-direction angle tends to zero. For red-blue pairs the cosine formula is

(R_i²+ρ²−||C_i−D_j||²)/(2R_iρ).

Here R_i²=1+O(s¹²), ||C_i−D_j||²=κ²+O(s⁸) (the dot product with the blue direction is O(s⁹)), and κ²=(1−ρ+ε)². The ratio tends to one since ε/ρ=O(s)→0 and s⁸/ρ→0. Therefore every required pair angle can be made arbitrarily small simultaneously.

This is an exposed ball arrangement in exactly the sense of the planar owner / one-owner gluing theorem. Choose shared labels in its strict exposed pair arcs, private labels in their strict sphere patches, and all tetrahedral affine volumes simultaneously nonzero by the analytic affine-span selection argument from the bipartite owner theorem. Each owner sphere is then the actual strict circumsphere. Generic rational perturbation preserves the finite strict signs and chosen positive-margin acute aperture; the standard inscribed lift yields actual tetrahedral facets. Dummy red owners may be discarded before choosing the physical labels; removing constraints never destroys a strict exposed arc.

The construction is also compatible with the proved one-owner ball gluing, so each such graph can serve as a block in a tree-like union with other sufficient owner blocks. Its power diagram mechanism deliberately requires the red family to have all cells accessible at the line y=0 (the dominant α² term); this proof does not automatically extend from outerplanar to arbitrary planar red internal graphs.
