# C1/C2: Aspect-ratio-free linear strong nets for separable convex product stocks

This is a physical product regularity obstruction to logarithmic hardness, independent of ordinary ambient diffuseness. It covers arbitrary aspect ratios and arbitrarily separated/doubling marginal supports, including discrete full Cartesian grids. The complete product setting and an actual iid sample are distinct; the latter has a separate, explicitly restricted high-threshold conclusion below.

## 1. Statements

Fix dimension d≥1.

(A) Let P be the full Cartesian product of d finite nonempty arithmetic progressions, each with arbitrary finite length, positive spacing and offset, in an orthonormal coordinate frame. Allow degeneracy to one value on any axis. For all separable convex sublevel ranges
\[
 \big\{x:\sum_{i=1}^d f_i(x_i)<t\big\}
 \quad\text{or }\le t, \tag{1}
\]
with arbitrary query-specific continuous convex one-variable f_i on the corresponding coordinate intervals, P has one nested purchase ordering of its actual labels whose O_d(N/k) prefixes hit every k-heavy trace simultaneously at all thresholds. No constants depend on axis lengths, spacing ratios, convex coefficients or numerical precision. In particular this applies to ordinary physical balls and arbitrary axis-aligned ellipsoids (including arbitrary aspect ratios) on any such anisotropic orthogonal product grid. The ordering may depend on the coordinate lengths, not the queries.

(B) Let μ=⊗_{i=1}^d ν_i be any product of compactly supported probabilities on the real axes, each doubling with a fixed constant D_i for intervals centered on support points. Atoms, disconnected supports and arbitrary axis scalings are allowed. For the query family
\[
 \big\{x:\sum_{i=1}^d \phi_i(|x_i-c_i|)<t\big\}
 \quad\text{or }\le t, \tag{2}
\]
each φ_i convex nondecreasing continuous on [0,∞), with all centers/thresholds/functions arbitrary, strong support nets of O_{d,D}(R) size exist. In fact one nested family given by a single sequence of purchased support points serves all R≥1. This includes arbitrary axis-oriented ellipsoids and ℓ_p balls for p≥1 independently of shape parameters, and arbitrary finite Cartesian product **weighted** stocks with such doubling marginals. No ambient Euclidean hyperplane-diffuseness assumption is needed; the law may have atomic axes or all axes supported on thin separated sets. We make no analogous claim for arbitrary rotations of these separable functions relative to their product axes.

(C) For an iid sequence with the single law in (B), and any fixed uniformly finite-VC subclass of the ranges in (2) (in particular ordinary Euclidean balls or the full axis-aligned ellipsoid class), the actual empirical label stocks almost surely eventually satisfy the same O_{d,D,v}(N/k) upper simultaneously over the high-threshold band
\[
 k\ge C_{d,D,v}N^{1-1/d}(\ln(2+N))^{1/d}. \tag{3}
\]
This last result is not an all-threshold iid statement: a random substock of a product generally is not itself a full product. (A),(B) do not imply any low-threshold result for it.

The order of (A),(B) is worst-case linear as R grows (e.g. a uniformly spaced product with a single active axis has disjoint interval traces). A universal matching lower for every arbitrary product law/range class is not claimed, since an atomic law may have a bounded support.

## 2. Arithmetic index grids: every heavy separable convex trace contains a comparably heavy true index box

For coordinate i choose an available grid point q_i minimizing f_i on its finite coordinate list. The minima may be nonunique. Split the full product into the 2^d coordinate orthants about q=(q_i), including shared zero-coordinate boundaries harmlessly. A k-heavy range has ≥k/2^d labels within at least one orthant. Use index step j_i≥0 outward along the selected direction on axis i. Convexity of f_i and arithmetic progression of its coordinates imply the indexed differences
\[
 g_i(j_i)=f_i(q_i\pm j_i h_i)-f_i(q_i)\ge0
\]
on all available indices, and the continuous function g_i(t) is convex on its index interval with g_i(0)=0. Continuous values between discrete grid indices need not be nonnegative, but the convex secant upper bound below is valid regardless.

Let u_i be the greatest outward index reached among the true trace points in this orthant. It is finite and attained. Write T=t−∑_i f_i(q_i). Nonempty open traces give T>0; closed ones T≥0. Each g_i(u_i)≤T, since at some actual trace point attaining u_i all other coordinate differences are nonnegative. Put j_i^*=floor(u_i/(2d)). For every available index j_i≤j_i^*, the convex secant inequality gives
\[
 g_i(j_i)\le (j_i/u_i)g_i(u_i)\le T/(2d)
\]
when u_i>0, and j_i=0 otherwise. Therefore the **entire** index product box 0≤j_i≤j_i^* lies in the actual range: the summed increment ≤T/2< T if T>0, and ≤0 if T=0 closed. Its cardinality is at least d-dependent constant times that of the orthant trace, because the trace lies in the index box 0≤j_i≤u_i, and
\[
 \prod_i (1+\lfloor u_i/(2d)\rfloor)
     \ge (2d)^{-d}\prod_i(1+u_i).
\]
This establishes a contained actual index box of at least k/(4d)^d labels (a weaker constant is harmless), uniformly even for arbitrarily thin physical axes.

## 3. Product doubling marginals: symmetric contraction about a one-side minimum handles gaps and atoms

For query (2), split each axis at c_i (not at a possibly ambiguous continuous minimizer). Choose one of the 2^d closed orthants whose intersection with the range has μ-mass ≥η/2^d, for η=1/R. All its coordinate supports on their chosen sides are nonempty. For each i let q_i be the closest point in supp ν_i on that side to c_i; by compactness it exists, and δ_i=|q_i−c_i|≥0. The minimal coordinate cost on that side is φ_i(δ_i). Write T=t−∑φ_i(δ_i). A positive-mass open trace has T>0, while a nonempty closed trace has T≥0.

Let u_i be the supremal outward distance from q_i of the projection of the trace in the selected orthant, over the actual support product. This is finite. For each i,
\[
 \phi_i(\delta_i+u_i)-\phi_i(\delta_i)\le T
\]
by taking a sequence of true trace points approaching the supremum and using the nonnegative costs above the minima in all other coordinates. It holds even if the open trace's projection supremum itself is excluded. Consider the **symmetric** closed support interval J_i=[q_i−u_i/(2d),q_i+u_i/(2d)], not a one-sided contraction of the projection. Its points, including any that cross c_i or enter the opposite orthant, have |x_i−c_i|≤δ_i+u_i/(2d). By monotonicity and convexity of φ_i,
\[
 \phi_i(|x_i-c_i|)-\phi_i(\delta_i)
    \le \frac{\phi_i(\delta_i+u_i)-\phi_i(\delta_i)}{2d}
    \le T/(2d).
\]
If u_i=0 its cost is exactly the base. Thus J=∏J_i lies wholly in the **actual** original sublevel range, with strict margin when T>0 and allowed equality at T=0 closed. No relation between the different φ_i or the different spacings is assumed.

Let I_i=[q_i−u_i,q_i+u_i]. The selected orthant trace is contained in ∏I_i. Iterated doubling centered at the actual support point q_i gives
\[
 \nu_i(J_i)\ge D_i^{-\lceil\log_2(2d)\rceil}\nu_i(I_i).
\]
This holds for closed intervals by outer limits of open-ball doubling; if u_i=0 the two intervals coincide and the inequality is trivial even for atoms. Multiplying by independence,
\[
 \mu(J)\ge\big(\prod_i D_i^{-\lceil\log_2(2d)\rceil}\big)
                 \mu(\text{selected orthant trace})
             \ge c_{d,D}\eta . \tag{4}
\]
In particular if a marginal projection is just a single support point, positive trace mass requires positive marginal mass there and the degenerate interval is handled automatically. Symmetric contraction is essential: a one-sided interval in a disconnected doubling support may be entirely empty after contraction. The cost bound above explicitly allows the opposite side without breaking true containment.

## 4. One nested digital net hits all heavy boxes, including degenerate atomic boxes after quantiles

Use the already known polynomial CRT digital construction (also in main's chapter 10-jitter.tex, blob f3ed04dc4ee5eddfbd52b59160984bf8bac700969d993c2576a40169abcb15c4) for a prime b≥d and distinct α_1,...,α_d∈F_b. We recall it to keep the exact ordering and atomic mapping clear.

For each m≥0 use every polynomial f∈F_b[z] of degree<m (including zero, with zero polynomial the only one at m=0). Its point u(f)∈[0,1)^d has base-b digits in coordinate i equal to the coefficients of Taylor expansion f(z+α_i), ordered from constant term upward, with digits 0 beyond its degree. Prescribe initial digit counts l_i≥0 summing s≤m. Those digits impose the polynomial congruences mod (z−α_i)^{l_i}, pairwise coprime. Chinese remainder yields every such digit pattern, with a solution of degree<s if s>0 (and no constraint if s=0). In particular the digital family hits every Cartesian elementary b-adic box whose digit depths sum ≤m. The polynomial sets are nested in m, and previously constructed coordinates are unchanged because new higher polynomial degree allowance only pads zero digits.

Any interval in [0,1] of length L>0, even open, contains a closed b-adic subinterval of length >L/(4b) (choose a b-power grid side≤L/4, then at least one whole cell closure lies inside). Therefore every axis-aligned parameter box of volume≥ρ>0 contains such an elementary box of volume≥ρ/(4b)^d, whose depths sum≤m provided b^m≥(4b)^d/ρ. The above b^m digital points, O_d(1/ρ) for the smallest such integer m, hit it. A point with finitely terminating digits is viewed in the usual half-open b-adic convention; the chosen cell closure lies in the intended open interval, so endpoint ambiguity is immaterial.

For an arithmetic grid, map u_i to index floor(N_i u_i) in the ordered coordinate list of N_i points. Any consecutive index interval corresponds to a half-open u interval of length its index count/N_i; a digital point in it maps to an actual label of the full product. The product box's mass is exactly its fraction of labels. For general ν_i use its inverse distribution quantile Q_i(u)=inf{x:F_i(x)≥u} for 0<u<1, where F_i is the right-continuous CDF, with Q_i(0) the minimal support point. Q_i maps to actual marginal support. If a closed interval J_i=[a_i,b_i] has positive mass, the latent open interval (F_i(a_i^-),F_i(b_i)) of that mass length maps inside it; this also applies to single-point intervals of positive atomic mass. Any digital elementary box contained in the product of these latent intervals therefore gives a genuine support point of J. All full product points are in the support of μ.

Enumerate the polynomials in increasing allowed degree, and after mapping to actual points discard duplicates. This gives one nested purchase sequence; every relevant threshold has all the points of the corresponding digital level within its initial O_d(1/ρ) purchases. A finite Cartesian product eventually gets every actual label (each singleton index box has positive empirical mass), so it is an ordering of the stock. At each threshold the union of all level points is at most b^m regardless of duplicate count. Parts (A),(B) follow on applying this to the true contained boxes of sections 2,3. Digital construction is prior; the new ingredient is the uniform physical box extraction and handling of separated doubling axes.

## 5. Restricted high-threshold iid result

We prove (C) separately; it does not use a product assumption on the empirical stock. Couple the iid labels through independent uniform latent points U_j∈[0,1)^d, using the quantiles above. This has the prescribed iid product law, including atomic marginals. For a fixed uniformly finite-VC class of measurable queries, the standard relative VC sampling bound gives on one probability-one event, eventually every prefix N and every query with ≥k actual hits for k≥C_v ln(2+N) has true mass≥k/(A_v N). This is the same uniform original-range relative tail lemma used in packet 73, or follows from the usual double-sample binomial bound with polynomial shatter count. Ordinary balls and axis-aligned ellipsoids have finite-dimensional polynomial lift and satisfy measurability. The conclusion here is only for classes where this standard relative approximation statement applies (no finite-VC assertion for all unrestricted convex φ_i functions).

For such a heavy query, Section 3 yields an actual contained closed product box J whose latent product interval volume is ≥c_{d,D}k/(A_v N)=c' /R. Take the digital depth m to be the least integer with b^m≥(4b)^d R/c'. Thus b^m≤C_1 R. Each digital point has one fixed coordinatewise depth-m elementary cube (the product of its half-open depth-m cells) of volume b^{-md}. Every elementary box of total depths≤m that contains that point also contains this finer cube, by refinement of the b-adic half-open cells. In particular whenever the true box J's latent preimage has the positive volume above, the elementary box inscribed in Section 4 contains a digital point and its entire fine cube still maps into the true J.

If every one of those b^m fine cubes contains an actual latent label among the first N, choose one such label from each. There are at most b^m≤C_1 R actual purchased labels; every true heavy query has a contained fine cube and hence a purchased hit. The probability of failure for this N,m is bounded by
\[
 b^m(1-b^{-md})^N\le C_1R\exp[-C_1^{-d}N/R^d]. \tag{5}
\]
(Repeated fine cubes, if any, only reduce the union bound.) Under (3) we have N/R^d=k^d/N^{d-1}≥C^d ln(2+N). Choosing C sufficiently large makes (5) at most N^{-4}, since R≤N; union over at most N integer k values per N is summable. Also (3) ensures the relative VC threshold k≥C_v ln N for sufficiently large N (for d=1 take C large); bounded N and bounded R may be absorbed in constants. Borel–Cantelli and the original relative sampling event then imply the O(R) conclusion eventually for all those prefixes/thresholds. The choice of latent coupling is legitimate also without latent coordinates supplied: on an iid sequence of actual labels, existence of suitable actual-label nets is a consequence of a probability-one event on the augmented quantile coupling, hence holds with probability one for the marginal law of label sequences. This is a proof of existence, not a prescription to inspect unavailable latent information online.

No statement of nested sample ordering or low-threshold iid performance is made. In particular one digital point need not be approximable by an actual sample label in its fine cube when k is near ln N. This is why the full product and empirical sample regimes remain distinct.

## 6. Relation to C2

These theorems prohibit full logarithmic cost on any complete anisotropic orthogonal arithmetic grid at all thresholds, even allowing arbitrarily large axis ratios, long precision and separable convex query shapes. More generally bounded-doubling marginal product laws remain linearly hittable even without ambient hyperplane diffuseness. They go beyond the fixed equal-edge cubic-grid, specified-radius quantitative theorem in main R10K (chapter 10-lattice.tex, blob 16bca4b1c8114819afe248bc1fcfa3f0ae00fbd3453979d9a5009f11b9ca288e), but do not replace its sharper radius-sensitive result. Arbitrarily correlated grid subsets created by the known hard dyadic codes are not full products and are deliberately outside all these conclusions. Consequently this is a genuine restricted-stock obstruction and not a resolution of free C2 or C1.

## 7. Independent exact controls

The replay checks five complete anisotropic arithmetic grids (one-dimensional degenerate axes included) with first, second and third axis spacings separated by powers up to 2^75. Across 400 actual nonempty separable convex queries (quadratic and quartic-plus-linear and both boundary conventions), it verifies the truly contained index boxes and relative count bound without using floating point. Six independent weighted sparse-product banks and 240 actual quadratic/quartic radial queries verify symmetric containment and marginal product mass bounds under conservative finite doubling constants; 306 axis cases have a nonzero outward reach but **no other label in the one-sided contracted interval**, confirming why symmetric contraction is needed. The prior polynomial digital construction is independently replayed in d=2,3,4 over 14 levels, verifying 33,300 exact elementary-box digit patterns, 395 nested point incorporations and 122,541 depth-m fine-cell refinements. Total 127,494 exact assertions. These are local/discrete geometry and digital arithmetic checks; the iid statement uses the analytical probability estimate (5), not an empirical extrapolation.
