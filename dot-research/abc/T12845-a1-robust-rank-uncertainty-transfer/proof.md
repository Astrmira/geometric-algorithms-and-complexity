# Robust rank contraction under score uncertainty: when a low-dimensional graph transfers exactly

A sharp rank-navigation graph for a reference workload need not remain correct after arbitrarily small query perturbations: the separate near-straight polynomial curve counterexample shows this. The present theorem isolates the additional combinatorial margin hypothesis sufficient for exact transfer.

Let a reference query x (from a workload Q₀) determine scores h_i(x), with fixed label-ID tie order. Each actual query q associated with x determines scores g_i(q), using the same labels and tie order. Suppose for each pair we know a nonnegative bound

    |(g_i(q)−g_j(q))−(h_i(x)−h_j(x))| ≤ w_ij(x).

Define comparison ambiguity

    b_i(x)=#{j≠i : |h_i(x)−h_j(x)|≤w_ij(x)},   b=sup_{x,i} b_i(x).

All actual ranks then differ from their reference ranks by at most integer b, because every reversed relative comparison must be in the counted band. The theorem below only needs this final rank-displacement bound; the comparison band is one sufficient way to certify it.

For actual squared Euclidean distances to fixed sites p_i and q=x+e with e∈E_x, the exact pair perturbation is −2e·(p_i−p_j), giving

    w_ij(x)=2 sup_{e∈E_x} |e·(p_i−p_j)|.

For a distance-τ tube around a query flat, take w_ij=2τ||p_i−p_j||; using global stock diameter Δ alternatively gives 2τΔ. The pair-specific form accommodates anisotropic query error and heterogeneous margins. No independence of query errors is needed.

## 1. Exact transfer above a relative ambiguity cutoff

Suppose integer cutoff s≥1 and b<s/2. Define

    u=s−b,
    θ=(s−2b)/(2(s+b)) >0.

Let the reference graph guarantee, for each reference query and source of reference rank R₀>u, a neighbor with reference rank at most

    max(1, floor(θ R₀)).

It follows that the same graph guarantees actual rank-halving above actual cutoff s, simultaneously for every permitted correlated score perturbation.

To see this, take an actual source rank R>s. Its reference rank R₀ satisfies R₀≥R−b>u, so the reference graph applies. If floor(θR₀)≥1, the chosen neighbor's actual rank is at most

    floor(θR₀)+b ≤ θ(R+b)+b ≤ R/2.

The last inequality follows because θ≤(1/2−b/R)/(1+b/R) for R>s by the chosen θ. Since actual rank is integral, it is at most floor(R/2). If floor(θR₀)=0, the graph targets reference rank1; this label's actual rank is at most 1+b≤floor((s+1)/2)≤floor(R/2), using integer s>2b. In both cases the target is distinct from source: R₀>u≥1 and θ≤1/2. This proves exact true-rank contraction.

If b≤ρs with fixed 0≤ρ<1/2, then θ≥(1/2−ρ)/(1+ρ)>0 and u≥(1−ρ)s. The strengthened reference graph has the same asymptotic size order as the fixed half-rank graph in all of our previous constructions, with constants now depending on ρ. Indeed whenever R₀≥2, the target prefix size max(1,floor(θR₀)) is at least (θ/2)R₀; every shallow-list or ranked-workload cover thus needs only a constant epsilon-net with slightly smaller fraction. The source and eligible prefix lie in the same list exactly as before. Consequently:

- reference affine flat dimension k≤2: O_ρ(n log(2+n/s)) arcs;
- reference flat k=3,4: O_ρ(n²/s) arcs;
- fixed k≥5: O_{ρ,k}(min(n²,(n²/s)log(2+n/s))) arcs;
- reference polynomial curve of fixed degree m: O_{ρ,m}(n B_m(Cn/s)log(2+n/s)) arcs, with the previous Davenport–Schinzel factor B_m.

These are unconditional exact true-rank guarantees on the actual query uncertainty set, even though its dimension, curvature or number of distinct orders may be much larger than that of its reference set. For ρ approaching 1/2, the net constant deteriorates; the claim is uniform only at fixed slack. At b=0 one may directly use the original half-rank graph.

## 2. A weaker additive floor for arbitrary b

Without the strict relative condition, a reference cutoff-s ordinary half graph still yields a quantitative bound. If actual rank R>s+b, then R₀>s, so some neighbor has actual rank

    R_next ≤ floor((R+b)/2)+b ≤ floor((R+3b)/2).

For R>max(s+b,3b), this strictly improves actual rank. At each improving step, excess over 3b is halved up to integer floor. A path therefore reaches true rank ≤max(s+b,3b) in O(log(2+n)) improving hops, with the trivial bound n if that target exceeds n. If b=0 the usual sharper cutoff hop count remains. This is an additive rank-stability statement, not a claim of exact half-contraction for large ambiguity.

## 3. A threshold obstruction for the abstract displacement-only hypothesis

The strict b<s/2 condition cannot simply be replaced by a claim that a single best reference neighbor remains sufficient at the endpoint b=s/2. This is already visible in the abstract rank displacement model, without using any geometric comparison-band constraint.

Take one reference order 1,2,...,n and integer K with 2K+1≤n. Allow every actual permutation satisfying |actual rank(i)−i|≤K. For any K-subset H of the first 2K labels, construct an admissible actual order: put H first in their original relative order, then the remaining first 2K labels in their original relative order, then all labels i>2K unchanged. Any selected K-label's rank can decrease by at most K (it is the jth selected among 2K, with original index≤K+j); any unselected first-2K label's rank can increase by at most K (its original index≥ its complement rank); all other labels fixed. Thus every K-subset of that 2K block is an actual top-K set.

With s=2K and b=K, source i=2K+1 has true rank s+1 in every one of these orders, and its permissible half prefix has size K. Its outgoing neighbor set must hit all K-subsets of a 2K-element block, so at least K+1 distinct outgoing arcs are required from that source. By contrast under b<s/2, at this single reference order the best reference label 1 always suffices for all sources with actual rank>s.

More generally for a fixed reference order and admissible rank-displacement b, the permitted actual top-K sets are exactly the K-subsets containing every label of original rank≤max(0,K−b) and contained among the first min(n,K+b). Necessity follows directly from displacement; sufficiency follows by listing the selected K and then unselected labels in their original relative orders: each selected label moves up by the number of omitted earlier labels (≤b because the required common prefix is included and its original index≤K+b); each omitted label moves down by the number of selected later labels (≤b by the same common-prefix condition, or ≤K when K≤b). Thus the shared robust top-K hitting number is exactly 1 if K>b, and min(n,K+b)−K+1 if K≤b. This characterizes the abrupt uncertainty threshold in the displacement-only model.

The last example concerns arbitrary rank displacements; it does not assert that all such permutations can be induced by a Euclidean query tube whose pair-specific comparison ambiguity count is also b. That stronger geometric hypothesis can impose correlations. The positive transfer theorem is valid under either certified rank displacement or pair ambiguity, while this obstruction is only for the former.

## 4. Scope

The target is a guaranteed rank-reducing edge and a rank-bounded terminal source. It is not Recall@K, wall-clock latency, or a metric error approximation. The ambiguity b can be computed exactly for a finite reference/uncertainty workload with known score bounds; using an empirical estimate produces only an empirical version, not a universal guarantee. The theorem explains why low intrinsic geometric dimension needs appropriate decision-margin information for ANN graph sparsification, rather than guaranteeing it automatically.
