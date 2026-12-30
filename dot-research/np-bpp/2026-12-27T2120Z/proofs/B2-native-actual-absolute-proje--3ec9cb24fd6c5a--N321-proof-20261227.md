# Absolute-projector cut and automatic one-third balance: full-spectrum near acquisition (2026-12-27)

Companion to the actual multiplier/projector Rayleigh theorem. Here the weighted graph's ordinary cut expansion, not a kernel vector or a known target, directly controls the physical near word. Any sufficiently low-ratio cut is automatically approximately one-third balanced by integer actual row counts. A full-space Fiedler sweep gives a mechanical certificate with no real-kernel Rayleigh restriction; an explicit fixed N321 near control strictly improves the raw kernel-spectral threshold word. No generic low-conductance assertion, no new hard-stock sampling, and no fixed-gap solver follows.

## 1. An actual cut's near count and forced balance

As before A is the physical N-row N-variable proper cubic inventory, N divisible by 3, K=ker_R A, U=span(1,K), P its rational orthogonal projector. Form the symmetric weighted graph w_ij=|P_ij| for i≠j, and write c(S)=sum_{i∈S,j∉S}w_ij, Δ=max_i sum_{j≠i}w_ij. For any cut choose its smaller shore S, W=|S|≤N/2, nonempty. Let x=1_S be the actual binary word and k_r=sum_{v in r}x_v its integer true row counts, with mean μ=3W/N. Because P1=1,
```
[(I−P)x]_i = sum_j P_ij(x_i−x_j),
||(I−P)x||_1 <= 2 c(S).
```
The first equality is entrywise; absolute sum uses only cross edges. P x lies in U and has sum W by self-adjointness, so A P x=μ 1. Consequently the actual count discrepancy
```
E=sum_r |k_r−μ| = ||A(I−P)x||_1 <= 6 c(S).
```
A related exact identity is ||(I−P)x||²=x^T(I−P)x=sum_cross P_ij, the SIGNED cut weight, always nonnegative because P is an orthogonal projector. The absolute graph upper bound may discard crucial cancellations and is not necessary.

Now actual integer counts force useful volume. If W≤N/6 then μ≤1/2. For every nonnegative integer k, |k−μ|≥μ+(1−2μ)k (equality at k=0 or 1). Summing over true rows gives E≥2N μ(1−μ)≥N μ=3W, hence c(S)/W≥1/2. Therefore ANY measured cut with c(S)/W<1/2 has W>N/6 automatically. It then has μ∈(1/2,3/2], and the distance to the nearest integer is |μ−1| (including the upper tie). Every actual true integer k_r has |k_r−μ|≥|μ−1|, so
```
|3W−N| = N|μ−1| <= E <= 6 c(S).
```
This proves the balance property without prescribing volume to a cut solver or assuming unknown target assignments. Its actual count-one defect is
```
B(x)=#{r:k_r≠1} <= sum_r |k_r−1| <= E+N|μ−1| <= 12 c(S).
```
Legalize to W'=N/3 by adding or deleting exactly |W−N/3|≤2c(S) actual variables. Each touches three physical rows, so B(x')≤18c(S), and actual parity residual D(x')=#{r:k_r(x') even}≤B(x'). In particular if the cut ratio is ρ<1/2 then D/N≤18 c(S)/N≤9ρ. Actual verification may improve these bounds even when ρ≥1/2: the condition is sufficient, not necessary.

The same algebra applies to any rational projection onto U acting as identity there and satisfying both row and column sums 1, using symmetrized weights (|P_ij|+|P_ji|)/2. The orthogonal P is the default mechanical choice. The proof does not assume its weighted graph has geometry inherited from the physical incidence graph.

## 2. Full weighted Fiedler sweep, exact mechanical acquisition

Let L be the nonnegative weighted graph Laplacian of w. If its support is disconnected, the multiplier-component theorem gives exact acquisition. Otherwise its least nonzero Rayleigh quotient is λ_2 on the full space 1^perp, with no K restriction. For any nonzero rational f in that space with actual Rayleigh λ=f^T L f/||f||², choose a median m of its coordinate values. Let g_+=max(f−m,0), g_−=max(m−f,0). Both supports have size at most N/2; one may be zero. For each weighted edge, the sum of squared positive and negative part differences does not exceed the original squared difference. Also ||g_+||²+||g_−||²=||f−m||²≥||f||² since f is centered. Therefore some nonzero g among these two has Rayleigh at most λ.

Take the actual squared level sweep S_t={i:g_i²>t}, nonempty when appropriate. The simple exact coarea identities are
```
integral |S_t| dt = ||g||²,
integral c(S_t) dt = sum_{i<j} w_ij |g_i²−g_j²|.
```
On the second sum Cauchy and weighted degree give
```
sum w_ij |g_i−g_j|(g_i+g_j)
 <= sqrt(g^T L g) sqrt(sum w_ij (g_i+g_j)²)
 <= sqrt(g^T L g) sqrt(2Δ ||g||²).
```
Thus some threshold with |S_t|≤N/2 has c(S_t)/|S_t|≤sqrt(2Δ λ). Sorting true squared coordinate levels and checking every distinct nonempty sweep prefix mechanically finds such a cut; check both signs if desired. This is the standard spectral Cheeger sweep adapted to uniform vertex measure and weighted absolute projector graph. The new ingredient is the previous actual integer row-count balance, not the generic Cheeger inequality itself.

Compute an actual rational near-minimal f on 1^perp using the exact generalized-eigen bisection and rational negative witness method in the prior projector note, so λ≤λ_2+ξ for any prescribed rational tolerance. Δ, cut weights, ratios, and all subsequent actual binary counts are then rational and exactly verifiable. If measured sqrt(2Δ λ)<1/2, the chosen cut guarantees legal parity
```
D/N <= min(1,9 sqrt(2Δ λ)).
```
One can simply use the best actual measured cut ratio instead of the spectral bound. Runtime is polynomial in physical input and tolerance bit length. This is distinct from minimizing the Rayleigh quotient over K then performing real two-tail thresholds; it may find a cut whose indicator is not in U but is close enough for the integer arithmetic. It makes no assertion that λ_2 or Δ is favorable for arbitrary YES or NO.

## 3. Existing N321 actual near carrier: strict comparison, no new stock

Use precisely the earlier t=100 offset-cycle dipole/Fano carrier, N=321, with its actual rational projector
```
P=11^T/N+a0a0^T/M+sum_unaffected_j (e_pj−e_qj)(e_pj−e_qj)^T/2,
M=303/2.
```
The four true variable groups have sizes O=100 owners of a0-value1, R=194 unaffected pair vertices of value−1/2, E=3 affected p variables of value−1, Z=24 all other zero variables. All cross-group edge weights are w_{ij}=|1/N+a_i a_j/M|. Within the regular group there is a special pair-edge adjustment, but equal group constants eliminate these internal edges.

The subspace of four group-constant vectors is L-invariant by constant cross weights, and its orthogonal complement splits into the within-group zero-sum subspaces. For O such a subspace has Rayleigh at least 100(1/N+1/M)>0.6 from internal O edges; for R all within-group weights are at least 1/N+1/(4M) (the special pair absolute weight is larger) and hence Rayleigh at least 194(1/N+1/(4M))>0.6. For E, external interaction with the R group alone gives at least 194/N>0.6, and Z has all off-diagonal weights 1/N, giving eigenvalue 1 on its zero-sum vectors. These assertions follow from the complete-graph identity on centered group vectors and the constant cross-weight totals; no bound on a numerical eigensolver is presumed.

For a full-space eigenvector with eigenvalue λ≠0, orthogonality to 1 implies zero weighted mean over the four groups. For λ≠1 the Z coordinate is zero since its full row action is value minus global mean. Eliminate E via e=−(100 o+194 r)/3. The exact two-dimensional operator on remaining actual constant values (o,r) is
```
[ 15227/32421      194/303 ]
[   200/321      44000/32421 ].
```
Its trace is 59227/32421 and determinant 83558800/350373747. Its characteristic polynomial changes sign from positive to negative on rational endpoints .14150 and .14152, as obtained by direct exact rational substitution; its other root exceeds 1.68 by the trace. The four-group alternatives are zero and eigenvalue 1, so the smaller positive root is the full graph Fiedler eigenvalue (all other within-group directions have Rayleigh>0.6). Numerically λ_2≈.1415086984, but the interval is exact. Normalize o=−1; r=(15227/32421−λ)/(194/303) lies between .51250 and .51255, and e=(100−194r)/3 lies strictly between zero and r. Thus the actual strict eigenvalue-group order is
```
O < Z < E < R.
```
Because R has 194>N/2 coordinates it is the median group. The nonzero median-part sweep tests exactly the lower prefixes O, O+Z, O+Z+E (all smaller shores). Their exact cut masses and sizes are
```
W=100: c=130900/10807
W=124: c=209276/10807
W=127: c=235904/10807.
```
The ratios strictly increase by rational comparison, so the full-projector cut procedure chooses the true owner group O alone. Its ratio is 1309/10807≈.1211252<1/2, meeting the mechanical condition. Every actual core row is exact: owner selected, all dipole and exchanged Fano variables absent. All 21 Fano rows are allzero. Hence actual W=100, B=21 before trim, strictly better than the previous true kernel-spectral two-tail word W=103,B=30. Legal weight is 107; adding seven absent variables changes at most 21 physical rows, yielding B≤42,D≤42. The stock is NO from the previous independent Fano single-slot obstruction. This is a strict raw adaptive-method comparison on the same fixed actual stock, not a new seed or a fixed-gap claim.

The general t family has the same quantitative small-cut structure: choosing O gives c≤14 (O/R at most4, O/E at most2, O/Z at most8), W=t. The full weighted Fiedler value therefore λ_2≤c N/[W(N−W)]=O(1/t), by evaluating the centered indicator. Weighted degree Δ is uniformly bounded, for example each group has at most a constant row absolute mass from 1/N+a0_i a0_j/M plus one antisymmetric pair projector, giving Δ≤1+N/M+1≤5 for t≥27. Thus the full spectral sweep automatically certifies ratio O(t^−1/2) even without proving the exact eigen order for all t; the previous exact kernel procedure attains the stronger O(1) total defect on this easy family. For the fixed t100, the actual ratio from the exact quotient is sharper than generic Cheeger upper.

## 4. Existing N9 exact control

Use the prior actual unique-exact N9 inventory and projector formula P_ij=(14+7 r_i r_j+9 h_i h_j)/126. The absolute graph has three natural constant groups: O={a,b}, C={c}, U={d,e,f,g,h,i}. Its cross weights are O–C 1/3, O–U 1/7, C–U 0. Within O the edge weight is 1/21; within each U triplet 5/21, across U triplets 2/21. The within-O difference and within-triplet centered directions have eigenvalue 9/7; the difference between the two U triplet constants and zero on O,C has eigenvalue 6/7. The three remaining group-constant directions have eigenvalue zero and positive roots (15±sqrt(57))/14, from trace 15/7 and product 6/7 of the group quotient. The smaller root is <6/7 and hence the full-space Fiedler eigenvalue. On that direction, normalizing the O value negative, the C coordinate is more negative (its row equation λ c=(2/3)(c−o), λ<2/3), and the U value is positive (λ u=(2/7)(u−o), λ>2/7). The U group is the median group. The sweep tests C then C+O; their cut ratios are 2/3 and (12/7)/3=4/7. The best sweep cut is the actual exact selected owner group, but 4/7>1/2 so the sufficient balance criterion is vacuous. The actual physical verification finds legal W=3,B=D=0. This is a finite exact success, not justification of a universal bound. It contrasts with the nonexact maxima of the preceding BP projected cubic.

## 5. Scope

Both full-space and kernel-restricted spectral routes are mechanical and actual-rule preserving. Their upper guarantees depend on their own measured quantities; neither guarantees favorable spectral structure for hard native reductions. The t100 control is the already fixed explicit dipole/Fano inventory, with no stock/parameter search, and the N9 control is the previously fixed unique-exact instance. We do not claim a general low conductance of the projector graph, a new sparsest-cut approximation theorem, or NP inclusion.
