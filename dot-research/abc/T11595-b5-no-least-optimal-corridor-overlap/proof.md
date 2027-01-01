# B5: no least corridor-overlap graph among saturated minimum-price witnesses

## Scope and statement

Use the ordinary fixed-circle signed comparison model: old points on the disk boundary, no old-old comparison, each paid hidden pair consists of two matched poles; paths alternate comparisons and match reversals in the literal model. No old self-reach is allowed. A productive oriented SCC has signature (A,B), the sets of old sinks it reaches and old sources reaching it, respectively. Its mate has signature (B,A). A saturated minimum-price witness has the product-order equivalence for hidden SCC reach from the preceding global saturation theorem.

For a fixed realisable demand graph H, define U_W on the oriented demand edges (b,a) of H. Two distinct oriented edges are adjacent if their hidden corridors intersect in an oriented SCC of W. Thus the cliques produced by each signature (A,B) have vertices B×A, and the preceding Helly theorem identifies these with maximal cliques of U_W for a saturated optimum. It would be natural to hope that the collection of U_W over saturated minimum-price witnesses has a least member under edge inclusion, allowing an intrinsic mandatory-overlap reconstruction of all signatures.

This is false: even H=K3 with any fixed circular old order has no least U_W among its saturated minimum-price witnesses.

## Exact construction and proof

Let x,y,z be three old points in cyclic order. Pay two hidden pairs F=(f+,f−), H'=(h+,h−). The comparison edges are exactly

- x--f−;
- f+--y and f+--z;
- y--h−;
- h+--z.

At the contracted physical pair level use coordinates x=(0,8), y=(−6,−4), z=(6,−4), f=(0,3), h=(0,−3). The five indicated segments have disjoint interiors except at common vertices and the old triangle encloses both hidden vertices. At each of f,h the incident sets of the two poles are contiguous in the rotation (one pole has one incident comparison), so the vertices genuinely split into their two poles linked by the matched edge in disjoint small disks. Old roots are nontransit under the literal model. Thus this is a real no-old-old-comparison plane witness, not an abstract reach graph.

The only productive oriented SCCs are the four singleton hidden literals. Their signatures are
\[
(\{y,z\},\{x\}),\quad (\{x\},\{y,z\}),\quad
(\{z\},\{y\}),\quad (\{y\},\{z\}).
\]
There are no hidden-hidden arcs. Each signature has disjoint nonempty sides, and the union of the four directed rectangles is precisely the six orientations of the three edges of K3. No old self is reachable. Distinct signatures have no product comparability; indeed the first two have opposite size-two sides and the latter two have disjoint origins or sinks from any attempted comparable side. Hence the witness has the full hidden product reach property and is saturated.

One actual paid pair cannot realize K3: every old learned edge must cross a productive hidden literal. With exactly one pair and no self, its mate orientations have signatures (A,B),(B,A) with A∩B=∅, and every learned edge is in the single undirected bipartite rectangle A×B. Hence two is the exact minimum price.

The overlap graph U_x consists of exactly two unrelated edges: it joins x→y to x→z, and y→x to z→x. The singleton H' corridors produce no additional edge. Performing the same construction with y or z as the first vertex gives U_y and U_z. The old cyclic order is preserved (only a cyclic rotation of the coordinate assignment has been made). These three U-edge sets are pairwise disjoint.

If a least U* among saturated minimum-price witnesses existed, it would lie in the intersection of these three edge sets. It would therefore have no edges. But edgeless U implies that every productive oriented SCC serves at most one ordered demand edge (otherwise two corridors intersect there), hence every physical paid pair can serve at most one unordered edge, since mate signatures reverse the directed rectangle. Each of the three unordered demand edges requires a paid pair on some literal path, as old-old comparisons are forbidden. Thus an edgeless U needs at least three paid pairs, contradiction.

This refutes **least among minimum-price saturated witnesses**. It does not refute a least U among all feasible witnesses regardless of price: the empty U for K3 can be realized using three independent banks in boundary-adjacent strips. Nor does it refute a unique possible U for a particular H or an optimized family after an additional tie-breaking objective.

## Actual control

The standalone JavaScript replay constructs all three pole rotations from the explicit coordinates, adds the prescribed old circular boundary, checks twin darts, Euler face identities and boundary face, runs literal BFS for all sources and mates, checks the hidden global product reach equivalence, and computes U from actual SCC/literal reach. It verifies all three prices are 2, all six ordered demands in each witness, zero self-reach, exactly two U edges per witness, intersection empty. The lower bound and contradiction above are exact for arbitrary curved physical networks, not inferred from this finite replay.

## Interpretation

The preceding general signature-Hasse embedding criterion does not collapse to the least overlap completion of a graph intrinsic to H. Already the triangle needs a genuine choice of which two directed old corridors share a paid bank. A more promising intrinsic object is the family of feasible saturated overlap completions equipped with cost, not a single least graph. The stronger global geometric classification and sharp universal paid-price coefficient remain open.
