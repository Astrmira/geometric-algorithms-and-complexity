# Exact angular-density functional for circular SPD palette constants (all L³ densities)

## Main result

Let x_1,...,x_n be iid on the physical circle (turns mod1) with an arbitrary probability density f≥0 satisfying f∈L³(T), ∫_T f=1, where T=R/Z has normalized Lebesgue measure. No lower bound, smoothness, continuity, or boundedness of f is required. Define the circular convolution

    C_f(s) = (f³*f³)(s) = ∫_T f(x)^3 f(s−x)^3 dx
    \mathcal C(f) = ∫_T C_f(s)^(1/5) ds.

This is finite and strictly positive: C_f∈L¹ with integral (∫f³)²>0, and its power 1/5 is integrable by concavity/Jensen on the probability Haar measure. Then for the actual strict SPD pair palette E_n and disjoint physical arc packing ν_n,

    E E_n ∼ c_* \mathcal C(f) n^(6/5),
    E_n/n^(6/5) → c_* \mathcal C(f)      in probability,
    E[E_n^q]/n^(6q/5) → [c_* \mathcal C(f)]^q   for every fixed real q>0,

where c_* = 1/[15^(1/5) Γ(6/5)] is the established uniform-circle renewal constant. The same holds for ν_n. This scope includes power singularities f~x^-γ for γ<1/3 and critical modulations f~x^-1/3 g(log1/x) with ∫g³ finite. It is consistent with the separate divergent-integral critical and upper singularity phases; those lie outside L³.

In addition, the density functional has exact sharp optimization laws:

1. Among all probability densities f∈L³, \mathcal C(f)≥1, with equality **only** at f≡1 a.e. Thus the uniform circular law uniquely minimizes the leading constant.
2. If fixed 0≤a<1<b and a≤f≤b a.e., let
       m_3 = [(b−1)a³+(1−a)b³]/(b−a).
   Then sup \mathcal C(f)=m_3^(2/5), and the supremum is not attained. The infimum 1 is attained uniquely by the uniform density.
   In particular under only f≤B with B>1 the exact supremum is B^(4/5) (unattained). If one endpoint of the allowed bounds equals 1, mean one forces the trivial f≡1.
3. For uniform density on one arc of length l≤1/2, \mathcal C(f)=5/3, so its exact palette constant is (5/3)c_*, independent of that arc length. It exceeds the full-circle uniform minimum.

The proof first extends the uniform local marked-Poisson limit uniformly in start location for bounded measurable densities, then gives a quantitative truncation-stability estimate for unbounded L³ densities using the physical local-deletion geometry. Finally density optimization is proved directly.

## 1. Fixed bounded density: local marked intensity depends on circular convolution

For this section let f≥0 be any bounded measurable nonzero density with finite mass, not necessarily normalized to one; take a Poisson process on T with intensity n f(x)dx, n→∞. Write h=n^(-6/5), M=1/h. As in the uniform renewal theorem (dependency A), the actual doubled-axis nonadjacent pair arc has start x+y−h(a+c) mod1 and length in scaled units ℓ=a+b+c+d, where (a,b) and (c,d) are selected endpoints' true neighboring half-gaps divided by h. For any fixed base start s_0∈T and bounded local scaled start-length rectangle, consider the actual windows with start in s_0+h[0,L] mod1 and scaled length≤B.

The factorial-moment cluster bound from dependency A is unchanged uniformly in s_0: multivariate Mecke uses selected-site intensities n f≤n||f||∞; each local extra witness interval of length O(h) has expected count O(nh) uniformly. Localized sums of cluster representatives lie in circular intervals of width O(h) about s_0 instead of seam zero; the same integer-torus-rank bound applies uniformly to every target location. Thus all nonseparated or repeated-endpoint configurations contribute O(h^ε), ε≥1/6 for fixed factorial order, just as before. This includes arc wrap, genuine neighbor witnesses and clusters; no new independent-site assumption is introduced.

For the leading matching term, selected sites separated by >4Bh have disjoint local half-gap neighborhoods. Conditional on a fixed selected site x and independent remaining Poisson process, its left half-gap a (within cutoff) has density

    2 n h f(x−2h a) exp(−n∫_(x−2ha)^x f),

and right b analogously. The selected-site Mecke factor is n f(x). Consequently the joint site factor, including location x, is

    4 n³h² G_(h,a,b)(x) dx da db,

where

    G_(h,a,b)(x) = f(x) f(x−2ha) f(x+2hb)
                    exp(−n ∫_(x−2ha)^(x+2hb) f(v) dv).

This formula is valid a.e. for merely measurable f because the first-gap survival distribution differentiates its integrated intensity almost everywhere. If an interval extends across seam the integrals are of the periodic density. The factor includes both independent left/right survival probabilities. All half-gap parameters lie in [0,B].

We claim G_(h,a,b)→f³ in L¹ **uniformly** for a,b in that bounded range. Indeed translation is continuous on L¹(T), so

    sup_(|t|≤2Bh) ||f(•+t)−f||_1 →0.

The product difference is bounded in L¹ by ||f||∞² times the sum of the two translation differences (telescoping products). The exponential factor differs from one uniformly by at most C n h ||f||∞→0. All G's are uniformly bounded in L∞. This proves the claim, without assuming pointwise continuity or uniformity of f.

For a pair with marks a,b,c,d and scaled start s around s_0, its endpoint sum is s_0+h(s+a+c) mod1. Haar change of variables gives the pair location integral density

    h [G_(h,a,b) * G_(h,c,d)](s_0+h(s+a+c)) ds.

By the uniform L¹ convergence just proved and uniform L∞ bounds, these convolutions converge uniformly on the circle to C_f=f³*f³: use ||u*v||∞≤||u||_1||v||∞ and a two-term telescoping difference. Also C_f is continuous on T (translation continuity in L¹ of f³, times its bounded L∞ norm), hence uniformly continuous. For all bounded s,a,b,c,d this pair density is therefore

    h [C_f(s_0)+o(1)] ds

uniformly in the base point s_0.

Ignoring the proximity exclusion changes the leading matching integral by O(h) after normalization, even though the endpoints are not weighted uniformly by f. To see this, dominate all location density/mark factors by their fixed sup bounds and use the unweighted Haar endpoint-sum change of variables from dependency A: conditional on each pair sum, its first endpoint is Haar, and any close selected-endpoint event has unweighted volume O(h), whether the two endpoints belong to the same pair (difference 2x−sum Haar) or different pairs. This is an absolute error estimate, valid even at a base point where C_f(s_0)=0. Thus no conditional uniformity of the actual f-weighted locations is assumed.

The prefactor per unordered pair is still (1/2)(4 n³h²)^2 h=8, and integrating the four nonnegative half-gap marks with sum ℓ contributes ℓ³/6. Hence the limiting local Poisson interval intensity at base s_0 is

    Λ_(s_0)(ds,dℓ) = (4/3) C_f(s_0) ℓ³ ds dℓ.

All mixed factorial moments converge uniformly in s_0 in every fixed bounded test rectangle, by the just-proved uniform pair integration and the uniform overlapping-cluster error bound. Dependency A's factorial-to-Poisson argument applies also if s_0 varies with n: along any subsequence s_0(n)→s*, the local point process converges to this intensity with C_f(s*). If C_f(s*)=0, the limiting local process is empty. The uniform first and second moment bounds also hold uniformly in s_0, since f is bounded.

## 2. Mean constant by local renewal and Riemann blocks

For fixed L>0 let Z_(n,L)(s) be the actual maximum disjoint-window packing wholly contained in the angular block [s,s+Lh] mod1. Let j_L(c) be the expected maximum interval packing wholly contained in [0,L] for the Poisson interval process with intensity (4/3)c ℓ³ ds dℓ, c≥0. For bounded f the preceding local convergence, finite endpoint-order continuity at Poisson atoms, and uniform second-moment bounds give

    E Z_(n,L)(s) → j_L(C_f(s))

uniformly in s. To justify uniformity rigorously, if it failed choose a subsequence of bad base points converging on the compact circle to s*. The preceding uniform factorial estimates imply their local processes converge to intensity with c=C_f(s*), and the local packing expectations converge by uniform integrability exactly as in A. The function j_L(c) is continuous in c on bounded nonnegative intervals: on the fixed finite start-length rectangle the total number of Poisson atoms has mean proportional to c, and conditional on the count their location law is independent of c (for c=0 no atoms). The packing is bounded by the count, whose uniformly bounded moments give expectation continuity. Since C_f continuous, this contradicts failure of uniformity.

Partition the scaled circle into K=floor(M/L) full blocks and a last remainder. For any actual global packing, at most K+1 disjoint open arcs cross a cut boundary (a long arc uses up at least one boundary), so as in A

    Σ_(full blocks) Z_(n,L)(s_j) ≤ ν(P)
      ≤ Σ_(full blocks) Z_(n,L)(s_j)+O_L(1 in expectation)+K+1.

Here the remainder local expectation is bounded uniformly by the first local interval-count moment, since f bounded. Taking expectations, dividing by M, and passing to n→∞ at fixed L, uniform local convergence and a Riemann sum yield

    (1/L)∫_T j_L(C_f(s)) ds ≤ liminf Eν/M
      ≤ limsup Eν/M ≤ (1/L)∫_T j_L(C_f(s)) ds + 1/L.

For each c>0 the same greedy renewal argument as A has interarrival tail exp(−c t^5/15), so j_L(c)/L→ c_* c^(1/5), where c_*=1/[15^(1/5)Γ(6/5)]. For c=0 it is identically zero. Dominated convergence applies to the integral: C_f bounded by some C_max, and monotone superposition couples any smaller-c Poisson interval process to the C_max process, whose packing count dominates it; the renewal expectation per unit length for fixed C_max is uniformly bounded for L≥1 (e.g. by the binomial renewal-count tail from A). Thus the L→∞ block limit gives

    lim_(n→∞) Eν(P_(Pois nf))/n^(6/5)
       = c_* ∫_T C_f(s)^(1/5) ds.

Because E differs from ν by at most one, the same holds for the palette mean. The proof did not normalize the mass of f, so this result also holds for bounded non-probability intensities n f with any fixed finite nonzero total mass; this will be useful for truncation.

## 3. Quantitative truncation stability extends the constant to all L³

Now let f≥0, f∈L³, with total mass one. Put f_K=min(f,K) and r_K=f−f_K≥0. Independently thin the Poisson intensity n f into a “good” Poisson process with intensity n f_K and a marked “bad” process with intensity n r_K. Their union is the full original stock. Write ε_K=||r_K||_3/||f||_3→0. We prove

    0 ≤ limsup_(n→∞) [Eν(P_full)−Eν(P_good)]/n^(6/5)
         ≤ C_f ε_K^(1/5).

The lower zero follows from inclusion monotonicity. To bound the loss take an optimal actual disjoint pair-window packing in P_full. If both endpoints of a packed pair and each endpoint's two immediate Voronoi neighbors are all good, deleting every bad point leaves both endpoint Voronoi intervals unchanged. They also remain nonadjacent: on each intervening arc the immediate next neighbor of the endpoint is a distinct surviving good outsider. Thus these exact packed arcs survive verbatim as disjoint nonadjacent requests in P_good. Only packed pairs having an endpoint or an immediate neighbor of an endpoint marked bad may be lost.

Assign each potentially lost actual packed arc the dyadic floor h of its width (h≤width<2h). Both its endpoint sites then have Voronoi length<2h, and at least one has itself or an immediate neighbor bad. Let A_h be the number of all such small sites, A_h^bad the number of small sites with that bad-member property. The number of lost packed arcs in this width range is at most A_h A_h^bad (up to a fixed ordered-pair factor) and at most 1/h because those selected arcs are disjoint with lengths≥h on the circle. Consequently deterministically

    ν(P_full)−ν(P_good) ≤ Σ_(dyadic h) min(h^(-1), A_h A_h^bad).

Use local h-blocks as in the uniform all-moment proof. For all sufficiently fine dyadic h (coarse finitely many h contribute O(1) in the deterministically length-limited sum), every small site has itself and two distinct actual neighbors within a fixed-size neighboring block. If it is a bad-member site, that triple includes at least one genuine bad point in the block. Thus A_h≤Σ_i Y_i and A_h^bad≤Σ_i Y_i^bad with

    Y_i=N_i 1{N_i≥3},    Y_i^bad=N_i 1{N_i≥3, N_i^bad≥1},

for block count N_i of intensity n f and bad subcount N_i^bad. Blocks have bounded overlap and can be split into a fixed number of colors of disjoint blocks.

Write λ_i=n∫_(B_i) f, β_i=n∫_(B_i) r_K. For m=1,2 and **all** λ_i≥0 (not merely small means),

    E Y_i^m ≤ C_m λ_i³,
    E (Y_i^bad)^m ≤ C_m β_i λ_i².

The first follows for λ_i≤1 by the Poisson series from 3, while for λ_i≥1 E[N_i^m]≤C λ_i^m≤C λ_i³. For the second bound, dominate the indicator of a bad point by N_i^bad and apply the marked Poisson one-point Mecke formula on the bad component; the expectation is at most

    β_i E[(N_i+1)^m 1{N_i≥2}].

For λ≤1 its Poisson series begins at 2 and is O(λ²); for λ≥1 the ordinary first/second moments of N_i+1 are O(λ²). This proves the uniform estimates for m=1,2, even in blocks where unbounded density gives very large intensity.

By Hölder on each block of length O(h),

    Σ_i λ_i³ ≤ C n³ h² ∫ f³,
    Σ_i β_i λ_i² ≤ C n³ h² ||r_K||_3 ||f||_3².

For the first use (∫_B f)^3≤|B|² ∫_B f³ and bounded overlap. For the second use ∫_B r≤|B|^(2/3)(∫_B r³)^(1/3) and (∫_B f)²≤|B|^(4/3)(∫_B f³)^(2/3), then Hölder across the block indices and bounded overlap.

Within one color's disjoint blocks the variables Y_i, respectively Y_i^bad, are independent. Their summed L² norm is bounded by square root of squared summed means plus summed second moments. By Minkowski across the fixed color count, setting

    B=n³h² ||f||_3³, D=ε_K B,

we get ||A_h||_2≤C(B+√B) and ||A_h^bad||_2≤C(D+√D). Hence by Cauchy–Schwarz and ε_K≤1,

    E[A_h A_h^bad] ≤ C[ ε_K B² + √ε_K B^(3/2)+√ε_K B ].

Taking expectations in the deterministic loss use E[min(h^-1,X)]≤min(h^-1,E X), and split the min over the three nonnegative terms (min(a,b+c)≤min(a,b)+min(a,c)). The elementary dyadic summation bound

    Σ_(h=2^-j,j≥0) min(h^-1,A h^p) ≤ C_p A^(1/(p+1)),  A>0,p>0,

follows by splitting at h=A^(-1/(p+1)); if A<1 simply sum A h^p≤C A≤C A^(1/(p+1)). It applies down to arbitrarily small h (nonnegative summands and monotone convergence). For the three terms the resulting bounds, with constants depending on ||f||_3, are respectively

    C_f ε_K^(1/5) n^(6/5),
    C_f ε_K^(1/8) n^(9/8),
    C_f ε_K^(1/6) n.

Coarse finite scales add O(1). Dividing by n^6/5 and taking limsup proves the truncation stability. There is no n-dependent local λ cap, no density continuity assumption, and no deterministic bound on the number of deleted bad points used here; only their actual local triple incidence matters. This is why the argument succeeds for arbitrary unbounded L³ densities.

For each bounded f_K, §2 gives exact mean constant c_*∫ (f_K³*f_K³)^(1/5) for the Poisson good stock. By monotone convergence f_K↑f, hence f_K³*f_K³↑f³*f³ a.e. and the power integrals tend to \mathcal C(f). Finiteness follows from L³ as noted at the start. The truncation stability pins the original Poisson mean's liminf and limsup to that same constant as K→∞. No exchange of n and K without the quantitative loss is needed: first fix K and n→∞, then K→∞.

## 4. Fixed-n sample and normalized moments

Because f now has total mass one, the Poisson intensities (1±δ)n f can be coupled to fixed iid n stocks by independent count and common iid sequence. Inclusion monotonicity and deterministic E≤1+n² give the same de-Poissonization as A, with exponential count-tail errors and multiplicative constants (1±δ)^(6/5) in the mean. Let δ↓0. Thus the exact mean law holds on fixed n.

Dependency B (physical circular distribution-free self-bounding theorem) gives Var(ν_n)≤18 n Eν_n and for every fixed positive p, E[E_n^p]≈(E E_n)^p independent of the density. The constant \mathcal C(f)>0, so the exact mean is superlinear and relative concentration follows by Chebyshev, with E−ν∈[0,1]. A higher fixed p>q supplies uniform integrability of the normalized q-th powers. This proves the normalized probability and all-moment limits.

## 5. Uniform density uniquely minimizes the functional

For almost every fixed s define u(x)=f(x)f(s−x), so ∫u³=C_f(s)<∞ a.e. By Hölder interpolation with powers 1/2 and 3,

    ∫u = ∫ u^((1/2)(4/5)) u^(3(1/5))
       ≤ (∫√u)^(4/5) (∫u³)^(1/5).

Cauchy–Schwarz gives ∫√(f(x)f(s−x))dx≤(∫f·∫f)^(1/2)=1, so

    (f*f)(s) ≤ C_f(s)^(1/5).

Integrating yields 1=(∫f)^2≤\mathcal C(f), with equality for uniform f=1. If equality holds in the integrated inequality, it holds a.e. pointwise. Wherever C_f(s)>0 finite, equality requires the Cauchy–Schwarz factor to be one, so f(x)=f(s−x) a.e. (the two L¹-normalized square roots are proportional with coefficient one). This gives a positive-measure set S of reflection invariances because ∫ C_f=(∫ f³)^2>0. For any s,t in this set, composing these two reflections yields f invariant (a.e.) under translation by s−t. The stabilizer subgroup

    H={v∈T: ||f(•+v)−f||_1=0}

therefore contains S−S. A positive-measure measurable set has a difference set containing a neighborhood of zero: continuity of translations in L¹ of 1_S gives |S∩(S+v)|→|S|>0 as v→0. Thus H contains a neighborhood, and hence all of the connected circle (any turn is a finite sum of sufficiently small turns). Translation invariance in L¹ then makes f constant a.e.; for example integrate ||f(•+v)−f||_1=0 over v and apply Fubini. By normalization f=1. This proves uniqueness of the minimum.

For uniform mass on an arc of length l≤1/2, f=l^(-1) on that arc. After rotation the self-convolution of f³ is a triangular function on [0,2l], equal to l^(-6)s for 0≤s≤l and l^(-6)(2l−s) for l≤s≤2l (with modulo seam harmless at endpoints). Hence

    \mathcal C = 2 l^(-6/5) ∫_0^l s^(1/5) ds = 5/3.

This is an exact example illustrating dependence on distribution shape rather than only support dimension.

## 6. Sharp supremum under upper and lower density bounds

Assume fixed 0≤a<1<b, f∈[a,b] a.e., ∫f=1. By Jensen for the concave power 1/5,

    \mathcal C(f) ≤ (∫ C_f)^(1/5) = (∫ f³)^(2/5).

Convexity of x³ on [a,b] bounds it by the chord through (a,a³),(b,b³). Integrating with mean 1 gives

    ∫ f³ ≤ (1−p) a³+p b³ = m_3,
    p=(1−a)/(b−a)∈(0,1).

Therefore \mathcal C(f)≤m_3^(2/5). We prove the supremum is this value with an explicit existence mechanism: increasingly fine two-valued mixing of the extreme allowed densities.

Partition T into M equal half-open cells, and initially set each cell's density independently to b with probability p, otherwise a. Let G_i be the cube of the assigned constant value on grid cell i, mean m_3 and bounded independently of M. The circular convolution of the resulting cube-valued step function with itself at grid point r/M is exactly

    C_M(r/M) = (1/M) Σ_(i mod M) G_i G_(r−i−1 mod M).

For x in the interior of cell i, the point r/M−x is in cell r−i−1; integrating over the cell gives this formula. The involution i→r−i−1 has at most two fixed points and otherwise forms disjoint index pairs. Each pair contributes twice one product, and products over disjoint pairs are independent bounded variables, each of mean m_3²; the at most two self-pairs contribute O(1/M). By Hoeffding, for every fixed ε>0 the probability |C_M(r/M)−m_3²|>ε is at most C e^(−c_ε M), uniformly in r. Union bound over M grid points gives uniform grid convergence in probability. For an intermediate position (r+τ)/M, τ∈[0,1], the two piecewise-constant cell grids overlap with fractions 1−τ and τ, so their circular convolution is exactly the linear interpolation of these two neighboring grid values. Thus ||C_M−m_3²||∞→0 in probability on the full circle.

These random assignments have mean density a+(b−a)\hat p_M, with \hat p_M→p in probability but not necessarily exact mean one. Correct at most |#b cells−floor(pM)|+1=o_P(M) cells to get exactly floor(pM) b-cells, all others a except one with intermediate value a+(b−a)(pM−floor(pM)). This makes the total density integral exactly one and preserves the interval bounds. Its cubed function changes in L¹ by o_P(1) with both cube functions uniformly bounded in L∞. The convolution changes in sup norm by o_P(1) via the same L¹–L∞ product bound. Hence there exists a deterministic sequence of corrected densities obeying the exact bounds/normalization whose \mathcal C converges to (m_3²)^(1/5)=m_3^(2/5). (Choose a realization in the high-probability good events along increasing M.) This proves sharp attainability as a supremum, not necessarily a maximum.

If equality were attained, the first Jensen inequality above would require C_f constant a.e. by strict concavity, since it is nonnegative with positive integral. But C_f=f³*f³, so the Fourier coefficient of C_f at every nonzero integer k is (Fourier coefficient of f³ at k)^2. Constancy forces all those coefficients of f³ to vanish; uniqueness of Fourier coefficients for L¹(T) gives f³ and hence f constant a.e. With mean one this is uniform f and \mathcal C=1, strictly smaller than m_3^(2/5)>1 because a<1<b and strict convexity of x³ at the nontrivial endpoint mixture. Therefore the supremum is not attained. When a=0,b=B, m_3=B², giving the exact supremum B^(4/5). The uniform density is of course allowed and uniquely minimizes as proved above.

## Scope and dependencies

This theorem is for the actual circular SPD pair palette, not a leading-constant formula for noncircular ovals. It gives an exact functional for arbitrary fixed angular density in L³ (even measurable unbounded), not every nonatomic law. The f∉L³ singular cases previously studied have different powers or logarithmic enhancements, consistently outside this finite integral formula.

A. c4_uniform_circle_renewal_constant_final/proof.md: all factorial moments cluster-rank argument, actual local block packing, Poisson renewal mean constant.
B. c4_circle_distribution_free_self_bounding_final/proof.md: physical inclusion monotonicity, E−ν∈[0,1], variance and all-moment comparison.
C. c4_uniform_circle_all_moments_final/proof.md: local small-cell triple-block geometry and Poisson moment technique (the present truncation uses a bad-marked strengthening and L³ block Hölder).

The new ingredients are the uniform bounded measurable density local convolution, quantitative L³ truncation stability, and exact functional optimization over density bounds. The use of Hölder, Cauchy–Schwarz, convolution/Fourier uniqueness and Hoeffding is standard.
