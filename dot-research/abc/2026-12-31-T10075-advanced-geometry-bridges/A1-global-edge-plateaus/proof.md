# Exact almost-complete global storage plateau for n=d+2

## Results and scope

For any d≥1 let n=d+2. For a finite distinct stock, minimize the number of directed edges in a graph satisfying the actual external λ-sink condition at every source (a source with no strictly improving outgoing physical neighbor must already be a λ-approximate nearest neighbor for that actual query). Let G_d(n,λ) be the maximum over stocks of this minimum.

Then

    G_d(d+2,λ) = n(n−1)−2   for every λ≥100(d+1).

This is an exact minimum-graph global-edge plateau, not merely a claim about individual mandatory arc counts. The threshold 100(d+1) is sufficient and not asserted optimal. A separate stronger bound on the maximum **number of individually mandatory arcs** already gives exactly n(n−1)−2 for λ≥2n.

Additionally, for every fixed finite λ>1 and any n≤2d, some stock requires at least n(n−2) arcs (for n=2 use the mandatory pair directly). These stocks can even be perturbed to have all pair distances distinct, retaining the same lower bound for that fixed λ. Across arbitrary n,d, separated copies give global lower Ω(n min(n,d)) at every finite λ. Thus the earlier sharp **complete mandatory** d+1 cardinality transition does not rule out almost-quadratic storage for larger stocks. That transition concerns exact completeness only.

## The real stock achieving deficit two

Put M₀=d=n−2 regular simplex vertices of side length 1 in an orthogonal (d−1)-dimensional subspace, with centroid 0 and squared radius R²=(d−1)/(2d). For d=1 this is the singleton 0. Add special vertices ±h e in the remaining dimension, where h²=1−R²=(d+1)/(2d). All pair distances are exactly 1 except the pair of special points, whose squared distance is 4h²>1.

Every directed arc except this special ordered pair and its reverse is individually mandatory for every finite λ>1: the actual query at its target has target distance zero, source distance 1, and every other site distance at least 1. The special pair arcs are each dispensable. To see this for source s=+h e and target −h e, if all ordinary vertices fail to improve upon s, average their squared-distance inequalities using their centroid. This yields

    2 h q·e ≥ h²−R² = 1/d >0.

But the opposite special target could improve only if q·e<0, as their norms are equal. Therefore any query at which the retained ordinary neighbors are nonimproving also finds the omitted special target nonimproving. Removing the reverse special arc has the mirror argument. Both removals together are safe because they concern different source rows; each source still satisfies its own all-query property independently. This exact stock's minimum edge count is n(n−1)−2 at every finite λ. In particular the lower bound is genuine even at λ arbitrarily large.

## Upper for the individual mandatory arc count already at λ≥2n

Suppose all but at most one directed arc are individually mandatory. At most one target column is missing a mandatory incoming arc; call every other target column full. Normalize largest pair distance to 1. For a full target i and any two other sites s,j, the actual-private-query triangle necessity c>|a−kb| (proved in the universal Radon cutoff packet, k=1/λ) applied to the larger source-target distance gives

    |d_si−d_ji| < k d_sj ≤ k

when the distances differ (if equal there is nothing to prove). In particular each full column has distance range ≤k. Every pair has at least one full-column endpoint. Choose a full endpoint u of a largest pair and a full endpoint v of a smallest. If u=v, their difference is ≤k; otherwise both compare through the common distance d_uv, giving global largest-minus-smallest ≤2k. Hence all distinct squared distances in [1−τ,1] with τ=1−(1−2k)²<4k for k≤1/(2n).

Center the stock and write its Gram G=(J−JEJ)/2, with J=I−11ᵀ/n and E diagonal 0, off-diagonal in [−τ,0]. Since n=d+2, there exists a nonzero z⊥1 in the kernel of G, so JEJ z=z and zᵀEz=||z||². Since E is nonpositive off-diagonal, the same-sign contributions to zᵀEz are nonpositive; opposite-sign entries contribute at most τ. If S is the sum of the positive coordinates of z, the total absolute negative mass is also S, and therefore

    zᵀEz ≤ 2τ S² ≤ τ n ||z||²/2

by S=||z||₁/2 and Cauchy–Schwarz. But τ n/2<2kn≤1, a contradiction. Thus at least two directed arcs must be individually dispensable if λ≥2n, regardless of whether those arcs share a source. The explicit stock above attains exactly two missing individual arcs; so the maximum individually mandatory count is known exactly in this regime.

This claim alone would not suffice for the actual minimum graph upper: two individually dispensable arcs at the same source may not be dispensable together (the prior true 3-cycle collective example demonstrates that distinction). The next argument addresses source separation.

## Upper for the actual minimum graph: at least two distinct source rows dispensable

Suppose there is at most one source row with any individually dispensable arc. Choose a site a such that all other sites U have full source rows, meaning every one of their outgoing arcs (including to a) is individually mandatory. Let M=|U|=d+1. Normalize the largest pair distance within U to 1. Put k=1/λ≤1/(100M), and let D be the maximum distance over all n sites in this scaling, so D≥1.

### U is a well-conditioned approximate simplex

Within U all source rows are full, so the triangle necessity gives all pair distances at least (1−k)² times the largest, and their squared distances lie in [1−τ,1] with τ=1−(1−k)^4≤4k. (For M=2 the only within pair simply has distance 1.) Translate the centroid of U to 0 and write X for its M×d row coordinate matrix. Its Gram G_U=(J_M−J_M E_U J_M)/2 has on 1⊥ all eigenvalues at least (1−Mτ)/2≥1/4. Indeed ||E_U||op≤Mτ by entry bounds, and Mτ≤4/100. Thus X has rank d=M−1 and smallest singular value ≥1/2.

Let c be the circumcenter of U. It satisfies the exact linear equation

    2 X c = diag(G_U)−mean(diag(G_U)) 1.

The right side is in 1⊥=range(X), so c exists uniquely. Each diagonal entry deviates from (1−1/M)/2 by at most 2τ, using the formula for G_U and that each row of J_M has ℓ₁ norm ≤2. Subtracting the mean is an orthogonal projection, hence the norm of the right side is at most 2τ sqrt M. By the singular value bound

    ||c||≤2τ sqrt M≤0.08/sqrt M ≤0.08.

Its circumradius R satisfies

    R²=(1/M)Σ_{s∈U}||s−c||²
      =(1/M)Σ||s||²+||c||² ≤1/2+||c||²,

where the average centered squared norm is half the all-pairs squared-distance average, at most 1/2. Consequently R<0.72.

### Actual all-source private queries would force a close to the circumcenter

Each source s∈U has an individually mandatory outgoing arc to target a. Thus an actual private bad query q_s exists. Because it is bad,

    ||q_s−a|| < k ||q_s−s||
                ≤ k(||q_s−a||+D),
    hence ||q_s−a|| < ρ=kD/(1−k).

At q_s, every other U-site j is nonimproving relative to s, so using the actual affine squared-distance difference,

    ||a−s||²−||a−j||² ≤ 2(q_s−a)·(s−j) ≤2ρ||s−j||.

The analogous query q_j gives the reverse bound. Since U has common circumcenter c, the difference on the left is −2(a−c)·(s−j). Thus for every pair in U,

    |(a−c)·(s−j)| ≤ρ||s−j||≤ρ.

The vector y=X(a−c) has mean zero (centroid translation) and coordinate range at most ρ. The elementary bounded-interval variance bound gives ||y||₂≤sqrt M ρ/2. Using the singular value bound again yields

    ||a−c||≤2||y||₂≤sqrt M ρ.

Consequently every distance from a to U is ≤R+sqrt M kD/(1−k), and therefore

    D ≤ max{1,R+sqrt M kD/(1−k)}.

Here sqrt M k/(1−k)≤1/(100 sqrt M (1−1/(100M)))<0.011. If D>1 this would imply D<0.72/(1−0.011)<1, impossible. Thus D=1. It follows every distance from a to U is <0.731.

Finally choose a within-U pair i,j of length 1 and use the fully mandatory arc i→j with a as competing site. The true triangle necessity forces

    d(a,j) > 1−k d(i,a) ≥1−kD≥0.995,

since M≥2. This contradicts the preceding bound. Thus at least two distinct source rows possess individually dispensable outgoing arcs. Remove one such arc from each of these two rows; each source's all-query property is preserved independently, so the combined graph is admissible with at most n(n−1)−2 arcs. With the explicit real lower stock, this proves the exact global plateau for λ≥100(d+1).

## Almost-complete global storage at high λ is not a tie artifact

Use any n≤2d vertices of the unit cross-polytope {±e_1,...,±e_d}. Every nonantipodal distinct directed pair has distance sqrt2; every other site has target distance sqrt2 or 2. The target itself is a mandatory private query for each such arc for every finite λ. At most n arcs (one antipodal outgoing arc per vertex) are not certified by this argument. Thus at least n(n−2) individually mandatory arcs, and hence required edges; for n=2 the unique opposite endpoint query gives both arcs directly.

Even under distinct-distance general position, the same lower is available for any fixed λ. For each certified arc s→i, move its actual target query slightly toward s, q=(1−t)i+t s with t>0 small. At t=0 every other site is nonimproving relative to s; at t=1 every other site is strictly farther than s. Each squared-distance difference is affine in q, so at any t>0 all these differences are strictly positive. True badness holds at t=0 and persists for sufficiently small t>0 by continuity. For the finite family of certified arcs choose one such strict actual private query each. Small generic perturbations of all sites preserve every strict witness; choose one avoiding the finitely many pair-squared-distance equality polynomials and site coincidences (each is nonidentically zero). Even rational perturbations suffice because the strict neighborhoods are open. Thus the phenomenon is not a structural dependence on equality ties, although the permissible perturbations shrink as λ grows.

For arbitrary n≫d, put separated copies of this cross-polytope stock (size 2d, or use two-site groups for d=1), and optionally a remainder substock, in the same R^d. Copy centers separated by a fixed large spacing ensure other copies cannot improve at any of the within-copy queries, since those are in the unit copy's convex hull and their source distances are ≤2. With d≥2, each full 2d-copy has Ω(d²) individually mandatory arcs. For n≥2d, floor(n/(2d))≥n/(4d), yielding Ω(nd); when n≤2d the direct stock gives Ω(n²). For d=1 the two-site copies give Ω(n). Generic perturbations can again preserve the finite family of strict private queries. This proves the uniform Ω(n min(n,d)) lower for every finite λ, with no virtual sites or larger ambient dimension.

## Scope

The exact complete-mandatory cardinality cutoff Λ_d and fixed-nullity graphon law concern an all-arcs-dense obstruction, not minimum edge count in arbitrary noncomplete stocks. The present n=d+2 theorem controls an actual global minimum because it locates dispensability in distinct rows and gives an explicit matching stock. The sufficient λ ranges need not be sharp; extension to more than d+2 sites with an exact additive deficit remains a separate problem.
