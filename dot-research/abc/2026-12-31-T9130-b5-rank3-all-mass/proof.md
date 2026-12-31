# Exact rank-two and rank-three least-cell dimension for every circular order and mass

**Scope and status.** General feasible ordinary bipartite B5 demands with active reference base A of size k=2 or 3 (and dually when the other color is of size 2 or 3). No bound on total old mass; arbitrary cyclic interleaving. For a fixed circular H let L(H) be its canonical least positroid and D its cell dimension. Let l=|B|, N=k+l, and rho the number of nonempty B gaps between consecutive A labels in their cyclic order (equivalently the number of runs of either color).

**Sharp extremum at fixed l,rho.**

- k=2: max D=N−1 if rho=1; max D=N if rho=2.
- k=3: for every 1≤rho≤min(3,l), max D=N+rho−1−1[l≤rho+1].

The second formula means N−1,N for one run depending on whether l is below 3; N,N+1 for two runs depending on whether l is below 4; N+1,N+2 for three runs depending on whether l is below 5. In particular for k=3 and arbitrary order, the maximum at l=1,2,3,4 is respectively N−1,N,N+1,N+1, and equals N+2 thereafter. All are actual admissible fundamental graphs. These are dimension extrema, not exact paid-pair prices. The earlier general dimension-to-paid construction is applicable independently.

## 1. Adjacent duplicate-neighborhood deletion is an exceptional functorial minor

The general operation of deleting a nonbase label need not commute with the canonical least completion (our n=6 counterexample). But if two adjacent nonbase labels b,b' have the same nonempty H neighborhood, the least interval rank theorem gives rank({b,b'})=bc(K_{N(b),{b,b'}})=1. Thus they are nonloop parallel elements in L(H).

Delete b'. Any deletion of b' (outside A) preserves the exchanges of all other labels and hence produces a positroid completion of H' obtained by deleting b' from H. Conversely a positroid completion P of H' can be extended by an adjacent parallel copy of the nonzero column for b in a totally nonnegative matrix realizing P. The copy is positively scaled; rotation of the cyclic labeling, with the ordinary twisted column sign if needed at the wrap, allows treating b,b' as ordinary consecutive labels. Thus this extension is itself a positroid, and its fundamental graph is exactly H.

The least completion L(H) has the parallelism we established and is therefore the parallel extension of its deletion P'. Since P' is a completion of H', leastness gives L(H')⊆P'. Conversely the extension of L(H') is a completion of H, so L(H) is contained in it. Extending basis sets by a nonloop parallel copy is monotone, hence these two inclusions are equalities. Therefore
  L(H)=Ext_b(L(H')).
On its totally nonnegative cell this extension adds one independent positive scalar, the ratio of the duplicate column to the old nonzero column. Deleting the new column recovers the smaller point and the positive scalar uniquely. Thus dim increases by precisely one per copy. The dual result holds for adjacent duplicated-neighborhood base labels (series extension).

Crucially this argument requires adjacency and identical neighborhoods, not arbitrary deletion or arbitrary equal neighborhoods at nonconsecutive old labels.

## 2. Finite exact compression by source gaps

For each gap between consecutive A labels, list its B labels in reverse cyclic order and list the A labels outside the gap in their natural cyclic complement order. The induced demand matrix satisfies the two-block local strong-ordering property, by the earlier necessary crossing-closure theorem. After deleting rows with zero neighbors in this gap, every nonempty column is a consecutive interval in the remaining row order and its lower and upper endpoints are nondecreasing. (This is the transpose version of the monotone interval staircase.) Consecutive equal columns within the gap are exactly the parallel duplicates of section 1, so collapse every run of them to one label.

If r≤k source rows participate in the gap, the resulting sequence of distinct intervals has both endpoints nondecreasing; each nonconstant step increases one endpoint, so it has at most 2r−1 terms. Adding back duplicates afterward preserves H feasibility: in the bipartite crossing criterion any crossing involving a duplicate and some other edge not attached to its original label has the same cyclic relation after replacing the duplicate by its adjacent original; crossings from an original and its clone have required switched edges automatically. Thus arbitrary mass is obtained by restoring parallel copies without changing rho or D−N.

To enumerate gap sequences without loss, choose a nonempty subset S of the k active sources for that gap, enumerate all endpoint pairs (L,R) of nonempty intervals in S satisfying 0≤L≤R<|S|, start with L=0, progress by nondecreasing endpoint steps with at least one strict increase, and retain any prefix whose union covers S (not just outer endpoints: check every row). Also permit the empty gap. This gives exactly 8 possible sequences when k=2 and exactly 52 when k=3, in each gap. Independent replay enumerates permutations of all nonzero distinct masks up to length 2k−1 and then directly checks interval contiguity/monotone endpoints, independently recovering the same sets.

Pick one sequence per gap; because A labels are circularly ordered, this enumerates all compressed cyclic stocks up to a cyclic choice of first A. Exclude stocks with an isolated A source or empty B. Test the full bipartite feasibility condition: for every crossing pair (a,b),(c,d), both switched edges (a,d),(c,b) must exist. That condition is sufficient for actual physical geometry by the previous bipartite chord-crossing construction theorem, not a purely abstract matroid realization claim. This filter handles crossings both inside a gap and between gaps.

For k=2 there are 64 candidate gap tuples, 57 active and all 57 feasible. For k=3 there are 140,608 candidate tuples, 139,095 active and 11,735 feasible; the compressed ground size is at most 14 after this full condition.

## 3. Exact dimension evaluation and exhaustive maxima

For every feasible compressed H compute the canonical least interval ranks, all circular prefixes, and its affine permutation f and cell dimension k(N−k)−len(f). The native control includes two independent exact rectangle-cover implementations. First use the monotone-cut incompatible-chain DP. Second, for each cut use the distinct nonzero column masks on at most three rows. A maximal possible all-one rectangle is indexed by any nonempty row subset S, containing all columns whose mask includes S. Thus a candidate set of rectangles covers all cells iff for each occurring column mask T the union of selected row subsets contained in T equals T. Enumerate the at most 2^7 rectangle subsets for k≤3, with memoization by mask family. This does not use the chain DP. Compute f from the resulting ranks by the first j with rank([i,j])−rank([i+1,j])=0, instead of reading the Grassmann necklace successor. All ranks, affine permutations, and dimensions agree. The independent comparison covers 1,326 cyclic intervals for k=2 and 870,054 for k=3.

The table records maximum D−N over compressed stocks grouped by rho and total compressed N0:
  k=2:
    rho1: N0=3,4,5 gives −1.
    rho2: N0=4,5,6,7,8 gives 0.
  k=3:
    rho1: N0=4,5 gives −1; N0=6,7,8 gives 0.
    rho2: N0=5,6 gives 0; N0=7,8,9,10,11 gives 1.
    rho3: N0=6,7 gives 1; N0=8,9,10,11,12,13,14 gives 2.
Every listed entry is attained, and no other compressed total occurs. Exact counts per cell and representative extrema are in the native summary.

To transfer to an arbitrary given l,rho, take the maximum D−N among the compressed stocks with N0≤k+l and fixed rho. D−N is invariant under restoring adjacent duplicate labels. Every lower extremum in the table is attainable at the specified N0 and can be extended to any N≥N0 by duplicating any B label (the B gap stays nonempty and unchanged in count). This yields the exact formulas at the top, not merely upper bounds or finite-stock evidence.

## 4. Relation to a broader conjecture

The newly proved general separated maximum at fixed k,l is D_sep(k,l). We conjecture for arbitrary k,l that
  dim L(H) ≤ D_sep(k,l) + rho − 1.
This is a natural linear interleaving-defect principle: breaking each color into additional cyclic runs may add a finite curvature/strand obstruction, but may not buy a new quadratic dimension scale. Through the dimension-to-paid reconstruction it would imply the exact leading N²/12 bound within all bipartite circular B5. The present theorem proves this conjecture for min(k,l)≤3. It does not settle the general case. For k=3 the +rho−1 gap is genuinely attained for l≥rho+2; thus an unrestricted zero-defect rearrangement principle is false even when every other label count is allowed to grow.

No reliance on solving the frozen B2/NP or Q2/Q7 questions is made.
