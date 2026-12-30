# Robust transport of joint dual lattice affine envelopes and tight minimizer refinements through actual physical residuals

NAV, 2026-12-27, coordinated with C7. This combines C7's actual joint dual-lattice/Erdahl affine-envelope frame and tight integer refinements with NAV's certificate-carrying physical-owner profile loads. In particular it gives a precise way to retain robust all-word information when a later proof works on an exact-only necessary affine/integral chart. Near words are NEVER assumed to lie in that chart. The resulting physical gap is quantitative and conditional on verified numerical loads, not a generic fixed positive constant. Existence-only canonical pins without robust recourse are explicitly excluded.

## 1. Actual physical problem and current necessary chart

Assume the ordinary native square proper cubic incidence inventory with N physical material bits x in {0,1}^N and N physical rows, every material and row degree three. Write A for its actual integral incidence matrix, e=A x-1 for true integer row residual, W=sum x, and q_i for number of rows with count i. Let D=q_0+q_2 be the actual even-parity defect. Legality means W<=N/3. With physical center c=(1/3)1,

    E(x)=||x-c||^2 = W/3+N/9 <= E_*:=2N/9.

Also sum e=3W-N=-q_0+q_2+2q_3<=0, hence q_2+2q_3<=q_0. Therefore

    ||e||_1 = q_0+q_2+2q_3 <= 2q_0 <= 2D.

These identities hold for arbitrary actual legal binary words, not just odd words or exact affine-chart words. They are the final physical parity conversion.

Suppose exact targets have additional necessary affine equations Hx=h, with actual integer/rational coefficients cleared to integers. We will use their real residual eta=Hx-h on arbitrary binary x, rather than enforce those equations on a near word. A stronger setup allows necessary congruences E_c x=f modulo specified positive moduli M_j: introduce explicit integer quotient coordinates y_j and actual affine equations E_c x-M y=f, where M is the diagonal modulus matrix. For every arbitrary binary x, choose a definite integer vector y (e.g. the canonical quotient giving a balanced remainder), so its residual mu=E_c x-M y-f is zero exactly when the corresponding congruence holds; |mu_j|<=floor(M_j/2) with a fixed tie convention. Every exact target has its actual correct quotient y. More general explicit affine integer coordinate systems may be included only with an actual choice of their auxiliary integer variables and a certified residual bound; no hidden extension is assumed for a near word.

For clarity let X denote the extended vector (x,y), or just x if there are no congruences; C X=d is the whole present actual integral affine system consisting of the physical rows and the additional actual chart constraints. Set r=C X-d, whose physical entries are e and whose other entries are the actual measured pin/congruence residuals. We assume here this chart has an integer particular solution a (not necessarily binary, exact-one, or a target); if none, exact integer infeasibility and its robust physical charge require a separate actual Smith/profile contradiction certificate. Such a certificate is handled by the prior support-load framework; we do not start a dual lattice distance argument with a nonexistent affine lattice.

Let K=ker_Z C and B an integral basis. This lattice is primitive in the ambient integer coordinates: if an integral multiple of an integer vector belongs to K, the vector itself satisfies the homogeneous integer equations. Its real span is ker_R C (rational equations). Thus the current affine integer chart is exactly a+B Z^d_K, with extra congruence coordinates retained when needed. No assumption that its projection to the physical coordinates is primitive. This distinction is important for congruence refinements.

## 2. Actual integer-dual extension, proper joint profile lattice, and robust translated coset

Take any true joint dual block as in C7's existing frame. Let Q have t linearly independent rational columns in the original physical Euclidean space. Its true joint physical profile is p(X)=Q^T(x-c). Extend Q by zero on all auxiliary quotient coordinates, denoting it Q_ext. Assume Q_ext^T B is integral and its integer image has full rank t in Z^t, as required by the actual full-rank joint profile. Take an exact lattice basis A_B (t by t nonsingular integer) of that actual image, not an invented full integer profile:

    { Q_ext^T B z : z in Z^{d_K} } = A_B Z^t.

The exact profile coset is rho+A_B Z^t, rho=Q^T(a_x-c), where a_x is the physical part of a. These profiles are genuinely attained in the affine integer chart. All constructions may use exact HNF/SNF.

Normalize the dual row map F=A_B^{-1} Q_ext^T. Then F B is an integer matrix. Since K is primitive, extend its basis to a unimodular basis T=[B,D] of all ambient integer coordinates (Smith form supplies such a basis). The matrix

    Z = [F B, 0] T^{-1}

is integral, and agrees with F on K. Hence each row of F-Z annihilates ker_R C and belongs to rowspace C. By exact rational Gaussian solve obtain S with

    F = Z + S C.

This is the actual dual extension to ambient integer forms; no assumption that an arbitrary dual form on a NONprimitive physical projection admits such an extension there. For an equality-only chart the physical kernel itself is primitive and no auxiliary coordinates are needed. With necessary congruences the explicit extended equality system above is what restores primitivity.

Multiplying by A_B yields the exact identity on ANY integer X, including arbitrary near physical words and their chosen congruence quotients:

    p(X) = rho + A_B Z(X-a) + A_B S r
         = y_B(X) + delta_B(X),

where y_B(X)=rho+A_B Z(X-a) is in the TRUE original exact profile coset, and delta_B=A_B S r. It is essential that the adjusted profile y_B is an explicit integer-affine function of ambient integer X, not an unknown closest exact physical word. We do not solve or approximate a global lattice retraction. Profiles use the actual integer image A_B Z^t; neither the full Z^t in an unnormalized chart nor independent unrelated residues are substituted.

Let G=Q^T Q positive definite, P_B=Q G^{-1} Q^T the actual physical orthogonal projector onto the block column span, and write ||u||_B=(u^T G^{-1} u)^{1/2}. For each actual equation/constraint row ell of C let d_{B,ell} be the corresponding column of A_B S. Then

    ||delta_B(X)||_B <= sum_ell ||d_{B,ell}||_B |r_ell|.

Everything on the right is determined by the original chart, exact dual block and its verified integer extension; rational upper bounds on the displayed square roots are obtained exactly. One can seek a lower-load extension by changing the integer ambient extension on a complementary basis or the solution of S C=F-Z, but a single canonical Smith/Gaussian extension suffices for validity. No generic small load of this extension is claimed.

## 3. Transport a genuine joint affine envelope, including nonconstant slopes

A C7 joint certificate supplies an affine lower on the whole TRUE profile coset:

    p^T G^{-1} p >= s_B^T p + beta_B.

Let f_B(p)=p^TG^{-1}p-s_B^Tp-beta_B. It is nonnegative on rho+A_B Z^t. Complete the square with h_B=G s_B/2,

    f_B(p) = ||p-h_B||_B^2 - alpha_B^2,
    alpha_B^2 := beta_B + s_B^T G s_B/4.

The notation alpha_B^2 refers to this rational scalar; it could be negative for a weak verified bound. If it is nonnegative, every exact-coset y has ||y-h_B||_B>=sqrt(alpha_B^2). For arbitrary integer X, y_B is in that exact coset and p=y_B+delta_B. The triangle inequality and the nonnegative part give

    ||p-h_B||_B^2 >= (sqrt(alpha_B^2)-||delta_B||_B)_+^2
                    >= alpha_B^2 - 2 sqrt(alpha_B^2) ||delta_B||_B.

The last inequality holds even when the linear right-hand side is negative, since for t>=a>=0 one has 0>=a^2-2at; for t<a it is direct expansion. Hence

    f_B(p(X)) >= - 2 sqrt(alpha_B^2) ||delta_B(X)||_B.

If alpha_B^2<0, f_B(p)>0 for every real p, so we may simply use zero load and the universally valid f_B>=0. This proof applies to the actual joint profile dimension and metric, not merely to scalar fractional distances. It handles any actual verified affine-envelope intercept, not just the exact closest point intercept. In the constant slope case it is exactly the metric distance-to-lattice Lipschitz lower.

## 4. Tight block refinement retains a robust physical cost if the profile fails its actual minimizer menu

For a block with alpha_B^2>=0 and rational data, the nonnegative exact-coset slack f_B(y) is a rational quadratic polynomial in the integer profile vector k where y=rho+A_B k. Choose any positive integer D_B clearing all its polynomial coefficient denominators. Thus D_B f_B(y) is a nonnegative integer for every such y. Every positive slack is at least gamma_B=1/D_B (or any separately certified stronger uniform positive gap on the excluded profiles). Let

    M_B = { y in rho+A_B Z^t : f_B(y)=0 },
    I_B(X) = indicator[y_B(X) not in M_B].

If M_B is empty, I_B is identically one. If alpha_B^2<0, M_B empty and f_B has a universally positive lower independent of transport; it can be treated as a strict block directly. For alpha_B^2>=0,

    ||y_B-h_B||_B^2 >= alpha_B^2 + gamma_B I_B(X).

Applying the exact same nonnegative-part triangle inequality with the corresponding lower radius gives

    f_B(p(X)) >= gamma_B I_B(X)
                 - 2 sqrt(alpha_B^2+gamma_B) ||delta_B(X)||_B.

The coefficient is a uniform upper radius for the two possible lower radii; we are NOT assuming that the actual displaced integer profile has bounded norm or that the physical near word is in the exact profile coset. Thus any rationally verified tight block supplies a positive, explicit charge for the adjusted profile missing its actual minimizer menu. The gap may be tiny; no uniform lower on gamma_B is inferred.

This transports the ENTIRE actual tight profile predicate into the physical residual accounting, not just a linearized approximation. Any actual affine equation, congruence, adjacent virtual bit relation, or other necessary condition verified on M_B has its violation indicator at most I_B(X), when applied to y_B(X). For example, if the integer affine hull of M_B satisfies J y=k, define the new necessary pin on the actual ambient coordinates by

    J [rho + A_B Z(X-a)] = k.

On the exact current chart this is precisely the usual tight-profile relation on Q^T(x-c). Outside that chart it uses the ADJUSTED integer profile, which is why it has the robust charge. For affine equality pins clear denominators into actual integral affine rows in X. With just physical equality charts these are actual affine equations in x; with explicit congruence quotient variables they are affine equations in the maintained extended coordinates. For a desired congruence refinement, retain its explicit integer quotient/residue definition before the next stage. The finite binary domain and chosen quotient representatives give explicit residual amplitude bounds. No unsupported integer-hull necessary relation is assumed: its local validity on the minimizing menu is a separate true C7 certificate/refinement.

This mechanism also handles a verified finite decomposition of block slack into nonnegative affine squares/adjacent products. If the decomposition is genuinely valid on the actual integer profile, violation of any enforced tight subcondition implies positive block slack. All such derived relations share one block event I_B rather than an artificial separate payment for each.

## 5. Global PSD resource, slope drift, and physical energy load

Take a finite bank of such true blocks with nonnegative rational weights lambda_B whose actual PHYSICAL projectors satisfy

    R_0 := I - sum_B lambda_B P_B >= 0 (PSD).

It suffices to pack inside a verified physical subspace projection, since that is <=I; what is used is the ambient PSD inequality for every physical vector x-c. An inequality valid only on the exact chart tangent without an ambient PSD extension would not justify the following step. Define the physical PSD residual quadratic R(X)=(x-c)^T R_0 (x-c), nonnegative for arbitrary x. Then exactly

    E(x) = R(X) + sum_B lambda_B p_B(X)^T G_B^{-1} p_B(X).

Sum the affine envelopes with actual response transport. Let v=sum_B lambda_B Q_B s_B be the combined physical slope. Assume this slope is constant on the exact current chart, i.e. its extension v_ext=(v,0) annihilates ker_R C, as is mechanically checked; exact cancellation v=0 is a special case. Compute rational mu with v_ext=C^T mu. Thus, on ANY X,

    v^T(x-c) = v^T(a_x-c) + mu^T r.

If instead the frame uses another verified actual global lower on v^T(x-c), one may use that lower and omit this constant-slope premise, but no arbitrary exact-chart linear minimum is silently transferred. The displayed condition covers the true slope-canceling/tight affine frames at issue.

Let L=sum_B lambda_B beta_B + v^T(a_x-c), the exact-chart affine bound intercept including constant slope. For blocks used with tight refinement choose kappa_B to be any rational upper bound on 2 sqrt(alpha_B^2+gamma_B) in Section 4, and otherwise choose kappa_B>=2 sqrt(alpha_B^2) for the Section 3 lower (or zero in its negative case). A strict always-positive block can simply add its known slack separately. Then the exact robust global inequality is

    E(x) >= L + R(X) + sum_(tight tracked B) lambda_B gamma_B I_B(X)
                 - sum_ell omega_ell |r_ell|,

where choose certified nonnegative rational

    omega_ell >= |mu_ell| + sum_B lambda_B kappa_B ||d_{B,ell}||_B.

This follows by actual pointwise block bounds, triangle inequality, exact PSD resource identity, and bounding the signed slope residual -|mu_ell| |r_ell|. Signed constants do not lose validity, nor is the augmented profile shift paid in an artificial owner metric. These are certified actual equation-residual coefficients.

## 6. Route all exact-only constraints back to true physical row owners

Write the nonphysical chart residual r_j as eta_j (or a congruence remainder). Let P_j(X) be the actual predicate that this chart constraint is satisfied by the chosen ambient representative. On the legal binary domain there is an explicit amplitude bound

    |eta_j| <= M_j indicator[P_j fails].

For a physical affine row H_j x=h_j one can use |h_j|+sum |H_{j,i}|, or the exact Boolean maximum over its support. For ordinary congruences use the balanced remainder bound; for affine constraints involving earlier quotient coordinates bound their absolute values from the finite binary input and the explicit integer quotient rule. A physical signed pin/alias has a small directly known amplitude. Each old exact-only constraint must have a certified robust charge, such as NAV's earlier profile-dependent physical-owner proof load:

    indicator[P_j fails] <= sum_e ell_{j,e} indicator[e_e !=0],

or, more generally, a verified common weighted load for precisely the weighted family of these failures. These inequalities hold for arbitrary physical binary x and chosen auxiliary values, not merely exact targets. For individual loads,

    sum_(nonphysical j) omega_j |eta_j|
      <= sum_e (sum_j omega_j M_j ell_{j,e}) indicator[e_e!=0].

For a joint common load bank, use its certified weighted consequence with weights omega_j M_j instead of independently summing loads. Since indicator[e_e!=0]<=|e_e| on actual integer residuals, obtain certified nonnegative actual physical owner coefficients C_e such that

    sum_ell omega_ell |r_ell| <= sum_(physical e) C_e |e_e|.

Each physical row's load includes its own direct transport coefficient and all routed proof loads. The row is counted once with its total actual coefficient. Multiple competing lift/proof routes can be combined through the earlier nonnegative load LP; no unsupported independence or low-overlap assumption.

**Precise obstacle for merely existence-safe pins.** If there is an exact physical word that violates a proposed canonical pin, no inequality bounding that violation indicator by a finite nonnegative load of (zero on that word) physical row defects can hold globally. Thus a chart that preserves only the existence of some target, but excludes other exact targets, is not by itself safe for this all-word robust-gap transport. Either the actual pin must have a robust certificate (which in particular ensures it holds on every exact word in the domain), or supply a separately verified recourse map taking arbitrary near words to its canonical domain with bounded physical loss. Exact feasibility safety alone cannot justify setting all pin residuals zero on noisy words. If the instance has no exact words, this obstacle is vacuous but constructing useful finite low loads remains a substantive proof task.

Combining with Section 1, for every actual legal physical word,

    (L-E_*) + R(X) + sum_(tight B) lambda_B gamma_B I_B(X)
         <= sum_e C_e |e_e| <= 2 C_max D,

    C_max=max_e C_e.

If L>E_*=2N/9 and C_max>0, this is a certified physical lower bound

    D >= (L-E_*)/(2 C_max).

If C_max=0 and L>E_*, the verified premises exclude every legal word (in the full unrestricted legal binary domain this would force an inconsistency of the supplied premises, since the all-zero word is legal). If loads are large or the frame slack small, the lower bound can be weak. It is a true physical legal parity defect lower bound, not merely an exact chart contradiction. No generic fixed gap follows unless one separately proves L-E_* linear in N times the relevant load or otherwise sufficient scaling.

## 7. Tight exact-only pins can be carried forward with explicit common physical charge

If L=E_* for a verified tight frame and all old chart constraints have the above robust loads, then any exact physical target has e=0, hence all routed residuals vanish and

    R(X)=0,        f_B(y_B(X))=0 for every positive-weight tracked block.

So one may impose actual new affine/congruence/virtual refinements verified on their tight menus, as in Section 4, retaining every true physical target in the old necessary chart. More importantly the same inequality for arbitrary near x gives

    R(X) + sum_B lambda_B gamma_B
          indicator[ANY derived predicate from block B fails]
       <= sum_e C_e |e_e|.

This is a common physical charge on a WHOLE group of newly derived pins from one block, not one copy of the physical load per inferred equation. The PSD residual square term also carries possible affine refinements: R_0 is rational PSD, so (x-c)^T R_0(x-c)=0 iff R_0(x-c)=0. Every actual affine equality deduced from this null-space equality fails only when R(X)>0. Clear the coefficients of the rational polynomial R(X) by a denominator D_R; for binary x every positive value is >=1/D_R. Hence the group of PSD-residual affine equations has the same explicit common charge with coefficient 1/D_R. This handles genuine tight square equalities even if they are not local physical-row consequences.

For the next-stage transport one often needs a weighted sum of new actual pin residuals. For any new pin j with finite amplitude bound M_j, a group B whose actual tight menu entails that pin gives |eta_j|<=M_j I_B. To route weights w_j on these residuals, assign each j to one verified entailing group (or split its demand fractionally among multiple valid groups). Within group B sum w_j M_j to obtain demand d_B. If g_B=lambda_B gamma_B is its positive group charge coefficient, then

    sum_j w_j |eta_j| <= max_B(d_B/g_B) sum_B g_B I_B
                       <= max_B(d_B/g_B) sum_e C_e |e_e|.

One may optimize the maximum ratio by a finite nonnegative routing LP on the actual entailment memberships; the PSD residual group is treated the same way. This is a simple consequence of the proved common charge, not a new assumption that inferred pins have disjoint physical support. Subsequent stages may compound these loads; no generic bounded ratio or favorable number of refinement rounds is claimed. Exact necessary pin validity and robust physical load are maintained together. If a later current chart becomes integer-inconsistent, use its true Smith/projection contradiction with the inherited physical pin loads rather than a fictitious integer particular solution. If a later actual dual frame has strict L>E_*, the same global transport gives the explicit final parity lower bound.

## 8. Scope and relationship to C7 exact lattice work

The main conceptual point is the primitive ambient integer extension after normalizing the TRUE joint profile image, which makes an adjusted exact-coset profile from an arbitrary near physical word without knowing a true target or finding any global nearby exact lattice word. Distance/affine-envelope slack can then be transported, and its tight minimizer hull can be refined by robustly charged actual equations of that adjusted profile.

This works with C7 joint affine-envelopes on their actual integer image, including nonconstant slope and joint rather than separate scalar residue, and with NAV's earlier physical-owner profile proof-load propagation. It also explicitly separates all-target necessary chart constraints from existence-only rechart/canonical choices. It does not claim to efficiently obtain C7's true high-rank lattice envelopes, joint minimizer hulls, cone decompositions, or small physical lift/congestion loads. For the known E7 certificate-family results, no new raw E7 replay or quantitative lift calculation is claimed here. This is an exact general conditional bridge from an acquired exact lattice frame and certified necessary pins to a physical legal parity lower and subsequent paid robust refinement. No universal sublinear error solver, fixed positive-gap algorithm, or NP inclusion follows.
