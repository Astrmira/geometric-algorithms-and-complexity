# Sharp rank-four least-positroid dimension for every circular mass/order

**Status.** Exact ordinary bipartite B5 theorem for rank-four reference base, arbitrary opposite-color mass, arbitrary old cyclic interleaving; by duality also applies to four active old labels in the opposite part. This extends the preceding rank-two/three all-mass theorem. We do not identify the cell dimension with minimum paid price, and the general forest or interleaving-defect conjectures remain open at higher ranks.

Let k=4, l=|B|, N=4+l, rho the number of nonempty B gaps, so 1≤rho≤min(4,l). The maximum canonical least-cell dimension minus N at fixed l,rho is:
  rho=1:
    l=1,2: −1; l=3: 0; l=4: 1; l≥5: 2.
  rho≥2:
    l=rho: rho−2;
    l=rho+1 or rho+2: rho−1;
    l=rho+3: rho;
    l≥rho+4: rho+1.
All are attained. In particular max D≤N+5 for rank4, with equality for rho=4,l≥8. The conjectured general interleaving defect dim L(H)≤D_sep(k,l)+rho−1 holds throughout rank4, and all rho−1 extra dimensions are attained for sufficiently large l.

## 1. Exact compression and independent gap listing

Apply the earlier adjacent parallel-clone theorem: every run of adjacent nonbase labels with identical nonempty H-neighborhood compresses to one label, commutes with the canonical least completion, and decreases N and D by the same number. Arbitrarily many duplicate copies may later be restored without changing rho or D−N. Each gap between adjacent A labels then has a distinct monotone interval sequence on the nonzero A rows in that gap, in natural cyclic complement row order and reversed gap column order. With at most four participating rows its length is at most seven.

For each gap the finite enumeration has exactly 420 possible sequences including the empty sequence. This is independently verified in two ways: recursively extend nonempty intervals in their endpoint order with at least one strict endpoint increase, and test every subset of the at most ten intervals on each chosen active-row subset (sorted by left then right endpoint, verify the right endpoints never decrease and all active rows are covered). Both lists coincide under the canonical sequence encoding. Because this compression already captures arbitrary duplicate masses, the subsequent finite census is a complete proof over arbitrary l, not a bound restricted to the compressed stock size.

## 2. Complete pair-compatibility generation

A potential gap sequence is a list of nonzero source masks, specifying the old B labels in that gap. For two distinct gaps j,t, the relative crossing of two demand chords from those gaps depends only on the positions of the two sources and the gap positions, not on the exact B position within its gap. Represent sources by cyclic positions 2a and gap sinks by 2j+1. For each pair of nonzero source masks x,y at gaps j,t, require that every crossing chord pair (a,2j+1),(c,2t+1) represented by these masks has the corresponding switched edges (c,2j+1),(a,2t+1), equivalently c∈x and a∈y.

Two gap sequences are compatible iff every mask pair between them satisfies this predicate. The local strong-ordering property already ensures the condition for crossing pairs within one gap. Every crossing in the full stock lies either within a gap or between exactly two gaps. Therefore a full stock satisfies the necessary and sufficient bipartite B5 crossing-closure criterion iff its four gap choices form a four-partite clique in these precomputed compatibility relations. All such stocks have actual physical plane realizations by the earlier chord-switching theorem.

The six unordered gap-pair counts are 12,000, 14,864, 12,000, 12,000, 14,864, 12,000. Recursive enumeration intersects the bitsets of all compatible future choices after each selected gap. It cannot omit a compatible tuple: exactly the choices giving an incompatible pair are removed, and no order-dependent additional filter is used. Native raw visits are 1,420,12,000,257,984,4,187,904 at depths 0..4 (the initial 1 and 420 are separate values: [1,420,12000,257984,4187904]). Of the 4,187,904 full tuples exactly 3,948,225 contain no isolated A label and at least one B label.

To avoid repeating equivalent cyclic relabelings, normalize the source mask in gap j by rotating the four source bits right by j, and index its sequence in the gap-zero type list. Changing the initial reference source label simply cyclically shifts the resulting length-four tuple of codes, since the relabeling and normalization rotations compose to the same mask normalization. Retain exactly the lexicographically smallest tuple among its four shifts. The same normalized tuple determines the same original gap data uniquely; periodic tuples are still represented once rather than dropped. Exactly 987,570 canonical active stocks remain. This quotient does not change any dimension, N or rho, and is sufficient for the exact extrema.

## 3. Constant-size exact rectangle-cover table

For any interval cut we use at most four source rows. The only information needed by its rectangle cover is the set of nonzero column masks relative to these rows. A rectangle can always be extended (without harm) to all columns containing its row subset S, where 1≤S≤15. For a selected family R of such row subsets, a column of type T is fully covered iff the union of the selected S contained in T equals T. Thus compute the family Good(R) of all fully covered column types for each of the 2^15 possible R. Families larger than four are unnecessary (the four singleton rows always suffice). Initialize the minimum count for each exact Good(R); propagate minima to all subfamilies by the ordinary subset/superset zeta dynamic program. This gives the exact rectangle cover number for every one of the 2^15 possible column-type families. It is not a heuristic rank approximation.

The table is indexed by a projection of full source masks to the rows outside the current cyclic interval. Precompute this projection for every four-bit outside-source mask and every column-type family. Scanning the interval endpoint adds a column mask at a nonbase label or removes one source from the outside mask at a base label. The least rank formula supplies the modular contribution plus the precomputed cover; thus every stock produces its full exact cyclic rank matrix in quadratic time, with no interval-specific combinatorial search. Compute f(i) as the first j with rank([i,j])−rank([i+1,j])=0, and dim=k(N−k)−affine inversion number.

Independent native comparison against the monotone-cut incompatible-chain DP on a deterministic sample of 494 representative stocks agrees on every integer rank (76,420 cyclic intervals), every f and every dimension. The full run uses the independently exact 15-rectangle family method.

## 4. Exact compressed maxima

The table records maximum D−N for a compressed ground size N0 and rho:
  rho1: N0=5,6 -> −1; 7 -> 0; 8 -> 1; 9..11 -> 2.
  rho2: N0=6 -> 0; 7,8 -> 1; 9 -> 2; 10..14 -> 3.
  rho3: N0=7 -> 1; 8,9 -> 2; 10 -> 3; 11..17 -> 4.
  rho4: N0=8 -> 2; 9,10 -> 3; 11 -> 4; 12..20 -> 5.
Every entry has an attained exact witness; detailed counts and a representative maximum are in the native table. No other active compressed N0 occurs for those rho. Among all 987,570 canonical active stocks, max{D−D_sep(4,l)−rho+1}=0.

For arbitrary l, take the maximum tabulated D−N among compressed sizes N0≤4+l of the required rho. The table is nondecreasing in each rho row, so this yields the displayed formulas immediately. Every smaller witness can be expanded to any larger allowed mass by duplicating a B label within its existing nonempty gap; this preserves both feasibility and D−N. Thus this is an exact all-mass proof, not mere extrapolation from N0≤20.

## 5. Implication for the open conjectures

Rank-four agrees with both proposed quantitative upper bounds: the sharp interleaving-defect principle and the numeric upper bound D≤N+binom(k,2)−1 implied by a possible forest source-pair charge normal form. The latter stronger structural existence of coherent chain choices was not verified by this dimension-only census. The run-defect can be attained for every rho at large l, so it is not an artifact of weak upper-bound estimates. No statement for ranks k≥5 follows automatically.
