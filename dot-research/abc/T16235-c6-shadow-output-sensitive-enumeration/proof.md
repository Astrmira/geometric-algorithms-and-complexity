# C6: Output-sensitive actual facet cycle from a convex planar shadow

The preceding coherent flip circle is not only structural. At a generic convex planar shadow it gives an explicit streaming enumerator of actual 4-dimensional facets, in the order of the transverse support angle.

## The exact algorithmic statement

Input: N≥5 labeled points of full affine dimension 4, affine GP, in cyclic convex planar projection order. Write the points (x_i,y_i,z_i,w_i). For each quadruple Q let λ_Q be its nonzero planar affine dependence (alternating signs in cyclic order), and write c_Q=(Σ λ_i z_i, Σ λ_i w_i). Assume no c_Q is zero, no distinct c_Q vectors are parallel, and the fixed initial direction (1,0) is not perpendicular to any c_Q. These are finite generic conditions; as proved in the earlier shadow packet, a sufficiently small transverse-coordinate perturbation preserves all facets and the projection and can enforce them. The algorithm below is asserted for input already satisfying these conditions or with an appropriate symbolic perturbation, not the cost of searching for a generic rational perturbation.

Given the initial scalar-height lower triangulation for h_0=(1,0), the whole event cycle of F actual tetrahedral facets is output in O((N+F) log N) real-arithmetic operations, using O(N) live storage (excluding the streamed output). All primitive operations involve constant-size determinants and angular comparisons; rational input uses exact integer/rational arithmetic, with bit complexity dependent on input lengths. The initial triangulation can itself be obtained from an ordinary 3D convex hull in O(N log N) real-arithmetic operations, e.g. the classical Preparata–Hong algorithm (1977, Communications of the ACM 20(2), 87–93, https://doi.org/10.1145/359423.359430). Separately, a fully self-contained queue initialization takes at most binom(N,2)−N local flips with O(N+number of flips) queue work; the accompanying checker uses that simpler initializer.

This is a specialized constructive enumeration of a coherent 4D shadow, not a claim to improve general 4D output-sensitive convex hull algorithms, or a new independence bound.

## Proof

### 1. Constant-size flip certificate

For an internal triangulation diagonal e, its two incident triangles span four convex-position planar vertices Q. The two possible diagonals are exactly the two pairs of opposite vertices. The scalar affine height dependence is C_Q(h)=c_Q·h. Choose the overall sign of λ_Q so that entries at the first and third cyclic vertices are positive; then the first-third diagonal is a valid local lower fold exactly when C_Q(h)<0, and the other diagonal exactly when C_Q(h)>0. This follows at the intersection of the diagonals by interpolating heights along the segments: after positive rescaling λ expresses the difference between the two affine interpolated heights there. The lower surface uses the smaller height. At equality it is the four-point flat quadrilateral.

The two roots of this scalar fold certificate are the primitive rays perpendicular to c_Q, computable in constant-dimensional exact arithmetic.

### 2. A triangulation whose internal folds are all locally convex is the lower triangulation

The height function is continuous and affine on each triangle. A generic line segment through the projected polygon meets finitely many edges in their interiors and transversely. Local lower convexity across each shared edge is precisely the order of the outgoing directional slopes. Hence along every such segment the slope is nondedecreasing. Taking limits handles segments passing through a vertex or lying on an edge, proving global convexity on the polygon.

The lower envelope of the convex hull of the lifted sites is the largest convex function below the specified heights on polygon vertices: any other such convex function is bounded above by the height of every convex combination of vertices representing that projected point. Conversely the triangulated piecewise-affine function uses an actual convex combination in its current triangle. Therefore if locally convex it is exactly the lower envelope. With no zero fold at the given parameter, the lower triangulation is unique.

### 3. Queue initialization, independently bounded

Start at any fan triangulation. Keep a pending queue of edges whose fold condition needs checking. An invalid fold is repaired by a diagonal flip. At the diagonal crossing its alternative height is strictly smaller, and on the entire quadrilateral the new piecewise-affine surface is at most the old: subdivide by BOTH diagonals into four small triangles and compare the difference at each small triangle vertex. Thus the surface decreases pointwise, strictly at that crossing point. A removed diagonal can NEVER be reinserted by further height-decreasing flips: if restored, its interpolation height along the entire segment is fixed by its two labels and would recreate the earlier, now strictly larger, value at that crossing. This contradiction proves the bound by the number of distinct nonboundary diagonals.

Only the removed diagonal, inserted diagonal, and four boundary edges of the quadrilateral can change their two incident triangles. Enqueue just these edges, deduplicating pending entries. Initially enqueue the current edges. Every queue test is constant-size and each flip adds at most six tests; the queue and explicit triangulation need O(N) storage by discarding absent edges or deduplicating. More precisely one may avoid enqueueing absent edges immediately and erase any pending removed edge in O(1) with a doubly linked queue; the implementation's pending set may temporarily retain deleted diagonal tokens, bounded by the queue operation count. This elementary initializer is finite and is not needed to obtain the faster initial hull bound above.

### 4. Circular event heap

Store each present internal diagonal by its incident triangles and one future event root: the first root of C_Q strictly after the current direction in the positive angular sweep from fixed h_0, if one exists before returning to h_0. Maintain these candidate rays in an indexed min-heap, with exact angular comparisons by half-plane and planar determinant, no numerical angle computation. Initialize candidates for the O(N) internal diagonals.

Assume the current triangulation is the lower triangulation for an infinitesimal step after the current direction. Until the minimum next heap direction no local fold can become invalid, by the exact fold criterion. Therefore the whole triangulation is lower until then. At that minimum, exactly one internal fold becomes zero by genericity; the adjacent quadrilateral is flat and exposed, and the alternative diagonal becomes the lower one after the parameter crosses that direction. Flip it, emit the four labels and directed support ray, and refresh heap entries only for the up to six locally affected diagonals. The new diagonal's equality at the current direction is ignored (choose only roots strictly later). Every unchanged edge retains exactly its incident triangles and certificate; its next event stays valid. If no heap event exists, the triangulation remains lower through the initial direction at the end.

Every actual tetrahedral facet is exactly one lower quadrilateral direction in this sweep, as proved independently in the earlier convex-shadow packet. A strict 4D facet's transverse supporting component is nonzero in this shadow (a plane line contains at most two projected labels), and the sign of the transverse component selects exactly one of the two perpendicular rays. Thus the emitted event list contains all F actual facets exactly once and the final triangulation equals the initial one. Each event updates O(1) heap entries at O(log N) arithmetic comparisons and has O(1) new certificate computations. There are O(N) simultaneous edge entries, triangles and live heap states. This proves the stated operation and memory bounds.

## Reproducible controls

The independent replay creates 72 generic exact-integer convex-parabola-shadow banks with N=5,...,10 (12 each), and compares the heap algorithm BOTH with full 4D determinant-support facet enumeration and with a separate scan of all live fold candidates. It additionally checks 20 exact-integer banks at N=16,32,64,96,128 (four each), comparing the entire ordered list of directed roots and removed/inserted diagonals against the live-scan implementation. It verifies that no removed diagonal reappears during elementary initialization and that the final triangulation agrees with the initial one. Altogether: 92 actual stocks, 8,121 exact facet events, 1,956 initial flips, 39,162 local certificate computations, 32,809 candidate updates, 6,353 initial fold tests. Heap comparison count (149,650 in the supplied JS implementation) is a measured implementation-dependent statistic, not part of the theorem.

Replay: node check.js > actual.json ; cmp actual.json control.json
