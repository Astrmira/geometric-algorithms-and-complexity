# Continuous effective cluster weights via an exact Schur free-space construction

This forward theorem expands the true geometric competitor mechanism beyond standard regular-simplex free clusters. It uses genuine irregular free configurations. It does not claim a reverse or unrestricted optimum.

Fix finitely many types a with positive rational proportions π_a, positive rational group margins m_a, physical integer sizes g_a≥1, and **real effective weights** ω_a with ω_a=1 if g_a=1, and 1<ω_a≤g_a if g_a≥2. Let μ=Σπ_a m_a>γ_phys=Σπ_a g_a. Use admissible T groups, physical high count H=γ_phys T, M=μ T, K=M−h, N=K−H, fixed h≥1, r=T−k for k types. For each group j choose a strictly positive real unit vector q_j in its g_j coordinates such that

    w_j = Σ_i (q_j)_i = sqrt(ω_j).

Every effective value in (1,g] for g≥2 is attainable by varying a positive unit vector continuously from almost one-coordinate concentrated to uniform; for singleton use q=1. Let Q be the H×T matrix of these q_j on disjoint label supports, so QᵀQ=I, Qᵀ1_H=w. Put H_eff=Σ_j ω_j, D_eff=diag(ω), u=w/√H_eff and P=I−uuᵀ on group coordinates.

Suppose there is an abstract weighted dominated-fair transport limit e0>0 using group sizes REPLACED by effective weights ω_a: actual M×T row-one V≥0, fixed columns m_j, with mean diagonal squared energies ω_j e0+o(1); after type symmetry the centered Gram normalized by D_eff^−1/2 has k-type compression bounded above by e0 I on the centered type subspace (as in weighted-dominated-fair-physical-cluster-variational.md). Then any fixed normalized cost C>μ/e0 is attained in genuine unrestricted original A5 geometry for all admissible large T, with saving at least r=T−k. The integer physical sizes determine the free dimensions; the REAL effective weights determine the transport condition.

## 1. Chosen heights and exact orthogonal target of all high labels

Choose θ fixed with e=μ/(Cθ²)<e0, c even Θ(T²) with c h²/(4Kr)→C, S=hδθ/(2sqrt b), group mode heights τ_j=S m_j/(M w_j), and actual individual heights s=Q τ. Then Σ high s_i =wᵀτ=S, each s_i positive O(T^−2). Actual low heights zero. All weights/margins and group sizes fixed finite types. Set the low free vectors −v g_axis plus regular N-simplex variations, v²=(h+H)δ/N and squared simplex radius a−v²>0. High common direction coordinate t_i=(δ+sqrt b s_i)/v. This makes high-low and low-low full dots exactly a independently of the remaining high-only orthogonal coordinates (placed perpendicular to g_axis and all low variations).

The target Gram for all HIGH components orthogonal to the common axis and common g_axis (including old contrasts and all additional high-only free directions) is

    A=bI_H−δ1 1ᵀ−sqrt b(s1ᵀ+1sᵀ)−ssᵀ−ttᵀ.

Indeed this target plus actual e-axis and common t_i g_axis components gives the exact desired full high Gram bI_H+aJ. Write A in the precise form

    A=b I_H−L0 11ᵀ−L1(s1ᵀ+1sᵀ)−L2 ssᵀ,
    L0=b/(h+H), L1=sqrt b M/(h+H), L2=1+ M N/(h+H).

These coefficients follow by substituting t=(δ 1+sqrt b s)/v and b=Mδ, N=K−H, M=K+h.

Let p=(I−QQᵀ)1, R0=||p||²=H−H_eff, and denote the orthogonal decomposition Q-space ⊕ its perpendicular in R^H. Because s=Qτ has zero perpendicular component, the blocks of A are

    A_QQ = bI_T−L0 wwᵀ−L1(τwᵀ+wτᵀ)−L2 ττᵀ;
    A_Q⊥ = −(L0 w+L1 τ) pᵀ;
    A_⊥⊥ = b I_⊥−L0 p pᵀ.

The perpendicular block C0=A_⊥⊥ is uniformly positive definite: its only potentially changed eigenvalue is b−L0R0=b(h+H_eff)/(h+H)>0, bounded away from zero since H_eff≥T and physical sizes fixed. If H=T the perpendicular space is empty, and all formulas have the natural R0=0 convention.

Take the following genuine PSD Gram of new high-only free vectors, in the same block basis:

    Zstrong = [[A_Q⊥ C0^−1 A_⊥Q, A_Q⊥],
               [A_⊥Q,                C0]].

It is a product of a matrix with H−T columns and its transpose (vertical blocks A_Q⊥ C0^−1/2 and C0^1/2); rank exactly H−T. Thus it is an actual realizable free component in H−T dimensions, with all its own weak cross-cluster components counted. The remaining required Gram A−Zstrong is supported EXACTLY in the Q-space; its matrix there is the Schur complement S_Q=A_QQ−A_Q⊥ C0^−1 A_⊥Q.

## 2. Exact effective-weight Schur identity

Since pᵀ C0^−1 p=R0/(b−L0R0), direct expansion gives

    S_Q=b I_T−L0' wwᵀ−L1'(τwᵀ+wτᵀ)−L2' ττᵀ,
    L0'=L0 b/(b−L0R0)= b/(h+H_eff),
    L1'=L1 b/(b−L0R0)= sqrt b M/(h+H_eff),
    L2'=L2+L1² R0/(b−L0R0)=1+ M(K−H_eff)/(h+H_eff).

The last identity uses N(h+H_eff)+M(H−H_eff)=(h+H)(K−H_eff). In other words, the Schur complement is EXACTLY the weighted group normalized old-contrast target from the previous bridge, but with physical H replaced by the continuous effective quantity H_eff. This is not a first-order regular-simplex approximation.

Normalize Gpre=S_Q/(cS²). Define e_K=b/(cS²)→μ/(Cθ²)=e. Since τ·u=S/√H_eff, the group target satisfies

    P Gpre P=e_K P−[L2'/(cS²)](Pτ)(Pτ)ᵀ,
    ||P Gpre u||=O(T^−1),
    uᵀ Gpre u=(δ/(cS²))[
       h M/(h+H_eff)(1−θ)
       − X²/(M H_eff) − (K−H_eff)X²/((h+H_eff)H_eff)
    ]=Θ(1/T)>0,

where X=sqrt b S/δ=hθ/2. P-block correction norm O(T^−2), entries O(T^−3), because τ_i=O(T^−2), L2'=Θ(T), cS²=Θ(1). The cross bound follows as in the previous weighted bridge by the prefactor L1'√H_eff+L2' S/√H_eff=O(√T) on Pτ, whose norm O(T^−3/2). Thus the effective-weight target has the same positive Schur margins as before for fixed θ<1; all counts in denominators fixed positive ratios asymptotically.

## 3. Real nonnegative old scores and optional type-mode deficit filling

Regularize the weighted abstract population with a small fixed amount of the same-margin positive isotropic reference as in weighted-dominated-fair-physical-cluster-variational.md, using D_eff in place of D. This makes its type covariance on the centered type subspace uniformly positive (unless that space is empty), preserving domination, and changes e0 by arbitrarily little. Choose regularization and θ so the limit e=μ/(Cθ²) is strictly below the regularized fair energy. All weights are bounded positive reals, not necessarily integers; the earlier reference matrix construction, mean, type basis, entrywise Bernstein and mixed-norm argument depend only on those bounded values, not integrality. Real m can be perturbed near fixed margins just as before. 

The empirical normalized centered score matrices F_l=(V_l−1 mᵀ/M) D_eff^−1/2 satisfy F_l u=0. Let H_W be the normalized population type-centered compression and P_a the within-type contrast projectors, with P=ΣP_a+P_W. The group heights τ are constant within type, so Pτ∈W. Choose ρ_T=o(1)≥max(0, λ_max(H_W)−regularized e0)+1/T, and α²=e_K/(regularized e0). Set desired group OLD Gram on P,

    Gperp=e_K Σ P_a+α²(H_W−ρ_T P_W).

Then F_type=P Gpre P−Gperp PSD rank k−1, exactly as in the weighted dominated bridge: strict α²/T gap wins over the O(T^−2) correction. Choose genuine group Q-coordinate type free vectors Gram cS²F_type, map them into high actual labels by Q (i.e. a group's actual individual receives (q_j)_i times its group mode vector). This is a separate free space, perpendicular to Zstrong/common g/low variations. If k=1, no extra modes.

The remaining group old target G=Gpre−F_type has bounded positive P block, and positive u-Schur complement by Section2. Use the exact nonscalar mixed-entry score correction and paired ±f completion of the previous weighted dominated bridge. They apply unchanged to D_eff: population H0 normalized type compression positive after regularization, within-type eigen→regularized e0, target differs by small-mixed correction on P, and u cross O(1/T). After undoing D_eff normalization the corrected group tables Vhat_l retain exact column sums m_j and nonnegative entries (constant positive margin/T floor, off correction=o(1/T), added u term O(T^−3/2)). This realizes actual group aggregate old contrast vectors with Gram cS² D_eff^1/2 G D_eff^1/2. Divide group j aggregate by w_j and distribute to individual i proportionally to q_ji. Their actual old Gram in H coordinates is Q(cS² G)Qᵀ. The old simplex score construction is valid with those exact zero-sum columns; shifted score of individual (j,i) is S (q_ji/w_j) Vhat_l[:,j]≥0, and its fixed per-part column total gives exactly s_ji=S (q_ji/w_j) m_j/M. Thus original old-to-high cross lower b is genuine, not inferred just from a Gram.

## 4. Actual rank, all pair constraints, and implication

Combine common height-axis, t_i g_axis, actual strong free component Zstrong, extra type component Q(cS² F_type)Qᵀ, and actual old Q(cS² G)Qᵀ. Their total high Gram is bI+aJ EXACTLY by Schur identity

    Zstrong+Q(cS² G+cS² F_type)Qᵀ
      = Zstrong+Q S_Q Qᵀ = A.

All high units/distinct pair requirements hold. Low and high-low exact pairs were verified in Section1 since the high-only components are perpendicular to low variations and g_axis. The global smaller mean formula and height bound are genuine as before (θ fixed<1 guarantees positive orthogonal mean). Old-to-low cross equals b.

Actual free dimension is

    N common+low variation + (H−T) strong Schur free + (k−1) type free
    = K−T+k−1 = K−1−r.

No hidden high variation modes are omitted: Zstrong is a real PSD factor of exactly rank H−T. Its high variation vectors need not form separate centered regular simplexes, and may have weak cross-group couplings; this is permitted by the unrestricted original problem. Additional type modes also have real counted dimension. Thus this construction is a true unrestricted A5 upper mechanism.

Unlike the earlier integer-weighted regular-simplex bridge, the physical group sizes g_a determine only dimension count and upper limit on effective weights. Any finite real effective weight ω_a within the stated range is possible. Their abstract transport margins/energy covariance use ω_a continuously. This opens a new finite-type competitor space that may improve the integer-weighted dominated-fair candidate. We have not proved a reverse for arbitrary irregular free shapes or found a new superior continuous-weight pattern yet. The earlier strict actual counterexamples remain valid (take all singleton q=1).