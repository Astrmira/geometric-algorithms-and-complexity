# Affine fixed-axis endpoint: exact uniform chain-repair constant and lower curve near λ=1

Let K_s have semiaxes a_s=e^{(λ+1)s}, b_s=e^{(λ−1)s}, and consider any centered convex-body family V_s (not necessarily ellipses) forming an increasing Minkowski summand chain with the uniform inscribed sandwich
    γ K_s⊆V_s⊆K_s,   0<γ≤1.
Write the approximation loss as 1−γ.

For λ=1 (one fixed axis), the best possible γ is exactly 1/sqrt(2). The same holds after exchanging axes for λ=−1. For every λ≥1 the rectangle family
    V_s=[−a_s/sqrt(2),a_s/sqrt(2)] × [−b_s/sqrt(2),b_s/sqrt(2)]
is an explicit summand chain, since both half-widths are nondecreasing; it lies inside K_s, and contains (1/sqrt(2))K_s. At λ>1 choose the better of this rectangle and the explicit quadratic near-outer cap repair, obtaining uniform loss at most min(1−1/sqrt(2), α_λ) for 1<λ<3. Both are actual convex chains usable for robust linear strong nets after common shrink/finite smoothing preserving strict traces.

## Necessary inequality for all chain approximations

At two scales s<s+T, normalize the earlier centered ellipse to have semiaxes a,b and the later to A,B, so A/a=e^{(λ+1)T}, B/b=e^{(λ−1)T}. If V_large=V_small+M, then
    h_M(e_x)=h_Vlarge(e_x)−h_Vsmall(e_x) ≥ γ A−a.
Take a point m of M attaining its right support. The earlier V_small contains both points (0,±γ b); add to m the one with y sign matching m_y. The resulting point lies in the later V_large⊆K_large; its normalized horizontal coordinate is at least γ−a/A and its absolute normalized vertical coordinate at least γ b/B. Therefore
    (γ−e^{−(λ+1)T})_+² + γ² e^{−2(λ−1)T} ≤1.                   (1)
This needs no particular family parameterization of V other than actual Minkowski summand chain and the sandwich. If γ−a/A≤0 only the vertical lower bound is used.

At λ=1 let T→∞ in (1), giving 2γ²≤1. The rectangle chain attains equality, establishing the exact constant. More generally let Γ(λ) be the supremal γ achievable by a true globally indexed inscribed chain. Then Γ(λ)≥1/sqrt(2) for λ≥1. For any fixed T, (1) bounds possible γ as λ↓1, and then taking T→∞ yields limsup Γ(λ)≤1/sqrt(2). Hence
    lim_{λ↓1} Γ(λ)=1/sqrt(2).
This is a second exact asymptotic endpoint to complement the Θ((3−λ)²) loss near λ=3. It describes uniform chain repair, not the necessary clearance for linear nets by all conceivable methods.

An optional stronger pairwise obstruction follows directly from the exact unit-disc erosion formula. Normalize the earlier K to unit disk, and consider larger L axes 1≤A≤B. Since V_small⊇γK, the Minkowski difference M satisfies γK+M⊆L, i.e. M⊆L⊖γK. Its vertical support is at least γB−1. If γB>A², the erosion top of L by radius γ disk is exactly sqrt((B²−A²)(A²−γ²))/A by the scaled opening formula. Necessarily
    γ B−1 ≤ sqrt((B²−A²)(A²−γ²))/A.                             (2)
When γB>1 this can be squared without ambiguity to a quadratic inequality in γ. For A=1 and B→∞ it also yields γ≤1/sqrt(2). Conversely the particular choice V_small=γK can be paired with V_large=(L⊖γK)+γK if the stronger inequality γB≤γ+sqrt((B²−A²)(A²−γ²))/A holds, by the exact relative opening support loss. This converse is for that specified repair, not an assertion that (2) is sufficient among all possible V's.

## Controls

The rational companion checker constructs actual inscribed rectangles with a rational γ just below 1/sqrt(2) at four very different aspect scales, confirms their exact coordinatewise Minkowski differences and inner/outer sandwiches, and demonstrates the obstruction (1)/(2) at fixed-axis large separation for γ=71/100>1/sqrt(2). The endpoint theorem itself follows exactly from support attainment and the limit.
