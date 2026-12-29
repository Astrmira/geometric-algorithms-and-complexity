# A1 | Universality of the Poisson kNN two precision-scale curves for actual anisotropic scalar dithers

This bridges the homogeneous-PPP adjacency geometry to a concrete scalar quantizer. Earlier packages assumed iid uniform-ball jitter; the new high-dimension/high-degree limits in fact need only bounded position-independent marks and concentration of their **relative norms**. It covers independent subtractive uniform scalar quantization on every stored site, including unequal coordinate step widths when no coordinate dominates the total variance. It also gives a sharp high-dimensional counterexample showing equal total RMS and concentrated individual norms alone are insufficient. As before this is a synthetic *isotropic Poisson point process*, not a theorem about our actual vector corpus or its recall.

## 1. Bounded jitter family and relative norm parameter

Use the same PPP Palm source, labels preserved, R=(k/(λ v_d))^(1/d), and D=number of old k-neighbor labels replaced. Let site displacements be δ V_i, source displacement δ J. For each d the joint perturbation marks are independent of all original Poisson positions and directions; for the distributional limits assume V_i are iid, independent of J, with a common law supported in a ball of **absolute radius C** after dividing by δ, and ||J||≤C. J may be fixed zero, the same law as V, or another independent law. Assume as d→∞
||V−J|| → ρ in probability,
with a fixed deterministic ρ≥0. This is a relative norm condition; no rotational invariance or coordinate independence of the mark law is required. The point process geometry itself is isotropic.

Then for any joint sequence k,d→∞:
- at the first precision scale δ/R=a/(k sqrt(d)), fixed a≥0, actual D converges in distribution and expectation to the same local two-sided marked Poisson rank model as the previous first-scale package, but with Gaussian mark variance σ²=a²ρ² (degenerate σ=0 gives zero replacements);
- at the second precision scale δ/R=a/sqrt(d), D/k→2Φ(aρ/2)−1 in L¹.

The local model uses left PPP plus anchor0 and right PPP, all iid Gaussian marks, and counts crossings of the m-th largest inside and m-th smallest outside. Its exact tail integrals, no-change integral, small-a derivative aρ/sqrt(π) and large-a D_a/a→ρ/sqrt(2π) transfer unchanged, because they depend only on σ. No joint rate between d,k is needed.

## 2. Why the previous rigorous limits extend

Conditional on any fixed vectors V_i,J and radial positions, the original directions U_i are independent uniform sphere points. For a single direction, sqrt(d) times its projection onto a fixed vector w has the law ||w||·Z_d, with Z_d the first sphere coordinate times sqrt(d), converging to N(0,1). If finitely many relative norms ||V_i−J||→ρ in probability (union bound from the common marginal condition), then conditional characteristic functions of their relative radial projections converge to independent Gaussian with variance ρ²: conditional on all marks the projections are independent because the directions are, and the limiting product characteristic function is deterministic. The old independent radial-volume gaps and expansion of moved volumes at Δ=aR/(k sqrt(d)) therefore give exactly the finite-dimensional local mark limit. The bounded quadratic drift is O(1/k) there, as in the previous proof.

For local tail localization, the earlier sphere even-moment bound gives
E exp(t sqrt(d) Uᵀw) ≤ exp(t²||w||²/2).
Condition on all jitter marks, now ||V_i−J||≤2C. A pair's radial difference Uᵀ(V_i−J)−Wᵀ(V_j−J) is therefore subgaussian with squared parameter ≤8C² uniformly in dimension. This conditioning reverses the role of random directions and marks compared with the isotropic-ball proof; it remains valid because PPP directions are independent uniform conditional on radii and all marks. A pair inversion requires old radial gap≤4Cδ. Its normal distance Taylor correction at radii near r is ≤O(C² δ²/r), with the same uniform band argument. Thus the first-scale tail proof goes through with constants depending only on the absolute support C: on typical r^d∈[k/2,2k], the integrated small-gap intensities are O(a), joint pair tails decay integrably in the scaled gap s+v, and far centered original volume implies scaled gap→∞ as old-volume window grows. The deterministic bound D−D_loc≤2·far-inversions from the earlier local-limit proof and the exponential Γ exceptional tail give both distribution and expectation convergence. No Gaussian-coordinate assumption on V_i was introduced.

For bulk retention, the finite-k ball reduction remains:
E|D/k−(1−h_d(α,J))|≤3/sqrt(k),
h_d(α,j)=Pr(||X+α(V−j)||≤1), α=δ/R,
where X is uniform unit ball, independent of V,j. The other-site marks are independent, so marked-Poisson displacement preserves homogeneity conditional on J; overlap count conditional on J is Poisson with mean k h_d. Hence exactly the same finite-k bound. For α=a/sqrt(d), write X=rU where r=B^(1/d) and T=−ln B~Exp(1). Relative norm concentration and independent sphere U give
d[||X+α(V−J)||²−1] → −2T+2aρ Z+a²ρ²
with Z standard normal independent of T. Thus unconditional overlap probability tends to E exp[−(aρZ+a²ρ²/2)_+]=2Φ(−aρ/2).

To justify the *conditional* h_d(α,J) tending to the same constant, even if mark laws are anisotropic and vary with d, take two independent replicas of X,V given the same J. The two relative norms jointly tend to ρ by the union bound, independent directions give iid limiting normals, and their independent radii give iid Exponential variables. Hence the joint overlap probability tends to the square of 2Φ(−aρ/2). This is E[h_d²], while the single event gives E[h_d]. Consequently h_d→2Φ(−aρ/2) in L². The finite-k uniform coupling now proves the stated joint bulk L¹ convergence. No determinism/concentration of the source's own direction was needed, only of each relative norm. 

**Uniform upper extends beyond iid/displacement symmetry.** In the earlier dimension-uniform result the moved kth-label threshold argument D≤max(I,O) uses only current ranks. Reversal tails there can be replaced by the projection bound above, conditional on all marks and radial positions. It follows that with any arbitrary dependent collection of uniformly bounded marks independent of the point process, not necessarily iid or sphere symmetric, the same absolute-C upper bounds hold:
Pr(D>0) ≤ C'(C) min(1,sqrt(d) kδ/R), 
E D ≤ C'(C) min(k,sqrt(d) kδ/R).
No displacement-mapping marginal is required for these upper bounds (just fixed relative-distance changes and the order threshold). This explicitly does not encompass quantization depending on the actual positions, unless one proves a position-independent error model. Lower bounds need nondegeneracy; a common translation has D=0. The earlier all-d,k,δ two-sided order theorem was proven specifically for uniform-ball perturbations; this package transfers the *joint high-d,k limits* to diffuse scalar dithers, not a hidden universal finite-parameter lower bound for every bounded mark law.

## 3. Actual independent subtractive scalar dither and anisotropic bits

Use independent coordinate scalar quantizers on each point, with independent uniform subtractive dithers per coordinate **and per site**, including source. For the unbounded no-clipping model, quantization error at coordinate j is uniform on [−h_j/2,h_j/2], independent of the actual coordinates and of other independently dithered entries. Proof: translate the uniform fractional dither modulo a quantization bin as in the earlier scalar package. This is an actual quantizer model supplying the assumed marks, unlike assigning independent-ball noise by fiat.

Let δ be total RMS displacement:
δ² = Σ_j h_j²/12.
Write normalized coordinate variance w_j=h_j²/(12δ²), so w_j≥0, Σ_j w_j=1. The normalized V_j are independent uniform [−sqrt(3w_j),sqrt(3w_j)], thus ||V||²≤3 deterministically. Their mean squares are w_j and their fourth moments 9w_j²/5. Therefore
E||V||²=1,
Var(||V||²)=(4/5)Σ_j w_j²,
E(VᵀJ)=0, Var(VᵀJ)=Σ_j w_j²
for independent normalized source mark J with the same coordinate steps. The last covariance vanishes across coordinates by independent symmetric entries. Also Cov(||V||²,VᵀJ)=0 and the corresponding J term is zero by conditioning on V or J. Thus E||V−J||²=2 and Var(||V−J||²)=(28/5)Σ_j w_j².

If max_j w_j→0 (diffuse variance allocation, allowed anisotropic step sizes), then Σ w_j²≤max w_j→0. Consequently ||V||²,||J||²→1 and VᵀJ→0, so relative norm→sqrt(2). For source fixed J=0 it tends to 1. This exactly meets Section 1: all the sharp local-rank and bulk curves of independent ball jitter transfer with δ interpreted as total RMS displacement, even for nonuniform coordinate bits satisfying the diffuse-variance condition. Rotation of such error shapes does not affect the result for this isotropic PPP limit; this should NOT be confused with the previous comparison-aware rotation effects for a fixed structured real query index.

For equal steps h_j=h, δ=h sqrt(d/12). Thus the first and second precision scales in terms of **one coordinate quantization step** are respectively h ∼sqrt(12) R/(k d) and h∼sqrt(12) R/d, with the a-factor controlling the exact limit curves. If the source is not quantized the limits use ρ=1. These are asymptotic scale statements for iid subtractive per-site dithers, not for a deterministic shared grid, reused per-vector dither, clipped infinite PPP dataset or a prescribed finite B-bit corpus. Finite-range overflow and storage accounting are separate (the previous single-query bounded-range package treats that for its own model).

## 4. A sharp counterexample: concentrated norm and RMS are not enough

For every d take independent rank-one Rademacher marks V and J in {+e_1,−e_1} with probability 1/2 each. Each has norm exactly one and zero mean, but relative norm is 0 if marks agree, 2 otherwise, each probability 1/2 even conditional on either source sign. The relative norm does not concentrate around sqrt(2) despite its same RMS²=2. 

The high-dimensional local rank limit still exists in this case, with each mark ξ now the mixture
(1/2) δ_0 + (1/2) N(0,4a²),
independent across labels after conditioning on the source sign (the conditional law is identical for either sign). Indeed the relative-norm zero case gives exact zero radial perturbation (label and source translated identically), while length 2 case gives normal projection variance4; the same bounded-tail localization applies. Ties of shifted scores still have probability zero because the underlying Poisson volume coordinates are continuous and distinct (the anchor also cannot tie another continuous position). The earlier distribution formulas using counting measures still apply; the no-change integral can be stated in Stieltjes form for the atom rather than using a nonexistent continuous density f at zero.

At the bulk scale the conditional overlap is half perfect (relative displacement zero) and half the length-2 directional overlap. Thus as k,d→∞:
retention →1/2+Φ(−a),
replacement fraction →1/2−Φ(−a).
This differs from the diffuse-error curve 2Φ(a/sqrt(2))−1 and saturates at 1/2 as a→∞ (limit after k,d). The relative mean squared norm 2, the total RMS and the individual norms alone do not identify high-dimensional adjacency sensitivity. Fixed source J=0 instead has relative norm identically one even in this rank-one law and gives the universal fixed-source curve. This shows how source correlation and concentration of relative norm, rather than an isolated scalar noise variance, matter. Fully shared identical translation V_i=J gives relative norm zero and no changes, another excluded lower-bound scenario.

## 5. Independent exact and synthetic controls

Companion replay checks 30 rational diffuse coordinate-variance banks in d=2..1024 (equal, linear and varying weights). There are 150 exact variance identities for normalized total variance, norm² variance, dot-product variance, max weight bound, and relative squared norm variance. The four rank-one pair outcomes give exactly two relative norm²=0 and two=4. Independent seeded floating-point trials, clearly separate from proof, compare equal/linearly-weighted product cube marks and rank-one marks with the appropriate limiting overlap formulas. Four d values 8,32,128,256, three a values .5,1,2, 10,000 draws each (360,000 overlap probes), using independent product uniforms, exact scalar relative norm computation and the uniform sphere projection representation. For d=256,a=1, equal and linearly weighted cube observed retention .4843 and .4837 vs common predicted .47950, their relative norm² variances .02177 and .02927, while rank-one observed .6659 vs .65866 and relative variance about 4. Finite simulation approximations are not certified probabilities; the theorem is analytical. This establishes a concrete independent dither connection and a falsification of unconditional shape universality under RMS alone.

The result extends the two exact high-dimensional adjacency scale laws to independent scalar quantizers with diffuse coordinate variance, while pinpointing the relative-mark norm assumption and its counterexample. Actual learned data geometry, shared deterministic quantization and finite clipped corpus policies are still separate questions.
