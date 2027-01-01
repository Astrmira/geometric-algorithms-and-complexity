# Critical implicit cubics: secant imbalance and rational first variations

This addresses the remaining general implicit-cubic case of the monograph's 05-rates.tex by an exact obstruction and local degeneration classification. It does **not** prove nonlinear strong-net lower bounds for implicit cubics or uniform linear bounds for all of them. In particular failure of the balanced-secant proof is not itself failure of linear nets.

Fix 0<λ<3, m=6−2λ²/3, and a positive compact parameter interval [0,b₀] with b₀≤min(1/2,λ/(2m)). The monograph's critical budget is |g'|≤λ, |g''|≤m (with strict-side margin optional), and its local geometric quantities are
  h=6−2(g')²/3−g'' = (m−g'') + (2/3)(λ²−g'²),
  A=e^(2s−2g/3),
  U=−B'/A'=e^(−4s)(3+g')/(3−g'),
  −U'=6U h/(9−g'²).
For an interval I=[0,l], S=(∫_I A' U)/(∫_I A') lies between endpoint U values. A uniform positive lower bound for both endpoint weights in its convex representation underlies the earlier uniform conic and polynomial degree-at-most-three linear proofs.

**Result I (implicit-cubic failure of uniform balance).** There are explicit degree-three implicit shape laws, each analytic on a neighborhood of [0,b₀], satisfying g'(0)=−λ, 3m/4≤g''≤m, |g'|≤λ, with derivative Lipschitz constant of g'' of order 1/τ for τ↓0, whose curvature deficits have either a first- or a second-order rational pole profile. For l=τ^(2/3), their smaller endpoint weight in the representation of S is of order τ^(1/3), tending to zero. More precisely for τ≪l≪√τ,
  (S−U(l))/(U(0)−U(l)) ≍_λ τ/l + l²/τ.
Thus implicit degree three does not imply the bounded normalized deficit or balanced-secant hypothesis used for the previous linear proofs. This is an actual smooth critical-budget cubic family, not a quartic or a nonsmooth branch.

**Result II (all local near-parabola cubic degenerations).** On any normalized sequence of implicit degree-at-most-three C² graphs with curvature defect 1−Y_n''≥0 of mean tending to zero and initial jets normalized to zero, the limiting normalized algebraic equation factors as (y−x²/2) times an affine polynomial. Away from at most two parameter roots of the affine factor evaluated on the parabola, its first nonzero graph variation is a rational function with numerator degree at most six and denominator degree at most two, with full fixed-order derivative convergence on compact subintervals. After subtracting an affine secant correction before normalizing, the first *nonaffine* variation obeys the same rational denominator restriction and is convex for the sign convention of the curvature deficit. This gives a precise restriction on possible local shapes in a near-critical implicit cubic proof. It does not assert that a finite list of rational profiles already governs every further rescaling around the singular roots, nor the actual net costs.

## 2. Explicit reciprocal pole cubic

Let κ=m/8 and 0<τ≪b₀. Write P(s)=−λ s+(m/2)s² and define
  q_τ(s)=−κ τ³/(s+τ),
  g_τ(s)=P(s)+q_τ(s)−q_τ(0)−q_τ'(0)s.
Thus g_τ(0)=0,g_τ'(0)=−λ. The graph satisfies
  (s+τ)[g_τ(s)−P(s)+q_τ(0)+q_τ'(0)s]+κτ³=0,
a genuine implicit polynomial equation of total degree three. It is analytic on the stated compact interval. Exact derivatives:
  q_τ''=−2κ τ³/(s+τ)^3,
  q_τ'''=6κ τ³/(s+τ)^4.
Consequently 3m/4≤g_τ''≤m and its third derivative sup is 6κ/τ, finite for each τ. Since g' increases from −λ by at most m s≤λ/2, the full slope budget holds, and λ−|g'|=λ+g' lies between (3m/4)s and m s. Thus the natural second term of h is comparable to s, with positive constants depending only on λ. The first term f=m−g'' is exactly 2κ τ³/(s+τ)^3.

## 3. Explicit reciprocal-square profile via tangent-line cubic

Let k=m/2 and let L_τ(s) be the tangent line of P at s=−τ. Then
  D(s)=P(s)−L_τ(s)=k(s+τ)².
Set ε=c_λ τ⁴ with c_λ>0 so small that r(s)=4ε/D(s)^2≤1/100 everywhere s≥0. Choose the real analytic branch
  H_τ(s)=(-D(s)+sqrt(D(s)^2−4ε))/2
        =−2ε/(D(s)+sqrt(D(s)^2−4ε)).
In particular H<0 and P+H is the near-parabola root of
  (g−P(s))(g−L_τ(s))+ε=0.
Since P has degree two and L is affine this equation has total degree three. The affine renormalization
  g_τ(s)=P(s)+H_τ(s)−H_τ(0)−H_τ'(0)s
preserves that implicit degree via a linear substitution of the ordinate and gives the same g(0),g'(0) normalization.

For rigor the exact second derivative of H is
  H''=k[(1−r)^(-1/2)−1−2r(1−r)^(-3/2)],       r=4ε/(k²(s+τ)^4).
Indeed with D'=2k(s+τ), D''=2k and S_D=sqrt(D²−4ε), differentiating H'=D'/2(D/S_D−1) gives that identity. For 0<r≤1/100,
  0≤(1−r)^(-1/2)−1≤r,
  2r≤2r(1−r)^(-3/2)≤4r.
Thus k r≤−H''≤4k r. In particular shrinking c_λ if needed gives 3m/4≤g''≤m as in the simple-pole case. If Ψ(r)=(1−r)^(-1/2)−1−2r(1−r)^(-3/2), then
  Ψ'(r)=−(3/2)(1−r)^(-3/2)−3r(1−r)^(-5/2)<0,
  r'=−4r/(s+τ).
It follows H'''>0 and H'''≍_λ τ⁴/(s+τ)^5, hence its sup is Θ_λ(1/τ). The slope budget and natural h term comparable to s follow as before. Now f=m−g'' is comparable to τ⁴/(s+τ)^4.

These examples give literal distinct pole shapes away from their concentrated endpoint layers. If t=t(τ)→0 with τ/t→0 and z ranges over a fixed positive compact interval, then after undoing the affine normalization and the reference P,
  q_τ(t z)/(κ τ³/t) → −1/z,
  H_τ(t z)/((ε/k)t^(−2)) → −1/z².
The convergence holds with every fixed derivative in z: the first formula is exact with z+τ/t in place of z; the second follows from the displayed analytic inverse square root formula or bounded power series since ε/D(tz)^2=O((τ/t)^4). Thus both simple and double reciprocal pole profiles really occur under the critical cubic constraints, rather than being formal denominators in a limiting equation.

## 4. Exact-order imbalance and its meaning

For both families the quantities A', A, U, and 6U/(9−g'²) have positive upper and lower bounds depending only on λ on [0,b₀], independently of τ. The explicit derivative formulas above give
  h(s) ≍_λ τ^p/(s+τ)^p + s,   p=3 or 4.

For τ≪l≪√τ, the total integral of the pole term over [0,l] is Θ(τ), by substituting s=τv and using p>1. Its first s-moment is Θ(τ²), by p>2. The natural s term contributes Θ(l²) total and Θ(l³) first moment. Thus
  ∫_0^l h ≍_λ τ + l² ≍_λ τ,
  ∫_0^l s h(s) ds ≍_λ τ²+l³.
Since −U' is comparable to h, the total drop U(0)−U(l) is Θ_λ(τ). The secant identity gives exactly
  S−U(l)
  = [∫_0^l A'(t) ∫_t^l (−U'(s)) ds dt]/[A(l)−A(0)]
  = [∫_0^l (A(s)−A(0))(−U'(s)) ds]/[A(l)−A(0)].
The last expression is comparable to (1/l)∫_0^l s h(s) ds using A' bounds. Dividing by the total drop proves the stated Θ_λ(τ/l+l²/τ) weight ratio. It tends to zero for τ≪l≪√τ; at l=τ^(2/3) the two terms have the same Θ(τ^(1/3)) scale. This is the smaller endpoint weight for small τ. This choice balances the two contributions for these explicit families, not a claimed universal optimum over implicit cubics.

Also h(0)≥c_λ and mean_I h ≍_λ τ/l, so its maximum-to-mean ratio diverges at least as l/τ. Thus neither the polynomial-deficit estimate nor the balanced local secant argument of the previous conic/degree-three parametric proofs can hold uniformly in the unrestricted implicit cubic class. The example uses g''≤m and g' staying strictly interior after s>0, so no inadmissible curvature overshoot causes the failure.

A fixed τ has finite Lip(g'') and therefore still enjoys the earlier finite regularity-cost bound; the statement here concerns uniformity over the entire implicitly cubic degree class as τ varies. No superlinear net lower follows solely from this degeneration. The genuine critical-rate lower from implicit quartics uses the square-root profile and a specifically matched cubic coefficient relation, which is not supplied by the reciprocal profiles above.

## 5. Universal limiting factorization and rational first variation

This section is an independent local reduction. Let Y_n:[0,1]→R be C² graphs with Y_n(0)=Y_n'(0)=0 and
  f_n=1−Y_n''≥0,   ∫_0^1 f_n=e_n→0.
Assume each satisfies a nonzero real polynomial equation F_n(x,Y_n(x))=0 of total degree at most three. Such graphs arise by affine rescaling any interval near maximal allowed curvature: subtract initial height/slope and divide ordinate by m l². All such transformations preserve implicit total degree.

Write p(x)=x²/2 and Z_n=p−Y_n. Then Z_n'=∫_0^x f_n and Z_n=∫_0^x (x−v) f_n(v) dv, so 0≤Z_n,Z_n'≤e_n, and the graphs converge uniformly with their first derivatives to p. Normalize each polynomial coefficient vector to Euclidean norm one and take a subsequence converging to F_*. It is not the zero polynomial, and F_*(x,p(x))=0 for every x∈[0,1], hence polynomially identically zero. Division by y−p(x) in the ring R[x][y] gives exact divisibility. Since total degree is additive for products of nonzero polynomials, degree(F_*)≤3 forces
  F_*(x,y)=(y−p(x))L(x,y),
with L a nonzero affine polynomial (possibly a nonzero constant). In particular L₀(x)=L(x,p(x)) is a nonzero polynomial of degree at most two; it cannot vanish identically because an affine line does not contain a parabola. It has at most two real roots.

For each n define the exact remainder R_n(x)=F_n(x,p(x)), degree at most six. Polynomial division gives
  F_n(x,y)=(y−p(x))Q_n(x,y)+R_n(x).
This division and substitution are linear on finite-dimensional polynomial coefficient spaces (the quotient space can have degree up to four), so R_n→0 coefficientwise and Q_n→L. At the graphs the equation becomes
  Z_n(x) Q_n(x,Y_n(x)) = R_n(x).                       (1)
If R_n is not identically zero, normalize its coefficient vector by its norm ε_n>0 and extract a subsequence R_n/ε_n→R_* nonzero of degree≤6. Necessarily ε_n→0. On every compact subinterval J that avoids the roots of L₀, the denominators Q_n(x,Y_n(x)) converge uniformly to L₀(x) and are bounded away from zero for all large n. Hence
  Z_n/ε_n → R_*/L₀                                  (2)
uniformly on J.

In fact (2) holds in C^j(J) for every fixed j. At (x,p(x)), the limiting partial derivative ∂_y F_* equals L₀(x) and is bounded away from zero on such compact J. On a sufficiently small uniform neighborhood of this graph segment, the same holds for F_n for all large n, using coefficient convergence. Each actual branch Y_n close to p is the unique local implicit branch there, real analytic in x. The implicit derivative formulas (or the local analytic implicit function theorem with polynomial coefficients as additional parameters) imply Y_n→p in every fixed derivative on J. Thus the composed denominators in (1) converge in all those derivatives, and (2) follows by division. This is a local result away from the limiting singular roots, not a claim of global analytic derivative convergence across them.

The limiting rational profile in (2) is nonnegative, nondecreasing and convex on these intervals because Z_n has those properties and ε_n>0. In particular a nonremovable interior real pole cannot occur in this first variation: if a finite rational function is nonnegative and nondecreasing on all sides away from a skipped point, its values on the left cannot blow upward while later values remain finite, nor blow downward without violating nonnegativity. Similar reasoning excludes a pole at the left endpoint under this initial-jet normalization. We do not require such cancellation for the more local affine-detrended profile below.

It is possible for the first variation in (2) to be affine, particularly when the defect concentrates near an endpoint and leaves only a slope change away from it. To recover local first nonaffine information on a compact interval J avoiding the singular roots, choose two distinct x_a,x_b in J and let ℓ_n be the affine interpolant of Z_n at them. Put Ỹ_n=Y_n+ℓ_n, so Z̃_n=p−Ỹ_n=Z_n−ℓ_n vanishes at those two points and has the same second derivative f_n. The affine correction tends uniformly to zero with its derivative and preserves the implicit polynomial degree via F̃_n(x,y)=F_n(x,y−ℓ_n(x)), followed if desired by coefficient renormalization. Its limiting F_* and L₀ are unchanged. If the new remainder is nonzero, repeat (1)-(2) with its own norm. The limiting rational function is nonzero, vanishes at x_a,x_b, and has nonnegative second derivative on J. It is therefore nonaffine. If the new remainder is identically zero, (1) instead gives Z̃_n=0 on J for sufficiently large n (the denominator is nonzero there); that graph differs from p by only an affine term on J and has no curvature defect there. This proves a precise first nonaffine rational variation in every nontrivial case after affine detrending.

Thus the denominator is at most quadratic, allowing simple or double pole terms and a polynomial part, as illustrated by §§2–3. Further parameter blow-ups near its zeros, nonlinear corrections at a critical scale and the actual terminal-word combinatorics still require separate analysis. In particular this classification is not a proof that the implicit cubic strong-net costs are linear, nor proof that the critical-rate lower transfers to them.

## 6. Native controls

The exact standard-library checker evaluates the simple pole derivative and implicit cubic identities and the reciprocal-square derivative via certified rational square-root brackets, verifies the critical slope/curvature bounds on rational grids, and evaluates exact pole-mass and first-moment surrogates giving the displayed τ^(1/3) scaling. It also checks exact polynomial substitution and division for normalized cubic residuals and the first-variation power formulas on representative families. The uniform compactness, degree factorization and integral bounds are the proofs above, not inferred from numerical samples.

Dependencies: monograph main chapters 05-rates.tex and 05-shape-law.tex for the precise original implicit-cubic gap and the secant/curvature criteria. All new negative and reduction results are scoped independently; no external novelty or solution of the remaining actual implicit-cubic net order is asserted.