# Unrestricted spectral transport necessary law and explicit arithmetic lower

This theorem pertains to the original unrestricted A5 proportional saving geometry, without finite types, collinear free, cluster or old-score alignment assumptions. It strengthens the earlier conservative arithmetic-gap estimates. Let r/K→β∈(0,1), μ=1/β=q+a with q=floor μ and 0≤a<1, fixed h≥1, original c_min required old parts. Then along EVERY integer sequence,

    liminf c_min h²/(4Kr) ≥ μ / [q+a/(2−a)].

For noninteger μ the lower is strictly greater than 1. At μ=8/5 it equals 28/25=1.12; at μ=11/7 it equals 55/49. This is not sharp generally (true upper counterexamples still substantially higher). At integer μ it reproduces exact leading 1 (already attained on all sequences by the all-sequences upper theorem).

The proof derives a more general unrestricted abstract spectral-transport relaxation: any bounded-cost actual geometry forces a limiting row-one transport covariance with at least β spectral mass at its upper spectral edge e, where e≥μ/C. This is NOT a restricted finite-type reversibility assertion.

## 1. Exact mean/total-slack and unrestricted old spectrum concentration

Use the actual rigid decomposition from proof.md (old dominant simplices), y_i=(sqrt b+s_i)e+W_i+z_i, s_i≥0, S=Σs_i, δ=1/(2M−1), a_geom=(M−1)δ, b=Mδ, M=K+h. E_ii=0, E_ij=a_geom−y_i·y_j≥0. Exact (Slack) from slack-rigidity-effective-weight-variational.md:

    Σ E_ij + ||Σ W_i||²+||Σ z_i||²
       = hKδ−2K sqrt b S−S².

Thus ΣE_ij=O(1), and in particular ||E||_*≤ΣE_ij=O(1) in nuclear/trace norm (write each entry as the coefficient of its rank-one matrix unit and apply triangle inequality). S≤hδ/(2sqrt b)=O(1/K).

Write P=I−11ᵀ/K on the smaller label-index space, and G_old=WᵀW, Z=zᵀz the actual PSD Grams. Full smaller Gram is bI+a_geom J−E; subtract actual common-axis Gram and compress to P to obtain EXACT

    P(G_old+Z)P = b P−PssᵀP−PEP.

Both subtracted perturbations together have nuclear norm O(1) (||s||²≤S²); constants fixed h. Free rank≤K−1−r, so in P space the kernel of PZP has dimension≥r. Choose an arbitrary orthonormal r-dimensional basis Q in that kernel. Its compression Qᵀ G_old Q=b I_r + perturbation with nuclear norm O(1). Standard eigenvalue trace-norm perturbation and interlacing therefore force the top r eigenvalues λ_j of P G_old P on P to satisfy

    Σ_{j≤r} (b−λ_j)_+ ≤O(1).

Indeed the eigenvalues of the Q compression differ from b by total absolute at most the perturbation nuclear norm, and each top-r whole eigenvalue dominates corresponding compression eigenvalue. On the other side, PSD Z yields P G_old P≼bP−PssᵀP−PEP. By eigenvalue monotonicity and nuclear bound,

    Σ_{all j in P} (λ_j−b)_+ ≤O(1).

These facts express a genuine spectral near-saturation of r old modes at b, regardless of old-height concentration, geometry of the free kernel, or within-pair equality. In particular tr G_old≥br−O(1)=Θ(K) for proportional r.

## 2. Full-column fixed-margin transport relaxation with a nuclear-small repair

Let C_K=c h²/(4Kr). Pass to a subsequence of actual representations where C_K→C=liminf C_K<∞ (otherwise the lower is trivial). The finite unrestricted universal lower gives C≥1, hence c=Θ(K²). The actual nonnegative shifted-score tables Q_l over ALL K columns (not merely high labels) have column sums M s_i in each old part, and exact identities

    Σ_l Q_lᵀ Q_l=G_old+c M s sᵀ;
    Σ_l Σ_j (row_sum(Q_l)_j−S)^2=||Σ W_i||²=O(1).

Their total entrywise square energy is bounded by the total row square sums c M S²+||Σ W_i||². Combining tr G_old≥br−O(1) with this upper forces S=Ω(1/K); together with the height bound S=Θ(1/K), S>0. Pass to a further subsequence θ=2sqrt b S/(hδ)→θ0∈(0,1]. The normalized threshold

    e_K=b/(c S²) → e=μ/(C θ0²) ≥ μ/C

follows from cM S²=C_K r Kδ θ² and b=Mδ (or direct substitution).

Normalize U_l=Q_l/S: nonnegative, fixed column margins m_i=M s_i/S ≥0 summing M. Their squared full-row deviations from 1 sum O(K²) over cM=Θ(K³) rows. The CENTERED Gram average before repair equals actual old Gram scaled,

    (1/c) Σ U_lᵀ U_l − m mᵀ/M = G_old/(c S²).

Now repair to genuine row-one tables V_l, preserving every same margin m_i. Shrink overfull rows proportionally, then fill equal total row/column deficits, as before. We need more than aggregate scalar squared energy preservation: the full Gram difference is nuclear-small on scale K. For a row u with sum R>1 and Δ=R−1, shrink to u/R. Outer-product difference is PSD with nuclear norm (1−1/R²)||u||²≤R²−1=2Δ+Δ². After this shrinking every row mass≤1. Filling nonnegative deficit vector t in a row changes outer product from v vᵀ to (v+t)(v+t)ᵀ. Its nuclear norm is ≤(||v+t||₂+||v||₂)||t||₂≤2||t||₁ (write difference as sum of two rank-one matrices); row masses≤1. Total fill mass equals total shrink mass ΣΔ, since true column sums and total row mass both originally M in each part. Therefore the full-table-bank Gram difference nuclear norm is O(ΣΔ+ΣΔ²)=O(K^(5/2))+O(K²) by Cauchy, and after dividing by c it is O(√K)=o(K). Center term mmᵀ/M is fixed and cancels. Define

    H=(1/c) Σ V_lᵀ V_l − m mᵀ/M.

This is an actual centered transport covariance, PSD, H1=0 because true row-one tables, and tr H≤tr G_raw≤M where G_raw=(1/c)Σ V_lᵀ V_l. Since projection contracts the nuclear norm, and H=PHP,

    ||H−P G_old P/(cS²)||_* = o(K).

Eigenvalue trace-norm perturbation (Lidskii/Mirsky symmetric eigenvalue inequality) and Section1 imply if λ_j now denote sorted eigenvalues of H,

    Σ_{j≤r}(e_K−λ_j)_+=o(K);
    Σ_j(λ_j−e_K)_+=o(K).

(The O(1) terms from Section1 scale by positive bounded cS².) In particular for every fixed ε>0, at least r−o(K) eigenvalues ≥e−ε, and the trace ≥r e−o(K). Since trace≤M, β e≤1, e≤μ. Any weak subsequential empirical spectral distribution of H (tight by PSD and bounded first moment) is supported on [0,e] and has mass at least β at e: no more than o(K) eigenvalues lie above e+ε, and ≥r−o(K) in [e−ε,e+ε]. Apply the closed-interval Portmanteau inequality then ε↓0. This spectral relaxation is genuinely unrestricted and all V_l have the SAME fixed margins; it does not assert the reverse to an arbitrary such spectral limit.

## 3. One-sided integer rounding of row scores

For any true row-one M×K table V (e.g. one of the repaired V_l), round each row to the unit coordinate vector attaining its maximum entry (ties arbitrary). Let integer n_i be counts of rows assigned to i. Let

    L_V=M−tr(Vᵀ V)=Σ_rows (1−Σ_i V_ji²).

In a row with max p, the mass relocated to the maximizer is 1−p≤1−Σ_i V_ji² (since Σ_i V_ji²≤p Σ_i V_ji=p). Thus the total one-sided column deviations BOTH obey

    Σ_i (m_i−n_i)_+ ≤ L_V,
    Σ_i (n_i−m_i)_+ ≤ L_V.

This follows by summing per-row positive and negative mass changes and using triangle inequality for excess. It is sharper for the argument below than just twice the impurity total or a bound on distance to nearest integer.

Let noninteger μ=q+a, 0<a<1 (the integer case follows from e≤μ). If e≤q the desired stronger bound holds, so assume e>q. Choose any fixed ε>0 small enough that x=e−ε−q lies in (0,1). As G_raw row-one Gram is bounded above by diag(m) in PSD order, so is H: indeed for each row u, diag(u)−u uᵀ PSD by weighted Cauchy with Σu=1, and sum gives diag(m)−G_raw PSD. H subtracts the additional PSD margin term mmᵀ/M. Hence eigenvalue monotonicity and Section2 force a set I of at least r−o(K) actual margins satisfying m_i≥e−ε=q+x. Take |I|/K→β if needed by discarding extra indices.

For ANY one of the actual repaired tables distinguish in I:
- indices with rounded n_i≤q, each yielding positive deficit m_i−n_i≥x. Their count≤L_V/x. Each contributes at most 1−x to (q+1−m_i)_+.
- indices with n_i≥q+1, whose total (q+1−m_i)_+ ≤ total positive excess (n_i−m_i)_+ ≤ L_V.

Thus, *for every actual table separately, with the same fixed high-margin set I*,

    |I|(q+1)−M
       ≤ |I|(q+1)−Σ_{i∈I}m_i
       ≤ Σ_{i∈I}(q+1−m_i)_+
       ≤ L_V [1+(1−x)/x] = L_V/x.

Average over the c actual repaired tables. Their average L̄=M−tr G_raw≤M−tr H≤M−r e+o(K). Divide by K, let K→∞ and then ε↓0, yielding

    (e−q)[β(q+1)−1] ≤ 1−β e,
    μ−e ≥ (e−q)(q+1−μ).

Writing e=q+y, μ=q+a this gives a−y≥y(1−a), hence

    e ≤ q+a/(2−a).

Finally true physical e≥μ/C implies C≥ μ/[q+a/(2−a)]. All steps are independent of high-height classification, type alignment, free sign pattern, or actual within-dot slack shape (only its global O(1) budget). Thus this is a real unrestricted lower on the original dimension-saving task.

The bound is a new explicit arithmetic obstruction, not an asymptotic equality or an optimization of the broader spectral relaxation. It is compatible with all established actual counterexamples and upper constructions. The spectral relaxation may allow still stronger necessary bounds or useful exact spectral variational reductions, but no converse is proved here.