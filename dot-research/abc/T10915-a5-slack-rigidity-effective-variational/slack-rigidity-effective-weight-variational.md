# Total slack rigidity and exact continuous effective-weight variational subclass without pair equality

This strengthens the reverse directions of the previously proved finite-type-center, weighted dominated-fair and continuous effective-weight Schur transfers. The new exact global identity makes the full sharper-within-pair equality assumption unnecessary for these subclasses, even though unrestricted A5 remains much broader. No claim of unrestricted reduction is made.

## 1. Unrestricted exact bounded total within-pair slack

In any actual original sharp association representation with smaller labels y_i=(sqrt b+s_i)e+W_i+z_i, S=Σ_i s_i, define E_ii=0 and E_ij=a−y_i·y_j≥0 for i≠j within smaller part. All norms are unit. Summing every full Gram entry gives

    ||Σ y_i||²=K² a+K b−Σ_{ij} E_ij.

Subtract the exact common-axis norm square (K sqrt b+S)^2 and use a−b=−δ, b=Mδ, M=K+h. We obtain the EXACT identity

    Σ E_ij + ||Σ W_i||²+||Σ z_i||²
       = h Kδ−2 K sqrt b S−S².                        (Slack)

For fixed h this forces Σ E_ij≤hKδ=O(1), not merely each slack bounded or small on average. It also recovers the usual height and mean bounds. Although E can have nontrivial operator norm and either sign on contrast subspaces, any compression to a fixed finite type-constant basis with entries O(1/√K) is O(1/K) entrywise and operator norm. In particular it is negligible in limiting type-centered moment constraints. This is an actual geometry identity, no additional regularity needed.

## 2. Broad q-aligned finite-type physical class

Use the type data of continuous-effective-weight-schur-transfer.md: fixed type proportions π_a, physical integer sizes g_a, effective weights ω_a=w_a², chosen positive unit q_j in each group j (sum w_j>0), with ω, m_a fixed per type, γ_phys=Σπ g < μ=Σπ m, H=γ_phys T, M=μT, K=M−h, N=K−H, r=T−k. Q∈R^{H×T} has q_j columns on disjoint groups, QᵀQ=I. All original smaller labels are actual vectors meeting only the original pair constraints (within ≤a, across ≥b), without requiring equality.

We consider the physical subclass defined by only:
- actual heights and individual old contrasts within group j align with its fixed q_j, namely s_{ji}=q_{ji} τ_j with τ_j>0 and W_{ji}=q_{ji} W_Qj (actual old contrast vector shared proportionally); normalized group margin m_j=M w_j τ_j/S, S=Σ_j w_j τ_j true total height;
- the positively weighted free average (\bar z_j=(Σ_i q_{ji} z_{ji})/w_j) is identical among all groups of a type; other high free components are wholly arbitrary, with no regular shape, equal norm, pair equality, or orthogonality conditions;
- the N other smaller labels have zero heights; overall actual free rank at most K−1−r.

The continuous effective-weight Schur forward construction belongs to this class, as we verify in Section 4. In this class the exact normalized thermodynamic optimum equals μ/e_* for the abstract REAL-weighted spectrally dominated fair transport problem (ω instead of g). This is a broad class, not all possible irregular unrestricted configurations.

## 3. Reverse derivation using actual weighted aggregation

For a bounded-C sequence in this class, the true height bound gives S=O(1/T) and τ_j=O(T^−2), since each m,w fixed positive and c=Θ(T²). Low labels have actual old contrast zero by their zero-height shifted scores (nonnegative column sums zero).

The normalized weighted full group mean is

    (\bar y_j=(1/w_j)Σ_i q_{ji}y_{ji}
              =(sqrt b+τ_j/w_j)e+ W_Qj/w_j+\bar z_j).

For any two distinct groups of the same type, their weighted pair full dots obey (\bar y_j·\bar y_k≤a) because these are convex averages with positive weights. The actual shifted-score identity gives old contrast pair lower

    (W_Qj/w_j)·(W_Qk/w_k) ≥−cM (τ_j/w_j)(τ_k/w_k).

This follows directly by summing nonnegative shifted old score products; normalization is allowed because both are positive weighted means with their given true effective heights. Since same type has the SAME (\bar z) and effective height τ_j/w_j, the pair inequality forces

    ||\bar z_j||²≤−δ−2sqrt b(τ_j/w_j)+(cM−1)(τ_j/w_j)^2=O(δ).

Every type has at least two groups eventually (π_a>0 fixed). Thus the projected free vectors (\tilde z_j=Σ_i q_{ji}z_{ji}=w_j \bar z_j) have norms squared O(δ) uniformly. No assumptions on orthogonality to group residuals, or their shape, are required.

Project the ENTIRE high full Gram via Q (this is actual matrix multiplication): with E_H the high principal submatrix of E from (Slack), and w=Qᵀ1, the true projected full Gram is

    Qᵀ Y_HᵀY_H Q = b I_T + a w wᵀ−Qᵀ E_H Q.

The projected axis is sqrt b w+τ, projected old vector columns are precisely W_Qj by alignment of W in each cluster, and projected free columns are (\tilde z_j). Consequently

    W_Qᵀ W_Q = b I_T−δ wwᵀ−sqrt b(wτᵀ+τwᵀ)−ττᵀ−Z_Q−F,
    F=Qᵀ E_H Q.

All entries F≥0 (positive q), and ΣF_ij≤ΣE_ij=O(1) since every q entry≤1. In particular the average per-type diagonal F_jj is o(1), while the other diagonal correction terms above are uniformly O(δ), including projected free diagonal. Thus (|W_Qj|²) has average b−o(1) on each type; the error includes all real within-pair slack without requiring it uniform pointwise.

Consider actual aggregate old vectors Wagg_j=w_j W_Qj, effective weights ω_j=w_j², and actual aggregate shifted score tables: each entry is w_jΣ_i q_{ji} times the corresponding individual shifted score (sum over group i). They are genuinely nonnegative and have column sum M w_j τ_j=S m_j in every old part. Crucially their ROW mass is EXACTLY the row mass of the true original full shifted table, because alignment gives q-weighted products w_j Σ_i q_i² =w_j, which also equals Σ_i q_i. Explicitly both original and aggregate sum over groups of old contrasts equal Σ_j w_j W_Qj, and total heights both S. Hence the actual row squared deviation is ||Σ_j w_j W_Qj||²=||Σ_i W_i||²=O(1) by (Slack). Aggregate old energies have positive total Θ(T), and aggregate row square sum bounds their shifted energies, so S=Θ(1/T). Normalized actual group shifted Gram G_raw has each type-average diag approaching ω_a e where e=b/(cS²) along a convergent positive subsequence; its centered Gram normalized by D_eff^−1/2 (D_eff=diag ω) is EXACTLY W_QᵀW_Q/(cS²).

Project onto P=I−wwᵀ/||w||², which preserves the finite-dimensional type-constant subspace. The old covariance satisfies

    P W_QᵀW_Q P = b P−PττᵀP−PZ_QP−PFP.

The first two subtracted matrices PSD; F is not assumed PSD, but its compression to type constants has norm O(1/T) because entries ≥0 total O(1) and the type basis components O(1/√T). The P-compression is therefore bounded above by b I on the type-centered quotient up to o(1). T normalization via cS² bounded positive yields dominated type covariance limit ≤e I there.

Repair actual aggregate normalized shifted tables to EXACT row-one tables with original fixed group margins, using shrink overfull rows then nonnegative deficit filling as before. By scaled true row deviation O(T²), changes to type aggregate diagonal and cross products are o(cT); constant type block compression error o(1), average diagonal unchanged in limit. Symmetrization within types gives real effective-weight dominated-fair moment e in the previously defined sense. Therefore e≤e_* and actual height bound gives C≥μ/e_*.

This reverse permits arbitrary within-pair slack and entirely irregular free vectors. It uses only finite fixed type/cluster data, q alignment of actual heights/OLD contrasts, same type normalized free means, and the original actual geometric feasibility; these extra alignment/equality conditions are not consequences proved for arbitrary unrestricted geometry.

## 4. The existing continuous Schur forward meets this broader reverse class

In continuous-effective-weight-schur-transfer.md, choose exactly the same q_j, s=Qτ and old W=Q W_Q, so both align correctly. For its real strong free factor in Q⊕Q⊥ coordinates, the Q block is

    A_Q⊥ C0^−1/2 = −(L0 w+L1 τ) pᵀ C0^−1/2.

Dividing group j row by w_j gives coefficient −(L0+L1 τ_j/w_j), constant within each type. Thus the projected strong-free normalized mean is exactly equal within every type. Projected common g component is (δ w_j+sqrt b τ_j)/v, divided by w_j again constant within type. Projected extra finite type directions are likewise constant within type (their normalized divide-w factor fixed within type). The strong and type modes are genuine free spaces and satisfy the desired mean property without additional constraints. Forward vectors are in this broader class and yield exact equality of all smaller pairs (although equality was not required in the definition).

Combined with the reverse, this proves **exact asymptotic variational optimum μ/e_*** for the specified arbitrary effective-weight q-aligned, equal type-weighted free-center class. Padding and same-margin row repair at nearby ratios work as in previous exact type bridges.

## 5. Previous classes become immediate special cases with relaxed free shapes

- q=1 in every singleton reduces to the finite-type shared high free vectors class. It no longer requires all smaller pair equality, because Slack and its vanishing type compression replace the earlier exact equality reverse proof.
- q_j=1/sqrt(g_j) uniformly within each group yields ω_j=g_j and exactly the earlier shared group old and height class. The reverse now allows arbitrary internal free vectors (their weighted mean is just ordinary group mean), not prescribed regular-simplex variations nor orthogonality. Only same-type free group mean equality is required. The earlier regular-simplex forward belongs to this broad class, so exact weighted dominated-fair variational optimum still holds.
- Nonuniform positive q opens continuous effective weights beyond integer group sizes; its proved forward has irregular Schur variation shape, and the reverse covers all arbitrary shapes under the same q-aligned height/old contrast and type-mean conditions.

The original unrestricted problem includes possibilities without those fixed finite type/cluster alignment conditions. This theorem is not an unrestricted lower to the proposed replacement invariant. It does, however, rule out smaller-pair slack as a way to escape these broad finite-type variational characterizations, and suggests where the genuinely unrestricted gaps remain: alignment of old contrasts/heights with low free kernel modes, and possible microscopic weak modes not reducible to finite type means.