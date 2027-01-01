# A3 — exact continuous curve criterion for universal navigating rims

The previous `A3-rim-navigation-exact-length-equality` theorem proved that the original Euclidean free and noncrossing length optima coincide, for every finite strictly convex stock whose rim cycle itself strictly navigates. Here we characterize smooth convex curves on which this finite-stock property holds universally. We also obtain a sharp shape-independent factor-two curvature radius pinching threshold and the exact ellipse aspect threshold sqrt(2) for the rim property. The separate ellipse length paper uses a further actual crossing construction to show that this latter threshold also precisely determines universal U=C on ellipses.

## 1. Continuous normal-chord characterization

Let Γ be the boundary of a compact strictly convex planar body with nonempty interior, parametrized by a regular C² simple closed curve. Orient Γ counterclockwise and use arclength s modulo its circumference P. Write γ(s), unit tangent t(s), inward unit normal n(s), and unsigned curvature κ(s)≥0, so t'=κ n. For every q=γ(s), the inward normal ray meets Γ a second time at a distinct point a(q)=q+L(q)n(q), with L(q)>0. Strict convexity gives uniqueness and ensures that the open segment is in the interior of the body.

Then the following are equivalent:

(i) Every finite set of distinct points of Γ (size at least three) has a strictly navigating rim for true Euclidean site distances.

(ii) κ(q)L(q)≥1 for every q∈Γ, and the normal-chord map a:Γ→Γ is not constant on any nontrivial open arc.

Equivalently in (ii), no nontrivial curve arc is a circular arc centered at its common opposite point of Γ. It is possible to have isolated equality κL=1, so the strict inequality everywhere is sufficient but not necessary.

Proof: the strict finite quasiconcavity characterization in the prior theorem says (i) holds exactly when for every p∈Γ, the distance function from p along the open cyclic arclength interval after p is strictly quasiconcave, namely every interior point of any subinterval has distance strictly greater than the minimum at its two ends.

For p=a(q), the squared distance function F_p(s)=|γ(s)−p|² has at q a critical point, with

    F_p'(s)=2(γ(s)−p)·t(s),      F_p''(s)=2(1−κ(q)L(q)) at q.

If κL<1 at q, this is a strict local minimum other than p. The actual four-point stock comprising p,q and two sufficiently close neighbors of q on opposite sides has an unpaid rim row q→p. Therefore (i) requires κL≥1. If a is constant p on a nontrivial arc, F_p'=0 everywhere on that arc, so the entire arc has the same distance from p; any three distinct arc points alongside p give a strict-quasiconcavity counterexample. Conversely such a constant-distance arc centered at a point p∈Γ has p−q normal for all q on it, and since p lies in the inward open supporting halfplane at q it is exactly a(q).

For sufficiency, choose the continuous arclength lift b(s) of the opposite endpoint with s<b(s)<s+P. It exists uniquely as the second boundary intersection and is continuous (or by the implicit argument below), and satisfies b(s+P)=b(s)+P, since the inequality specifies the same lift after one revolution.

At p=a(q), inward normal n(p) satisfies (q−p)·n(p)>0 because the other boundary point q is in the strict inward supporting halfplane of p. Hence n(p)·n(q)<0 and equivalently t(b(s))·t(s)<0. The normal equation

    (γ(b(s))−γ(s))·t(s)=0

therefore has strictly negative derivative in its unknown b at the second endpoint. The implicit function theorem gives a C¹ normal map lift locally (and continuous globally, respecting the unique inward second intersection). Differentiation yields

    b'(s) = [1−κ(s)L(s)]/[t(b(s))·t(s)].

Under κL≥1 this derivative is nonnegative. If b had equal values at two distinct parameter values in a period, monotonicity would make it constant on an interval, forbidden. Thus b is strictly increasing and its degree-one lift gives a bijection of Γ. For each fixed p, the only stationary point of F_p on the open circle after p is the unique q with a(q)=p: orthogonality to tangent and strict convexity give the inward normal direction. The derivative is positive immediately after p and negative immediately before p (by the local arclength expansion of the regular curve), continuous, and nowhere zero except at q. Thus F_p strictly increases up to q and strictly decreases thereafter, proving strict quasiconcavity and (i). This proof covers isolated zeros of curvature-radius equality and does not require a nondegenerate maximum.

Consequently (ii) is a complete criterion for this universal rim property, and guarantees exact U=C for every finite Γ stock by the prior A3 theorem.

## 2. Sharp general curvature-radius pinching threshold

Assume κ>0 everywhere and write ρ=1/κ for the continuous positive curvature radius; let r=min_Γ ρ, R=max_Γ ρ. If

    R/r ≤ 2,

then every finite stock on Γ has a strictly navigating rim, including the endpoint R=2r. This constant is best possible as a uniform guarantee over all such smooth curves: for every δ>0 there is a real analytic strictly convex closed curve with r=1,R=2+δ and a physical four-point rim failure.

### 2.1. Contained rolling disk, with direct proof

In outward normal angle θ, put outward unit vector N(θ)=(cosθ,sinθ), tangent JN, and support function H(θ)=γ(θ)·N(θ). Positive curvature makes normal angle a valid global coordinate, with H twice continuously differentiable and H+H''=ρ. Fix q=γ(0), after rotation. The disk centered c=q−rN(0) with radius r lies inside the body. To prove it without an extra regularity assumption, set

    g(θ)=H(θ)−c·N(θ)−r.

Then g(0)=g'(0)=0 and g''+g=ρ−r≥0. For θ∈[0,π] the exact initial-value solution is

    g(θ)=∫₀^θ (ρ(u)−r) sin(θ−u) du ≥0.

For θ∈[−π,0], apply the same argument to g(−θ). This covers all support directions by periodicity. The disk support function is at most H in every direction, proving containment. Its inward diameter ray from q therefore gives L(q)≥2r.

If R≤2r, then κ(q)L(q)=L(q)/ρ(q)≥1. The possible equality case does not produce a constant normal-map arc. Indeed, if a(q)=p for all q in an arc, the derivative formula forces κL=1 there, so L=ρ=2r everywhere on that arc. At every q the above contained rolling disk then also touches the same p at the other end of its diameter. Since the body is smooth with a unique supporting normal at p, the disk's outward normal at p must coincide with the body's outward normal at p (the body supporting line at p supports the contained disk at p). But that disk normal is exactly −N(q), so N(q) would be constant on a nontrivial arc, impossible for κ>0. Thus the continuous criterion holds even at R=2r.

### 2.2. Analytic sharpness family

For every δ>0 choose a positive integer m so 2(1+δ)/(2m+1)<δ. Prescribe outward-normal angle curvature radius

    ρ(θ)=1+(1+δ) cos^(2m) θ.

This is realized by the actual analytic closed plane curve

    x(θ)=cosθ+(1+δ) cos^(2m+1)θ/(2m+1),
    y(θ)=sinθ+(1+δ)∫₀^{sinθ} (1−u²)^m du.

Indeed its derivative is ρ(θ)(−sinθ,cosθ), with ρ>0. The curve is regular, 2π-periodic and centrally symmetric. For every θ_0, the derivative of γ(θ)·N(θ_0) is ρ(θ)sin(θ_0−θ), strictly negative on (θ_0,θ_0+π) and positive on (θ_0+π,θ_0+2π), hence its unique global maximum is γ(θ_0). This proves injectivity and that every point is a distinct exposed boundary point of its convex hull, with correct outward normal and positive curvature radius ρ. The entire curve is that convex boundary, since its support is unique in all directions and the normal angle covers all directions. Its radius min/max are exactly 1,2+δ.

At θ=0 its inward normal endpoint is p=γ(π)=−γ(0), because both y coordinates are zero and this is the other intersection by strict convexity. The ordinary chord length is

    L=2+2(1+δ)/(2m+1) < 2+δ = ρ(0).

Thus κ(0)L<1, giving the true four-point rim failure by the first theorem. This is an exact sharpness statement for a universal rim guarantee, not a claim that all nonpinched curves have C>U.

## 3. Exact ellipse aspect threshold

Consider the full ellipse parametrization q(θ)=(a cosθ,b sinθ), a≥b>0. Put σ²=a²sin²θ+b²cos²θ. Its radius and inward chord length are exactly

    κ=ab/σ³,
    L=2ab σ³/(b⁴cos²θ+a⁴sin²θ).

The latter follows by solving the quadratic ellipse equation for the nonzero length along the inward unit normal −(b cosθ,a sinθ)/σ. Therefore

    κ L = 2a²b²/(b⁴cos²θ+a⁴sin²θ).

Its minimum is 2b²/a². If a/b≤sqrt(2), the continuous criterion applies: κL≥1 everywhere, and at the limiting aspect equality occurs only at the two minor-axis tips (so there is no constant-map interval). Thus every finite ellipse stock has a navigating rim and exact U=C, including the critical aspect.

If a/b>sqrt(2), the minor-axis tip gives κL<1, and a literal four-point stock violates rim navigation. More explicitly let p=(0,−b), q=(0,b), q_±=(±a sinφ,b cosφ) for small positive φ. With K=a²/b² and c=cosφ,

    |q_±−p|²−|q−p|² = b²(1−c)[K(1+c)−3−c] > 0

for sufficiently small φ because K>2. The two rim neighbors of q are q_±, neither improves q→p. This direct witness by itself does not disprove U=C, since every four-point convex stock has exact length equality. The independent seven-point ellipse crossing construction resolves the full length question for all aspects above sqrt(2).

## 4. Exact native controls

The verifier represents all rational unit-circle directions by rational stereographic points. A rational squared axis ratio K permits exact squared distance computations under x scaling by sqrt(K), including the irrational critical aspect sqrt(2) exactly. It verifies 650 physical finite stock banks below/at threshold and literal four-point violations at five rational K>2 (one arbitrarily close numerical control K=2.000001). For the analytic pinching family, the displayed antiderivative is a finite integer-binomial polynomial in sinθ with rational coefficients when δ is rational; exact arithmetic checks the local radius values, normal chord length, derivative identities and physical four-point orientation/strict row failures for six pinching ratios approaching two. The continuous proof and universal threshold do not depend on empirical sampling.
