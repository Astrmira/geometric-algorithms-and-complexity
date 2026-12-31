# Quantitative inverse to approximate symplectic orthogonality: large defect mass forces an approximate quadric sheet

## Results

This is a quantitative inverse companion to c4_symplectic_graphon_quadric_atomicity_final/proof.md. It concerns the affine conormal pair invariant (not yet a high-dimensional physical palette rate).

Let Σ be a fixed C² compact strictly positively curved convex hypersurface in R^d, d≥2, as in the exact theorem, and μ comparable to surface area. Put k=d+1, m=d−1,

    X_p=(p,1),
    N_p=K(p)^(-1/(d+1)) n_p (inward affine conormal),
    G_p=(N_p,−p·N_p),
    H(p,q)=G_p·X_q−G_q·X_p=(q−p)·(N_p+N_q).

There are finite constants C,c>0 and a dimension-dependent exponent B (given explicitly below) such that if ε>0 and

    β=(μ×μ){(p,q): |H(p,q)|≤ε} >0,

then there is a subset W⊂Σ of mass ≥c β^k and a nonzero symmetric homogeneous (d+1)×(d+1) matrix S of Frobenius norm one satisfying

    |X_pᵀ S X_p| ≤ C ε β^(−B)  for EVERY p∈W.             (1)

For ε below a corresponding β-power threshold this follows from one recovered matrix A that additionally approximates the conormal lift on W with error C ε β^(-b), and whose symmetric part is bounded below in norm by c β^(2k/m). More precisely one may take

    γ = min(1,(d−1)/2),    b = 2k²/γ,
    B = b + 2k/m,

up to changing constants. These exponents are deliberately nonoptimized. We do **not** claim the recovered approximate quadratic is uniformly nondegenerate or that Σ is close in C¹ norm to its zero set: (1) is an approximate quadratic level-set concentration, not by itself geometric Hausdorff distance or a palette bound. In the exact ε=0 setting the earlier theorem yields genuine nondegenerate quadric atoms.

There is also a general abstract component: any bounded measurable X,G into R^k with the uniform linear hyperplane anti-concentration Pr(|a·X|≤t)≤C t^γ for unit a admits a linear fit A on mass cβ^k with error C ε β^(-2k²/γ) when β is the approximate symplectic-orthogonality mass. No convexity needed for that first step. The convex conormal geometry ensures a nontrivial symmetric part and hence (1).

## 1. Abstract approximate-graphon linear-fit inverse

Let f(x,y)=1_|G_x·X_y−G_y·X_x|≤ε, so ∫ f=β. Draw k independent anchor candidates x₁,...,x_k and write W(anchor tuple)={y:f(x_i,y)=1 for all i}. The K_(k,2) Jensen bound (same elementary complete-bipartite density argument as before) gives

    E_(anchors) μ(W)^2
      = ∫_(y,y') [∫_x f(x,y) f(x,y') dμ(x)]^k
      ≥ β^(2k).

Hence one can choose anchors with positive common-neighbor mass, and we also ensure they are uniformly well-conditioned. If τ>0 is small, the probability their row matrix of X coordinates has determinant magnitude <τ^k is at most C k τ^γ. Indeed Gram–Schmidt expresses determinant magnitude as the product of distances of successive X_i to the span of previous X's. If each is ≥τ then the determinant is ≥τ^k. Conditional on previous anchors, their span up through step k has dimension ≤k−1; some unit perpendicular a exists, and the event dist(X_i,span)<τ is contained in |a·X_i|<τ. Uniform anti-concentration bounds each failure by C τ^γ. This reasoning uses only conditioning on a deterministic preceding span, not a measurable global normal-vector choice. Union bound over i proves the claim.

Choose

    τ=c₀ β^(2k/γ)

with c₀ small so this bad-anchor probability is ≤β^(2k)/2. Since μ(W)^2≤1, the integral of μ(W)^2 over good tuples is ≥β^(2k)/2. Thus a good tuple has μ(W)≥c β^k and determinant≥τ^k≥c β^(2k²/γ). (Take constants slightly smaller than the supremum lower if necessary.) This selection is nonconstructive but finite, and no graph-edge independence is assumed.

Define A by the k row equations

    X_(x_i)^T A = G_(x_i)^T.

The row matrix B of X_i is invertible. For every y in their common near-neighbor W,

    |X_(x_i)·(G_y−A X_y)| ≤ ε

by the approximate pair condition. Bounded X coordinates imply a uniform bound C on all adjugate entries of B, so its inverse norm is at most C/|det B|. Thus over the whole W,

    ||G_y−A X_y|| ≤ C ε β^(−b),   b=2k²/γ.              (2)

If G bounded, the same matrix inverse gives ||A||≤C β^(-b). This proves the abstract fit theorem. It is independent of any exact atomic decomposition, valid even when the relation has no exact edges at all. Constants depend on k, coordinate bounds and hyperplane anti-concentration constants. β=0 is excluded only because there is then no positive common-neighbor mass to guarantee.

## 2. Uniform linear hyperplane anti-concentration for a convex curved hypersurface

For Σ as stated, let the exterior Gauss map be ν_out(p)∈S^(d−1). It is a C¹ diffeomorphism: each external direction has a unique supporting point by strict convexity, local derivative is the positive definite shape operator and is invertible by positive principal curvatures. Its inverse x(u) has tangent derivative D x on u^⊥ positive definite with eigenvalues reciprocal principal curvatures, uniformly upper and lower bounded by compactness. Thus pushforward surface area to unit normals has density bounded above/below, and so does our comparable μ.

For any fixed unit physical vector a∈S^(d−1), write spherical meridians

    u(θ)=cos θ a+sin θ z,  0≤θ≤π, z∈S^(d−2)⊂a^⊥.

Their height function f_z(θ)=a·x(u(θ)) has derivative

    f_z'(θ)=a·D x(u) u'
           =−sin θ (u'·D x(u)u'),

since the projection of a onto u^⊥ equals −sinθ u'. Thus f_z strictly decreases away from the poles and |f_z'|≥c sinθ uniformly. A physical slab {|a·p−b|≤t} restricts each meridian to an interval I (possibly empty), with ∫_I sinθ dθ≤C t. In dimension d≥3, spherical polar density is sin^(d−2)θ≤sinθ, so the meridian's spherical surface area contribution is ≤C t. For d=2 the meridian measure is ordinary θ length and S^0 has two elements. An interval of length ℓ⊂[0,π] has ∫ sinθ dθ≥1−cosℓ≥c ℓ² (minimum at one endpoint, by unimodality), so ℓ≤C sqrt t. Integrating in z proves

    sup_(a unit, b real) μ{|a·p−b|≤t} ≤ C t^γ,
    γ=min(1,(d−1)/2).                                   (3)

All bounds are uniform in slab height and orientation. The continuity of D x (C¹ inverse) is sufficient; no derivative of curvature is used.

This implies the same normalized homogeneous-covector bound for X=(p,1) and unit (ell=(v,c)) in R^(d+1). Since physical p uniformly bounded, if |v| is below a sufficiently small fixed positive constant, |c| is near 1 and no point satisfies |ell·X|≤t for small t; otherwise divide by |v| to compare with (3). Extend constants to larger t trivially. Thus the abstract inverse applies with k=d+1 and this γ.

## 3. Convex support gaps bound the symmetric part away from zero

Apply §1 to the conormal lift. It supplies W of mass≥cβ^k and A with uniform error ε'≤C ε β^(-b), b=2k²/γ. Since X_p·G_p=0 exactly, the symmetric part S₀=(A+Aᵀ)/2 obeys

    |X_pᵀ S₀ X_p| ≤ ||X_p|| ε' ≤ C ε'  for p∈W.         (4)

We now show its norm has positive inverse-power lower unless ε is already too large for an interesting approximation.

Two elementary compact positive-curvature bounds:
* For all small r>0, μ(Σ∩B(p,r))≤C r^m, uniformly p. This follows from a finite cover by uniformly regular local embedded graph charts, or equivalently uniform local projection and compact separation from other portions; enlarge constant for larger r.
* For any p,q∈Σ, ((q−p)·N_p ≥ c ||q−p||²). Near p use a graph over tangent plane with uniformly positive Hessian in inward normal coordinate and arclength/chord comparability. Away from the diagonal strict support separation and compactness give a positive lower ratio. The conormal scaling K^(-1/(d+1)) is bounded above/below, so it does not change the uniform order.

In particular there exist two points p,q in W at Euclidean distance ≥c β^(k/m): take any p in W and a ball of radius a small constant times β^(k/m), whose μ mass is less than half μ(W). For such distinct p,q,

    G_p·X_q + G_q·X_p
       = (q−p)·N_p+(p−q)·N_q
       ≥ c β^(2k/m).

Using (2),

    |2 X_pᵀ S₀ X_q − (G_p·X_q+G_q·X_p)| ≤ C ε'.

Thus if ε≤c₁ β^(b+2k/m), with small enough constant c₁, then

    ||S₀||_F ≥ c β^(2k/m),

because X_p,X_q have uniformly bounded norms. This is a direct robust strict-convexity obstruction to the recovered fit matrix being almost skew-symmetric. It uses no derivative of the conormal and in the exact ε=0 case gives a simpler nonzero-symmetry proof.

Normalize S=S₀/||S₀||_F in this case and combine with (4) to obtain (1) with B=b+2k/m. If ε exceeds the displayed threshold then the asserted bound C ε β^(-B) already exceeds a fixed constant after enlarging C; one may use the constant polynomial represented by the unit last-coordinate homogeneous matrix (|g|=1 across Σ) and W=Σ. Thus (1) is stated for all ε, with substantive content in its small-error regime. One may always retain the approximate-fit A,W from §1, but the nontrivial normalized symmetric-part construction is the small-error case.

## 4. Consequences and limits

Define the quadratic concentration modulus of a fixed hypersurface

    m_quad(t)=sup_(||S||_F=1, S symmetric) μ{|Xᵀ S X|≤t}.

The theorem gives the finite-scale implicit estimate

    c β^k ≤ m_quad(C ε β^(-B)),

so large approximate defect mass cannot occur without a positive-mass approximate quadratic level set, with explicit dimension-power losses. If the surface has no positive-mass zero set of any nonzero normalized quadratic polynomial, then m_quad(t)→0 as t→0: otherwise choose a sequence of normalized symmetric matrices with bounded-below concentration masses and thresholds→0, extract a converging subsequence by compactness, and uniform convergence of their polynomials on compact Σ forces the limiting nonzero polynomial's exact zero set to have positive mass. The earlier exact theorem additionally shows any positive-mass quadratic zero set is necessarily nondegenerate by the positive-curvature second contact argument. Thus for a conic/quadric-atomless surface the inverse relation gives a quantitative link between its approximate-quadric concentration modulus and small-defect mass; it does not produce a universal modulus across all C∞ surfaces (consistent with the near-hyperbola arbitrary-slow construction in the planar case).

For example if a special surface class has m_quad(t)≤C t^a for some a>0 and all unit symmetric forms, then algebra gives β^(k+B a)≤C ε^a and hence β≤C ε^(a/(k+B a)). This is a sufficient route to rank-sublevel rates without explicitly computing high-order derivative orders of the chord determinant.

What is NOT proved: a lower bound on the normalized approximate quadric's homogeneous determinant depending only on β, an approximate affine C¹ fit of the surface itself to that quadric, nor a direct high-dimensional physical palette rate. The estimate (1) is a level-set concentration result and approximate linear-fit information only. The exact ε=0 theorem is stronger in its own regime and identifies nondegenerate quadric atoms of the exact relation.

Dependencies: c4_symplectic_graphon_quadric_atomicity_final/proof.md (exact atomicity, affine conormal lift and contact normalization); c4_atomless_arbitrarily_slow_saving_final/proof.md only for comparison to absence of uniform smooth rate. All quantitative hyperplane, determinant conditioning, approximate fitting and strict convexity estimates above are independently derived here.
