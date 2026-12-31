# General fixed-circular B5: exact finite signed signature-Hasse feasibility and run-price characterization

**Status: proved exact finite structural characterization for the ordinary fixed-circular signed planar B5 model.** The theorem eliminates the unknown number of paid pairs and arbitrary neutral comparison subnetworks from the existence/minimum-price statement. A finite family of old-set signatures specifies a canonical directed Hasse graph. Realizability reduces exactly to a plane signed-incidence embedding of this graph with a prescribed old boundary and circular sign-block bounds. The exact minimum price is the minimum sum of circular alternation run counts over such signature families. This is not claimed to be an efficient graph algorithm or a closed formula for an extremal maximum; the family search can be large. Free-placement or interior-old variants are not implicitly included.

The necessary direction uses the previously proved existence of a minimum-price globally reach-saturated witness and exact per-signature SCC circular multiplicities. The reverse direction constructs actual physical matched poles and checks every old edge/nonedge and self directly.

## 1. Model and explicit finite data

The old roots V have a specified circular order and exact undirected demand graph G without self edges. Old literals a+ and a− are respectively non-transit source and terminal. A paid hidden matching pair has two opposite poles p,p*. A physical comparison between p,q gives p→q* and q→p*; this is a reversed contrapositive pair. All physical comparison and matching edges must admit a disk embedding with the prescribed old circular order. No direct old-old comparison is allowed.

Let a **signature** s=(A_s,B_s) consist of two disjoint nonempty subsets of V. Its old directed support is rectangle B_s×A_s, where the first coordinate is source and the second sink. Its mate is s*=(B_s,A_s). Both nonempty and disjoint guarantee s!=s*. Let r_s=r(A_s,B_s) be the number of A-runs (equivalently B-runs) in the circular word induced on A_s union B_s; both colors are nonempty so r_s>=1. This does not assume independence within either set of the full graph G.

A candidate family S consists of distinct signatures and is *mate closed*. It must satisfy the support condition
$$
\bigcup_{s\in S} (B_s\times A_s)
=\{(b,a): \{b,a\}\text{ is an edge of }G\}.
$$
Every individual rectangle is thus contained in the directed old support, and its mate automatically supplies the reversed pairs. The empty family is permitted precisely for empty demand graph.

Endow S with the canonical product order
$$
s\preceq t\quad\Longleftrightarrow\quad
A_t\subseteq A_s,\ B_s\subseteq B_t.
$$
Distinct ordered signatures make this an antisymmetric partial order; mate is an order-reversing involution. No signature is comparable to its own mate: for example s≼s* would require B_s⊆A_s, impossible for disjoint nonempty sets.

Define the following directed finite graph D(S).
- Its internal vertices are the signatures. Insert exactly every strict Hasse cover s→t of this product order, i.e. s≺t with no intervening distinct signature.
- Introduce the old literal sources b+ and terminals a− (not paid). For each old b, use exactly the arcs b+→s to the minimal signatures s in the induced set S_b={s:b∈B_s}. There is no such arc if S_b empty.
- Dually insert arcs t→a− from every maximal signature t among those with a∈A_t. There are no other arcs. In particular there is no direct old-source to old-terminal arc.

The mate involution on signatures reverses the internal cover arcs in pairs. A cover s→t corresponds to t*→s*: comparability reverses and an intermediate state would mate to an intermediate on the original cover. These two arcs are distinct, since equality would require t=s*, prohibited. The old arcs are likewise precisely contrapositive pairs: s minimal in S_b iff s* maximal among signatures with b∈A, because any strictly later t containing b in A would give strictly earlier t* containing b in B. Thus the old source and sink constructions are complementary, not independent assumptions.

## 2. A finite signed orbital graph and admissibility criterion

Make a physical-contracted finite graph H(S), with one vertex for every mate orbit {s,s*}, and the old roots as boundary vertices (one physical site per old root). Choose either state of each orbit as its sign +, the other as −, only as a convention. For every mate-pair of D(S) cover arcs s→t and t*→s*, put one undirected comparison edge between the orbit vertices with incidence sign s at its source orbit and incidence sign t* at its target orbit. For every paired old arc b+→s and s*→b−, put one edge between old b and orbit {s,s*}, with incidence sign s* there. No incidence sign is necessary at an old physical vertex. Equivalently these are exactly the physical comparisons whose future literal transitions will be those D(S) arcs.

This is a fully specified finite signed graph derived from S, not a guess of the number of hidden matched pairs. No same-orbit comparison loop occurs because a strict internal cover cannot go to the same signature or to its mate. Two antipodal arcs always become one edge, not two. One may allow a multigraph with distinct signed incidences in the definition; repeated *identical signed* comparison edges are redundant and only one is used. The construction need not assume a priori that different-sign parallel edges are absent. Old-old edges do not exist in H(S).

For any embedding of H(S) in an oriented disk with the prescribed old circular order, read the cyclic list of +/− incidence signs at an orbit vertex. Both signs necessarily occur, for purely combinatorial reasons: since B_s nonempty, some old b has a path in D(S) to s by a minimal signature followed by cover steps, supplying a final comparison at the s* sign. Since A_s nonempty, s similarly has a cover path ending at an old terminal, supplying a first comparison at the s sign. (The full proof of these reaches is given in Section 4.) Thus there is no zero-sign-block or one-sign-only degeneration at an orbit. Let k_s be the number of circular + blocks, equivalently − blocks, i.e. half the sign changes; k_s>=1. The value is unchanged by choosing the other orbit orientation.

Call S **admissible** if the support condition holds and H(S) admits a plane embedding with the prescribed old roots on its outer boundary in their given order and
$$
k_s\le r_s
$$
at every orbit. The test is an ordinary finite combinatorial signed rotation embedding test: one may add a decorative subdivided old rim, enumerate rotations for this specified finite graph, and require planar face walks and the prescribed outer rim together with the block bounds. No hidden matched pairs or unknown sector subnetwork occur in this definition. For empty support the empty signed graph is admissible. We do not assert a polynomial algorithm to enumerate S or solve the constrained embedding efficiently.

**Main theorem.**
- G is feasible in ordinary fixed-circular B5 iff it has an admissible signature family S.
- Its exact minimum number of paid pairs is
$$
t_{\min}(G)=\min_{S\text{ admissible}}\ \sum_{\{s,s^*\}\subset S} r_s
=\min_{S\text{ admissible}}\ \frac12\sum_{s\in S}r_s .
$$
The sum is over mate orbits, not directed signatures twice. Every admissible family is physically realized in a globally reach-saturated witness of precisely its displayed cost. Necessity can always be obtained from a minimum-price saturated witness. Moreover the actual sign blocks in any admissible embedding necessarily equal r_s, rather than merely being bounded above by r_s.

The search is finite since the possible ordered disjoint nonempty pairs of old subsets have cardinality at most 3^{|V|}; all old roots retain their fixed labels/order. This is a finite exact structure criterion, not an asymptotic or efficient complexity assertion.

## 3. Necessity from an actual minimum-price saturated witness

We use the previously proved ordinary fixed-circular B5 theorems:
- any feasible witness can be normalized, without increasing paid count, to a globally reach-saturated productive witness; hence a minimum-price saturated representative exists;
- in such a saturated witness the ordered sink/origin signature A(p),B(p)=A(p*) of any productive hidden literal determines its actual SCC, and actual reach between hidden states is exactly the above product order;
- in EVERY minimum-price witness (even before saturation) an actual productive SCC of signature (A,B) contains exactly r(A,B) physical matching pairs; its mate SCC uses the same pairs.

These were proved from rooted positive Hasse normalization, exterior sectors, global reach-preserving bijections and the actual circular-run multiplicity argument. We apply them only to the same physical model.

Choose a true globally minimum-price saturated physical witness W. All paid pairs are productive (otherwise an unused pair can be deleted preserving all old support). Take as S the distinct ordered old reach signatures of its actual hidden SCCs. Their A,B sets are nonempty and disjoint (an overlap makes an old self), mate closed, with reach partial order equal to product inclusion by saturation. The directed old support is exactly their rectangle union: every true old demand path has at least one hidden matched pair, and any literal on it has the starting old root in B and ending old root in A by contraposition and actual suffix. Conversely each rectangle pair has the concatenated true old path through the literal. Thus the support condition is exact, not only an edge subset.

### 3.1. Every signed Hasse edge is an actual comparison before contraction

For an internal strict cover s→t of the actual hidden-SCC quotient reach poset, choose a true literal path between their states. No old root can be an intermediate literal, and no intervening DISTINCT hidden SCC can occur: such a SCC would have reach from s and reach to t and hence be a strictly intermediate signature, contradicting the cover. Since s,t are distinct, the path has an actual one-step comparison transition from a literal in s to a literal in t. Its physical comparison is precisely an incidence at the s pole and t* pole. The contrapositive transition supplies the mate cover, as required. This argument works even if the within-SCC path uses many internal states or cycles.

Similarly if s is minimal among the signatures reachable from old b+, choose an actual b-to-s path. No earlier distinct productive hidden SCC may lie on it, because that SCC is also reachable from b and strictly below s (old transit impossible). Thus the path first enters s from an actual direct comparison incident to old b, with physical other endpoint in s*. Its contrapositive supplies the corresponding maximal signature transition to the old terminal. Minimality here means in the stated induced subset S_b of the actual contracted reach order, precisely the condition in the finite graph; the argument is not claiming that every SCC reachable from an old source has a direct old comparison.

Retain one actual physical comparison for every required signed Hasse edge (counting contrapositive only once). All other external comparisons may be removed for this numerical representation; keep the internal comparison edges of each physical SCC orbit so its actual connected subgraph remains. If two requested sign edges use the same actual physical comparison they are exactly the contrapositive counterparts, which are already one edge; a comparison cannot supply unrelated cover arcs because it has only these two literal transitions. Never remove the matched edges needed for the contraction. In particular the retained external edges supply exactly the combinatorially prescribed finite graph after contracting SCC orbits.

### 3.2. Contract the physical SCC regions, with correct sign-block and old-boundary scope

A productive orientation SCC s and its mate s* occupy exactly the same set of h matched pairs, h=r_s in W. Consider this physical subgraph with all internal positive comparisons oriented from its s-state positive pole to the corresponding negative entrance of its successor, and matching edges directed negative-to-positive. Different mate orbits are disjoint in matched pairs. If h>=2 the physical directed SCC on its 2h poles is strongly connected, has unique internal incoming at each positive pole and unique internal outgoing at each negative pole, so its underlying graph has no cut vertex (by the incoming/outgoing-neighbor-per-component argument of the earlier run theorem). Hence its exterior contour is simple and each exterior physical pole occurs there only once. With h=1 it is simply a single matched pair (ignore redundant tautological comparisons to the mate).

For clarity there cannot be another productive hidden bank strictly inside a bounded face of this physical SCC graph. Such a bank lies on a true old-demand path from an old origin to an old terminal (both on original outer boundary). Its projected physical carrier must meet the SCC graph to enter that bounded face and to leave it. At each visited physical pair of the SCC region its actual literal state belongs to one of the two orientations s or s*. If the same old-demand carrier visits states of both orientations, its starting old root reaches both actual mate states (using true within-SCC paths), making old self. Thus its entrance and exit through this region have the same orientation, forcing all intervening literal states on the carrier to lie in that very SCC by mutual reach. A bank of a different orbit inside is a contradiction. This uses the actual no-self property and original productivity of every bank, not merely a geometric drawing of SCC symbols. Old roots are not inside by boundary assumption. An external comparison to another productive orbit/old root can therefore attach only on the physical SCC exterior, or would have to cross the contour to exit. All productive physical SCC regions can be shrunk to their respective orbit vertices, preserving their exterior incidence order and the old circle. Equivalently contract each internal physical connected subgraph along embedded spanning trees, delete internal loops, and retain its outer contact order; no productive objects are lost in filled bounded faces. The resulting graph of retained cover comparisons is a plane embedding of H(S).

Every external incidence at a given physical pole has the same sign (that pole's orientation). Along the simple outer SCC contour a positive pole and a negative pole each occur at most once. Hence after contraction the cyclic signs have at most h positive blocks and h negative blocks. If h=1, contraction of the two physical poles of the single matched edge gives at most one block of each sign. Removing transitive redundant external comparisons in Section 3.1 only takes a subsequence of the external cyclic incidence order, so cannot increase the number of alternating blocks. Thus in the actual contracted signed-Hasse embedding k_s<=h=r_s. This is exactly the admissibility condition. All original old roots keep their boundary positions/order since contractions involve only interior hidden subgraphs.

Finally the cost of W is the number of physical matching pairs partitioned by the mate orbits of its hidden SCCs. Each such count is r_s by the run theorem, so its price equals the displayed cost of this admissible family. This proves necessary feasibility and that the minimum over admissible S cannot exceed the original minimum price.

## 4. Sufficiency: actual physical realization of ANY admissible family

Fix admissible S and a plane embedding of H(S) satisfying the block bounds. At an orbit with k=k_s>0, choose its designated representative as +. The cyclic external signs divide into alternating negative and positive nonempty blocks. Starting at a negative block, pair each negative block with the following positive block, making k consecutive groups in the disk around this vertex. For k=1 use one actual pair of hidden poles with external negative incidences on negative pole and positive incidences on positive pole, joined by its matching edge. For k>=2 place k copies of the matched bank in cyclic order within a small disk around the original vertex, with each copy receiving one of these consecutive groups. Connect copy i positively to copy i+1 cyclically (actual comparison from its positive pole to the next copy's negative pole). Each copy's contracted circular incidences are
\[
(\text{cycle incoming},\ \text{negative block},\
\text{positive block},\ \text{cycle outgoing}).
\]
The cyclic connection runs inside the local disk between successive copies; its incoming incidence is negative, outgoing positive, so the actual physical two-pole split with matching edge has contiguous signs and introduces no crossing. In the k=2 case the two directed cycle edges use opposite sides of the disk between the two contracted copies; they are distinct physical comparisons (one pair of positive-to-next-negative poles and the reversed-copy positive-to-next-negative), not duplicated matching edges. k=1 has no self-cycle comparison. This local construction retains the exterior cyclic order exactly and works with parallel external contracted edges of different signs because each incident edge is assigned to its proper signed pole. Identical comparisons can be retained once. Different local disks are disjoint. At old physical roots keep their given incidences and boundary sites unchanged. No old-old comparisons or same-orbit cover loops are needed.

We now check literal reach in full detail, including that the product order cannot create a false old demand. For each orbit the positive cycle is an SCC of its representative states and its mate cycle is the separate opposite SCC. Collapse just these artificial within-orbit cycles. The effect of each external signed comparison is EXACTLY its prescribed pair of contrapositive arcs in D(S). There are no other external transitions. If s→t is a cover, all copies of s can reach the copy from which that comparison leaves and after the comparison all t copies are reachable. The mate reversal works the same way. Thus the distinct-signature literal quotient graph is exactly D(S), with its product-order transitive closure. Since product order is antisymmetric, it cannot join distinct signatures into one SCC, nor make a signature reach its mate. Endpoint sources/terminals cannot change this: old terminals have no outgoing arcs and old sources have no incoming arcs.

**Reach from old sources.** For old b and any signature s:
- If b∈B_s then among the finite signatures containing b in B and lying at or below s choose a minimal one t. It is also minimal in the whole S_b: any earlier candidate would also be below s. Thus old b+→t exists by construction, and the Hasse path t→...→s exists. All intermediates still have b in B because B increases along this order.
- Conversely any path starting at b+ first enters a signature with b in its B (the specified minimal arcs). Every subsequent cover arc has monotone B inclusion. Therefore it can reach s only with b∈B_s. It cannot route through another old source or onward from an old terminal to circumvent this.

**Reach to old terminals.** Dually for any old a and signature s:
- If a∈A_s choose a maximal signature t>=s with a in A. It is maximal globally among those containing a in A above s, hence maximal in that whole induced set; take a Hasse path s→...→t and its designated final arc t→a−. A only decreases along this order, consistently.
- Conversely any true path from s to a− uses such a final maximal signature, and monotone A inclusion forces a∈A_s. There is no old transit.

Consequently every actual artificial SCC s has EXACT origin B_s and sink A_s. A true old b→a path cannot be direct and must use some signature state s; by the two exact statements this is possible only when (b,a)∈B_s×A_s. Conversely such membership gives a real path by concatenating the two statements through a copy of s. Their union is exactly the prescribed G by the support requirement. In particular if b=a it would give a member of both sets of some signature, impossible; hence no self exists. This checks all old nonedges, not just selected demands. The constructed signatures really are globally saturated since their directed quotient reach is exactly the product order and each internal SCC has the declared sets.

The physical realization has k_s actual matching pairs for each orbit. The previously proved circular-run multiplicity LOWER BOUND for ANY actual productive SCC is now applicable to this real SCC with its just-verified A_s,B_s. It gives k_s>=r_s. Admissibility gives k_s<=r_s. Therefore equality holds, even if the finite embedding initially specified only the inequality. The realization costs precisely the stated orbit sum of r_s. The empty family yields the empty comparison graph with zero paid pairs. This proves sufficiency and the upper price inequality, matching Section 3.

## 5. Consequences and scope

This provides an exact finite structure model for arbitrary fixed-circular B5 feasibility and minimum paid price. The candidate data are old-set rectangles only, their canonical product cover graph, and a planar signed-incidence rotation condition. In particular no unbounded bank topology, arbitrary SCC interior, or independent unknown neutral-sector realization appears in the finite criterion. The cycle multiplicity r is not an extra variable. A minimum witness can be chosen with every productive SCC a directed cycle (or single bank) and all inter-SCC comparisons only those needed by the signed product Hasse graph and its old minimal/maximal arcs. The result is stronger than finding a no-cost-increase rooted decomposition for one old vertex.

The theorem is not an unconstrained "any collection of rectangles is sufficient" claim: the signed circular-planarity block condition is essential. The earlier global Helly/maximal-clique correspondence, local doubly-slim corridor lattices and other obstructions follow for admissible families after the explicit realization, and may help prune the finite search; they need not be independently imposed in the sufficient condition. Conversely U of Helly is attached to the signature family, not something presumed known solely from G.

We have not determined a sharp worst numerical price coefficient or an efficient all-G algorithm; enumerating all eligible families among at most 3^n possible signatures is large. This is a structural exact characterization of the general prescribed-circular model. It does not apply automatically to different free-placement variants, to old points allowed in the disk interior, or to any unrelated complexity-class question.

## 6. Native actual signed-Hasse reconstructions

The self-contained replay starts with genuine saturated physical signed-plane stocks obtained by the previously proved finite rooted normalization, and independently constructs the global signed-Hasse graph from their actual full literal reach:
- compute the actual hidden SCC signatures and mate pairing; derive all product-order covers (the actual saturation property is independently checked) and the required old minimal arcs, checking mate reversal comparison count;
- locate one actual original comparison for every required signed Hasse edge, retain actual internal SCC comparison edges for embedded contraction, and contract physical matching edges/SCCs by rotation splicing;
- independently check the resulting signed graph plane faces, exact outer old rim and sign alternation block counts;
- replace every orbit by the explicit block cycle of actual pairs, including two-copy case, reconstruct all comparison/matching rotations, walk actual faces/Euler/rim again, and reconstruct the literal BFS old support plus both full signature sets of every resulting bank. Exact product-order saturation is independently rechecked.

The replay additionally runs on independently known minimum-price universal-center cases, full-color cycles (including a nonoptimal overbuilt 5-bank SCC with only 3 runs, reduced to 3 by its signed Hasse embedding), and the exact double-slim lattice realizations from the earlier theorem. It preserves the original old order and compares all old support/nonedges/self, not just signature containment examples. A default native summary and small option are included.

These controls independently exercise the necessary contraction and sufficient physical expansion on actual inputs. The existence and equality claims for all admissible finite families are the symbolic proofs of Sections 3–4, not inference from these controls.

Default native totals: 500 arbitrary lexicographically saturated stocks (433 nonuniversal), 3,360 old roots, 1,466 original paid and 1,466 rebuilt paid; 2,928 ordered SCC signatures, 1,464 mate orbits, 2,062 directed internal cover arcs and 3,022 minimal old source arcs, giving exactly 4,053 physical signed-Hasse edges (one per reversed mate pair). All 1,466 actual sign blocks agree with the run sums, and 24,484 physical darts audited. In these samples the lexically stable input was already multiplicity-tight; this is not asserted for every stable witness.

On 531 independently known exact minimum-price universal-center witnesses (complete small cover stocks and deterministic samples/extrema at larger d), 2,095 paid before/after, 4,190 signatures, 3,404 directed internal covers, 5,172 old source arcs, 6,874 physical signed-Hasse edges, all 2,095 blocks equal run sums, 32,130 actual darts. Explicit whole-color SCC controls give r=h=1,2,3,8,20 and the overbuilt h=5,r=3 reduction to exactly three banks. The explicit optimal double-slim lattice examples N5, 25-element and 42-element grids and horizontal comb give exact 3,23,40,5 paid respectively after global contraction and expansion; every old support and full hidden signature set matches.
