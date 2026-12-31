# Uniform exclusion of degenerate / wrong-signature quadric tubes, and a genuine near-quadric inverse with determinant margin

## Result

For every fixed compact C² strictly positively curved convex hypersurface Σ⊂R^d (d≥2) and μ comparable to surface area, put X_p=(p,1). There are constants depending on this fixed geometry such that:

A. For every symmetric homogeneous matrix S of Frobenius norm 1 with det S=0,

    μ{|X_pᵀ S X_p|≤t} ≤ C t^(1/10)                       (1)

for small positive t (adjust constants otherwise). This is a uniform bound over ALL degenerate quadratics, including cylinders, cones, rank deficiencies, projective vertices at infinity, and arbitrary approaches to them.

B. If ||S||_F=1, σ=min_i |eigenvalue_i(S)|>0 and S does not have signature (d,1) or (1,d) (the positive-curvature-compatible indefinite signatures), then for t≤cσ,

    μ{|X_pᵀ S X_p|≤t} ≤ C σ^(-3/2) sqrt(t).              (2)

This covers definite forms too (where the sublevel is empty for t<σ).

Combining with c4_quantitative_approx_quadric_inverse_final: let β be the mass of pairs with affine conormal defect |H|≤ε, k=d+1, and let B be the exponent of that theorem. If

    ε ≤ c β^(B+32k),

then its recovered symmetric normalized polynomial can be taken G(X)=Xᵀ S X of Frobenius-normalized S, with compatible signature up to sign, minimum absolute eigenvalue σ≥c β^(10k), and actual nondegenerate affine quadric C={G=0}. There is a subset W of Σ of μ mass≥cβ^k with one-sided distance to C at most

    dist(p,C) ≤ C ε β^(−B−10k)  for every p∈W.            (3)

There is a further subset W' of comparable positive mass where at a nearby actual quadric point q the UNORIENTED tangent hyperplanes satisfy angular difference at most

    C sqrt(ε) β^(−B/2−(21/2)k)                         (4)

after possibly reducing the smallness constant. The normalized-to-det−1 compatible quadric form also has |G_normalized(X_p)|≤C ε β^(−B−10k) on W. Thus the earlier quantitative inverse can give genuine nondegenerate positive-curvature-compatible quadric, with determinant ≥cβ^(10k²) before normalization and quantitative one-sided position/first-tangent approximation. Still NO global Hausdorff, second derivative or high-dimensional palette theorem is asserted. The exponents are deliberately not optimized.

## 1. Uniform slab bound for lifted supporting covectors (projective tangent incidences)

Let n_out be the outward unit normal and define the lifted support covector

    ℓ_p=(n_out(p), −n_out(p)·p).

It annihilates X_p and every lifted tangent vector (v,0). We claim uniformly over all Z=(z,z₀) of norm one in R^(d+1),

    μ{p: |ℓ_p·Z|≤τ} ≤ C sqrt(τ).                         (5)

Parametrize by the exterior Gauss normal u∈S^(d−1), inverse Gauss map x(u), and support function a(u)=u·x(u). As in the previous inverse theorem, the inverse Gauss map is C¹ with positive definite tangent derivative bounded above and below, and μ has bounded density in normal coordinates. The support function is C², with ∇_S a=x−a u (u·Dx=0), so the tangent differential satisfies

    D x = Hess_S a + a I,

positive definite with uniform minimum c₀>0. In particular on any unit-speed great circle u(θ), the support function restricted there has a''(θ)+a(θ)≥c₀. The lift expression is φ(u)=u·z−z₀ a(u). Reversing Z leaves its absolute values, so assume z₀≥0.

If z₀ is smaller than a sufficiently small fixed constant, then |z|≥c and use polar meridians with axis z/|z|. On |φ|≤τ, |cosθ|≤(τ+z₀||a||_∞)/|z|≤1/2 for small τ. On this entire central polar band, φ'(θ)=−|z| sinθ−z₀ a'(θ) is bounded above by a negative fixed constant because a' is uniformly bounded and z₀ tiny. Its sublevel length on a meridian is O(τ). Polar density is bounded by 1 (d=2 has two unweighted meridians), giving O(τ), stronger than (5).

If z₀ bounded below by that fixed positive constant, fix any great circle and restrict φ to it. The level equations φ=±τ are the tangent support equations for the planar point obtained by projecting z/z₀ to the circle's plane, with planar support functions a±τ/z₀ on that great circle. These are genuine strictly convex planar support functions for τ small: their a''+a values stay ≥c₀/2. To see the support assertion directly, for any C² periodic b(θ) with b''+b>0 the curve r(θ)=b u+b' u' has derivative (b+b'')u', and for each fixed u(θ₀) its projection has unique maximum at θ₀ by the sign of u'(θ)·u(θ₀). The convex hull therefore has support b and a strictly curved boundary. The directions of supporting lines through a fixed planar point number at most two (outside the body two, boundary uniquely tangent, inside none). Hence each of φ=±τ occurs at at most two directions around the circle. On a meridian interval the sublevel |φ|≤τ has at most a fixed number of connected intervals, including truncated endpoints. On every interior portion of each such interval,

    φ''+φ=−z₀(a''+a)≤−c

because the linear term z·u has zero second derivative plus itself along the great circle. For τ small, φ''≤−c/2 on the sublevel interval, so its length is O(√τ) by the strong concavity midpoint bound (all endpoint/midpoint values have magnitude ≤τ). Isolated points or open endpoints do not change measure. Summing the fixed number gives O(√τ) meridian length. Integrate over spherical meridians (bounded polar density), yielding (5). This proof is uniform over any finite or infinite projective center Z, with no smoothness of curvature derivatives required.

## 2. Central projection from a kernel point and exact Jacobian

Let det S=0, ||S||_F=1, choose unit kernel vector Z. Orthogonally project homogeneous X_p to the d-dimensional Z^⊥ space,

    Y_p=P_(Z^⊥) X_p,      y_p=Y_p/||Y_p||.

Remove the exceptional set |ℓ_p·Z|≤τ of measure O(√τ). On the rest |Y_p|≥cτ: write X_p=Y_p+a Z. Since ℓ_p(X_p)=0, |a| |ℓ_p(Z)|=|ℓ_p(Y_p)|≤C |Y_p|, and if |Y_p|<1/2 then |a| is bounded below because ||X_p||≥1. If |Y_p|≥1/2 the claimed bound is immediate. Also ||Y_p||≤C uniformly.

For the projection p↦ y_p to the unit (d−1)-sphere in Z^⊥, its surface Jacobian is exactly

    J(p) = |ℓ_p·Z| / ||Y_p||^d.                          (6)

Indeed choose an orthonormal physical tangent basis v₁,...,v_(d−1), lifted V_i=(v_i,0). The derivative of normalized Y in direction v_i is (P V_i−y(y·P V_i))/||Y||. Its Jacobian is the volume of these derivative columns with the unit y column in Z^⊥; removing parallel-to-y terms and rescaling gives |det_(Z^⊥)(P V_i,Y)|/||Y||^d. Add the unit Z column to identify this determinant with |det(V_i,X,Z)|. In coordinates of the physical tangent basis and unit normal, deleting the first d−1 tangent columns leaves the 2×2 block with columns (n·p,1),(n·z,z₀), whose determinant magnitude is |n·z−z₀ n·p|=|ℓ_p·Z|. This proves (6).

The retained set thus has J(p)≥cτ. Projection multiplicity is at most two: fixed y implies X_p in span(Z,y) with last coordinate one, hence physical p lies on an affine line (or empty intersection). A straight line meets the boundary of a strictly convex body at at most two points. This also covers a projective center Z at infinity (parallel projection), and a kernel point coinciding with a surface point is removed by (5). The ordinary area change of variables, or local inverse-function chart change and multiplicity bound, therefore gives for any spherical measurable subset B,

    μ{p retained : y_p∈B} ≤ C τ^-1 area(B).                (7)

All estimates are independent of the particular kernel direction or matrix S.

## 3. Spherical quadratic sublevel on the projected sphere

Because SZ=0 and S symmetric, its restriction to Z^⊥ has Frobenius norm 1. Also

    X_pᵀ S X_p = Y_pᵀ S Y_p = ||Y_p||² y_pᵀ S y_p.

The following elementary bound holds for any real symmetric form R of Frobenius norm 1 in R^d, d≥2:

    sphere area{|yᵀR y|≤s} ≤ C_d sqrt(s).                 (8)

Choose an eigenvalue of magnitude≥1/√d and flip sign if needed so it is λ>0. Write y=(v, sqrt(1−v²)w) in its eigenbasis. The value is λ v²+(1−v²) a(w), with |a|≤1. If |λ−a|<λ/2 then a≥λ/2 and all values≥λ/2, giving no sublevel for small s. Otherwise the bound on value restricts v² to an interval of length O(s), hence v to intervals of total length O(√s). The marginal coordinate density on S^(d−1) is proportional to (1−v²)^((d−3)/2), bounded for d≥3. For d=2 it is singular near ±1, but the sublevel there cannot approach these endpoints because λ≥1/√d and the value remains ≥λ/2 when 1−v² is sufficiently small (use a≥−1). Thus density is bounded on its possible v set also in that case. Integrating over w proves (8), with trivial extension for large s.

On the retained surface set, |XᵀS X|≤t implies |yᵀS y|≤C t/τ², by |Y|≥cτ. Combine (5),(7),(8):

    μ{|XᵀS X|≤t}
       ≤ C [sqrt(τ) + τ^-1 sqrt(t/τ²)]
       = C [sqrt(τ) + sqrt(t) τ^-2].

Take τ=t^(1/5) to get exactly (1). No determinant of the restriction to Z^⊥ was required, so greater rank degeneracy is included as well.

## 4. Wrong-signature quadratics have uniformly small sublevels when well-conditioned

Let ||S||_F=1, min absolute eigenvalue σ>0. In coordinates g(p)=X_pᵀ S X_p, suppose p satisfies |g(p)|≤t≤cσ. Since ||S X_p||≥σ||X_p||≥σ and the last component satisfies (S X)_last=g(p)−p·(S X)_first, its first d components have norm≥c'σ for small t, i.e. |∇g(p)|≥c''σ. All physical gradients and Hessians of such norm1 quadratics on the compact body neighborhood are uniformly bounded.

Use a uniform local tangent chart at p of the form x(u)=p+u+ f_p(u)n_p with inward unit normal, u in tangent space, f_p(0)=0, ∇f_p(0)=0 and Hess f_p uniformly positive definite and bounded on a fixed small chart radius. Such charts follow by positive minimum curvature, bounded curvature, compact regular C² embedding; shrink the uniform radius to bound slopes. We show in a parameter ball of radius c₁σ about every sublevel p either a first directional derivative or a second directional derivative of g∘x is uniformly bounded from zero by c₂σ with fixed sign.

Case 1: tangential component of ∇g(p) has magnitude≥κ₀ σ for a small fixed κ₀>0. In its tangent direction v, the first derivative at center has this magnitude, and second derivatives of the composed function are uniformly bounded. Hence at all chart points of radius c₁σ with c₁ small, its first derivative remains ≥c₂σ of that sign.

Case 2: the tangential component magnitude is <κ₀ σ. Then normal coefficient β=∇g(p)·n_p has magnitude≥cσ. Translate/rotate the homogeneous quadratic to this chart frame at p. This congruence has uniformly bounded condition number, so the transformed homogeneous matrix has eigenvalues in magnitude bounded below by cσ. Its tangent block is Q_T, and its last row/column comprise the tangential linear coefficients (<κ₀ σ), normal linear coefficient β/2, and constant g(p). Set the tiny tangential linear entries and constant to zero. For sufficiently small fixed κ₀ and t/σ this is an operator perturbation less than half the minimum absolute transformed eigenvalue, so inertia is unchanged and the resulting matrix is invertible. It now has the block form

    [ Q_T    w     0
      wᵀ     a     β/2
       0     β/2   0 ].

As before Q_T is invertible by determinant expansion, and inertia consists of that of Q_T plus one positive and one negative. If original S was positive or negative definite, no such small-value p exists (|g|≥σ||X||²). Every other WRONG-SIGNATURE S (neither (d,1) nor (1,d)) forces Q_T indefinite by the inertia identity. For d=2 there is no such remaining indefinite signature; fine. Thus choose unit tangent v with sign(β) Q(v,v)≥0. We do not need a uniform positive magnitude for this quadratic evaluation.

Along direction v in the graph chart,

    ∂²_v(g∘x)
      = 2 Q(v+f_v n_p, v+f_v n_p) + (∇g(x)·n_p) f_vv.

For |u|≤c₁σ, f_v=O(c₁σ), and ∇g(x)·n_p differs from β by O(c₁σ). The second term retains sign β with magnitude ≥c'σ by the uniform positive Hessian f_vv; the first term differs from 2Q(v,v) (same sign or zero) by O(c₁σ). Choose c₁ small, obtaining the asserted signed lower bound on the second derivative throughout the chart parameter ball. Importantly this argument requires only the Hessian sign/lower bound for f_p, not a rate of continuity of its second derivative.

Cover the sublevel set by charts of radius ≍σ centered at its points: a maximal separated sublevel collection has O(σ^(-m)) centers, m=d−1, by standard area packing (local small surface balls have upper/lower measure proportional to radius^m). Choose the separation radius small enough that the covering balls sit inside the derivative neighborhoods just obtained. In a chart, slice along its selected v direction. Each line section of the parameter ball is an interval, and the portion where |g∘x|≤t has length O(t/σ) by first derivative or O(sqrt(t/σ)) by second derivative (sign persists, at most two sublevel intervals for a strongly convex/concave scalar function). For t≤cσ both estimates are at most C sqrt(t/σ). Integrate over the transverse tangent parameter region volume O(σ^(m−1)) and use bounded surface density/Jacobian. Summing O(σ^-m) charts yields

    C σ^-1 sqrt(t/σ)= C σ^-3/2 sqrt(t),

exactly (2). This is uniform over all wrong-signature norm-one forms with the indicated σ, retaining C² regularity.

## 5. Upgrade the approximate inverse to nondegenerate compatible signature

The previous inverse yields W of μ mass≥cβ^k and Frobenius norm1 symmetric S with |X_pᵀ S X_p|≤t=C ε β^-B on W. Let σ be the smallest absolute eigenvalue (possibly zero).

If σ is small (≤1/2), choose a unit eigenvector for such eigenvalue λ, remove it from the homogeneous matrix and renormalize:

    S'=(S−λ v vᵀ)/||S−λ v vᵀ||_F.

Then S' is singular with norm 1, its denominator sqrt(1−σ²) bounded below, and for every p∈W,

    |X_pᵀ S' X_p| ≤ C(t+σ)

because X is bounded. Apply (1):

    c β^k ≤ μ(W) ≤ C (t+σ)^(1/10),

so σ≥c' β^(10k)−C't. If σ already >1/2 the conclusion is immediate after reducing c'. In particular for t≤c'' β^(10k) we have σ≥c''' β^(10k) and |det S|≥σ^k≥c β^(10k²). This eliminates homogeneous degeneracy with explicit polynomial margin. The broader assumed ε≤cβ^(B+32k) ensures the needed t smallness.

If S were wrong signature, (2) would yield

    c β^k ≤ C σ^-3/2 sqrt(t)
           ≤ C β^(-15k) sqrt(t),

which is impossible for t sufficiently small ≤c β^(32k). This is precisely ensured by the assumed ε threshold. Hence signature is (d,1) or (1,d). Reverse sign if needed to make it (d,1). Rescale S positively to make homogeneous determinant −1; factor |det S|^-1/k≤σ^-1≤Cβ^-10k, so the canonical polynomial has level bound t/σ≤C ε β^(-B−10k). Its zero set in affine space is a nondegenerate compatible quadric (not a claim every component is compact).

## 6. One-sided distance and tangent hyperplane approximation on a large subset

For the Frobenius norm1 polynomial g and p∈W, |g(p)|≤t. Since |g(p)|≪σ and S nondegenerate, the same argument as §4 gives |∇g(p)|≥cσ. Its ambient Hessian has uniformly bounded norm (indeed Q-block of norm1 S), hence along the unit gradient direction through p its derivative retains magnitude≥cσ/2 within distance c'σ. If t≪σ², move along this line on the sign-decreasing side for distance C t/σ. The value must pass through zero by mean value and continuity. (If already zero take q=p.) Our smallness ensures t≪σ² since t≲β^(32k), σ²≥cβ^(20k). The reached point q lies on the true quadric with

    ||p−q||≤C t/σ ≤ C ε β^(-B−10k),

and ∇g(q) still has magnitude≥cσ (gradient change O(t/σ)). This establishes (3), a one-sided distance statement on W.

For tangent approximation discard points of W at which the tangential projection of ∇g(p) onto T_p Σ has magnitude≥a, taking

    a=C₀ sqrt(t/β^k)

for sufficiently large fixed C₀. A uniform measure bound for such points is

    μ{|g|≤t, |∇_Σ g|≥a} ≤ C t/a².

To prove it, use tangent graph at each such center p with unit direction of the tangential gradient; composition's derivatives bounded so its first directional derivative keeps magnitude≥a/2 and sign on a local ball of radius c a. Cover these points by O(a^-m) such patches (as in §4), slice interval length O(t/a) along v with transverse volume O(a^(m−1)), and multiply. All constants uniform, valid for a small positive; large a can be handled trivially or via fixed radius, but ours is small by t≲β^(32k). This bound is ≤(c/2)β^k by C₀ choice. Thus retain W' mass≥c'β^k with |∇_Σ g|≤a.

For p∈W', the sine of the angle between ∇g(p) and the surface normal line is at most a/(cσ), since |∇g(p)|≥cσ. At its nearby quadric point q from above, ∇g changes by at most C t/σ; the corresponding unoriented normalized gradient line angle changes by at most C t/σ². Therefore the tangent hyperplane angle bound is

    C[a/σ + t/σ²]
      ≤ C [sqrt(t) β^(-k/2−10k) + t β^(-20k)]
      ≤ C sqrt(ε) β^(-B/2−(21/2)k)

under t≤cβ^(32k) (the second term is dominated by the first because sqrt(t)≤c β^(16k)). Angles can equivalently be bounded by operator distance between the orthogonal rank-one normal projections; ours is small in the stated regime. We make no claim about oriented normal equality, global approximation or second-order jets. This proves (4) on the retained positive-measure subset.

Thus approximate conormal rank defects force an actual nearby nondegenerate compatible quadric with polynomial conditioning and quantitative one-sided position/tangent proximity, not just some arbitrarily degenerate quadratic polynomial that happens to have small values on the stock.

Dependencies: c4_quantitative_approx_quadric_inverse_final/proof.md (initial approximate-fit subset and exponent B); c4_symplectic_graphon_quadric_atomicity_final/proof.md (exact normalized quadric context). The uniform lifted tangent slab, central projection tube bound, wrong-signature derivative exclusion, determinant conditioning and local distance/tangent conclusions are proved here.
