# Exact second-order coefficient after optimizing the true two-motif periodic ellipse cover

Let δ₂(K) be the infimum normalized density sρ of periodic stocks with two distinct motif residues meeting all translates and rotations of one area-πs ellipse of aspect K. The earlier exact strip theorem established δ₂(K)/K→1/6, and the unique limiting stock up to elementary symmetries has rectangular period (1,0),(0,4/3) and lattice-coordinate motif (0,0),(1/3,1/2). The fixed-stock second-order formula established that that unperturbed minimizer's normalized rate is 1/6+K^−2+o(K^−2).

**Theorem.** Optimizing the actual motif and period at every aspect gives the sharper exact coefficient
                δ₂(K)/K = 1/6 + 11/(18 K²) + o(K^−2).             (1)
An actual asymptotically second-order optimal family keeps the period rectangular and the second residue at half the vertical period:
     v=(1,0), w=(0, 4/3+20/(9K²)),
     lattice-coordinate motif (0,0),(1/3−7/(9K²), 1/2).
For sufficiently large K it consists of two genuine distinct motif residues. Scale physical stock and ellipse to the required area as usual. Taking minor radius just above the true worst-case minor radius makes the cover strict, without altering the expansion. The formula (1) is not asserted as an exact identity at finite K. This is the optimized two-residue class, not the unrestricted periodic or arbitrary-stock optimum.

## 1. Parameters and uniform local first-order stability of the strip optimum

Use a shortest-vector reduced period representation v=(1,0), w=(u,h), 0≤u≤1/2, h≥sqrt3/2, u²+h²≥1. Translate one motif site to zero, denote the other lattice coordinates x,y modulo one. By the previous uniqueness theorem and by swapping/reflection symmetry we can use the distinguished limiting coordinates
                       z₀=(u,h,x,y)=(0,4/3,1/3,1/2).
Write c(P)=2G(P)²/(4h) for the exact strip coefficient. At z₀ there are exactly five actual maximal strip gaps over four primitive unoriented directions: both gaps parallel to v, the longer gap parallel to w, and one longer gap each parallel to v+w and v−w. Each neighboring boundary row has exactly one tangent phase modulo its respective period. All five gaps and their two boundary phases persist continuously near z₀, because for these directions the two projected residues remain distinct. The two vertical-direction gaps parallel to v must be kept as separate smooth functions even when their relative sizes change. Every other direction has strictly smaller strip gap uniformly close to z₀: at z₀ the primitive vectors outside these four have length strictly greater than two, while G₀=2/3 and h₀=4/3, and a finite direction set suffices uniformly in a bounded parameter neighborhood. All other cyclic gaps in the four directions are strictly below G₀.

For each of the five gaps write f for its fractional projected length and l for its primitive period length. Its normalized strip term is the smooth function C_j=h f²/(2 l²). Close to z₀ the fractions/lengths are
  v gaps: f=y, 1−y, l²=1;
  w longer: f=1−x, l²=u²+h²;
  v+w longer: f=1+x−y, l²=(1+u)²+h²;
  v−w longer: f=x+y, l²=(1−u)²+h².
All C_j(z₀)=1/6. For any tangent displacement (U,H,X,Y) in this parameter chart their derivatives at z₀ are, by direct differentiation,
       D_v± = H/8 ± 2Y/3;
       D_w = −H/8 − X/2;
       D_+ = −7H/200 + 2X/5 − (3U/25+2Y/5);
       D_− = −7H/200 + 2X/5 + (3U/25+2Y/5).           (2)
These formulas allow signed U when checking the growth; the actual reduced chart uses U≥0.

The maximum of these five homogeneous linear forms is strictly positive in every nonzero direction. Indeed if all are ≤0, the v pair implies H≤0; the w expression implies X≥−H/4≥0; and the mean of the diagonal pair implies −7H/200+2X/5≤0. Thus H=X=0, the v pair forces Y=0 and the diagonal pair forces U=0. By compactness of the unit sphere in these four coordinates, max D_j(Z)≥κ ||Z|| for some κ>0. The five smooth functions have bounded second derivatives near z₀; hence
                c(P)≥ max_j C_j(z) ≥ 1/6+κ' ||z−z₀||              (3)
for a smaller fixed positive κ' in a sufficiently small neighborhood. No global differentiability of G or assumption that the same gap remains globally maximal is made.

Any sequence of near-optimal stocks with c(P)→1/6 approaches z₀ in this chart after the indicated symmetries and possibly a subsequence. Indeed c(P)≥h/8 from the average two-residue gap bound, giving compact height; u is bounded, x,y live on the torus. The exact G is continuous on this compact family: since G≥h/2, only primitive period lengths≤2 can attain it, and bounded basis distortion leaves a common finite integer-direction inventory. One may include longer directions in that fixed finite list without changing the maximum. Coincident-motif limits give G≥h, hence c(P)≥h/2>1/6, so do not occur. Every limit has c(P)=1/6 and is precisely the old unique minimizer. This proves the necessary compactness. From the previous uniform quadratic upper, a stock with optimized finite K normalized rate within o(K^−2) of the infimum has c(P)≤1/6+O(K^−2). Combining compactness and (3) forces
                      z=z₀+K^−2 (U,H,X,Y)
with all four scaled parameters bounded. Thus it suffices to analyze this actual scale of possible deformations, not arbitrary new period regimes.

## 2. Extension of the fixed-stock second-order local formula to this near-stock regime

We explain why the earlier fixed-stock formula can be used along varying near-optimal stocks; a mere formal exchange of infimum and fixed-stock expansion would not suffice.

Let z_K→z₀ with K²(z_K−z₀) bounded; pass to a subsequence where the scaled vector tends to Z=(U,H,X,Y). Denote actual true worst minor square of P_K by R_K(P_K)². The uniform sign-directed row bound gives R_K(P_K)²=G₀²/4+O(K^−2), because all relevant periods and strip widths are uniformly bounded and G(P_K)=G₀+O(K^−2) by the finite direction list. Reduce actual worst centers modulo their current period lattice; the bases and motifs converge and centers/angles have compact subsequences. A limit of maximizing pairs must be one of the old critical gap midlines: at any other limit a genuine site of the limiting lattice has strictly smaller absolute normal projection than G₀/2; its continuously corresponding actual motif site in P_K gives a contradiction to R_K(P_K)²≥G₀²/4−O(K^−2).

For such a limiting critical gap use the **current** corresponding primitive period direction and actual current gap midpoint as local reference, with gap width G_{j,K} and period length l_{j,K}; both tend to the corresponding positive base values and G_{j,K}=G₀+O(K^−2). The proof for a fixed stock carries through uniformly as follows. For center normal offset δ and angle deviation θ tending to zero, one of the two actual neighboring rows is nearer; choose its site at tangent separation of magnitude between l_{j,K} and 2 l_{j,K} whose angular term has canceling sign. This gives a power upper bound
     G_{j,K}²/4 − (G_{j,K}/2)(|δ|+l_{j,K}|sinθ|)+C/K²
with a single finite constant C, by the same first-order normal cancellation calculation. Since the maximal power is at least G₀²/4−O(K^−2), we obtain δ,θ=O(K^−2) relative to the current gap. All constants remain bounded uniformly: current G,l have positive limits, and the two residues projected along each critical direction remain uniformly distinct, so all non-boundary rows have normal distance separated from G_{j,K}/2 by a uniform positive margin.

For any bounded scaled local parameters a=K²δ,b=K²θ and bounded tangent phase, an actual boundary site gives candidate power G_{j,K}²/4+O(K^−2). Exactly as in the fixed-stock proof, other rows cannot beat it (coercivity gives displacement O(K), so angular deviation contributes O(1/K)); winning boundary tangent coordinates must be bounded since the scaled power is bounded below by t²/4−C'(1+|t|). All local expansions are therefore uniform over a bounded set of actual row sites of P_K. Their phases and lengths converge, so the limiting local functional after subtracting G_{j,K}²/4 is the same as for the two base boundary rows:
     min_{σ=±,t actual shifted row phase} [t²−σ G₀(a+b t)].
Its maximum is the fixed-stock corner coefficient Λ_j computed in the previous theorem from those limiting boundary phases. This is both an upper limit at any maximizing subsequence and a lower limit by choosing the actual current gap, phase and scaled local parameters converging to a maximizing set for the base row pair. Thus for each such sequence of scaled shape vectors, we rigorously obtain
  K²[(2/h_K) R_K(P_K)²−1/6] → max_j [D_j(Z)+(2/h₀)Λ_j].          (4)

All five current gap references are included, including the two adjacent maximal gaps parallel to v at the base, even if one is slightly narrower for finite K. In (4) their own leading strip terms enter through (2). The argument requires no global fixed-stock expansion uniform in every conceivable stock; it proves exactly the uniformity along this convergent scaled family.

## 3. Exact finite-dimensional optimization

The base phase coefficients from the preceding theorem are 2/9 on either gap parallel to v, 1/3 for w, and 2/3 for either diagonal direction. Since 2/h₀=3/2, (4) has maximum of the following five expressions:
 A_v±=1/3+H/8±2Y/3,
 A_w=1/2−H/8−X/2,
 A_±=1−7H/200+2X/5±(3U/25+2Y/5).
Its minimum over all real Z is attained with U=Y=0: these coordinates enter only nonnegative absolute-value terms in the pairwise maxima. For any H,X, let
 a=1/3+H/8, b=1/2−H/8−X/2, d=1−7H/200+2X/5.
The maximum of the five expressions is at least max(a,b,d). Moreover the positive convex combination with weights 27/72,20/72,25/72 respectively cancels both H and X, yielding exactly
             (27/72)a+(20/72)b+(25/72)d=11/18.
So the maximum is always at least 11/18, regardless of the actual reduced-chart restriction. Equality is achieved with
                    U=Y=0, H=20/9, X=−7/9,
for which all five expressions equal 11/18 and which belongs to the reduced chart for sufficiently large K. This is the unique minimizer of the five-form maximum: equality in the positive combination forces a=b=d, giving H,X as above; the pair maxima then require Y=0 and 3U/25+2Y/5=0, hence U=0.

Now consider any near-infimum sequence of stocks for finite K, chosen within o(K^−2) of δ₂(K)/K (the infimum need not be attained). By Section 1 the scaled shape parameters are bounded, and along each convergent subsequence their limit must give second-order coefficient at least 11/18 by (4). This proves the optimized lower limit. For the explicit real family stated in the theorem, the scaled parameters are exactly the minimizing vector; (4) gives the matching upper limit. This establishes (1). The strict-open infimum is identical to the worst-radius closed infimum since taking any strictly larger actual radius works.

In fact any near-optimal family achieving the coefficient 11/18 must have these same limiting scaled parameters up to the previously stated symmetries, because the limiting minimax has a unique minimizer. Thus the result predicts a specific necessary period-height and motif-position displacement, rather than just a smaller density constant.

## 4. Exact controls

The replay differentiates the physical gap-square formulas by exact symbolic first-order rational arithmetic, checks the convex combination and equality deformation, and tests true periodic stocks with the predicted rational period and motif displacement at several finite integer K. For each of the five actual near-critical gaps it reconstructs both real boundary row phase sets and uses their actual maximizing phase-gap corners as local query choices. It renders these choices into actual rational centers and half-angle rational rotations. For each query, the actual global site minimum in the full periodic stock is computed exactly by minimizing the quadratic along each row over integer tangent shifts and excluding all farther rows by the continuous tangent minimum. This validates convergence of those actual physical lower witnesses to the optimized coefficient; the uniform analytic argument in Section 2 establishes the true global upper as well. No claim of an exactly optimal stock at any finite small K is based on the finite replay.
