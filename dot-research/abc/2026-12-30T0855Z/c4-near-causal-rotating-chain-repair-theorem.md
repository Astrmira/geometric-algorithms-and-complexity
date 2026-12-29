# Quadratic robust-chain repair for arbitrary rotating near-causal ellipse paths

The fixed-axis affine cap repair extends to rotating ellipses with varying eccentricity and varying growth rates. This combines the hyperbolic causal shape order with a valid instantaneous convex support envelope. It gives true exact chains approximating an entire near-causal path, not merely the finite-defect chain cover.

Let a piecewise C¹ family of centered ellipses be
    K_t=T_t(unit disk),
    T_t=R(θ(t)) diag(e^{g(t)+s(t)}, e^{g(t)-s(t)}).
Define
    κ(t)=sqrt(s'(t)^2+sinh²(2s(t)) θ'(t)^2)
(the normalized shape's hyperbolic speed is 2κ). Fix 0≤E<2 and suppose throughout the parameter order
    g'(t) ≥ (3−E) κ(t).                                            (1)
At κ=0 assume g'≥0, as already follows from (1). Then for all t simultaneously there is an increasing Minkowski-summand chain of centrally symmetric convex bodies K̃_t with
    (1−α_*) K_t ⊆ K̃_t ⊆ K_t,
    α_* = 1−2 sqrt(2(2−E))/(4−E)
         = E²/[(4−E)(sqrt(2)+sqrt(2−E))²].                         (2)

In particular for E≤1 the relative loss is O(E²) with an absolute constant, independent of total parameter span, total rotation angle, total hyperbolic path length, or total positive causal defect. The latter can even be infinite. For E=0 this recovers the exact causal chain. The quadratic order of uniform inscribed-chain repair is sharp over paths satisfying (1) by the previous fixed-axis affine four-site obstruction. This is a chain-approximation lower, not a lower bound for every robust point-net method.

Any actual ellipse trace whose included sites lie within relative factor 1−δ of its witness, with δ>α_*, can be preserved by a common tiny shrink of K̃_t and finite chain-preserving smoothing. It follows that all such robust primal traces have a strong net of size O(R) over the entire path. No outside clearance is needed beyond original exclusion, because the replacements are inscribed. The dual statement similarly applies to the robust deep-point test patterns, not unrestricted boundary points.

## Normalized instantaneous support derivative and its local envelope

For unit n let h_t(n)=||T_t^T n|| and n'=T_t^T n/h_t. Then
    ∂_t h_t / h_t = n'^T A_t n',
where A_t=sym(T_t^{-1} T_t') is the symmetric part (the transposed expression gives the same quadratic form). Direct differentiation gives
    A_t=[[g'+s', θ' sinh(2s)], [θ' sinh(2s), g'−s']].
Its eigenvalues are g'±κ. In its instantaneous orthonormal eigenbasis, write u=absolute projection of n' onto the larger-eigenvalue axis. If κ>0, set λ_eff=g'/κ; the normalized derivative is κ[λ_eff−1+2u²]=κ f_λeff. If κ=0 it is the nonnegative constant g'.

By (1), λ_eff≥3−E>1. For λ_eff≥3 the instantaneous f is already a centered convex support. For 1<λ_eff<3 use the piecewise C¹ support minorant from the affine chain repair:
    u0=sqrt((λ_eff−1)/2),
    g_λeff=f on u≤u0,  g_λeff=4u0 u on u≥u0.
It is a valid convex support by its nonnegative curvature measure and continuous splice. It satisfies
    (1−α_λeff) f_λeff≤g_λeff≤f_λeff,
where α_λeff=1−2 sqrt(2(λ_eff−1))/(λ_eff+1) decreases as λ_eff increases up to 3. Thus α_λeff≤α_* in (2). Rotate this centered body back by the instantaneous normalized eigenbasis and scale by κ; use the constant disk of radius g' if κ=0. Denote the resulting normalized support by b_t(n'). It is independent of the eigenvector signs. Across κ=0 and the threshold λ_eff=3 the formula converges to the unchanged quadratic derivative; a measurable choice of eigenbasis suffices for integration.

The actual support increment B_t(n)=h_t(n)b_t(n') is the support of the linear image by T_t of this convex body. We have simultaneously
    0≤(1−α_*) ∂_t h_t(n)≤ B_t(n)≤∂_t h_t(n).
The positivity holds because g'≥(3−E)κ>κ whenever κ>0.

## Integrate without accumulated error

At any finite initial parameter t0 use K_{t0} as the base and set
    H_t=h_{t0}+∫_{t0}^t B_u du.
As an integral of nonnegative Minkowski increments this is a support function, and differences H_t2−H_t1 for t2≥t1 are support functions. For a path with an open or infinite initial endpoint, h_t(n) is pointwise nondecreasing in the given parameter order by positivity, and bounded above at any fixed later t, so has a finite support-function limit h_- at the initial endpoint (uniform convergence on unit directions follows from equi-Lipschitz bounded shapes). Add this initial limit body, which may be degenerate, to the convergent improper integral from the endpoint. Then in either case
    (1−α_*)h_t ≤ H_t ≤ h_t
because integrating the support derivative telescopes exactly and the initial base support is nonnegative. This gives (2). The proof allows arbitrary rotations over time and never multiplies per-step approximation losses. This is an actual geometric repair of the *flow*, not a combinatorial chain partition by parameter intervals.

For a finite robust trace family take a common tiny shrink of all K̃_t whose factor times (1−α_*) exceeds 1−δ. Each included site remains strictly inside and each excluded site stays strictly outside even under open-boundary conventions. Smooth all finitely many repaired supports by the same sufficiently narrow nonnegative angular convolution and add a common tiny positive disk, if needed; exact differences remain convex supports under common smoothing and every finite strict sign survives. The general Minkowski-chain strong-net theorem now gives O(R).

## Controls

For the sharpness order take the fixed-axis affine subpath 2≤λ=3−E<3; its near-critical four-site robust singleton obstruction was exactly certified earlier, giving Ω(E²) required inscribed-chain approximation. This lies within (1), so no improved order is possible uniformly over such paths.

The companion symbolic/rational checker verifies the A_t formula for arbitrary axes and orientation rates, the normalized instantaneous derivative identity and convex minorant inequalities for two actual rational shape paths:
1. constant aspect 4:1, g(z)=5 ln z, θ(z)=2 atan z; λ_eff=5(1+z²)/(2 (15/8) z) ≥8/3 uniformly, with exact chain failure near z=1;
2. varying aspect s(z)=ln z, g(z)=5 ln z, θ(z)=2 atan z on z∈[1,2]; zκ=√(1+(z−1/z)²), so λ_eff≥10/√13>5/2, yet actual near-end shapes fail exact comparison.
Both use truly rational T(z) at rational z. At every sampled direction the actual analytic support derivative and its algebraic convex-envelope rate are compared exactly, with the rigorous uniform quadratic factors; the finite tests are controls of the differential proof rather than a numerical simulation of an integrated shape.
