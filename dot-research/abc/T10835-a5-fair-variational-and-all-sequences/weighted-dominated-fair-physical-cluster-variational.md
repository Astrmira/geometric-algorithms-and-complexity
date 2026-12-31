# Weighted dominated-fair transport and exact finite-type-center cluster geometry

This is the broadest finite-type construction/variational class established here. It combines unified-weighted-isotropic-physical-transfer.md (arbitrary margins and clusters) with dominated-fair-physical-type-variational.md (extra microscopic type modes). The unrestricted A5 arithmetic formula Conjecture A was truly refuted by fair-type-free-geometric-counterexample.md, and remains refuted by the stronger margin supplement. The theorem below proposes a richer attainable variational mechanism without claiming it exhausts unrestricted geometry.

Fix finitely many types a=1,...,k with positive rational proportions π_a, positive integer cluster sizes g_a, positive rational group margins m_a. Put γ=Σπ_a g_a, μ=Σπ_a m_a>γ, and take admissible T clusters with T_a=π_aT, H=γT high actual labels, M=μT, K=M−h, N=K−H, fixed h≥1, now r=T−k. Let D=diag(g_j) on the T groups, u=√g/√H and P=I−uuᵀ. Type-constant orthonormal basis χ_a=1_a/√T_a has u represented by v_a=√(π_a g_a/γ); its centered part W has dimension k−1 and projector P_W; within-type contrast projectors P_a satisfy P=Σ P_a+P_W.

For actual row-one nonnegative M×T transport tables V with same fixed column margins m_j, center by A=V−1 mᵀ/M and normalize on right by D^−1/2. Symmetrize within each type. A **weighted spectrally dominated fair limit** e0>0 means:
- per-group expected squared-entry energy tends to g_j e0 after type symmetry;
- the k×k type-constant compression of H0=E[(A D^−1/2)ᵀ(A D^−1/2)] tends to Ktype with 0≼Ktype≼e0(I−vvᵀ).

Let e_wdom be the supremum of attainable limiting energies.

The actual geometric subfamily consists of the stated H high labels in T groups, each group sharing one per-individual height s_j and one old contrast W_j, satisfying m_j=M g_j s_j/S, S=Σ_j g_j s_j. Every group's free vectors have a center z_j and centered regular-simplex variation η_jl of norm² b(g_j−1)/g_j, variations mutually orthogonal and perpendicular to all centers. Centers are exactly equal within each type (arbitrary orientation); low heights zero. Require all within-smaller distinct dots EXACTLY a, and actual free dimension ≤K−1−r. Then

    lim_{T admissible→∞} c_min,class h²/[4K(T−k)] = μ/e_wdom.

The reverse statement uses exact smaller pair equality and shared group old score/height, prescribed free variations, and within-type equality of free centers. These are extra class conditions, not unrestricted geometry assumptions.

## 1. Forward physical construction

Take any attainable e0 and fixed C>μ/e0. Regularize the abstract mixture by a small fixed admixture η>0 of the exact weighted isotropic reference from unified-weighted-isotropic-physical-transfer.md (centered rows q0 Oᵀ P D^1/2, enough small q0 to preserve same margins, row sums one). Its type covariance is q0²P on W and its group diagonal averages g_j q0²+o(1). Thus new fair energy eη=(1−η)e0+ηq0² is arbitrarily close to e0, and all nonzero type eigenvalues are now bounded below on W while still at most eη in the limit. Pick η small so C>μ/eη; choose fixed θ<1 close one so e=μ/(Cθ²)<eη. Choose c even with c h²/(4Kr)→C and S=hδθ/(2sqrt b), s_j=S m_j/(M g_j), e_K=b/(cS²)→e, α²=e_K/eη.

The population weighted centered H0 decomposes as

    H0=Σ_a λ_a P_a+H_W,

with λ_a=eη+o(1) (type diagonal normalized by g, same-type off raw O(1/T) after symmetry) and H_W supported W, with a fixed positive lower eig bound, asymptotic upper≤eη. Define ρ_T=max(0,λ_max(H_W)−eη)+T^−1=o(1) for W nonempty. 

Use common free direction g_axis and low z_low=−v g_axis+regular N-simplex variations with v²=(h+T_actual_high)δ/N=(h+H)δ/N. High group common direction component t_j=(δ+sqrt b s_j)/v, additional type center directions below, and their prescribed free within-group regular simplex variations. The pre-extra-center normalized AGGREGATE old score Gram target is

    c S² Gpre=bD−D[δ J+sqrt b(s1ᵀ+1sᵀ)+ssᵀ+ttᵀ]D.

Here target aggregate actual old contrasts are g_j W_j. Its D^−1/2 normalization G̃pre has the exact formulas of unified-weighted-isotropic-physical-transfer.md, with s̃=D^1/2 s, s̃·u=S/√H, ζ=(1+b/v²)/(c S²)=Θ(T):

    P G̃pre P=e_K P−ζ(Ps̃)(Ps̃)ᵀ.
    uᵀG̃pre u=Θ(1/T)>0,
    ||P G̃pre u||=O(1/T),

and Ps̃∈W (fixed group height within every type), ζ rank-one correction O(T^−2) in operator norm.

Choose the desired normalized ACTUAL old covariance on P as

    Gperp=e_K Σ_a P_a + α²(H_W−ρ_T P_W).

It is uniformly positive definite on P. The additional normalized free-center Gram required is

    F= P G̃pre P−Gperp
      =α²(eη P_W−H_W+ρ_T P_W)−ζ(Ps̃)(Ps̃)ᵀ.

This is PSD of rank k−1 (trivial rank zero for k=1); the first term has min eigen ≥α²/T on W, dominating the Θ(T^−2) correction. Choose vectors ṽ_j in a true k−1 dimensional free space with Gram c S²F, then define v_j=ṽ_j/√g_j. F annihilates u and all within-type contrasts, so ṽ_j (and v_j since g equal within type) constant per type and Σ_j g_j v_j=0. Per-point norms O(T^−1/2) because F supported on W and type sizes Θ(T). Place this space perpendicular to common g_axis and all cluster and low simplex variations. Actual centers z_j=t_j g_axis+v_j. In D normalization, their added type Gram is exactly cS²F.

Let G̃=G̃pre−F. Its P block Gperp; u scalar and cross unchanged and Schur positive Θ(1/T) as in unified transfer. The nonscalar population componentwise correction already proved in fair-type-free-geometric-counterexample.md applies to normalized centered F_l=A_l D^−1/2: sample c/2 actual mixture tables and duplicate; Bernoulli-Bernstein + type symmetry yields mixed-entry small covariance error around H0. Extend H0 by eη uuᵀ and empirical likewise. Desired extension Gperp+e_K uuᵀ differs from α² population extended matrix by

    Σ_a(e_K−α²λ_a)P_a−α²ρ_T P_W,

which has diagonal o(1), off o(1/T). Its nonscalar corrected whitening R therefore equals α I plus diag o(1), off o(1/T), by the resolvent/Neumann analytic lemma. Exact P-space Gram is Gperp. Complete u block with same paired ±f and w,σ Schur factors as unified transfer, giving entry perturbation O(T^−3/2). Multiply back by D^1/2; since group sizes fixed bounded, it preserves the mixed-entry errors and positive constant/T floor m_i/M. Thus all corrected actual group tables are nonnegative, have unchanged exact columns m_i, and old group scores realizable via the exact simplex score mapping. Assign per-individual group aggregate contrast divided by g_j. Their scores satisfy actual ≥b old-across bound.

The desired target G̃ renders exact group old dot products once both components of actual center free Gram are included. Within each group the prescribed regular simplex variation reduces full unit dot by b; distinct groups' variation dot is zero, so all smaller high pair dots a. Low-low and high-low equality follow unchanged because added type centers orthogonal to low variations/common axis. All actual units and mean constraint hold. Free dimension

    1+(N−1)+Σ(g_j−1)+(k−1)=K−T+k−1=K−1−r.

Thus every C>μ/e0 is realized in the stated class.

## 2. Reverse: dominated spectral condition is forced IN THE CLASS

Given a bounded-C actual sequence, each type has two distinct groups eventually. Their group centers are identical by class assumption; their within-group variations across distinct groups are mutually orthogonal and to all centers. Actual pair upper then implies ||z_type||²≤−δ−2√b s_j+(cM−1)s_j²=O(δ) since s_j=O(T^−2). Actual high individual norms and variation norms therefore force ||W_j||²=b/g_j−O(δ). Their group old score square energy and actual height bound give S=Θ(1/T) as before. Along a subsequence e_K=b/(cS²)→e>0. Normalized actual group shifted score Gram diag tends g_j e, as needed.

Aggregate all actual high labels in each group to one vector (sum, not average); its variation vectors sum zero. Because ALL smaller pair dots equal a by class assumption, the aggregate full vector Gram is exactly bD+a ggᵀ; its diagonal g_j+b? explicitly g_j+g_j(g_j−1)a=b g_j+a g_j². Subtract actual aggregated height-axis and center-free Gram, and D-normalize; on P the normalized actual old aggregate contrast Gram therefore satisfies

    P [D^−1/2 Waggᵀ Wagg D^−1/2] P
       = bP−P s̃ s̃ᵀ P−P Z̃ P ≼ bP,

where s̃_j=√g_j s_j and Z̃ is PSD Gram of √g_j z_j. This crucial PSD condition is NOT assumed from pair inequalities alone; it follows from their exact equality in this class. Normalize by cS², giving type-centered covariance ≤e_K I_W.

The actual physical group-score tables may have nonunit row sums; repair via shrink+column/row deficit fill preserving actual fixed m_j, as in previous proofs. Aggregate type diagonal/cross energy changes divided by cT are o(1), hence D-normalized fixed-k type compression also operator o(1). Columns' fixed margins remain m_j and after type sym each diagonal tends g_j e. Passing to a convergent compression gives weighted dominated-fair K≤eP_v in limit. Thus e≤e_wdom, and actual height bound gives C≥μ/e_wdom. This is a reverse solely for the stated type-center / variation / within-equality class.

Padding of abstract limits over sparse admissible counts to all admissible sizes uses block repetition, any fixed-margin exact residual mean tables, type permutations, and aggregate moments as in the previous proofs. The q0 weighted isotropic reference gives e_wdom>0. Therefore forward+reverse give the asserted exact variational class. It generalizes both the unweighted dominated-fair and weighted isotropic transfer, while remaining a subfamily of unrestricted original geometry.

## 3. Universal strict upper below single-column cap when uniform transport has an arithmetic defect

This bound applies to ALL abstract weighted FAIR patterns, even without the spectral domination condition. Write e_U=e(μ) for the exact Euclidean uniform collision energy, f(x)=floor x+frac(x)^2. Any attainable weighted fair energy satisfies e≤f(μ): if e≤μ/2 then e<f(μ) (μ>1), while if e>μ/2, every non-singleton margin satisfies m_j≥g_j e≥2e>μ, from its actual diagonal square sum≤margin. Unless all clusters are singleton, some singleton of margin below μ is then necessary by mean margin μ; if all are singleton some has margin≤μ. Its column cap e≤f(m_j)≤f(μ).

For e>μ/2, put y=f^−1(e)≤μ (positive, f strictly increasing). Every singleton margin m≥y by the column cap, and every nonsingleton margin m≥g e≥2e>y. If σ is the nonsingleton proportion by group count, average margin μ therefore implies

    σ ≤ (μ−y)/(2e−y),
    Σ_a π_a(m_a−μ)_+ = Σ_a π_a(μ−m_a)_+ ≤ μ−y.

In any abstract table retain one representative per cluster with score column V_j/g_j. Their actual row sums≤1, their column sums are m_j/g_j, and their expected squared energy per total cluster count is at least (1−σ)e (singleton columns alone; actual other energy nonnegative). Trim columns above μ=M/T, losing squared energy at most twice the excess mass because entries≤1; total column excess per T≤Σπ(m_a−μ)_+≤μ−y. Then fill equal row and column deficits to a real uniform M×T row-one table without decreasing remaining entries. Its squared energy bound is T e_U. Taking limits yields

    (1−σ)e ≤ e_U+2(μ−y),
    e[1−(μ−y)/(2e−y)] ≤ e_U+2(μ−y).                 (S)

This is a universal scalar upper envelope for weighted fairness, independent of spectral assumptions. In particular when e_U<f(μ), even the supremum over arbitrary fixed finite margin/cluster types and proportions of weighted fair energies is STRICTLY less than f(μ): if a sequence of energies tended to f(μ), then y→μ and σ→0 by the first bound, so (S) in the limit would give f(μ)≤e_U, contradiction. This quantitative stability also prevents choosing more and more extremely heterogeneous types to asymptotically saturate the single-column cap in this finite-type mechanism. When e_U=f(μ), the simple strict type rigidity from isotropic-weighted-universality-conjecture.md applies even without spectral assumptions.

This is NOT a universal bound for arbitrary original A5 configurations; it is a rigorous upper on the broader finite-type weighted transport surrogate with an exact physical bridge for its spectrally dominated class. The true unrestricted arithmetic obstruction proved previously remains distinct.