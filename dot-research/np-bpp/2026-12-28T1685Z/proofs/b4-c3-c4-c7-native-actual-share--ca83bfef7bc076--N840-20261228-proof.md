# Exact original union coverage under both shared virtual rank and bounded overlap deficiency: exception packet enumeration, quotient complement, weighted parity, guaranteed small global syndrome

Previous B4/C3/C4/C7 general (b+1)r shared-section homogeneous-kernel seed theorem optimizes exact monotone original row union over **arbitrarily overlapping** compatible scopes. Its all-compatible optimum can have large global linear mode-consistency syndrome rank, even when a slightly lower-coverage comparator has small overlap rank. This addendum solves a stronger combined finite optimization: shared residual rank≤r, and **total complement dependency deficit≤k**, maximizing exact actual original row union. Candidate quotient dimensions≤2; arbitrary overlap permitted. Guarantees syndrome rank ≤k for the selected family, rather than requiring a post-selection small-rank miracle. No generic bounds on r,k or uncovered physical mass. Verified primary weighted represented linear matroid parity backend as in mother. Fixed existing analytic canonical N840 derived chart controls only, no new raw/high-girth. Finite control parity selector is exhaustive, not an implementation of general weighted parity.

## 1. Setup

Use actual stable degree-two sign product quotient i:Q→W, π, m and common K⊂Q containing unit, as verified in prior proofs. Finite bank of candidate packet spaces U_j containing K with quotient \(V_j=U_j/K\le V=Q/K\) and \(d_j=\dim V_j\le2\). For actual-generated scopes, enumerate all K+span≤2 normalized actual labels, as before. Compute each residue space \(R_j=\operatorname{span}\pi m(U_j,U_j)\). Shared section feasibility of a selected family T means on H_T=∑R_j a linear s lifting π and each local product remainder in i(U_j); test actual computed products.

Define the complement dependency deficit
\[
 \delta(T)=\sum_{j\in T}d_j-\dim\operatorname{span}\{V_j:j\in T\}.
\]
This is exactly the dimension of the kernel in the global local-complement evaluation gluing map \(\bigoplus_j V_j\to V\). It is nonnegative, zero precisely direct modulo K. It counts linear dependence **among packet coordinate lists**, not number of overlapping physical labels, pair products, or incidence edges. The actual previous backend's global syndrome dimension equals this raw δ, and filtered mode effective rank ≤δ, with K-lift RHS carried.

For original row t put \(A_t=\operatorname{span}(1,q_v:v\in t)\) from actual normalized signed affine label values. Let R_K be rows entirely in K. For packet j, let R_j^{own} be all original rows not wholly K whose entire A_t is in U_j. Compute by exact actual readout subspace membership, preserve original row IDs. Objective
\[
 \mathcal C(T)=|R_K|+\left|\bigcup_{j\in T} R_j^{own}\right|.
\]
No double-counting. Want max C(T) subject to shared-section feasibility with residual rank≤r and δ(T)≤k. This adds a nonmonotone feasibility condition to the prior monotone acquisition, so simply retaining all compatible packets does not solve it.

## 2. Greedy splitting any bounded-deficit comparator into few exceptions and a direct family

Let T satisfy δ(T)≤k. Traverse its packets in any fixed order, maintain S of accepted packets whose complements form a direct sum. Accept a new packet if its whole d_j-dimensional space is independent modulo current span of S (rank increase d_j). Otherwise mark it an exception, put in E. At the end T=S∪E disjoint, S direct.

Exactly
\[
 |E|\le\delta(T)\le k .
\]
To see this, compare with the rank increases in the **full original traversal**, in which every earlier packet (even exceptions) belongs to prefix span. At each skipped packet, its dimension gain to current accepted-only span is strictly less than d_j. The full earlier span contains that span, so its dimension gain in the full traversal is also strictly less than d_j. Thus each skipped packet loses at least one in the sum of sequential rank deficits. This sum over all packets of T is exactly \(\sum d_j-\dim\operatorname{span}T=\delta(T)\). This argument doesn't assert that every accepted packet contributes zero deficit in full prefix; not needed. Rank-zero scopes cause no skips.

Let \(B_E=\sum_{j\in E}V_j\le V\), hence dim B_E≤2k. Let \(B_S=\sum_{j\in S}V_j\). Directness gives \(\dim B_S=\sum_{j\in S}d_j\). Therefore
\[
 \delta(T)=\delta(E)+\dim(B_E\cap B_S),\qquad
 \delta(E)=\sum_{j\in E}d_j-\dim B_E . \tag{1}
\]
This identity is exact dimension addition, and also holds for any chosen S direct, E disjoint. Allowing a few exceptions is not itself a deficit guarantee: their mutual overlap plus their intersection with S must be controlled, as next section does.

## 3. Quotient complement selection with exact bounded overlap and physical union weights

First suppose a fixed common section s on some H has been solved, all compatible packet candidates C determined, every chosen packet will lie in C. Optimize δ≤k and union coverage within C as follows.

Enumerate every exception subset E⊆C of at most k packet IDs. Compute δ(E); discard if >k. Put slack \(t=k-\delta(E)\ge0\), and let \(B_E=\sum_{j∈E}V_j\). Enumerate all vector subspaces W of B_E of dimension
\[
 w=\max(0,\dim B_E-t).
\]
(Here W denotes a complement-to-intersection subspace inside the normal space quotient V, not the mother product-quotient vector space; the two have different roles.) For every other compatible packet, project \(V_j\) into V/W. Discard it as a parity candidate if its rank drops, since then it cannot be part of a selected family independent modulo W. Among remaining eligible packets choose a maximum-weight **direct-family in V/W** using deterministic weighted linear matroid parity for rank at most two represented vector pairs (mother, including private dummies for dim1 and zero rank special case). Use exact weights
\[
 w_j(E)=\bigl|R_j^{own}\setminus\bigcup_{e\in E}R_e^{own}\bigr|. \tag{2}
\]
Add all E packets back. Row union objective for this candidate is exactly
\[
 |R_K|+\left|\bigcup_{e\in E}R_e^{own}\right|+\sum_{j\in S} w_j(E). \tag{3}
\]
Why: parity selection independent in quotient V/W implies original V_j for j∈S are direct too (each has preserved dimension and their projected columns independent; original dependence would project to dependence). Thus no non-K row can be wholly contained in two original U_j for j∈S, since their original intersection is K. After subtracting rows already covered by E, the additional owner sets in (2) are still disjoint. E may overlap internally or with S, but its coverage computed by original row-ID union and subtracted once, so (3) equals exact physical union, not an incidence weight surrogate. Rows in K counted only as R_K baseline. This is precisely why matroid parity additive weights optimize the union for fixed E,W.

**Every returned family respects δ≤k.** Let \(B_S=\sum_{j∈S}V_j\). Projected directness with preserved ranks implies B_S∩W=0, and B_S direct. Since W≤B_E, the natural quotient map on \(B_E\cap B_S\) is injective into B_E/W, giving
\[
 \dim(B_E\cap B_S)\le \dim B_E-\dim W=\min(\dim B_E,t)\le t .
\]
Equation (1) gives δ(E∪S)≤δ(E)+t=k. Check actual deficits directly as well. A dropped projected packet cannot sneak in through a rank-one dummy because its original complement dimension was checked before choosing representation. Dimension preservation and actual represented parity independence are required.

**Every comparator can be matched.** Let T⊆C with δ(T)≤k. Split by preceding greedy argument into direct S and |E|≤k, so the enumerated E occurs. Set t above. By (1), dim(B_E∩B_S)≤t. Choose a subspace W of B_E of prescribed dimension w disjoint from B_E∩B_S: take a complement of this intersection inside B_E, which has dimension dim B_E−dim intersection≥dim B_E−t if positive, then any w-dimensional subspace. If t≥dim B_E choose W=0. All fields allow this by basis extension. Then W∩B_S=0, so all packets of comparator S retain their dimensions under projection and form a direct sum in V/W. The parity maximum under weights (2) has weight ≥their sum; objective (3) hence ≥comparator's actual C(T). Combined with sound δ bound, maximizing over E,W returns exactly the optimal union among C with δ≤k.

This is an exact finite optimization for each explicit compatible bank, not an approximation. Use mother Iwata–Kobayashi deterministic fixed-GF3 weighted linear matroid parity primary theorem, with rank-two bases represented as pairs, rank-one plus private dummy, rank-zero included; even ambient and zero-cost coordinate-pair padding to parity base if required. All computations over represented GF(3) (no external independence oracle). Replays below use an explicit finite exhaustive independent-mask parity control, not a claimed implementation of the primary algorithm.

Complexity: at most s^{O(k)} exception sets from a bank of s, dim B_E≤2k, enumerate all specified W by basis rows or RREF in at most 3^{O(k²)} field operations up to polynomial factors. Actual subspaces must be enumerated as subspaces, not over arbitrary unverified quotient directions. For each subspace, exact projection, weighted parity and union weights polynomial in explicit data. Thus s^{O(k)} 3^{O(k²)} poly(input). For k=0 reduces exactly to direct-family weighted parity with E empty,W=0. No generic small k. The quadratic-in-k field-space enumeration matters: k=O(log N) gives QP field factor, not k=O(log²N) for this bound.

## 4. Combine unknown shared virtual section seed, exact union coverage and bounded physical syndrome

Now H and compatible bank unknown. Use previous general (b+1)r homogeneous kernel seed theorem with b=2. For any feasible comparator T with residual rank≤r, some subset F≤3r packet IDs spans exactly its H_T and **any** common section solution on F covers all T (proof via kernel dimension≤2r after independent residue basis, add at most2r comparator packets). This theorem does not require direct complements or adapted basis. Enumerate seeds ≤3r, solve general exact linear section constraints with seed-derived H, discard rank>r or inconsistent, choose arbitrary section on remaining candidates, compute its entire compatible bank C. For each C invoke the exact bounded-deficit union optimizer of section3. Take maximum actual union coverage over seed results.

Every produced family is compatible with its computed section of residual rank≤r, and δ≤k proven by quotient parity. Conversely an optimal comparator T of the combined problem has a seed F that covers all T regardless of chosen section completion. The inner optimizer considers a compatible bank containing T and hence can attain at least its covered union under the same δ cap. Equality gives **exact optimum of actual original row coverage** under both caps, with no supplied comparator, unknown residual H, overlapping arbitrary local scopes, and no constraint requiring all compatible packets retained. This is stronger than monotone union acquisition followed by hoping global syndrome remains small.

Time N^{O(r+k)}3^{O(k²)} for explicit polynomial-size candidate bank/chart/product data (plus polynomial parity). If bank actual-generated rank≤2 modulo given K, enumerate all one/two actual label spans, polynomial. Hence r,k=O(log N) gives deterministic QP (for fixed field GF3). For fixed r,k polynomial. If unknown K actual-generated rank O(log N), previous enumeration N^{O(k_K)} still QP; no search claim arbitrary unknown K. Do not conflate k_dependency with common K rank or shared r; explicitly separate parameters. The bound here does not cover universal k=O(log²N) QP because the E and W enumeration factors would be larger.

### Physical backend now has guaranteed raw syndrome dimension δ≤k

For selected feasible family, branch actual shared η and normalized g on K. Every existing true binary target in chart defines η=Ψs and g=λ|K for **any selected sound section** and its local functionals pass all products, so true targets survive the acquired scopes. Assign each covered original row to one containing packet or K, never twice. Enumerate each local collapsed eigenmenu and filter all actual owned rows by binarity and integer exact-one. With fixed g, local complement dimension at most two, at most nine candidate values before filtering. Global consistency uses exact kernel of \(\bigoplus V_j\to V\) from actual complement vectors; lift each kernel relation to K and use RHS g of this actual K element. Packet states contribute linear relation syndrome vectors over GF3. Reference each packet to a fixed allowed state, subtract reference shifts from RHS, optionally compress contribution-difference span to measured rank δ_eff≤δ. DP of exact attainable sums over F3^{δ_eff}, ≤3^k states guaranteed by selected-family cap, not an extra post-acquisition assumption. Passing modes yield a well-defined λ on selected span+K; extend remaining directions arbitrarily and verify actual overlapping evaluations. All retained original rows true binary by construction and checks. Clamp any nonbinary material only if all original owners paid; no retained row altered. At most P=N−covered original integer exact-one failures. Arbitrary legal trim in degree3 yields D≤2P as before.

Thus if a measured comparator of shared r≤cap, dependency δ≤k and uncovered actual row mass P<εN/2 exists in this actual-generated bank, acquired coverage loss at most P, and on every true YES some η,g branch produces legal D<εN. Exhausting all verified branches with finite menu/DP decides the YES side of that promise when these resource conditions hold; NO cannot return such a legal near word. Branch factor 3^{r+dimK−1}, total with above optimizer QP if supplied K dim O(log²N), r,k=O(logN). If measured P too large, may still test actual near word but no guarantee. No generic small r,k,P,K or general NP/QP/BPP result. Coverage optimizer now guarantees raw δ cap, not only compressed rank observed.

## 5. Fixed previous N840 controls of shared-rank and dependency-cap optimum

Use exactly the already frozen analytic canonical K4 N840 quotient/packet bank as previous union coverage replay: actual 39 normalized labels, Qdim15, pair-frequency count587, stable quotient Wdim64, verified original physical row identities, force/private canonical pins existence-safe. 571 actual nonzero-virtual rank-three two-label packet scopes (dimension two mod unit), 414 residue classes. K=unit; 156 original rows entirely K. Whole-row owner sets computed exactly as previous, union objective.

Predeclare finite comparison banks:
- first four non-singleton projective residual classes in deterministic measured order (same first12 cap for any class size>12), rank cap r=1, dependency caps k=1,2 (8 cases);
- fixed cross-class length-ten windows starting at flattened candidate offsets 0,3,5,7; each rank cap r=1,2 and dependency cap k=1,2 (16 cases).
Total24. No tuning of a favorable sub-bank after seeing results. Exhaust every retained subset for actual shared section feasibility and actual dependency deficit≤cap; compute exact union optimum. Compare to measured ≤3r seed enumeration, and within each compatible mask enumerate all exception sets≤k, all actual quotient subspaces W of prescribed rank, and exact finite maximum independent projected pair-mask choice (exhaustive direct masks as finite parity oracle, not invoking general weighted parity software). If E empty or W=0, valid cases included. Verify every incremental row weight (2) and union formula (3) exactly, projected independence, actual full-family deficit cap, and final shared section product identities. Reuse identical compatible subproblem solutions by exact masks; independently brute the full retained-subset comparator masks.

Measured all exact:
- 28,680 exhaustive retained subsets, 9,502 bounded section seeds, 3,281 enumerated exception sets, 94,940 enumerated actual projected subspace tests (with repetitions across different compatible masks and cases), 457,201 finite projected parity independence/weight comparisons, 684 final actual product checks. Exact optimum equality in all 24.
- 10/24 strictly exceed the best exact **direct** family union, and 10/24 strictly fall below unconstrained overlap optimum, so both overlap benefit and cap cost are genuinely present.
- First strict rank1 cap k=1 on actual selected class bank indices10…19: optimum added non-K union84 vs direct78 and unconstrained114. Its selected [0,4,9] with E=[0], W dimension1, actual δ1; total covered240 (K156), paid600. Legal D228 with 140 omitted-label clamps, W228, all retained original rows checked.
- Best coverage rank2 cap k=2, fixed cross window start7, selected [0,2,6,7,9], E=[7], W dimension0, δ2: added non-K union162 (direct optimum144, unconstrained168), total coverage318 of840, paid522, legal W217,D237. Thus coverage increases vs direct and respects cap but actual defect not individually minimized.

All 24 chosen section families enter verified global mode syndrome backfill: actual kernel and K-lift RHS, filtered actual local modes, branch shared η, compress differences, exact attained-sum DP. Maximum raw δ=2 and δ_eff=2, maximum DP states8, no rank cap hit, all24 legal physical outputs. Local retained row checks16,656, all passing branches directly check52,920 original physical rows. Best measured D183; no deletion needed in selected legal control words (general trim proof covers excess). Every clamped nonbinary ID has no retained owner, original physical checks recorded. **Large measured paid loss remains:** best P522/840, so no small fixed-gap pay guarantee in these finite candidate banks despite exact joint optimization. This is strict acquisition/completeness of a measured two-parameter regime, not a claim the underlying general promise has low r,k or P.

The companion standalone replay recomputes the old actual quotient, performs exhaustive finite comparison and verifies exact local products, actual physical union payments and binary legal output. Full rank/cap/states/weights emitted, no new raw or speculative source claim.
