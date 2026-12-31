# Every fixed motif count has an algebraic optimized second-order thin coefficient

Let δ_m(K) be the infimum normalized density of periodic planar point stocks with exactly m distinct motif residues covering all translations and all rotations of the area-πs ellipse of aspect K. Let
  c_m=min_P mG(P)²/(4A(P))
be the exact maximal-empty-strip coefficient. The previous theorem proves a genuine two-sided quadratic correction for all fixed m; for m=2 and 3 the exact optimized second coefficients were explicitly computed. Here we show such an exact coefficient exists for every fixed m, with algebraic structure.

**Theorem.** For each fixed integer m≥1, writing z=K^(−2), the real function
                        F_m(z)=δ_m(K)/K
is eventually semialgebraic, definable over the rational numbers. In particular there are real algebraic constants c_m and a_m>0 and some rational η_m>0 such that
                 δ_m(K)/K=c_m+a_m/K²+O_m(K^(−2−2η_m)).              (1)
The formula means the actual infimum over all physical stocks of that motif count, not the expansion of one fixed stock. The whole eventual function admits an algebraic Puiseux branch expansion, and c_m,a_m are in principle exactly computable by real polynomial quantifier elimination. No practical complexity bound, explicit efficient optimization algorithm, uniform expansion for m growing with K, or unrestricted all-stock density conclusion is asserted.

The important obstacle is that each physical stock has infinitely many sites, and a finite-angle truncation could create false worst queries. We prove a **uniform finite-site truncation theorem at the true worst minor radius**, including all near-degenerate motif positions. Only afterwards is real algebraic geometry used.

## 1. Normalize the stock and bound the relevant compact family

Normalize the shortest period length to one and choose reduced basis v=(1,0), w=(u,h) with 0≤u≤1/2, h≥sqrt3/2, u²+h²≥1. Motif lattice coordinates can be taken in [0,1]², and a test center in the same period parallelogram. A boundary representative may be duplicated; initially allow coincident motif coordinates for compactness, then fill distinct residues if necessary. All normalized density expressions are similarity invariant.

For the true maximal empty strip G, even with coincident projected rows,
                   G≥h/m,    G≤h.
The upper inequality holds because any primitive period has length≥1 and its row spacing is h/l. Other normal directions are dense. At fixed K, write
  R_K(P)² = max_{c,U unit} min_{p∈P} [(N·(p−c))²+(U·(p−c))²/K²],
where N is a perpendicular unit vector. Then G²/4≤R_K² and δ_m(K)/K=inf_P m R_K²/h. An arbitrarily larger minor radius yields strict-open coverage, so the strict-open and closed infima agree.

By the earlier cross motif and fixed-m compactness argument, m c_m<4 and an actual minimizing strip representation has reduced h<16. Our uniform quadratic upper gives
                      m δ_m(K)/K ≤ m c_m+2·1233² m⁴/K².
For all sufficiently large K, in particular K≥10^11 m³, the right side is below five and is realized as an upper by a real strict-cover shape inside h<16. Conversely any representation with h>20 has
                m² R_K(P)²/h ≥ m² G²/(4h) ≥ h/4 >5.
Thus the true infimum at these K may be restricted to the single compact shape family
          0≤u≤1/2, sqrt3/2≤h≤20, u²+h²≥1,
with m motif coordinates in the closed torus box. Coincidences do not hurt the infimum: any stock with duplicate residues can replace redundant copies by arbitrary new distinct residues while not removing any original sites, hence does not increase the necessary radius at a fixed declared m and h. We may therefore optimize over this compact family including coincidences. Its actual optimum is later shown to be attained, and the filling observation gives an actual distinct stock attaining it.

## 2. Uniform candidate witness for every actual query

For this compact family B_max<21 and B_sum<22 bound the reduced basis lengths and sum. Let
             Q=1024m, D₀=50000m, A_m=4m D₀²=10^10 m³,
             K₀=10^11 m³, D_m=1024 A_m.
These constants are deliberately loose; they only prove a finite uniform reduction for fixed m.

Take an arbitrary unit desired tangent U and approximate it by the primitive period tangent U′ = v′/l using the integer-coordinate Dirichlet argument from our quadratic upgrade. With Q as above,
       1≤l<22Q,  |sinθ| l = |det(U,v′)| <21/Q <G/16,
where θ is the signed angle between U′ and U after aligning signs. The last strict inequality follows from G≥h/m>1/(2m). Also |sinθ|<21/Q<1/4 and cosθ>3/4. Thus the angle is uniformly close to this actual short period direction, without any K-dependent number of directions.

For the physical center c, choose the nearest actual projected motif row in direction U′. Let d₀ be its absolute original normal distance; then all supplied sites have absolute original normal distance at least d₀ and d₀≤G/2. Along this actual row take a supplied site whose tangential displacement relative to c has magnitude between l and 2l, and whose induced angular normal component has sign opposite to the original row-normal component. Such a site exists because the row contains a progression with period l. If a component is zero take either consistent choice. Its displacement is bounded by sqrt((2l)²+G²/4)<D₀, since G≤20.

If d₀≤G/4, both opposite-sign terms have absolute value at most G/4 (the angular term is <G/8), hence the actual desired normal magnitude is ≤G/4. If d₀>G/4, the original normal term has magnitude d₀ cosθ>3G/16 and the angular term is <G/8, so cancellation cannot reverse its sign. The actual normal magnitude is then at most
                    d₀−l|sinθ|=G/2−s,
                    s=G/2−d₀+l|sinθ| ∈ [0,G/2).
Both cases give a literal bounded supplied point with true minor-square power ≤G²/4+D₀²/K².

More strongly, for any candidate query whose minimum over a finite window containing this directed witness is at least G²/4, the first case is impossible for K≥K₀: G²/16+D₀²/K²<G²/4 from G>1/(2m). In the second,
              (G/2−s)²+D₀²/K² ≥G²/4
forces s≤2 D₀²/(G K²)≤A_m/K². Thus at any such candidate query,
               d₀≥G/2−A_m/K²,    |sinθ|≤A_m/K².         (2)
This localization follows from the **finite window's own query value**, not from assuming its worst query is already a true worst query. It is what will rule out spurious truncated optima.

## 3. Every actual winning site is uniformly bounded at those queries

Fix any query satisfying the finite-window threshold above. Its actual true minimum exists by Euclidean coercivity and is at most G²/4+D₀²/K² from the bounded witness. Any supplied site capable of beating that value therefore has displacement norm <11K for K≥K₀ (the power quadratic form is at least norm squared divided by K² and the upper bound is <101).

Use the approximating period unit tangent/normal coordinates (t,y) for its displacement. Every actual site has |y|≥d₀ from the nearest projected-row definition. The actual desired normal component N=y cosθ ± t sinθ has |N|<11. By (2) and the initial bound |t|<11K, we get
                  |y| cosθ ≤11+11 A_m/K <13,
so |y|<24, uniformly even if other motif rows nearly coalesce. Also y²≥(G/2−A_m/K²)². Using (q+r)²≥q²+2qr on the actual normal component, and |cosθ−1|≤sin²θ, we conclude
 K²(N²−G²/4) ≥ −20 A_m −1152 −48 A_m |t|.
Indeed the original y² term contributes at least −G A_m≥−20 A_m; the squared-angle correction at |y|<24, K≥A_m is at most 2·24²=1152; the cross term is at most 2·24 A_m |t|. The actual tangent component T=t cosθ ∓ y sinθ also satisfies
                        T² ≥ t²/4−576
by (q+r)²≥q²/2−r² and cosθ>3/4. Therefore the scaled actual power excess obeys
      K²(N²+T²/K²−G²/4) ≥ t²/4−48 A_m |t|−20 A_m−1728.
A winner's left side is at most D₀². Since A_m≥10^10 and D₀²≤A_m, the bound forces |t|<1000 A_m: at or above that value the quadratic lower exceeds D₀² already and increases thereafter. Its total displacement is consequently less than 1000 A_m+24 <D_m.

This argument is uniform over all compact shapes and all real motif locations (including near-colliding phases or residues); it does not assume a fixed direction atlas of active gaps or a uniform separation of boundary rows.

## 4. A finite window with exactly the true radius

Take M=3D_m+5 (an integer), and let W(P) consist of the finitely many actual supplied points
           p_i + j v + k w,  1≤i≤m,  |j|,|k|≤M (integers).
For centers in the fundamental parallelogram this window contains every actual site at displacement≤D_m: writing c and motif coordinates in [0,1]², the y displacement bound gives |k|≤2D_m+1 because h>1/2, and then the x displacement and u≤1/2 give |j|≤2D_m+1. In particular every sign-directed witness of Section 2 belongs to this literal finite set.

Let R_W² be the maximum over center and angle of the minimum of the actual power quadratic form over W. It exists by compactness, and R_W²≥R_K(P)²≥G²/4. At a maximizing finite-window query, the threshold hypothesis of Section 2 therefore holds. Section 3 proves that every possible true winning site at that query lies in W, so its finite-window minimum equals its true infinite-stock minimum. Hence R_W²≤R_K(P)², and
                            R_W²=R_K(P)²
for every compact-family stock and every K≥K₀. The equality does not require all individual truncated query answers to equal their true answers; the argument only needs those near or above the real baseline to agree. This distinction avoids falsely claiming a uniform finite nearest-site oracle in extremely long thin directions. A literal counterexample illustrates why. On the unit square lattice, fix any finite index window [-J,J]² with integer J≥1, center c=(1/2,0), and direction v=(2J+3,2). A supplied site with zero normal displacement must solve (2J+3)y−2x+1=0, forcing y odd and |x|>J. Thus every window site has squared normal displacement at least 1/|v|². But the actual lattice site (J+2,1) lies along that centerline outside the window, with true minor-square power |v|²/(4K²). For K>|v|²/2 the full stock beats every window site. This query is far below the true worst-strip baseline; it does not contradict the finite-window worst-radius identity.

## 5. Real algebraic consequence and fixed-m second-order existence

Set ζ=1/K². In the compact chart of Section 1 every site in W(P), every center in the period parallelogram, and every oriented unit tangent U=(U_x,U_y) has polynomial coordinates or polynomial constraints in finitely many real variables. The finite quadratic power expression is polynomial in these variables and ζ. The condition R² is a valid worst minor square is the first-order real polynomial formula
    for every center phase ξ,η∈[0,1] and U_x²+U_y²=1,
    at least one of the finitely many W sites has power ≤R².
No integer quantifier remains because M is a fixed integer depending only on m, not ζ. The shape constraints are polynomial (use h²≥3/4 and h>0). The density rate is m R²/h, with h>0, so its bounds also become polynomial after multiplication by h. Tarski–Seidenberg real quantifier elimination therefore shows the graph of the optimal infimum F_m(ζ), on 0<ζ≤1/K₀², is semialgebraic over the rationals. For example one may express attainment by existence of shape/motif/valid radius and the nonexistence of a strictly lower value. Attainment follows from the finite-window equality and continuity of max/min on the compact parameter sets in Section 1; duplicate filling preserves the minimum. Thus this is the actual physical finite-aspect infimum.

The previous two-sided quadratic theorem now says for all sufficiently small ζ>0,
                  1/(720m) ≤ (F_m(ζ)−c_m)/ζ ≤ 2·1233² m³.
Since F_m is semialgebraic, its limit c_m as ζ→0⁺ is a real algebraic number (the limit is definable over the rationals). The bounded displayed quotient is again a one-variable semialgebraic function, so by semialgebraic monotonicity it has a finite real limit a_m belonging to the stated strictly positive bounded interval. This limit is likewise definable over the rationals and hence real algebraic. This alone proves existence of the exact optimized coefficient for every fixed m, without assumptions of stable unique strip minimizers.

For completeness, the usual one-variable algebraic-curve form of a semialgebraic graph and the Newton–Puiseux theorem give an eventual convergent fractional-power expansion of F_m on some sufficiently small positive interval. Indeed a one-dimensional semialgebraic graph over the rationals lies in the zero set of a nonzero rational polynomial (take the product of the finitely many nonzero polynomials in a quantifier-free description: an all-strict sign cell would be open and cannot lie in the graph). There are finitely many real algebraic branches; the one-variable semialgebraic monotonicity/cell decomposition excludes infinitely many branch switches accumulating at zero. The bounded quotient limit and strictly positive a_m force first exponent after the constant to be exactly one and next exponent, if any, strictly larger than one. This yields (1); if the branch is exactly affine in ζ the remainder is zero. These are classical real algebraic and Puiseux facts, not a claim of a feasible numerical implementation of the large elimination.

The finite exact query controls below validate the uniform geometric truncation mechanism, including sign-directed sites, large K scaling and exact original minima near critical gaps. They are not used in place of the universal argument.
