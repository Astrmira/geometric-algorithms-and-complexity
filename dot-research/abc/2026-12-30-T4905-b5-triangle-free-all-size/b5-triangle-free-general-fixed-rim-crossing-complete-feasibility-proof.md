# Triangle-free demands: exact all-size fixed-rim crossing characterization

## Main theorem
For an arbitrary simple **triangle-free** demand graph H on old roots at prescribed positions in a circular rim, in the original actual signed planar matched-pair disk model with individually feasible old words and no direct old-old wires, the following are equivalent:

- H admits a genuine physical extension, with arbitrary finite paid inventory.
- For every four distinct old roots a,c,b,d in that circular order, if ab and cd are demands, at least one of the two switched demand pairs {ac,bd} and {ad,bc} is complete.

This removes the global two-color or cycle-color homomorphism hypotheses. The condition is the previously proved necessary four-root crossing condition for general H. The stronger pentagon and alternating-independent-triple conditions are automatically unnecessary on this triangle-free class because the theorem constructs a realization. No claim for arbitrary H with triangles is made.

## Actual construction and the one prior theorem used

Draw every demanded chord in a generic strictly convex realization of the prescribed old circular order, with no interior triple concurrence. At each proper chord crossing, choose the pairing permitted by the four-root condition. It is unique: both completion pairings would give K4 on those four endpoints, impossible in a triangle-free graph. Split the crossing into two adjacent sign groups of rays with a matching edge between the poles. Each original chord runs through opposite-sign endpoints of the crossing; the two possible switched traversals correspond exactly to its completed demand pairing. Link successive crossed matching pairs on each chord by genuine comparators, give old chord ends their true contact wires, and give each uncrossed chord a private matching pair. Small mutually disjoint crossing disks, original chord-segment corridors, and old inward fans realize this as an actual physical plane network, respecting the marked rim.

Each old-source to old-sink signed route in this network is a piecewise chord route: it follows one oriented demanded chord, may switch at a crossing to the other chord whose corresponding sign direction agrees, and continues. It never uses an old label as internal transit. The reverse complementary direction is also represented. A switch is a change from one original chord to a different one, not simply crossing an intersection while continuing along the same chord. At each switch from oriented a->b to oriented c->d, besides ab and cd the two switched pairs a-d and c-b are demands, by construction.

We use the prior exact arbitrary-bipartite circular crossing-rectangle theorem: for a globally two-color demand relation with all same-color pairs compatible, the straight-chord planarization with its consistent source-to-sink orientation yields precisely the original relation if its four-root crossing completion holds. Equivalently each actual directed route in that ordinary directed chord planarization begins and ends at an originally demanded pair. This theorem is already archived as `b5-arbitrary-bipartite-disk-crossing-closure-and-multiface-feasibility-proof.md` (and quoted/controlled in T3100). Here it is applied only to a *genuinely bipartite induced subgraph*, not to the full arbitrary signed network.

## Minimal bad route proof

Suppose some route in the constructed signed network begins at an old source x and ends at an old sink y, with xy not demanded (including x=y). Among all such bad routes choose one with the minimum number k of chord switches. A zero-switch route is its own demanded chord. A one-switch route is one of the completed switched demands. Therefore k>=2.

Write the successive directed chord segments of the bad route as original chords a_i->b_i, i=0,...,k, so a_0=x, b_k=y. Repeated old endpoints or repeated chord names are allowed; there is no unstated distinctness or shortest-geometric-path assumption.

For every i<=j with (i,j)!=(0,k), start at old a_i, follow its original oriented chord to the chosen subroute, follow the consecutive switches i,...,j, then continue along the final original chord to old b_j. This is an actual directed old-to-old route. Even if the start or end chord has other crossings, following that same chord incurs no extra switch. The number of switches is j-i<k. Minimality of k therefore implies

    a_i ~ b_j   for all i<=j except (0,k).

At each actual switch, its completed sign pairing also gives the *reverse cross demand*

    a_(i+1) ~ b_i    (0<=i<k).

Now take the sets A={a_0,...,a_k} and B={b_0,...,b_k}. Every member of A is adjacent in the actual desired graph H to the common target **b_(k-1)**: for all indices <=k-1 this is a proper subroute demand, and index k is the last reverse cross demand. Every member of B is adjacent to the common source **a_1**: targets of index>=1 arise from proper subroutes, target b_0 from the first reverse cross demand. A triangle-free graph has independent open neighborhoods, so A and B are both independent sets.

They are disjoint as well. The two anchors a_1 and b_(k-1) are demanded neighbors by a proper subroute (k>=2). If w lay in both A and B, it would be demanded adjacent to both anchors. The anchors and w must be distinct because these three demand edges are edges of a simple graph. This is a triangle, contradiction. This argument also disposes of an original bad route with x=y; no special endpoint-distinctness assumption was made.

Thus H[A∪B] is a genuinely bipartite induced subgraph with source class A and sink class B. It inherits the four-root crossing test and the same induced circular order. Every original chord of the selected bad route belongs to this subgraph. At crossings involving two retained chords, the split used in the full network agrees with their unique bipartite alignment (there is no same-class edge which could support the other split). At crossings of a retained chord with a deleted one, the selected route following the retained chord can simply ignore the degree-two intermediate position; no switch to a deleted chord was used. Therefore the chosen path is a directed A-to-B path in the ordinary bipartite straight-chord planarization of H[A∪B], with all its original directions preserved. By the prior bipartite crossing-rectangle theorem its endpoint pair a_0-b_k is demanded. This contradicts the bad route assumption.

Hence **no extra conflict or self conflict can arise** in the full signed construction, for any number of old roots, any circular order, and any generic strictly convex chord placement.

Every desired conflict has its original chord route. The hidden Boolean bank is satisfiable, since every literal is reachable from an old source along the corresponding original chord and a contradictory signed SCC would give an old self reach by adjoining that prefix and its reverse complement. Likewise individual old-word infeasibility would give an old self reach from its required-literal closure. In a satisfiable 2CNF bank, two individually compatible old words are jointly incompatible exactly when one reaches the mate of a literal required by the other, i.e. their old-source to old-sink route exists. Thus the construction realizes precisely H, with the true physical matching-pair graph. The usual homogeneous continuous projection equivalence gives the same result in the original real-valued sign model. Necessity was already established, completing the theorem.

## Consequences and limits
The earlier all-size cycle-colored sufficiency is now a special case for feasibility (its stronger restriction of signed routes to at most three adjacent color bands remains an independent structural fact). A triangle-free crossing component need not itself be bipartite; the proof does not assert that. Nor must all such graphs map to C5 or any particular odd cycle. The proof uses bipartiteness only of the endpoint sets of a hypothetical *minimum-switch bad route*, which is the crucial reduction.

Together with the preceding general signed fixed-rim compression and its triangle-free refinement, this gives for triangle-free H both an exact finite local feasibility criterion and, if feasible, a genuine fixed-rim realization using at most floor(n^2/2) paid pairs (not necessarily the direct chord construction's initially quartic inventory). No minimum-price formula for general triangle-free demands is asserted. The arbitrary-H exact characterization beyond nine roots and optimal arbitrary-H price remain open.
