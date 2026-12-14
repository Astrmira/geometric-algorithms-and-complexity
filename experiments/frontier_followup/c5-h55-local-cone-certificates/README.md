# Eight labeled H55 K4 survivors: local cone certificates

For each of the eight H graphs in o61, no sixteen-site sample of
minimum strong three-ball net size 12 has that graph as complement
of its exact pair traces. This is a local certificate only, not
a claim that these eight graphs exhaust any particular search.
Each input row is SURVIVOR and 16 decimal adjacency masks, bit i
for site i, zero-based. None requires testing a global linear
system.

## Why ten local tests suffice

Any five sites contain a full exact triple (or their eleven-site
complement hits every ball containing three or more, after generic
center perturbation and shrinking). Such a triple is connected by
exact pair edges: order its three sites by distance from the center,
take the first pair, and move toward the third. Squared-distance
differences are affine, so this third site remains ahead of every
outsider and forms a pair at its first overtake of the second site,
after resolving any ties. Thus a triple with two common H neighbors
is forced, by adjoining those neighbors. Denote these triples by T.

Two disjoint exact traces have disjoint convex hulls, by slightly
shrinking their witness balls and subtracting the two resulting
squared-distance-minus-radius-squared functions. Consequently the
closed triangle of t in T misses an edge ij disjoint from it whenever
ij is a pair trace or some triple of T disjoint from t contains ij.
If all three edges of a disjoint triangle u pass this test, its
boundary is unlinked modulo two with the boundary of t. The same
holds with roles reversed. Call this the direct test. All strict
separations persist after a small generic perturbation, so the
complete straight graph can be assumed embedded without assuming
the perturbed sample has exactly the original adjacency graph.

There are ten complementary triangle pairs on six vertices. Their
mod-two links sum to one. For completeness, in a reference diagram
place the six projections in strictly convex cyclic label order
0 through 5 with no triple crossings, giving the edge with earlier
lower index the overpass on every interleaving pair. Realize such
a diagram by small height bumps. The link is the parity of overpasses
of the triangle containing 0 above its partner, by sweeping its
partner upward away from it. For each of 15 interleaving pairs
there are exactly two complementary partitions assigning those
edges to opposite triangles. If 0 belongs to a crossing edge, the
overpass contribution is the same in both partitions. If it belongs
to neither, the overpass contribution occurs just once. This gives
choose(5,4)=5 modulo two. The sum is invariant under moving between
embeddings: a crossing change of disjoint edges toggles two links,
and incident edge crossings or self crossings affect none. This
uses the same generic deformation argument as the H55 linking cap:
move vertices ambient-isotopically, then deform one polygonal edge
at a time relative to its endpoints, avoiding other vertices and
having only isolated transverse intersections with other edges.

If the direct test fails on (t,u), choose one further vertex v.
The boundary of u is the mod-two sum of the three boundaries of
triangles obtained by replacing one vertex of u with v, since every
new edge occurs twice. If each of these three pairs with t passes
the direct test, linearity in cycles makes the original link zero
as well. Either side may be filled this way. Thus the first two
witnesses each eliminate the last possible link using one extra
vertex and the other six eliminate all ten directly.

Run python3 -B check.py | diff - CHECK.txt. Columns: graph ordinal,
six vertices, optional cone point, [direct, coned]. The verification
uses the full graph to derive the separating traces, even though
the final parity equation itself is local.
