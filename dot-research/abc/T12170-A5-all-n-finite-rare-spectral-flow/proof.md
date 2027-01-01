# Exact finite-rare spectral transport and spherical max flow at every reciprocal 1/n

This extends both the half-reciprocal finite-rare variational theorem and its unit-sphere max-flow interpretation to ALL integers n≥2. The main new issue is that a physical n-primary row can contain many rare types and extra low slots simultaneously. We show that at leading order its true interactions reduce to pairwise signed transfers plus removable external sources, without losing any achievable objective. Conversely every strict pairwise model is realized by genuine n-primary rows with two rare slots and n−2 ordinary slots. Thus the higher degree does not require a new hypergraph flow relaxation.

The theorem still concerns clean primaries with finitely many mesoscopic rare types; it is NOT an unrestricted coefficient theorem. It gives exact optimization variables for that broad architecture in every n, and a normalized sphere network with one universal parameter 2n.

## 1. Architecture and exact model

Fix a0=1/n, n≥2, C0=a0(1−a0), c=2(1−a0), integer q≥1. Actual arrays have q dedicated pure rows per column, exactly one residual primary each, every primary row exactly n distinct primaries summing to1, and all tails in separate δT row-one rows. Let ε=sqrt δ. Along δ↓0 there are r fixed rare types with proportion p_i/ε→P_i>0 and margin excess d_i/ε→h_i>0. All remaining low types have maximum excess oε and otherwise arbitrary type counts/weights/physical groupings. True type-average fairness and full dominated covariance are required. All row/column array members may be randomly mixed under fixed margins as usual.

Then the supremal achievable positive leading coefficient (e−a0²)/ε³ for this architecture, equivalently the gap coefficient since E baseline differs from a0² by Oδ², is exactly the following variational supremum:

    D≥0, P_i,h_i>0, L_i≥0,
    m_i=P_i h_i, D+Σm_i=1.
    0≤u_i≤P_i h_i²,
    b symmetric entrywise nonnegative,
    x antisymmetric, x_ii=0,
    −2a0 b_ij h_j≤x_ij≤2a0 b_ij h_i,
    g_i=u_i+Σ_j x_ij,    g_i≤2n L_i.
 
The matrix constraint is

    Q_00=C0 D²,
    Q_0i=C0 D P_i−L_i,
    Q_ij=C0 P_i P_j−m_i m_j−a0² b_ij,        (i,j≥1)
    Q≽0.

The objective G=Σu_i=Σg_i. The finite-r model is not globally convex in all parameters. Its physical interpretation of b is normalized actual rare-slot PAIR counts, not counts of rare-containing rows. For i≠j each unordered physical pair involving one slot of each type counts once; b_ii doubles the same-type pair count. No artificial comparison between two fragments of the same column arises (every primary row uses distinct actual columns).

For positive G one necessarily has D>0; otherwise Q_00=0 forces L=0, all g_i≤0, contradiction. As before h_i≤sqrt(C0) follows from Q_ii≥0, hence G≤sqrt(C0). The diagonal b_ii can be removed, improving Q, since same-type internal leading flow cancels.

## 2. Physical energy limits for arbitrary rare multiplicities

The first-order estimates of reciprocal-single-rare-arbitrary-low-exact-coefficient-rigidity.md and reciprocal-half-finite-rare-spectral-transport-variational.md extend to degree n as follows. All sums below normalized by T and averaged over actual arrays. Work on a subsequence with positive bounded coefficient g (global sharp upper already proved), and write y=z−a0 for every residual primary deviation.

Every primary z≤a0+d_i, and the n entries on its row sum1. Thus all primaries have mass a0+Oε≥a0/2. For low-only primary rows, deviations sum0, each positive≤d_max=oε. Their squared deviation sum is O(d_max δ)=oε³ in total; their tail raw squares bounded by (n d_max) times total low leftover on those rows, also oε³, because row deviations cancel. Exactly as before.

With score d_i on low and 1 on all rare, the true bilinear interaction estimate gives mixed row product Oδ·Oε=Oε³. Each high-containing row has actual high mass≥a0/2 and each low primary there at least a0/2. Therefore the total low margin excess budget over those low primaries is Oε³, and their positive shifts likewise. All their primary square and tail square errors are at most Oε times the sum of their positive shifts, negative magnitudes and margin budget. Nonnegative low energy forces the total negative shift magnitude Oε³ (otherwise its negative linear contribution dominates), exactly as in the single-rare proof. Thus ALL low primary squares and low tail raw energies together are oε³, and

    (1−Σp_i)(e−a0²) = 2a0 Σ_(all low primaries) y + oε³.

For all-rare indicator score, true Cross≤Oε². Every row with ≥2 rare primaries contributes a fixed positive amount to that physical interaction. Thus the number of such rows per T is Oε², and their total rare squared deviations Oε⁴. On single-rare rows its deviation is negative the sum of low deviations; total absolute rare deviations there Oε³, squares Oε⁴. Hence for each rare type total absolute primary shifts Oε³ and primary square deviations Oε⁴. Actual tail masses W=d_i−y then give per-type tail energy limits

    0≤u_i=lim raw tail squares/ε³ ≤P_i h_i²,

by sum W²=p_i d_i²−2d_iΣy+Σy². Its total tail mass divided by ε² tends to m_i. Take finite-dimensional subsequences for bounded quantities throughout.

The new feature is a multi-rare row containing BOTH several rare and some low slots. Its low positive deviations sum at most n d_max=oε per row, and there are Oε² such rows. Thus the aggregate POSITIVE low shift on all multi-rare rows is oε³; low negative shifts may have Θ(ε³) total.

## 3. Multi-rare row decomposition, external-source removal, pair flow capacity

In each multi-rare row match its rare negative deviation magnitudes to its rare positive deviations by arbitrary nonnegative pair transfers, until either all rare negative or all rare positive mass matched. A matched amount on any distinct rare slot pair is no larger than the actual recipient positive shift≤d_i, and has one direction only. Multiply such pair transfers by 2a0, because this is the coefficient of linear raw square energy. Aggregate distinct-type signed transfers and scale by ε³ to obtain antisymmetric x_ij (same-type matched shifts cancel in type aggregate). The normalized rare slot-pair counts divided by ε² are bounded by true Cross and row degree, so extract b_ij, with the diagonal doubled. The recipient capacity gives

    x_ij≤2a0 b_ij h_i,    x_ij≥−2a0 b_ij h_j.

In a multi-rare row, any unmatched POSITIVE rare deviation is obtained from the net negative low deviations there; denote its nonnegative linear-energy sum for rare type i by external amount e_i' (scaled ε³). Any unmatched NEGATIVE rare deviation instead requires positive low deviations, whose total on these rows is oε³ as shown above, so disappears at leading order. Consequently the rare multi-row aggregate primary deviation energy is net pair flow plus e_i', up to vanishing error.

Let g_i be the scaled linear energy gain of low primaries on rows containing EXACTLY ONE rare primary of type i. It may be signed. These are the rows where the rare type's linear contribution is exactly minus that low gain. High fairness is

    p_i(e−a0²)=2a0 Σ_(rare i) y + Σ_(rare i) y² + raw high tail energy.

Divide by ε³, left Oε, obtain

    g_i=u_i+Σ_j x_ij+e_i'.

Summing over rare types and using low total deviation identity gives the true overall coefficient g=Σu_i=Σg_i−Σe_i'. This extra source cannot improve the model objective: orient the signed pair flow into ordinary directed nonnegative edge flows. Treat each u_i as original source, e_i' as an additional external source, and any negative g_i as another additional source, with positive g_i as sink capacities. Conservation holds. Decompose paths and cycles; delete cycles and all paths originating at external sources. Preserve all original u_i deliveries, never increase any edge or sink flow. The remaining net signed pair flows satisfy original capacities, and new sink outputs g_i'≥0 satisfy g_i'=u_i+Σ_j x'_ij and g_i'≤max(g_i,0). This finite source-path argument also handles mixed rows with no low slots (then e_i'=0). Thus it suffices to retain the pairwise model without external sources; no lost objective.

## 4. True covariance necessity with pair multiplicities

Use rare indicator w_i and low score v_i=d_i/δ, zero on rare. Its weighted diagonal subtraction gives F_vv≤C0D²+o(1), since Σπv→D and Σπd²/δ≤d_max m_L/δ=o(1). Let L_i be limiting actual mixed row product B_(v,w_i)/ε≥0. It is bounded by PSD Cauchy or the disjoint-score bound. On single-rare-i rows the product is at least (a0²−o(1)) times the summed low margin score. Each low positive shift≤its margin, so the leading linear low gain g_i≤(2/a0)L_i=2n L_i. The external source deletion of section 3 can only decrease nonnegative sink demands, so this cap is retained.

In fact the mixed score contribution from multi-rare rows is oε, because their low margin budget ≤Oε²·n d_max=oε³, then divide by δ. Tail contribution oε since v≤d_max/δ and tail rows δT. Thus single-rare rows govern the leading L_i.

The true offdeficit F_(v,w_i)/ε tends C0 D P_i−L_i. The rare–rare Gram interaction limit on primary rows is a0² b_ij after dividing by ε², precisely because b counts actual slot pairs and every primary mass tends a0. This holds for k≥3 rare in one row, including duplicate types, with the doubled diagonal convention. Tail aggregate vector has mean m, and its actual second moment A≽mmᵀ by Jensen, with high raw tail squares oε². Therefore

    F_(w_i,w_j)/ε² → C0 P_i P_j−a0² b_ij−A_ij.

Use the same exact full margin identity as previous packet, uniform q. The rescaled deficit block on v,w_i/ε is PSD; increase low diagonal to C0D² and replace A by mmᵀ, obtaining exactly Q≽0. This proves model necessity for every physical sequence, no hyperblock relaxation left behind.

## 5. Strict rational sufficiency by actual degree-n primaries

Assume rational strict model: D>0, Q≻0, L_i>0, 0<u_i<P_i h_i², g_i<2nL_i, b_ii=0, every positive off b edge has strict interior flow. Density later covers boundary. Define λ_i=s L_i/(C0 D P_i) with a sufficiently small rational special-low fraction s>0 such that s<1/n and f_i=(n−1)λ_i∈(0,1) for all i. Set δ=1/k², p_i=P_i/k, high residual margin a0+h_i/k, low ordinary O proportion o=1−s−Σp_i. Low margins d_O=d_O^0/k³, d_S=(D/k²−o d_O)/s, with d_O^0 chosen below. Full mean exact. Append q pure rows per column.

**Rare pair rows.** For i<j take b_ij/k² rows per T, each containing one rare i and one rare j, with deviations

    x_ij/(2a0 b_ij k),   −x_ij/(2a0 b_ij k),

and exactly n−2 distinct ordinary O primaries a0. Omitting zero b edges. All masses positive for large k and within margins by strict flow capacities. Each row sums1, each actual column appears once. Their scaled net linear energy transfer is the exact x_ij. These also consume Oδ ordinary columns, whose primary deviation zero.

**Single-rare rows.** Rare i has p_iL=p_i−Σ_j b_ij/k² remaining primary columns. Take fraction f_i of these rows with one S and n−2 O, and 1−f_i with n−1 O (all distinct low columns). For g_i≥0, use S positive deviation

    [g_i/(2a0 f_i P_i)]/k²

in S-containing rows, others low deviations zero. This coefficient is <D/s because 2nL_i = 2a0 f_i P_i D/s and g_i<2nL_i. Hence within S margin for large k. If g_i<0, use common negative deviation [g_i/(2a0(n−1)P_i)]/k² on all n−1 low slots in every single-rare row of i; each feasible and small. The rare primary deviation is negative their sum, feasible since opposite positives O(k^-2)≪h_i/k. Their scaled total low linear gain is g_i+O(k^-1) in units k^-3. All these assignments feasible simultaneously because rare proportions O(k^-1), s fixed.

**Remaining low rows.** Each remaining S column gets a distinct primary row with n−1 O columns; all remaining O form groups of n. There are enough O by s<1/n for large k, and all rows together use every column once. On the ordinary S rows choose deviations −(n−1)x for S, +x for each O. On all-O use zero. Define G_S as the leading k^-3 coefficient of total low-S linear gain from single-rare rows:

    G_S=Σ_(g_i≥0) g_i + Σ_(g_i<0) λ_i g_i,
    G_O=G−G_S.

Let x0=(G_S/s−G)/c. Use two exact rational x choices (x0±1)/k³. Choose d_O^0>|x0|+2 to ensure positive O shifts within their margins. S positive shift if x<0 is O(k^-3) and within d_S~D/(s k²). All rows sum1. Each column's primary assigned once, total T/n primary rows, and leftover nonnegative tails must fill exactly δT rows. All counts integral by sufficient rational divisibility of T and k.

## 6. Tail construction and simultaneous exact fairness

The same grouping mechanism of reciprocal-half-finite-rare-spectral-transport-variational.md applies verbatim after observing that each rare i column on a *pair* row has leftover h_i/k+O(k^-1) (O(k^-2T) such columns) while each on a single-rare row has h_i/k+O(k^-2). Choose integer M_i with P_i h_i²/M_i<u_i<P_i h_i², and high split variants R_i=1 or M_i.

Each rare i tail is divided into R_i equal actual fragments, in R_i separate passes over rare columns. In each pass groups P_i R_i k distinct columns assigned to disjoint tail rows; number groups N/R_i, N=δT. Choose T so integral. Distribute the rare-pair-role columns evenly across groups so only O(1) per group; fill remaining slots with single-rare-role columns. Therefore every tail row has rare-i aggregate mass m_i+O(k^-1), uniformly across rows. Match groups from all types, sum rare mass 1−D+O(k^-1)<1. Fill each low column's leftover proportionally to remaining row capacities. All physical row sums and margins exact; low raw tails per col O(k^-4).

Randomize within types. For each high split configuration the two ordinary x endpoints give opposite leading low energy differences:

    E_S−a0²=[G_S/s−c ξ]/k³+O(k^-4),
    E_O−a0²=[(G_O+c s ξ)/(1−s)]/k³+O(k^-4),

where x=ξ/k³. The exact rational mixture equalizes them and has common leading low energy G/k³. Rare-i raw energy independent of x or other split counts, because fixed primary shifts and its own raw tail splitting. Its normalized primary linear sum leading is −g_i+Σ_j x_ij=−u_i; primary squared shifts O(k^-4). Therefore

    E_i(R_i)−a0²=[−u_i+P_i h_i²/R_i]/(P_i k²)+O(k^-3).

Its unsplit/multi-split energies strictly straddle all low common energies. Use the exact endpoint product-mixture repair from the half theorem: at min and max low common energies choose product high split weights making every rare exactly equal to that endpoint; final rational affine mix between these two distributions cancels low-minus-high difference. All true type margins fixed, all three-or-more type average energies exactly equal q+e, with e=a0²+G/k³+O(k^-4).

## 7. True full covariance and density

Full F constant-null; scaled principal block on special S and all rare types. No S-S primary rows, so F_SS→C0 s². Single rare i S-containing primary rows count f_i p_i+O(k^-2), product a0²+O(k^-2); no special slots on pair rows. Thus k F_iS→C0 s P_i−a0² f_i P_i=C0 P_i(s−λ_i), using a0²(n−1)=C0. Actual rare-pair primary interaction counts b_ij/k² and products→a0²; tail mass vector uniformly m+O(k^-1). Therefore k² F_ij→C0 P_iP_j−a0² b_ij−m_i m_j. Raw high tail diagonal contribution O(k^-3) negligible, exact fairness and rational comparator as above. Scale S score D/s and rare scores k; limit is exactly Q≻0, so actual full F PSD for all large k. This is the required real geometric candidate. The common coefficient tends G.

Remove b_ii always. Normalize

    β_ij=a0² b_ij/(C0 P_iP_j)=b_ij/[(n−1)P_iP_j],
    t_i=L_i/(C0 D P_i)−1.

The Schur complement is C0 11ᵀ−hhᵀ−C0β−C0ttᵀ. The exact boundary regularization of the n2 theorem works unchanged: ρ<1, h'=ρh,P'=P/ρ,D'=D,t'=ρt, β'=ρ²β+(1−ρ²)(11ᵀ−I). New Schur=ρ² old+(1−ρ²)C0 I≻0, preserves resource m. New b off≥old and h scales ρ, so scale x by ρ(1−η) to fit strict capacities; u by same factor, add tiny positive to old zeros. The neighbor cap is 2n L_i'=c D P_i(1/ρ+t_i), strictly greater than ρ times old c D P_i(1+t_i) for t_i≥−1. Thus strict inequalities can be enforced exactly as before. Rational approximations preserve strictness and mass relation by defining D after rounding. All objectives approached as ρ→1. This proves necessary/sufficient supremal equality in the finite-rare architecture for every n.

## 8. Unit-sphere exact maximum flow for all n

Put ξ_i=h_i/sqrt(C0); with bdiag0 the normalized Schur condition is

    11ᵀ−β−t tᵀ−ξ ξᵀ≽0.

Exactly as earlier there exist unit vectors ω_i=(ξ_i,t_i,k_i), with ξ_i>0 and β_ij=1−ω_i·ω_j=half squared chord. Conversely any such finite unit-sphere stock realizes the covariance block. For resource weights m summing1−D, the exact geometric max-flow capacities, dividing ALL energies by sqrt(C0), are

    normalized source i:       m_i ξ_i,
    normalized sink i:         2n D m_i(1+t_i)/ξ_i,
    normalized edge i→j:       2n m_i m_j(1−ω_i·ω_j)/ξ_i.

Indeed physical edge capacity 2a0 b_ij h_j, b=(n−1)P_iP_j β, so after normalizing by sqrt(C0) its coefficient c/C0=2n. Sink similarly. Negative sink output never needed by source-path deletion as before. Thus the all-n finite-rare optimum is exactly the outer sphere/resource max-flow supremum multiplied by sqrt(C0). This clean universal dependence on n is a substantial structural simplification.

The single-rare and coincident rare-scale exact optimum matches L_n^*. The full heterogeneous sphere-stock global maximization remains open (already nontrivial for n=2). The fully unrestricted original coefficient still requires removal of clean primaries and control of possible infinite-scale rare hierarchies. No result here asserts the upper for those excluded mechanisms.
