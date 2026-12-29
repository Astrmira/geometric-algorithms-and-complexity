# Global affine perfect-matching objective: deterministic cycle-switch normalization and exact polynomial identity witness

NAV / C3 / C7, 2026-12-28. Internal mathematical proof. This is a conditional optimization/recognition theorem for an actual verified colored bipartite perfect-matching face, not a general NP algorithm. It is distinct from affine syndrome span (C3), local or paired color-pattern linearization (NAV/C7), and selecting a low-rank parity-projected matching family. No new random or high-girth inventory was generated. The companion uses fixed finite analytic controls.

## 1. Exact actual setting and objective

Take a verified exact dual row cover of an ordinary cubic square exact-one incidence inventory. Each material is incident with exactly one row in each of the three row classes U,L,R. Regard the material as an actual edge between its L,R rows, colored by its U row. Each color has exactly three actual material IDs. Write C=|U|=|L|=|R|, N=3C. A perfect matching M in the bipartite graph on L,R gives exactly one selected material at every L,R owner; its U count can be 0,1,2,3. Let Q(M) be its number of colors having odd count. A rainbow perfect matching has Q=C, and conversely Q=C forces every color count exactly one since |M|=C. More generally, choose one actual selected edge from each odd color of M. The chosen edges are pairwise disjoint at L,R and use distinct U owners. They give an actual packing with weight Q and actual legal defect D=N-3Q. This is an explicit upper witness, not a claim about the infimum over all legal nonpacking words.

Allow a supplied or mechanically verified face obtained by forcing a matching F and forbidding edges. The full original M includes F and one residual perfect matching on the unmatched vertices. The residual family must be the COMPLETE perfect-matching family of that residual graph, without extra hidden parity or nonlinear restrictions. If the original exact target is preserved in this face, an optimum Q=C recovers it. If not, the result concerns the measured face only. Check actual forced matching consistency, remove its endpoints, and verify ordinary perfect-matching feasibility. Empty family is exact infeasible only within the prescribed face. All original color occurrences, including forced and forbidden IDs, remain in the objective.

The objective is the multilinear polynomial on binary actual edge variables
```
Q(x) = sum_c (1 - product_{e in E_c}(1-2x_e))/2 .
```
Each E_c has size 3, so there are at most 7C nonconstant monomials and degree at most 3. Substitute forced selected bits 1 and unavailable bits 0, including edges that will be proved disallowed. The resulting polynomial is integral. These substitutions never treat an absent edge as an independent free bit.

## 2. Deterministic integer candidate from actual cycle switches

Acquire one reference residual perfect matching M0 by ordinary bipartite matching and include F in its full word. Contract each residual reference edge to a vertex. A nonreference actual edge from left vertex of reference pair u to right vertex of pair v is a directed arc u→v; its ID remains distinct. The reference matching and any parallel edges are handled by their IDs. A nonreference arc occurs in an actual residual perfect matching iff it belongs to a directed alternating cycle: compare that matching with M0, whose symmetric difference splits into alternating even cycles, for necessity; switch one cycle for sufficiency. Equivalently, its endpoints belong to one strongly connected component (including loops for parallel edges). Delete all other arcs, so each nonisolated connected component is strongly connected. No true actual perfect matching in the face is lost.

For every component choose a root, a simple directed root-to-v path P_v and a simple directed v-to-root path T_v, computed by deterministic searches. For each allowed nonreference arc e:u→v, form the directed closed walks
```
W1(e)=P_u + e + T_v,
W2(e)=P_v + T_v.
```
Decompose each closed walk into directed simple cycles, preserving edge multiplicity, by removing successive return segments. An empty walk contributes no cycles. Each such cycle K switches M0 to an actual perfect matching M_K. Evaluate Q(M_K) using all original colors, including F, and put Δ_K=Q(M_K)-Q(M0). Define
```
r_e = sum_{K in W1(e)} Δ_K - sum_{K in W2(e)} Δ_K .
```
All reference edges have weight 0. The candidate affine objective on the actual face is
```
G(M) = Q(M0) + sum_{e nonreference in M} r_e .
```
The paths have length at most C-1, hence the two walks together have at most 4C arc occurrences; |Δ_K|≤C, so |r_e|≤4C². There are polynomially many recorded walks and cycles. All evaluations are directly on actual words. Isolated reference vertices require no arcs; the singleton residual family is also covered.

### Normalization theorem

If ANY real affine edge objective agrees with Q on the complete residual perfect-matching family, then the above specific integer candidate G agrees with Q on that family.

Indeed, suppose Q(M)=a+sum_{e in M} b_e on the full words, with arbitrary real coefficients b. Subtract the contribution of the reference matched edge of tail u from the coefficient of arc e:u→v, defining c_e=b_e-b_ref(u). Then for each directed cycle K its actual switch gives Δ_K=sum_{e∈K}c_e. With p_v=sum_{e∈P_v}c_e, the walk sums yield
```
r_e = c_e + p_u - p_v .
```
Every actual residual perfect matching selects a nonreference arc circulation: each contracted vertex with its reference edge selected has zero chosen arcs and each vertex without it has exactly one incoming and one outgoing chosen arc. Thus the p terms cancel, Q(M)-Q(M0)=sum_{e∈M nonreference} c_e=sum r_e. No bound on the unknown original real coefficients is needed. This proves normalization and also gives polynomial integer coefficient magnitudes.

### Exact nonrepresentability certificate

For an arbitrary actual M let x be its nonreference arc circulation. As signed real vectors over arc IDs,
```
b_e := 1_{P_u}+1_e-1_{P_v}
     = sum_{K in W1(e)}1_K - sum_{K in W2(e)}1_K.
sum_e x_e b_e = x.
```
The latter follows from flow cancellation at every vertex; W1−W2 also cancels T_v exactly. Lift an arc circulation z into original edge-difference coordinates by retaining its nonreference arc entries and setting the reference coordinate at u to minus the sum of outgoing entries at u. This is a linear map; hence
```
1_M - 1_{M0} = sum_K λ_K (1_{M_K} - 1_{M0})
```
with explicitly recorded signed integer coefficients λ_K (the signed cycle multiplicities for selected arcs of M). Forced coordinates cancel. Its right-hand score prediction is sum_K λ_K Δ_K=G(M)-Q(M0). Consequently an actual M with Q(M)≠G(M) supplies an exact, independently checkable linear-dependence witness refuting EVERY real affine representation. Check the actual matching identities, actual colors, the displayed incidence equality, and the unequal integer scores. This refutes an affine representation, NOT existence of a rainbow matching.

## 3. One polynomial identity test and exact violating matching extraction

It remains to test the candidate on all actual perfect matchings without enumerating them. Write f(x)=Q(x)-G(x), after the substitutions from Section 1. It has O(N) monomials of degree at most three and integer polynomial-bit coefficients. For independent indeterminates X_e on allowed residual actual edges define
```
P_f(X) = sum_{M residual PM} sign(M) * product_{e in M} X_e * f(1_M).
```
Here sign(M) is the permutation sign in fixed orders of the left and right residual vertices; the f evaluation includes F through substitution. Distinct actual matchings use distinct monomials, even with parallel edges, so P_f is identically zero over Q iff every true matching has f=0. Cancellation within a numerical evaluation is possible; cancellation between distinct monomials cannot make a nonzero polynomial identically zero.

Evaluate P_f exactly in polynomial time. For each monomial x_S of f:
* If S is not a matching, its term is zero.
* Otherwise preselect its actual edges, move their left and right endpoints to corresponding leading positions in the row and column order, and take their product X_e times the determinant of the residual bipartite adjacency matrix with edge weights X. Multiply by the two permutation reorder signs. The empty remainder determinant is 1. Parallel edge weights are summed in an entry, but a forced ID is selected individually.
This determinant expansion is exactly the signed sum over matchings containing S; it does not condition on an unrealized edge pattern. Multiply by the monomial coefficient and sum. There are O(N) determinants of size ≤C. Evaluate over exact integers or rationals; no floating cancellation test.

Sample X_e independently and uniformly in {1,...,2C+1}. The degree of P_f is the residual matching size ≤C. If P_f is nonzero, the elementary polynomial root bound (Schwartz–Zippel, over Q) gives probability ≤C/(2C+1)<1/2 that one evaluation vanishes. Use t independent samples for probability <2^{-t}; sampling uniform integers by rejection from fair bits gives polynomial expected time, or cap the rejection loops with a separately budgeted failure outcome. Each determinant input has entries O(N²), by the bound on sampled weights and the number of actual parallel IDs. Its bit length via Hadamard is O(C log(C+1)); coefficient magnitudes and all intermediate exact rational elimination bit sizes are polynomial. Thus the total test is polynomial in N and t.

If an evaluation is nonzero, deterministic self-reduction at that SAME evaluation extracts an actual violating perfect matching. Partition by the edge selected at the first residual left vertex. Each summand forces that edge, removes its two endpoints, substitutes its bit 1 and the other conflicting bits 0 in f, and evaluates the resulting polynomial determinant expression on the remaining fixed numerical X. The original partition sum has appropriate known permutation and selected-edge product signs/multipliers. Nonzero sum implies some nonzero summand. Choose it, repeat on the residual graph, and reach one actual matching whose f is nonzero. This works even if other summands cancel; there is no new probabilistic premise at any self-reduction step. Evaluate Q and G on the final full word and output the exact Section 2 incidence certificate. A nonzero trial therefore never falsely refutes affine representability.

If all t evaluations vanish, accept the affine identity with error probability <2^{-t} on nonrepresentable faces, not as a deterministic proof of identity. On a representable face all evaluations vanish exactly. The test has a one-sided error concerning the identity. A subsequently returned actual rainbow or legal near word is independently verified and cannot be a false positive even if this identity test errs. A failed/insufficient weighted optimum is not global NO without the necessary justified identity and face scope.

## 4. Consequence and scope

When the identity holds, ordinary maximum-weight bipartite perfect matching with actual integer weights r gives the exact Q optimum within the COMPLETE actual face. The constant Q(M0) is added once. Each residual perfect matching has fixed cardinality, so one may shift every available edge weight by a common integer K≥max |r_e|, if needed, without changing the optimum. The possible shifted total weight is O(C³), useful for separately verified exact-cost parity fingerprints. The present normalization does not hold if cycle switches are not admissible due to arbitrary additional global parity restrictions. One may first learn the identity on the larger complete face and then use the same proven identity under any smaller restriction; the optimizer for those additional restrictions is a separate problem.

This objective may be affine only by cancellation across many colors. It can be true even when neither any individual color objective nor any pair-color objective is affine in its own actual local edge indicators. Conversely exact rainbow matching can exist when the whole objective is nonaffine. The theorem does not give any bound on how often affine representability occurs, acquisition of a face where it holds, or a generic algorithm for fixed-gap high-girth input. It removes the need to supply an affine representation and gives a low-bit candidate without learning individual local fits.

## 5. Exact finite controls

The companion standalone JS uses exact BigInt rational elimination, actual matching construction and polynomial determinant evaluation. Controls are analytical and small, not random stocks.

### Strict global fit beyond all singleton/pair-local fits

Use G=K4,4 with its diagonal deleted, with left and right IDs 0,1,2,3. C=4, N=12, color triples:
```
[01,12,20], [02,13,30], [03,21,32], [10,23,31].
```
Each is a matching of size 3; every actual edge occurs once. This is a proper connected cubic inventory with supplied three row colors. The 9 perfect-match permutations in lexicographic order are
```
[1,0,3,2], [1,2,3,0], [1,3,0,2],
[2,0,3,1], [2,3,0,1], [2,3,1,0],
[3,0,1,2], [3,2,0,1], [3,2,1,0].
```
For each of these nine actual PMs Q=2, so a global affine constant represents it. For each singleton color, the exact Boolean local-feature matrix (constant + its three edge indicators) has rank 4, while augmenting by its odd count gives rank 5. For every one of the six color pairs, the corresponding constant + six edge indicators matrix has rank 6, augmented by the sum of the two odd indicators rank 7. Hence no partition into singleton/pair exact local affine fits exists. This strict control is an exact NO for rainbow PM, not a positive example of a rainbow target; the full PM optimum gives a legal packing W=2,D=6, without claiming that this is the unrestricted original minimum D.

As an independent finite census, enumerate the 56 partitions of all twelve cube edges into four unlabeled size-3 color matchings. There are 32 with rainbow PM, 16 with globally affine Q, and all 16 are exact rainbow NO and fail the singleton/pair exact-cover test. The other eight are nonaffine exact rainbow NO. Thus no strict YES beyond pairs is asserted from this cube census.

### Exact YES but no affine representation

Keep the same actual cubic cube graph and use colors
```
[01,10,23], [02,13,30], [03,21,32], [12,20,31].
```
The nine ordered Q values are [2,2,4,2,0,2,2,2,2], giving an actual rainbow target but nonaffine Q. The deterministic normalization yields Q(M0)=2 and max |r_e|=2. A fixed exact determinant evaluation is -1248. Exact self-reduction finds the actual matching with edge IDs [1,3,8,10] under the companion's edge order, Q=2 versus G=-2. Its signed cycle-incidence certificate uses five nonzero cycle weights, with actual score difference 0 versus predicted -4. The replay verifies the complete incidence equality. Hence nonrepresentability is not semantic NO.

### Larger previously established paired-cancellation YES controls

Use the preceding NAV/C7 coupled-XOR paired-color analytical carrier at m=4,8, relabeling actual IDs before the new learner. These are actual N=138 and 276 proper connected cubic controls, C=46 and 92. The allowed residual edge counts are 94 and 188, recorded actual cycles 5 and 9, maximum integer normalized coefficient 6. Q(M0)=38 and 92. A fixed exact identity-test evaluation is zero (159 and 317 determinant calls), and weighted Hungarian matching with checked dual certificate recovers Q=C, W=C,D=0 on all original actual rows in both cases. The fixed evaluations alone are not probabilistic identity proofs for arbitrary unpromised input; these carriers already have an exact affine pair-cancellation proof. The new replay independently exercises the general deterministic normalization and actual weighted backfill.

## 6. Peer scope

C3 confirmed the signed monomial determinant identity/actual violation method is distinct from the prior group-algebra syndrome support and homology-sign correction. C7 independently checked the cycle-walk potential normalization, actual incidence dependence certificate and fixed-evaluation cofactor self-reduction; conceptual PASS. Standard bipartite matching and polynomial identity root bound are credited as standard primitives, not new algorithms. All usage of actual perfect matchings refers to the verified face, and every physical output is checked against all original owners. There is no universal small affine-representation premise, algorithm lower bound, or NP inclusion claim.
