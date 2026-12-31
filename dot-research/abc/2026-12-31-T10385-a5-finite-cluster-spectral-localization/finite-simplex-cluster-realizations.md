# Actual geometric realizations of non-singleton limiting free spectral clusters

The necessary spectral localization theorem in finite-cluster-spectral-localization.md identifies finite singular negative-edge blocks as the source of positive limiting nullity density. Actual examples are important: singleton zero free vectors from a common-free special group are only one mechanism. Here we construct arbitrary prescribed finite regular-simplex cluster types in genuine unit-sphere multipartite realizations, using duplicate OLD scores within a cluster, rather than forcing every higher label to have its own old disjoint score bin.

Retain fixed h≥1, M=K+h, c≥2 old dominant parts of size M, a,b,δ, forced old span d₀, and one smaller part K as in proof.md. Choose m≥2 high-label clusters, with positive integer sizes g₁,...,g_m (singletons allowed), and total H=Σg_j<K−1. Put r=m−1. The remaining N=K−H≥2 smaller labels will have zero height and a regular free simplex orthogonal to the cluster variation spaces. No claim is made that the construction minimizes c for the general r-saving problem.

## 1. Old scores weighted by cluster multiplicity

Put M₀=H floor(M/H), q=floor(M/H)≥1. In each old simplex of M vertices, partition M₀ vertices into m disjoint bins of sizes q g_j, one per high cluster j. Every label in cluster j receives the same height s>0 and same old contrast in this part, with actual score divided by sqrt b s equal to:

    H/g_j −1 on its own bin,
    −1 on all other pure-bin vertices,
    0 on the M−M₀ uniformly shared remainder vertices.

The ratio H/g_j need not be an integer; scores are real Euclidean inner products, not counts. Each column score sums zero since its shifted values are H/g_j on q g_j vertices and 1 on each remainder. The actual score lower is −sqrt b s. Across ALL H labels including multiplicities, each pure row's shifted sum is g_j(H/g_j)=H; each remainder row also has shifted sum H. Hence the old centroid over all H labels is exactly zero.

The simplex tight frame gives for each cluster's common old contrast W_j within one part,

    ||W_j||² = M₀(H/g_j−1)s²,
    W_j·W_l = −M₀ s² for j≠l,

by the same disjoint shifted score coefficient calculation as the individual shared-remainder packet. Summing over c orthogonal old parts multiplies by c; all these W_j are actual old-span contrasts.

## 2. Free simplex variations and true pair inequalities

Choose one common unit free direction e₀. In each cluster j choose a centered regular g_j-vertex simplex (for g_j=1, a single zero variation) of squared norm

    V_j² = b(g_j−1)/g_j

in its own g_j−1-dimensional subspace perpendicular to e₀ and to every other cluster's variation space. The free vector for a label i within cluster j is sqrt Z e₀+v_{ji}. All high labels have the same e-height s. Set

    c M₀ H s²=b,
    x=sqrt b s/δ=M/sqrt(c M₀ H),
    Z/δ = M/H−1−2x−x²/M.                           (Z)

The exact full squared norm of any high label is

    b+2sqrt b s+s² + c M₀(H/g_j−1)s² + V_j² + Z
      = b+2sqrt b s+s² + b/g_j−cM₀s²
         + b(g_j−1)/g_j+Z
      =1,

by (Z) and a+b=1. For distinct labels in the SAME cluster (g_j≥2), the only difference is its regular free simplex variation; their full dot is 1−g_j V_j²/(g_j−1)=1−b=a. For labels in DIFFERENT clusters, their variation dot is zero, their old dot is −cM₀s², and their full dot is b+2sqrt b s+s²−cM₀s²+Z=a. Thus every high-high within-part requirement holds with actual equality. The old cross lower bounds are respected by the constructed contrast scores.

Give the N=K−H remaining labels height/old contrast zero and g coordinate −v₀ with v₀=(δ+sqrt b s)/sqrt Z, plus a centered regular N-vertex simplex perpendicular to ALL high variation spaces and e₀ in N−1 new dimensions. As before their unit norms require simplex squared radius a−v₀², and their low-low dot inequality is exactly enforced by

    Z/δ ≥ (K−H)(1+x)²/(h+H).                       (R)

Their high-low full dot is exactly a. If (R) holds and (h+H)δ/(K−H)<a, all vectors are actual units and the low simplex has positive radius. Distinctness within each nontrivial high group comes from its variations, between groups from distinct old scores, and relative to low labels from s>0. The free spaces have total dimension

    1 + Σ_j(g_j−1) + N−1
      = 1+(H−m)+(K−H−1)=K−m=K−1−r.

Thus this is a true saving of m−1 free dimensions (regardless of cluster-size multiplicities). The same construction handles singleton clusters naturally, with V_j=0.

## 3. Proportional spectral law of these explicit stocks

For a particularly clean family take M=qH with fixed integer q≥2 (no remainder), h fixed, H→∞, and choose c an integer with c h²/(4KH)→1 from above sufficiently slowly to satisfy (R), for example a relative 1+H^(-1/2) margin. Indeed then M₀=M, x=√[M/(cH)], and the exact gap identity

    (Z)/δ−RHS(R) =
      hM/[H(h+H)] −2x−x²/M−(K−H)(2x+x²)/(h+H)

has linear negative part whose ratio to the leading positive term is exactly 2H x/h = sqrt(M/[K(1+H^(-1/2)+o(H^-1/2))]) <1 with relative slack Θ(H^-1/2). The quadratic part divided by that leading term is O(1/H), so (R) holds for large H. Low radius is positive because H/K→1/q<1.

If the prescribed bounded cluster sizes have proportions of vertices tending to π_g (over the ENTIRE smaller stock, not just high labels), then Σ_g π_g=1/q, and

    r/K→β=Σ_g π_g/g,
    c h²/(4Kr) → (1/q)/β = mean cluster size by cluster count.

In particular for uniform g with q>1, β=1/(qg) and cost factor→g; for a mix this equals H/m asymptotically.

The actual free Gram entries have the following limiting strong-edge pattern:

- A cluster of size g≥2 has diagonal Z+V_j²→(g−1)/(2g); between its distinct vertices the free dot is Z−b/g→−1/(2g). Thus its fixed negative strength graph becomes a complete g-vertex regular-simplex Gram with rank g−1 and nullity one.
- A singleton high cluster has diagonal Z→0, all its other edges weak, and yields a singleton singular zero block.
- Between distinct high clusters the free dot is Z=O(1/K) positive. High-low free dot is −δ(1+x)=O(1/K). All low-low distinct free dots are O(1/K) negative, and low diagonals tend to 1/2; their fixed-strength components are nonsingular singletons.

Consequently the full negative-edge local limit has finite singular cluster zero spectral mass exactly Σ_g π_g/g=β, in genuine unit-vector geometries. At every sufficiently small fixed strength below all nontrivial chosen g-type limiting magnitudes, the finite high groups are exact connected components of the strong negative graph, and their truncated minimum eigenvalue is g Z>0, tending to zero. This explicitly distinguishes finite matrices' approximate singularity from their actual limiting zero atom.

For a fixed finite maximum cluster size, one can equally choose sequences with arbitrary H/K→γ∈(0,1) by using the shared remainder rows and taking c a sufficiently large constant multiple of HK/h² so that (R) holds; the integer q clean sequence simply identifies the transparent asymptotic factor. This is not a proof of optimality of any mixed cluster design, nor of the full unrestricted proportional variational constant.

These examples provide independent physical controls and a natural competitor structure for a future finite-cluster transport variational theory. They show that non-singleton kernel components are not an artifact of abstract random matrix limits: within the actual A5 association constraints they correspond to finite free simplexes whose old score arrays are shared, while the group centroid carries the weak-scale interaction with all other labels.