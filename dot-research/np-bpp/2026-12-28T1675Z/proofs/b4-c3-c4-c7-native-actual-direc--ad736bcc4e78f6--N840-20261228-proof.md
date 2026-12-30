# Exact additive-weight shared virtual section acquisition from at most 2r packet witnesses

**Improvement over previous rank-conflict deletion.** B4/C3/C4/C7 direct-complement shared virtual section theorem: section feasibility splits into independent scalar linear systems, yielding rank-(r+1) obstructions, exact count-budget branching and weighted hitting LP approximation for fixed or unknown small residual rank. Here prove **exact maximum additive retained weight** by enumerating at most 2r packet seeds, with no prescribed deletion budget and unknown shared residual subspace. The proof is complete for an explicit candidate bank whose local spaces are direct modulo a known common overlap. It does not acquire such an arbitrary direct packet dictionary, prove a small r, or imply a complete actual physical solver without the measured backend. Complexity N^{O(r)} when explicit sizes polynomial; quasipolynomial for r=O(log N), polynomial fixed r. For a fixed H and tiny p, the earlier conflict branching may still be faster; this supersedes the approximation in the rank-controlled enumeration regime. Actual controls use only the existing fixed analytic canonical N840 K4 quotient (same as previous strict rank1 conflict), fully recomputed in standalone replay, no new raw/high-girth.

## 1. Setup and independent scalar coefficient spans

Let W be the verified stable actual pair-product quotient, i:Q→W injective, π quotient by i(Q), m the verified bilinear degree-two product. Consider a finite explicit family of local spaces U_j containing unit. They have measured adapted decomposition
\[
 Q=K\oplus L_1\oplus\cdots\oplus L_s\oplus Z,
 \qquad U_j=K\oplus L_j.
\]
Thus their complements are independent modulo common K. This follows/checks by linear algebra, not assuming arbitrary intersections can be synchronized. It may not cover all Q; Z is the extra complement. Assign nonnegative explicit weights w_j to packets.

For each packet take all basis products and their actual product residue generators
\[
 R_j=\operatorname{span}\{\pi m(u,v):u,v\in U_j\}\subset W/i(Q).
\]
For comparator retained set T with residual span H_T=∑_{j∈T} R_j, rank r_T, shared section is a linear s:H_T→W lifting identity with \(m(u,v)-s(\pi m(u,v))\in i(U_j)\) for all j∈T basis products, hence all products. For fixed H containing these residues choose an arbitrary lift s0:H→W. Every section is s=s0+iτ, τ:H→Q; for each product of residue h let a=i^{-1}(m(u,v)−s0(h)). Section criterion is τ(h)≡a mod U_j. In the adapted Q basis, each coordinate α outside U_j has exactly one scalar equation \(\tau_\alpha(h)=a_\alpha\). Equations for different coordinates decouple completely, with r_H coefficients per coordinate.

The coefficient row span for coordinate α when retaining T is:
- zero system if α inside K (every packet ignores it);
- H_T if α inside Z (every retained packet constrains it);
- ∑_{i∈T\{j}} R_i if α in L_j (only packet j omits that coordinate; if j∉T this is all H_T).
This holds because the used h vectors of all of a packet's actual basis products span R_j. It remains true for zero-residue equations (their coefficient vector zero) and repeated/dependent generators. Their right-hand sides must of course be consistent; proof below uses a **feasible comparator**, not just span rank.

## 2. The 2r representative packet seed theorem

Fix any feasible comparator T of residual rank r_T≤r and actual shared section s*. If r_T=0, its section is fixed zero on H=0, and every retained packet's products already lie in i(U_j); all tests are direct. Assume r_T>0. Choose an independent basis of H_T from actual product residue generators of packets in T. Let S⊆T be the set of packets supplying these chosen basis vectors, and let k_j≥1 for j∈S be the number of chosen basis vectors assigned to j (if a generator occurs in multiple packets choose one assignment). Then |S|≤r_T, ∑_{j∈S} k_j=r_T, and ∑_{j∈S}R_j=H_T.

For each j∈S, consider **its own leave-one-out coefficient span** \(H_{-j}=\sum_{i\in T\setminus\{j\}}R_i\). The initial span \(\sum_{i\in S\setminus\{j\}}R_i\) has dimension at least r_T−k_j: it contains all chosen independent basis vectors not assigned to j. It is contained in H_{-j}, whose dimension is at most r_T. Therefore we can extend the initial span to H_{-j} by at most k_j further actual residual generators from packets in T\{j}. Add the packet IDs furnishing these generators. Do this separately for each j∈S. Let S' consist of S and all the added packet IDs. We need not know it in the algorithm, only its existence. It has
\[
 |S'|\le |S|+\sum_{j\in S} k_j\le2r_T,\quad
 S'\subseteq T,\quad \sum_{i\in S'}R_i=H_T. \tag{1}
\]
For any j∈S, the leave-one-out span using S' is identical to H_{-j}; every chosen extra generator for j belongs to a packet different from j, and S'⊆T forbids enlarging beyond H_{-j}. For j∉S (including other packets in T or outside), S'\{j} still contains S and spans all H_T. If j∈T\setminus S then removing it from T still leaves S, so comparator leave-one-out is also H_T. Thus **every coordinate's scalar coefficient row span in S' equals the corresponding row span of comparator T**, including all L_j blocks of every candidate packet and Z. K coordinates are unconstrained both.

Choose now **any** section s:S' on H_T satisfying the local conditions for the seed packets S'. It exists, as s* is a candidate. We show that this arbitrary completion satisfies the local conditions for *all* of T, without needing to choose a comparator-aware right-hand side or optimize a section completion. Express both s and s* with the same arbitrary lift s0 over H_T and corresponding scalar maps τ,τ*. On each coordinate α, τ_α−τ*_α vanishes on all selected coefficient rows, since both satisfy the same selected RHS equations. These rows span the full comparator coefficient row space on that coordinate by (1) and the leave-one-out argument. Hence τ_α−τ*_α vanishes on every full comparator coefficient row. Since τ*_α satisfies the **actual full comparator RHS**, so does τ_α. This explicitly addresses RHS consistency; equality of coefficient spans alone would not imply satisfaction if a comparator system were infeasible. Zero rows are also satisfied since feasibility of s* requires their RHS zero. Therefore all comparator basis product conditions hold, and s is a section valid for all of T. This argument does not rely on a special choice of free-variable values.

This is a strong simultaneous witness subset property of direct local complements. It does not generally hold for arbitrary overlapping U_j, where the codomain coordinate equations mix, or for merely pairwise compatible nonlinear modes.

## 3. Mechanical exact weighted retention algorithm, unknown H

Enumerate all subsets F of up to 2r packet IDs from the explicit bank (including empty). For each:
1. Compute H_F=∑_{j∈F}R_j by exact linear algebra. Ignore if rank exceeds r. Otherwise build any linear lift s0 on H_F (choose verified product representative lifts of basis; no semantic identification).
2. Solve common section equations for F only, using the independent coordinate systems in section 1. If infeasible, discard. If feasible, choose any solution section s, e.g. canonical zero free variables.
3. For every packet j of the entire bank, test all its basis products. It is compatible iff every residue belongs to H_F and the **same computed section s** leaves each product internally in i(U_j). Retain all compatible packets. These tests are independent once s fixed; their union is by definition simultaneously section-compatible with s. Preserve actual ownership if passing to physical backend.
4. Compute additive retained sum of w_j; take maximum over successful seed subsets.

This is exact globally over all feasible retained families of residual rank≤r. Every reported family is feasible with shared residual contained in H_F of rank≤r, so its nonnegative additive weight cannot exceed optimum. Conversely apply section 2 to an optimal retained family T: its S' is enumerated, H_F=H_T exactly, any chosen completion s covers all T. Step 3 therefore gets a superset of T, whose additive weight is at least optimum since weights nonnegative. Both inequalities give equality. If weights negative, one could simply omit negative-weight compatible packets, but theorem states the natural nonnegative physical costs. No search exponential in deletion count p. Deriving H from chosen seed shapes solves the unknown residual subspace issue **without an additional generator span enumeration**. If comparator has residual rank zero the empty seed retrieves exactly internally closed packets. If packet bank includes packets with products of residues outside a candidate H or impossible zero-residue/internal identities, Step 3 rejects them exactly.

Time at most s^{O(r)} times polynomial in explicit actual Q,W/product lists/row weights, because ≤2r packet subset enumeration and all section solves linear. Exact rational or integer additive weights compare directly. For r=O(log N) and explicit polynomial data size, this is QP; r fixed polynomial. No universal low-r guarantee. The output actual paid additive sum (total weights minus retained objective) is **exact optimum** within the explicit bank and rank cap, stronger than previous (r+1)-approx algorithm at the same rank-dependent exponent regime. For r=1, at most two seed packets suffice; if two scopes both constrain the same one-dimensional residual and distinct complements, their compatible section determines the section modulo K, while some optimal comparator with one packet may leave directions free. General result is not an assertion that 2r is necessary in every control, or tight worst case.

### Physical ownership caution

Weights may be explicit actual row support payments from preceding section deletion theorem: w_j counts original rows touching readouts with nonzero scope complement coordinate, so paid union ≤sum paid weights. Exact optimum is additive cost, not optimum paid union unless additional multiplicity/equality property. Once a compatible retained family selected, count original paid rows, recompute/verify local residual decomposition, binary eigenmenu scope and actual retained-row ownership conditions, then use the earlier width-free 2SAT/physical paid-backfill solver if applicable. Measured P actual paid rows yields legal D≤2P on a passing retained branch (mother). This theorem alone only acquires a common section on a family of scopes, not a global near word; deleted scopes may leave extra directions and backend checks can still fail. There is no generic low-rank or weighted-near result from this exact optimization alone.

## 4. Exact weighted acquisition replay on the fixed old N840 actual quotient

No new raw data. Reconstruct the previous analytic K4 parity path n=4 (40 logical, N840 actual, separate canonical GF2/GF3 d14, full Qdim15, 39 normalized actual labels, 587 pair frequencies, Wdim64). Same verified force/private existence-safe canonical restrictions, complete actual row affine identities and sparse original normalized row relation quotient computation (mother). Candidate packet bank all unordered pairs of normalized actual labels whose rank-three scope U=span(1,two labels) has nonzero product residue. Exactly 571 such scopes in 414 projective virtual residue classes from the previous strict-conflict scan. Normalize each product lift by first nonzero coefficient of its computed residual, so each scope has one normalized virtual generator h and its exact lift. Each packet has exactly one-dimensional product residue. Other products follow from bilinearity, unit and actual squares. Final sections verified independently on every retained scope basis product.

Need a direct-complement candidate bank for theorem. Predetermine two families of tests (no selection by result):
- For each of all 414 virtual residue classes, take its scopes in the fixed deterministic pair enumeration order, greedily add a scope if it adds two independent directions modulo unit to those already chosen. Thus each class family obeys direct complement condition, all with rank1 common residual, but may have incompatible lifts. There are 392 singleton families and 22 nontrivial (max size4); test every nontrivial family. Singleton result trivial, not counted as full exhaustive tests.
- Across all residue classes, flatten by first class appearance order and pair order. For each of the first eight possible cyclic-start indices 0,…,7 of this complete list, greedily build an independent modulo-unit family by scanning all scopes cyclically. This creates eight fixed size-seven families using multiple residue directions. Test each for rank cap1 and cap2, unknown H.

For each family fix an actual extended Q basis by the unit, two complement axes per scope, then extend by actual readout labels. Compute additive scope weights as the number of original physical rows touching any label with nonzero scope coordinates in that family's full basis (actual pay upper costs, not artificial unit weights). Overlap is allowed; no claim of global physical near. For each possible retained subset (at most 2^7), compute its actual residual span (reject if rank exceeds cap), choose a verified lift basis, solve coordinate systems exactly by GF(3) elimination; if feasible record its actual retained weight. This is exhaustive weighted optimum by a separate all-retained-subset enumeration (sharing the verified exact section linear algebra, not a second independent product quotient). Then run the ≤2r seed algorithm on the same family with deterministic zero free-variable section completion, constructing the full compatible retained family for each seed. To avoid a misleading favorable completion, the replay uses the same fixed lift representative choice for each actual H and the same scalar Gaussian solver. Verify maximum seed-generated retained weight equals brute optimum, and independently test every basis-product common section identity for the chosen retained family. Arbitrary section proof justifies the deterministic completion; no target word oracle used.

### Results

All comparisons passed:
- 22 nontrivial rank-one class families, maximum size four. Nine require some positive additive deletion within rank1. In three families, trying only single-packet seeds with the fixed arbitrary completion fails to recover exact optimum; the two-packet seed succeeds. This is a strict test of that **one-seed arbitrary completion rule**, not an impossibility of all clever single-seed optimization.
- First deterministic such two-seed strict class uses candidate scope IDs20,24,26 (zero-based flatten index of measured normalized residue classes), actual weights282,363,282. Exact brute maximum645 retains family indices[1,2], additive pay282. Best retained result of any single seed under the fixed completion is363. Exact selected two-seed[1,2] retains both and gives645, independently passes every retained product. This complements the previous first strict rank1 pair inconsistency; no assumption the two families are identical.
- Across the eight size-seven mixed-residue families, for cap1 and cap2 all exact maximum comparisons pass. In each of the eight cap2 cases, one-seed result smaller than the exact cap2 optimum (the residual span of one rank1 scope need not supply two independent residuals). No assertion that four seeds were required; the ≤2r bound is proved, not forced to be tight on favorable finite controls.
- Total exhaustive comparison masks 2,184; candidate bounded-seed tests 1,146; explicit chosen retained basis-product common-section identity checks 864. All measured scope weights/counts in companion output (including actual pay sum potentially greater than N due overlap). The replay enumerates exhaustive subsets **as a control only**; theorem algorithm tests bounded seeds, and both outcomes independently compared.

Some first fixed mixed-family results (retained additive weight by cap1/cap2):
- start0: 882 / 1086;
- start1: 705 / 909;
- start2: 699 / 1044;
- start3: 411 / 714;
- start4: 441 / 729;
- start5: 636 / 1047;
- start6: 756 / 1080;
- start7: 726 / 1050.
Their exact retained subsets and weights emitted. These are section optimization controls on actual derived packet families, not a full physical solver for those arbitrary families. Earlier compatible K4 path/width-free mother had actual exact physical backfill from its own decomposition; this experiment does not assert all optimally repaired arbitrary families satisfy that backend.

This exact weighted shared-section seed theorem is algebraic and measured, not a generic NP/QP/BPP result; no new raw data, no user-facing proof of general inclusions.
