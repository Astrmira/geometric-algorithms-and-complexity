# All-size physical feasibility of K4-free maximum-degree-five marked circular demand graphs

## The theorem and its exact scope

Let H be a finite simple graph with no four-clique and maximum degree at most five, with a fixed circular old-root order in a disk. In the original actual signed matching-pair model, no direct old-old comparator, individually feasible old words, and arbitrary finite paid inventory, a true realization exists **if and only if**:

1. For every two alternating demanded chords at four distinct roots, at least one of their two full switched pairings is also demanded (four-root crossing completion).
2. No five distinct cyclically ordered roots u,x,v,y,z have uv,xy,xz demanded while uy,vz are absent (the pentagon obstruction).

Both conditions are previously proved necessary for arbitrary actual realizations (e.g. the pentagon proof in dot-research/abc/2026-12-30-T4645-b5-pentagon-six-root-classification). The new all-size sufficiency uses a fully specified finite exact certificate on at most ten old roots, and the two actual reduction theorems for contiguous-color-pair K222 cores. This is a theorem for the K4-free class at degree five, not for arbitrary degree-five H containing four-cliques. There are already known degree-five stocks with four-cliques, e.g. the alternating triple in K_(3,1,1,1), that pass these two tests but are impossible by the earlier circular multipartite theorem; they are outside this statement. No minimum paid-price equality is claimed.

## 1. Genuine local signed split and its shortest bad-route support

Use the established canonical actual generic chord construction on the marked convex parabola x_i=4^i,y_i=x_i². The standard local matching split at each proper crossing aligns the permissible two opposite-sign group rays, each original chord continuing in both directions. Integral-order heredity for any subset of these positions, including every canonical reindexing, was proved independently in §1 of b5-degree-five-generic-independent-overlap-blocks-proof.md. There is thus no geometric approximation or arbitrary choice of crossing sequence in restricting to an induced stock.

In a K4-free graph passing four-root completion, each proper crossing has exactly ONE permitted split: if both completions existed the four endpoints would form a K4. Thus there are no free crossing bits. An old-to-old conflict route follows oriented original chords, optionally switching at proper crossings where the entering sign is equal. It has no internal old vertex transit. Traversing the same chord through any crossing always works. Every desired edge already has its chord route. No old self route and no extra old-pair route is equivalent to exactness of the signed physical split: the usual literal-closure equivalence for old conflict paths applies, including unary infeasibility of any old word or hidden inconsistent bank (every hidden literal is on a productive original chord route).

Suppose this unique split is inexact. Let a bad old-to-old route (self or extra) have globally minimum number k of switches. Then k≥2 by the local permitted-pairing condition. Denote its successive directed original chords e_i=(a_i,b_i) for 0≤i≤k. Every proper subroute formed by starting at an original old source of a traversed chord and ending at an original target of a later traversed chord is an actual demanded edge if it uses fewer than k switches: otherwise it is itself a shorter bad self or extra route. Straight initial/terminal extensions add no switches. Define p=a_1, q=b_(k−1). The subroute from p to q has k−2 switches, so p and q are distinct demanded neighbors.

Every route source a_i belongs to N(q), using the proper suffix from a_i to q for i≤k−1, and the reciprocal permitted final switch for i=k. Every route target b_i belongs to N(p), using the proper prefix from p to b_i for i≥1, and the reciprocal first switch for i=0. Hence all old endpoints of all traversed original chords lie in the induced stock on U=N(p)∪N(q). This stock has at most ten roots at degree five. Because p-q is demanded, both anchors themselves belong to U. In the induced marked stock every root is adjacent to at least one of the anchors, and each anchor has at most four non-anchor neighbors. Deleting other chords removes subdivisions but does not eliminate any required switch on the retained chords or alter its sign: the graph stays K4-free with its unique allowed splits. Thus the bad route persists as a bad route in U. The associated geometric order on U is exactly its reindexed canonical one by heredity. A larger stock with no induced contiguous-color-pair K222 also has no such induced stock on U.

## 2. Complete finite anchor bank

The explicit finite statement needed here is:

Every labeled marked stock of size 4≤n≤10 that is K4-free, degree≤5, passes both geometric tests, has no induced K222 with all three compatible pairs adjacent in their induced six-root circle, and has an adjacent pair of anchor vertices p,q covering all other vertices by their neighborhoods, has an exact canonical generic split.

Sizes at most three have no proper crossings and are trivially exact. We enumerate exactly these anchor-labeled stocks, not all arbitrary n=10 graphs. All n choose two positions of p<q are considered, and every other root is of one of three types: adjacent to p only, to q only, or to both. Reject only if the number adjacent to one anchor (besides its mate) exceeds four. Set all these anchor incidences exactly. In particular at n=10 there are precisely 70 type assignments for each of the 45 anchor-position pairs (four vertices of each exclusive type and no common neighbor). These positions really all are enumerated; no cyclic rotation or reflection of the canonical geometric line order is used as a symmetry assumption.

The source has one Boolean variable for each possible unordered old demand. It encodes the hereditary tests by the following exact clauses, then assigns every unresolved variable both ways.

- Four-root completion for a<b<c<d in cyclic order is ac∧bd⇒(ab∧cd)∨(ad∧bc). Distribute its consequence into the four clauses of length four: ¬ac∨¬bd∨x∨y for x∈{ab,cd}, y∈{ad,bc}. These clauses are logically equivalent to the stated completion test.
- For every five-root subset and each cyclic rotation and reversal u,x,v,y,z, add ¬uv∨¬xy∨¬xz∨uy∨vz. This forbids exactly the pentagon.
- For every four-root subset, forbid all six edges simultaneously (K4-free).
- For each six-root subset, its three compatible pairs are adjacent around their own circular order in exactly two possible perfect matchings: pair cyclic indices (0,1),(2,3),(4,5), or (1,2),(3,4),(5,0). For each of these, exclude the single induced edge pattern having all twelve cross-color edges and none of the three paired edges. This is exactly the stated excluded induced K222 type. Do not exclude any other K222 order or any other graph.

Maintain an assignment trail, true degree counts and, for each clause, counts of satisfied and unassigned literals. A clause with no satisfied literal and no unassigned literal rejects; with exactly one unassigned literal it forces that literal. A degree greater than five rejects; a true degree of five forces all other unassigned incident edges false. These are all logical consequences of the exact conditions. On backtracking restore every such counter. The search branches over both values of a chosen unassigned edge, with no budget cutoff or heuristic deletion. Variable selection only affects order. Every full surviving leaf thus satisfies all tests; every condition-satisfying anchor stock appears in a leaf for every eligible ordered anchor position pair. Duplicate occurrences of the same H with different anchor witnesses are intentional and do not stand for distinct unlabeled graphs.

For every complete leaf with a proper crossing, the actual unique sign choice is computed by testing its two switched-pair demands (no flexible choices since no K4). The source builds true literal implication edges along each original chord segment, its matching poles at crossings and its private pair when uncrossed. It computes the entire forced closure of each old word, rejects any forced opposite pair, and compares every distinct old pair's exact conflict to the original H. A leaf with no proper crossing is exact by separate private pairs. The canonical crossing order uses exact BigInt determinant fractions with full no-triple-concurrence assertions. No numerical tolerance is involved.

The complete standalone native replay gives (n, anchor types, accepted full leaves, bad leaves):
- 4: 54, 86, 0.
- 5: 270, 815, 0.
- 6: 1,215, 7,452, 0.
- 7: 3,780, 54,481, 0.
- 8: 7,280, 290,200, 0.
- 9: 7,560, 989,847, 0.
- 10: 3,150, 1,490,300, 0.
There are 2,833,181 complete anchor-labeled local stocks, zero inexact splits. The separately recorded source and native output give all propagation and node counters, and every anchor position is checked. This is a finite exhaustive ingredient in the all-size proof, not a sample or an assumption about generic positivity.

## 3. Sufficiency on a stock without the exceptional induced core

Suppose H passes the two necessary conditions, is K4-free of degree at most five, and has no contiguous-color-pair induced K222. If its canonical split were inexact, §1 supplies a strictly bounded local anchor stock U with precisely the hypotheses of §2 and a retained bad route. The verified finite statement says its unique canonical split is exact, contradiction. Thus the canonical generic construction is a genuine physical realization of H itself. This works on arbitrary-size H, including multiple connected demand components; no fixed global orientation or hidden-literal planarity assumption is needed.

## 4. Inclusion of every exceptional contiguous K222

There is no presumption here that a generic-negative K222 is impossible physically. The explicit core realizations and the attachment reductions from the preceding two frozen proofs give the missing step:

- b5-degree-five-k222-local-gap-physical-reduction-proof.md proves the exact seven/eight-root extension classification and the all-size actual gap reduction when every outside root is local to that core. It realizes the K222 as three actual paid pairs with a central mate triangle, preserving its marked order, and decomposes the remainder into strictly smaller induced stocks inside its genuine gap pockets. It handles the possible alternating local attachment by a physical matching-pole adapter with exact required relation.
- b5-degree-five-k222-broad-core-physical-reduction-proof.md handles the unique possible nonlocal broad outside root by including it in the 3+2+2 core, treating its saturated colors, adjacent two-root subgroups and any full triple attachment by explicit actual core devices. It likewise reduces exact physical realization to strictly smaller induced stocks in genuine marked disk pockets. The K4-free assumption excludes its optional own-color K4-producing edge, but the stronger proof already handles that edge as well.

Neither reduction assumes a generic exact split on the original stock or any compatibility that is not proved by the conjoined words on independent banks. Each needed smaller stock is induced, hence is still K4-free, degree at most five and passes the two hereditary necessary tests. Its own order is inherited. Thus apply strong induction on old-root count: if a stock has no exceptional contiguous K222, §3 proves sufficiency immediately; if it has one, choose it and apply the appropriate exact reduction. All the remaining physically realizable substock instances are strictly smaller, so the induction hypothesis supplies their actual realizations; the proven pocket/gluing construction combines them into a true realization. The elementary small stocks start the induction. Necessity of the two tests is the arbitrary-H planar signed route theorem quoted at the start.

This proves the displayed all-size physical iff for degree-five K4-free marked graphs. The excluded contiguous K222 patterns were a device for the generic-normal-form lemma, NOT an extra physical obstruction and NOT an additional restriction on the theorem. No classification of arbitrary graphs having four-clique overlap blocks follows merely from this result.
