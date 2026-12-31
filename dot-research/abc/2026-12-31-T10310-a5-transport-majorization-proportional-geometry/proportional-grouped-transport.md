# A5 proportional dimension saving: grouped transport obstruction and affine-design constructions

We retain the exact spherical multipartite association model of proof.md: c≥2 dominant parts of size M=K+h, one smaller of size K, δ=1/(2M−1), a=(M−1)δ, b=Mδ, true unit vectors, within dots≤a and across dots≥b. Fix h≥1. Put T=r+1 and assume T/K→β∈(0,1). The universal bound from proof.md then gives

    liminf c h²/(4KT) ≥ 1

for arbitrary true r=T−1 free-dimension saving. The present proportional results concern the specified **grouped subfamily**, where T smaller labels have a single common free vector z_* of norm² Z, and every other smaller label has old height s_i=0 (hence W_i=0). We do NOT derive the stronger proportional lower below for all possible ungrouped representations.

Set μ=1/β>1, f(μ)=floor(μ)+(μ−floor(μ))². 

## Theorem 1. Strict proportional arithmetic inflation in the grouped subfamily

For every sequence of genuine grouped representations as above,

    liminf c h²/(4 K T) ≥ μ/f(μ).

If μ is noninteger, this is strictly greater than 1. The bound is uniform over arbitrary real nonuniform special heights, arbitrary actual old contrast score distributions, and nonzero special old centroid. No fixed balanced score template is assumed in the lower.

### 1. Uniform special norm and a microscopic old-centroid bound

Let S=sum of special heights s_i. The earlier mean inequality gives S≤hδ/(2sqrt b)=O(1/K). Special mean of the full y vectors gives

    Z+||W̄||²≤b/T−δ

after discarding the nonnegative height increments, where W̄ is the special old-contrast average. Remaining zero-height labels have mean free norm² ≤(h+T)δ/(K−T) and dot to common z_* ≤−δ (indeed ≤−δ−sqrt b s_max). Hence

    Z ≥ δ (K−T)/(h+T).

Their combined cap yields

    ||W̄||² ≤ δ [M/T−1−(K−T)/(h+T)]
             = δ h M/[T(h+T)] = O_h,β(1/K²).

This is a stringent old-centroid condition forced by the original association geometry.

For every special label, its actual unit norm and common free vector give

    ||W_i||² = a−Z−2sqrt b s_i−s_i² = b−O_h,β(1/K)

uniformly (Z≤b/T and s_i≤S), using a=b−δ. Consequently the total old norm squared is T b−O(1).

### 2. Each old score table is almost row-balanced globally

For each old dominant simplex ℓ, at old vertex j and special label i, define the actual shifted score divided by sqrt b:

    Q_{ℓji} = (W_i^(ℓ)·f_j+sqrt b s_i)/sqrt b ≥0.

Column sum in each old part is M s_i. Let R_{ℓj}=Σ_i Q_{ℓji}; its row average per old part is S. The tight frame gives the exact identities

    Σ_{ℓ,j}(R_{ℓj}−S)² = T²||W̄||²=O(1),
    Σ_{ℓ,j} Q_{ℓji}² = ||W_i||² + c M s_i².

Nonnegativity also gives

    Σ_{ℓ,j,i}Q_{ℓji}² ≤ Σ_{ℓ,j}R_{ℓj}²
                      = c M S² + Σ_{ℓ,j}(R_{ℓj}−S)²,

since the linear cross term in the squares sums to zero in each old part. Combining the lower old norm sum with this upper yields c M S²≥T b−O(1).

Take any subsequence along which C_K=c h²/(4KT) tends to a finite liminf C; otherwise the theorem is trivial. The universal finite lower keeps C≥1. Thus c=Θ(K²), M,T=Θ(K), and the last inequality together with S≤hδ/(2sqrt b) gives S=Θ(1/K).

Normalize U_{ℓji}=Q_{ℓji}/S and row total R'_{ℓj}=R_{ℓj}/S. Then

    Σ_{ℓ,j}(R'_{ℓj}−1)²=O(K²),

over Θ(K³) rows. This shows actual near-balance averaged across all old parts, without assuming each individual table exactly balanced.

### 3. Column convex capacity after controlled clipping

On each normalized row, clip every U entry down to 1 if larger. Let E_i be the sum of square loss for column i over all such clips. For one row with Δ=(R'−1)_+, the sum of (U−1)_+ over its entries is ≤Δ (if any exceeds 1, subtract at least one from their aggregate). For those entries U+1≤R'+1=2+Δ. Thus square loss on that row is at most 2Δ+Δ². Cauchy and the squared row-deviation bound give

    Σ_i E_i ≤ 2 sqrt[(cM) Σ(R'−1)²] + Σ(R'−1)²
             = O(K^(5/2))+O(K²)
             = o(cT).

This argument permits large exceptional original scores and does not incorrectly assume per-row exact bounds.

Let p_i=s_i/S and μ_i=M p_i. These are the unmodified normalized column sums in each old part, with (1/T)Σ_i μ_i=M/T→μ. A clipped column has entries in [0,1] and sum≤μ_i. By convexity its sum of squares is at most f(μ_i)=floor μ_i+(μ_i−floor μ_i)²: transfer mass between two fractional entries until at most one remains, keeping the sum (or exhaust the available sum), which never decreases the square objective. Consequently

    Σ_{ℓ,j} U_{ℓji}² ≤ c f(μ_i)+E_i.

The exact per-column old norm identity and uniform lower on ||W_i||² give the other direction

    f(μ_i)+E_i/c ≥ [b−O(1/K)]/(c S²).

Since S²≤h²δ²/(4b) and c h²=4C_K K T, we have c S²≤C_K K T δ/M→C β/2 while b→1/2. Therefore the right is at least μ/C−o(1), uniformly in i.

For every η>0, all but o(T) columns have E_i/c≤η by the summed loss bound. For these columns f(μ_i)≥μ/C−η−o(1). The function f is continuous and strictly increasing on [0,∞) (including its integer joins). Thus their μ_i are at least f^{-1}(μ/C−2η) whenever the argument is positive. The actual mean of the nonnegative μ_i tends to μ, so after taking limits and then η↓0,

    μ ≥ f^{-1}(μ/C),       f(μ)≥μ/C.

This proves C≥μ/f(μ), strictly greater than 1 for noninteger μ. In particular, a hypothetical proportional representation that saturates the unrestricted lower within this grouped model forces reciprocal-integer density β; this is now quantitative, not just a purity heuristic. The argument has no requirement that M/T is constant or rational along the sequence, beyond its limit.

## Theorem 2. Balanced score subfamily and exact affine-design constructions

Let μ=q+a₀/m where q≥1 is an integer, m is a fixed prime power, 0≤a₀<m. (The integer case a₀=0 needs no finite field.) Take T=m^s→∞, M=qT+(a₀/m)T, K=M−h. Define

    f_E(μ) = q + E(m,a₀)/m³      for a₀>0,
    f_E(q)=q                 for a₀=0,

where E(m,a₀) is the exact uniform transportation squared-entry maximum from uniform-transport-majorization.md. Then actual grouped realizations exist asymptotically with

    c h²/(4KT) → μ/f_E(μ)

from above. They have equal special heights and exactly zero old centroid. Moreover no sequence in that narrower equal-height/old-centroid-zero grouped subfamily can asymptotically improve this constant on the stated subsequence. If a₀ divides m (including a₀=1), f_E(μ)=f(μ), so the construction also matches Theorem 1 for the broader grouped model with arbitrary heights and centroid. Integer μ matches 1. This does not prove unrestricted ungrouped optimality for proportional savings.

### 4. Exact uniform transport norm bound in the equal-height centroid-balanced case

With equal special heights s_i=s and W̄=0, the normalized table P=Q/s in each dominant part has row sums T and column sums M exactly. Its total contrast squared norm over the T special labels is s²(Σ P²−MT)≤s²(E(M,T)−MT). All T total old norms in the complete construction are equal because their heights and common free norms are equal and their true full unit norms are equal. Thus

    a−Z−2sqrt b s−s² ≤ c s² D,
    D=E(M,T)/T−M.

The left tends to 1/2. The total height bound gives s≤hδ/(2T sqrt b). The Euclidean recursion E(M,T)=q T³+E(T,a₀T/m) implies, by its scaling homogeneity (or repeated proportional Euclidean recursion),

    E(M,T)= [q+E(m,a₀)/m³] T³ = f_E(μ) T³.

Indeed scaling both margins and dimensions by T/m multiplies the Euclidean sum of squares by (T/m)^3. Hence D/T²→f_E. If C_K=c h²/(4KT)→C bounded, then c s² D≤C f_E/(2μ)+o(1); the left is asymptotic to 1/2. This proves C≥μ/f_E in this balanced equal-height subfamily.

When a₀ divides m, E(m,a₀)=m a₀² by a single exact divisible Euclidean step, so f_E=q+(a₀/m)²=f(μ). For a₀=0 the same equality is direct.

### 5. Finite field affine partitions realize exact symmetric contrast averages

For a₀>0, label the T specials by the points of the affine space F_m^s. Its one-dimensional linear directions number (T−1)/(m−1). Each direction partitions the points into T/m disjoint parallel affine lines of size m. Each unordered pair of distinct points is in one common affine line for exactly one direction.

For one old dominant part, assign q pure rows to each special label, with its sole shifted score entry T. These qT rows leave exactly a₀ T/m residual rows. Fix an actual feasible optimal a₀×m uniform transportation table P₀ having row sums m, column sums a₀, and E(m,a₀) total squares (the Euclidean construction provides one). For one affine partition, separately on each of its T/m lines allocate a₀ of the residual old rows and put the table (T/m)P₀ on those rows and the m columns in the line, zero on all other columns. Every residual row sum is T, each special receives total residual column sum a₀ T/m, so the complete old table has exact row sums T and column sums M. Its old centroid is zero.

Within each chosen affine partition, choose arbitrary orderings of the m labels on each line. Across m! consecutive copies of the old-part construction, permute those m positions by every permutation, identically on each line. Hence each special receives every template column equally, and each distinct pair sharing one line receives every distinct ordered template-column pair equally. Now repeat for every affine direction. Each global unordered pair shares one line in exactly one direction; consequently all special total old norms are equal and all special cross inner products are equal after a full block of

    B=m! (T−1)/(m−1)

dominant parts. For fixed m this is O(T), so rounding c upward to a multiple of B costs a vanishing relative O(1/K) in the proportional regime. Unlike globally permuting all T labels, this finite field design is small enough to preserve the leading constant.

The sum of squared residual entries in a full table is (T/m)*(T/m)^2 E(m,a₀)=T³ E(m,a₀)/m³, and the pure contribution is q T³. Thus every old table has optimal squared total and D as above. Since the original score rows (shifted table minus 1) sum zero across special labels, the equal averaged cross norm coefficient is exactly −D/(T−1), by expanding the squared norm of their zero sum. Write M_eff=D/(T−1)>0. Then after c parts (a multiple of B),

    ||W_i||²=c M_eff (T−1)s²,
    W_i·W_j=−c M_eff s²   (i≠j).

These are exact actual contrast dot identities, not a probability or mean-only assertion about physical vectors. The old score lower bounds hold because every shifted entry is nonnegative.

If a₀=0, use only pure rows; no affine design is needed, M_eff=M and every c works.

### 6. True Euclidean unit construction at the matching proportional constant

Give all specials equal height s and one common free vector sqrt Z g. Pair equality and their unit norm are attained by choosing

    c M_eff T s²=b,
    x=sqrt b s/δ = M/sqrt(c M_eff T),
    Z/δ=M/T−1−2x−x²/M.

This algebra is exactly the earlier shared-remainder construction, with M_eff in place of its effective pure-bin size. Use the same regular simplex for the K−T other labels in the free g-perpendicular space, with g coordinate −(δ+sqrt b s)/sqrt Z. Its exact feasibility condition is

    Z/δ≥(K−T)(1+x)²/(h+T).

The perpendicular squared radius is positive for large T since T/K→1/μ<1, with δ=Θ(1/K), while a→1/2. Thus these are actual unit vectors of free dimension K−T=K−1−r and old cross dots truly valid.

Fix any constant C>μ/f_E. Choose c≥4CKT/h², rounded up to a multiple of B (or to an integer if a₀=0); then c h²/(4KT)→C. The exact gap in the remaining simplex condition is

    D₀−[2x+x²/M]−[(K−T)/(h+T)](2x+x²),
    D₀=h M/[T(h+T)].

Combining the two linear terms exactly, their total ratio to D₀ equals 2Tx/h. Since M/T=μ, K/T→μ, M_eff/T→f_E, this ratio tends to sqrt[μ/(C f_E)]<1. The quadratic terms have ratio O(1/T), as x=O(1/T) and D₀=Θ(1/T) in the proportional regime. The gap is strictly positive for every sufficiently large T on this sequence. This proves the matching balanced-subfamily threshold from above; use C↓μ/f_E.

In particular the familiar integer-density saturation is only one case: half-integer μ=q+1/2 gives f_E=f=q+1/4 and an exact grouped leading ratio μ/(q+1/4)>1, realizable with the elementary round-robin affine lines over F₂. Other reciprocal-prime-power fractions 1/m similarly give q+1/m². This genuine arithmetic phenomenon follows from a sharp transport concentration limit plus exact geometric design, not a generic assumption that noninteger part ratios are necessarily worse in the unrestricted model.

For μ=q+a₀/m with a₀ not dividing m, the broader grouped lower μ/f and the balanced upper μ/f_E may differ. Whether nonuniform special heights improve the actual constant in those cases, and the unrestricted (not grouped) proportional threshold, are open.