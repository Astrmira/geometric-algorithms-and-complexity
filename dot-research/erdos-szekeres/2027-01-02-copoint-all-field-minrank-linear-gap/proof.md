# All-field nonsymmetric fitting-rank obstruction: a two-common-clique subspace certificate with linear scale gap

**Status: proved unconditionally for actual rational-GP triangular-hull three-copoint stocks.** The earlier coloring/positive-definite representation obstructions did not exclude general dual bilinear pairings. This result does: the ordinary nonsymmetric fitting rank over every field is at least g+k/3 on an explicit sequence with inflated clique number g=7k. It falsifies the hypothesis of universal g+o(g) dimension for this particular wedge-rank method. The underlying sharp cardinality conjecture remains open.

## 1. Fitting rank and the conditional exterior-power bound

Let H be the inflated role graph of a pair-generic tropical stock. In this packet a fitting matrix over any field F means a square matrix M indexed by all role copies, with every diagonal entry nonzero, and both off-diagonal entries M_{uv}=M_{vu}=0 when u,v are adjacent in H. Other entries may vanish or be arbitrary; M need not be symmetric or positive semidefinite. Equivalently this is the usual graph minrank of the complement graph. Its block version is the rank parameter underlying the fractional Haemers bound, as developed by Bukh and Cox, *On a fractional version of Haemers' bound*, arXiv:1802.00476. This packet will use elementary factorization and subspace dimensions rather than assuming any deeper minrank theorem.

For any fitting matrix of rank d, the third compound matrix on the triples of three copies of each root restricts to a diagonal N_inner×N_inner submatrix with nonzero diagonal. Indeed same-root blocks are diagonal nonzero, whereas every distinct-root 3×3 block is zero outside one row and one column, hence rank at most two and zero determinant over every field. The general third compound rank is binom(d,3): factor M=R C with R full column rank d and C full row rank d, and apply the Cauchy–Binet identity or third exterior power. Thus
    N_inner≤binom(d,3).
No positivity or symmetric pairing is needed for this exact bound. A universal d≤g+o(g) would therefore prove the conjectured sharp leading coefficient. Below we disprove that preliminary hypothesis.

## 2. The concrete seven-root matrix-support configuration

Use the earlier seven-root bank with tropical coordinates (a,b,0)
    (227,806,0), (618,929,0), (260,115,0), (825,846,0),
    (446,152,0), (73,398,0), (283,468,0).
Its inflated clique number equals seven, verified by exact subset enumeration and the earlier threshold theorem. Index role copies by 3x+r, with roots x and roles r zero based. There are three concrete six-cliques
    S1={1,2,4,12,14,20},
    S2={1,2,9,12,14,20},
    U ={6,8,16,17,18,19}.
Both vertices 3,9 are adjacent to every member of S1; both 4,10 are adjacent to every member of S2. Vertex 3 is adjacent to vertex 4. For each member u of U, at least one of 3,9 and at least one of 4,10 are adjacent to u:
    u=6,8,16,17,18: use 3 and 4;
    u=19: use 9 and 10.
Every listed adjacency is an exact integer-sector comparison, not an inferred edge. The standalone checker verifies all 83 listed conditions and original clique number. This is the entire geometric certificate used for the quantitative proof.

Recall the already proved actual balanced-child substitution: replacing each macro root by a k³-root three-level child with all same-role widths k and a common clique of k copies of each role produces an inflated graph of clique number exactly 7k. It contains an induced K_k blow-up of the full macro role graph, one k-clique for each macro role, with every pair of fibers joined completely iff their distinct macro roles were adjacent. The earlier packet gives explicit integer tropical vectors and an actual GP exponential-barycentric realization for every k, including k=1; hence these graphs are physically realizable and not arbitrary symbolic graph combinations.

## 3. Quantitative all-field lower bound

Consider any fitting matrix of the actual substituted stock over F, and restrict attention to the exhibited blow-up. Let its ambient rank be d. We already have d≥7k because of a true 7k-clique principal diagonal block. Write d=7k+t, t≥0. Factor the matrix as row vectors R and column vectors C in a dual pairing of dimension d, using elementary rank factorization.

For each macro role v, denote by A_v the span of the k corresponding row vectors, and by B_v the span of the k column vectors. The induced clique inside each fiber makes its k×k diagonal block invertible diagonal. Hence dim A_v=dim B_v=k, and the bilinear pairing between A_v and B_v is nondegenerate. If two macro roles v,w are adjacent, A_v annihilates B_w and A_w annihilates B_v by the fitting zeros. For any macro clique S, the sums of its row spaces and of its column spaces are direct, with dimension k|S| and nondegenerate block-diagonal pairing. This follows by pairing any putative row (or column) linear relation against the matching individual column (or row) spaces.

Since 3 and 9 are adjacent to every member of the original six-clique S1, A_3 and A_9 both lie inside the annihilator of the direct sum of the B_s for s∈S1. This annihilator has dimension d−6k=k+t. Thus
    dim(A_3∩A_9)≥2k−(k+t)=k−t.
Independently 4 and 10 are adjacent to every member of the *original*, not merged, six-clique S2. The same argument gives
    dim(A_4∩A_10)≥k−t.
Call those two row intersections X and Y. They meet trivially: X⊂A_3 pairs nondegenerately on its own full column space B_3, while Y⊂A_4 annihilates B_3 because the original vertices 3 and4 are adjacent. A vector in X∩Y would be in A_3 and annihilate all B_3, so is zero. No corresponding column-space shrink or positive inner product is needed.

Both X and Y annihilate every B_u for u∈U. Indeed for each such u, one of their two defining row spaces has the verified adjacency, and their intersection is contained in both. Since U is an actual six-clique, the sum of these B_u has dimension 6k. Its annihilator has dimension d−6k=k+t. Therefore the direct sum X⊕Y is contained there and dimensions give
    2(k−t) ≤ k+t.
Equivalently 3t≥k, so
    d ≥ 7k+ceil(k/3) = ceil(22k/3).
This is valid in every characteristic and for arbitrary nonsymmetric fitting matrices with optional extra zeros. If t≥k the conclusion is already trivial; no negative intermediate dimension is needed. The three six-cliques and adjacency witness table above give the full proof. It is not a numerical minrank experiment.

Thus even the fractional block-rank parameter of this fixed macro graph, in the complement-graph convention, is at least 22/3, exceeding its clique number seven. On the actual substituted geometric stocks the ratio is at least 22/21 and additive difference at least k/3. The method cannot prove the sharp cubic coefficient simply by establishing g+o(g) universal fitting rank.

## 4. Independent finite all-field support test, including the six-root capacity-five stock

For a second obstruction using only finite necessity, suppose a rank-g fitting matrix exists and take any fixed maximum clique of g copies. Its invertible diagonal submatrix identifies dual row/column coordinates so the basis rows and columns are coordinate vectors (scale rows or columns as needed). For any other vertex v, both supports are subsets of coordinate indices of basis vertices not adjacent to v. Its own diagonal nonzero requires these two supports intersect nontrivially. For any adjacent v,w, neither row-v/column-w nor row-w/column-v support intersection may be a singleton: a single nonzero scalar product term cannot cancel in any field. These are necessary conditions only; no sufficiency about possible cancellations is assumed.

The checker enumerates every possible pair of nonempty supports satisfying the self condition (finite bitmasks within the allowed basis support), then exhaustively branches on smallest remaining domain and repeatedly deletes values with no compatible partner in any adjacent peer's domain. These deletions preserve every possible genuine assignment by the stated necessity; recursion partitions all remaining possibilities by the chosen value. There is no search cap, randomization, field restriction, or floating point. If no supported assignment remains, no rank-g fitting matrix over any field can exist.

For the seven-root stock the chosen clique indices are [1,2,3,4,6,8,18]. Its support CSP is infeasible after 21 recursion calls and 1,607 propagation arc scans. This independently confirms k=1 of the analytic argument.
For the earlier six-root stock with coordinates (0,0,0),(10,5,0),(12,10,0),(13,9,0),(30,60,0),(60,30,0), its inflated clique number is five, chosen basis [1,2,3,6,7]. Its support CSP also has no assignment, after 109 calls and 6,023 propagation arc scans. Hence its nonsymmetric minrank is at least six over every field. This latter certificate concerns the finite scalar case; no scalable fractional minrank lower for the six-root stock is asserted here.

Run node check.js for the exact adjacency witness and the two complete support searches. Replay counts in control.json refer to the deterministic implementation, not to a replacement for the all-k subspace proof in §3.

## 5. Scope and mathematical consequence

The preceding fractional chromatic and positive-definite orthogonal bridges were already falsified as routes to a clique-tight dimension. This packet rules out the much more general nonsymmetric minrank analogue as well, by a scale gap and with no appeal to the positivity of a Gram matrix. The actual new stock still has only 7k³ inner points, so it does not refute N_inner≤binom(g,3). Other exterior or tensor strategies not requiring a single global fitting matrix, and direct threshold/rank-grid arguments, remain possible. The small common-clique annihilator certificate explains precisely why this particular dimension parameter fails and may be useful in the study of fractional Haemers bounds of geometric graph classes.
