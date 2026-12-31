# Circular alternation is the exact SCC multiplicity in every minimum-price B5 witness

**Status: proved general theorem for ordinary fixed-circular signed planar B5.** For any actual productive literal SCC, its number of physical matching pairs is at least the number of alternating old runs of its two old-reach sets in the inherited circle. In EVERY globally minimum-paid-price witness this lower bound is attained separately for every productive SCC. This equality does not require selecting a globally reach-saturated minimum witness. In a saturated minimum witness the previously proved corridor Helly/maximal-clique theorem therefore gives an exact run-weight formula for the total price of its signature-clique graph. The latter graph still depends on the witness, not on the old support alone.

## 1. Definitions and statement

Use the physical matching/comparison model with prescribed circular old order, old non-transit sources a+ and terminals a−, no old-old comparisons and no old self. Fix a productive directed hidden-literal SCC C with old reach signature
$$
A=\{a:\ p\to a^-\},\qquad B=\{b:\ b^+\to p\}=\{b:\ p^*\to b^-\},
$$
for any p∈C. Mutual reach makes A,B independent of p in C. Productive means A,B nonempty; they are disjoint, since a in both gives a self demand. The mate SCC C* is distinct and swaps A,B. It consists of exactly the opposite poles of the same actual matched pairs. Let h(C) be their number. Equivalently h is the number of hidden literal states in C, since a productive SCC cannot contain both poles of one pair (an origin would reach both and become self).

Delete every other old label from the circular order, keeping the induced circular two-color word on A∪B. Write r(A,B) for its number of B runs, equivalently number of A runs, or half the cyclic number of color changes. As both colors are nonempty, r>=1. Same-color old edges may be present in the original graph; the theorem does NOT assume that the support graph induced by A∪B is bipartite.

**Theorem.**
1. In any feasible actual witness, every productive hidden SCC satisfies h(C)>=r(A,B).
2. If the witness has globally minimum total paid price among realizations of its exact old support and prescribed old order, then every productive SCC satisfies h(C)=r(A,B).
3. In a globally reach-saturated minimum-price witness, form its directed old-demand corridor intersection graph U as in the previous Helly theorem. Its maximal cliques are exactly the distinct ordered rectangles B×A of productive SCC signatures. If \(\mathcal C(U)\) is that collection of maximal cliques, with their source and target projections B_K,A_K, the exact total price is
$$
t_{\min}=\tfrac12\sum_{K\in\mathcal C(U)} r(A_K,B_K).
$$
Equivalently take one clique per mate-reversal orbit and omit the factor one-half. This formula is for the signature-clique graph of a saturated optimal witness; U itself is not yet determined from the old graph alone.

## 2. Actual-circle lower bound h>=r

We first prove the statement for arbitrary actual witnesses (not saturated, not minimum). It is convenient to orient the physical SCC subgraph of C: a positive P-literal step p→q is drawn by the comparison p--q* followed by the matching edge q*--q. Relative to C orientation call each state in C a positive pole and its mate a negative pole. Matching edges are directed negative-to-positive and each comparison representing an internal positive step directed positive-to-negative. Both poles of every bank participate in this embedded directed representation of C. If h>=2 it is physically strongly connected, since the literal SCC has true mutual reach and every bank has an internal predecessor/successor. Every positive physical pole has a single internal incoming edge (its matching edge), and every negative pole has a single internal outgoing edge (its matching edge). Redundant tautologies/identical comparisons may be ignored.

This physical SCC has no cut vertex: if deleting a positive pole disconnected its underlying graph, strong connectivity would require one incoming neighbor of that pole in every resulting component, impossible with its unique incoming edge. For a negative pole the outgoing argument is dual. Thus its exterior face boundary is a simple cycle and every exterior pole has exactly one exterior contact corner. This is the same physical-SCC fact used in the rooted Hasse normalization. For h=1, the subgraph is just the physical matched edge; each pole still has an available exterior contact wedge, and the elementary local arguments below apply directly.

### 2.1. Ingress and egress paths can never meet outside the SCC

For every b∈B choose a true literal path from b+ to C, truncated at its first C entry. For every a∈A choose a true path from C to a−, truncated from its last C exit. Erase any repeated literal states. A path from an old b cannot contain both states of a matched pair, as contraposing its initial prefix would give self; here every egress is also reachable from every fixed b∈B via C, so the same exclusion applies to it. In particular an ingress or egress cannot meet a C-pair in its opposite (C*) orientation outside these first/last endpoints: because it can be concatenated with a route from the same old origin to C, that origin would reach both mates. Thus physically the ingress attaches to an actual negative C pole at its first comparison entrance, and the egress leaves an actual positive C pole at its last comparison departure. Their portions outside the embedded physical SCC subgraph K avoid K.

Any ingress from b and any egress to a are disjoint in physical hidden pairs outside K. If they visited the same literal w there, we would have w→C on the ingress and C→w on the egress, putting w in C, contradiction. If they visited opposite literals w,w*, old b could reach w via its ingress and w* by first reaching C and then the egress suffix, making b self. This handles both possible state orientations at a physical intersection, without assuming a geometric crossing preserves sign. A shared physical comparison or matching edge outside K would entail a common physical pair (or an old transit, forbidden), so the outside path curves are physically disjoint as well.

Two ingress paths may meet each other, but at a physical pair outside K they cannot meet opposite states: both such states would reach C and hence any common a∈A, and contraposition then makes a+ reach both mates and itself. Symmetrically two egress paths cannot meet opposite states. In particular each ingress path can be viewed as a simple embedded curve to its physical entrance pole (literal repetitions, mate visits, and old transit all excluded).

### 2.2. Representatives of different B runs need different negative entrance poles

If r=1 the lower is trivial because h>=1. Suppose r>=2. Pick one old b from each B run in the circular word restricted to A∪B. For any two selected b,b' from different runs, each of the two boundary arcs between b and b' contains at least one member of A.

If their ingress curves meet outside K, choose a simple embedded arc connecting b to b' within the union of suitable initial ingress pieces, stopping at a mutual meeting and not entering K. This is possible by erasing loops in that embedded union, and since the meeting is outside K. The simple arc in the old disk separates the disk into two sides associated with the two old boundary arcs. The connected hidden physical SCC subgraph K is disjoint from this joining arc and lies wholly on one side. But an A old root on the other side has a true egress path from K to its boundary location, and by Section 2.1 that path cannot meet either ingress piece. Jordan separation makes this impossible.

Even if the ingress curves meet only at their same negative physical entrance pole of K, the same contradiction holds. For h>=2 that pole appears once on the simple SCC exterior boundary; both external ingress edges enter through its one exterior contact wedge. Perturb their small final portions to join just outside K in that wedge, inside a sufficiently small neighborhood of the pole containing no other pole and no egress edge incident there (positive departures occur at positive poles, not at a negative pole). The two ingress curves now yield the same simple b-to-b' barrier outside K. This local arc can be taken disjoint from the egress paths because they avoid both ingress pieces and the negative pole, and the finite embedding admits a small neighborhood avoiding them. For h=1 the one matched edge ends at the negative pole; the two ingress contacts can similarly be joined in its complement wedge without touching the interior matched edge or any positive departure contact. The Jordan argument is identical.

Thus distinct B-run representatives cannot even have their ingress curves meet outside K, and cannot enter at the same negative pole. There are exactly h negative physical poles in K. This forces h>=r. The dual proof with A-run representatives and positive departure poles gives the same lower bound. No assumption about absence of same-side old demands was used; the key disjointness proof used actual mate-state self contradiction, not bipartite nonedges.

**Additional observation.** If h=r, the chosen ingress paths and dually chosen egress paths from one representative of each alternating run are all mutually disjoint outside K, and use every negative and positive entrance/departure pole respectively. For h>=2, after enlarging the simple exterior contour of K by a thin collar, these curves connect the two boundaries of an annular region in the same cyclic order (disjoint arcs joining its two boundaries cannot change their boundary order). Thus the corresponding negative and positive contact poles occur in alternating cyclic order on the SCC exterior. This observation is not needed for the equality proof, but explains the natural directed-cycle representation at equality. Extra original comparisons do not enter the argument.

## 3. Minimum witnesses attain the lower bound separately

We now take any globally minimum-paid-price witness. It need not be globally reach-saturated. Every hidden pair is productive: if either mate has no old-terminal descendant, no old demand carrier can use that physical pair, as the other mate would need a productive starting old source by contraposition. The pair could be deleted, contradicting minimum cost.

Fix a productive SCC C with sets (A,B), and choose any old x∈B. Root the positive core at x as in the earlier arbitrary B5 rooted Hasse normalization theorem. T=N(x), in order cut at x, includes all A. All h states of C are positive relative to x, with common D=A (the actual sink set A of these states contains no old vertex outside N(x), since x reaches them). Let h_I be the total number of productive hidden banks with that exact label I=A in the original x-positive core, potentially including other SCCs. Let q_I be the number of interior consecutive T-gap sectors where this label has a retained negative comparison contact at the sector source crossing both adjacent T anchors. The general no-increase theorem realizes the whole positive core by one bank per productive hidden label if q_I=0, or q_I+1 genuine cycle copies for this label if q_I>0. Its original physical SCC budget shows q_I+1<=h_I when nonzero, and other per-label/neutral costs never increase.

Because the given witness is globally minimum-priced, applying this actual restructuring cannot strictly lower total cost. Thus every per-label inequality is equality, so h_I=q_I+1. Furthermore all original productive banks of this label with this common x origin lie in a SINGLE actual SCC: if q_I=0, h_I=1; otherwise split q_I among actual face-source SCCs S. Since q_S<=h_S−1 for every q_S>0 (physical simple exterior SCC negative-pole source-corner count), equality
$$
q_I=h_I-1
\quad\text{and}\quad
q_I=\sum_{q_S>0}q_S\le\sum_{q_S>0}(h_S-1)\le h_I-1
$$
forces a single such SCC containing all h_I banks; no additional same-label positive SCC is possible. Our original C is part of that class, so it is that single SCC. We conclude
$$
h(C)=h_I=q_I+1.
$$
This argument requires only *minimum paid price* and the general rooted normalization comparison, not global reach saturation. It also ensures different label-copy SCCs have not been spuriously counted as one.

### 3.1. Every counted crossing gap must have a used negative contact

Call a comparison contact useful if some actual simple old-demand literal carrier uses its comparison arc in one of the two permitted directions. If a counted crossing-port sector of label I had none of its negative C contacts useful for any old demand, delete all these contacts. The exact old support remains: each old demanded path has some original simple carrier and none uses the deleted arcs, and deleting cannot introduce new edges or self. This deletion removes only neutral/direct-hinge comparison contacts of negative C poles at that gap, not a productive positive comparison. The x-productive P graph and its actual label sets/SCCs are therefore unchanged, since a positive path never uses those negative neutral contacts. The sector positive geometry remains the same; neutral removal cannot create a new crossing source contact. Thus q_I drops by at least one, other q counts do not increase, and the rooted Hasse normalization now produces at most q_I (old value) banks for this original label instead of h_I=q_I+1. All other per-label and neutral costs still do not increase. This gives a feasible witness of strictly smaller total price, contradiction.

Therefore in a minimum-price witness every sector counted in q_I has at least one actual comparison contact at a negative pole of C used by some old-demand carrier. This argument does not assume the graph is comparison-minimal, and does not assume that deleting any unused comparison preserves all hidden reach. Deleting these particular negative sector contacts does preserve the x-positive core and its D labels because positive arcs have no access to them, which is what the cost comparison needs.

### 3.2. Every such useful crossing gap contains an original B source between adjacent A roots

Fix such a counted gap k between consecutive ground neighbors t_k,t_(k+1) in T, with a useful negative port in C at its face source. By definition the port D=A contains both t_k,t_(k+1).

An x-to-T carrier remains wholly positive (and its reverse wholly negative), so it cannot use this neutral contact. A T-to-T productive hinge in this sector cannot use C's crossing port: any other reachable productive port of this face contains at least one of its two bracketing roots, hence its D intersects A, and the actual hinge's cross product would demand old self. This includes a direct negative-negative comparison and a strictly neutral middle path. A Z-to-Z carrier for outside old nonneighbors Z of x must remain neutral, so it too cannot use a C positive/negative port.

Consequently any useful old carrier through this crossing port represents a Z-to-T demand or its reverse. Reversing by true literal contraposition if necessary gives an actual outside old root y∈Z that enters the productive core at this C port via its sector-specific neutral prefix. The outside root y is in this very same original gap, by the actual root-sector decomposition (no positive transit to a different neutral sector). As y reaches a positive state of C, y belongs to the original B set of this signature. Thus the circular arc between the two consecutive T anchors t_k,t_(k+1), BOTH in A, contains an old member of B. Since A⊆T, the two anchors are consecutive A roots in the selected circular word. Different counted gaps give distinct such consecutive-A gaps.

The original root x itself lies in B. The cut at x places it in the remaining wraparound A gap from the last A root to the first A root, a gap different from every counted interior T gap. Therefore at least q_I+1 distinct gaps between consecutive A roots contain B members.

For disjoint nonempty A,B on the circle, the number of gaps between successive A roots containing any B root is exactly the number r(A,B) of B runs in their selected two-color circular word (also valid if A singleton with one wraparound gap). Hence
$$
r(A,B)\ge q_I+1=h(C).
$$
Combine with Section 2's lower bound h(C)>=r(A,B). This proves equality in EVERY minimum-price witness and for every productive SCC separately. The proof uses actual external contacts and their useful paths, not a guessed signature multiplicity or a normalized graph assumed to share arbitrary signature sets.

The same reasoning applies to any witness which is stable under all rooted price normalizations AND under deletion of unused crossing contacts before such normalization; this is a sufficient local price-stability condition, but global optimality suffices directly as above.

## 4. Sum of circular runs over the maximum-clique signatures

For a saturated productive witness the preceding global corridor Helly theorem applies: the hidden SCC signatures (ordered A,B) are exactly the maximal cliques B×A of the intersection graph on directed old demands. Mate reversal sends such a clique to its transpose and is a distinct SCC (A,B disjoint nonempty), using the same physical matched pairs. Thus each physical paid pair is counted exactly twice when summing h(C) over all directed productive SCCs. In a globally minimum witness all pairs productive and h(C)=r(A,B) by Section 3. Consequently for a saturated optimal representative,
$$
t_{\min}=\frac12\sum_{\text{directed productive SCC }C}h(C)
=\frac12\sum_{\text{maximal clique }K\text{ of }U} r(A_K,B_K).
$$
For arbitrary nonsaturated/nonoptimal witnesses the Section 2 inequality still gives a lower bound by the half-sum over their actual productive SCCs (unused pairs, if any, add nonnegative cost); the maximal clique bijection itself was asserted for the saturated class. The formula identifies a truly circular combinatorial multiplicity of every distinct signature, not only the optimum of one designated two-color family.

Corollary for a complete bipartite alternating stock with r>=3 color runs: the actual full-entry sector lemma of the preceding Helly packet yields a genuine full two-color productive bank SCC (apply actual equal-label positive common-descendant to the full entry states of all opposite sources). Its signature has r runs, so even arbitrary actual witnesses cost >=r and every minimum witness has precisely r copies if it uses this full signature and no other required banks. The standard explicit directed cycle of r banks realizes it with one signature, as the native controls illustrate. This corollary recovers the old two-color exact price without assuming every arbitrary witness follows the particular cycle layout. At r=2 the lower follows directly if there is only one bank (it would carry the whole two-color support with r=2), or by already having >=2 banks; at r=1 the bound one is obvious. A node-local direct full-bank existence statement was not used for r=2.

The theorem does not yet identify all feasible global signature-clique graphs U from only the old demand graph. It supplies their exact multiplicity cost at optimum and suggests a finite global signed-Hasse representation as a separate question.

## 5. Independent native controls

The replay recomputes actual literal reaches, true directed hidden SCC classes and both signature sets from each physical matching/comparison graph. It counts r directly from the chosen original old order, checks h>=r in arbitrary actual witnesses, and independently requires h=r in known exact-price witnesses. Mate SCC counts are kept oriented, so the sum is twice physical multiplicity. Run `node replay.js` to reproduce the complete summary.

- **Arbitrary actual signed-plane stocks:** 2,000 distinct stocks, 13,864 old nodes, 9,141 paid pairs. 18,274 productive oriented SCCs with 18,282 oriented physical bank states; circular run sum 18,278. The only surplus here is a real nontrivial SCC pair of orientation multiplicity five and run count three, so strict inequality occurs genuinely outside optimum. All actual lower checks pass.
- **Lexicographically stable arbitrary witnesses:** 500 stocks normalized by the prior full-reach process, 2,240→1,468 paid; 2,928 oriented SCCs, 2,936 oriented pair states, actual run sum 2,936, all equal in this sample. These are stable witnesses, not asserted globally minimum-price.
- **Known exact optimum:** 531 independently known exact universal-center minimum witnesses at d<=7 (full small inventory and deterministic samples/extrema), 2,095 paid, 4,190 oriented productive SCCs/run sum, all equality. Additionally test 260 exact small optimum stocks under plane cofacial added comparisons: 5,552 physically proposed comparisons, 838 preserve exact old support at unchanged known optimum cost, with 5,788 oriented SCCs and run sum 5,788. These particular controlled examples happen also to be saturated; the equality proof for all minimum witnesses is independent of that fact.
- **Explicit nontrivial run cycles:** cyclic plane layouts of h banks for r old alternating pairs, attaching each source at its negative entrance and target at positive departure, comparison around the directed bank cycle. Run cases r=h=1,2,3,5,8,20 have all cross demands and exact same-color nonedges, one full signature SCC per orientation, h=r. An overbuilt actual witness r=3,h=5 retains the same full two-color support with strict surplus two banks per orientation, illustrating the difference between arbitrary witness lower and minimum equality. The full rotations, old support, SCCs and selected circular words of all these controls are stored.

The two theorem directions are independent of these finite observations, in particular the non-saturated minimum-scope proof relies on actual no-increase rooted normalization and the deletion test of counted crossing contacts, not on a sampled saturated optimum.
