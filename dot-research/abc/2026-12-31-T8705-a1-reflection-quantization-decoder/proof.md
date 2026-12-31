# A1: quantized reflection-graph reconstruction with score certificates and anisotropic bit allocation

## Scope and prior mathematics

Take any finite graph of labelled, distinct, normalized vectors p_i∈S^{d−1}, d≥2. It can be a candidate ANN graph, not necessarily the full hull graph. Each component has at least one **exact stored anchor**. An oriented stored edge e=i→j carries its unit secant normal n_e=(p_i−p_j)/||p_i−p_j||, or a quantized direction m_e determining the Householder reflection R_{m_e}. The reflection is insensitive to changing the sign of its normal. This is an alternative graph coding model; it is not a modification of the user's production database.

The exact reflection geometry is known from Manecke–Sanyal, [Inscribable fans I](https://arxiv.org/abs/2012.07724), Mathematika 2024, especially sections 2 and 6 (rederived for A1 in the prior holonomy packet). The connection-Laplacian and relative-measurement least-squares mechanisms are established tools; see Singer–Wu, [Vector Diffusion Maps and the Connection Laplacian](https://arxiv.org/abs/1102.0075), and Barooah–Hespanha, [Estimation from Relative Measurements in Sensor Networks](https://web.ece.ucsb.edu/~hespanha/published/tr-analogyrep.pdf). We do not claim to invent those tools. The contribution here is their explicit quantitative application to unit secant normal quantization, including an exact two-eigenvalue local error law, certified score intervals, query-gradient precision design, and tree bit allocation in a controlled coordinate model.

Main results:

1. Exact reflection residual geometry: for a secant edge length ℓ, the directional quantization residual depends on one midpoint-aligned angular direction with ordinary scale, and on d−2 other angular directions with scale ℓ.
2. An exact deterministic anchored ambient least-squares decoder has local error certificate from a grounded graph resistance times encoded total weighted residual energy, with factor one before normalization. It works for arbitrary quantization inconsistency, not only small noise or exact cycle closure.
3. For independent bounded centered infinitesimal tangent quantization perturbations, the true secant covariance at the target tangent space has one stiff eigenvalue 4σ² and d−2 soft eigenvalues ℓ²σ² (at antipodes all equal). Actual sphere-constrained anchored graph reconstruction with plug-in covariance has a rigorous first-order GLS covariance; independent redundant edges and additional anchors improve it in PSD order.
4. On an anchored tree, under the explicitly idealized per-coordinate quantization variance model, weighted squared-error bit allocation is exact water filling (continuous) or greedy marginal bits (integer); stiff coordinates receive log₂(2/ℓ) more bits than active soft coordinates for pure squared endpoint distortion.

No net storage saving, actual recall@k, wall-clock latency, unbiased real discrete quantizer, or production performance is asserted. In particular any tangent-chart/codebook metadata must be counted before claiming practical savings.

## 1. Exact finite reflection residual and local stiff/soft covariance

Fix p_i,p_j unit and distinct, e=p_i−p_j=ℓ n, ℓ>0, c=(p_i+p_j)/2⊥n. Write a=ℓ/2, so p_i=c+a n and p_j=c−a n, with ||c||²+a²=1. The exact reflection R_n=I−2nn^T sends p_i to p_j.

Orient a quantized unit normal m so that its angle θ to n lies in [0,π/2]. If θ>0, write m=cosθ n+sinθ v with unit v⊥n. In the plane span(n,v), the difference of orthogonal rank-one projectors P_m−P_n has squared matrix sin²θ I (this is immediate by expanding its 2×2 symmetric matrix); it vanishes on the perpendicular complement. Thus the actual exact finite endpoint residual satisfies

       ||R_m p_i−p_j||²
         =4 sin²θ [a²+(c·v)²].

When θ=0 the residual is zero. The formula also applies to antipodal p_i,p_j (c=0, a=1). For short ℓ, a quantization direction orthogonal to c produces residual ℓ sinθ exactly, while the direction along c produces residual 2 sinθ. The universal upper is 2 sinθ, but is often too conservative.

Now take an infinitesimal tangent error model m(t)=(n+tζ)/||n+tζ||, ζ⊥n. For the oriented residual p_j−R_{m(t)}p_i its first derivative is

       r'=2[(c·ζ)n+a ζ].

This is tangent to p_j since p_j·r'=0. If ζ has mean zero and isotropic tangent covariance σ²(I−nn^T), its transformed covariance in the ambient space is

       Σ=4σ²[||c||² nn^T+a²(I−nn^T)+a(nc^T+cn^T)].

It has zero radial eigenvalue along p_j. For c≠0, the input tangent direction c/||c|| maps to 2[||c||n+a c/||c||] of norm 2. Every one of the d−2 remaining orthogonal tangent directions maps to ℓ times itself, orthogonal also to the former image. Thus in the actual target tangent space its eigenvalues are exactly

       4σ² once,   ℓ²σ² repeated d−2 times.

At antipodes c=0, all d−1 eigenvalues are 4σ² and no special axis is needed. For d=2 there is only the stiff direction. The trace is σ²[4+(d−2)ℓ²]. Every tangent eigenvalue is strictly positive for distinct endpoints and σ²>0. This calculation is valid even for very short edges; constants of the subsequent fixed-graph perturbation theorem may nevertheless depend on its minimum edge length.

For independent anisotropic tangent angular coordinates with general positive covariance C, the corresponding residual covariance is simply the exact linear image J_e C J_e^T with J_e ζ=2[(c·ζ)n+aζ]. No isotropic approximation is made if such anisotropic parameters are known.

## 2. Arbitrary finite quantization: deterministic graph reconstruction certificate

Let stored edge reflections be any orthogonal Householder matrices R̂_e, not necessarily cycle-consistent. Give each edge a positive scalar decoding weight w_e. Keep exact anchors fixed. Reconstruct unconstrained ambient vectors x_i by minimizing

       sum_e w_e ||x_j−R̂_e x_i||²

over unanchored vertices. This is a strictly convex quadratic in those free variables: if the homogeneous edge differences vanish and the anchors are zero, orthogonal transport through a connected component forces every variable to be zero. Thus it has a unique minimizer even if the stored reflections disagree around cycles.

Let r_e=p_j−R̂_e p_i be the exact encoder-known residual, e_i=x_i−p_i (zero on anchors), and B̂e the stacked oriented edge differences e_j−R̂_e e_i. Put E_r=sum w_e ||r_e||². With the edge-space weighted inner product, the minimizer obeys

       B̂e = −projection_{im B̂}(r).

Indeed the objective is ||r+B̂e||², and the normal equations make the remaining residual orthogonal to im B̂. Therefore

       sum_e w_e ||e_j−R̂_e e_i||² ≤ E_r.

This uses the orthogonal projection's factor one, rather than the looser factor four obtained by triangle inequality.

Let L_g be the ordinary scalar graph Laplacian with conductances w_e and all anchored vertices grounded (delete anchored rows/columns), and let R_i=(L_g^{-1})_{ii} for an unanchored i, R_i=0 for an anchor. This is the scalar effective resistance to the contracted anchor set. For the scalar potential f_i=||e_i||, orthogonality gives

       |f_j−f_i|≤||e_j−R̂_e e_i||.

Since f=0 at anchors, Cauchy in the positive definite L_g form yields f_i²≤R_i f^T L_g f. Consequently

       ||x_i−p_i||²≤R_i E_r.

The encoder can compute E_r exactly from the stored directions and Section 1's formula, or store a conservative sum of per-edge residual budgets. The decoder needs only the scalar graph weights, anchor set and this encoded energy upper. It does not need original unanchored vectors to solve the linear system.

Normalize each x_i to y_i=x_i/||x_i|| when nonzero, otherwise choose any unit vector. Then universally

       ||y_i−p_i||≤2 sqrt(R_i E_r).

For x_i≠0 this follows from ||y_i−x_i||=|1−||x_i||||≤||x_i−p_i||; for zero x_i the bound is also valid since actual error is one and the normalized distance is at most two. If sqrt(R_i E_r)<1, a sharper chord estimate is sqrt(2−2sqrt(1−R_i E_r)): the nearest point on the ray of y_i to p_i has perpendicular error at least the sine of their angle, and the acute angle condition follows from x_i·p_i>0. This sharper expression tends to sqrt(R_i E_r) at small error.

For an arbitrary query q, stored approximate score q·y_i now has rigorous interval radius ||q||Δ_i, where Δ_i is either proven vector radius above. A pair comparison is certified whenever these score intervals are disjoint. These intervals can be passed to the prior A1 lazy exact-read/semantic transcript mechanism; that mechanism's guarantees still depend on its own interval-information and deterministic search assumptions. No empirical memory or speed improvement has been measured.

## 3. Actual local unit decoder and tangent connection GLS

Now use a fixed finite actual graph and let edges have independent bounded random tangent perturbations ζ_e of mean zero. Denote their actual derivative residuals from Section 1 by r'_e, with strictly positive definite covariance Σ_e on the target tangent space; allowing different variance/codebook parameters per edge. Let t→0 multiply all perturbations, and use the exactly normalized observed normals m_e(t). Boundedness is only to control perturbation remainders and moments uniformly; this is not a claim that real deterministic quantizers are unbiased.

Consider the actual sphere-constrained decoder minimizing

       sum_e (y_j−R̂_e(t)y_i)^T W_e(t)(y_j−R̂_e(t)y_i)

over unit y_i with anchors fixed. Choose W_e(0) to agree with Σ_e^{-1} on p_j^⊥ and to be strictly positive on its radial line, with zero radial cross terms. We first allow any smooth positive definite extension W_e(t) of these weights.

Such weights can actually be approximated without the unknown p_i. Use the observed reflections on an anchored spanning forest to get preliminary unit ỹ_i(t), with ỹ_i(0)=p_i. For e=i→j form ñ=m_e(t), ã=ỹ_i·ñ, c̃=ỹ_i−ã ñ and q̃_e=R_{ñ} ỹ_i=c̃−ã ñ. Compute the covariance formula of Section 1 with ñ,c̃,ã, plus any fixed positive radial coefficient along q̃_e; invert that extended matrix. For isotropic angular covariance this is explicit. At t=0 it equals the desired extension; distinct endpoints imply a>0 so it stays smooth positive definite for small t. For known anisotropic tangent noise, use the corresponding smoothly transported angular covariance chart. Tree initialization, known variance/model parameters, and observed normals are the only inputs. No exact unanchored p_i is required by this plug-in computation. We do not assert such a chart or metadata is free in a compressed system.

At t=0 the unit objective has unique zero, the actual stock p, by exact connected anchor transport. The feasible space is a compact product of unit spheres with anchored factors fixed. The objective converges uniformly to its t=0 version for bounded perturbation data, so all global minimizers are near p for small t.

Use smooth local tangent coordinates around p. Define B on the direct sum of unanchored p_i^⊥ by

       (Bz)_e=z_j−R_e z_i∈p_j^⊥,

with anchored z=0. It is injective by connected anchor transport. All tangent covariances are positive definite, so

       L=B^T Σ^{-1} B,   Σ=blockdiag_e Σ_e

is strictly positive definite. The unit objective's t=0 tangent Hessian is 2L. Indeed all edge residuals vanish at p. The implicit-function theorem for the local critical point therefore gives a unique smooth critical point nearby for small t; by compact convergence every global minimizer lies there, hence this is the unique global minimizer for all sufficiently small t. The claim is fixed-graph local, not a generic global optimization guarantee at arbitrary perturbation scale.

Write the output y_i(t)=p_i+t z_i+O(t²). Its edge residuals have first-order values Bz+r', with r' stacked derivative residuals. Since W_e(t)=W_e(0)+O(t), the first-order normal equations are exactly those of tangent GLS:

       z=−L^{-1} B^T Σ^{-1} r'.

Radial weights disappear because Bz+r' is tangent to p_j. Thus using tree plug-in covariances instead of the inaccessible true tangents does not change the first-order derivative. With bounded perturbations and smooth formulas on a fixed graph these Taylor remainders are uniform for small t; local branches stay in a fixed neighborhood with positive Hessian. Independence and centering now give

       E z=0,    Cov(z)=L^{-1}.

In particular Cov(y(t)−p)/t²→L^{-1} in aggregate tangent coordinates. This is a statement about the specified local random model; finite quantization covariance, worst-case certificates and runtime cost remain separate.

### Exact local Gauss–Markov interpretation

Any linear first-order decoder of the form z̃=−C r' that is exact on consistent local geometric perturbations must satisfy C B=I. To see that the model's consistent data cover exactly these directions, perturb p through arbitrary anchored unit tangent velocities v. The true normal directions along the same graph vary smoothly (endpoints distinct), and differentiating the exact reflection relation gives derivative residual r'=−Bv. Exact reconstruction on those directions implies C Bv=v for every v.

Let C₀=L^{-1}B^TΣ^{-1}. For any C with CB=I, H=C−C₀ has HB=0. Expanding covariance then gives

       CΣC^T = L^{-1}+HΣH^T,

because cross terms contain HB. Thus the first-order decoder is optimal in PSD covariance order among all locally exact linear decoders, the standard Gauss–Markov algebra in the actual tangent reflection model. Nonlinearly biased estimators, additional external priors, or global alternative coding modes are not claimed covered.

### Independent edge augmentation and anchor monotonicity

An extra independent edge measurement with tangent precision Π contributes B_e^T Π B_e to L. Its updated covariance is smaller in PSD order, since inverse reverses positive definite ordering. More precisely the gain is

       L^{-1} − (L+B_e^TΠB_e)^{-1}
          = L^{-1} B_e^T (Π^{-1}+B_e L^{-1}B_e^T)^{-1} B_e L^{-1}.

This is the actual marginal precision gain for any chosen quadratic workload score: contract the PSD gain with its nonnegative workload matrix. Similarly anchoring an additional vertex replaces the remaining information by its corresponding principal block; the old remaining covariance is the inverse of a Schur complement subtracting a PSD term, and hence at least as large. These are graph-decoder accuracy monotonicities in the local independent-noise model, not cost-adjusted improvements or arbitrary adversarial finite-noise monotonicity.

## 4. Query-relative precision objective, without a recall claim

For any limiting query direction q₀ and pair i,j, let a_{ij} be the aggregate tangent vector with projections of q₀ at i and −q₀ at j (zero elsewhere, omitted anchored factors). Its first-order comparison error is a_{ij}^T z, centered with variance a_{ij}^T L^{-1}a_{ij}.

This gives a precise local near-boundary risk statement. Suppose actual query q(t)→q₀ and its true score gap q(t)·(p_i−p_j)=tγ+o(t) with γ>0. Then the reconstructed normalized gap divided by t tends uniformly (for bounded perturbations) to γ+a_{ij}^T z. Cantelli's one-sided variance inequality gives

       limsup P(reconstructed gap≤0)
           ≤ Var(a_{ij}^T z)/(Var(a_{ij}^T z)+γ²).

Indeed use the closed half-line bound on the limiting centered variable at −γ, or threshold −γ+ε and let ε↓0. For a fixed positive true gap, bounded perturbations instead preserve the comparison for all sufficiently small t. These facts do not equate individual comparison risk to Recall@k.

A fixed weighted set of actual query-relative pair comparison gradients therefore defines a PSD workload matrix Q=sum λ_{ij} a_{ij}a_{ij}^T; its first-order total squared comparison error is tr(Q L^{-1}). More weight can be assigned to critical small-margin queries. The edge addition formula above or precision variation can evaluate its marginal benefit. The definition must be fixed from the workload rather than chosen after observing the resulting errors.

## 5. Exactly optimizable bit allocation on an anchored tree

On a rooted tree with one exact anchor, simply transporting the observed reflections from the root gives unit vectors satisfying every stored edge exactly. Its first-order error at a descendant is the sum of independent edge residual derivatives along that tree path, with signs and exact orthogonal onward transports. These transports preserve squared norms, and zero means make the cross expectations vanish.

Consider an explicitly idealized coordinate quantization model: each edge has a known shared tangent coordinate chart and independent centered coordinate errors of variance κ_e 2^{-2b_{e,k}} in the derivative directions, where b are nonnegative bit allocations. The shared chart/codebook, its orientation and scale, and any metadata are assumed already agreed; their storage is **not** included in this idealized marginal allocation. This is a rate model, not a claim every deterministic quantizer has these variances.

For total weighted squared endpoint error with fixed nonnegative node weights ω_i, each edge's derivative residual affects exactly its descendants. Write W_e=sum ω_i over them. If chart axes match the Section 1 stiff and soft directions, the exact first-order objective is

       sum_{e,k} c_{e,k} 2^{-2b_{e,k}},
       c_{e,stiff}=4κ_e W_e,
       c_{e,soft}=ℓ_e² κ_e W_e (d−2 coordinates).

The same separable form holds for a fixed quadratic query-comparison workload, with nonnegative coefficients equal to the squared propagated sensitivity of each angular coordinate times κ_e instead. Orthogonal transport and independence are enough; no special workload distribution is assumed.

At continuous total budget sum b≤B, optimal values for positive coefficients are

       b_{e,k} = (1/2) log₂_+(c_{e,k}/λ),

where λ chooses equality of total active bits (if every coefficient is zero the objective is already zero). This follows by strict convexity and equal derivative condition on active coordinates. For ordinary endpoint distortion, whenever both stiff and soft coordinates are active, their precision difference is exactly log₂(2/ℓ_e) bits. For a short edge these soft directions can be substantially cheaper within the idealized marginal model.

For integer nonnegative bits and equal cost per bit, the exact optimum is greedy by largest current coefficient c·4^{-b}. One more bit reduces that term by (3/4)c·4^{-b}, a decreasing marginal sequence for each coordinate. Selecting the largest available marginal reduction until budget used is optimal by the exchange argument for sorted marginal sequences (available earlier marginals dominate later ones). Zero terms can be ignored. This is an exact allocation rule at the stated model, not a full codec with chart overhead.

On cycles, the GLS covariance depends jointly on edge precisions and no separable water-filling claim is made. The trace-based update is a concrete design objective, but combined storage/precision/graph optimization and actual ANN validation remain subsequent engineering work.

## 6. Independent exact and nonlinear controls

The exact rational replay uses 490 actual normalized edge banks in dimensions 2–8 (68 antipodal and 201 short edges), with independent finite residual calculation and exact covariance derivative summation over projected coordinate vectors. It checks the precise stiff/soft characteristic polynomial and trace. It also uses 16 actual graph banks with quantized rational reflections, solves the anchored ambient system exactly, checks orthogonal projection energy identity and all 63 pointwise effective-resistance inequalities.

In 16 actual tangent graph banks, rational orthonormal tangent bases are computed by exact Householder transport. Native exact GLS covariance equals the information inverse, an alternative exact left-inverse decoder has PSD covariance excess, adding independent edge measurements and anchoring another vertex each give PSD reductions. The integer water-filling rule matches exhaustive allocations on 150 banks (28,209 allocations), including all small budget cases. Total 2,918 exact assertions.

The accompanying independent floating replay is deliberately not the proof: 12 actual 3D/4D small graphs, 5 perturbation scales each (60 solves), initializes only from anchored quantized tree transport, builds covariance from that plug-in estimate, and solves the sphere objective by nonlinear Gauss–Newton with line search. It compares against the first-order prediction independently calculated at the actual reference. All banks show expected quadratic remainder scaling; maximum finest-scale error divided by t² is about 13.48. No production timing, actual quantizer or large-stock performance is inferred.
