# Full Hamming connectivity and exceptional-box cover at arbitrary projection slack

## Scope

Work in a nonempty pair-consistent three-order stock of n roots, with genuine unit critical arc banks of sizes g0,g1,g2. Let J be the family of counted overlap triples with both a lower and upper root witness. Write
    sigma=|J|−(g0+g1+g2−2)≥0.
All statements below are purely ordinal for pair-consistent orders, not restricted to additive scores.

## 1. Every counted box connects to a raw cube in at most two arc changes

Take a counted box with lower corner l≤upper corner h, a source root x with l≤x, and a target root y with y≤h. If h≥x, the box is already in the raw own-cut cube C_x. Otherwise call coordinate r bad when h_r<x_r. The three coordinates cannot all be bad: then y≤h<x would give strict componentwise dominance of the distinct root x over y, which pair-consistency forbids. There is consequently a bad coordinate r whose cyclic next coordinate r+1 is not bad. Replace role r's arc by any arc active at the root x's cut; it exists by the singleton chain. The new input is ≥x_r>h_r, and new output is ≤x_(r+1)≤h_(r+1). Hence the two affected overlap inequalities remain valid (the preceding lower score is ≤x_r, and the next upper score bounds the new output). The source witness x remains valid because the only changed output is still ≤its coordinate; the target witness y remains valid because the only changed input increases. The new counted box has one fewer bad coordinate, and differs in exactly one arc. Repeat, using at most two such replacements. The final counted box is raw active at x, retaining x as source and y as target throughout.

Every raw cube is connected. For any pair of roots p,x, orient their ordinary comparison p→x in role r. The preceding-role active arcs of p are active at x and following-role active arcs of x are active at p. Choose one from each, and one role-r arc active at each endpoint. The resulting two raw triples coincide or differ in only role r. Thus all raw cubes lie in one connected Hamming component. Section 1 then proves the entire J Hamming graph is connected. Every genuine arc occurs in some counted box by the earlier endpoint-extension theorem, so its projections have exactly the full three bank sizes.

## 2. A feedback set of exactly sigma boxes

Choose any spanning-tree traversal of the whole Hamming graph, parents before children. The first box introduces three role-coordinate values. Every later box introduces at most one new arc value (it differs from a previous parent in only one role). Mark a box exceptional when it introduces no new arc value. Counting all introduced values, the number marked is exactly |J|−(g0+g1+g2−2)=sigma. This count does not assert one marked box represents one root.

Build the bipartite incidence graph I of all box nodes and all nontrivial coordinate-line centers: a line consists of all J boxes with the same two fixed arc coordinates, having at least two members; a center is adjacent to every member box. Every Hamming edge shares one such center. In any incidence cycle, take its latest box node in the chosen traversal. The cycle uses two distinct adjacent line centers at that box, and each of these centers connects in the cycle to another box node earlier in the traversal. Thus this latest box has earlier Hamming neighbors in two different varying roles. If the box introduced a new arc value in a role, it could have earlier neighbors only in that varying role (otherwise they would have to share its unseen value). Therefore the latest box on any incidence cycle must be an exceptional box. Removing all sigma exceptional box nodes leaves a forest (isolated centers allowed). This is the claimed feedback set; no minimality or uniqueness of the feedback set is asserted.

## 3. Exceptional raw boxes plus one common line cover all roots

For each root x, consider its raw active Cartesian product C_x, as a connected set of box nodes. Adjoin every line center incident to a member of this raw set; the resulting node set T_x is connected in I. The pairwise raw adjacency from Section 1 implies every two such T_x meet at a box node or at a common line center.

Cover each root that is raw active at any exceptional box by such an exceptional box (choose any if several). These boxes number at most sigma, but a box may cover many roots or none. Every remaining root has T_x disjoint from all deleted exceptional box nodes by definition (box nodes of T_x are precisely its raw nodes). Therefore the remaining T_x, if there are any, are connected subtrees of the forest, and still pairwise intersect. They must all lie in one forest component. Tree Helly (proved in the projection-tight packet) gives a common node. If this node is a box, all these roots are raw active at that single box. If it is a line center, every remaining root is raw active at some box on that line, so the two fixed outer-role arcs of the line are active at every remaining root.

This gives a cover of all roots by at most sigma exceptional raw boxes and, if the residual root set is nonempty, one common raw-box or coordinate-line group. In the latter group, the two outer arcs need not be universally active on the full original stock and need not themselves be loops; they are guaranteed active only on the remaining roots. If sigma=0, it recovers the central-line theorem. The statement does not imply a cardinality bound on either the exceptional groups or the common-line group, and does not prove the positive-slack count conjecture.

## Replay

Run node check.js. It derives every bank and every double-sided box independently, explicitly performs the at-most-two raw repairs with fixed source and target witnesses, constructs the full Hamming traversal, marks exactly sigma boxes, tests the cycle-rank-zero residual incidence components, and checks the exceptional-raw coverage and residual common node. Both actual integer and abstract pair-consistent orders are included. The controls include 177 stocks of sigma one. The proof is independent of the finite controls.
