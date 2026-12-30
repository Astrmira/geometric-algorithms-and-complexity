# Simultaneous bounded-aspect weak ellipse piercing: leading logarithmic upper and exact compactness bridge to Danzer

Take all planar ellipses of **physical area π**, axis ratio in [1,K], arbitrary centers and arbitrary rotations. Let d(K) be the infimum centered upper point density over locally finite supplies meeting every such ellipse, and d_per(K) the same infimum restricted to square-periodic finite motifs. We use the centered square count definition limsup_{L→∞} # points in [−L/2,L/2]^2 / L². Both ordinary open and ordinary closed query conventions have the same infima.

We establish the quantitative upper
      d(K)=d_per(K) ≤ [ln K+5 ln(2+ln K)+O(1)]/π,        (1)
in particular limsup_{K→∞} d(K)/ln K ≤1/π.
The supply is a single periodic finite motif meeting **all shapes in the entire interval**, not a new motif for each aspect ratio. It is the random finite sample plus explicit repair of missed inner test ellipses. This is an upper-leading coefficient, not a claim that order ln K is necessary or that the coefficient is sharp.

We also prove the exact extended-real equality
      inf density for all area-π ellipses of arbitrary finite aspect
                       = sup_{K≥1} d(K),                (2)
and if the right-hand side is finite and queries are closed, some locally finite supply actually attains that infimal centered upper density. In particular uniform boundedness of the simultaneous bounded-aspect periodic optimum is equivalent to the classical planar Danzer problem, by the ellipsoid case of John's theorem and uniform scaling. We do not assert that this supremum is finite.

The distinctions matter: main monograph batches A0964 and A0970 already give a constant-density honeycomb construction for **one fixed** pair of semiaxes, allowing all rotations/translations; their thin-ellipse leading constants are independent of its aspect. A0977 treats a bounded center region and a single long-axis limit. None of these single-shape witnesses is automatically one common supply for all shape ratios. The source paths of these three results were read from the main batches index and their original dot theorem files. The new proof addresses an increasing family of all aspect ratios, not a weaker individual-family bound. Literature context: Solomon–Weiss, “Dense forests and Danzer sets,” Ann. Sci. Éc. Norm. Sup. (2016), https://www.numdam.org/articles/10.24033/asens.2303/, already relates Danzer sets to epsilon-nets and proves O(T² log T) growth; we make no priority claim for the order-log upper generally, only record this explicit periodic alteration coefficient and the compactness statement for this precise density model. Random sample followed by missed-test repair is also an established method for relaxed Danzer box variants; see K. Kashkan, *Dense Forests with Low Visibility*, Theorem 3.1.2 (thesis), https://www.mathematics.utoronto.ca/sites/www.mathematics.utoronto.ca/files/Copy%20of%20Kirill%20Kashkan%27s%20Thesis.pdf. Here the specific anisotropic center count, periodic equal-area aspect interval, and resulting leading 1/π are the stated numerical result.

## 1. Periodization and boundary convention

For K<∞ every query ellipse has major semiaxis at most √K. Suppose a locally finite supply P covers all these queries and has finite centered upper density d. Fix a large square Q=[−L/2,L/2]^2. The finite motif of P sites in the concentric square of side L+2√K, reduced modulo L Z², supplies a square-periodic cover: every query whose center lies in Q is wholly in the enlarged square, hence hits the motif before reduction, and all other centers reduce by a period translation. Its density is at most #P(enlarged square)/L². Taking L→∞ gives the same density upper d, so d(K)=d_per(K) (as infima). This argument holds in either boundary convention. Duplicate motif points may safely be removed.

Open covers imply closed covers. Conversely if P covers all closed area-π ellipses in the specified aspect range, then (1−η)P covers all closed ellipses of area π(1−η)²; every open area-π ellipse contains its concentric such closed ellipse. Hence the open infimum is at most the closed infimum times (1−η)^(−2), and letting η→0 proves equality. The same argument holds for the full unbounded-aspect family. Neither direction uses a boundary-equality point as an open hit.

## 2. Anisotropic finite inner witness bank

For K≥2 set L=8√K and work on the flat square torus of side L. Parameterize the area-π ellipse centered at c by
       E(c,s,θ)=c+F(s,θ) B_2,
       F(s,θ)=R_θ diag(exp s, exp(−s)),
       0≤s≤(ln K)/2, θ modulo π, c in the fundamental square.
Fix δ=1/(20+ln K)≤1/20 and γ=1−5δ>0. Choose an s grid of spacing≤δ covering its parameter interval (including endpoints), and an angular grid of spacing≤δ/K on the projective angle circle. Their counts are O((1+ln K)/δ) and O(K/δ). For each pair t,θ′ of grid parameters, discretize centers by its own anisotropic mesh
                   δ F(t,θ′) Z²
rather than an isotropic mesh of minor-axis spacing in both directions. Include every relevant mesh center in the rotated coordinate bounding box of the fundamental square with an extra one-cell collar, so every physical center c in the square has a nearest mesh center c′ with
          ||F(t,θ′)^(−1)(c−c′)||≤δ/√2.
There are at most C L²/δ² centers for that shape/angle: the square projects to coordinate lengths≤√2 L on both orthogonal axes, axis mesh steps are δ exp t and δ exp(−t), their product δ², and L≥8 exp t supplies ample room for the additive endpoint counts. The mesh does not have to be periodic; all its finitely many relevant centers are reduced modulo the square period when defining the queries. Include the corresponding actual **inner** ellipse c′+γ F(t,θ′)B_2 for each triple. The number M of tests satisfies
                M/L² ≤ C K (1+ln K) δ^(−4).             (3)

Every original query contains one of these inner ellipses strictly, with the appropriate physical lift of c′. Indeed choose |t−s|≤δ and angular distance |θ′−θ|≤δ/K. Writing Δθ for their representative angle,
 ||F(s,θ)^(−1)F(t,θ′)||
   ≤ ||D_s^(−1) R_Δθ D_s|| · ||D_s^(−1)D_t||
   ≤ (1+K|Δθ|) exp δ
   ≤ (1+δ) exp δ ≤ 1+3δ
for δ≤1/20, where D_s=diag(exp s,exp(−s)). Here ||R_Δθ−I||≤|Δθ| and cond(D_s)≤K. Thus for any point p of the closed inner ellipse,
   ||F(s,θ)^(−1)(p−c)|| ≤ (1+3δ)(γ+δ)
                         = (1+3δ)(1−4δ)<1.
This supplies a genuine strict original ellipse hit, even with closed inner bank queries. Periodic center lifts are legitimate: if the torus projection of an inner ellipse is hit, there is a representative periodic point in that actual physical inner ellipse, since projection is defined modulo L. Its diameter<2√K<L makes the projection area exactly
                        A_γ=π γ²
with no self-overlap.

## 3. Random sample, then pay a bounded density for repairs

Draw N independent uniform points of the torus, where
        N=ceil[(L²/A_γ) max(0, ln(M/L²))].
Every bank ellipse is missed with probability (1−A_γ/L²)^N≤exp(−N A_γ/L²). By linearity of expectation the number of missed tests is at most M exp(−N A_γ/L²)≤L². For each missed test simply add its center modulo L. This repair lies strictly inside its inner ellipse; overlaps between repairs only help. There is at least one outcome whose total motif size after the repairs is at most N+L² (expected total bound). The resulting periodic motif meets all actual open queries by Section 2, with density
       ≤ A_γ^(−1) max(0, ln(M/L²)) + 1 + 1/L².
By (3), ln(M/L²)≤ln K+ln(1+ln K)+4ln(20+ln K)+O(1). Inverting γ² incurs only O(1) additive cost because γ^(−2)=1+O(1/(20+ln K)). This is (1); K∈[1,2] can use the K=2 stock. The repair step avoids paying for every test to succeed with high probability: a direct union bound would instead use ln M, adding another ln K from the area of the period cell. The leading coefficient here comes from one angular discretization factor K **per unit physical area**, not from an unsupported numerical density fit. The shape parameter continuum only introduces ln ln K.

An explicit finite rational grid control below exercises the geometry and actual repair (not a proof that the huge asymptotic bank was materialized). The analytic finite-bank count and first-moment argument are the full existence proof; no computational search for an optimum motif is claimed.

## 4. Exact compactness of the infimal densities

Let D=sup_K d(K)=lim_K d(K), since the query family increases with K. Any supply for all aspects covers every finite K, so its density is at least D. If D=∞, (2) is immediate. Suppose D<∞. By Section 1, for increasing integers K_j→∞ choose square-periodic stocks P_j covering all **closed** area-π ellipses of aspect≤K_j with densities at most D+1/j. Translate each by a uniformly random phase in its period square. The induced law ν_j of its locally finite counting measure is stationary under all real translations, and for each bounded Borel set B has expected mass ≤(D+1/j)|B|.

The laws are tight in the vague topology of locally finite counting measures on the plane. To see this, fix nested compact squares S_m increasing to the plane and any probability error η>0. Choose increasing integer bounds M_m with ∑_m (D+1)|S_m|/M_m<η. Markov gives ν_j{μ(S_m)≤M_m for every m}≥1−η uniformly in j. Such measures have relatively compact vague closure by diagonal finite-measure compactness on compact supports. Vague limits of these integer counting measures are still locally finite integer counting measures (colliding atoms may yield multiplicity; on each compact smaller square there are uniformly finitely many atoms in a larger one). The standard counting-measure space with vague topology is Polish here, so Prokhorov gives a weakly convergent subsequence, with limiting law ν. This elementary tightness argument rules out escape to infinite local mass.

The limiting law is stationary since translations act continuously on vague measures. Its expected measure has intensity at most D: for every nonnegative continuous compactly supported f, the nonnegative observable ∫f dμ is continuous, and the weak-limit lower-semicontinuity inequality (or truncations) gives
      E_ν ∫f dμ ≤ liminf_j E_νj ∫f dμ ≤ D ∫f(x) dx.
Approximation by continuous functions gives the corresponding bound for unit cells; in fact the expected measure is translation invariant and bounded by D Lebesgue measure.

For any fixed closed area-π ellipse E of finite aspect, eventually every ν_j configuration has μ(E)≥1. Since E is compact, the set {μ: μ(E)≥1} is closed in the vague topology (upper semicontinuity of mass of a compact set). Its limiting probability is one. Apply this to a countable dense list of center, s, and angle parameters. On the probability-one event of simultaneous hits of this list, every actual ellipse is hit: approximate it by a sequence from the list whose Hausdorff limit is that closed ellipse, and among the chosen hit atoms in a common bounded compact neighborhood one point must persist on a subsequence, by local finiteness. Its limit belongs to the actual closed ellipse. Thus there is a stationary law of globally covering locally finite configurations.

For exact density, apply the pointwise ergodic theorem for the Z² translation action and its increasing centered integer cubes to the integrable observable f(μ)=μ([0,1)^2). These cubes are a tempered Følner sequence (their pair-difference union lies in a cube of at most four times the asymptotic area), so the L¹ theorem applies to the stationary law even without ergodicity. One may use E. Lindenstrauss, “Pointwise theorems for amenable groups,” Invent. Math. 146 (2001), 259–295, DOI 10.1007/s002220100162, or the classical cubic Z² ergodic theorem. The normalized integer-square atom counts converge almost surely to a nonnegative random variable of expectation E f≤D. Hence some globally covering realization has limiting centered square density at most D; the same upper asymptotic density for real side lengths follows by squeezing between integer sides. Remove multiplicities, preserving all hits and only decreasing counts. The resulting locally finite stock has centered upper density ≤D, and the opposite bound already proved forces equality. This proves (2) and attainment for the closed family. It also proves the analogous open infimum by the scaling argument of Section 1, without asserting open attainment.

Finally a bounded-density set meeting all fixed-area ellipses is, after one uniform scaling, a Danzer set for all convex bodies of area one: in the plane John's ellipsoid theorem provides an inscribed ellipse with area at least a fixed positive fraction of each body area. A concentric shrink supplies an inscribed ellipse of one common smaller area; scaling the piercing set gives a hit. Conversely a Danzer set meets fixed-area ellipses after normalization. Thus the precise bounded-aspect supremum question is equivalent to the classical open existence problem. Statement (1) does NOT imply that this supremum is finite, because its upper diverges.

## 5. Physical verification scope

The finite replay uses rational orientation matrices, actual rational semiaxes and a literal square-periodic motif. It enumerates exact inner-ellipse neighbor offsets for a finite physical bank, samples a deterministic-seed initial motif, repairs every missing actual test by adding its center, and checks the complete repaired finite bank. It independently constructs rational perturbations of these targets with true original semiaxes, orientations and centers satisfying the analytic margin bounds. Exact SPD comparisons and actual ellipse powers at actual retained periodic sites verify genuine open-query hits, including lifts crossing a period boundary. The 21 physical shape/angle choices and 65,536 centers each give 1,376,256 exact inner tests; the initial 200-site motif misses 4280 tests, adaptive repairs require 301 actual centers, and the final 501-site motif covers the entire finite bank. Additionally 840 true rational perturbed queries have strict physical hits, 209 cross a period boundary, with all 840 whole-ellipse PSD containment inequalities and 13,440 actual inner boundary points checked. These checks illustrate the mechanism, but neither the asymptotic upper nor the compactness proof relies on a finite-angle simulation.
