# Minimal bad signed split sets can be arbitrarily large: a ladder at a single crossing

**Setting.** As in the preceding rotation theorem, consider a physical contact-only polar graph with old single vertices, two hidden poles per paid pair with a matching edge, and no old-to-old wire or hidden comparison wire. A partial split contracts every matching edge not selected for expansion. The question is whether checking small subsets of split operations can certify full physical planarity. Sign contact incidence remains fixed throughout; all these operations concern partial physical expansion of a specified inventory.

**Theorem.** For every positive integer k there is a valid sign-contact inventory with k+7 paid pairs and 2k+4 old sites, and k distinguished rung pairs, such that a partial split graph is nonplanar if and only if **all k distinguished pairs** are split. The split status of the other seven paid pairs is irrelevant. In particular every proper subset of the k distinguished splits together with any other splits is planar, but the full distinguished set produces nonplanarity. The unique inclusion-minimal bad split subset is the set of k rung pairs. This rules out any universal fixed-size subset test for simultaneous signed splitting in general polar contact graphs. It does not assert such unbounded bad sets exist within the more restricted clique-projection subclass.

## 1. The basic crossed-edge skeleton

Use old branch vertices 0,1,2,3,4,5 in cyclic order around a hexagon. The six cycle edges and the three opposite edges (0,3),(1,4),(2,5) form K3,3, with bipartition {0,2,4} and {1,3,5}. Draw the hexagonal cycle and the edge (2,5) in its exterior. Draw edges (0,3) and (1,4) inside, crossing once. In combinatorial terms we will replace that intersection by a ladder.

Replace the two opposite interior edges by disjoint rails

    0 -- P_0 -- P_1 -- ... -- P_{k-1} -- 3,
    1 -- M_0 -- M_1 -- ... -- M_{k-1} -- 4,

and add each rung edge P_i--M_i, i=0,...,k-1. These rung edges are a matching. Keep the seven noncrossing background edges (six outer cycle edges plus (2,5)) of the original K3,3. Ignoring rung edges, the graph is a subdivision of K3,3, so the ladder with all rungs uncontracted is nonplanar.

## 2. Implement the skeleton as actual polar contacts

Each rung pair consists of its physical poles P_i,M_i joined by its required matching edge. An original branch vertex 0,1,3,4 contacts the appropriate endpoint pole of one rail. Between any consecutive poles P_i,P_{i+1} insert a distinct old terminal adjacent to these two poles; likewise between M_i,M_{i+1}. Thus every internal rail edge is realized by a two-contact old subdivision vertex.

For each of the seven background edges a--b, introduce one additional hidden pair A_e,B_e with its matching edge, and two contacts a--A_e and b--B_e. Each background edge is now a path of length three. All six original branch vertices remain old terminals, so no old-to-old direct edge remains. There are no inter-pair hidden comparison wires: the only edges among hidden poles are the required matching edges. The resulting contact-only physical graph has k+7 hidden pairs and 6+2(k-1)=2k+4 old vertices. Every old terminal touches at most one pole of each individual pair, so it is a valid depth-one sign inventory and its projection has no old self-reach. We do not impose any particular old clique on its resulting graph.

If all k rung pairs are split, then deleting their rung matching edges leaves a physical subdivision of the original K3,3: two nonintersecting rail paths for its two chosen opposite edges and seven background paths. Contracting any subset of the seven background matching edges only shortens their respective subdivided paths without merging their old branch endpoints. Hence every partial split containing all k distinguished pairs is nonplanar independent of its background split status.

## 3. Any one unsplit rung suffices for planarity

Suppose rung j is contracted, merging P_j and M_j into a single vertex z. We first give a plane embedding of the base ladder skeleton with all the other rung edges uncontracted. The skeleton obtained by contracting j has two **separate half-ladders** attached at their common terminal z: the left half connects old vertices 0,1 to z and contains rungs 0,...,j-1, while the right half connects 3,4 to z and contains rungs k-1,...,j+1 in reverse order. Because their end ports are adjacent around the former single crossing disk, embed each half in its own wedge, sharing only z. Such an embedding can be visualized by progressively narrowing an ordinary two-rail ladder to a common terminal at its final end; the two wedges are disjoint except at z. The reversed orientation of the two original crossed edges no longer prevents planarity because both now touch z.

For complete combinatorial verification, here is an explicit oriented spherical face list construction valid for every k and every j. Put

    A=(0,P_0,...,P_{j-1}), B=(1,M_0,...,M_{j-1});
    C=(3,P_{k-1},...,P_{j+1}), D=(4,M_{k-1},...,M_{j+1}).

For each same-length ladder sequence pair (a,b), take the oriented quadrilaterals (a_i,b_i,b_{i+1},a_{i+1}) for consecutive positions, and its end triangle (a_last,b_last,z). Apply this formula both to (A,B) and to (C,D); when a sequence has length one, it gives just the end triangle. Include the two remaining interior region faces

    (1,2,C in order,z,B without first entry in reverse order),
    (4,5,A in order,z,D without first entry in reverse order),

and the two exterior faces (2,1,0,5) and (5,4,3,2). Every directed skeleton edge appears exactly once in these oriented faces; at each vertex their corners form one cyclic link. The formula yields 5+2k vertices, 8+3k edges and 5+k faces, with Euler characteristic two. Thus it is an actual sphere embedding.

To get the stated physical contact graph with contracted rung j, subdivide internal rail segments by the indicated old vertices and each background edge by its matched poles. Subdivision preserves planarity. Any additional matching-edge contractions, whether of rung pairs or of background pairs, preserve planarity. Thus every split subset omitting at least one distinguished rung pair is plane. In conjunction with the K3,3 subdivision argument, this proves the exact if-and-only-if criterion and unique minimal obstruction for arbitrary k.

## 4. Verification and scope

The standalone replay constructs the skeleton and the actual signed contact inventory for k=1,...,32, verifies that each original old terminal has contacts in distinct paid pairs, checks the K3,3 subdivision core when all rungs are split, and independently verifies the full spherical face list after contracting each possible single rung. Across the 528 explicit plane skeleton certificates it checks all directed edges, every vertex link, and Euler characteristic. At k=32 there are 39 paid pairs, 68 old sites, 142 contacts, and the skeleton after any one distinguished contraction has 69 vertices, 104 edges, 37 faces. The explicit formulas and subdivisions prove the family for arbitrary k, not just the checked range.

This shows that signed splitting tests limited to every individual pair, or every pair of pairs, or even every subset of any fixed size, must miss some valid contact inventories. It strengthens the earlier three-pair coupled split example. It makes no claim about the largest clique c(t), and the projected old graph in this family need not be a clique. Its utility is to identify a precise general topological obstruction to replacing full physical planarity or simultaneous sign-rotation constraints with bounded-size local tests.