# Complete wedge homotopy type of the two-sided critical-box complex

## Result and scope

For any nonempty stage-generic pair-consistent three-order stock, let K be the pure triangle complex of all counted two-sided critical triples. Let K_L denote its loop-only subcomplex, and C the number of filled elementary cubes of its loop-index lattice. For each nonloop arc e, let G_e^L be its link restricted to loops in both other roles, and H the number of nonloop arcs for which this graph is disconnected. The prior loop-folding and cubical-nerve theorems gave exact Betti numbers and beta1(K_L)≤1. We strengthen them to integral homotopy classification:
   K_L ≃ wedge of beta1(K_L) circles and C two-spheres,
   K ≃ wedge of beta1(K) circles and beta2(K) two-spheres.
Here beta1(K)=H+beta1(K_L), so the circle count is H or H+1. An empty wedge is a point. In particular fundamental groups are free, integral homology is torsion-free, and no other two-complex homotopy phenomena occur in K. This is a statement about the actual counted-box complex for all pair-consistent orders; not a proof of the still-open full J≥n inequality.

We recall the topology already established: loop roots form ordinary chains; their lattice Z_L has interval coordinate fibers, planar coordinate slices S_i contractible, and every consecutive slice overlap has one or two contractible components. The abstract loop triangle complex K_L is the nerve of the coordinate-slice cover of X=U^(2), where U is the full voxel cubical complex, hence K_L≃X. The exact beta2(K_L)=C cube count and beta1(K_L)≤1 were established separately. Dominating loops for every nonloop arc permit deleting nonloop vertices while preserving connectedness and the loop-only link component counts.

## 1. Full cubical U is homotopy equivalent to a graph

Slice U along one fixed axis. It is assembled from planar layers S_i and each intervening bridge (S_i∩S_{i+1})×[i,i+1]. Every finite component of the overlap is contractible, including a single point or a thin lattice tree, and all overlaps are nonempty. At each step let A denote the previously assembled connected complex and let B be the new layer together with its bridge to A. The new piece B deformation retracts onto the new layer, hence is contractible. Their intersection is C_i=S_i∩S_{i+1} at the earlier level, with k_i contractible components.

All these are finite cubical subcomplexes; their inclusions are cofibrations. Therefore their union represents the homotopy pushout of the two inclusions C_i→A, C_i→B. Replacing each component C_i by a point and B by a point yields the equivalent homotopy pushout formed by A plus one new vertex and k_i edges connecting that vertex to the chosen k_i points of A. More explicitly, the homotopy pushout is the union with a mapping cylinder C_i×[0,1], and contractions of each C_i and B give the edge description; homotopies of maps to the path connected A preserve its homotopy type. Contract one new edge and move all other edge endpoints to the same basepoint of A by paths there. Thus the result is homotopy equivalent to A wedged with k_i−1 circles. Starting from the contractible first slice proves U≃wedge of Σ_i(k_i−1) circles. This number is beta1(K_L) by the established first-homology formula.

## 2. Separate the filled cubes by elementary collapses

Fix the same coordinate axis and order all 3-dimensional unit cubes by decreasing integer coordinate of their lower face along that axis (ties in any order). For each cube in this sequence, its upper 2-face along that axis is a free face at the moment it is removed:

* The upper face cannot have been removed as an upper face of another cube because two distinct cubes cannot have the same upper face.
* Only the current cube and the possible immediately-above cube can contain this face as a 3-dimensional cell. The immediately-above cube has already been removed by the order, together with its own, different upper face.
* There are no higher-dimensional cells. Thus the face is contained in exactly one currently retained maximal 3-cell.

Remove the cube and its upper face by an elementary collapse. Repeat until all 3-cells have been removed. No edges, vertices, or other 2-faces have been deleted in this procedure. The result Y is a 2-dimensional cubical subcomplex, and Y≃U by the elementary-collapse equivalences.

Recover X=U^(2) from Y by restoring precisely the removed upper 2-faces, in reverse order, without restoring any 3-cubes. When restoring one face F of a cube, the other five faces of that cube are all present: each was present at the instant the cube/F pair was first removed (no face of a retained cube could have been removed as another cube's free face). Any of them that was removed later has already been restored by reverse order. Their subcomplex is the boundary of a cube minus the relative interior of F, homeomorphic to a closed disk with boundary ∂F. Consequently the attaching loop ∂F→current complex is nullhomotopic in the current complex itself.

Attaching a disk along a nullhomotopic circle, to a path connected CW complex, gives homotopy type current-complex wedge S^2. This follows from the homotopy invariance of the pushout along the cofibration S^1→D^2, replacing the attaching map by a constant; path connectedness allows the basepoint choice. Each of the C restored 2-faces contributes one such sphere. We conclude
   X≃Y∨(wedge of C copies of S^2)≃(wedge of beta1(K_L) circles)∨(wedge of C spheres).
The coordinate-slice nerve equivalence gives the same homotopy type for K_L.

## 3. Nonloop vertex attachments

Delete all nonloop vertices in any order. At a deletion step, e is the removed nonloop arc and K' the remaining connected complex. Its old complex is K'∪(e*G), where G is the current graph link of e. Retain a same-role dominating loop z as in the folding theorem. Every simplex of G also lies in the link of z, because replacing e by its dominating loop enlarges the corresponding box's feasible bounds and preserves both witnesses. Thus the cone z*G is inside K', and the inclusion G→K' is nullhomotopic to the single vertex z on the whole graph, not merely separately on components. In particular this holds when G is disconnected.

The intersection inclusion G→e*G is a CW cofibration. Attaching the cone represents the homotopy cofiber of G→K', equivalent, by the nullhomotopy, to K' wedged with the unreduced suspension Sigma G. If G has k nonempty connected components G_1,...,G_k and each graph component has cycle rank b_j=|E(G_j)|−|V(G_j)|+1, then the suspension is a wedge of k−1 circles and Σ_j b_j two-spheres. To see this, first replace each component by a bouquet of b_j circles by collapsing a spanning tree; these component equivalences preserve the suspension. The suspension of the remaining k basepoints is a graph of k arcs joining the same two suspension poles, equivalent to k−1 circles. Each suspended graph loop attaches a two-sphere: its cylinder's endpoint circles collapse at the poles and its shared basepoint path is one of those k arcs, giving a sphere with a prescribed connecting meridian. Equivalently, choose one basepoint in each component, suspend the graph pairs and collapse a spanning tree of the pole-to-basepoint paths; each remaining graph loop contributes a 2-cell with null attaching loop (the path forward and backward). This proves the wedge count for arbitrary disconnected G.

Reverse the deletions to rebuild K from K_L; each step adds these circles and spheres as wedge summands. The prior component preservation theorem gives k=components(G_e^L), so each nonloop contributes exactly one circle iff its loop-only link is disconnected. The sum of the graph cycle ranks contributes precisely the additional beta2 by the same wedge decomposition (or by the earlier Mayer-Vietoris count). This establishes the claimed full homotopy type, with no local simple-connectivity assumption on K'.

## 4. Replay

Run node check.js. The exact checker independently reconstructs the critical arcs, counted triangles and loop cubes, and performs the top-face collapse schedule on each of the three possible axes. At every removal it checks that the corresponding upper face is still present and has no remaining cube above. At every reverse addition it checks the five other faces of that cube in the actual remaining two-complex. It then verifies the graph-link component and cycle ranks under the actual successive nonloop deletions and matches both wedge Betti counts against independent GF(2) simplicial boundary elimination. The homotopy equivalences themselves are proved above, not inferred from the finite checks.
