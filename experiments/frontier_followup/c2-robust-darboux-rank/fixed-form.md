# The critical exponent for one fixed Darboux form is exactly two

Use the spherical sites, margin γ, strong nets and sup normalization of
[the residual theorem](README.md).

**Theorem.** For every fixed quadratic restriction F on S³ with sup |F|=1,
there is c_F>0 such that

    max_i |F(x_i)| ≤ c_F γ²

implies the same bound (2), with an **absolute** constant in the net size.
This power is best possible even for one fixed, sign-changing form: for
the horn torus below, every β<2 admits residual o(γ^β), log(1/γ)=O_β(log² R)
and cost Ω(R ln R). The theorem includes tangent squares themselves.

Here is the uniformity statement. Let

    μ(F) = inf_{‖a‖=1, t∈ℝ} ‖F(x)−t(1−a·x)²‖_{∞,S³} ∈ [0,1].

If μ>0 one can take c_F=2^(−32)μ. If μ=0 one can take 1/256.
In particular the constant can be chosen uniformly over any closed family
of normalized forms avoiding tangent squares. Combining with the main
theorem, residual 2^(−32)γ² max{μ,√γ} always suffices. Also, if
μ≤γ²/256 then the stronger 1/256 coefficient works by the tangent slab
argument below. What remains unresolved at power two is a constant
uniform as a **varying** form tends to a tangent square at intermediate
rates; it is not an unresolved case for any one fixed form.

## Upper bound: remove the changing multiplier before projecting

The infimum is attained, since the approximants have norm 4|t|. If
μ≤γ²/256, then |t|≥(1−μ)/4>1/5. At residual ≤γ²/256 all labels have
|1−a·x|≤√(10/256) γ < γ/2. Project to a·x=1 and use the linear
3D halfspace nets of [§3](README.md). In particular this proves the
case μ=0.

Take μ>0 and δ=2^(−32) μ γ². Apply §§1–2 of the residual theorem
unchanged with this δ: level classes need no relation between δ and
γ. In the flat class, use the same axial interpolation and pair identity
(3). Write D for its chord diameter. If D<√γ/2 use the tangent slab as
before. Otherwise take a diameter endpoint x₀, y₀=(x₀,1), λ₀=λ_{x₀},
and use the pair estimate between a site and a farther endpoint, and
between the endpoints. This gives

    |λ_x−λ₀| ≤ 32δ/D²+384δ/(hD),      h=γ/8.

Unlike a direct use of this bound, we will pay only D times this error.
With y=(x,1), set

    H = [A b; bᵀ d],     L=diag(1,1,1,1,−1),     M=H−λ₀L,
    v=Ly₀/√2,            P=I−vvᵀ.

On every flat site ‖(H−λ_x L)y‖ ≤ 24δ/h+δ by the axial and scalar
equations. Since PLy=PL(y−y₀) has norm at most D,

    ‖PM y‖ ≤ 24δ/h+δ+32δ/D+384δ/h ≤ 3329δ/γ.

Crucially PM still has substantial norm, unless the original restriction
was close to a tangent square. Indeed with α=vᵀMv the decomposition

    M−αvvᵀ = PM + vvᵀMP

has operator norm ≤2‖PM‖op by symmetry. On S³ its left side evaluates
to F(x)−(α/2)(1−x₀·x)². Since ‖y‖²=2, this proves ‖PM‖op≥μ/4.
A row (u,w) of PM has norm at least μ/(4√5). Since |w|≤‖u‖+3329δ/γ
by any flat site, ‖u‖≥μ/25. The whole class lies within

    (25/μ)·3329δ/γ < γ/100

of the single affine hyperplane u·x+w=0. Its 3D halfspace net once
again suffices. This proves the asserted dependence and (2).

## Matching example with a fixed, sign-changing polynomial

Take

    F(x)=[x₂²+x₃²−(1−x₄)²]/4.

It has norm one (use the south pole) and μ≥3/25: at (0,4/5,0,3/5)
it is 3/25, whereas at the south pole it is −1, so no one-signed
approximant is closer. Its zero set in Cartesian coordinates is the
horn torus p₂²+p₃²=‖p‖⁴. The sites will be near the form's zero
**in residual**, not necessarily at the same scale in Euclidean distance.

Use the same normalized rational p,c,r of [§4](README.md) but change
the scaling of sites, centers and radii:

    p'=(σ p₁, σ² p₂, σ² p₃),    c'=(σ c₁,c₂,c₃),    r'=r,
    0<σ≤1.

The test power divided by σ² is

    2c·p − c₁² − p₁² − σ²(p₂²+p₃²).

To see that it retains the required signs and absolute lower bound
1/(4096 D²W²) uniformly, in
[the parallel-planes computation](../c1-sharp-data-shells/README.md)
only the last nonpositive error term is multiplied by σ². Hits can
only improve. Even with that error omitted, horizontal misses have
normalized power less than −1/16 since |ξ|>15D and a<2D.
Vertical misses with a horizontal hit have normalized power at most
(17/64−4/9)V² + 1/32 < −1/16 using 0≤ξ<1/(128D).
Here “normalized” is in the older note's units θ² before division
by W². Thus this change preserves the whole incidence table.

On the spherical image of p', use the affine score

    [c'·x₁:₃ − (σ² c₁²/2)(1+x₄) − (1−x₄)/2] / 2.

Its linear coefficient norm is ≤1 since ‖c'‖≤1; it equals the test
power divided by 2(1+‖p'‖²). Therefore the previous lower bound
γ=σ²/(16384 D²W²) is retained. But

    |F(x(p'))| = |σ⁴(p₂²+p₃²)−‖p'‖⁴| / (1+‖p'‖²)² ≤ σ⁴,

as ‖p‖<1. Taking σ=2^(−K d²) exactly as in §4 proves the matching
failure below two with this single F. This is a statement about a
power of the common signed margin, not the optimal rate in γ for
nets on points lying exactly on a fixed torus.

Run `python3 -B fixed_form.py | diff -u FIXED-CHECK.txt -` next to
the main `check.py`. The replay tests the projected multiplier
identity and the horn-torus counterfamily using rational arithmetic.
