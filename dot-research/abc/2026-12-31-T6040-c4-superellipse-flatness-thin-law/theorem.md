# Thin rotating superellipses: correction exponent equals support flatness, and rectangles attain the strip coefficient

For real p≥2 consider the convex superellipse
       B_{p}(K,b)={ (T,N): |T/K|^p+|N|^p≤b^p },
with all translations and rotations, and fixed physical area V_p s, where V_p is the area of the unit p-ball, s=K b². For p=2 this is exactly the preceding ellipse problem. Define δ_{m,p}(K)=inf sρ over true periodic stocks with m distinct motif residues hitting all these queries, and retain the same maximal-empty-strip constant c_m=min_P mG(P)²/(4A).
The true worst radius for a fixed stock P is
     R_{p,K}(P)^p=max_{c,U unit} min_{q∈P} [ |N·(q−c)|^p+|U·(q−c)|^p/K^p ],
where N is perpendicular to U. Thus δ_{m,p}(K)/K=inf_P m R_{p,K}²/A. The open and closed infima agree through any strictly larger radius.

**Theorem 1.** For every fixed p≥2 and fixed m, the optimized strip correction is genuinely of order K^(−p):
     δ_{m,p}(K)/K = c_m + Θ_{m,p}(K^(−p)).
Uniformly for all m,K≥1,
     0 ≤ mδ_{m,p}(K)/K−m c_m
             ≤ (4/p)4^(p−2)1233^p (m²/K)^p.              (1)
For every K≥m, the left-hand correction is at least
   [ (2/p)(10^p+1)^(2/p−1) m^(2−p)/(20·6^p) ] K^(−p).  (2)
The lower constant is positive and≤1 for the given p,m. Consequently the growing-m thin regime m=o(sqrt K) tends to the same C_* with the p-th-power uniform bound. Nothing here exchanges the infimum over unbounded m with K.

**Theorem 2.** For any fixed periodic stock (and p≥2), the exact correction of R_{p,K}^p has a finite positive coefficient given by a two-real-row variational functional. For rational p≥2, the true optimized density correction also has a finite positive real algebraic leading coefficient:
     δ_{m,p}(K)/K = c_m+a_{m,p} K^(−p)+o(K^(−p)),
and admits a Puiseux expansion in K^(−p), for every fixed m. This uses a uniform finite truncation in the real power model, not an unjustified exchange with fixed-stock limits.

**Theorem 3.** The flat-cap rectangle (p=∞) instead has no positive power correction: for all K≥4932m² its closed-cover optimized normalized density rate is exactly c_m. Strict-open infima also equal c_m, although an actual covering square radius exactly G²/4 cannot make the maximum strip centerline hit the open boundary. Thus a flat supporting segment can give an eventual exact plateau, unlike all finite p≥2.

## 1. Direct actual upper and lower mechanisms

The normal/tangent geometry of the sign-directed Dirichlet row proof does not involve the Euclidean power exponent. For an arbitrary actual periodic stock there is a finite D(P) such that at every center and angle one actual nearby supplied point satisfies |N·d|≤G/2 and ||d||<D(P). Consequently
           (G/2)^p ≤ R_{p,K}(P)^p ≤ (G/2)^p + D(P)^p/K^p.
The lower term is from a real maximum open-strip midline. For a minimizing strip stock with m residues, normalized shortest period one, reduced height h<16, G≥h/m>1/(2m), the preceding proof provides the uniform D=1233m, using the integer Dirichlet denominator bound Q=68m. The strip coefficient is attained by such a genuine stock.

For a≥0, b≥0 and p≥2 concavity gives
 (a+b)^(2/p)−a^(2/p) ≤ (2/p) a^(2/p−1)b   (a>0).
Use a=(G/2)^p, b=D^p/K^p. The rate correction at the chosen strip minimizer, multiplied by m, is at most
  (m²/h)(2/p)(G/2)^(2−p) D^p/K^p
       ≤ (4/p)4^(p−2)1233^p (m²/K)^p,
using h>1/2, G/2>1/(4m). This proves (1), including true actual superellipse coverage up to any desired strict margin.

For the lower, in any real stock with shortest period normalized one select a maximal strip direction of primitive length l, spacing s=h/l. As before 1≤l≤m and G≤s. Choose its midline center's tangent phase in the largest hole in the union of at most 3m actual nearby-row tangent phases (normal band distance≤G/2+s/2). Then all band sites have |N|≥G/2 and |T|≥l/(6m), while all outside sites have |N|>G/2+s/2. Since (a+b)^p≥a^p+b^p for a,b≥0 and p≥1, for K≥m≥l/(3m s) every site has
                 |N|^p+|T|^p/K^p ≥ (G/2)^p + (l/(6mK))^p.
This is a literal real query with both constraints; it does not substitute a limiting strip for a finite superellipse.

If h≤20, then G≤h≤20. The mean-value lower for x^(2/p) shows
    R_{p,K}²−(G/2)²
      ≥ (2/p)(10^p+1)^(2/p−1) (1/(6mK))^p,
because G/2≤10 and the chosen additive power≤1. Multiplying by m²/h gives (2). If h>20, the strip rate already has m c(P)≥h/4>5 whereas m c_m<4. Its excess>1 exceeds the stated constant times K^(−p). Thus (2) holds after the actual infimum over all stocks. In particular the finite-p correction never vanishes in the optimized fixed-m problem.

## 2. Exact fixed-stock variational coefficient

For a fixed physical stock P with primitive period lattice, write a=G/2 and q_p=p a^(p−1). Its maximal strip directions are finite. For each actual maximum strip consider the two boundary rows' tangent phase sets P_+,P_- modulo their primitive period length l. Define
 Λ_p(P)=max over such strip gaps, x mod l, b∈R of
    1/2 [ min_{r∈P_++lZ} (|r−x|^p−q_p b(r−x))
         +min_{r∈P_-+lZ} (|r−x|^p+q_p b(r−x)) ].           (3)
This maximum is finite and positive. As |b| grows, each row contains a real site with t=r−x of the favorable sign and l≤|t|≤2l; its local value is at most (2l)^p−q_p l|b|, tending uniformly to −∞. Hence restrict b to a compact interval. For bounded b and x, only finitely many site phases can minimize because p>1 and |t|^p dominates bounded linear terms, guaranteeing attainment/continuity. Setting b=0 and x away from both finite phase sets gives a strictly positive value.

We claim
                  R_{p,K}(P)^p=a^p+Λ_p(P)/K^p+o_P(K^−p).           (4)
Indeed maxima of true power exist by periodic compactness and coercivity for fixed K. A sequence attaining them at K→∞ must approach a base maximal-strip gap midline and angle, just as in the quadratic case: any other limit admits a genuine site with strict normal below a. Write local coordinates with that base critical tangent and row midline. For a center normal offset δ and small angle θ, take a point on the nearer boundary row at tangent distance between l and 2l with sign canceling the angular normal contribution. It has actual normal magnitude≤a−s, where s=|δ|+l|sinθ|, and bounded tangent. From
                        a^p−(a−s)^p≥a^(p−1)s
for 0≤s≤a, and the baseline a^p, a true maximizing sequence must have δ,θ=O(K^−p). Set A=K^p δ, b=K^p θ. For a base boundary site with signed row height σa, σ=±1, and tangent difference t, the exact rotated components expand to give
   K^p (|N|^p+|T|^p/K^p−a^p) = |t|^p−σ q_p(A+b t)+o(1)
uniformly for bounded A,b,t.

To pass through the actual site minimum, one boundary site with bounded displacement gives candidate power a^p+O(K^−p). All possible winners first have Euclidean displacement O(K), by p-power coercivity in the actual orthonormal tangent-normal coordinates. Other actual rows have positive base normal margin beyond a because their period projections are a finite union of discrete progressions; angle deviation O(K^−p) changes the actual normal by at most O(K^(1−p))=o(1). Thus only boundary rows can win for large K. For those rows, convexity of |N|^p at the signed base height gives a scaled lower bound −C(1+|t|) on the normal excess, while the rotated tangent term is ≥c|t|^p−C'. Hence p>1 forces t bounded. The expansion passes uniformly through the now finite candidates. This proves the exact local limit for all bounded scaled center/angle sequences and for true maximizing subsequences.

For fixed x,b the maximum over A balances the two opposite affine row minima, giving exactly (3). Choosing actual current center and angle from these finite parameters proves the lower limit in (4); taking any maximizing subsequence and localizing as above proves the upper. This is the direct p-flatness analog of the two-row quadratic corner theorem. For p=2 completing squares reduces (3) to the earlier exact phase-gap corner formula; no identical corner simplification for p>2 is assumed.

Converting (4) to normalized density rate for this stock gives
        (m/A(P)) R_{p,K}² =
 c(P)+(m/A(P))(2/p)(G/2)^(2−p) Λ_p(P) K^−p+o_P(K^−p).
This is a fixed-stock formula; optimized coefficients require the next independent uniform argument.

## 3. Uniform finite window and algebraic optimized leading term for rational p≥2

Restrict to compact reduced periods h≤20 for large K: (1) gives mδ_{m,p}/K<5 eventually because m c_m<4, while h>20 forces the strip lower>5. As previously one can include coincident motif coordinates and fill distinct residues without worsening the optimum. Here p,m are fixed.

We repeat the geometric finite-window reduction for the p-power exponent, noting the genuine changes needed. With Q=1024m,D₀=50000m, the earlier Dirichlet sign-directed point is within D₀; relative to its approximating primitive direction l, angle θ satisfies |sinθ|l<G/16 and cosθ>3/4. If d₀ is the nearest actual projected row distance, all true sites have original absolute normal≥d₀. If d₀≤G/4, the chosen site's actual normal absolute value is≤G/4 and its power is strictly less than (G/2)^p for sufficiently large K uniformly (G>1/(2m)). Otherwise its normal magnitude is≤G/2−s, s=G/2−d₀+l|sinθ|. Any test query whose minimum over a finite window containing that point is at least (G/2)^p therefore satisfies
        s ≤ A_{m,p}/K^p,   A_{m,p}=D₀^p(4m)^(p−1).
This uses (G/2)^p−(G/2−s)^p≥(G/2)^(p−1)s and G/2>1/(4m). In particular |sinθ|≤A_{m,p}/K^p, d₀≥G/2−A_{m,p}/K^p.

All possible true winners have power≤(G/2)^p+D₀^p/K^p≤10^p+1 at sufficiently large K. Hence actual normal≤11 and tangent≤11K, total displacement O(K) uniformly. In the approximating tangent-normal coordinates (t,y), |y| cosθ ≤11+O(K) A_{m,p}/K^p is uniformly bounded, and |y|≥d₀. For K sufficiently large depending only on m,p, one may use |y|≤36. Convexity of |N|^p at y now gives
 K^p (|N|^p−(G/2)^p) ≥ −C_{m,p}(1+|t|),
since |y|≥G/2−A_{m,p}/K^p, |N−y|≤|y|(1−cosθ)+|t||sinθ|, and K^p(1−cosθ)≤A_{m,p}²/K^p is bounded. The actual tangent term is bounded below by a positive constant times |t|^p minus a uniform constant, using |T|^p≥2^(1−p)|t cosθ|^p−|y sinθ|^p. Since the scaled winning power excess≤D₀^p and p>1, t and hence actual total displacement are uniformly bounded by a finite D_{m,p} independent of K and of the actual motif coordinates. This includes arbitrary row coalescence and no critical gap stability assumption.

Choose one finite literal period window with indices large enough to include all points at distance≤max(D₀,D_{m,p}) from centers in the base parallelogram uniformly on h≤20. For every sufficiently large K, its maximizing query has window minimum≥(G/2)^p by the true strip lower; the preceding argument then includes all its true winners. Therefore the window maximum exactly equals the true infinite-stock maximum. This is the same careful worst-query logic as before, not a false claim of finite-window exactness for every low-value query.

If p is rational, |x|^p is a semialgebraic function over the rationals (for p=a/b use absolute value and nonnegative variable y satisfying y^b=|x|^a). On the fixed finite window the power is |N|^p+ζ |T|^p, ζ=K^(-p), so the exact optimized density rate is an eventual one-variable semialgebraic function with rational coefficients; R² is similarly encoded by the nonnegative root of its p-power. The earlier quantifier-elimination argument applies verbatim. Combining the explicit positive lower and finite upper (1)–(2), the quotient by ζ converges to a positive finite real algebraic constant by semialgebraic monotonicity. The standard algebraic Puiseux form gives the further expansion. This establishes the optimized coefficient for every fixed m and rational finite p≥2 without knowing the strip-minimizing stocks or local stability.

## 4. Rectangles: exact finite plateau from the flat supporting face

The flat-cap rectangle with major/minor semiaxes Kb,b has gauge max(|N|,|T|/K). For every actual stock its true necessary minor radius is at least G/2 by the strip midline. Take an actual strip minimizing stock for m, shortest period normalized one. The sign-directed lemma gives for every query an actual point with |N|≤G/2 and |T|<1233m. Since G/2>1/(4m), whenever K≥4932m² the very rectangle with minor b=G/2 already satisfies both closed inequalities. With fixed physical area 4s, s=K b², its normalized rate is exactly c_m, matching the universal strict lower for any smaller b. For strict-open queries take arbitrarily small positive increase in b, and the infimum remains exactly c_m. An actual open rectangle at exact b=G/2 necessarily fails on the maximum strip midline, so do not treat that open infimum as attained.

This proves the qualitative difference between all finite p (positive K^-p correction) and the flat face p=∞; the limiting behavior of p→∞ at fixed K is a separate question. The finite estimates are for fixed motif count or the stated coupled thin regime, not unrestricted varying-m coverage.

## 5. Actual exact controls

The replay tests literal actual rational nearest-row witnesses at several p-power exponents p=2,4,6 and actual K, evaluates the original superellipse power (no ellipse approximation), verifies the true maximum-strip phase midline lower using its original p-power and remote-row exclusion, and checks real exact rectangular containment at the stated plateau threshold. Separate actual fixed-stock queries near maximum-strip midlines validate that the scaled correction remains nonzero bounded at different p. Odd or irrational p are covered by the analytic proof, not claimed from integer power replays.
