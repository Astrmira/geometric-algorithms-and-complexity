# Adaptive true-target-safe zero-risk quadratic conditioning: measured variance decrement and exact conditional Gauss legal backend

Mother proof: B4/C3/C7 actual full GF(3) affine phase row scalar quadratic owner disagreement / exact joint Gauss residue-profile rational squared Rayleigh, same date. This addendum changes the acquisition law, not physical decoding. It does not require a negative direction of a feature Gram, a supplied low-rank bank, independent owner packets, or enumeration of which actual constraints to impose. All steps are deterministic exact and only conditional on measured variance progress. No generic quasipolynomial guarantee. No raw data is used. Prior overlap checked with the earlier owner-risk Rayleigh and common scalar rank cancellation; this is a distinct monotone zero-event conditioning rule.

## 1. Actual risk and conditioning state

On a verified proper square cubic actual inventory, solve the full target-containing affine GF(3) chart Ay=1. Every row is a permutation of (m,m,m+1); putting S_r=sum of its squared ternary readouts gives S_r=1−m. Its local actual incidence bits are b_rv=y_v+S_r−1 (mod 3), exactly onehot. Actual unordered owner pairs at a material disagree iff their row scalar difference Q_j=S_r−S_s is nonzero. Deduplicate exact polynomial equality up to sign, carry every physical pair multiplicity w_j, and put constant nonzero pair cost q_c separately. Each Q_j is an explicit quadratic (homogeneous polar rank at most two, mother row identity). All objective weights are integers.
\[
 q(t)=q_c+\sum_{j=1}^L w_j\,{\bf1}[Q_j(t)\ne0],
 \qquad W_0=\sum_j w_j\le3N.
\]
At each mixed physical material exactly two unordered owner comparisons disagree, so q=2M≤2N. Actual majority followed by deletion in overfull actual rows gives legal physical D≤2q/3, as proved in the mother. Every exact binary target has q=0. Conversely q=0 gives a true exact binary physical word. If using a verified target-containing subchart, all targets in it still have q=0; separately declared existence-safe pins may reduce the set of words but preserve at least one if a target exists.

A current nonlinear phase set is
\[
 \mathcal T(J)=\{t: Q_j(t)=0\ (j\in J)\}.
\]
Start at J empty and subsequently add only actual scalar-zero conditions. Every exact target in the original chart survives **all** such conditions, in contrast to free-coordinate conditioning on an arbitrarily chosen branch. These sets need not be affine. Calculate their exact cardinalities via the mother Gauss/character formula for all-zero joint profiles (not by replacing nonlinear constraints by their affine hull).

## 2. Weighted zero-event mixture and exact variance decrement

Suppose C=|\mathcal T(J)|>0 and use the uniform law on that set. Let μ=E[q] and σ²=Var(q), and for each still available polynomial define E_j={Q_j=0}, C_j=|\mathcal T(J)∩E_j|. For any positive C_j, let μ_j=E[q | E_j]. Including already imposed conditions in the sums is harmless. Their event is certain and yields μ_j=μ.

For each t, put g(t)=sum_j w_j 1_{E_j}(t)=W_0+q_c−q(t), the actual total good-event weight. If \bar g=W_0+q_c−μ>0, the mixture of the conditioned uniform laws with nonnegative mixture weights w_j Pr(E_j)/\bar g has density g(t)/\bar g relative to the current uniform law. Zero-mass events get weight zero. Thus its expected risk is precisely
\[
 \frac{E[qg]}{\bar g}=
 \frac{(W_0+q_c)\mu-E[q^2]}{W_0+q_c-\mu}
 =\mu-\frac{\sigma^2}{W_0+q_c-\mu}. \tag{1}
\]
Some positive-mass event has conditional mean no larger than (1); choose the minimum exactly by integer cross multiplication. If σ²>0 the improvement is strict, and the selected zero event was not already certain. This gives monotone acquisition of distinct actual scalar constraints with no enumeration of sets of constraints.

If an event has zero mass, then no exact target can lie in the current phase set (all exact targets must satisfy every Q_j=0). Since preceding selections preserve all exact targets, in a target-containing full chart that is an **exact infeasibility** certificate. An empty current phase set likewise excludes exact targets in that scope. A fixed positive q_c gives exact infeasibility directly. If risk is a positive constant on the nonempty current set (σ²=0, μ>0), it also excludes exact targets. None of these implies quantitatively fixed-gap NO on arbitrary legal words. If \bar g=0 then all positive-weight zero events are impossible; either no active events and constant risk, or no exact target. A zero-risk set immediately yields a true exact word. More generally, if μ already lies below the desired threshold, simply use section 3. In a true YES and target-containing scope an exact target ensures all chosen and candidate zero events are nonempty, q_c=0, and a positive mean cannot be constant. This proof does not require knowing which target survives.

The exact variance decrement requires only two further coordinates beyond J. Let A=W_0+q_c, C=C(J), B_j=C(J∪{j}), B_ij=C(J∪{i,j}), all computed as joint zero-profile counts. Then
\[
 U=\sum_j w_jB_j,\quad V=\sum_{i,j}w_iw_jB_{ij}.
\]
The unnormalized current first and second moments and every candidate mean numerator are
\[
 S_1=AC-U,\quad S_2=A^2C-2AU+V,\quad
 S_{1,j}=AB_j-\sum_iw_i B_{ij}.
\]
Thus μ=S_1/C, σ²=(CS_2-S_1²)/C², μ_j=S_{1,j}/B_j when B_j>0. The mixture's denominator and numerator (before dividing by C) are U and AU−V. Indeed \(\sum_jw_jB_j=U\) and \(\sum_jw_jS_{1,j}=AU-V\). The exact integer identity
\[
 S_1U-C(AU-V)=CS_2-S_1^2
\]
verifies (1) without any floating point. In particular, if b is selected with B_b>0 then
\[
 (S_1 B_b-C S_{1,b})U\ \ge\ (CS_2-S_1^2)B_b. \tag{2}
\]
Replay verifies all these quantities, nonnegative variance, and each selected strict inequality.

### Measured complexity and progress guarantee

For a chosen prefix of k actual zeros, count all above profiles via GF(3) Gauss formula for at most k+2 quadratic polynomials. Each exact count takes 3^{k+2} poly(N) operations: sum complete-square/radical-aware Gauss characters in Z[ω] as in mother, with exact integer counts. There are O((1+L)^2) such calls per stage; no N^k search. Repeated constraint indices can be deduplicated. Since all queried values are zero, exact linear coefficient-basis reduction of the queried polynomials is also safe: their common zero equations and those of any spanning basis have exactly the same support.

Suppose a prescribed measured lower bound σ²≥ν N² holds on all actually visited nonempty stages while μ≥θ, until threshold or exact-only obstruction. This is an additional condition, never inferred from ambient nullity. Since g≤W_0≤3N, (1) drops mean by at least ν N/3 on each productive stage. Starting at μ≤2N, there can be at most ceil(6/ν)+1 such stages before μ<θ (or an earlier stopping obstruction). More generally the measured variance sequence itself yields a telescoping decrement via (1). If the number of acquisitions is k=O(log² N), the exact profile-count running time is quasipolynomial; if k=O(log N), polynomial (all other explicit input sizes polynomial). For constant ν the threshold guarantee is polynomial, but no universal variance lower bound is shown. The replay has a predeclared cap six, and reports its actual failure to reach threshold rather than changing the cap.

## 3. Exact actual conditional expectation after acquisition

If μ<θ=3εN/2, use the final selected actual zero constraints as part of every subsequent conditional profile query. Partition the current phase set by values of an ordinary free GF(3) coordinate, or a fixed bounded-size block. For each child, restrict the original polynomials by these actual coordinate assignments; they remain degree at most two. Use the same Gauss count and first-moment formula on the restricted chart. Counts and risk sums split additively. Choose a positive-count child of minimum risk quotient, as in ordinary conditional expectation. At least one child is positive, and its risk quotient is no greater than the parent. Continue to a complete phase. The resulting phase satisfies every acquired zero constraint and actual q≤the starting mean. Then deterministic actual majority and targeted overfull-row deletion give legal D≤2q/3<εN. Verification of all actual owner and final physical rows is mandatory.

The same independent conditional expectation procedure may be tried even if acquisition hits its cap before threshold. If the final directly verified D is below the promise threshold, that actual word is a valid positive result. If not, report failure/UNKNOWN; absence of a small-risk returned word proves no generic lower bound. If an exact-only obstruction was found, it remains an exact-only statement (unless the actual promise supplies additional context, and without pretending a physical fixed gap was measured).

A measured exact acceleration is used in the control: sum over all values of a small set of shared free coordinates (not choose/fix a favored value in the zero-profile search), then for each such assignment find the connected components of the actual residual polynomial-coordinate support graph. Verify every residual nonconstant polynomial lives wholly in one component. All selected zero conditions then factor over disjoint coordinate sets. Multiply local exact counts (including all inactive coordinate choices) and sum over the shared assignments. A constant nonzero residual selected equation makes that shared cell's count zero. This is straightforward finite Cartesian factorization; no general small component theorem. The same acceleration applies after subsequent fixed free-coordinate prefixes, summing only shared values still free. Each local count uses the exact zero Gauss sum and is independently checked against local exhaustive phase evaluation in the analytic replay. This is not enumeration of the full affine chart.

## 4. Fixed replay: target-safe variance progress, honest cap failure, and actual legal backfill

Same predeclared analytic cyclic N6 offsets (0,1,2), N6 offsets (0,1,3), N9 offsets (0,1,5), and N63 force-one cloud as the mother. The latter consists of nine payload rows (three copies per logical row {F,a,b},{F,a,c},{F,b,c}), with clone groups joined by two cyclic bipartite shores, unique clone IDs and 18 private pairs, giving 27 clones+36 private IDs and 63 actual rows/materials. The full GF(3) affine chart is mechanically obtained by Gaussian elimination (d=19); no target pin in that mode. Separate existence-safe all-private-p=0 chart d=1 and all canonical true pins sanity chart d=0 are also as predeclared in mother, explicitly not preserving all possible private responses. The shared-coordinate split uses the two last free-coordinate indices in the d19 chart, exactly as in mother; **all nine cells summed**, not pinned. All physical row ownership/degree, polynomial normalization and physical legal backfill checked. Fixed threshold θ=N/3 and maximum six selected actual zero conditions, fixed before the replay. In the threshold-failure case also perform separate conditioned CE with the same fixed free-coordinate order as mother.

The whole d19 law has 1,162,261,467=3^19 chart phases, measured nonconstant syndrome dictionary 36, physical weight 81, fixed constant cost zero. The exact acquisition record is:

| Acquired zeros k | Current exact count C | Sum q | Current mean | Variance (decimal display only) | Next selected polynomial index |
|---:|---:|---:|---:|---:|---:|
|0|1162261467|41841412812|36|56.8889|12|
|1|645700815|22097316780|34.222222|56.9679|24|
|2|358722675|11613048732|32.373333|57.6898|5|
|3|243931419|7327508508|30.039216|48.6637|14|
|4|135517455|3829918140|28.261438|48.7427|34|
|5|75287475|1988534124|26.412549|49.4645|8|
|6|51195483|1232706924|24.078431|40.4385|stop cap|

The chosen six conditions are actual scalar comparisons, no word oracle, exact q decrease and inequality (2) checked each step. The threshold is 21, and **the cap of six does not achieve the mean target**. Retain this measured failure. The exact count oracle made 4,958 requests, 1,211 whole-profile cache hits, 2,430 local all-zero Gauss calls, independently checked against 638,118 local phase cells, maximum residual component six and maximum queried local profile length five. Every exact count retains all nine shared assignments during acquisition. No tuning after the mean failure.

The subsequent conditional CE on the same six constraints verifies each parent mass/risk sum partition, uses 2,220 requests, 988 local exact Gauss calls checked against 129,942 local cells, reaches q=0 and actual legal W=21,D=0 with all 63 rows exact. The returned actual free phase is the same as mother's unconditioned h0 and fixed tilt CE (all free coordinates zero except index 17 equal one, zero-based). Consequently this is not a strict improvement over that earlier constructive control. The novelty is the mechanically acquired six target-safe nonlinear conditions with exact variance progress, not a claim that conditioning is required on this easy analytic instance.

The private-pinned d1 mode has initial mean 24 and variance 504; one selected polynomial (index 0) reduces mean to zero and certifies the threshold, then exact CE yields W=21,D=0. The earlier unconditioned h0 and fixed tilt both also found exact. The d0 canonical sanity threshold is immediate. Cyclic N6 (012) and N9 (015) have initial zero risk and exact legal words, as before. Cyclic N6 (013) has constant q=12 and no exact target in its full GF(3) chart; retain the explicit exact-only obstruction and separate CE output W=0,D=6, not an arbitrary physical gap claim.

The companion replay emits exact integer moments, candidate choice and conditional mean, variance numerator, mixture weights, counts, all threshold/cap statuses and final physical checks. All finite controls predeclared analytic inputs, not new raw stocks. This is a new measured profile-acquisition backend, not a general theory of variance or NP/QP/BPP. 
