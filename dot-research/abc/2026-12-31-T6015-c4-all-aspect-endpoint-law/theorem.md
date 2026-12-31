# Fixed motif count: all-aspect coverage eventually equals the endpoint, and exact algebraic structure over all K

For fixed m periodic residues, let R_K(P)² be the true max over center and rotation of the minimal minor-square power N²+T²/K². Let δ_m(K) be the optimized normalized density of the area-πs aspect-K family. Write δ_m^all(K) for the optimized normalized density of stocks meeting every translate and every rotation of **every aspect k in [1,K] with the same fixed physical area**. The earlier finite-window theorem supplies exact worst-radius truncation for all large K uniformly in the compact reduced family h≤20. We now give two consequences.

**Theorem A.** For each fixed m, there is an explicit threshold polynomial in m (K≥7·10^20 m⁶ suffices) for which
                         δ_m^all(K)=δ_m(K).             (1)
Moreover uniformly over all period stocks in the relevant compact family, their required same-area scale k R_k² is eventually strictly increasing with k, with an explicit positive slope lower. This is about fixed motif count and a bounded growth regime; it does not solve the unrestricted varying-m or arbitrary-stock all-aspect/Danzer question.

**Theorem B.** For each fixed m, δ_m(K)/K is semialgebraic over the rational numbers on the entire interval K≥1, not just eventually. The same is true of δ_m^all(K). Both infima are attained by actual distinct motifs for closed coverage. Therefore there is a finite piecewise algebraic phase diagram in K for the optimum values; an actual optimal stock can in principle be chosen semialgebraically. The open-coverage infima agree, via any strictly larger minor scale. We claim no practical algorithmic complexity or a closed-form formula for every m.

## 1. Uniform large-K monotonicity of the real worst scale

Use the earlier compact shape chart v=(1,0),w=(u,h), 0≤u≤1/2, sqrt3/2≤h≤20, u²+h²≥1, actual maximal empty strip G with 1/(2m)<G≤20. The finite-window theorem gave constants
 D₀=50000m, A_m=4mD₀²=10^10m³, K₀=10^11m³,
 D_m=1024 A_m, M=3D_m+5.
For any K≥K₀, the exact true R_K(P)² is the maximum of the minimum of power over the literal fixed finite window W(P)={p_i+jv+kw: |j|,|k|≤M}, with center in the period parallelogram. Its proof also showed that at any maximizing finite-window query there exists a primitive approximating period direction such that its signed angle θ to the desired tangent and the nearest original projected-row distance d₀ satisfy
                     |sinθ|≤A_m/K²,  d₀≥G/2−A_m/K².    (2)
Every actual site has original absolute normal distance≥d₀ in this reference.

All sites in W have displacement from any tested center bounded by
               C=23(M+2),
because the reduced basis length sum is <22 and the motif/center phases lie in [0,1]². Define
               K_* = 100m(A_m+C+12).
It exceeds K₀; the constants here are intentionally generous. For K₁≥K_*, take a maximizing finite-window center and angle at K₁. In the local approximating period coordinates for each W site, its desired normal absolute value N satisfies, using (2) and cosθ≥1−|sinθ|,
  |N| ≥ (G/2−A_m/K₁²)(1−A_m/K₁²)−C A_m/K₁²
      ≥ G/2−A_m(C+11)/K₁²
      ≥ G/4.
For the last step note A_m(C+11)≤(A_m+C+12)² and 1/(10000m²)<G/4. The desired tangent absolute value T is bounded by C for every W site.

Now for any K₂>K₁, at this same center and angle each W site's same-area scale power changes by
 (K₂ N²+T²/K₂)−(K₁ N²+T²/K₁)
             = (K₂−K₁)(N²−T²/(K₁K₂))
             ≥ (K₂−K₁)/(128m²).
Indeed N²≥G²/16>1/(64m²) and T²/(K₁K₂)≤C²/K₁²<1/(10000m²). The minimum over the identical literal window shares this lower increase. Taking the maximum over all center and angle at K₂ (which is the actual true worst scale by the finite-window identity at both K's) proves
               K₂ R_{K₂}(P)² − K₁ R_{K₁}(P)²
                           ≥ (K₂−K₁)/(128m²).           (3)
It is not necessary to assume the infinite-stock site minimum at this retained query equals the finite-window minimum at K₂; equality of the global max at K₂ suffices. This avoids a possible error in reasoning about extreme long thin low-value queries.

All earlier k∈[1,K_*] have k R_k(P)²<484 K_*, since picking any motif representative in the same period parallelogram bounds its total displacement by the basis sum <22. On the other hand
                K R_K(P)²≥K G²/4>K/(16m²).
Thus for K≥K_A=8000 m² K_* the endpoint exceeds every early k≤K_*, and by (3) is the maximum over all later k. Uniformly for all physical P in the compact shape family,
                         sup_{1≤k≤K} k R_k(P)²=K R_K(P)².            (4)
The explicit K_A is less than 7·10^20 m⁶, since A_m=10^10m³, M=3072 A_m+5, C=23(3072 A_m+7) and m≥1.

## 2. Transfer to the optimized all-aspect family

A same-area ellipse of area πs and aspect k has semiaxes sqrt(sk),sqrt(s/k). For a fixed actual stock, the smallest scale s covering its all-angle/all-translate queries at that k is k R_k(P)². Therefore the normalized required density for the full aspect interval is
                     (m/h) sup_{1≤k≤K} k R_k(P)².
The endpoint-only infimum has exactly (m/h) K R_K(P)². The former is trivially at least the latter for every stock.

For all sufficiently large K (including K_A), the true endpoint-only optimum may be restricted to h≤20, as proved in the finite-window theorem by comparison with m c_m<4 and the uniform quadratic upper against the h>20 strip lower. Choose such a genuine endpoint-minimizing stock (or any inside near-minimizing sequence if desired). On that stock (4) shows the entire same-area aspect interval has exactly the same required scale as its endpoint. Taking the infimum gives the opposite inequality to the previous trivial bound, proving (1). Open coverage has the same infimum by taking any strictly larger s, simultaneously for all k. The result remains valid for growing m only within the explicitly stated very thin threshold K≥7·10^20m⁶; it says nothing about the optimized unrestricted all-aspect family at m of order K.

## 3. Compact finite reduction for all finite aspect ranges

For any K≥1 the stock consisting of the square period and its origin plus arbitrary additional distinct motif sites has R_K²≤1/2, because the square lattice's Euclidean covering radius squared is 1/2. Thus δ_m(K)/K≤m/2. The average-gap strip bound gives mR_K²/h≥h/(4m), so any endpoint-only optimizer can be restricted to the compact reduced family h≤2m². For all-aspect coverage on [1,K] the same square stock yields normalized density ≤mK/2, while the endpoint's strip lower is ≥K h/(4m). Hence h≤2m² also suffices for all-aspect optimization. Include coincident motif coordinates in compactness; replacing redundant copies by new distinct residues never increases any required radius.

On a bounded range 1≤K≤K₀ (K₀ depends only on fixed m), this larger compact shape family has bounded basis length sum, say B=2m²+2. At any center and any angle the actual power minimum is at most B² simply from a motif representative in the same parallelogram. Coercivity then forces every true winning site to have Euclidean displacement≤K₀ B. The same lattice-coordinate bound used previously gives one finite literal window of integer period representatives, depending only on m, containing all those sites for all these K; its individual query minima equal the full infinite-stock minima. Thus both endpoint and all-aspect worst scales have exact finite polynomial formulations on this bounded K range. For all-aspect, include the real quantified parameter k∈[1,K] and express the same-area scale power k N²+T²/k with the inequality multiplied by positive k.

On the large-K range K≥K₀, the earlier finite-window theorem and compact h≤20 already give an exact finite polynomial formulation of the endpoint optimum. For all-aspect optimization, (1) gives the very large K≥K_A range immediately. On the remaining bounded range K∈[K₀,K_A], use the previous elementary bounded-aspect argument with K_A in place of K₀. Equivalently use the compact h≤2m² across all bounded K≤K_A.

The maxima/minima in these finite formulations are continuous on the respective compact sets (center parallelogram parameters and circle, plus k if varying), and optimum values are attained. Filling duplicates gives true distinct-residue minimizers. Tarski–Seidenberg quantifier elimination applied to the finite polynomial expressions (all constants may be chosen integers/rationals as above), and union of the finitely many real parameter ranges, shows the asserted graphs over K≥1 are semialgebraic. A semialgebraic one-variable graph over the rationals decomposes into finitely many algebraic analytic branches and isolated points, giving the value-function phase diagram, including the eventual Puiseux expansion already proved. A semialgebraic optimal selection follows by sequential lexicographic minimization on the compact optimum fibers. If a selected tuple contains duplicate residues, replace redundant copies in fixed order by a free grid point from a fixed finite rational torus grid with >m distinct points. This is a finite case distinction and thus semialgebraic; it preserves the optimum value. This step gives a literal distinct representative stock without claiming uniqueness of its geometric branch.

The algebraic statement does not claim that every individual geometric symmetry type must change only at the value-function branch boundaries; it concerns a finite decomposition of the optimum value and one definable selection.

## 4. Independent actual query controls

The replay reconstructs several true rational periodic stocks and all their maximum strip midlines. At selected real center and angle choices near those midlines, it computes exact minima over the full stock using actual row minimization and continuous tangent lower bounds. It verifies the uniform parameter inequalities, the positive same-area scale increase at several very large K₂>K₁ choices, and the finite-window geometry; separate bounded-K queries are checked against direct finite lattice windows as an independent control. No finite bank is claimed to replace the monotonicity proof for the global maximum, which is analytic and uses the proven worst-radius equality.

## 5. Actual counterexample to global monotonicity of one stock

Uniform eventual monotonicity does not extend to all K for arbitrary fixed physical stocks. Take the square grid of mesh 7/20=0.35, period square of side 21/4=5.25 (15 mesh steps), and remove grid sites at distance less than one from any period-lattice hole center. The resulting literal periodic stock has 200 distinct motif residues (225 grid residues minus the 25 offsets with squared integer norm≤8). At a hole center the nearest retained points have physical distance 21/20, hence R₁²≥441/400>1.

Nevertheless every translation and rotation of an ellipse of area 0.9π and aspect four meets this stock. Its semiaxis squares are a²=18/5,b²=9/40. Inside any such actual ellipse put two small closed disks of radius η=27/100, centered at displacements ±t=±32/25 along its major tangent. They lie strictly within the ellipse because
     (t+η)²/a²+η²/b² < 1
(the componentwise rectangle bound suffices). The disk centers are 2t=2.56 apart, larger than 2(1+η)=2.54. Thus they cannot both lie within distance 1+η of the same hole center. Nor can they lie that near two different hole centers, since the hole center separation 5.25 is greater than 2t+2(1+η)=5.10. At least one disk center is therefore farther than 1+η from every hole center. The nearest actual full-grid point has displacement at most (7/20)/sqrt2<η, so it lies in that interior disk and outside every removed unit disk. It is a real retained site. This proves true strict coverage for all centers/angles and
                      4 R₄(P)² ≤ 9/10 < R₁(P)².
This is a physical counterexample for one fixed stock to globally increasing same-area required scale. It does not compare optimized infima at those two aspects; it identifies why the eventual monotonicity theorem must not be presumed at small K. The replay also verifies the exact motif count, actual empty circle and actual retained hits over rational centers/rotations for this counterexample.
