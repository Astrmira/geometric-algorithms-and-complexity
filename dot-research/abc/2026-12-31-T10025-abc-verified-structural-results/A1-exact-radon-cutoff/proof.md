# Complete external λ-sink mandatory graphs: sharp large-λ dimension transition

## Results

For a finite stock of distinct Euclidean sites, call it completely mandatory at λ>1 if every directed arc between distinct sites is individually necessary for the true external λ-sink requirement at its source: some actual query is farther from that source than λ times a site's distance, and only the target of the arc strictly improves upon the source.

Let M_d(λ) be the maximum size of such a stock in R^d and put

    Λ_d = sup{λ>1 : M_d(λ)>d+1}.

For d→∞,

    Λ_d = (d+2)/√2 + O(1).

The lower construction is explicit: the balanced union of two orthogonal regular simplices of side 1, with N=d+2 vertices and sizes m=floor(N/2), n=ceil(N/2), is completely mandatory exactly when

    λ < [R + sqrt(R²−h(1−h))]/h,
    R²=(m−1)/(2m),   h=1/(2m)+1/(2n),

for N≥5 and λ>1. Its threshold equals N/√2−√2+O(1/N). The upper is a Radon partition argument and applies to arbitrary real stocks, without imposing symmetry or radial witnesses. A regular d-simplex of d+1 vertices is completely mandatory for any finite λ, so this is a sharp asymptotic transition for M_d(λ) to its exact d+1 plateau (up to an additive constant in λ).

Additionally, for λ≥32,

    M_d(λ) ≤ max{4d+1, exp(O(d λ⁻² log(2λ)))}

with an absolute implied constant; in particular M_d(λ)=O(d) once λ is at least a sufficiently large constant times √d. The earlier near-orthogonal-code actual complete lower bound is Ω(exp(c d/λ²)) and the regular simplex supplies d+1 unconditionally. These statements concern the maximum size of the all-arcs-individually-mandatory obstruction, not the full minimum total edge count for arbitrary stocks; other collective mechanisms are not ruled out.

## Necessary triangle inequality for arbitrary private witnesses

Write k=1/λ and δ=1−k². Translate any source to origin; target i at p, another site j at r, lengths a=||p||, b=||r||, c=||p−r||. The actual bad disk of i is the open ball with center p/δ, radius k a/δ. If arc to i has a private bad query, that query lies in this ball and the closed halfspace 2q·r≤b². Since r≠0 and the ball is open, the minimum of q·r on the closed ball must be strictly below b²/2. Thus

    2p·r−2kab < δ b²
    ⟹ c²>(a−kb)²
    ⟹ c>|a−kb|.

This is necessary even for an arbitrarily tilted private query and even if many other sites create additional constraints.

In a completely mandatory stock, apply it to each triple with a its largest side, c its smallest and b the remaining side. Then c>a−kb≥(1−k)a. Any two distinct edges either share a vertex or can be joined by one intermediate edge meeting each; two applications give minimum pair distance ≥(1−k)² times maximum pair distance. Normalize the latter to 1. All distinct pair squared distances therefore lie in [1−τ,1] with

    τ=1−(1−k)^4 ≤4k.

The use of a closed lower interval only weakens strict inequalities; no general-position assumption is needed.

## Almost orthogonal difference vectors, and the complete-size upper bound

Pair the sites disjointly into L=floor(M/2) unordered pairs. For each pair take its normalized difference vector. For any disjoint pairs (a,b),(c,d), polarization gives

    2(a−b)·(c−d) = ||a−d||²+||b−c||²−||a−c||²−||b−d||².

Thus the absolute dot product of normalized difference vectors is at most τ/(1−τ), and for λ≥32 this is bounded above by ε=8/λ≤1/4. This does not require equal site norms or a chosen centroid.

For any L unit vectors with pairwise absolute dot ≤ε, take their symmetric tensor powers of integer degree t. Their Gram matrix has rank ≤D=binom(d+t−1,t), trace L, and squared Frobenius norm at most L+L(L−1)ε^(2t). Cauchy–Schwarz on nonzero Gram eigenvalues gives

    L² ≤ D [L+L(L−1)ε^(2t)].
    In particular L≤2D if D ε^(2t)≤1/2.

Choose t=ceil(12d ε²)≥1. Using D≤(e(d+t−1)/t)^t, we get D ε^(2t)≤[e(1/12+ε²)]^t<1/2 for ε≤1/4. Hence M≤4D+1. If 12d ε²<1, then t=1 and M≤4d+1. Otherwise t≤24d ε² and log D≤O(d ε² log(2/ε)), uniformly, proving the stated upper. One may also directly use t=1 whenever d ε²≤1/2. This is an elementary tensor rank argument rather than a new bound on general spherical codes.

## The explicit Radon-stock lower construction

Take orthogonal subspaces carrying regular simplices A and B centered at 0, of sizes m,n≥2 and within-side length 1. Their total span has dimension m+n−2. Their squared radii are R_A²=(m−1)/(2m), R_B²=(n−1)/(2n), and every cross distance has square r²=R_A²+R_B²=1−h, where h=1/(2m)+1/(2n).

For every cross-group arc from s to i, q=i is an actual private bad query at any finite λ. Indeed the source and all other vertices of its group have equal cross distance r to i, and other vertices of i's group have within distance 1>r. The target alone strictly improves, and its distance is zero.

For a within-A arc s→i, the true bad ball center in absolute coordinates is q_c=(1−L)s+L i with L=1/δ, radius kL. All other-site sink constraints are closed affine halfspaces. Averaging the n constraints from B yields the necessary halfspace

    q·s ≥ a₀=(R_A²−R_B²)/2.

The center has q_c·s=R_A²−L/2, so a₀−q_c·s=(L−r²)/2=:Δ>0. Its orthogonal projection to the necessary halfspace is q*=q_c+(Δ/R_A²)s. This point has no B-space component, hence it satisfies every B inequality with equality. Each remaining A vertex j≠s,i satisfies, using regular-simplex dot products,

    q*·(s−j) = (1−L)/2 + Δ/(2R_A²)
              = [L/m+R_A²−R_B²]/(4R_A²)>0,

since R_A²−R_B²=1/(2n)−1/(2m). Thus the projected point is feasible for the entire retained sink polyhedron. Its distance Δ/R_A from q_c is exactly the distance to that polyhedron, since the averaged B halfspace already gives this lower bound. The open bad ball intersects iff Δ/R_A<kL, equivalently

    h+(1−h)k² < 2 R_A k.

At equality the bad ball merely touches the closed sink region and the arc is not individually mandatory. The same formula holds within B with R_B.

For N=m+n≥5, choose balanced m≤n. R_A≤R_B, so the stricter within-group inequality uses R=R_A. The quadratic in k has lower root

    k_* = h/[R+sqrt(R²−h(1−h))].

For m≥3 it is strictly negative at k=1 and positive at k=0, hence the upper root exceeds 1. For m=2,n≥3, R=.5, h<.5; roots are h/(1−h) and 1. In both cases the strict inequality on k∈(0,1) holds exactly for k>k_*. Consequently the displayed λ threshold is exact, not only a sufficient bound for these actual stocks. For N even or odd,

    h=2/N+O(N⁻³),     R²=1/2−1/N+O(N⁻²),

and ordinary Taylor expansion yields

    [R+sqrt(R²−h(1−h))]/h = N/√2−√2+O(N⁻¹).

The exceptional N=4 balanced square has h=R=.5 and no strict within-group condition, so the construction theorem starts at N=5.

## Arbitrary-stock upper bound through Radon geometry

If M_d(λ)>d+1, retain any N=d+2 sites. Complete mandatory status survives passing to a substock because the same actual private query works with fewer competing sites. By affine dependence there exist disjoint nonempty Radon index sets A and B within these sites, and positive weights α_i (i∈A), β_j (j∈B), each summing to 1, with the same weighted centroid. Translate it to 0. Supports may use fewer than N sites; write m=|A|, n=|B|, m+n≤N. Define

    A₂=Σ_i α_i||x_i||²,  B₂=Σ_j β_j||y_j||²,
    S_A=Σ_i α_i², S_B=Σ_j β_j²,
    D_A=Σ_i α_i²||x_i||², D_B=Σ_j β_j²||y_j||².

For a within-A arc s→i, every other-group site must fail to improve at its private query, hence averaging these actual constraints gives

    2q·s ≥ ||s||²−B₂.

The open bad ball center for target i at source s is q_c=(1−L)s+L i with L=1/δ; radius kL||i−s||. Its support in direction s supplies the necessary inequality

    (1+k²)||s||²−δ B₂−2s·i < 2k||i−s||||s||.

If s≠0, this follows strictly from the open ball, including when its center already meets the halfspace. If s=0, it is trivial because B₂>0 (otherwise a distinct opposite-group vertex also sits at 0). The same inequality holds with A,B exchanged.

Multiply by α_s α_i and sum over distinct ordered s,i in A. Using Σ_i α_i x_i=0, the left side becomes

    (1+k²) A₂ + δ D_A − δ B₂(1−S_A).

For the right side, the weighted sum of squared differences is 2 A₂, while the corresponding weighted source squared norm is A₂−D_A. Cauchy–Schwarz bounds it by 2k sqrt(2 A₂(A₂−D_A))≤2√2 k A₂. For a singleton group, the sum is empty and the algebraic left side is zero. Summing both groups gives

    2k²(A₂+B₂)+δ X ≤ 2√2 k(A₂+B₂),
    X=D_A+D_B+B₂ S_A+A₂ S_B.

### Controlling X in the near-equidistant regime

By the weighted variance identity and the globally normalized pair distances in [1−τ,1],

    1−τ ≤ Σ_i Σ_j α_i β_j||x_i−y_j||² = A₂+B₂ ≤1,
    A₂≤(1−S_A)/2≤1/2,  B₂≤(1−S_B)/2≤1/2.

It follows that A₂,B₂≥1/2−τ and S_A+S_B≤2τ. In particular, Radon weights are distributed over many labels when λ is large. Also

    ||x_i||²+B₂
      = Σ_{i'} α_{i'}||x_i−x_{i'}||² − A₂+B₂
      ≥ (1−τ)(1−α_i)−τ ≥ 1−2τ−α_i.

Writing T_A=Σ_i α_i³ and T_B=Σ_j β_j³, this shows

    X ≥ (1−2τ)(S_A+S_B)−(T_A+T_B).

For the sharp additive-constant error use the centered expansion α_i=1/m+e_i, Σ e_i=0, v_A=Σ e_i²=S_A−1/m. Then

    T_A = 1/m²+3v_A/m+Σ e_i³
        ≤ 1/m²+(3/m+sqrt(v_A)) v_A.

Use the analogous relation for B. If k>2/N, then λ<N/2, already below the desired upper bound. Otherwise τ≤4k≤8/N. Since S_A+S_B≤2τ, both 1/m and 1/n are ≤16/N and v_A,v_B≤16/N. For N≥128, the coefficient 1−2τ−3/m−sqrt(v_A) is positive: it is ≥1−64/N−4/√N>0. We may drop the nonnegative variance contributions, obtaining

    X ≥ (1−2τ)(1/m+1/n)−1/m²−1/n²
      ≥ (1−32/N)(1/m+1/n)
      ≥ (1−32/N) 4/N.

The last inequality is Cauchy–Schwarz and m+n≤N. Since A₂+B₂≤1 and δ=1−k²≥1−4/N², the summed halfspace condition forces

    k ≥ (√2/N)(1−32/N)(1−4/N²).

Equivalently

    λ ≤ N/[√2 (1−32/N)(1−4/N²)] = N/√2+O(1).

Together with the exact orthogonal-simplex lower, this proves the sharp asymptotic transition. This rigorous upper is insensitive to an arbitrary Radon sign pattern, unequal subgroup sizes, nonuniform Radon weights, and genuinely nonradial private queries; the moment estimates are why equal-weight symmetry cannot simply be assumed.

## Scope and remaining question

A regular d-simplex is completely mandatory for every λ>1 by its equal pair distances (q at target witnesses each directed arc), so for λ above the proven upper threshold M_d(λ)=d+1 exactly. The explicit lower threshold is only O(1) lower as d grows. Determining the exact finite λ cutoff, including whether two balanced orthogonal simplices maximize it, remains unresolved. The result does not imply every ordinary minimum admissible graph has the same edge-count transition: complete mandatory is a particular and genuinely worst-case dense obstruction.
