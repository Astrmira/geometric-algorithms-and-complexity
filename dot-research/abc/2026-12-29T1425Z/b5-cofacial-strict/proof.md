# Strict cofacial Hall for planar conflict forests, and one interior outsider

## Theorem

In the actual planar free-placement B5 polar network, with arbitrary signed hidden comparison depth, no direct old-old wires, and the same conflict-tree-union hypothesis as b5-cofacial-forest-hall (in particular an arbitrary actual hidden forest), let X be a projected old clique of n>=3 whose old sites have a common face, and let q count its distinct actually contacted physical poles. Then

    n <= q−1.

This strengthens the previous non-strict cofacial Hall bound. Consequently an arbitrary old clique with **all but at most one of its old sites on a common face** satisfies full Hall, even with multicontact words inside one literal-incompatibility component: for every old subset X, |X|<=q_X, hence n<=2t.

The strict inequality is tight already for a real three-state monotone two-variable chain with n=3,q=4 and all three old sites on the same face. The unrestricted noncofacial forest Hall conjecture is not solved.

## 1. Two injective directed endpoint assignments

Use the cofacial disk representation and chosen exact hidden conflict routes as in b5-cofacial-forest-hall. List the n old vertices U_0,...,U_{n−1} in their cyclic boundary order, indices reduced modulo n. For each cyclic adjacent gap U_i->U_{i+1}, choose an incompatible actual literal pair, calling p_i its requirement in U_i and r_{i+1} its requirement in U_{i+1}. Thus p_i is the outgoing-gap endpoint of old i and r_i its incoming-gap endpoint; each belongs to the direct feasible requirement word of old i, so p_i and r_i are compatible, with equality allowed.

Fix a literal p. In its selected F-component tree, deletion of the actual matching edge M_p separates p from every literal incompatible with p. The oriented contour interval corresponding to any chosen gap with endpoint p therefore crosses M_p exactly once: it changes sides of the tree split, and the contour contains only its two opposite darts. If p is the gap's first endpoint, the crossing is from the p-side to the opposite side; if p is the last endpoint, it is in the reverse direction.

By the previous cofacial interval proof, the contour intervals of two different gaps having p as an endpoint cannot share a dart of M_p, including when they overlap in a common old atom. It follows not only that p has at most two endpoint incidences, but more precisely that it has at most one occurrence as a first endpoint and at most one as a last endpoint. Indeed each direction uses the unique corresponding matching dart. Consequently

    (p_0,...,p_{n−1}) and (r_0,...,r_{n−1})

are separately injective assignments of the n olds to their actual contact literals. (If a component tree has only two boundary old neighbors, at most one cyclic gap is assigned to it because n>=3, so the choice of cyclic orientation is harmless.) This proves non-strict n<=q in directed form and will crucially constrain all equality choices.

Suppose from now on that n=q. Both these assignments are bijections onto the same entire set of q contacted literals. Every gap has **one uniquely possible actual conflicting literal pair**. If another pair could be selected in just this gap, keeping all other gap choices the same, a changed first endpoint would repeat one of the other n−1 already used first endpoints, or a changed last endpoint would repeat one of the other last endpoints. Either contradicts the injectivity just established, which applies to any legitimate gap choices.

A further useful consequence: if the chosen conflict routes for adjacent gaps U_i->U_{i+1} and U_{i+1}->U_{i+2} intersect a physical hidden coordinate, then r_{i+1}=p_{i+1}. Indeed the two routes' cross-concatenation property forces one of the cross endpoint pairings to consist of incompatible literals. The pairing containing r_{i+1}--p_{i+1} is impossible because both requirements lie in the same feasible old word. The other pairing gives p_i--p_{i+1} and r_{i+1}--r_{i+2} as conflicts. By uniqueness of the two adjacent-gap witnesses this requires r_{i+1}=p_{i+1}. Thus when the common old has two distinct selected endpoints, the physical conflict paths of its two neighboring gaps are vertex-disjoint.

## 2. The selected incidence cycles form a noncrossing partition

Keep only the old contact spokes U_i--p_i and U_i--r_i, as an embedded incidence **multigraph** (when p_i=r_i the two formal incidences are the same actual spoke). All old vertices have degree two counted with multiplicity, and every actual contact pole has degree two because p and r are both bijections. Thus the active incidence components are alternating cycles of old vertices and contact poles, with a double spoke interpreted as the degenerate cycle at a singleton old.

Equivalently define a permutation sigma on the old indices by

    r_i = p_{sigma(i)}.

An incidence component consists of a permutation cycle of sigma. A cycle of k>=2 old vertices has k distinct literal poles and 2k distinct actual edges, forming a simple Jordan polygon in the disk, which touches the disk boundary exactly at its k old vertices. The cyclic order of its old vertices follows their disk-boundary order, up to reversal: otherwise two disjoint arcs of the simple cycle would cross in the disk. Distinct nontrivial component cycles are vertex-disjoint, and their old-index sets therefore form a noncrossing partition of the cyclic boundary old order. Degenerate singleton components do not affect this conclusion.

If there is no singleton component, this noncrossing partition has a block B consisting of a consecutive interval of old indices in a linear traversal of the cyclic order. To see this, choose a block with minimum linear span. If a gap between two consecutive members of that block contains another old, its entire block must lie in that gap (otherwise the two blocks alternate on the circle), contradicting minimum span. Since no singleton is allowed, |B|>=2.

We prove next that no such interval block can occur.

## 3. Nontrivial interval cycles are impossible

Write the block as B={i,i+1,...,i+k−1}, k>=2. The permutation cycle of sigma on it follows that order or its reverse. The reverse order would give sigma(i+1)=i, making the gap U_i->U_{i+1} require the incompatible pair

    p_i -- r_{i+1} = p_i -- p_i,

which is impossible. The two-cycle k=2 always has this same obstruction. Thus k>=3 and sigma follows the forward boundary order.

If k=3, the gap U_i->U_{i+1} has endpoints p_i and r_{i+1}=p_{i+2}. But U_{i+2} contains both p_{i+2} and r_{i+2}=p_i. Their incompatibility contradicts its feasibility.

If k>=4, consider the two successive gaps U_i->U_{i+1} and U_{i+1}->U_{i+2}. Their selected conflict routes join the literal pairs

    p_i -- p_{i+2},   and   p_{i+1} -- p_{i+3}.

The four poles occur in alternating order on the active incidence polygon of B: p_j lies on the side between U_{j−1} and U_j in its cyclic traversal, with the usual wrap at the first member. These two hidden-only physical paths must remain inside the polygon disk, except for their allowed contacts with its boundary. Indeed the exterior of this polygon within the original disk is partitioned into sectors between consecutive old boundary vertices of the polygon. Each such exterior sector has on its active-polygon boundary exactly the two consecutive old vertices, their two spokes, and their single intervening literal pole. A hidden-only path cannot traverse an old vertex or a contact spoke, and to enter or leave an exterior sector it must pass through that one literal pole. A simple hidden-only path joining distinct polygon poles cannot make such an exterior excursion, which would require revisiting that pole. Thus the two selected paths are contained in the polygon's closed interior.

Two paths in a disk with four distinct alternating boundary endpoints must meet. In the actual plane graph they therefore share a hidden pole (or a full hidden edge), hence a hidden coordinate. But their common old U_{i+1} has distinct selected incoming and outgoing literals p_{i+2} and p_{i+1}. Section 1 proved that the chosen physical paths of adjacent gaps with distinct middle endpoints are disjoint, a contradiction.

Therefore there is no nontrivial interval block.

## 4. A singleton cycle has an exclusive physical pole

The preceding argument shows that any saturated cofacial clique must have a singleton permutation component: some old U_i has

    p_i = r_i = p.

This is not merely an inactive cycle degeneracy. The actual direct literal p is **exclusive to U_i within the entire old family**, including all inactive spokes.

To see this, both adjacent gap intervals in the conflict-component tree containing p have endpoint at the same actual U_i--p spoke. The incoming gap goes from a literal incompatible with p, on the opposite side of M_p, to this p-spoke; the outgoing gap goes from this same spoke to an incompatible literal on the opposite side. Orient the contour consistently with the cyclic old order. These two intervals concatenate at the exact same spoke occurrence and use the two opposite matching darts of M_p. Together they therefore cover the entire p-side contour arc between those two matching darts, which contains *every* contact-spoke occurrence at the physical pole p.

By the cofacial atom property, the incoming interval occupies only a suffix of the predecessor old's atom and a prefix of U_i's atom, and the outgoing interval only a suffix of U_i's atom and a prefix of the successor old's atom. No other old atom occurs in either interval. Thus any other old contacting p would have to be one of the two boundary neighbors of U_i. But each of those neighbors has its selected gap conflict endpoint incompatible with p, so cannot itself contain p in a feasible word. This proves exclusivity.

The argument in this section does not actually require saturation: it applies whenever the same pole is chosen as both directed gap endpoints of an old, under the cofacial forest hypothesis.

## 5. Strict Hall by minimal-counterexample deletion

Assume there is a cofacial clique of size n>=3 with n=q. By Sections 2–3 its active-spoke graph has a singleton cycle; by Section 4 the corresponding old has an exclusive contact pole p. Delete that old vertex and its direct spokes. The remaining old family is still a cofacial clique, its selected conflict-component routes may be restricted as before, and at least one distinct contact pole disappears. Consequently n'=n−1, q'<=q−1=n−1. The non-strict Hall bound already proved in b5-cofacial-forest-hall implies q'>=n', so q'=n−1. When n>=4 it is therefore a strictly smaller saturated cofacial clique of size at least three.

The base n=q=3 is impossible: the literal F of a conflict forest is bipartite (indeed BDH by b5-forest-bdh), and on at most three vertices it has at most two maximal independent sets. Each old word is independent and extends to a maximal independent set; two incompatible old words cannot extend to the same independent set. Thus at most two pairwise incompatible feasible old words exist on three bipartite literals. This base does not require cofacial geometry.

Repeated deletion gives this contradiction, proving n<=q−1 for every cofacial old clique of size n>=3.

## 6. One interior outsider and a near-saturation structural corollary

Suppose all but at most one old of a larger clique lie on a common face. Restrict to any subset X. If |X|>=4, at least |X|−1>=3 of its old sites form a cofacial subfamily B with q_B contacted poles. Strict cofacial Hall gives

    |X|−1 <= |B| <= q_B−1 <= q_X−1,

so |X|<=q_X. Subsets of one or two olds satisfy Hall directly, and a three-old subset using fewer than three poles is impossible by the same independent-set argument (even the three-pole case is impossible for bipartite F). Hence full Hall holds for the one-outsider subclass. More generally k outsiders with a cofacial subfamily of at least three yield |X|<=q_X+k−1, not a full unrestricted Hall result.

A useful additional consequence of the directed endpoint injections, applicable without saturation, is the following. Set delta=q−n. Keep the selected outgoing and incoming spokes as an alternating incidence graph counted with multiplicities. Every old has degree two, each contact pole has degree zero, one, or two, with at most one outgoing and one incoming incidence. Let z count degree-zero poles and let P count its non-cycle path components. Each such path ends at two degree-one literal vertices, so P+z=delta by the degree sum. In particular at most delta open path components occur.

The selected components (cycles, paths, and singleton-old degeneracies) give a noncrossing partition of their old vertices: if two connected embedded components had alternating boundary old endpoints, their connecting paths would have to intersect. In this partition an interval block that is a nontrivial cycle is still impossible, not just at saturation. The two- and three-cycle arguments above use only compatibility; for a longer interval cycle its two alternating-endpoint paths must intersect. Cross-concatenation at the shared old with distinct incoming s and outgoing c creates alternative gap endpoints, allowing simultaneous swap of the two gap witnesses' middle endpoints. Applying the two separate injections after swapping shows c cannot have been already used as incoming at another old, nor s as outgoing at another old. But both are degree-two vertices of the selected incidence cycle, contradiction. The singleton-cycle exclusivity remains Section 4.

It follows in particular that if delta=1 and there are no singleton cycles for the chosen gap witnesses, the active incidence graph is one spanning alternating path with no unused poles. Indeed any partition with at least two blocks has at least two cyclic interval blocks: if a block is not a cyclic interval it has two nonempty complementary gaps, each containing a whole block by noncrossing, and choosing a minimum-span subblock in each yields an interval; if all blocks are intervals the claim is immediate. Nontrivial cycle interval blocks are excluded, and there can be at most one path block by P+z=1. Thus only one block is possible, and it must be a path. This is a structural target for further near-saturation analysis, not a stronger numerical bound at present.

## 7. Tight example and independent exact controls

Use two physical matching edges 0--1 and 2--3, one comparison 1--2, and three old words

    old 4: {0}; old 5: {1,2}; old 6: {3}.

The three feasible hidden states yield three different singleton old traces, so this is an actual K3 with n=3 and q=4. The two face walks

    [1,2,5]
    [2,1,0,4,0,1,5,2,3,6,3]

certify an actual embedding with all old sites 4,5,6 on the second face; each physical-directed edge is used exactly once, all vertex rotations are single cycles, and Euler characteristic is 2. This proves strict cofacial Hall is tight in general.

The standalone replay independently enumerates all 82,496 noncrossing partitions of n=3,...,11, checking the noncrossing property directly; among 2,572 without singleton blocks it examines every 9,529 allowed cycle orientation, finds a consecutive interval block each time, and classifies 8,202 self-gap contradictions, 985 same-old triangle contradictions, and 342 alternating-interior-path obstructions. These finite checks verify the exact combinatorial interval-block mechanisms, with the unbounded Jordan separation and directed-route intersection proof in Sections 1–4.

As a distinct control, the replay enumerates all 146,598 canonical two-flips-per-coordinate pairings for Boolean cube cycles on k=2,...,7 variables, with 41,342 simple Gray cycles of length 2k. Their old exact assignment words have unique adjacent incompatibility pairs and saturated outgoing/incoming literal bijections (571,932 gap checks). The selected incidence cycle orders of 41,341 already cross on the disk boundary; the one remaining order has the alternating-interior-path obstruction. This control deliberately grants the full Boolean word clique and tests the geometric equality obstruction. Finally the literal-state and directed sphere rotation of the tight chain are checked exactly (three states, fourteen directed physical edge darts). None of these bounded enumerations substitutes for the analytical proof.

**Scope.** Strict cofacial Hall and one-outsider Hall are proved for conflict-tree unions / hidden forests, with arbitrary old degree and actual literal contacts. The method uses physical planarity, unique tree routes, the direction of matching darts, and the absence of a literal triangle in the forest model. It gives no unrestricted forest Hall claim when several old sites are interior or the selected conflict-route union contains cycles.
