# Actual high-load fractional shape pressure: an entropy-weighted physical strip integral upper

## Statement (explicitly fractional, local annulus)

Continue actual near-round analytic-germ shape model and tangent model, with f comparable measurable circular angular density, L=log n, M=n^(6/5)L^(-1/5), H=θ/M for fixed θ>0. Choose a small regular strong two-contact load chart I×J, a compact bank of actual SPD effective shapes in a bounded two-dimensional affine coordinate rectangle Ω=T×U (shape B=(t,u), homogeneous α=1), as in c4_physical_two_shape_modpoisson_high_load_final. Compatibility determinant Δ never zero, all bank root functions φ_B uniformly decreasing diffeomorphisms on enlarged I, strictly strong support at root, disjoint arc groups; choose bank small enough all have positive limiting true tight-guard load coefficient

    Λ(B) = θ^5/120 ∫_{I:φ_B(p)∈J} f(p)^3 f(φ_B(p))^3(1+|φ_B'(p)|) dp >0

uniformly. This is the full load count Z_B with four actual guard sum≤H, regardless of target subset. Every shape in Ω physical for sufficiently small positive e (bounded effective B); tangent valid too. Freeze a smaller target pair patch P=I_0×J_0 inside I×J so for every target p,q its exact double-contact compatibility line has graph u=ℓ(t;p,q) lying strictly in U for all t∈T, with fixed margin, and transverse residual derivative |S_u| bounded below. This is possible by choosing T along a regular strong ray segment and small angular target patch.

Fix a∈(0,1) and restrict target demands to p,q∈P with actual four gap marks m=(a_p,b_p,a_q,b_q)>0 (divide gaps by H), satisfying a≤|m|_1≤1. Denote minimum FRACTIONAL actual physical shape cover of these demands by F_n: nonnegative weights on finitely many real SPD shapes, sum of weights of those serving each demand≥1, minimum sum. Each shape may use different affine/constant terms for different pairs against full stock. We do not assert integer equality.

For t on exact compatibility line B_t=(t,ℓ(t;p,q)), let κ_p,κ_q be half second angular derivative of its equal-zero double-contact restriction at p,q, and R=−chord_normal'(q)/chord_normal'(p)>0. Let S(B;p,q) be raw pzero q-derivative residual, linear-affine in B; for each pair and t,

    ω(t;p,q,m) =
       [κ_q(a_q+b_q)+R κ_p(a_p+b_p)] / |∂_u S(B_t;p,q)| >0.     (1)

This is the EXACT first-order width of actual physically usable strip in the u shape coordinate divided by H (both signs jointly, using real guards), not a sufficient-strip constant selected arbitrarily.

Choose any entropy r∈(0,6/5), and define continuous w(B)>1 uniquely by

    Λ(B) [ w(B) log w(B)−w(B)+1 ]=r.                           (2)

Then for any continuous nonnegative g on Ω satisfying the continuum physical strip inequalities

    ∫_T g(B_t) w(B_t) ω(t;p,q,m) dt ≥1                           (3)

for every (p,q)∈P and every mark vector in the closed simplex a≤|m|_1≤1 (nonnegative coordinates allowed in constraint), we have

    limsup E[F_n]/M ≤ (1/θ) ∫_Ω g(B) dB,
    Pr{F_n/M ≤ (1/θ)∫ g + ξ} →1  for each ξ>0.                (4)

Thus one may infimize over all such continuous densities. The feasible set is nonempty (positive uniform ω on this annulus and T positive length). Relative to the same deterministic smooth strip-area sufficient bound with w≡1, this true stochastic high-load fractional upper improves by at least factor inf_B w(B)>1: any g_0 satisfying unweighted constraints gives g=g_0/w, with integral ≤(inf w)^-1 ∫g_0. This is an upper variational bound, not proof of exact fractional optimum, and concerns one local guard annulus. The global integer leading pressure is still open; no transfer from abstract Bernoulli cover is claimed.

Actual mechanism: use fixed 2D shape grid δH, choose only physically high-load shapes with rare selection rate n^-r (thinning their true load events to a common rate). A particular demanded pair contained by a candidate shape shifts its high-tail threshold down by ONE in the remaining stock; Palm insertion changes selection probability by the asymptotic factor w(B), exactly the load entropy tilt. The continuum width ω transfers this density of conditional candidate counts to a fractional cover. Quantitative two-shape high-tail decorrelation gives polynomially small failure probability for each target, so individually repairing failures costs o(M) in total, not merely o(number of demands).

## 1. True two-sided physical shape strip and mark closure

Recall deterministic equal-boundary normalization and pzero affine solve from c4_physical_log_load_ld_shared_lower_final §1. For a fixed target p,q and shape B_t on its exact compatibility line, let W_t have both selected values zero, both angular derivatives zero. It is strictly positive everywhere else with uniform positive angular second derivatives near p,q in this compact chart. For arbitrary B=(t,u) near line, pzero affine solution W_B with values p,q zero and derivative at p zero, and any other affine correction preserving values differs by τ chord-normal function l. Write S(B)=W_B'(q). It is affine-linear in B and thus exactly

    S(t,u)=S_u(p,q) (u−ℓ(t;p,q)).

The coefficient nonzero uniformly. Orient u coordinate if desired; sign does not affect width. Let u−ℓ=H x with x bounded. From the four actual guards p−H a_p,p+H b_p,q−H a_q,q+H b_q, strict positivity of W_B+τl is, by uniform Taylor after division by each positive guard length and H,

    τ l'(p)/H ∈ [−κ_p b_p, κ_p a_p] + [-O(H),O(H)],
    S_u x + τ l'(q)/H ∈ [−κ_q b_q, κ_q a_q]+[-O(H),O(H)].

The curvature and ratio in this formula evaluated on line B_t: coefficient differences O(H) because B shift O(H), τ=O(H) (first guards opposite signs), uniform regardless of individual mark tending to zero. Conversely interval overlap with O(H) strict margins gives true τ and all four strict guard inequalities by same Taylor. Eliminating τ yields necessary strip and sufficient interior whose endpoints differ from

    S_u x ∈ [−κ_q b_q−Rκ_p b_p, κ_q a_q+Rκ_p a_p]

by O(H) in x, i.e. O(H²) in u. This proves width coefficient (1). Actual full-stock sufficient beyond four guards: W_B+τl C²-close to compact strongly supported W_t, positive outside fixed small endpoint neighborhoods; angular restriction strictly convex within them. Any farther actual outsider on each side lies beyond guard and positive by convex secant slopes, as before. This is true even if another outsider is close to p/q, because guards are actual nearest points. Equal-zero selector shifted tiny negative yields strict inside. No imaginary sample point/guard invoked.

For our positive mark annulus the strip has width ≥c a H uniformly, regardless of zero limiting individual marks, so a fixed O(H²) shrink gives nonempty interior for large n. All such strips inside Ω by target line margin. Entire strip geometry smooth in (p,q,t) and linear in marks. We may choose a deterministic closed subinterval of each sufficient inner strip (shrink by a larger universal constant times H²), denoted usable band A_d(t) for actual demand d; all its points strictly serve d. Width Hω+O(H²), centered within O(H) of line. Constraints posed on closed marks with zero allow compact uniformity; actual random distinct guards have strictly positive marks.

## 2. Physical high-load candidates on deterministic shape grid with common rare rate

Put δ>0 fixed small (chosen using slack later). Rectangular grid in Ω with mesh δH in both t,u, cardinal O_δ(H^-2). Each grid shape actual SPD (or tangent) and fixed independent of stock. Let μ_B=EXTERNAL deterministic exact Poisson mean of its full tight-guard pair load Z_B at intensity n f, from previous packet; μ_B/L→Λ(B) uniformly and μ_B comparable L. All following thresholds deterministic functions of B,n, not empirical means.

For each grid B choose k_B maximal integer with

    Q_B(k_B):= Pr{Pois(μ_B)≥k_B} ≥ p_n:=n^-r.

This maximum exists, and for large n k_B>μ_B. Uniform Poisson LD from one-mass Stirling plus Chernoff: μ_B/L→Λ(B) positive compact range, r fixed >0, so k_B/μ_B→w(B)>1 uniformly, ratios bounded above and below away from1. Specifically k_B/L tends to unique z>Λ with I_Λ(z)=r (threshold rounding log difference O(1)/L); w=z/Λ solves (2). To justify uniformity without requiring rate of μ/L convergence: for any fixed ratio offset ε>0, compact Λ range and strict monotone I_Λ on z>Λ give common positive exponent gap; Stirling errors O(log L) uniform, so sandwich threshold. And Q_B(k_B)≤C p_n uniformly: Q(k_B+1)<p_n by maximality and Q(k_B)=Q(k_B+1)+Pr(Pois μ=k_B)≤(1+(k_B+1)/μ) Q(k_B+1) because Q(k_B+1)≥mass at k_B+1.

Independently for each grid shape draw Bernoulli thinning with probability q_B=p_n/Q_B(k_B) in a fixed [c,1]. Select shape only if it is thinned-in AND its ACTUAL stock load Z_B≥k_B. Let indicator I_B. The one-shape exact high-tail theorem c4_physical_two_shape_modpoisson_high_load_final, uniform in shape and threshold, gives

    Pr(I_B=1) = p_n(1+O(n^-c_0)).

For shape pairs of homogeneous distance≥H^γ for any fixed γ<1, the two-shape high-tail theorem gives joint probabilities equal to product to relative O(n^-c_0), after independent thinning. Effective bounded affine bank coordinates and homogeneous sphere normalization bi-Lipschitz uniformly, so the same statement holds for Euclidean affine shape distance≥C H^γ (absorbed constants). We choose γ with r<6γ/5, possible since r<6/5. These estimates are for fixed-size actual iid stock, not independent Bernoulli incidence.

## 3. True Palm insertion bias exactly w(B) for any contained demand

Fix a target demand and condition on its six actual selected/nearest guard coordinates, with no extra point in the four intervening guard gaps. For each grid shape B in its sufficient band, it truly selects target against all full stock by §1. Also its root satisfies |φ_B(p)−q|≤CH (pzero residual O(H); derivative lower). The conditional other-load construction of previous mod-Poisson packet §7 extends verbatim from exact root φ_B(p)=q to this O(H) shift: delete p regions within C H L² of target p and corresponding blocks/cuts, so any retained demand's two endpoints and four guards avoid all six pinned coordinates/exclusion. Because inverse root derivative lower and root discrepancy O(H), appropriate fixed C suffices. Rest sample remains iid outside excluded local mass O(H); exact Poisson reference mean for retained other load differs from original μ_B by O(L H L²+L(H+1/n))=O(n^-c_1), uniform. Conditional high-tail and two-shape relative formulas remain valid by same bounded-degree block proof and Fourier conditioning (even when candidate shapes depend on target, condition fixes them).

Let I_{B,d}^{-} denote event shape B thinned-in and its retained other load≥k_B−1. Since actual full load also counts distinguished target once (not in retained count) and all retained demands distinct from it, I_{B,d}^{-}≤I_B pointwise under conditioning. Its conditional probability

    Pr(I_{B,d}^{-}=1 | d guards) =
        p_n [Q_B(k_B−1)/Q_B(k_B)](1+O(n^-c_1)).             (5)

For two separated usable candidates, corresponding joint conditional probability equals product to relative O(n^-c_1), since their retained count threshold k_B−1 still in compact upper-tail ratio range, conditional mean difference polynomially small. Same thinning choices independent of fixed stock/guard conditioning. This is a LOWER contained selection event; we do not claim all actual extra nearby demands independent.

Uniformly for μ≈L and k/μ bounded in [1+η,C], Poisson upper tail ratio Q(k−1)/Q(k)→k/μ. To see, mass m_k at k and

    Q(k)/m_k = ∑_{j≥0} μ^j/((k+1)...(k+j)).

Each fixed j term tends uniformly to (μ/k)^j (relative error O(j²/k)), and dominated by geometric (1+η)^-j. Thus Q(k)/m_k = (1−μ/k)^-1+o(1) uniformly. Then Q(k−1)=Q(k)+(k/μ)m_k gives ratio k/μ+o(1). From (2),(5):

    Pr(I_{B,d}^{-}=1 | d guards)=p_n (w(B)+o(1))             (6)

uniform. Crucially bias is multiplicative constant >1, not a heuristic "load popularity" improvement. It arises because an already-contained actual demand adds one to load count, while all remaining correlated stock effects alter the reference load mean by only polynomially small amount. We use polynomial accuracy of pair relative tails for variance, not a heuristic independence approximation.

## 4. Cover weights and exact continuum line integral

First assume (3) with strict slack 1+ε uniform over targets/marks (later multiply g by1+ε). Assign fractional weight

    a_B = δ² H g(B) / p_n

to each selected actual grid shape I_B=1, zero otherwise. Cost W=∑ a_B I_B. For actual target d, its received weight ≥ C_d:=∑_{B∈usable bands of d} a_B I_{B,d}^{-}. By (6),

    E[C_d | d guards] = δ² H ∑_{B usable} g(B) [w(B)+o(1)].

We bound this sum uniformly in p,q and mark annulus using real strip width formula §1. Along t-grid t_i, permitted u interval A_d(t_i) has width H ω(t_i) +O(H²); grid counts differ from width/(δH) by O(1). Values g(B)w(B) differ from g(B_{t_i})w(B_{t_i}) by uniform o(1) (continuity on compact bank, distance O(H)). Thus for each t_i,

    δ² H ∑_{u grid in band} g(B)w(B)
       = δ H ω(t_i) g(B_{t_i})w(B_{t_i}) + O(δ² H)+o(δ H),

uniform (δ fixed, constants may depend g). Sum O(1/(δH)) t-rows; Riemann sum with mesh δH converges uniformly because ω and line map smooth on compact target/mark sets and g,w uniformly continuous. Total count rounding error O(δ), other errors o(1). Therefore

    E[C_d | d guards] =
       ∫_T g(B_t) w(B_t) ω(t;p,q,m) dt + O(δ)+o(1),           (7)

where equality additive error (for sufficient shrunken strips) uniform. Possible outer boundary rows harmless O(δH); compatibility line interior margin ensured. Choose δ small enough relative slack, then n large ⇒ conditional expected coverage≥1+ε/2 uniformly. This is an integral with dt, not Euclidean arc length along line; ω is u-width at fixed t, and Ω cost uses Lebesgue dt du, so no missing slope Jacobian.

## 5. Conditional coverage variance polynomially small

For fixed δ the usable grid set lies inside O(H)-thick graph in Ω, length O(1); number ≤C_δ/H. Each weight a_B≤C_δ H/p_n. For any candidate B, number of other usable grid points within Euclidean distance d_n=C H^γ is ≤C_δ d_n/H: their t coordinate must lie in interval length O(d_n), and each t row has O_δ(1) permitted u-grid points since band width O(H). This bounds rows even when curved or steep, and Ω coordinates uniformly bi-Lipschitz. For far distinct candidates conditional covariance abs ≤O(n^-c_1) times product of probabilities by mod-Poisson threshold separation. For close candidates joint probability ≤C p_n, using one marginal (6); diagonal same. Thus

    Var(C_d | d guards)
      ≤ O(n^-c_1) (E[C_d|...])²
           + C_δ (H/p_n)^2 [(1/H)(d_n/H)+1/H] p_n
      = O(n^-c_1)+O_δ((d_n+H)/p_n)
      = O(n^-c_2)

for some c_2>0, because r<6γ/5 and H^γ n^r polynomially vanishes, and means uniformly bounded. No pairwise decorrelation assumed for near grid choices; their number relative to the rare selection degree handled explicitly. Chebyshev and (7) show conditional probability actual received weight <1 at most O(n^-c_2), uniform in actual six-guard target configuration. If a grid shape serves target with other affine terms, all fine: weights shared across demands but affine choices independent per demand as model allows.

Integrate over true target/guard factorial density under fixed n (four distinct outsider labels and no intervening points). Total expected tight target count O(n^6 H⁴)=O(M L) regardless of mark annulus. Hence expected number of uncovered or undercovered target demands ≤C n^-c_2 M L=o(M). For each failed demand add weight1 to one individual genuine SPD shape selecting it, possible by strong compatibility line. This repairs all fractional deficits (even if overpay); total repair cost o(M) in expectation and o_p(M) by Markov. No claim of independence between failure events.

## 6. Total selected weight concentration and expectation

Unconditional E W=∑ a_B p_n(1+O(n^-c_0))=δ² H ∑ grid g(B)(1+O(n^-c_0)). Riemann sum on Ω gives

    H E W → ∫_Ω g(B) dB.

For far pairs covariance abs relative O(n^-c_0) by joint high-tail. Close pairs in full 2D grid: each B has O_δ((d_n/H)²) neighbors at distance≤d_n, since d_n≫H. Total near ordered pairs O_δ(d_n²/H⁴) plus diagonal O(H^-2). Joint selection prob≤C p_n, weights O(H/p_n). Therefore

    H² Var W ≤ O(n^-c_0)(H E W)²
                    + O_δ((d_n²+H²)/p_n) →0

polynomially, again r<6γ/5 more than enough for squared. Thus H W→∫g in probability (and mean). Adding repair and H=θ/M proves (4) under strict slack. The construction includes independent thinning random choices; probability of F_n violating bound on original stock alone is at most probability the constructed random cover cost violates bound over joint stock+thinning, since F_n minimum. Likewise F_n expectation≤constructed cost expectation. This is valid even if optimal fractional cover technically inf rather than min; finite trace family ensures a finite LP but we don't need attainment.

For original non-strict (3), replace g by (1+ε)g for each fixed ε>0, derive bounds, then ε→0 (limsup probability statement by choosing ε small relative ξ). Uniform positive weights and compactness ensure no issues where g vanishes. Because ω≥c a>0 through positive T length, constant g large feasible. w continuous bounded >1 by Λ continuity and implicit monotone eq (2). Thus unweighted feasible g_0 gives weighted feasible g_0/w, and improvement factor stated. The stochastic fractional improvement is genuine for actual ellipse shapes and full physical outsiders; it does not itself provide an asymptotically equal integral palette cost or an exact global limit.
