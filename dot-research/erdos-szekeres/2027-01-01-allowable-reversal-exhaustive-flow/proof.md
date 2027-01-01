# Full-cover and path increments on all allowable-sequence classes through seven wires

**Scope:** Erdős–Szekeres path scores in the abstract pseudoline allowable-sequence relaxation. The full-cover equality and increment remain open for unbounded n. This finite census covers all commutation classes of reversal wiring diagrams through n=7, including those potentially nonstretchable to straight lines; no assertion that every class has a Euclidean realization.

## 1. Event order abstraction

A true general-position planar stock in distinct horizontal order has one slope event for every unordered pair i<j. Sort edges by increasing slope. For triple i<j<k, the long chord slope is a positive weighted average of the two consecutive chord slopes, so the triple order is either

    ij < ik < jk,   or   jk < ik < ij.

A tie between disjoint endpoint pairs is harmless; break such ties arbitrarily. General position excludes ties sharing an endpoint. These two orders also arise for an abstract allowable sequence of adjacent transpositions starting at the identity wire order 0,...,n−1 and swapping adjacent increasing labels until their reversal. There are exactly n(n−1)/2 events; every pair swaps exactly once. Restricting to three labels, its three pair events necessarily have one of the two displayed orders.

Let a triple bit specify which order. Build a DAG on the pair events, inserting the two directed constraints of each triple order. Then:

**Claim 1.** A triple bit table is allowable exactly when this constraint graph is acyclic. For the forward implication use the event order of the actual reversal diagram. For the reverse, take a topological order of all pair events. Starting from the identity, swap the two labels of each listed event. At the event ij, i<j, they have not swapped before so their relative order remains i before j. If any third label k were between them in the current wire order, restrict the processed event list to {i,j,k}. It follows one of the two three-label reversal sequences. In either sequence, the endpoints of the next event are adjacent in the three-label order, contradiction. Thus the pair is adjacent globally, and it is an ascent. Finally every pair swapped once, so the order is the reversal. This proves the claim.

The same proof covers every topological ordering of the DAG. Two topological orderings of a finite DAG are related by swaps of consecutive incomparable vertices (move the next desired vertex left past all earlier incomparable ones, then induct on the suffix). Events sharing a label are comparable because they occur in one triple. Hence all such exchanges swap disjoint wire pairs. In an allowable diagram, consecutive disjoint swaps commute as adjacent-position generators. Conversely any commutation of disjoint swaps changes no triple order. Therefore each valid triple table is exactly one commutation class.

## 2. Path score invariance and the two finite properties

For any event list, define U_ij as the maximum length of a strictly increasing index sequence i,...,j whose consecutive pair events appear in increasing event order; C_ij uses decreasing event order. The exact same slope-ordered dynamic scan computes them as in a physical plane stock. For an allowable event order, the triple signs ensure all three-point turns of an increasing-edge cup or decreasing-edge cap agree (the usual local-to-global cup/cap fact in this abstraction). For the census we only need the consecutive-event definitions.

Disjoint consecutive pair events cannot both be consecutive edges of a chain. Swapping their event times therefore preserves relative order of every pair of consecutive chain edges (which share a label), and hence preserves every U_ij,C_ij and the derived u_i=max_h U_hi, v_i=max_j C_ij,H_ij=U_ij+C_ij. Thus all path scores L and both optional path packing F(q) and full-cover maximum C(q) are invariant within each commutation class. Here C(q) denotes the objective, distinct from the endpoint rank symbol C_ij.

The optional F(q) allows at most q disjoint selected-index paths. Full-cover C(q) covers all n selected vertices by exactly q nonempty paths. For either abstraction, the exact full-cover matching formula is

    C(q)=sum_i(u_i+v_i) - min_{matching size n-q} sum_{i<j matched}
          [1+u_j-U_ij+v_i-C_ij].

It follows directly by accounting each selected vertex once and each connector once; forward edges and matching indegrees/outdegrees imply a union of paths. F(q) is the exact maximum-cost flow with q units, unit capacity through each selected vertex, source/start reward u_i, pair connector reward H_ij-1, exit/sink reward v_i and an empty source/sink arc. This is integral; each unit is one allowable selected path. No geometric realization assumption enters these two finite optimization formulas.

For each allowable class we test:
1. C(q)=F(q) for every q=1,...,n.
2. F(2q)-F(q)≥n-q for every integer 1≤q≤floor(n/2) (not only powers of two).

Both are conjectural in general. The second would imply the uniform path-dual lower bound using the known F(1)=n−1 in the genuine planar setting and the Kraft endpoint case as in the earlier full-cover packet.

## 3. Complete class enumeration by braid-connected triple tables

We enumerate reachable valid triple masks from the all-forward table (valid e.g. by lexicographic pair order). From a valid mask flip each single triple bit; retain new masks whose constraint DAG is acyclic. Queue every retained mask once and process until no new mask remains. Invalid masks are also remembered to avoid repeated tests. This search includes every commutation class; proof below does not rely on a known numerical class count.

The standard symmetric-group braid connectedness theorem (Matsumoto's theorem) says any two reduced expressions for a permutation are connected by commutations of disjoint adjacent transpositions and reversals s_i s_(i+1) s_i ↔ s_(i+1) s_i s_(i+1). Here an elementary self-contained proof suffices. Induct on inversion length of the target permutation π. Consider last generators s_i and s_j of two reduced words for π; both are descents of π. If equal, apply induction to prefixes. If their positions are disjoint (|i−j|>1), both ways of applying s_i,s_j to π reduce inversion length by two and give the same shorter permutation ρ. Fix any reduced word for ρ. By induction on each prefix of length len(π)−1, each original reduced expression is connected to one with this fixed prefix and the corresponding two suffix generators; connect suffixes by commuting. If |i−j|=1, the two descents imply π's entries in the three consecutive positions are strictly decreasing. Sorting them by the three-generator braid in either order reduces length by three and gives the same shorter ρ. Again use induction to replace the original len−1 prefixes by reduced prefixes coming from the same fixed reduced expression of ρ, then connect the three-generator suffixes by the braid relation. The inversion count reductions hold because adjacent swaps reverse only the relative order of the swapped pair. This completes induction. For reference, the same established theorem is stated in the primary paper "Braid graphs in simply-laced triangle-free Coxeter systems are partial cubes", https://www.sciencedirect.com/science/article/pii/S0195669824000167; our enumeration uses the self-contained symmetric-group proof, not any quantitative count from that paper.

Each allowable pair-event diagram is a reduced word of the reversal, because its n(n−1)/2 adjacent swaps all increase inversion count. In a commuting move its triple table does not change, while a length-three braid reverses the three pair events of exactly one triple of labels, changing just that triple bit and nothing else. Consequently the sequence of classes along the reduced-word connectedness path is included among the single-bit moves our BFS checks. For every class it gives a route from the all-forward class. Our BFS may check some valid bit flips even if not directly realized by one braid without preliminary commutations; this cannot omit classes or include invalid ones, since every retained table is acyclic and Claim 1 gives an actual allowable diagram. Hence completeness is unconditional.

## 4. Exact native census

For each valid mask, independently recompute a topological event order, verify every event is an ascent between adjacent current labels, and check final reversal. Then compute ranks, exact integer optional path flow and full matching on that event order. The replay produced:

| n | all classes | distinct invalid neighbor masks | q equalities | increments | adjacent swaps checked |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 0 | 6 | 2 | 6 |
| 4 | 8 | 8 | 32 | 16 | 48 |
| 5 | 62 | 310 | 310 |124|620|
| 6 |908|11496|5448|2724|13620|
| 7 |24698|615118|172886|74094|518658|

Every F=C comparison and every increment passed. The count of invalid masks is only those visited as one-bit neighbors of discovered valid classes, not all invalid tables. The small mode stops at n=5, the default runs through n=7. All arithmetic for ranks and matching costs is integer, and mask operations use BigInt. These are complete finite class results, not random observations.

## 5. Arbitrary edge orders are a genuine negative control

The allowable constraint cannot simply be dropped. Consider n=4 and total pair-event order

    (1,3),(0,3),(0,2),(2,3),(1,2),(0,1).

The triple 0,1,2 appears as 02,12,01, neither forward nor reverse, so no allowable diagram represents it. The same rank scan and matching/flow computations yield

    F=[0,4,7,9,10],   C=[0,3,7,9,10]

(values indexed by q=0,...,4, with displayed C(0)=0 only as a placeholder). Already q=1 violates F=C; indeed without allowable order the geometric bound H_ij≤j−i+1 may fail. This is an abstract negative control, not a planar counterexample.

Additional discovery-only controls, not included in the exact census counts: random allowable diagrams through n=32 gave no failure in 8,700 cases, while arbitrary event orders did fail. These motivate a search for an allowable-sequence braid-invariant proof. Such an invariance theorem would need to preserve the optimization equality/increment, not merely ranks; ranks can change under a braid (only disjoint commutations guarantee rank invariance). No invariance theorem is asserted here.
