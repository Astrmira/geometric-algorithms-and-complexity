# Exact eventual additive global-edge deficit in larger affine nullity

## Theorem

Fix integers r≥2 and n≥2r+4; set d=n−r−1. For all sufficiently large finite λ (threshold may depend on n,d), the maximum over distinct n-site Euclidean stocks in R^d of the minimum directed edge count satisfying the actual external λ-sink requirement is exactly

    n(n−1)−2(r+1).

This is a genuine global minimum graph theorem, not an individually mandatory count. The lower construction works for every finite λ. The upper is a finite-dimensional compactness argument, giving eventual existence of a threshold rather than an explicit numerical λ bound. The preceding separate n=d+2 (r=1) theorem gives the different exact deficit 2, with explicit sufficient λ≥100(d+1). The borderline n=2r+2,2r+3 and higher n with different dimension regimes are not settled here.

## Actual lower stock

In d=n−r−1 orthogonal coordinate axes put r+1 antipodal unit-vector pairs and n−2(r+1) singleton unit vectors on the remaining axes. The number of used axes is exactly d. All distinct pair distances are sqrt2 except for antipodes, whose distance is 2.

Every directed nonantipodal arc is individually mandatory at target i itself, since the source distance sqrt2 ties or is smaller than the distance to any other physical site, while the target has zero distance. For every paired source s, its antipode's arc is unnecessary: both directions of some *other* antipodal pair j,−j are retained, since r+1≥3. Their two sink inequalities at s imply q·s≥|q·j|≥0. The antipode −s could strictly improve upon s only if q·s<0, because both have unit norm. Therefore removing the one antipodal arc at each paired source is safe. The resulting minimum is exactly n(n−1)−2(r+1).

## Simultaneous removals from limit nearest-neighbor witnesses

Suppose the upper were false for arbitrarily large λ. Then there would be stocks P_l and λ_l→∞ such that fewer than D=2(r+1) arcs can be removed from their complete directed graphs while preserving admissibility. Translate and normalize each stock to have its first site 0 and diameter 1. By finite-dimensional compactness, pass to a subsequence on which all labeled sites converge to real limit points p_i in R^d, of diameter 1. Distinct labels may coincide at this stage; no distinctness assumption is silently made.

Call a limit directed pair s→i nonnearest if some other label j≠s,i has ||p_j−p_i||<||p_s−p_i||. Any fixed family of omitted arcs for which each omitted target i has one such closer third site j retained at its source s is simultaneously safe in the actual sufficiently late stocks. Indeed every actual λ_l-bad query at source s has a target i with ||q−x_i||<1/(λ_l−1), by triangle inequality and diameter 1. If i's arc is retained, i strictly improves. If omitted, the fixed strict limit distance inequality ensures j is strictly closer to q than s for all such queries in all sufficiently late stocks, by continuity and the shrinking query radius. Finiteness of the omission family gives one common eventual index. This reasoning also covers actual queries whose nearest target is not unique.

For each source s, at least half of its limit nonnearest arcs can be removed simultaneously by the following deterministic method. For every nonnearest target i choose its global nearest other label j(i), using the smallest label to break exact ties. The chosen j(i) cannot be s. The partial directed nearest-neighbor graph on all other labels has no directed cycle of length ≥3: along any nearest cycle the consecutive distances are nonincreasing, hence all equal, and for cycle length ≥3 the tie-break gives j(i) smaller than the preceding cycle neighbor. Chaining these strict inequalities two steps around the cycle is impossible (also for even length). Thus the only possible directed cycles are two-cycles. The underlying undirected graph is a forest: an undirected simple cycle of length ≥3 in a partial outdegree-one graph would have its distinct edges directed consistently around the cycle, since each vertex must supply one outgoing cycle edge, and thus yield a forbidden directed cycle. Two opposite arcs collapse into a single undirected edge.

Bipartition the forest; omit the larger color class among the candidate nonnearest targets and keep all other arcs at this source. Every omitted target's chosen closer third site is in the other color, so is retained. At least half the candidates (rounded up) are omitted. Choices at separate sources can be combined; the preceding safe-limit argument proves all these omissions simultaneously valid in the actual late stocks.

## Spectral lower on the number of long edges in an equiminimum-distance stock

We will use the following general real lemma also for substocks. For a stock of N distinct points with minimum distance R>0 and affine dimension ≤N−r′−1, normalize R=1 and let E have zero diagonal and E_ij=d_ij²−1≥0. Let e be the number of positive unordered E entries (the longer-than-minimum edges). The centered Gram is

    G=(J−JEJ)/2, J=I−11ᵀ/N,

so JEJ≤J and JEJ has eigenvalue 1 with multiplicity at least r′. In particular E must have at least r′ positive eigenvalues, by the positive inertia bound under compression: a positive subspace of JEJ maps injectively under J to one of E with equal quadratic forms.

The number of positive eigenvalues of E is at most e; equality is possible only if the positive-edge support is a matching. To prove this by connected components, a nontrivial tree component with e_c edges has e_c+1 vertices, is bipartite, and its spectrum is symmetric about 0 (conjugate by the diagonal bipartition signs). Its positive inertia is at most floor((e_c+1)/2)<e_c for e_c≥2, and exactly one for a single edge. A connected cyclic component has at most e_c vertices; its nonzero symmetric zero-diagonal matrix has trace 0, hence at least one negative eigenvalue, so positive inertia ≤e_c−1. Isolated vertices contribute none. Summing proves the claim.

If r′≥2 and e=r′, the support would have to be a matching of r′ edges with positive weights w_j. Set v_j=(e_a+e_b)/sqrt2 and u_j=(e_a−e_b)/sqrt2 for its endpoints. Then E=Σ w_j(v_jv_jᵀ−u_ju_jᵀ). The u_j lie in 1⊥, and are orthogonal to every Jv_l; they supply only negative directions to JEJ. The nonzero positive eigenvalues of the remaining PSD matrix are the eigenvalues of

    B_{jl}=sqrt(w_j w_l)(δ_{jl}−2/N).

Here the formula is the Gram of the columns sqrt(w_j)Jv_j. The necessity of r′ eigenvalues 1 and positive inertia at most r′ would force all r′ eigenvalues of this r′×r′ symmetric matrix to be 1, hence B=I. This is impossible for r′≥2 due to its nonzero off-diagonal entries. This also covers a possible rank loss of this Gram, which would itself exclude r′ positive eigenvalues. Thus

    e≥r′      always when r′≥1,
    e≥r′+1    when r′≥2.                 (1)

No equal norms, symmetry, genericity or frame assumption is needed.

## Case I: all limit nearest radii equal

Let R_i=min_{j≠i}||p_j−p_i|| in the limit.

First suppose they are all a common R>0. Then all limit points are distinct. Every pair distance is ≥R, and a longer edge gives two directed nonnearest pairs. Let e be its number of longer unordered edges. By (1), e≥r+1. If e≥D, the nearest-witness bipartition removes at least half of the 2e directed nonnearest pairs, hence at least D, contradiction.

Otherwise e≤D−1=2r+1<n−1. Every longer pair s,i has a common shortest-distance neighbor j: if no third j were at distance exactly R from both, then every one of the n−2 third labels would be incident to a longer edge from s or i. Together with the pair itself that requires ≥n−1 longer edges, impossible. Therefore retain every shortest-distance arc and omit both directions of every longer edge. For each omitted target choose one such common shortest-distance neighbor, which is retained at its source and strictly closer to the target in the limit than the omitted source. This removal family has size 2e≥D and is simultaneously safe. Contradiction.

Next suppose all nearest radii are zero. The limit labels split into at least two coincident clusters (diameter 1), every cluster of cardinality ≥2. Every directed pair between different clusters is nonnearest. Their number is n²−Σ_j n_j²≥4n−8, since with at least two clusters of size at least 2 the sum of squares is at most (n−2)²+2². The witness bipartition removes at least 2n−4≥D. Contradiction.

## Case II: unequal limit nearest radii

Let C be the lowest nearest-radius class, common value R=min_i R_i, and h=|C|. Necessarily h≥2: a label whose nearest radius is R has a nearest other label, whose own radius is ≤R, hence that other label also belongs to C. The same argument places every global nearest witness for a C target within C.

Every source outside C is nonnearest at every target in C, since their pair distance is at least the source's strictly larger nearest radius. For such a source, use bipartition restricted to C to remove at least ceil(h/2) arcs to C simultaneously (their chosen nearest witnesses are within C).

If 2≤h≤n−2, total removals ≥(n−h)ceil(h/2)≥n−2≥D. Indeed h(n−h)/2 is a concave quadratic on [2,n−2] with endpoints n−2. Contradiction.

It remains h=n−1, with a single outside source a. At that source we can remove at least ceil((n−1)/2)≥r+2 arcs to C. We may combine these with independent removals from C source rows.

If R>0, the C substock consists of n−1 distinct points of minimum distance R and affine dimension ≤d=(n−1)−1−(r−1). Let e_C count within-C longer edges. Formula (1) implies e_C≥r if r≥3, and e_C≥1 if r=2. Each longer C pair is nonnearest in both directions, with nearest witnesses within C. The bipartition removes at least e_C such directed arcs using only C source rows. For r≥3, combine ≥r+2 from a with ≥r within C to reach D. For r=2, if e_C≥2 the same conclusion holds. If e_C=1, choose a C label j₀ not incident to the sole longer edge (possible since n−1≥7). This j₀ is at distance exactly R from every other C label. At source a retain a→j₀ and omit every other arc from a to C, because a's distance to each target exceeds R. This removes n−2≥D arcs. Contradiction.

If R=0, the C labels partition into coincident clusters of size at least 2 (every zero-radius label has a coincident partner). If there is only one C cluster, source a can retain one target there and omit all other C targets, giving n−2≥D strict limit witness removals. If there are at least two C clusters, the number of within-C nonnearest arcs is ≥4(n−1)−8; bipartition in C alone removes ≥2(n−1)−4≥D (r≥2,n≥2r+4). Contradiction.

## Conclusion and limitations

Every possible labeled limit gives a fixed simultaneous omission family of at least D=2(r+1) arcs that becomes feasible in the actual late stocks. This contradicts the assumed counterexamples and proves the finite existence of a threshold λ₀(n,d) above which the exact global minimum worst-case value is the explicit orthoplex-substock lower.

This compactness proof does not quantify λ₀, does not suppose the limiting stock distinct, and does not replace actual external queries by exact internal target queries at a finite λ. The latter are used only as strict limit witnesses with a uniform shrinking bad-query neighborhood. The exact complete-mandatory cardinality cutoff is distinct; near-complete stocks can persist arbitrarily far beyond it. The unresolved adjacent ranges n=2r+2,2r+3 are excluded from the theorem as stated.
