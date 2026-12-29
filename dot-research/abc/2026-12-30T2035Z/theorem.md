# Hyperbolic coefficient transfer and collapsing secants near a fixed irreducible nodal cubic

The preceding pole-profile transfer used irreducible cubics tending to a reducible limit. This theorem strengthens it: the same exact table transfer and secant collapse are possible with coefficients converging to a fixed irreducible **nodal** cubic. Thus no argument based only on staying away from the reducible-polynomial set can give uniform positive secant weights at the critical curvature budget.

Fix 0<λ<3, m=6−2λ²/3, and b₀=min(1/2,λ/(2m),1/(1024m)). Use e→0, δ=e⁴, t=e⁸, ε=te=e⁹, A=δt³=e²⁸. For s∈[0,b₀] put h₀=s+ε and
   q(s)=(m/2)s²−A/h₀.
Let y(s) be the small root of
   y²+h₀ y−(m/2)h₀ s²+A=0, 
   y+y²/h₀=q(s),                                           (1)
i.e. y=2q/(1+sqrt(1+4q/h₀)). Finally define the shape law
   g(s)=−λs+y(s)−y(0)−y'(0)s.                               (2)

## 1. Irreducible cubic, real branch, and fixed-interval exact curvature budgets

The polynomial in (1) is monic quadratic in y with discriminant
   (s+ε)²+2m(s+ε)s²−4A,
a nonzero cubic polynomial in s, so it is not a polynomial square. A factorization of this monic quadratic over R[s,y] would make the discriminant a square, contradiction. The limiting polynomial y²+s y−(m/2)s³ is likewise irreducible, and has distinct tangents y=0, y=−s at its node (0,0). The affine change (2) preserves irreducibility and total degree.

Put V=ms+A/h₀². For e sufficiently small (depending only on λ), we have on the entire fixed interval V≤1/128 and |q|/h₀≤V. Thus the radical in (1) is bounded away from zero, and the real graph is analytic. In particular
   |y|/h₀≤2V, 
   D=1+2y/h₀ ∈[31/32,33/32].
Differentiating the exact implicit relation twice gives
   D y'=q'+(y/h₀)^2,               q'=V,
   D y''=q''−(2/h₀)(y'−y/h₀)^2,   q''=m−2A/h₀³.          (3)
Because V≤1/128, the first identity gives |y'|≤2V; hence the square correction in the second is bounded by
   (2/h₀)(y'−y/h₀)^2 ≤32 V²/h₀
       ≤64(m² s+A²/h₀⁵)
       ≤64(m² b₀+e¹¹)≤m/8
for sufficiently small e. Also q''≥m−2e≥7m/8. Consequently y''≥(3m/4)/(33/32)>m/2. For the upper bound split by the sign of y:

* If y≥0, D≥1, so (3) gives y''≤q''≤m.
* If y<0, then q<0 and |y|/h₀≤2A/h₀². Thus
    mD≥m−4m A/h₀²≥m−2A/h₀³=q'',
  by h₀≤1/(2m), ensured by b₀ and small e. Equation (3) again gives y''≤m.

Therefore (2) has g(0)=0, g'(0)=−λ, and m/2<g''≤m on [0,b₀]. Integration gives −λ≤g'≤−λ/2 by the definition of b₀. These are global inequalities on its entire fixed positive-length domain, not just on selected table parameters.

The affine corrections y(0)=O(A/ε)=O(e¹⁹), y'(0)=O(A/ε²)=O(e¹⁰) tend to zero. Thus the polynomial defining g(s) converges coefficientwise to the fixed irreducible nodal cubic
   (g+λs)²+s(g+λs)−(m/2)s³=0.
In particular normalized polynomials in this family remain separated from the reducible set for sufficiently small e. Indeed otherwise a sequence of normalized factorizations, with factor coefficient vectors normalized separately, has a convergent subsequence in compact finite-dimensional coefficient spheres. The nonzero product of the limiting factors represents the degree-three limit, so the factors cannot lose total degree and would factor the irreducible limit. (Lower-degree limiting factors would make their product degree less than three.) Scalar normalizations also converge since the product coefficients of normalized nonzero factors are bounded away from zero by compactness and the integral-domain property.

## 2. Exact collapse of the actual secant weight

Let f=2A/h₀³ be the pole part of the curvature deficit. Rearrange (3):
   m−y'' = [f+2m y/h₀+(2/h₀)(y'−y/h₀)^2]/D.
On [0,t], |D−1|=O_λ(t), since A/ε²=e¹⁰=o(t). The estimates in Section 1 imply
   m−y'' = f + O_λ(tf+s+A/h₀²+A²/h₀⁵).
The difference between the monograph deficit h=6−2g'^2/3−g'' and m−y'' is O_λ(s), so the same estimate holds for h−f.

The two exact pole moments satisfy
   ∫₀ᵗ f ∼ A/ε²=e¹⁰, 
   ∫₀ᵗ s f ∼ A/ε=e¹⁹.
All the unweighted error moments are lower order: respectively O(tA/ε²), O(t²), O(A/ε), and O(A²/ε⁴), with exponents 18,16,19,20. The weighted error moments are at most t times those bounds, with exponents 26,24,27,28. Thus
   (∫₀ᵗ s h)/(t∫₀ᵗ h) ∼ ε/t=e.
Use precisely the Fubini identity of the earlier secant-collapse theorem with U'=−E h and A' positive. On this shrinking interval E,A' tend uniformly to positive constants (here the monograph symbol A is the exponential coordinate, distinct from the pole numerator A above). Therefore the true convex weight of U(0) in the secant S=−ΔB/ΔA satisfies θ/e→1. This is actual curvature-secant collapse despite the irreducible nodal limit.

## 3. Same arbitrary finite hyperbolic coefficient transfer

For a desired finite table Q_z(X)=−zX³−X²/z+cX+d, 0<z≤1, use the shape parameters s=t(z−e) for e below the table's positive z_min. In the corresponding fixed z window write y=t² Y_t(z), with
   Y_t+(t/z)Y_t²=(m/2)(z−e)²−δ/z.
The explicit root formula has uniform derivatives in z through order two on [z_min,1], since its radical tends uniformly to one and all denominators stay bounded away from zero. Expanding at t=0 therefore gives in the C² norm
   Y_t=(m/2)(z−e)²−δ/z+O(t).
In physical s, g''=y''=Y_t''(z)=m+δF''(z)+O(t), F(z)=−1/z. As t=o(δ) and g'=-λ+O_λ(t), the monograph deficit equals δ[−F''(z)+o(1)] uniformly. These are exactly the hypotheses needed in the graph-coefficient matching, common slope adjustment and physical ellipse center calculation of the preceding hyperbolic-coefficient-table-transfer theorem. Every subsequent step applies unchanged: actual ellipse signs strictly realize the table, and all witnesses can share a strict interior point. No transcendental or approximation-only range has been substituted for an original ellipse.

Thus the hyperbolic coefficient lower problem and the collapse of the sufficient linear proof mechanism persist even if all implicit cubic coefficients stay in a compact neighborhood of one fixed irreducible singular curve. The missing ingredient remains an actual superlinear hitting-table construction in that restricted hyperbolic family, or a new uniform linear upper argument not relying on balanced secant weights. The present theorem is not either of those conclusions.

## 4. Independent actual physical checks

The accompanying 640-bit outward-rounded Fraction interval replay uses the analytic small root and (3), exact enclosures of radical and exponential operations, evaluates true physical ellipse membership for every pair, and checks sampled curvature budgets on eight positions spanning the fixed graph domain, including zero, the pole scale, window, and final endpoint. Four rational slope budgets and three e scales yield all 2520 physical incidence signs strictly resolved (1260 true, 1260 false), 72 common interior signs, and 192 sampled curvature checks. The analytic inequalities in Section 1 establish the full continuum budget, independently of these finite samples.
