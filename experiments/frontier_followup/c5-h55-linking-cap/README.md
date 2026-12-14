# H55: radical separation, linking and a twelve-site cap of 33

Take sixteen distinct Euclidean 3-space sites with minimum strong net 12 for bounded open balls containing at least three sites. G is the graph of exact two-site traces and H its complement. **If H has 55 edges, every twelve sites span at most 33 H edges.** Equivalently every four-set touches at least 22 H edges. No clique or general-position assumption is made. This does not alone exclude H55.

## A mod-two linking obstruction on exact traces

Two disjoint nonempty exact traces have disjoint convex hulls: shrink their open witness balls slightly to clear all ties while preserving membership. Subtract their squared-distance-minus-radius-squared functions. The resulting affine function is strictly negative on one trace and strictly positive on the other.

Use the family T of triples with at least two common H neighbors. Each is a full exact trace: adjoin two such neighbors; there must be a full triple in this five-set, and it is G-connected, so no triple can cross the cut. For each t in T form a graph B(t) on the remaining sites using all G edges there plus every edge contained in a triple of T **disjoint from t**. Every segment of B(t) misses the closed triangle spanned by t, by the preceding separation. We may perturb all sites sufficiently little to make the full straight complete graph an embedding: no three collinear or four coplanar, with all finite strict separations retained. We do not require that the perturbation preserve the net size or H. Now the boundary of t has mod-two linking number zero with every cycle of B(t), by its spanning triangle.

Here is a simultaneous linear test with no unknown coordinates. Start from a reference drawing on strictly convex projected vertices in cyclic label order, with no triple crossings. At each projected crossing of edges ij,km (i<j, k<m), put ij above km exactly when i<k<j<m; small independent height bumps realize this diagram in space. The mod-two link of disjoint cycles is the parity of crossings where the first cycle passes over the second: one can sweep the second upward to above the first, counting transverse passages, then separate. There is one unknown bit x for each **unordered** pair of disjoint edges, shared across all constraints. For any two disjoint cycles the actual link equals the reference link plus the sum of x over their cross pairs. Indeed ambient-isotope the actual vertices to the reference positions, moving one at a time along paths avoiding other vertices (using auxiliary positions if needed). Then deform each edge to its reference arc relative to its endpoints. In a generic piecewise-linear deformation avoiding unrelated vertices, opposite arcs of disjoint cycles meet only in isolated transverse crossings, each toggling the link. Equivalently perturb the triangulated swept strips of moving edges relative to their boundaries to intersect fixed unrelated edges transversely and miss vertices; self-intersections do not affect a link between disjoint cycles. The parities of the disjoint edge-pair events are the required bits.

Thus for every t in T there must be potential bits p(t,i) with, for ij in B(t), i<j,

    p(t,i) + p(t,j) = Σ_{km in boundary(t), k<m} ( [i<k<j<m] + x({ij,km}) )    over GF(2).

Indeed the right side sums to zero on all cycles, so its path integral from a root is well-defined separately in each component. The test in link.py uses integer bitset Gaussian elimination with bit zero reserved for constants. Inconsistency excludes every realization. The test is necessary only, and does not presuppose that all the auxiliary edges are G edges.

## Exhaustive reduction

Let E be the largest induced twelve-site H count. By [the twelve-site theorem](../c5-h12-strength/README.md) it is at most 36. Enumerate E=36,35,34. As in the [H56 exterior census](../c5-h56-k4/README.md), enumerate a densest four-set A of the chosen twelve, densest four-set B in the remaining eight and final four-set D. Every outsider to a densest four-set has at most two contacts to it, since it has minimum degree among those five and the common-neighborhood rule excludes minimum degree three (see the linked audit). Enforce reverse caps only for ties. Try all eleven internal types and all allowed join sizes and masks, reducing BD under both internal automorphism groups, AB under A alone, leaving AD labeled. Test all induced local guards there including reciprocal forced completions; the clique deficit cap is **11**, since a clique has at least 55−36−6=13 attachments out of a possible 24. None of those guards uses the new conclusion. Bucket twelve-site charts by degree/codegree signatures and discard duplicates only by explicit adjacency-preserving bijection.

For a new exterior vertex with d neighbors in the twelve, maximality implies its degree is minimum in the induced thirteen (exchange any old vertex). In particular 11d≤2E, hence d≤6. List every such mask passing induced guards. Insert the four exterior vertices in descending lexicographic order of (d,mask), allowing repeats, trying every subset of earlier exterior vertices as additional neighbors. With i already assigned and L edges still needed, the next d must satisfy

    L ≤ (4−i)d + 6 − choose(i,2).

Apply the same capacity after the insertion, require exact total, and use only the old four-set touch cap 19 at completion. This enumeration is a superset; it need not check all other twelve-sets for maximality.

|E|12-site orbits|labeled extensions|16-site orbits|link-consistent|geometric survivors|
|---:|---:|---:|---:|---:|---:|
|36|2|3720|40|0|0|
|35|17|1053|199|0|0|
|34|712|3635|495|13|0|

For the 13 residual graphs use [the endpoint-star lemma and full-cell test](../c5-h56-four-packing-star/README.md), independent of packing. The sibling iso.py performs exact full-graph deduplication and cell.cpp generates candidate unsplit cells. As in [H56 K4](../c5-h56-k4/README.md), require every G edge and each endpoint plus its forced H-edge completions together in a cell. Recover facets by induced nonseparating cycles and require cells intersecting on two vertices to share an edge, or on more vertices to share a facet. Branch on the uncovered target with fewest choices, removing earlier alternatives and incompatible cells. No global Euler or genericity assumption is used. The 13 searches fail in at most 11 nodes each.

Run sh replay.sh with C++17 and Python 3.10+ beside c5-h56-four-packing-star. COUNTS.txt, REPS.txt (only link-consistent graphs), STAR.txt and the hashes of intermediate streams are checked. The linking lemma itself is independent of the enumeration and works with any certified exact-trace families of the indicated sizes.
