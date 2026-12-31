# Lorentz midpoint parametrization and exact polar self-duality of a convex body

## Theorem
Let K⊂R^d be a compact convex body with 0 in its interior, and let
    N(K)={(p,u): p∈∂K, ||u||=1, u·x≤u·p for every x∈K}
be its complete outer normal graph (including all face-interior points and nonsmooth normal cones). Define radial unit direction r=p/||p|| and spherical midpoint m=(r+u)/||r+u||. This defines a homeomorphism N(K)→S^{d−1}. Its inverse is characterized by a Lorentzian norm maximization:
    F_K(m) = max_{p∈K, m·p≥||p−(m·p)m||}
                  sqrt(2(m·p)²−||p||²).
The positive maximizer p(m) is unique, its outer unit normal is u(m)=2(m·r)m−r, and its midpoint equals m. No smoothness or strict convexity is assumed.

For the polar K°={y:y·x≤1 for all x∈K}, the same midpoint coordinate satisfies the exact self-duality
    F_K(m) F_{K°}(m)=1.
The log function ℓ_K=log F_K is C¹ (in fact locally C^{1,1}) on the sphere and polarity acts by ℓ_{K°}=−ℓ_K. Its value and spherical gradient determine the entire radial/normal pair and radial distance. This is a structural normal-graph coordinate law, separate from any claim about higher-dimensional ANN degree.

## Concavity and uniqueness
Fix m. Write p=a m+x with x⊥m, future Lorentz cone a≥||x||. Lorentz norm F(p)=sqrt(a²−||x||²) is concave on this cone: for two future-cone vectors (a,x),(b,y),
    ab−x·y ≥ ab−||x||||y|| ≥ sqrt(a²−||x||²)sqrt(b²−||y||²),
where the second squared gap is (a||y||−b||x||)² and all relevant quantities are nonnegative. This gives F(p+q)≥F(p)+F(q), hence concavity by homogeneity. For strictly future vectors, equality requires positive proportionality (Euclidean Cauchy equality and equal slope ||x||/a). Since 0 is an interior point of K, K contains a positive point along m, so the maximum is strictly positive. Compactness gives attainment. If two distinct maximizers existed, concavity would force equality on their midpoint and hence positive proportionality; equal positive norm on the same ray then forces the points identical. Thus p(m) is unique. It is strictly in the Lorentz cone and on ∂K (otherwise scaling it slightly out increases F by homogeneity).

At p=m-dependent maximizer, ∇_p F=(2(m·p)m−p)/F. The gradient supports K: for any x∈K the sufficiently short segment from p toward x lies within the strict Lorentz cone, so the derivative of F cannot be positive in direction x−p. The normalized gradient is u=2(m·r)m−r, the reflection of radial unit vector r in axis m; indeed reflection preserves norm. Since m·r>1/√2, r+u=2(m·r)m points strictly along m. Conversely given any support pair (p,u) of K, 0 interior ensures u·r>0. With m their midpoint, m·r>1/√2 and the gradient above is a positive multiple of u. Concavity proves p maximizes F_m over K∩future cone; uniqueness gives precisely the stated inverse. This establishes bijectivity directly, without an invariance-of-domain argument.

The map p(m) is continuous: extend F_m(p) by zero outside its future cone, giving a jointly continuous nonnegative function on sphere×K. The maximum is positive everywhere and uniquely attained. For m_n→m, any convergent subsequence of maximizers p(m_n) must maximize at m by continuity; uniqueness forces convergence to p(m). The normal formula is continuous, as is the original midpoint. Thus the bijection is a homeomorphism.

## Polar reciprocity and scalar differential coordinates
Let c=u·r>0, R=||p||. A polar support pair is (p°,r) with p°=u/(p·u): the supporting inequality for K guarantees p°∈K° on its boundary; r supports K° since p·y≤1 there with equality at p°. Its radial unit vector is u, so its midpoint is the same m. The two Lorentz-max values are
    F_K(m)=R sqrt(c),
    F_{K°}(m)=||p°|| sqrt(c)=1/(R sqrt(c)).
This proves exact polar reciprocity.

For fixed p strict-future, f_p(m)=log||p||+(1/2)log(2(m·r)²−1). The maximizer p(m) is continuous and unique. The two envelope comparisons using p(m) and p(m') bound ℓ_K(m')−ℓ_K(m) between the corresponding f_p differences. Both p stay strictly future near m, so their first-order differential converges to that of f_{p(m)} at m. This proves C¹ and
    ∇_S ℓ_K = [2(m·r)/(2(m·r)²−1)] (r−(m·r)m).
Write r=cos θ m+sin θ e, u=cos θ m−sin θ e, where θ=½ angle(r,u)∈[0,π/4) and e tangent unit when θ>0. Then
    ∇_S ℓ_K = tan(2θ) e,     c=cos(2θ)=1/sqrt(1+||∇_Sℓ_K||²).
Thus θ=½atan||∇_Sℓ_K||; e is its normalized tangent gradient (if gradient zero, r=u=m); both r and u follow, and
    R = exp(ℓ_K)(1+||∇_Sℓ_K||²)^{1/4}.
Polarity negates both log scalar and gradient, exchanging r,u as predicted.

## Two-sided second-order supports and regularity
For fixed active p, direct differentiation on the sphere of h(t)=½ log(2t²−1), t=m·r, gives Hessian values of f_p:
    eigenvalue along e: −2/c²;
    eigenvalues perpendicular to e: −(1+1/c).
When θ=0 these agree at −2 in all tangent directions. The Hessian follows from h'=2t/(2t²−1), h''=−2(2t²+1)/(2t²−1)² and Hess_S t=−t I. Since f_p touches ℓ_K from below and −f_{p°} touches it from above with the same gradient, the two smooth supports have opposite Hessians at the point (polar tangent direction reverses but rank-one projector is unchanged). If ℓ_K is C² at m, this gives the exact pointwise matrix sandwich −Q≤Hess ℓ_K≤Q with Q positive operator having the above absolute eigenvalues. For nonsmooth K the statement is of actual second-order supporting functions, not an assertion of a pointwise Hessian existing everywhere.

In addition K has positive inradius η and finite outer radius R_max at the origin, so every supporting pair has c=u·r≥η/R_max>0. The strict Lorentz cone gap for p and its polar contact at their m is therefore uniform for fixed K. On small spherical coordinate neighborhoods, the lower/upper supporting functions have uniformly bounded derivatives up to second order (standard smooth chart Hessian conversion; p's magnitude drops out of derivatives of log). Their Taylor inequalities yield a uniform local quadratic error |ℓ_K(y)−ℓ_K(x)−∇ℓ_K(x)·(y−x)|≤C||y−x||² in smooth coordinates. This implies locally Lipschitz gradient: compare the three Taylor expansions for x,y,z=y+t v with t=||x−y|| and arbitrary unit v; the difference of the gradient pair in direction v is bounded by a constant times t after dividing by t. Thus ℓ_K is C^{1,1}. Constants may depend on K's radial ratio; no uniform regularity over degenerating shapes is claimed.

## Exact vertex patch area law for polytopes
For full-dimensional polytope K with 0 interior, define actual vertex midpoint patches M_w for each true vertex w by taking u in its spherical normal cone. By homeomorphism these patches are pairwise disjoint; their union is precisely the set of m for which the unique Lorentz maximizer p(m) is a true vertex. Remaining midpoint regions correspond to relative interiors of higher-dimensional faces (not new selectable vertices). For fixed r, the map u→m is geodesic half-angle contraction about r: θ=½ angle(r,u). In dimension d≥2 its spherical area factor at u is
    J=½ (sin(angles(r,u)/2)/sin(angle(r,u)))^(d−2)
      = 2^{-(d−1)} cos(angle(r,u)/2)^{−(d−2)}
with continuous value at u=r. Because angle(r,u)<π/2, this lies between 2^{-(d−1)} and 2^{-d/2}. The vertex normal cones partition the sphere up to measure-zero boundaries (generic linear support selects a unique vertex). Therefore the total spherical area of the intrinsic vertex-patch image satisfies
    2^{-(d−1)} area(S^{d−1}) ≤ area(∪ M_w) ≤ 2^{-d/2} area(S^{d−1}).
In d=2 both constants are 1/2. This exact area statement does not imply a packing-number bound at critical finite resolution: arbitrarily fine fragmented patches may meet many packing cells. It is instead a geometric coordinate description of the intrinsic midpoint-patch conjecture and a possible mechanism for genuinely collective arguments.

## Context and scope
The Lorentz norm and the polar body play two roles: concave maximization gives a canonical global normal-midpoint inverse even for nonsmooth finite hulls, and polarity gives a scalar sign symmetry. The construction uses no ANN query condition or probability model, so it can be studied independently. Its role in ANN is as a new geometric coordinate system for the proven all-dimensional mandatory midpoint packing and the open higher-dimensional collective spherical-code law. No new collective packing upper bound is asserted solely from this parametrization. The basic Lorentz reverse-Cauchy inequality is classical; the derivation here is self-contained and novelty relative to existing convex-body midpoint parametrizations is not asserted.
