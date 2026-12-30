# Stacked joint lattice metric transport: a spectral physical residual load and tight slack budget

NAV/C7 bridge, 2026-12-27. Strengthens the preceding robust joint-affine-envelope integer-profile transport. The previous rowwise triangle bound is valid but may scale badly for a large joint block: a positive slack of order N can be charged by coefficients of order sqrt(N), giving only a sublinear physical defect lower. Here stack the measured joint metric shifts and use their ACTUAL PSD operator on physical and inherited chart residuals. This can certify a linear legal parity gap with bounded measured squared load, even for one large joint block. No generic operator bound or target-solving claim.

## 1. Actual adjusted cosets and stacked shifts

Use precisely the actual setup of the preceding NAV-C7 robust transport theorem. X=(x,auxiliary quotients if any) is a chosen ambient integer representative of ANY physical binary word, C X=d the current actual necessary affine/congruence chart, and r=CX-d its true residual vector, including physical row residual e=A x-1 and inherited exact-only chart residuals. The exact chart has an integer particular a. Each actual dual block Q_B is normalized by the TRUE integer image lattice basis A_B, and the primitive extended kernel gives an actual integer dual extension F_B=Z_B+S_B C. Thus the physical block profile

    p_B = Q_B^T(x-c) = y_B + delta_B,
    y_B = rho_B + A_B Z_B(X-a) in the true exact profile coset,
    delta_B = T_B r,   T_B=A_B S_B.

All these equalities hold for arbitrary X; y_B is explicit adjusted integer profile, not an exact word or a hidden extension.

Let G_B=Q_B^T Q_B positive definite, P_B=Q_B G_B^-1 Q_B^T. Suppose actual verified nonnegative rational block weights lambda_B satisfy the PHYSICAL ambient PSD constraint

    R_0=I-sum_B lambda_B P_B >=0.

Let R(x)=(x-c)^T R_0(x-c). Let each verified true joint affine envelope be p_B^T G_B^-1 p_B >= s_B^T p_B+beta_B on its true coset. Complete the square at h_B=G_B s_B/2, with squared lower radius alpha_B^2=beta_B+s_B^T G_B s_B/4. Assume alpha_B^2>=0; if a verified weak block has alpha_B^2<0, one can strengthen its intercept to -s_B^T G_B s_B/4 for free by the universally nonnegative square. This gives alpha_B^2=0, preserves its slope and projector, and remains valid. Define:

    a_0^2 = sum_B lambda_B alpha_B^2,
    C_s = sum_B lambda_B s_B^T G_B s_B/4.

For a tracked tight block, let I_B(X) be the adjusted actual profile y_B not in the verified exact zero-slack minimizer menu, and gamma_B>0 its guaranteed positive gap (rational denominator gap as in the mother theorem). Let

    T_bad(X) = sum_(tracked B) lambda_B gamma_B I_B(X).

Untracked blocks have no extra penalty. The actual exact-coset inequalities yield

    sum_B lambda_B ||y_B-h_B||_{G_B^-1}^2 >= a_0^2+T_bad(X).

To compare with actual physical profiles, consider the weighted orthogonal direct sum of the block metric spaces. Write Y for the tuple y_B-h_B in this weighted norm, P for p_B-h_B, and Delta for the tuple delta_B. Thus P=Y+Delta. Crucially,

    ||Delta||^2 = r^T M r,
    M = sum_B lambda_B T_B^T G_B^-1 T_B >=0,

an actual rational PSD matrix on the chart residual coordinates. This is not a sum of worst-case per-row absolute values; it preserves the cross-row geometry of all measured simultaneous shifts. The direct-sum norm triangle inequality gives

    sqrt(a_0^2+T_bad(X)) <= ||Y|| <= ||P||+sqrt(r^T M r).

No requirement that the block residual directions be mutually orthogonal in physical space beyond the already checked PSD resource; the direct sum is a proof metric using actual measured block weights.

## 2. Exact actual upper bound on the other side, including slope drift

Let v=sum_B lambda_B Q_B s_B. As in the mother theorem, require its extended physical vector to annihilate the current homogeneous chart kernel (including the case v=0), or separately account for a certified actual slope lower. For the constant-on-chart case compute rational mu with v_ext=C^T mu. Set v_0=v^T(a_x-c), so v^T(x-c)=v_0+mu^T r on ANY X. Define

    L=sum_B lambda_B beta_B+v_0,
    E_*=2N/9,
    b_0^2=E_*-v_0+C_s.

Then a_0^2-b_0^2=L-E_*. The actual physical PSD resource and completed squares give the identity

    ||P||^2 = E(x)-R(x)-v_0-mu^T r+C_s.

Indeed sum lambda p_B^T G_B^-1 p_B=E(x)-R(x), the linear term in the squared shifted profiles is -sum lambda s_B^T p_B=-v^T(x-c), and the remaining square-center constant is C_s. This identity is on actual ambient physical coordinates; no exact chart assumption on x. For legal x, E(x)<=E_*, hence

    ||P||^2 <= b_0^2 - R(x) + |mu^T r|.

The right-hand side must be nonnegative on any actual legal X. Combining Sections 1--2 yields the exact master bound

    sqrt(a_0^2+T_bad(X))
       <= sqrt(b_0^2-R(x)+|mu^T r|) + sqrt(r^T M r).

The notation b_0^2 denotes the rational scalar defined above and may be negative; we handle that case explicitly before using a square root of b_0^2 alone. This master bound also applies directly with any verified nonlinear physical load estimates, not only the linear-in-D specialization below.

## 3. Measured physical squared load and slope load

For actual legal native binary x, physical row counts q_i give e_r in {-1,0,1,2}, |e_r|<=2, and

    q_2+2q_3 <= q_0,
    D=q_0+q_2,
    Q_bad=q_0+q_2+q_3 <= (3/2) D,
    ||e||_1=q_0+q_2+2q_3 <=2D,
    ||e||_2^2=q_0+q_2+4q_3 <=3q_0-q_2 <=3D.

The squared estimate uses 4q_3<=2(q_0-q_2), not a false binary/parity residual assumption. All identities are for the same actual legal word. For a nonphysical exact-only chart residual eta_j, choose a certified amplitude M_j giving |eta_j|<=M_j indicator[P_j fails] on the whole domain with the chosen auxiliary quotient coordinates. Thus eta_j^2<=M_j^2 indicator[P_j fails]. Both inequalities are robustly useful. Old necessary pin/congruence predicate loads must be genuinely certified on arbitrary physical words as in the preceding theorem; mere existence-safe pinning is insufficient.

One direct mechanical certificate of a squared total load is a rational diagonal majorant

    M <= diag(theta_ell),  theta_ell>=0  (PSD order),

verified by exact rational PSD calculation, or a uniform spectral majorant M<=sigma^2 I. The resulting bound is r^T M r<=sum theta_ell r_ell^2. For the physical residual coordinates this is <=3 theta_phys,max D. For the nonphysical coordinates use the prior actual physical-owner load certificate with weights theta_j M_j^2 on those predicate failures. If it returns physical owner coefficients C_e^(sq) in the inequality

    sum_nonphysical theta_j M_j^2 indicator[P_j fails]
         <= sum_physical C_e^(sq) indicator[e_e !=0],

then their contribution is <= (3/2) C_sq,max D. Therefore one verified choice is

    tau = 3 theta_phys,max + (3/2) C_sq,max,
    r^T M r <= tau D.

If no nonphysical rows omit their term. This is a conservative combination; other exact diagonal, grouped, or true legal residual tests may supply smaller tau. Optimizing a diagonal PSD majorant or a spectral bound is an actual measured numerical/resource problem, not a generic norm guarantee. The entries T_B are the certified integer-dual lifts, whose choice changes M; optimizing among valid lifts is not assumed easy.

Likewise route the nonphysical linear residuals with weights |mu_j| M_j. With a certified physical failure load C_e^(lin) for these,

    |mu^T r| <= sum_phys |mu_e| |e_e| + sum_phys C_e^(lin) indicator[e_e!=0]
              <= kappa D,

    kappa = 2 max_phys |mu_e| + (3/2) max_e C_e^(lin).

A zero/canceling combined slope can have kappa=0. Again actual direct row loads and grouped proof charges can give a sharper certificate. Physical owner summation counts each failed physical row once with its total coefficient. The two transported quantities are different: squared metric shift r^T M r and signed slope drift |mu^T r|; no cancellation of arbitrary signs is presumed. The PSD operator and charge facts are all verified on actual original rows/constraints.

## 4. Strict affine frame gives a spectral legal parity gap

Assume L>E_* and the measured bounds |mu^T r|<=kappa D and r^T M r<=tau D above hold for every actual legal word. Discard the nonnegative R and T_bad terms from the master inequality to get

    a_0 <= sqrt(b_0^2+kappa D)+sqrt(tau D).

If b_0^2>=0, put b_0=sqrt(b_0^2). Then a_0>b_0, since a_0^2-b_0^2=L-E_*>0. Using sqrt(b_0^2+kappa D)<=b_0+sqrt(kappa D),

    D >= (a_0-b_0)^2 / (sqrt(kappa)+sqrt(tau))^2,

provided the denominator is positive. If it is zero and a_0>b_0, the verified hypotheses would exclude every legal word. The all-zero word is legal in the ordinary full domain, so such a conclusion would signal inconsistent supplied hypotheses there. The stronger unsquared implicit inequality may be solved directly for D instead of this convenient bound. The radius difference is also

    a_0-b_0=(L-E_*)/(a_0+b_0),

when a_0+b_0>0. All rational inputs and nonnegative radicals can be compared exactly (or certified one-sided rational lower/upper approximations used for a fully rational lower bound).

If b_0^2<0, do NOT take its isolated square root. Actual nonnegativity of ||P||^2 requires kappa D>=-b_0^2 (or if kappa=0 no legal candidate can satisfy the verified premises). Also sqrt(b_0^2+kappa D)<=sqrt(kappa D) on its actual nonnegative domain, so if the denominator is positive,

    D >= a_0^2 / (sqrt(kappa)+sqrt(tau))^2,

in addition to D>=-b_0^2/kappa for kappa>0. If the denominator is zero the negative b_0^2 already excludes a legal candidate. These bounds cover the negative-slope-center scalar without invalid radicals.

In particular, in the normal b_0^2>=0 case, if an actual acquired frame has strict L-E_*=Omega(N), a_0+b_0=O(sqrt(N)), and the measured kappa,tau are bounded constants, then the displayed lower is Omega(N): a true fixed positive legal parity defect fraction. The original linear triangle-load theorem can be much weaker for a large block, since its per-row coefficient scales as 2 sqrt(alpha_B^2)||T_{B,e}||. The present squared operator estimate avoids paying that radius separately for every failed row. The bounded operator/pin loads and radius scaling are additional verified premises, NOT consequences of large rank or of existence of an exact lattice certificate.

## 5. Tight frame gives a quantitative common slack budget

If L=E_*, then a_0^2=b_0^2>=0. Keep the nonnegative PSD residual and actual profile nonminimizer events in the master inequality. With the same measured loads it gives

    sqrt(a_0^2+T_bad(X)) <= sqrt(a_0^2-R(x)+kappa D)+sqrt(tau D).

Square both nonnegative actual sides; the first radicand is nonnegative for any actual legal X. Rearrange and use R>=0:

    R(x)+T_bad(X)
      <= (kappa+tau)D + 2 sqrt(tau D (a_0^2-R(x)+kappa D))
      <= (kappa+tau)D + 2 sqrt(tau D (a_0^2+kappa D))
      <= 2 a_0 sqrt(tau D) + (sqrt(kappa)+sqrt(tau))^2 D.

At D=0 all positive tracked nonminimizer events vanish and R=0. As in the preceding theorem, verified necessary predicates of the ACTUAL tight minimizer menu must then hold on their adjusted profile y_B(X), and affine equations deduced from R_0(x-c)=0 hold exactly. The displayed budget is a joint charge for all such groups on near words, not a separate row payment per inferred pin. For a rational PSD residual term, a positive value has an explicit denominator gap on the binary physical domain, so all its derived affine equations share that group charge coefficient. Later weighted residuals of newly derived pins may be routed by their certified group amplitudes/charge weights, as before.

This bound is no longer in general linear in D (the sqrt term is genuine). If it is used in later stages, do NOT silently treat it as a bounded linear load. One can carry exact nondecreasing upper functions of D instead. Suppose from previous stages one can verify on all legal words

    |mu^T r| <= K(D),       r^T M r <= T(D),

where K,T are explicitly known nonnegative nondecreasing functions, formed by positive weighted routing of the earlier physical or tight group bounds (squared pin amplitudes for T). Then for strict lower simply check

    a_0 <= sqrt(b_0^2+K(D))+sqrt(T(D))

with the radicand feasibility condition. If for some threshold d the verified right side is strictly less than a_0 (or its radicand remains negative), no legal word with D<=d exists. For a tight frame, the identical square argument yields

    R(x)+T_bad(X) <= K(D)+T(D)+2 sqrt(T(D)(a_0^2+K(D))).

These are valid physical budget functions that can be propagated with the already established nonnegative routing rules. Repeated square-root budget propagation may degrade quantitative constants or powers; no generic preservation of a linear load through arbitrarily many exact-only chart refinements is claimed.

## 6. Scope

This combines actual dual-envelope geometry, exact ambient profile transport, measured PSD control of combined residual shifts, and original physical-row support/load certificates. It improves the earlier triangle-based robust transport when the measured operator is favorable. It does not give such a favorable operator for every instance, does not assume prior canonical pins on arbitrary near words, and does not infer a fixed gap merely from a large exact lattice slack with no quantitative lift bound. No new actual E7 or hard-stock run; the strict gap and tighter load are conditional general mathematical statements. No universal NP inclusion.
