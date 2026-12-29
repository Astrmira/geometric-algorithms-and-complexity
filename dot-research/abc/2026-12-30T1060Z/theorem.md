# Exact optimal uniform one-chain approximation of the affine ellipse law

This closes the optimal retention constant of the prior global quadratic Minkowski-chain repair, not only its quadratic order. For the full real line, K_s=T_s B_1, T_s=diag(exp((λ+1)s),exp((λ−1)s)), fix 1<λ<3. Let γ_*(λ) be the supremal retention factor for which there is an arbitrary family of compact convex bodies V_s forming one Minkowski-summand chain and
    γ K_s ⊆ V_s ⊆ K_s       for every real s.
The chain is not assumed equivariant, smooth, or even ordered by the original parameter.

**Exact theorem.** Write p=(λ+1)/2∈(1,2), D(t)=sqrt(1+t²),
    t_* = sqrt((p−1)^(-2)−1),
    k = (D(t_*)−1)/t_*^p,
    M = max_{0≤t≤t_*} (1+k t^p)/D(t).
Then γ_*(λ)=1/M, and the optimum is attained by an explicit centered symmetric equivariant body. The earlier power cap and its rectangular mixes were feasible but not optimal. For λ=2, the exact optimal retention is 0.96789401859874122..., versus 2sqrt(2)/3≈0.942809 for the old differential cap.

## Why arbitrary chains reduce to equivariant ones without loss

Reflection-average each putative V_s over the two coordinate axes. This means average its support function over the four axis reflections, retaining the squeeze between γK_s and K_s and preserving every Minkowski comparison since support functions and their summand differences stay support functions under positive averaging. The resulting bodies are axis-symmetric. Any Minkowski comparison between two such bodies now implies genuine containment: their support difference is centrally symmetric, hence the summand contains zero.

Even if the chain was not ordered by s, replace the body at s by the closure W_s of the union of the reflected V_u for u≤s. This union is nested under containment and convex. Since λ>1 both original axes strictly increase, all those bodies lie in K_s, and V_s⊆W_s, so the squeeze is preserved. On any finite list among the nested bodies choose their greatest; compactness then shows the closed union is a Hausdorff limit of such bodies. The summand relation passes to this limit since uniform limits of support functions are support functions. In particular W_s1≼W_s2 for s1≤s2: each constituent at s1 is a summand of an approximating greater constituent for W_s2, and take both limits. Thus W_s is an ordered chain with the same retention. Its support is monotone in s at every direction and is measurable.

Define U_s=T_{−s}W_s, so every U_s lies between γB_1 and B_1, is axis-symmetric, and T_t U_(s+t) has U_s as a Minkowski summand for every t≥0. Let H_N be the support average of U_s over −N≤s≤N. It is a support function, axis-symmetric and obeys the unit disk squeeze. The supports are uniformly bounded and equi-Lipschitz on the unit circle (all bodies lie in B_1), so a subsequence converges uniformly to a support h_U. For fixed t≥0, the average of h_(T_t U_(s+t))−h_(U_s) is a support function. Changing the integration interval by t changes only the two end segments, whose support contribution is uniformly O_t(t/N) because U_s⊆B_1. Passing to the limit shows h_(T_t U)−h_U is a support function. The same chosen subsequence works for each fixed t, with no new extraction; alternatively prove it for rational t and use continuity. Hence T_s U is one equivariant ordered chain, at the same retention, for all real s. This proves that optimizing over such equivariant U loses nothing.

## Sharp upper bound from a single scaling inequality

For an equivariant axis-symmetric U, put F(t)=h_U(1,t), t≥0, extending evenly in the second argument. Its squeeze is
    γ D(t)≤F(t)≤D(t).
Since h_(T_s U)−h_U is an even convex support function, its restriction at (1,t) has minimum at t=0. But
    h_(T_s U)(1,t)=e^(2ps) F(e^(−2s)t).
Subtract the respective values at zero to get
    e^(2ps)[F(e^(−2s)t)−F(0)]≥F(t)−F(0).
Therefore (F(t)−F(0))/t^p is nonincreasing on t>0. In particular, for 0≤t≤t_*,
    F(t) ≥ (1−(t/t_*)^p)F(0)+(t/t_*)^p F(t_*)
         ≥ γ [1+k t^p].
Combining with F(t)≤D(t) proves γ≤1/M. Only actual support convexity and global equivariance were used; no differentiability of the arbitrary candidate is assumed.

The unique maximizer of (D(t)−1)/t^p over t>0 is t_*. Indeed the derivative vanishes iff t²/D=p(D−1), or (p−1)D²−pD+1=0. Apart from D=1 at t=0, this has D=1/(p−1). The ratio goes to zero at both ends and is positive, so the unique interior critical point is the maximum. Thus 1+k t^p≥D(t) for every t, with equality and matching slope at t_*.

## A feasible profile attaining the upper bound

Set γ=1/M. Define
    F_*(t)= γ(1+k t^p)     for 0≤t≤t_*,
           γ D(t)          for t≥t_*.
The two branches join C¹ by the preceding tangent condition. Extend this to a positively homogeneous, coordinate-reflection-symmetric function h_*(x,y)=|x| F_*(|y|/|x|), with continuous x=0 extension. It is a convex support function: F_* is convex and nondecreasing, while F_*−tF_*' is nonnegative. On the power branch the latter is γ[1−(p−1)k t^p]≥γ(p−1)>0; on the circular branch it is γ/D. Thus the perspective is convex in the positive quadrant and coordinatewise nondecreasing, so reflections preserve convexity across the axes; continuity at x=0 follows from the terminal linear asymptotics. The resulting body U_* obeys γB_1⊆U_*⊆B_1 by the very choice of M.

It remains to prove exact summand monotonicity, not just ordinary nesting. The logarithmic flow derivative in unnormalized support coordinates is
    G(t)=2p F_*(t)−2tF_*'(t)
        = 2pγ                                       for t≤t_*,
          2γ[p+(p−1)t²]/D(t)                       for t≥t_*.
The two pieces meet continuously. The left derivative is zero; the right derivative on the side branch is
    G'(t)=2γ t[(p−2)+(p−1)t²]/D(t)^3,
strictly positive at t_*, since t_*²=p(2−p)/(p−1)². The second derivative on that branch is
    G''(t)=2γ[(p−2)+(p+1)t²]/D(t)^5 >0.
The derivative jump is in the convex direction, so G is convex and nondecreasing. Also G−tG' is positive, equal on the side branch to 2γ[p+(p+1)t²]/D³, hence its homogeneous reflection extension is a valid compact convex support function by the same perspective reasoning. The actual infinitesimal support increment at shape T_s U_* is the T_s-transform of this G-body; integrating those support functions over any positive parameter interval gives a valid Minkowski summand difference. Thus T_s U_* forms an exact chain, attaining γ=1/M. This also handles nonsmoothness at the join, since G is continuous and convex and F_* is C¹.

## One scalar algebraic critical equation

The maximum M occurs at a unique interior t0 in (0,t_*), determined by
    k[p+(p−1)t0²]=t0^(2−p).
Indeed the derivative of (1+k t^p)/D(t) has the sign of the difference of these two sides. The ratio t^(2−p)/[p+(p−1)t²] increases to its unique maximum at t²=(2−p)/(p−1), then decreases. It equals k at t_*, which lies beyond that turning point. Therefore exactly one smaller positive root t0 exists, with the objective increasing then decreasing to the endpoint value one. The maximum strictly exceeds one since t^p dominates t² near zero for p<2.

Use x=t0/t_*∈(0,1). The critical equation simplifies exactly to
    (p−1)+(2−p)x²=x^(2−p),
and the smaller root obeys x²<(p−1)/p. Thus the optimum can also be written
    γ_*² = [1 + p(2−p)x²/(p−1)²]
            / [1 + (2−p)x^p/(p−1)]².                      (1)
For rational p=m/n, write x=y^n. The unique smaller root is a root of the rational polynomial
    (p−1)+(2−p)y^(2n)−y^(2n−m)=0,
with y∈(0,1) and y≠1. Formula (1) is then rational in y. This gives a directly isolatable algebraic optimum, not a numeric variational conjecture.

For λ=2, p=3/2, the smaller root y is the unique root in (0,1) of y³+y²+y−1=0; the polynomial before cancelling y−1 is y⁴−2y+1. Then
    γ_*²=(1+3y⁴)/(1+y³)²,
with exact rational root and value brackets in the companion replay, in particular 967894/10^6<γ_*<967895/10^6.

## Exact leading quadratic constant at the outer threshold and the other endpoint

Let E=3−λ and β=2−p=E/2. As β→0+, the smaller x solves 1−β+βx²=x^β, so log x=β^(-1) log(1−β(1−x²)). It stays bounded away from zero (e.g. x≥e^(-2) for β small), and x²<(p−1)/p≤1/2 keeps it away from one. Thus it tends to the unique smaller root x0∈(0,1/sqrt(2)) of log x0=x0²−1. The root is simple there, so x=x0+O(β). Expand the exact ratio M in (1):
    M = [1+βx²+β²x²(1−log x)+O(β³)]
          / [1+βx²+β²(3x²/2−x⁴/2)+O(β³)].
At x0, log x0=x0²−1, so the resulting coefficient is x0²(1−x0²)/2. Consequently
    1−γ_*(λ) ∼ [x0²(1−x0²)/8] (3−λ)².
This is a smaller exact quadratic coefficient than the old derivative-cap coefficient 1/32. At λ↓1, p↓1, k→1 and evaluating the maximum at t=1 gives limsup γ_*≤1/sqrt(2). The inscribed rectangle chain gives γ_*≥1/sqrt(2) for all λ≥1, so the limit is exactly that value. At λ=1 itself the preceding fixed-axis threshold proof is exact. For λ≥3 the original ellipses already form a Minkowski chain and retention one is optimal.

Thus the threshold for one-chain robust primal-linear transfer on the full affine law is exactly this retention loss as far as the entire inscribed chain-repair strategy is concerned. It still does not assert that unrestricted ordinary strong nets must exhibit a matching lower bound below it.

## Independent exact controls

The Fraction replay isolates the smaller critical root for eight rational p values via exact rational polynomial bisection (80 steps), brackets γ_*² using monotone numerator/denominator bounds, checks the exact join curvature and location inequalities, and verifies the power-branch disk containment and maximal-retention support bounds at 101 rational transformed normal parameters for each slope. The printed decimal square roots are for readability only; the acceptance comparisons and root brackets are rational. The analytic argument proves every real-normal and arbitrary-family claim.
