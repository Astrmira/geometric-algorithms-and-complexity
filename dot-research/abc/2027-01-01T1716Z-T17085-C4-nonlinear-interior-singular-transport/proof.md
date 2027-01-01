# Overcomplete nonlinear transport: forced interior singularity and sharp density blow-up

## 1. Statement

Consider a compact full-dimensional local shape chart identifiable with a coordinate box Ω=[−b,b]^d, d≥2. The first d scalar projection maps are the coordinate functions x_i. There is at least one additional C∞ scalar map f on a neighborhood of Ω with every partial derivative f_i(0) nonzero. Reflect individual coordinates if necessary and restrict to a sufficiently small box so that f_i>0 everywhere. These operations only change the scalar coordinate convention and local chart, not the geometric issue.

Then there exist continuous smooth positive-on-their-support-interior scalar target densities r_1,...,r_d on the coordinate axes and r_{d+1} on the f-index, each of total mass one, such that the minimum-mass marginal-domination problem

    minimize μ(Ω) over finite positive measures μ
    subject to (x_i)#μ ≥ r_i(s) ds  for 1≤i≤d,
               f#μ ≥ r_{d+1}(s) ds

has optimum exactly one and a **unique optimizer supported on a curve strictly inside Ω**. No optimal absolutely continuous transport exists, even though no domain boundary, forbidden shape, tangency of projections, or insufficient local capacity is involved.

More quantitatively, for every 1≤p≤∞, write

    A_p(δ) = inf { ||dμ/dx||_{L^p(Ω)} :
                    μ AC, feasible, μ(Ω)≤1+δ }.

As δ↓0,

    A_p(δ) ≍ δ^(−(d−1)(1−1/p)/2).                        (1)

For p=1 the exponent is zero. Constants depend on the fixed chart, f and the chosen smooth scalar targets. In particular the divergence for any p>1 is forced even with smooth scalar data and away from the geometric boundary; the exponent is sharp by a constructive family of AC feasible near-optimizers.

More geometrically this applies to arbitrary d+1 scalar submersions on a d-dimensional smooth domain in any local chart where the first d give coordinates and the (d+1)-st has nonzero partial derivatives with respect to all of them. In dimension two, any three scalar maps whose gradients are pairwise transverse at a point meet this condition by the inverse function theorem. Chart Jacobians and their inverse are bounded above and away from zero on the chosen compact chart, so AC and the L^p exponents are invariant under the corresponding controlled coordinate change.

For unmarked independent stochastic interval transport the targets here are legitimate scalar pressures: given any such r≥0, take w=(r/c_*)^5 in the previously established one-color pressure formula r=c_*w^(1/5). This is thus a structural result for the leading variational LP of the stochastic nonlinear scalar model, separate from the proof of its stochastic convergence. It does NOT assert that a particular actual conic oval realizes these chosen profiles or all these joint physical compatibilities; that is a separate physical realization question.

## 2. Construction: an objective forcing all coordinates equal

Choose a compact smaller interval J strictly inside (−b,b) and containing zero. Take one smooth probability density ρ with compact support J, positive on its interior and flat at its endpoints. Put ν=ρ(s) ds. We take every coordinate target equal to ν. Let U have law ν, and let

    μ_0 = law((U,...,U)),   ω = law(f(U,...,U)).

The extra target is ω. Along the diagonal f has derivative Σ_i f_i>0, so the scalar pushforward ω has a smooth compactly supported density positive in the interior of its support, by a smooth monotone change of coordinates. The whole support curve of μ_0 lies inside Ω.

Put φ(s)= (s−f(0))²/2 and G(x)=φ(f(x)). At zero the mixed derivatives are

    G_ij(0)=f_i(0) f_j(0)>0       (i≠j).

Indeed G_ij=f_i f_j+(f−f(0)) f_ij. By continuity, after shrinking the original box if necessary before choosing J, there is λ>0 such that

    G_ij ≥ λ        throughout Ω, all i≠j.                 (2)

This simple scalar test converts any transverse additional nonlinear projection with all its coordinate partial derivatives nonzero into a strictly supermodular objective. No affine relation among projections is assumed.

We reproduce the relevant rearrangement inequality to establish the uniqueness claims and quantitative deficit. Let H be any C² function on Ω with H_ij>0 for all distinct coordinates. For two points x,y not comparable in coordinatewise order, put z=x∧y, and write x=z+a, y=z+b, where a,b≥0 have disjoint sets of positive coordinates, both nonempty. The mixed derivative of H(z+ta+sb) in t and s on [0,1]² is Σ_{i,j} a_i b_j H_ij>0. Integrating gives

    H(x∨y)+H(x∧y)−H(x)−H(y)>0.                            (3)

Among probability couplings of the identical coordinate marginals ν, a maximizing coupling for H exists by compactness of Ω and continuity. Its support must be totally ordered: if two support points are incomparable, choose small disjoint neighborhoods where the two-point gap in (3) stays uniformly positive. Take equal positive mass submeasures of the coupling in these neighborhoods, and pair them by their normalized product. Replace each paired x,y by x∨y,x∧y, with their two equal masses. Each coordinate's unordered pair of scalar values is unchanged, so all scalar marginals are preserved; the whole operation remains in the product box. The H expectation strictly increases, contradiction.

Any totally ordered support with identical scalar marginals is concentrated on the diagonal. Indeed if a support point had coordinates x_i<x_j, choose a scalar t strictly between them with neither marginal having an atom there. The event {X_i≤t<X_j} has positive mass by a neighborhood of that point. Equality of the two marginal distribution functions gives the same positive mass to {X_j≤t<X_i}. These two events contain support points incomparable in the i,j coordinates. Contradiction. Thus the comonotone diagonal coupling μ_0 is the unique maximizer for strict H. For nonnegative mixed derivatives, add εΣ_{i<j}x_ix_j, apply the strict argument, and let ε→0 to deduce that μ_0 still maximizes (uniqueness not required).

Apply the nonstrict result to H=G−λΣ_{i<j}x_ix_j, by (2). For every probability coupling γ with all coordinate marginals ν we obtain the exact deficit bound

    ∫ G dμ_0 − ∫ G dγ
        ≥ λ Σ_{i<j}(E[U²]−∫x_i x_j dγ)
        = (λ/2) Σ_{i<j}∫(x_i−x_j)² dγ.                 (4)

The diagonal coupling is feasible for all d+1 targets by definition. Every feasible μ has mass at least one. If it has exactly one, every domination constraint is equality of measures (equal total masses), and in particular ∫G dμ=∫φ dω=∫G dμ_0. Equation (4) forces all coordinates equal almost surely. Their marginal is ν, so μ=μ_0. This proves both optimality and uniqueness. The optimum is singular for d≥2, and lies strictly inside the domain. The obstruction is genuinely simultaneous marginal equality, not loss of a feasible interior shape.

## 3. Quantitative lower: exact correction of the first d marginals

Suppose μ is any feasible finite measure with total m≤1+δ, δ>0 small. Put ε_0=m−1∈[0,δ]. Let ν_i^μ=(x_i)#μ. Since ν_i^μ≥ν, the Radon–Nikodym derivative a_i=dν/dν_i^μ exists with 0≤a_i≤1. Restrict μ by the density min_i a_i(x_i), obtaining μ'≤μ. Every coordinate marginal of μ' is at most ν because its density is bounded by a_i. Also

    μ(Ω)−μ'(Ω) ≤ Σ_i ∫ (1−a_i(x_i)) dμ = d ε_0.

Consequently m' = μ'(Ω)≤1 and 1−m'≤(d−1)ε_0. Put α=1−m'. Define deficit measures η_i=ν−(x_i)#μ', each of mass α. If α>0, add the product measure

    α^(1−d) η_1⊗...⊗η_d

of total mass α to μ'. It is a measure on J^d⊂Ω. Its i-th marginal is η_i exactly, so the resulting probability γ has all coordinate marginals exactly ν. For α=0 take γ=μ'. There is no need to preserve the extra marginal in this auxiliary correction. The total variation norm of the signed difference between μ and γ is bounded by the total removed and added masses, at most (2d−1)δ.

On the other hand f#μ dominates ω, and their excess mass is at most δ. With bounded φ on the fixed compact index range,

    |∫ G dμ−∫ G dμ_0|≤δ||φ||∞.

The preceding correction therefore gives ∫G dμ_0−∫G dγ≤Cδ. By (4) and boundedness of squared coordinate differences on Ω,

    Σ_{i<j}∫(x_i−x_j)² dμ ≤ C'δ.                        (5)

The Euclidean squared distance to the diagonal line equals d^(−1)Σ_{i<j}(x_i−x_j)². By (5) and the mass m≥1, at least 1/2 of μ is in the tube of radius C√δ around its diagonal segment in the compact box, for a sufficiently large fixed C. That tube has Lebesgue volume O(δ^((d−1)/2)). If μ has density g, Hölder's inequality gives

    1/2 ≤ ||g||_p · O(δ^((d−1)(1−1/p)/2)),

including p=∞ with the usual interpretation. This proves the lower side of (1), for all δ small. The argument also identifies the forced near-optimal shape concentration irrespective of whether μ itself has a density.

## 4. Matching upper: symmetric thickening with quadratic scalar-law error

Let Z_1,...,Z_d be independent with an even smooth nonnegative probability density k supported in [−1,1], independent of U. (Independence among the Z_i is convenient for the direct density formula; mean zero is the property for scalar error.) For a small t>0, form the probability μ_t of

    X_i=U+t Z_i.

It is supported in Ω for all small t since J is strictly inside the box. Its AC density equals

    g_t(x)=∫ ρ(u) ∏_{i=1}^d t^(−1) k((x_i−u)/t) du.

The contributing u-interval has length at most 2t, so ||g_t||∞≤C t^(−(d−1)). Its total mass one then gives

    ||g_t||_p ≤ C_p t^(−(d−1)(1−1/p))                 (6)

for every p by elementary interpolation, or directly by its tube support.

Each coordinate marginal is ρ convolved with the scaled even kernel, and differs from ρ in uniform norm by O(t²) via Taylor with bounded second derivative and mean zero. Their supports stay in a fixed compact interval, so the total variation norm is O(t²) too.

We need the same quadratic, not merely first-order, error for the genuinely nonlinear extra projection f. For fixed z∈[−1,1]^d consider the scalar function

    F_{t,z}(u)=f(u·1+t z).

On a fixed slightly enlarged interval containing J in its interior, its derivative in u is the sum of f_i at u·1+t z, uniformly bounded away from zero by the choice of Ω. For all sufficiently small t it is a smooth monotone diffeomorphism onto its image. Denote the inverse by R_{t,z}. The pushforward density of ρ by this map is

    h_{t,z}(s)=ρ(R_{t,z}(s))/F'_{t,z}(R_{t,z}(s))

on its image, extended by zero elsewhere. Because ρ has compact support strictly inside the interval and is smooth, we can choose the enlarged interval with a fixed positive margin in image around that support. On its varying domain the formula and all needed derivatives are smooth; the extension is identically zero on a neighborhood of each image endpoint, uniformly in t,z. Equivalently apply the implicit function theorem on a finite covering of the relevant compact image, then extend by zero across these endpoint neighborhoods.

The lower derivative bound and smoothness of f and ρ on compact sets give a uniform bound on the second derivative in t of h_{t,z}, for all s in a fixed compact range, z∈[−1,1]^d, and t small. Its first derivative at t=0 is linear in z: differentiation of F_{t,z} at zero gives Σ_i f_i(u·1)z_i, the derivative of F' is similarly linear, and implicit differentiation of R preserves linearity. Thus averaging over the mean-zero z cancels the whole first-order term. Taylor in t yields

    || E_Z h_{t,Z} − h_{0,0} ||∞ ≤ C t².

Both densities are compactly supported in a fixed scalar interval. Here h_{0,0} is precisely the target ω density, and E_Z h_{t,Z} is the f#μ_t density. Thus both the uniform and total variation errors are O(t²) also for this nonlinear projection. The symmetry is essential for the quadratic order; an arbitrary one-sided regularization would not justify it.

## 5. Exact feasibility by adding small AC deficit lifts

For each coordinate marginal and for f, let the scalar deficit be the positive part of target density minus its μ_t marginal density. Each nonnegative deficit density is O(t²) uniformly, of mass O(t²), and supported in the corresponding target support, not at arbitrary other values. We construct a separate nonnegative AC lift for each deficit, whose indicated projection is exactly that deficit. Adding these lifts cannot lower any other projection, so all domination constraints will hold exactly.

For coordinate i use the deficit density in x_i times any fixed smooth compact probability density on the other d−1 coordinates inside Ω. This is possible because the target coordinate support is J strictly inside the coordinate interval. Its mass equals the deficit mass and its joint L∞ norm is O(t²).

For f we give a uniform local-chart construction on the compact target scalar range. For any s in that range choose its diagonal preimage u·1, with u∈J. This preimage is strictly inside Ω and f_1>0. The map

    x -> (f(x),x_2,...,x_d)

has invertible derivative there. Its image of a small open neighborhood of that diagonal point contains a product box around (s,u,...,u); choose its compactly contained transverse subbox and scalar subinterval. Finitely many such scalar subintervals cover the compact target support. Partition the scalar deficit into a finite sum by a bounded nonnegative partition of unity (a measurable partition also suffices); each summand lies in one chart's scalar interval. In that chart take its product with a fixed smooth transverse probability density supported in the chosen transverse subbox, and push this measure back by the chart inverse. Its f marginal is exactly the desired deficit summand, its mass is the summand mass, and its ambient density has uniform O(t²) bound because the chart Jacobian is bounded on the chosen compact subbox. Sum over the finite cover. This constructs the desired positive f-deficit lift entirely in the actual domain.

Let μ_t^+ be μ_t plus all d+1 lifts. Then μ_t^+ is feasible and AC, with

    μ_t^+(Ω)≤1+C_0 t²,
    ||dμ_t^+/dx||∞≤C_1 t^(−(d−1)).

The total lift mass is O(t²) (precisely no problematic nonzero boundary layer was dropped). By total mass and L∞ interpolation, the same L^p estimate (6), with adjusted constants, holds for μ_t^+. Choose t=√(δ/C_0) for δ small, giving cost≤1+δ and the upper bound in (1). This establishes the exact divergence exponent, in every p, for the constrained near-optimal densities.

The construction never promises a thickened coupling preserving all d+1 marginals exactly at mass one; that would contradict the uniqueness theorem. Instead it uses positive marginal domination at a mass excess of sharp quadratic scale.

## 6. Structural scope and physical opportunity

This obstruction applies locally to any overcomplete collection containing the indicated d+1 maps: additional marginal targets, if desired, can be chosen as the additional projections of μ_0 (so at mass one uniqueness is unchanged). The matching AC exponent for extra maps also follows when each is a scalar submersion with nonzero directional derivative along the chosen diagonal on the density support; otherwise its pushforward may have singular densities and the extra quantitative assertion is not made.

For d=2 and three actual scalar shape indices with pairwise transverse gradients, the coordinate-chart criterion is automatic locally. The theorem constructs smooth scalar interval intensity profiles w_i=(r_i/c_*)^5 realizing these target capacities in the independent stochastic model (unmarked or a single always-available color per group). It thus separates two phenomena:

* an optimal transport supported on a shape-domain boundary because of geometric compatibility restrictions;
* an optimal transport supported on an *interior* curve imposed by simultaneous exact marginals, even when all shapes in the local chart are allowed.

The second phenomenon is present under generic nonlinear scalar projections. The divergence exponent quantifies the penalty of requiring a regular shape-bank density near the optimum. Abstract positivity of each individual pressure does not remove it.

For true C4 hyperbola atoms there is a natural candidate for a further physical bridge: if the asymptote pairs use three directions v_1,v_2,v_3 in pairs, the calibrated indices I_ij(Q)=(1/2)log(Q(v_j,v_j)/Q(v_i,v_i)) satisfy I_13=I_12+I_23 exactly. The first two are local coordinates where the three directional rank-one forms are independent. The remaining requirement is to construct one actual oval, true all-outsider contact marks, and physical density-induced pressure profiles of the requisite three compatible foliations, or to prove the desired equality structure from the physical primitive. No such additional physical claim is included here.

## 7. Native independent controls

check.py uses only Python standard library exact Fractions. It enumerates 1,962 finite equal-marginal permutation couplings (dimensions 2–6), using a genuinely nonlinear f in a small product box and its strictly supermodular scalar cost, and independently verifies the quantitative deficit inequality and unique diagonal equality in all tested nontrivial permutations. It checks 1,500 exact join/meet inequalities and 10,500 positive mixed derivative controls.

For the upper exponent it uses an explicit compact C³ polynomial density and actual continuous uniform noises for its independently checkable linear-projection special case. Repeated uniform convolutions are evaluated as exact finite differences of polynomial antiderivatives, verifying 3,240 nonnegative exact scalar density values with a rigorous O(t²) error bound at the tested points. Twenty exact joint-density values at the diagonal verify the t^(−(d−1)) scaling. The complete smooth nonlinear uniform Taylor and chart-valued correction arguments are in §§4–5, not inferred from these linear controls or from floating point.

Scope: sharp local nonlinear interior singularity and density blow-up for a prescribed smooth family of scalar targets under overcomplete projections, including the unmarked independent stochastic-capacity interpretation. No automatic physical finite-stock/conic pressure realization or universal optimizer regularity statement is claimed.
