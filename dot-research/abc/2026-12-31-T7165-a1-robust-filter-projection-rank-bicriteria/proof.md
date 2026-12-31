# A1 — Sharp rank bicriteria for robust projection sidecars across filters

## Model and result

Let a finite stock of real unit vectors be given. Each nonempty weighted group (e.g. a fixed eligible filter cohort) has positive normalized weights and covariance C_g = sum_i w_gi u_i u_i^T, trace 1. Groups may overlap. The sidecar retains exact orthogonal coordinates on one common subspace H; it does not retain any further direction-specific information in this model. Its squared error is the **per-row minimax error over all real unit queries**, averaged within each group. This is a certificate design criterion, not expected error under a query distribution.

For an orthogonal projector Q onto H, the retained component uniquely specifies Q u. The unrestricted unit ambiguity fiber for the remaining component has radius R = sqrt(1-||Q u||²) in H^perp. For any unit query, the midpoint estimator <q,Q u> has absolute error at most R. If H is proper and R>0, a unit query parallel to any residual direction realizes the two compatible residuals ±R v and scores differing by 2R; no estimator on that fiber has smaller worst-all-query radius. If H is the whole space or R=0, the error is zero. Thus the group average squared minimax error is exactly
E_g(Q)=tr((I−Q) C_g).

For one group, an optimal rank-m projector is the top m eigenspace of C_g (the standard PCA/Ky Fan characterization): in the covariance eigenbasis, diagonal entries of any rank-m orthogonal projector lie in [0,1] and sum to m, hence the weighted eigenvalue sum is maximized by taking the top m eigenvalues.

For multiple groups, define the convex relaxation
δ_* = min_{P symmetric, 0≼P≼I, tr P≤m} max_g tr((I−P) C_g).
The objective/constraints are a standard finite semidefinite formulation and the feasible set is compact. This packet does not assert novelty of PCA or semidefinite optimization. The following explicit robust-rank guarantee, its sharp factor, and its exact geometry/score instantiation are the subject here.

**Theorem.** For integers 0≤m≤r<D, a feasible fractional P can be rounded to a common orthogonal projector Q of rank at most r obeying for every real vector u
u^T(I−Q)u ≤ F u^T(I−P)u, F=(r+1)/(r+1−m).
In particular, E_g(Q)≤F δ_* simultaneously for all groups if P is optimal. For r=D, choose I and obtain zero error directly. The factor F is sharp as a universal guarantee relative to δ_* over finite groups of real unit directions. Examples may use normalized integer directions.

Proof: select precisely the eigenvectors of P whose eigenvalues are STRICTLY larger than θ=m/(r+1). There are at most r such eigenvalues, as otherwise their sum exceeds m. In that eigenbasis, on selected directions I−Q=0 and I−P≥0. On omitted directions 1−λ≥1−θ, so 1≤(1−λ)/(1−θ). This proves the PSD comparison I−Q≼F(I−P), hence both pointwise and group forms. Strict threshold is essential. For m=0 both errors coincide; for m≥1, allowing r=2m−1<D gives F=2, while r=m gives F=m+1. A certified feasible nonoptimal P gives the same factor relative to its actual fractional group errors.

## Sharpness on finite integer-direction stocks

Set D=r+1. Include singleton groups for each standard coordinate direction, and for every nonzero integer v in [-M,M]^D include a singleton with u=v/||v|| (duplicates may be removed). The basis groups force max group error ≥1−m/D for every feasible P because their mean equals 1−tr(P)/D. Conversely P=(m/D)I yields exactly 1−m/D for every group. Thus δ_*=(r+1−m)/(r+1)>0.

For any rank≤r Q, choose any unit x in ker Q. Round Mx coordinatewise to integer v; v≠0 for M>sqrt(D)/2. Then ||v/M−x||≤sqrt(D)/(2M), and the normalization triangle inequality gives ||v/||v||−x||≤2||v/M−x||≤sqrt(D)/M. As Qx=0, singleton error is at least 1−D/M². Its ratio to δ_* is at least F(1−D/M²), tending to F as M grows. This establishes sharpness as a supremal guarantee without representing the continuum by an infinite group family. It does NOT assert an arbitrary finite binary32 universe attains the limiting bound, nor a computational lower bound for solving the convex relaxation. Integer raw vectors with small M can be exactly represented in binary32, as in the controls.

## Exact rational orthogonal sidecars

A rounded real eigenspace can be approximated by exactly orthonormal rational coordinates, with a uniform additive loss in residual squared energy. Extend a chosen frame to an orthogonal matrix O. Successively reflecting its columns to the corresponding standard axes gives a finite Householder product, skipping trivial steps. A Householder factor H(v)=I−2vv^T/(v^T v) is continuous for nonzero normals v and rational and orthogonal for rational v. Approximate the finitely many normals by nonzero rational normals. Their product O' is exactly rational orthogonal and approximates O as closely as desired. Its corresponding rank projector Q' satisfies ||Q'−Q||op≤2||O'−O||op. In particular, all unit-vector residual energies and all group residual averages change by absolute at most η if O' is sufficiently close. This preserves exact orthogonality; an arbitrary nonorthogonal rounded frame is not substituted.

For finite nonzero raw binary32 coordinates write b=2^-149 B, B integer. With rational exact orthonormal vectors c_j, normalized projection coordinates are (c_j·B)/sqrt(B·B). Their conservative dyadic quantization can be performed by rational sign and squared comparisons against dyadic endpoints. For a raw query A, coefficients w_j=c_j·A are rational and the squared residual of its raw vector is A·A−sum_j w_j², exactly nonnegative. The prior exact projection-box or capped-tail hull therefore applies without changing the real cosine geometry. This is a mathematical construction; rational numerators, denominators, and static eigenbasis construction may be expensive. The projection is onto a common rank≤r coordinate system, not a per-filter arbitrary basis.

## Rounding loss and a conditional exact-score read budget

Suppose coordinate quantization bins have width at most h. Let τ_i=u_i^T(I−Q')u_i. Optionally record a certified dyadic upper tail radius T_i with sqrt(τ_i)≤T_i≤sqrt(τ_i)+η_t. Using the bin midpoint as stored projection estimate, Pythagoras gives a conservative squared worst-all-query error
 e_i² = T_i² + r h²/4
(or the sum of actual squared halfwidths instead of rh²/4).
Thus e_i² ≤ τ_i + 2η_t sqrt(τ_i) + η_t²+rh²/4. By weighted Cauchy–Schwarz,
 sum_i w_gi e_i² ≤ E_g(Q') +2η_t sqrt(E_g(Q'))+η_t²+rh²/4 := H_g.
Consequently the group mass of rows with e_i>e_0>0 is at most H_g/e_0², by Markov. This holds for overlapping groups without assumptions about correlations or score margins.

For the pinned TriviumDB-style real-to-actual finite-binary32 cosine adapter (previous proof packet A1 projection-box/tail bounds; operational kernel and arithmetic model of that packet), use outward real halfwidth e_i, two-sided binary64 analytical error E64(D), and RN32 rounding error ≤2^-25 on [-1,1] on each side. With extra outward endpoint slack ε_o, actual interval width is at most
 2e_i + 2E64(D)+2^-24+ε_o.
If guard conditions fail or a vector is zero/nonfinite, use the existing safe separate case or exact fallback; this statement does not infer kernel semantics from ideal real geometry alone.

For exact *scored* ranking on an eligible uniform-weight group of f rows, a verifier resolving the largest optimistic interval keys and maintaining the exact kth key needs to read a still-unresolved true loser only if its optimistic key can enter the exact final heap. The exact rank key includes the prescribed deterministic ID tie rule. Hence the number of such loser reads is at most
 # true loser rows whose actual-score gap from kth ≤2e_0+2E64(D)+2^-24+ε_o
 + fH_g/e_0².
Proof: split unresolved losers into e_i>e_0 and the rest. The first term is the Markov count for the former's complement and the second term bounds the first class. For any read loser in the latter class, its upper endpoint is at least the actual cutoff (an ID tie can only strengthen this necessary inequality), while its own true score is at least lower endpoint. The gap is therefore no more than the interval width. Reading winners whose output scores are required, known-score handling, proxy/cached reads, and filter construction are separate. A weighted group gives the corresponding weighted exceptional mass, not automatically an unweighted count.

This error/near-margin bound is conditional: all scores may lie near the cutoff, or the data may have no low rank; it offers no universally sublinear query guarantee, no production benchmark and no modification of TriviumDB. The sharp factor concerns minimax all-query squared error, not actual kernel time or empirical recall. Other metadata may further shrink the ambiguity fiber.

## Replay

The self-contained BigInt replay checks rational orthogonal Householder bases, PSD rounding on actual raw directions and weighted group traces, PCA objective controls, finite integer-net near-kernel witness construction, and actual rotated-coordinate quantized sidecars with exact dyadic tail bounds. The pinned finite binary32 emulator checks resulting score intervals and near-cutoff reads. The finite replay illustrates and independently falsifies the proposed formulas on explicit controls; the preceding proofs provide the general quantifiers. Data summary is generated by the replay, not an SDP numerical solver or implementation benchmark.
