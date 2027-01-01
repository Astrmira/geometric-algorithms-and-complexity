# Uniform local spectral margin-variance gap at every depth-two Euclidean phase

This sharpens unrestricted-near-uniform-local-spectral-rigidity.md. That proof fixed a finite deviation shape because it used unweighted occurrence counts and an O(ε³) absolute error. A direct squared-deviation-weighted analysis removes this restriction entirely, proving a uniform neighborhood and a quadratic loss estimate. It uses the very same row price, full column charge and virtual branch-box decomposition; no extra structural hypothesis.

## Statement

Fix n,m≥2, b=1/(nm+1), a=m b, K=n a²+b², E0=a K. Put c0=1−b+b/m>0. There exists ε0>0 depending ONLY on n,m such that for every integer q≥0 and EVERY finite-type true dominated-fair bank (arbitrary number of types and proportions) with

    full margins q+a+δ_i,
    Σπ_i δ_i=0,    ε=max_i |δ_i|≤ε0,
    V=Σπ_i δ_i²,

and common full raw energy q+e, one has

    e ≤ E0−c0 V.

The inequality is strict for V>0 if ε0 is chosen slightly smaller in the proof. In particular no near-uniform nonconstant margin pattern can match or beat the uniform value, even if type weights/counts and normalized shapes vary without a positive lower bound on V/ε². The theorem is uniform also over integer translations q; q=0 is merely abstract where the geometry requires μ>1. It does not rule out a distant pattern of margins, so is not a global exact D(q+a) theorem.

Use the charge, price, vertex decomposition and notation G,J,N_bad,κ from the unrestricted local theorem. Their constants are uniform in type number and q: c_i,η_i have lower bounds depending on a,b, bad vertex price≤−κ by n,m only, support size≤n+1, and for good vertices F* has the exact quadratic and cubic identity.

## 1. Weighted defect absorption

Suppose toward proving the quantitative bound that e≥E0−c0 V (the opposite case already satisfies it). Set

    H=G+J+κ N_bad≥0.

The previous full price identity and vertex comparison give

    (e−E0)+(2b/a)V+H ≤ (1/T)Σ_good expected F*.        (1)

Here pure price zero, bad≤−κ, and actual-to-virtual Jensen gain J exact. The general good expansion implies |F*|≤C(Σ_threshold δ_j²+D²), with C depending only n,m.

Define weighted counts with NO per-type estimation:

    B_w=(1/T)Σ_good expected Σ_threshold δ_j²,
    S_w=(1/T)Σ_good expected D².

The total charge deficit per T is ≤G/η_min. Virtual pure vertex type counts P_i satisfy qπ_i−P_i≥0, with Σ_i(qπ_i−P_i)≤G/η_min+N_bad, since only bad vertices may contribute other charge and each row charge≤1. Thus their weighted contribution satisfies

    0 ≤ q V−Σ_i P_i δ_i² ≤ ε²(G/η_min+N_bad).          (2)

This uses no lower bound on any π_i.

Actual full mass weighted by squared deviations is (q+a)V+Σπ_i δ_i³, with absolute cubic term ≤ε V. The virtual decomposition preserves each cell mean. Subtract the pure weighted mass by (2) and the bad weighted mass, whose total is ≤ε² N_bad. The total mass of good vertices weighted by squared slot deviations M_w therefore obeys

    M_w=a V+O(ε V+ε² H).                              (3)

Every positive entry of a good vertex is at least b/2 for small ε (threshold≥a−ε, small≥b−nε). Consequently

    B_w+S_w ≤ 2M_w/b ≤ C(V+ε² H).

Insert this bound and the absolute good price expansion in (1), using e−E0≥−c0 V. We obtain H≤C(V+ε² H), with all constants independent of q and the types. Shrink ε0 by n,m only to absorb the last term; hence

    H=O(V),   |e−E0|=O(V),   B_w+S_w=O(V).           (4)

This derivation is the key quantitative improvement. All defect terms are paid by true variance V, not an unweighted ε² estimate.

## 2. Weighted occurrence frequencies

Let E_w be the virtual good squared-entry energy weighted by squared slot deviations. Actual full weighted energy is (q+e)V, since each type's common raw energy is q+e. Virtual Jensen increases it by at most ε² J/c_min, and the pure weighted energy is its weighted count from (2); bad weighted energy≤ε² N_bad. Therefore

    E_w=e V+O(ε² H)=E0 V+O(ε² V),

since V≤ε² and (4). Equation (3) is now M_w=aV+O(ε V).

Each good threshold value is a+O(ε), each small value b+O(ε); errors in both weighted mass and squared energy are O(ε)(B_w+S_w)=O(ε V). Hence solve the weighted 2×2 system

    a B_w+b S_w=a V+O(ε V),
    a² B_w+b² S_w=E0 V+O(ε V),

to obtain

    B_w=(1−b)V+O(ε V),
    S_w=a V+O(ε V).                                   (5)

This replaces every previous per-type frequency estimate. It is uniform in the number and weights of types.

## 3. Weighted spectral and cubic errors

The actual covariance test vector δ gives total squared score ≤(q+e)V+V²/(q+a). The row mixture's increase is at most 4(n+1)ε² J/c_min by the sparse-vertex L1-to-L2 inequality. Subtract its pure weighted score square using (2), ignore nonnegative bad score squares. By (4) and q+a≥a, all these extra terms are O(ε² V), so

    (1/T)Σ_good expected Y(v)² ≤ E0 V+O(ε² V).

For a good vertex, Y(v)=aL+bD+Σδ_j²−D L. The difference from its linearized score is bounded by C(Σδ_j²+D²) since L²≤n Σδ_j², and both scores have magnitude≤ε. Thus the square difference is bounded by C ε (Σδ_j²+D²). Summing by (4),

    (1/T)Σ_good expected (aL+bD)² ≤ E0 V+O(ε V).

Likewise the exact omitted cubic in F* is −(2/a)(Σ δ_j³+D L²), bounded in magnitude by C ε Σδ_j² (since |D|≤ε). Its total is O(ε V), not merely O(ε³). These uniform error estimates are valid even when V/ε² becomes arbitrarily small.

## 4. Finish uniformly

Use the Good expansion, (5), the weighted score bound and the price lower bound e−E0+(2b/a)V (discard G). It follows

    e−E0 ≤ [−2(1−b+b/m)+O(ε)] V
           = [−2c0+O(ε)] V.

For ε0 small enough depending n,m only, the coefficient is less than −c0. This contradicts e≥E0−c0 V whenever V>0. For V=0 all deviations zero and the exact column-charge and virtual vertex price proof gives e≤E0 directly, since good and pure vertices have price zero and bad negative. Thus the stated uniform quantitative theorem holds.

All normalized-count limit arguments from the preceding unrestricted theorem apply. No bound on type count, minimum π_i, q, or normalized deviation shapes enters the constants. In particular even if the number of types tends to infinity along candidate families, the same estimate applies to each finite bank with sup deviation at most ε0. It does not control types with large exceptional deviations or a small measure of remote margins.

This is a substantive strengthening of the depth-two arithmetic conjecture's supporting theorem: uniform optimality is spectrally rigid within a true full-dimensional sup-margin neighborhood, not only along fixed finite directions. It remains a local rather than global result.