# An irreducible implicit cubic with collapsing critical secant weight

The monograph's 05-rates.tex proves uniform linear strong nets at the critical curvature budget for implicit conics and polynomial-coordinate graphs of degree at most three, but explicitly leaves general implicit cubics open. The following theorem identifies a sharp obstruction to extending the conic proof by its balanced-secant condition. It does not assert a superlinear net lower bound.

Fix 0<λ<3 and m=6−2λ²/3>0. Let b₀=min(1/2,λ/(2m)), and for ε>0 define δ=m ε³/8 and
    Q(s)=−λs+(m/2)s²+δ/ε−(δ/ε²)s,
    g_ε(s)=Q(s)−δ/(s+ε),               0≤s≤b₀.            (1)

Then g_ε is a real-analytic graph of the irreducible total-degree-three polynomial equation
    (s+ε)(g−Q(s))+δ=0.                                    (2)
Irreducibility follows because this polynomial is degree one in g and its two coefficients in R[s] are relatively prime: evaluation of the constant coefficient at s=−ε gives δ≠0. Thus a nonconstant factor independent of g cannot divide both. Its degree is exactly three because m>0.

Direct differentiation gives
    g_ε(0)=0, g_ε'(0)=−λ,
    g_ε''(s)=m−2δ/(s+ε)^3 ∈[3m/4,m], 
    g_ε'''(s)=6δ/(s+ε)^4>0.                                (3)
In particular, −λ≤g_ε'≤−λ/2 on [0,b₀], by integration and the choice of b₀. All graphs satisfy the critical budgets |g'|≤λ, |g''|≤m. However their Lipschitz constants for g'' diverge as Θ_λ(1/ε); no fixed global tame parametric constants are assumed.

Set e∈(0,1), ε=e⁴ and t=e³; take e small enough that 2ε<t≤b₀. Define
    h(s)=6−(2/3)g_ε'(s)^2−g_ε''(s), 
    f(s)=m−g_ε''(s)=2δ/(s+ε)^3.
Since d(s)=g_ε'(s)+λ lies in [0,ms], we have
    h(s)=f(s)+(2/3)(2λd(s)−d(s)^2),
    f(s)≤h(s)≤f(s)+(4λm/3)s.                             (4)

## 1. Exact first-moment collapse of the defect

The unweighted integral is 
    ∫₀ᵗ f = δ(ε^(−2)−(t+ε)^(−2)) = Θ_λ(ε).
The first moment obeys 
    ∫₀ᵗ s f ≤ δ/ε = Θ_λ(ε²),
and its lower bound of the same order follows just by integrating over [ε,2ε], where f≥m/(108) and s≥ε. Hence (4) gives
    ∫₀ᵗ h = Θ_λ(ε+t²) = Θ_λ(ε),
    c_λ ε² ≤ ∫₀ᵗ s h ≤ C_λ(ε²+t³)=Θ_λ(ε²).
The last equalities use t²=e⁶=o(e⁴) and t³=e⁹=o(e⁸). More precisely the exact first moment of f is δ/ε−2δ/(t+ε)+δε/(t+ε)^2, so it is asymptotic to δ/ε. The error terms in (4) are lower order in both moments. The normalized first moment therefore satisfies
    (∫₀ᵗ s h)/(t ∫₀ᵗ h) = (1+o(1)) ε/t = (1+o(1))e.    (5)

In particular an endpoint-independent uniform sup/mean inequality for h fails: h(0)=m/4 while the mean of h on [0,t] is Θ_λ(e). Its middle-half defect mass also has vanishing relative fraction. In fact ∫_{t/4}^{3t/4} f ≤O_λ(ε³/t²), and ∫_{t/4}^{3t/4} (h−f)≤O_λ(t²), so the ratio to the total is O_λ(ε²/t²+t²/ε)=O_λ(e²).

## 2. Actual monograph shape-geometry secant weight collapses

Use exactly the shape-law coordinates of 05-shape-law.tex:
    A=e^{2s−2g/3},   B=e^{−2s−2g/3},
    U=−B'/A'=e^{−4s}(3+g')/(3−g'), 
    U'=−E h,   E=6U/(9−g'^2).
On [0,b₀], A', E are bounded above and away from zero by constants depending only on λ. This follows directly from (3), |g'|≤λ<3 and g(0)=0. The secant S=−(B(t)−B(0))/(A(t)−A(0)) is the A'-weighted average of U. As h>0, U is strictly decreasing and the unique convex weight of U(0) in S is
    θ=(S−U(t))/(U(0)−U(t))
      = [∫₀ᵗ A'(x)∫_xᵗ E(s)h(s)ds dx] /
        [(∫₀ᵗ A'(x)dx)(∫₀ᵗ E(s)h(s)ds)].
Fubini and the uniform coefficient bounds imply
    θ ≍_λ (∫₀ᵗ s h)/(t∫₀ᵗ h)
      ≍_λ e.                                               (6)

Since t→0, g_ε(s)=O_λ(t) and g_ε'(s)=−λ+O_λ(t) uniformly on [0,t]. Thus A',E both converge uniformly to positive constants; their ratios cancel in the double integral. In fact θ/e→1. This is a statement about the *actual* shape-law secant, not just a proxy integral. It proves that even irreducible implicit cubics under the exact critical curvature budgets cannot have a uniform positive lower bound on both secant weights over short intervals. The interval shrinks to zero, and the shape graphs remain analytic and regular on the fixed positive-length interval [0,b₀].

## 3. Scope

The existing uniform linear proof for conics and polynomial-coordinate degrees ≤3 uses a lower bound on the central defect fraction or the equivalent secant weights. Equations (5)–(6) show that the same uniform criterion fails at total implicit degree three. This does not settle the actual net-size classification: balanced weights are a sufficient proof condition, not a necessary characterization of individual geometric families. A new combinatorial or geometric argument is needed to prove linearity here, or a new hard table realization to refute it. Its rational pole (h∝(s+ε)^−3) differs fundamentally from the square-root deficit profile of the known quartic lower construction, so that proof does not transfer without additional work.

The companion exact Fraction replay verifies (1)–(5) at rational slopes and scales. It also checks rational enclosure inequalities for the quotient moment rather than relying on floating point secant values. Formula (6) is the analytic comparison for the actual exponential-coordinate secant.
