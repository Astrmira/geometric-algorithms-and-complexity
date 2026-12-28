# Actual GF(3) full-affine-phase quadratic owner disagreement, exact Gauss profile Gram and deterministic squared-Rayleigh legal near solver

**Scope.** Native ordinary exact-one problem on a verified proper square cubic incidence inventory: (N) rows and (N) material IDs, every row consists of three distinct IDs, every ID has exactly three owners, (3 | N). An exact target is binary and has row sums one. A legal word (x∈{0,1}^N) has weight (W(x)≤ N/3); its physical parity defect is (D(x)=|{r:Σ_{i∈r}x_i=0 mod 2}|). This is the usual complement formulation of the native B2 task. An exact target has (D=0), and conversely a legal word of defect zero has all row sums one (each odd row has sum at least one, and (Σ_rΣ_{i∈r}x_i=3W≤ N)). For the fixed-gap promise, a verified legal (D<ε N) excludes the NO side where every legal word has defect at least (ε N).

This is a conditional actual solver, not NP inclusion and not a general relaxation equivalence. It does not require a factor tree, separate packet menus, or a real-nullity hypothesis. The exact polynomial degree bound is in an explicit **residue-feature bank of quadratic polynomials** on the full GF(3) affine chart. The measured availability of a negative Rayleigh direction, or a successful conditional expectation construction, is an additional condition. Positive semidefiniteness of the finite Gram test is not a NO certificate on general inputs. No new raw inventory is read here. The finite controls use predeclared small analytic cyclic inventories and an existing style of analytic 21-fold canonical cloud construction; no high-girth or generic acquisition claim.

Credit C3's GF(3) minority owner extraction/paired MaxLin3 reformulation, the earlier B4/C3/Graph common row scalar (S) and rank-one quadratic cancellation, the earlier B4/C3/C7 rational additive owner-syndrome squared Rayleigh legal trim, and exact residue/Gauss counting tools. New content is the unified entire actual affine phase and its exact rational profile Gram without a tree or independent row law. C3/C7 overlap clear; independent Graph conceptual audit PASS, in particular row identity, physical weights, exact Gauss counts, conditional positive denominator and NO PSD direction.

## 1. Whole GF(3) affine chart and exact physical quadratic risk

Let (A) be the actual incidence matrix over GF(3). Solve (Ay=1, the all-ones vector) by exact Gaussian elimination. In a nonempty chart write (y=y_0+K t), (t∈F_3^d), using an injective affine parameterization and original owner rows. Additional verified exact-target-containing affine restrictions, or separately identified existence-safe symmetry choices, are allowed if their scope is explicit. The full chart automatically contains every true binary target. Inconsistency of a target-containing chart proves exact infeasibility, not a quantitative physical gap.

Every actual row of a chart point has its entries in GF(3) summing to one. The only possible multisets are ((m,m,m+1)) for (m∈F_3): all three equal or all distinct sum to zero; two equal with third different must have difference one, because (3m=0). Put
```
 S_r(t)=Σ_{v∈r} y_v(t)^2.
```
The multiset gives (S_r=3m^2+2m+1=1-m). Thus each physical incidence ((r,v)) has a well-defined local binary owner bit
```
 b_{rv}(t)=y_v(t)+S_r(t)-1; in F_3.
```
These are literally zero or one, and exactly one is one in each row. No independent local choices or lifted state consistency is supposed: all owner bits are determined by the same phase.

For any two slots (i,j) of the row, the third readout is (1-y_i-y_j). Expanding in GF(3),
```
 S_r-1=y_i+y_j-(y_i-y_j)^2. (1)
```
Consequently the homogeneous quadratic matrix of each (S_r) has rank at most one; its polar matrix has the same rank (2 invertible). The scalar difference of any two rows therefore has homogeneous quadratic rank at most two, regardless of (d). Constants and affine terms are kept, not discarded.

For each actual material (v) with owners (r,s,u), make precisely three unordered pair comparisons, one per pair of owners. Because the common readout (y_v) cancels, a pair disagrees exactly when
```
 Q_{rs}(t)=S_r(t)-S_s(t)≠0.
```
Aggregate identical nonzero polynomials modulo nonzero scalar (the only scalars are 1 and (-1)). Preserve each physical pair multiplicity as integer weight (w_j); a zero polynomial has no contribution and an everywhere nonzero constant contributes its physical weight to (q_c). A concrete replay normalizes the first nonzero coefficient to one in the constant/linear/symmetric-matrix representation. The measured risk is exactly
```
 q(t)=q_c+Σ_{j=1}^L w_j 1[Q_j(t)≠0]. (2)
```
There is no weight loss from collisions or aliases. At each material the three owner bits are either all equal or mixed. Exactly two of its unordered pairs disagree when mixed. Thus (q(t)=2M(t)) where (M) is the number of mixed **physical materials**, and always (0≤ q≤2N). A true binary exact target has (S_r=1) for every row and (q=0). Conversely (q=0) gives unanimous local bits and therefore a true exact-one physical word. It need not be the original ternary phase (y).

For a connected inventory one can also count zero-risk phases in the full chart: given an exact word (x), every phase (y=x+m·1), (m∈F_3), produces it. Conversely unanimity gives (y_v=x_v+m_r) on each owner row with (m_r=1-S_r). A shared material makes all its owners' (m_r) equal, so connectedness makes the shift global. Thus in the full chart there are exactly three zero-risk phases per binary target. In a restricted chart this multiplicity can change.

## 2. Deterministic legal physical backfill

Take majority (x_v) of the three actual owner bits. Precisely one owner incidence differs at each mixed material and none elsewhere. Hence, for the initial majority word,
```
 F(x)=Σ_r|Σ_{v∈r}x_v-1|≤ M.
```
Moreover (3W-N=Σ_r(Σ_{v∈r}x_v-1)≤ F(x)). If (W>N/3), choose any overfull actual row and delete a selected material in it. At least one overfull row exists as long as weight is excessive. In that row (F) decreases by one, and in each of the two other owner rows the increase is at most one; so total (F) increases by at most one. The number of deletions needed is exactly (W-N/3≤ M/3); use zero deletions if already legal. Finally each even row contributes at least one to (F), and
```
 D(x_{legal})≤ F(x_{legal})≤ M+M/3=2q/3. (3)
```
The replay computes this on actual material IDs and rows. This is stronger than treating each mismatching owner pair as an independent paid row. No assumption of original chart membership for the trimmed binary word is needed: the output obligation is a legal physical word. The input chart merely generates deterministic actual owner choices. Restriction to a subchart can constrain the search but does not invalidate (3). Verify weight, actual row defects and exactness directly before any output claim.

## 3. Exact joint GF(3) quadratic profile counts

A profile bank may consist of the (L) actual scalar syndrome polynomials in (2), or any explicitly verified finite additional degree-at-most-two polynomials on the same affine parameters. Every query ((J,a)) is the exact number of phases on which (Q_j=a_j) for each (j∈J), where (a_j∈F_3). Repeated (j)'s can first be deduplicated, and incompatible repeated values give zero. The same construction applies after any fixed prefix of actual free parameters.

Let (m=|J|) and (ω^2+ω+1=0), (ω≠1). Character orthogonality gives
```
 C(J,a)=3^{-m}Σ_{λ∈F_3^m}
 ω^{-λ· a}Σ_{t∈F_3^d}
 ω^{Σ_{j∈J}λ_jQ_j(t)}. (4)
```
Write the combined quadratic with its complete symmetric matrix as (c+ℓ^Tt+t^TBt), where all arithmetic inside the exponent is GF(3). This representation is unique because 2 invertible and the polynomials have degree in each variable at most two. Congruence elimination/complete square computes the inner sum in polynomial time. In detail, choose a nonzero diagonal entry (a=B_{kk}). If no diagonal is nonzero but an off-diagonal (B_{ij}≠0) exists, use the invertible coordinate change of one basis vector (e_i↦ e_i+e_j), which gives diagonal (2B_{ij}≠0). Transform the linear term by the same change. For a diagonal pivot (a), let (b) be the off-diagonal pivot column and (u=ℓ_k); the remaining matrix, linear term and constant are
```
 B'=B_{≠k,≠k}-a^{-1}bb^T;
 ℓ'=ℓ_{≠k}-a^{-1}u b;
 c'=c-a^{-1}u^2.
```
Here (4=1) in GF(3), so the usual complete-square constant and linear coefficient take this form. The eliminated variable contributes (1+2ω^a). If remaining matrix is zero but the remaining linear term is nonzero, the sum is zero by orthogonality. If both vanish, multiply by (3^{remaining dimension}ω^{c'}). Thus the inner sum is evaluated exactly for all degeneracies; rank bounds for individual polys are not required for correctness.

Work in (Z[ω]) using integer pairs: (a+bω) times (c+dω) has coefficients ((ac-bd,ad+bc-bd)). The two possible nonzero pivots contribute ((1,2)) or ((-1,-2)). All counts are obtained by exact integer arithmetic in (4); the (ω)-coefficient of its numerator is zero and the rational coefficient is a nonnegative multiple of (3^m). Full profiles sum to (3^d). The implementation verifies these identities, and for the controls independently counts every queried joint profile by direct enumeration of the union of active free coordinates of its polynomials, multiplying by (3) for each inactive coordinate. This is not enumeration of all (3^d) points when the union is small. The polynomial time per character evaluation uses only exact finite-field linear algebra and integer numbers with bit length (O(d+m)). Any affine parameter restriction preserves degree at most two. Thus an arbitrary (m)-coordinate profile query costs (3^m poly(N,d,m)); a fixed chosen bank may cache all joint profiles. We do not infer general small rank from the small rank of single physical row differences.

## 4. Measured rational Rayleigh certificate and exact ratio conditional expectation

For degree level (h), form a feature vector (Φ_h(t)) consisting of the constant one and all selected products of residue indicators for at most (h) distinct bank coordinates. For each chosen coordinate one may omit the residue-zero indicator since it equals one minus the other two. The full such dictionary has (F=O((1+3L)^h)) entries (with extra bank indices included in (L)); redundant coordinates are harmless. Define exact integer matrices
```
 H=Σ_tΦ_h(t)Φ_h(t)^T;
 G=Σ_t q(t)Φ_h(t)Φ_h(t)^T. (5)
```
Every entry of (H) is a joint profile count in at most (2h) coordinates, and each entry of (G) is (q_c) times that count plus the weighted counts requiring a single further coordinate nonzero. Thus (4) suffices with at most (2h+1) polynomials. Compute (5) in (F^2 (1+L) · 3^{2h+1} poly(N,d,h)) exact operations. For polynomial-sized bank and (h=O(log N)), this is quasipolynomial; for fixed (h), polynomial. This is the measured resource count, not a theorem guaranteeing good (h). Gram counts have (O(N+log N)) bits. All rational elimination on explicit matrices has polynomial bit complexity in their size and integer bit length (integer minors bound denominator and numerator bits).

For a rational (θ>0), if (G-θ H) has a negative direction, find a rational vector (p) with exact
```
 p^T(G-θ H)p<0. (6)
```
For example congruence eliminate positive diagonal pivots, tracking the basis change; a negative diagonal gives a witness, and a zero-diagonal block with a nonzero off-diagonal has a two-term negative direction. If all remaining entries are zero, the tested matrix is positive semidefinite. Each step is exact rational linear algebra. Any negative direction has (E=p^THp>0): if (E=0), the feature function (P(t)=p^TΦ_h(t)) vanishes at every phase and also (p^TGp=0). Hence its squared-law risk ratio (R=(p^TGp)/(p^THp)) satisfies (R<θ).

Fix an ordered list of free coordinates (or verified bounded-size blocks of them). On every current nonempty affine prefix compute conditional unnormalized moment matrices by (4), and the corresponding (E,C=p^THp,p^TGp) with **the same fixed coefficients**. Each child partitions the parent, so parent (E,C) are exact sums of child denominators and numerators. Denominators are sums of squares, nonnegative, and a zero denominator also has zero numerator. At least one child is positive; choose the positive child of minimum quotient by exact cross multiplication. Its quotient cannot exceed the parent quotient, which is a weighted average of the positive child quotients. At a complete assignment, the positive denominator forces (P(t)≠0); its quotient is exactly (q(t)). Construct (3), so if (θ=3ε N/2), (6) produces a legal (D<ε N). The algorithm and all output checks are deterministic. An arbitrary positive-denominator initial (P) may also be used as a heuristic; its final actual risk is no greater than its initial ratio, and can be strictly better. Do not infer failure of CE when the matrix is PSD, or infer success from PSD.

In the fixed-gap NO promise all phases, by (3), must have (q(t)≥3ε N/2). Therefore every term in the Gram quadratic form is nonnegative and (G-(3ε N/2)H) is PSD. This is a one-sided necessary condition for NO, not a sufficient one. If the Gram is PSD but CE finds a verified legal small defect, the direct physical result is valid nevertheless. In a YES chart a true phase has zero risk, but a low-degree feature function need not concentrate enough near it, and this theorem does not give even a generic small threshold Rayleigh ratio. No claim of RP/BPP inclusion.

A replay-only speedup is valid when the **actual remaining polynomial supports** split after some assigned coordinates. Compute the connected components of the interaction graph of residual coordinate supports, and verify each polynomial has its entire active support in one component. Unused free coordinates are independent factors. For level one the chosen (P) is additive across components (plus a constant), and so is (q). For independent component phase sets, use the six exact unnormalized sums
```
 (n,v,v_2,w,u,z)=Σ (1,P,P^2,q,qP,qP^2).
```
For two disjoint sets the combined values are
```
(nn',vn'+nv',v_2n'+2vv'+nv'_2,
 wn'+nw',un'+wv'+vw'+nu',
 zn'+2uv'+wv'_2+v_2w'+2vu'+nz').
```
This follows by direct expansion of ((P+P')^2(q+q')). Each local tuple is obtainable from the exact local Gram (5) and the constant component tuple. The measured residual components allow small independent active-coordinate verification. The initial whole Gram is computed globally, not assumed to factor. A large remaining component merely loses this optional speedup. It does not affect the abstract profile-count algorithm.

## 5. Fixed analytic actual controls and replay

The standalone companion uses only the following fixed proper cyclic inventories and the analytic cloud (no raw files, external sources, or tuning). Rows of cyclic (N) with listed offsets are their translates modulo (N). It verifies each actual material has degree three and every row has three distinct IDs and rows are distinct. Cases: (N=6), offsets (0,1,2); (N=6), offsets (0,1,3); (N=9), offsets (0,1,5). These were fixed before this run from the earlier owner-Rayleigh controls.

The analytic cloud starts with the three logical rows ({F,a,b},{F,a,c},{F,b,c}). Give each logical occurrence three distinct material clones, one per payload replica. For each logical variable of occurrence degree (e), partition its (3e) clones into (e) groups on each of two shores: on the first shore triples of consecutively listed clones; on the other shore one slot from triple (i) and its other two slots from triple (i+1 mod  e). The bipartite graph of these groups and clone-edge IDs is connected (including (e=2,3)); parallel clone edges are different physical IDs. For each group, create two private materials (p,q) and three owner rows ({v,p,q}), one for each of its distinct clone IDs (v). Each clone appears in two group-owner rows and one payload row, each private in three group rows. There are 27 clones, 18 groups, 36 private IDs, 9 payload rows plus 54 group rows, total (N=63). All rows proper/distinct and inventory connected. This is a short-girth analytic canonical control, not a new high-girth raw acquisition.

In the full affine GF(3) chart the group equations force all clones of each logical variable equal by connectivity; each private pair has Σ (1-y_v), leaving one independent private coordinate per group. Logical equations force (a=b=c=t), (F=1-2t=1+t) over GF(3), giving full (d=19), by exact algebra and independently Gaussian solved in replay. Binary logical targets have only (t=0,F=1). Each group of a zero logical variable has two private exact responses, and a group of (F=1) has one. There are twelve zero-variable groups and six (F) groups. Therefore full physical binary exact count (2^{12}) and full zero-risk phase count (3·2^{12}) (analytical, not a brute full (3^{19}) phase scan). Pinning every private (p=0) is **existence-safe** for each logical target, not target-set preserving; for (t=0) choose (q=1-y_v). This separately declared chart has (d=1). Finally fully pin this known canonical logical solution as a (d=0) sanity control; that is not a solver result.

The six cases compute exact (h=1) Gram with feature basis ((1,1[Q_1=1],1[Q_1=2],…)), and test the predeclared threshold (θ=N/3) (equivalent to (ε=2/9) for the sufficient rule (3)). For each case the tested (h=0) law is (P=1); the fixed (h=1) tilt is (P=2N+1-q), a strictly positive function, a linear combination of the explicit residue indicators and constant. Where a nontrivial negative direction is found, also perform CE with its exact scaled rational vector. This is fixed before seeing Gram results. The full (d=19) CE first conditions the two last actual free coordinates of the deterministic RREF solver together (nine children), then the others in order. This is a declared measured acceleration matching the two shared coordinate supports of the constructed chart; after the first split every residual component actually has size at most six. The replay checks exact partition of parent moment weights, then the original physical rows at every returned final word. For all smaller charts, also brute every complete ternary phase and compare the full direct Gram and actual original-row checks. In the full chart all queried joint profiles are independently verified by enumeration only of their active coordinate union, including all 7,807 joint requests and 198,559 profile cells. No complete (3^{19}) phase enumeration.

| Control | d | actual nonconstant polys (total weight) | constant q | uniform q mean | exact threshold PSD? | h0 / h1 fixed CE final q,D |
|---|---:|---:|---:|---:|---|---|
| cyclic 6 (012) | 2 | 0 (0) | 0 | 0 | no | 0,0 / 0,0 |
| cyclic 6 (013) | 1 | 0 (0) | 12 | 12 | yes | 12,6 / 12,6 |
| cyclic 9 (015) | 2 | 0 (0) | 0 | 0 | no | 0,0 / 0,0 |
| force 63 full | 19 | 36 (81) | 0 | 36 | **yes** | **0,0 / 0,0** |
| force 63 p=0 | 1 | 2 (54) | 0 | 24 | no | 0,0 / 0,0 |
| force 63 all canonical pins | 0 | 0 (0) | 0 | 0 | no | 0,0 / 0,0 |

The full force chart has (H_{00}=1,162,261,467=3^{19}), (G_{00}=41,841,412,812). Its exact rational test (G-21H) is PSD by congruence, despite the true exact words. This is an actual finite control of the strict one-sided nature of the threshold. The fixed (h=1) tilt has initial ratio (336,711,279,475,116/9,690,806,971,683), approximately 34.74543, and (h=0) ratio 36. **Both full-chart CE runs reach zero actual owner risk and legal (W=21,D=0), all 63 rows exact**, without a known-target pin or negative-direction certificate. This is a useful constructive example, not a guarantee for arbitrary charts. Their conditional exact local verification used 14,163 requests, 274,665 profile cells per run, with all partitions/agreement checked. Full selected phase has all zero actual free coordinates except index 17 equal one (zero-based RREF coordinate index).

Private-pinned force chart has exact phase histogram (q=0,18,54) one each, and (h=1) negative direction integer vector ((-10,3,0,0,0)) in the replay's measured normalized dictionary, exact ratio (196/11<21). The fixed tilt ratio is (501624/33339), and all three (h=0,) fixed tilt and threshold-negative CE reach (W=21,D=0), all 63 rows. Full canonical pinned sanity has (q=0). Tiny original direct check counts 54,18,81,189,63 physical rows over all ternary phases for the five small charts; full force chart checked by the profile-specific oracle and each final physical word. The cyclic (013) failure is honestly retained (all 3 chart phases (q=12)); the particular CE output has (W=0,D=6), not a claim that all legal words have defect six. Full force (21)-threshold PSD is likewise retained, not retuned after seeing successful final words.

The exact standalone replay emits all integer moments used in initial tested laws as numerator/denominator, rational congruence directions, selected free phases, original legal reconstruction sizes, independent profile counts and conditional partition counts. The companion result is frozen. This verifies a conditional polynomial fixed-degree actual affine-phase solver and an explicit useful constructive example. No assertion of a universal low-degree squared risk law, universal QP solver, or NP⊆BPP.

