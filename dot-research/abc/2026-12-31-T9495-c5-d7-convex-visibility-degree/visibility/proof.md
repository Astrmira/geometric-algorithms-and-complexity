# D=7 common-zero ring: actual convex hull forces unknot and short visibility

Retain the hypothetical actual prime convex GP no-safe-five 16-stock with all-tight deficit D=7 and the empty-intersection branch; U7 are the cyclic labels with genuine F_i={i,i+1,i+2,i+3}, true tight t_i={i,i+3}, and W9 outside. The previous structure packet proved K[U] is exactly this induced seven-tetrahedron solid torus and Alexander homology of W. This stronger result uses actual convexity, not arbitrary PL embedding.

## 1. Exactly two convex-hull completions, independently exhaustive
Let P be the actual convex 4-polytope and Q=conv(U). Each original true edge on U remains a true edge of Q, by its supporting functional; each original strict supporting F_i remains a facet of Q. GP ensures Q full-dimensional and simplicial. Thus f_1(Q)=21, f_0(Q)=7, and for a simplicial 4-polytope f_3=f_1−f_0=14 by Euler and 2 f_3=f_2. Need exactly 7 additional tetrahedron facets beyond the given F_i. Of 28 other four-subsets of U, exactly 14 do not contain an interior U triangle (one of the seven ridges already having two incident F_i). Enumerate all C(14,7)=3432 completions, enforce every triangular ridge precisely twice, and check every vertex link has (6,12,8) sphere incidence and each of its vertex links a single connected cycle. Exactly two completions survive:
I: all G_i={i,i+1,i+3,i+4} mod7, i.e. ((0,1,3,4),(0,1,4,5),(0,2,3,6),(0,3,4,6),(1,2,4,5),(1,2,5,6),(2,3,5,6)).
II: all G_i={i,i+2,i+4,i+6} mod7, i.e. ((0,1,3,5),(0,2,3,5),(0,2,4,5),(0,2,4,6),(1,2,4,6),(1,3,4,6),(1,3,5,6)).
Canonical JSON SHA256 8a69116d1949e57daf83936f12a3a53eba131bd5ef7b4335d2a705ef91557efa. These are exactly the cyclic-4-polytope facet patterns in cyclic vertex orders step1 and step2 (both realizable abstractly by the respective moment-curve ordering), but no assertion of a no-safe-five extension follows from that.

In both types the seven complementary facets have induced dual graph a simple 7-cycle, 21 true edges and 21 triangles, of which 14 are the boundary triangles shared with K[U]. Each vertex-link fragment has four triangles, six vertices, nine edges, Euler1, and is a disk. Every edge and vertex is on the boundary; dual spine is circle. Hence the closure of the complement of the solid torus |K[U]| in ∂Q is another solid torus. The verifier checks both exact facet lists, cyclic dual traversal, common boundary and local links. This is a statement about the true convex Q realization as well as its combinatorics.

## 2. Radial homeomorphism proves unknottedness in actual P
Take a point c in int(Q), also int(P). The map ∂P→∂Q obtained by intersecting the ray from c through a boundary point with ∂Q is a homeomorphism. Each F_i is a common supporting facet of Q and P, the very same geometric tetrahedron, not just a combinatorial identification. Thus this radial map fixes every point of |K[U]|. Consequently in the actual original ∂P≅S³ this solid torus has complement another solid torus, and its core bad dual circle is unknotted. This strengthens the previous result which intentionally did not assume unknottedness from abstract PL topology. In particular S³ minus |K[U]| is homeomorphic to the open solid-torus interior, and the opposite induced nine-label complex K[W], to which that complement barycentrically deformation retracts, has homotopy type S¹, not just its integral homology. No such conclusion is licensed for arbitrary abstract gluing.

## 3. Exact short visibility of every exterior vertex
Each w∈W is outside Q (it is an extreme vertex of P and not in U). No w is on a Q facet hyperplane by GP. Let I(w) be its visible Q facets, namely those whose supporting outer halfspace contains w strictly. Each F_i supports the whole P, so w is on the inner side of all F_i; I(w) consists solely of complementary G facets.

The union of visible facets of a convex polytope from an exterior point in strict facet GP is a closed 3-ball. For completeness take a hyperplane strictly separating w from Q and section the cone of rays from w meeting Q on that hyperplane. Its compact section is a convex 3-ball; sending each ray to its first boundary point in Q bijects the section with the visible surface including its horizon. A ray cannot be contained in a facet plane through w by GP. The continuous radial projection from the compact surface is therefore the inverse homeomorphism. Its facet adjacencies across interior triangular ridges form a connected graph (interior path perturbation avoids lower-codimension strata). Thus I(w) forms a nonempty cyclic interval in the complementary dual 7-cycle, possibly full a priori.

The exact f-vectors for ANY consecutive k complementary facets, either completion, are:
k=1 (4,6,4,1), χ=1;
k=2 (5,9,7,2), χ=1;
k=3 (6,12,10,3), χ=1;
k=4 (7,15,13,4), χ=1;
k=5 (7,18,16,5), χ=0;
k=6 (7,20,19,6), χ=0;
k=7 (7,21,21,7), χ=0.
This rules out k≥5 by Euler of a ball, so **every visible interval has length at most FOUR**. For k≤4 consecutive facets each add one new vertex, their visible ball has no interior vertex, and altogether k+3 vertices. These are all on its horizon. In Q∪{w}, the w-U edges have exactly these k+3 endpoints (new facets cone over horizon triangles; all and only their vertices adjacent to w). Adding the other W points cannot create an edge absent in Q∪{w}; they can only erase such an old supporting edge. Hence actual original deg_U(w)≤k+3. In particular any outside degree14 vertex has ≥6 U-neighbors (≤8 W-neighbors) and must see an interval of length3 or4. If k=3 and d_w=14, all eight W neighbors are present and the single missing neighbor is the unique U label not in the visible ball.

Every complementary G of ∂Q must be visible from at least one W, since otherwise its supporting facet survives in P whereas K[U] has only the seven F_i.

## 4. Visible intervals of the seven forced attachment labels
For t_i={i,i+3} let w_i be its third actual link vertex (outside U). The two actual facets t_i+{i+1,w_i} and t_i+{i+2,w_i} are strict supporting facets of P and hence also of Q∪{w_i}. Therefore in the insertion of w_i into Q, the corresponding old triangles t_i+(i+1) and t_i+(i+2) are horizon ridges. They are boundaries of F_i (nonvisible) and two complementary G facets, so both complementary endpoint G's must be visible from w_i.

The exact independent verifier determines each t_i incidence block in the complementary dual cycle. In type I the Q-link of t_i has length4, consisting of one F_i and three consecutive G's; in type II length3, one F_i and two consecutive G's. Its two endpoint G's are the ones just forced visible. Since any interval has length≤4, an interval containing both endpoint G's necessarily contains the entire block (the other way around the 7-cycle would take at least six entries in type I, or all seven in type II). Thus each w_i sees at least 3 Gs in type I and at least 2 Gs in type II, including its prescribed full block. The verifier checks this for all 7 edges, all interval starts and lengths1–4. Any length≤4 interval contains at most two such blocks in type I, and at most three in type II. Therefore no outside label can serve as w_i for more than two t_i in I, or more than three in II. Adjacent i already have distinct w_i from the prior tight-link theorem. These are strong necessary real-geometry visibility constraints. They do not prove either completion extends to a real no-safe-five stock or exclude both.

## Exact controls
Run verify.py (Python standard library). All 3432 completions, both complementary cycles, 98 arc f-vector computations, all endpoint→block inclusions and occupancy capacities checked. No arbitrary stock realization attempted.
