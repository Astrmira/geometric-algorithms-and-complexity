# C1: ordered planar disk history is a gate for fully nonlinear thin height graphs

There is no product or smoothness assumption on the order of the heights. This note isolates a planar problem equivalent, up to constants on growing thresholds, to C1 within a class of extremely flat sheets. It gives an order-sensitive upper bound and a necessary condition, **not** a claim that incremental Delaunay history is always small.

## 1. Exact embedding and reverse domination

Take N distinct planar locations p_i in an arbitrary order; assume no three collinear and no four cocircular. Write D_k for the strong hitting number of traces of open planar disks intersected with initial segments of that order, size at least k. Put

    x_i=(p_i,z_i),    z_i=δ^{N+1−i},    0<δ<1,

and write T_k for the corresponding 3D hitting number for all open balls. There is a δ₀>0 depending only on the planar locations (uniform over orders, by finiteness) such that for every 0<δ<δ₀, simultaneously at all k≥5,

    D_k ≤ T_k ≤ 1 + D_{k−4}.                                            (1)

More precisely **every** planar disk-prefix trace is itself a 3D ball trace. Conversely, every ball trace either contains label N or contains a disk-prefix trace missing at most four of its hits. This is a single sample, not a separate lift for each threshold. The height function on the planar sites can be made arbitrarily flat, including with arbitrarily small Lipschitz constant.

For the forward direction fix one planar disk per nonempty disk trace, shrinking its radius to obtain strict signs with a positive margin; there are only finitely many. Write its power as P_i=|p_i−a|²−r². To truncate at j<N add z_i²+λz_i with λ=1/√(z_j z_{j+1}); this is a ball of center (a,−λ/2), squared radius r²+λ²/4. The perturbation tends to zero on i≤j and to positive infinity later. For j=N use λ=0. Finiteness gives simultaneous strict realizations. This lower transfer does not require general position.

For the converse write an arbitrary query power as

    P_i + z_i² + λz_i,       P_i=|p_i|² + a·p_i + b.

Divide by M=||(1,a,b)||₂≥1. General position makes any four rows (|p_i|²,p_i,1) independent. Thus there are constants 0<σ≤1≤U, depending only on the finite planar sample, with |P_i|/M≤U for all i and |P_i|/M<σ at at most three labels (use the minimum of the four-row lower bounds over quadruples). Choose δ²<σ/8 and δ<σ/[8(U+2)]. The magnitudes |λ|z_i/M split into a prefix ≤σ/8, at most one intermediate index, and a suffix ≥U+2. On the suffix either all sites hit or none do, according to the sign of λ. On the prefix P_i/M<−σ/2 is a sufficient condition for a hit and misses only exceptional hits with |P_i|/M<σ. This shrunken planar test is a disk or empty. Thus a net for D_{k−4} plus label N works as claimed; an outer approximation with false positives would not suffice.

Any ordered planar sample may be perturbed into general position preserving **all old disk traces simultaneously** as a subfamily, by first taking finitely many strict witnesses. Hence existence of unrestricted ordered planar disk-prefix full-log profiles on a band transfers to the 3D problem. Conversely (1) gives the corresponding necessity for this lacunary sheet class with the stated shift in k; no arbitrary 3D-to-plane reduction is claimed.

## 2. Bernoulli incremental history bound

Fix a square W containing in its interior the centers of one strict witness per planar disk trace on the **whole** sample, not merely on one prefix. Enlarge and rotate generically so no sample bisector hits a square corner, no bisector contains a side, and no triple circumcenter lies on the boundary. Given a subsequence S in the original order, maintain its nearest-site Voronoi diagram clipped to W at every nonempty prefix. Count the distinct vertex records H(S) ever seen:

* one site and a square corner;
* two sites and a side at the intersection of their bisector with that side;
* three sites and their circumcenter.

Only actual clipped vertices count; the generation sites are the nearest sites there. Write h(q)=E H(S_q) where site 1 is always retained and all others are retained independently with probability q. For any 1≤k≤N and any 1/k≤p≤1,

    D_k ≤ pN + 1 + C exp(−pk/12) h(p/2),                              (2)

with an absolute C. We can store integer costs and take expectations; there is no assertion of a particular worst-case runtime.

**Geometry.** Include the Bernoulli p-sample (always including label 1) in the net. Consider a prefix disk missed by these sites, choosing the fixed full-trace witness. Its sample prefix is nonempty since label 1 was included. Its center c lies in a clipped Voronoi cell of a nearest sampled site a. Each hit x in the prefix satisfies |x−c|²<|a−c|². This comparison is affine in c after cancellation. By planar Carathéodory, c is a convex combination of at most three cell vertices. Thus each x belongs to at least one of the three **open** disks centered at these vertices with radius equal to distance to a. At least one vertex disk captures ≥k/3 hits; its defining sites do not lie in its open conflict set.

**History charging.** For each potential geometric vertex record v of the three types (with location in the appropriate square face), let d≤3 be the number of its defining labels other than label 1. Put b equal to the last index of any defining label. The conflict list consists of all labels strictly closer at v than its defining sites, in order. Let l₀ count these through b. Omit records with label 1 in conflict since they can never occur. By general position a record appears iff all its defining sites are retained and the first l₀ conflicts are skipped. Indeed it then appears at birth b, and once killed it cannot revive. Thus its contribution to h(q) is exactly q^d(1−q)^{l₀}.

Fix the p-sample. For an appearing record let L be the number of initial conflicts skipped before the first retained conflict (or the entire list if none retained); otherwise L=0. In particular for integer s≥1,

    Pr[L≥s] ≤ p^d (1−p)^{max(s,l₀)}
             ≤ 8 (p/2)^d (1−p/2)^{l₀} exp(−ps/4).

Here max(s,l₀)≥s/4+3l₀/4 and (1−p)^{3/4}≤1−p/2, with the convention 0⁰=1. At any prefix where v is active the hit labels it covers are among the first L conflicts. **Repairing via the disk net of these L conflicts alone is not justified**: some selected labels may lie beyond the target prefix. The following time-aware repair gives the required estimate.

Partition potential sizes of L into [s,2s), s=ceil(k/3),2ceil(k/3),… . On that event add a strong net on the first L conflicts for disk-prefix traces at absolute threshold ceil(k/3). Disk-prefix traces have bounded VC dimension: the number on m labels is at most (m+1) times the number for disks, hence polynomial. Therefore the VC net theorem costs O((s/k)log(2+ s/k)) on the bin. Restriction of the original prefix to the conflict list is a prefix there. The expected cost per record, for pk≥1, is at most a constant times

    (p/2)^d (1−p/2)^{l₀} Σ_{j≥0} 2^j (j+1) exp(−pk 2^j/12)
    ≤ C (p/2)^d (1−p/2)^{l₀} exp(−pk/12).

Sum to prove (2) for pk≥1; this is the parameter regime asserted below. The history event is used only to upper-bound cost, not to assert any independence of the conflict labels after conditioning.

## 3. Consequences and sharp scope

If h(q)≤A qN for 1/(2k)≤q≤1/2 with A≥1, (2) gives D_k=O((N/k)(1+log A)) by taking pk=max(1,24 ln A) or using all points when this exceeds k. A polylogarithmic factor in history therefore costs only a double logarithm. Conversely, if D_k≥c r ln r, r=N/k→∞, then k≥c ln r and at p=c ln r/(2k),

    h(p/2) ≥ Ω_c(r^{1+c/24} ln r).

In particular the ratio to expected retained population must be polynomially large at that thinning scale. This requirement is simultaneous over hard thresholds with the very same square and order, but it is **not sufficient**.

For a uniform random ordering of any fixed generic planar sample, E_order h(q)=O(1+qN). Conditional on the retained length the retained labels occur in a uniform order. At insertion m the new vertices must have that label as generator. Conditional on the first m sites as an unordered set, the last one is uniform. The clipped diagram has O(m) vertices by planar Euler (convex cells, internal vertices of degree three; boundary triple junctions and four corners), with ≤3 generators each. Therefore expected births per insertion are O(1). Taking p=1/k gives E_order D_k=O(N/k). For k≥5 apply (1) at k−4; use all sites at smaller k. These are expectation bounds at each threshold, not a simultaneous high-probability estimate.

**Quadratic history with easy traces.** Two batches of m planar sites illustrate the distinction. Place the first batch at distinct A_i=(x_i,1−x_i²/2) with x_i increasing in (0,1/4). Place the second provisionally at B_j=(0,−b_j) for b_j strictly decreasing in (1/4,1/2). For each i,j there is an open circle through A_i and B_j excluding all other A and earlier B strictly: its center (a,t) satisfies

    t=(1−3x_i^4/4−b_j²)/(2(1+x_i²/2+b_j)),   a=x_i³/2 + t x_i.

Indeed the squared-distance difference along the first parabola relative to B_j is 1+x⁴/4−2ax−2t(1−x²/2)−b_j²−2tb_j. It has derivative zero and value zero at x_i, and second derivative 3x²+2t>0; earlier B are strictly farther. Perturb the second batch onto (λ b_j²,−b_j) for sufficiently small λ>0 and keep the strict exclusions by moving each center slightly to maintain the tie. Use generic ordered parameter choices on the two parabolas to avoid collinearity and cocircularity: no line or circle contains an open arc of either parabola. The square W may be taken large enough to include all these ties in its interior.

Every retained cross pair consequently gives a Voronoi edge at insertion of its second endpoint, persisting as a counted edge for that prefix even when other labels were omitted. Each such clipped edge has an endpoint vertex record, which can account for at most three pairs. Thus h(q)=Ω(q²m²). Nevertheless each planar disk on either parabola is a bounded union of parameter intervals by degree four; temporal truncation is an interval within either batch. Regular rank spacing therefore yields D_k=O(N/k), and (1) transfers this to the lacunary sheet. Thus large history alone cannot solve the construction problem.
