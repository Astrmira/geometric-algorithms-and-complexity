# Unrestricted finite-cost proportional saving: finite negative-cluster localization of the free spectral nullity

This is a cross-disciplinary necessary theorem for the same physical sharp multipartite model (fixed h≥1, M=K+h, c dominant M-parts, one K-part, δ=1/(2M−1), within dot≤a=(M−1)δ, across dot≥b=Mδ, actual unit Euclidean vectors). Saving r means free dimension ≤K−1−r beyond the forced old span. Consider any actual sequence with

    K→∞,       r/K→β∈(0,1),       c h²/(4Kr)=O(1).

No grouped common-free, equal-height, balanced transport or near-saturation assumption is made. The new conclusion describes where a positive proportional free-rank defect can live in a local graph spectral limit.

**Theorem.** After deleting o(K) extremely high-height labels from the free Gram, and taking a subsequence, there is a random rooted weighted negative-edge graph G with consistent countably many finite-degree strength layers. Its diagonal/free-norm marks and negative edges define a bounded positive semidefinite self-adjoint operator A on the ℓ² space of the root's full connected component. Let C(o) denote the full connected component (union of all strength layers). Then

    E [ 1_{|C(o)| finite AND ker(A|_{C(o)}) nonzero} / |C(o)| ] ≥ β.

In particular, for every integer m, the probability that the root belongs to a finite singular component of size ≤m is at least β−1/(m+1). The sampling law is unimodular, meaning it obeys equality of expected outgoing and incoming nonnegative mass transports. All infinite connected components have zero root spectral mass at zero, almost surely under this law. This locates the positive zero-spectral-atom density in finite negative-coupling clusters (including isolated zero-norm vertices), not in a giant diffuse infinite kernel.

This is a limiting necessary structure, NOT a claim that every finite physical matrix factors exactly into finite isolated singular blocks, that their weak small cross entries may be discarded without geometric effect, or that the proportional optimum is now known.

An explicit finite diagnostic is also obtained: given η>0, along the extracted subsequence one can choose a fixed positive negative-edge strength threshold ε and a finite size cap m such that, asymptotically, at least (β−η) times the number of surviving labels are distinct connected components of size ≤m in that threshold graph whose corresponding truncated diagonal-and-negative-edge principal matrices have smallest eigenvalue <η. These are approximate singularity certificates in a thresholded matrix, not exact zeros of the original finite physical Gram.

## 1. From actual heights to a sparse negative-edge spectral model

Use the exact previous geometric decomposition y_i=(sqrt b+s_i)e+W_i+z_i with s_i≥0, S=Σs_i≤hδ/(2sqrt b), free PSD Gram Z=(z_i·z_j), and

    Z_ii≤a<1/2,
    Z_ij≤−δ−sqrt b(s_i+s_j)+(cM−1)s_i s_j,   i≠j.

If S=0 and r≥1, the old one-dependence cross mean immediately contradicts true affine dependence; our proportional regime eventually has r≥1, so S>0. Put x_i=K s_i/S. Their mean is 1. Delete indices with x_i>K^(1/8); at most K^(7/8)=o(K) by their sum K. Retain n=K−o(K) labels, consider the principal Gram on them (still call it Z_K), with nullity at least r+1−o(K) by the free dimension budget. For the retained off-diagonal entries, their positive parts obey the uniform bound

    max positive offdiag ≤ c M S² K^(1/4)/K² = O(K^-3/4)=:η_K→0,

since c=O(K²), M=Θ(K), S=O(1/K) in the finite-cost regime. The total positive off-diagonal mass, ordered pairs, is at most cM S²=O(K) by summing products s_i s_j. Since Z_K is PSD, 1^T Z_K 1≥0, so the total absolute negative off-diagonal mass is at most its diagonal trace plus positive mass, also O(K)=O(n). Denote a uniform constant for this negative-mass bound by C₀.

Define A_K to keep the original diagonal and negative offdiagonals, with all positive offdiagonals replaced by zero. Its difference from Z_K has squared Frobenius norm at most η_K times the total positive mass, i.e. o(n). A_K need NOT itself be PSD; no such operation is asserted.

For ε>0 define the stronger matrix A_K^(ε) by additionally removing negative entries of magnitude ≤ε (keep edge weight −Z_ij on negative entries strictly below −ε). Then

    ||Z_K−A_K^(ε)||_F² ≤ o(n)+ε C₀ n.                 (1)

The two removed sign classes are disjoint; for weak negatives square≤ε absolute value. This is a quantitative spectral approximation uniform over the retained actual finite stock.

### Uniform strong-edge degree at each fixed strength

Importantly, each fixed-ε negative-edge graph has uniformly bounded maximum degree for large K, not merely bounded average. If a retained vertex l has m negative neighbors j of weight >ε, then their actual free vectors satisfy

    ||Σ_{j} z_j||² ≥ (m ε)²/a

by dotting their sum with z_l and using ||z_l||²≤a (if z_l=0 no such neighbor exists). The opposite upper bound is m a + m(m−1)η_K from the diagonal and positive offdiagonal bounds among the retained neighbors. For large K with η_K≤ε²/(2a) (one may use a≤1/2), this implies m≤2a²/ε². Thus a uniform integer D_ε exists. This prevents root-neighborhood loss at star centers and makes the local spectral limit rigorous without any unproved degree regularity assumption.

## 2. A compatible rooted graph limit, with threshold equality handled by marks

Use strengths ε_j=2^-j, j=1,2,... (or any decreasing strengths tending to zero). For each K and each j, form the actual retained negative-edge graph G_K^j of weights >ε_j. Root it uniformly at a retained label, retain the free Gram diagonal as its vertex mark in [0,1/2], and mark each edge by its positive weight in [ε_j,1/2] and by the discrete first level at which it is present (an integer ≤j). The layers are nested. These discrete level marks preserve the true inclusions even if a limiting weight equals a threshold; there is no need to reinterpret a boundary weight using a potentially discontinuous strict inequality after taking limits. They are an alternative to selecting a subsequence of strengths avoiding limiting atoms.

For every fixed j and graph radius R, the rooted marked R-neighborhood laws are tight on a compact space: degree is uniformly bounded by D_{ε_j} for large K, finitely many adjacency types are possible within that radius, and each weight/diagonal mark lies in a compact interval, with a finite discrete level mark. Diagonal subsequence extraction gives convergence of all these neighborhoods for every fixed j,R. Restrictions in radius and to smaller layers use the discrete marks and are continuous on the finite combinatorial types, so the limiting laws are compatible. The resulting projective system defines a rooted random countable vertex set and nested marked graphs G^j. One can see this directly by gluing consistent finite rooted balls along their marked restrictions, choosing isomorphic copies as necessary. G is their union, keeping the root's full union connected component. Every G^j is locally finite, although G can have countably many weak edges at a vertex. An edge's first-layer and weight are consistent thereafter.

The uniform-root law is unimodular. For clarity, finite uniform rooting obeys the mass transport identity by swapping ordered vertex pairs. Fix a layer j and radius R and restrict target pairs to vertices reachable within that radius in that layer. This is a uniformly bounded finite target set. For any continuous cylinder function of the doubly rooted marked graph (possibly using finite neighborhoods at a larger fixed layer), the two finite mass-transport expectations converge to the corresponding limit by the compatible local laws. They therefore agree for all such cylinders. These cylinder functions generate the Borel sigma algebra of the doubly rooted layered limit (finite graph shapes, their compact marks, and the nested countable radii/layers); equivalently the outgoing and incoming finite measures restricted by j,R agree on all finite continuous cylinder tests. Standard uniqueness of measures and a monotone class give equality for all nonnegative Borel mass transports under that restriction. Let j,R grow and apply monotone convergence. Every pair in the same full connected component is connected by a finite path in some finite layer, so equality extends to all nonnegative Borel mass transports on G. This is the exact mass-transport property needed below. It imposes no unproved ergodicity or connectedness distribution.

## 3. The full limiting operator is PSD and bounded; thresholds converge strongly

On each countable limit component define the real symmetric matrix A with the limiting diagonal marks, offdiagonal −w on a negative graph edge of weight w, and zero on nonedges. Its quadratic form is initially defined on finitely supported real vectors.

To see positivity WITHOUT claiming the finite truncations PSD, fix j,R and any finite principal submatrix of the radius-R marked limit ball in layer j, of size N₀. On the corresponding finite sampled graph, the entries of the thresholded matrix differ from the original Gram principal entries by at most ε_j+η_K per entry. The original principal is PSD, so every quadratic form of the thresholded principal is ≥−N₀(ε_j+η_K)||x||², by Cauchy on ||x||₁. The least-eigenvalue inequality passes to the finite marked local limit by continuity, giving ≥−N₀ ε_j||x||². Now take any finite vertex subset of the full union component. It is contained in a finite-rooted neighborhood at every sufficiently deep layer (old finite paths remain present). On this fixed finite set, the truncated submatrices converge entrywise to A as j→∞: each nonzero negative edge in the union has a finite first appearance, and nonedges stay zero. Letting ε_j→0 in the principal inequality proves A is PSD on every finite support, almost surely. Countably many finite neighborhoods suffice; no exchange of an infinite-vector limit is used here.

For a finitely supported real x, offdiagonals are nonpositive and PSD of |x| yields

    Σ_{i≠j} w_ij |x_i||x_j| ≤ Σ_i A_ii x_i².

Consequently 0≤x^T A x≤2Σ_i A_ii x_i²≤||x||². Polarization and completion give a bounded positive semidefinite self-adjoint operator 0≤A≤I on ℓ² of the full component, with precisely those matrix entries.

Let A^j keep only edges appearing by layer j, with the same diagonal. In this LIMIT graph it too is PSD: deleting negative edges increases the quadratic form on nonnegative |x|, and x^T A^j x≥|x|^T A^j|x|≥|x|^T A|x|≥0. The same upper bound gives 0≤A^j≤I. This is a consequence of positivity of the already established full limit, NOT an assertion about a finite threshold matrix. Every column A δ_v is square summable by boundedness, and its removed tail tends to zero as the union layers exhaust the edges. Hence A^j δ_v→A δ_v in ℓ², first for each basis vector, then finite supports, then all ℓ² by the uniform norm bound. This is strong operator convergence.

The threshold A^j may act on all vertices of the full component, but its root spectral measure only uses the root's component in that threshold graph, as desired for local convergence.

## 4. Empirical spectral law, order of limits and zero-atom density

For fixed j, finite A_K^(ε_j) has row degree uniformly bounded by D_{ε_j}, weights ≤1/2 and diagonal ≤1/2. Its spectral support is contained in a fixed compact interval (operator norm bounded by maximum absolute row sum). Its normalized trace of each integer power equals expected root diagonal entry of that power, expressible as the weighted finite closed walks in a fixed-radius rooted neighborhood. These are continuous bounded marked cylinder functions. Therefore along the extracted subsequence its empirical spectral measure converges weakly to the expected root spectral measure of A^j (all polynomial moments converge and polynomials are dense in continuous tests on a common bounded interval). The limit operator A^j has spectral support in [0,1] as proved, regardless of the possible small negative finite eigenvalues.

Pass along a further subsequence so the empirical spectral measures ν_K of Z_K converge weakly to ν; they are tight because Z_K PSD and normalized trace≤1/2. The normalized nullity of Z_K is at least (r+1−o(K))/n→β, so by the weak-limit inequality for the closed set {0},

    ν({0}) ≥ limsup ν_K({0}) ≥ β.

This is a statement about a limiting zero spectral atom, not merely an assertion about eigenvalues below a fixed small threshold.

For any bounded Lipschitz scalar test φ, (1) and the symmetric Hoffman-Wielandt squared eigenvalue inequality give

    |∫φ dν_K − ∫φ dν_K^j|
      ≤ Lip(φ) [||Z_K−A_K^(ε_j)||_F²/n]^1/2.

For reference the needed eigenvalue inequality follows from writing tr(B C)=Σ λ_i μ_j |〈e_i,f_j〉|² in two orthonormal eigenbases, using the doubly stochastic coefficients and the rearrangement bound by the dot of sorted eigenvalues, and expanding ||B−C||_F². Thus

    |∫φ dν − E〈δ_o, φ(A^j)δ_o〉|
      ≤ Lip(φ) sqrt(C₀ ε_j).

Here K→∞ FIRST at fixed j, and the little-o term in (1) vanishes. Strong convergence A^j→A with all these operators bounded in [0,1] implies convergence of polynomials applied to δ_o, and then of continuous φ on [0,1] by uniform polynomial approximation. Bounded convergence gives convergence also of the expectation. Taking j→∞ SECOND proves

    ν = E [root spectral measure of A].

Bounded Lipschitz tests determine the weak measure; we have not interchanged limits at the discontinuous zero-eigenvalue indicator.

## 5. Connected negative-edge PSD operator has ℓ² kernel dimension at most one

This elementary extension of the finite irreducible Z-matrix property holds for finite OR infinite connected components. Suppose Ax=0 for a nonzero real ℓ² vector x. The form inequality

    |x|^T A |x| ≤ x^T A x=0

extends from finite supports by their ℓ² truncations and boundedness of A. PSD implies |x| lies in the kernel. If any edge of positive weight joins two nonzero coordinates of opposite sign, the absolute-value inequality would have a strictly positive fixed improvement from that edge alone (each other term has improvement nonnegative); finite truncations including that edge and then their limit contradict both energies being zero. For |x|, any zero coordinate with a positive neighboring coordinate is impossible: its operator coordinate is a sum of nonpositive terms, strictly negative because of that edge, contradicting A|x|=0. The coordinate sum is legitimate as the row is square summable and |x|∈ℓ². By connectedness, every coordinate of a nonzero kernel vector is nonzero, and all signs must be the same.

If the real kernel dimension were ≥2, a nontrivial linear combination of two independent kernel vectors could cancel a specified coordinate without vanishing everywhere, a contradiction. Thus kernel dimension≤1. Complexification introduces no extra kernel dimensions beyond the real dimension.

Let p(v)=〈δ_v,P_ker δ_v〉, the diagonal of the orthogonal projection onto the kernel of A on a component. It is a nonnegative Borel mark: for example p(v)=lim_m〈δ_v,(I−A/2)^mδ_v〉 by the spectral theorem on [0,1]; each polynomial diagonal is the limit of measurable finite-layer polynomial diagonals by strong convergence. Over a component Σ_v p(v)=dim ker≤1.

## 6. Unimodularity rules out zero-atom density from infinite components

Use the precise nonnegative mass transport on the full union component: each vertex u in an infinite component sends p(v) to EVERY vertex v of the same component, and sends zero elsewhere. Total outgoing mass from any root is at most Σ_v p(v)≤1. If the root lies in an infinite component with p(o)>0, its incoming mass from the infinitely many vertices is infinite. Mass transport equality therefore implies such a root event has probability zero. Thus infinite components contribute zero expected root atom at zero, even if the operator on some particular infinite component admits a square-summable kernel vector.

For a finite component of size m, send p(v)/m from each vertex u to each vertex v in that component. The outgoing mass is dim ker/m, the incoming mass at the root is p(o). By the same mass transport identity,

    E[p(o) 1_{finite comp}]
      = E[ dim ker(A on comp)/|comp| ; finite comp]
      = E[1_{finite singular comp}/|comp|].

The last equality uses kernel dimension≤1, with nonzero kernel equivalent to singular. Combining Sections 4–6 proves the theorem, since E p(o)=ν({0})≥β. Finite singular components of size>m contribute at most 1/(m+1), giving the stated probability bound on small singular clusters. The result also gives a necessary count-density of clusters, not merely a distribution of root membership.

## 7. Quantitative-style finite cutoff diagnostic (existence of fixed cutoff, not rate)

Fix η>0 (take it below β if interested in a positive lower). Choose m sufficiently large that large finite components contribute less than η/4 to the preceding expected reciprocal-size sum. On every full finite singular component with size≤m, all its edges occur by some finite layer. As j grows its root threshold component eventually equals the entire full component, since there are no outside union edges. At that point the finite threshold matrix of this component equals the exact full singular limit matrix. Hence for some fixed sufficiently large j, the expected reciprocal size of threshold components of size≤m with minimum eigenvalue strictly less than η/2 is at least β−η/2 (use dominated convergence over these full finite singular components). This event can be detected by a finite rooted neighborhood of radius m+1 in the fixed threshold layer, and its strictly relaxed eigenvalue condition is open in the finitely many real marks. Finite component cardinality/isolation is discrete in that marked topology. The local weak-limit lower bound for such events, with reciprocal size as finitely many nonnegative constants, gives

    liminf_K [number of distinct qualifying threshold components / n] ≥ β−η/2.

Each size-m' component contributes 1/m' at each possible root, so the finite normalized count is exactly that root expectation. Thus for all sufficiently large K along the extracted subsequence at least (β−η)n components have size≤m and minimum eigenvalue<η, using the weaker η threshold if desired. These matrices are the ACTUAL truncated diagonal-and-negative-edge submatrices, not principal matrices of an artificially rounded geometric realization. No claim of a universal effective ε or m, exact finite zero eigenvalues, or dimension-rank preservation after truncating edges is made.

### Why this matters

In the fixed proportional geometric regime, bounded cost and large free rank loss cannot be explained by a positive density of square-summable zero modes distributed along giant infinite negative graphs. It necessarily has a positive density of locally finite cluster spectral atoms (singleton zero norms count too). This provides a principled necessary structural test for new constructions, including possible mixtures beyond the old common-free group. The weak dense geometry, true positive score transport, and exact dimension accounting remain additional constraints; finite-cluster spectral localization alone is not a proportional optimality solution.