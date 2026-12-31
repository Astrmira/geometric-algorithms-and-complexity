# Unified weighted isotropic transport bridge with arbitrary fixed type margins

This theorem combines and genuinely extends isotropic-physical-collinear-transfer.md and weighted-isotropic-physical-cluster-transfer.md. It allows simultaneous varying cluster sizes and nonuniform per-label heights. It gives a complete thermodynamic characterization of a specified real geometric subfamily and a precise falsification criterion for the separately stated universality conjecture. It does not assert an unrestricted A5 optimum.

Fix finitely many rational proportions π_a>0, positive rational normalized group margins m_a>0, and positive integer group sizes g_a. They satisfy

    γ=Σπ_a g_a, μ=Σπ_a m_a>γ.

Take admissible T→∞ with all counts integral, T clusters of the given types, H=γT high actual labels, M=μT, K=M−h with h≥1 fixed, N=K−H and r=T−1. Constants δ,a,b as in the earlier physical model. Let g,m be lists over T clusters, D=diag(g), u=√g/√H, P=I−uuᵀ.

The abstract moment problem permits mixtures of genuine row-one M×T tables V ≥0, every column sum m_j fixed, with limiting energy e0 specified by uniformly

    (E VᵀV)_jj = g_j e0+o(1);
    (E VᵀV)_ij = [m_i m_j/μ−e0 g_i g_j/γ+o(1)]/T,  i≠j.     (U)

Let e_* be the supremum of such positive limiting energies. Define the physical subfamily as follows:
- all actual labels within cluster j have height s_j>0 and same old contrast W_j, with normalized group margin m_j=M g_j s_j/S, S=Σ_j g_j s_j; low heights zero;
- their free vectors are t_j g_axis+η_{jk}, with collinear group centers (arbitrary lengths), and centered regular-simplex variations η within each cluster of squared norm b(g_j−1)/g_j, variation spaces mutually orthogonal between clusters and to g_axis;
- low free vectors arbitrary subject to original geometry and free dimension bound K−T.

Then the exact normalized asymptotic optimum in this specified class is μ/e_*:

    lim_{T admissible→∞} c_min,class h²/[4K(T−1)] = μ/e_*.

This includes no assumed zero old centroid, and no uniform margin requirement.

## 1. Forward exact construction

Given any attainable e0 and fixed C>μ/e0, choose θ∈(0,1) with e=μ/(Cθ²)<e0, choose c even and c h²/(4Kr)→C, and set S=hδθ/(2sqrt b), s_j=S m_j/(M g_j), e_K=b/(cS²)→e. All high s_j=O(T^−2), total S=Θ(T^−1), fixed positive type data.

Low free vectors are −v g_axis plus centered N-simplex variations, v²=(h+H)δ/N; high centers are t_j g_axis with t_j=(δ+sqrt b s_j)/v. Their prescribed group variations are perpendicular to all low variations. The true low-low and high-low full dots equal a by the same exact formulas as the earlier bridges. To realize all unit/high pair equalities, desired shared old vectors have norm and products

    ||W_j||²=b/g_j−δ−2sqrt b s_j−s_j²−t_j²,
    W_i·W_j=−δ−sqrt b(s_i+s_j)−s_i s_j−t_i t_j  (i≠j).

Within a cluster the prescribed regular-simplex variation reduces the full dot from 1 by exactly b. Aggregate old vectors g_j W_j must therefore have Gram

    cS² G = bD − D[δ J+sqrt b(s1ᵀ+1sᵀ)+ssᵀ+ttᵀ]D.

Put s̃=D^1/2 s, t̃=D^1/2 t and G̃=D^−1/2 G D^−1/2. Then s̃·u=S/√H and t̃=(δ√g+sqrt b s̃)/v, and

    cS² G̃=bI−(δ+δ²/v²)√g√gᵀ
      −sqrt b(1+δ/v²)(s̃√gᵀ+√g s̃ᵀ)
      −(1+b/v²)s̃s̃ᵀ.

This is exactly the P/u-block target from the unweighted bridge, with T in those height/mean formulas replaced by H and the all-one vector replaced by √g. Explicitly

    P G̃ P=e_K P−[(1+b/v²)/(cS²)](Ps̃)(Ps̃)ᵀ,

whose difference from e_K P has operator norm O(T^−2) and entrywise O(T^−3). The cross vector P G̃ u has norm O(T^−1), since its prefactor on Ps̃ is O(√H) and ||Ps̃||=O(T^−3/2). With X=sqrt b S/δ=hθ/2,

    uᵀ G̃ u=(δ/(cS²))[
      h M/(h+H)(1−θ) − X²/(M H) − (N/(h+H)) X²/H
    ]=Θ(1/T)>0.

The bracket's limit is h μ/γ(1−θ)>0. Thus the Schur complement over P is positive Θ(1/T).

Now independently sample c/2 abstract tables and duplicate each. For V_l, center A_l=V_l−1_M mᵀ/M, and normalize F_l=A_l D^−1/2. These have column sums zero separately and F_l u=0. The weighted target moments (U) imply their population Gram is e0P plus diagonal o(1) and off-diagonal o(1/T), because the fixed centering Gram removes m mᵀ/M and D scaling divides each g. Each nonnegative table Gram entry is bounded by fixed max m; its off expectation is O(1/T). Scalar Bernstein plus union bound exactly as in the unweighted bridge gives chosen empirical H_F=(1/c)ΣF_lᵀF_l=e0P+E, with E symmetric, Eu kernel, maxdiag o(1), maxoff o(1/T), absolute row/column-sum norm o(1).

Apply the already-proved analytic mixed-entry correction to H_F+e0 uuᵀ and P G̃ P+e_K uuᵀ. With

    R=(H_F+e0 uuᵀ)^−1/2 (P G̃ P+e_K uuᵀ)^1/2,

we have R=α_K I+F', α_K=√(e_K/e0)→α∈(0,1), diag F'=o(1), off F'=o(1/T), and R commutes with P. Set B_l=F_l R, so its exact aggregate Gram is P G̃ P. Choose per-part f_l of zero sum, norm1, max entry O(M^−1/2), opposite on duplicate pairs, giving global exact orthogonality to B_l. Let

    w=(P G̃ P)^−1 P G̃ u ∈ P,
    σ²=uᵀG̃u−(P G̃ u)ᵀ(P G̃ P)^−1 P G̃ u=Θ(1/T)>0.

The block Cholesky completion

    Htilde_l=[B_l+(B_l w+σ f_l)uᵀ]D^1/2

has exact aggregate Gram G and each column sum zero. Its added u-term is entrywise O(T^−3/2), since bounded row norm B_l, ||w||=O(1/T), σ=O(T^−1/2), max|f_l|=O(T^−1/2), and u_i=O(T^−1/2), bounded g_i. The nonmean part can be written A_l D^−1/2 R D^1/2. Conjugating by bounded diagonal D preserves scalar α_K leading term and small entry errors. Thus Vhat_l=1_M m^T/M+Htilde_l is nonnegative: its entry contains a nonnegative (α_K+o(1))V_lji, positive constant/T floor (1−α_K+o(1))m_i/M, off error o(1/T) since each A row l1≤2, and u-term o(1/T). It has exactly the fixed column sums m_i; arbitrary corrected row sums are physically admissible.

For each old M-simplex part map the zero-sum group contrast scores sqrt b S Htilde_l[j,i] through the exact simplex tight frame. The actual aggregate old contrast Gram becomes cS²G, as desired. Giving each individual in cluster i the aggregate contrast divided by g_i yields shifted score S Vhat_l[j,i]/g_i≥0 after subtracting true mean s_i=S m_i/(M g_i). All actual smaller-to-old across dots therefore ≥b. The exact target W products give all high unit and within-high dots (inside clusters via variations, between clusters via center/old products); low/high and low/low already checked. Full mean orthogonal norm hδ(1−θ)/K−S²/K²≥0 follows from exact smaller Gram and fixed height mass. Free dimension 1+Σ(g_j−1)+(N−1)=K−T. This is a genuine physical realization with normalized cost tending to C.

## 2. Reverse and all admissible sizes

Take a bounded-C sequence of actual representations in this class. Average each high group to remove its centered variations and then average over low labels. Their old contrast is zero and low free mean has norm²≤(h+H)δ/N. All t_j share one ray and t_j≥(δ+sqrt b s_j)/v=Ω(√δ) as in prior proofs. Distinct groups' free variation products vanish, so their true free-center pair upper is O(δ) since all s_j=O(T^−2), c=Θ(T²), M=Θ(T). Hence all t_j=O(√δ); physical unit norms force ||W_j||²=b/g_j+O(δ).

The true shifted group-score table Q has each column sum M g_j s_j=S m_j, with total normalized row deviation squares governed by ||Σ_j g_j W_j||²=O(1). Group old norm lower makes cM S²=Ω(T) by bounding total square energy by row sum squares, so S=Θ(1/T). Normalize Q/S and average old parts to find G⁰ with diag g_j e+o(1), e=b/(cS²) along a subsequence tending positive. The true pair bound with t_i t_j≥Nδ/(h+H) implies

    G⁰_ij ≤ m_i m_j/M − g_i g_j δ(1+N/(h+H))/(cS²)
          = [m_i m_j/μ−e g_i g_j/γ+o(1)]/T.

Repair each actual old-part normalized table by shrinking overfull rows and filling equal total column/row deficits, preserving precisely m_i. Scaled squared row deviations O(T²) imply aggregate type-diagonal or cross-product changes O(T^(5/2))+O(T²)=o(cT) as in earlier proofs; the bound covers same-type off by subtracting individual diagonals from type total square. Exact Gram row sums in repaired tables are m_i. For every type a, its total ordered off pairs per T sum π_a(m_a−g_a e)+o(1), exactly the sum of the finite type-pair target upper terms. Thus every target upper must saturate asymptotically in aggregate. Symmetrizing within types gives (U) for e; e≤e_*, and true height bound gives e≥μ/C.

Positive abstract energy exists for all fixed types: take T centered rows (q_0 Oᵀ P D^{1/2}) where O is the plane rotation of uniform unit v to u (identity off their span), adding mean mᵀ/M to every row and zero-centered additional M−T rows. Left row sums in the column-direction and all column sums of centered rows vanish because P D^1/2 1=0 and 1ᵀ OᵀP=0. Since v·u bounded below, the explicit rank-two rotation has off entries O(1/T), diagonal bounded near one; hence centered negative entries are O(q0/T), and any sufficiently small fixed q0>0 preserves nonnegativity by min m/M. After D normalization the centered Gram is q0² P exactly, hence (U) with e0=q0². Bound e_* above by column square caps.

Abstract limits on sparse admissible subsequences extend to all admissible sizes by repeating large but o(T)-sized realized blocks and filling any admissible remainder with exact row-one mean tables, then global type symmetrization; all aggregate normalized type moments change by o(1). This argument works for arbitrary fixed m,g and rational admissibility counts. Combining reverse and upper with arbitrary fixed slack proves the asserted exact variational equivalence.

In particular a future abstract weighted isotropic pattern with e0>e(μ) at any admissible fixed finite type data yields a true counterexample to the unrestricted geometric arithmetic Conjecture A, not merely an improved fair transport LP or unchecked Gram. Conversely an upper bound for all such abstract patterns controls this entire physical cluster subfamily, though not arbitrary within-cluster variation shapes or nonclustered free kernels.