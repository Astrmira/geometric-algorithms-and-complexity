# Actual integer TU-bank iteration: infinitesimal interpolation, atomic L1 cancellation, and exact weighted Petrank affine center

2026-12-27 B4. Stronger than crude support/Frobenius projector-frame bound by exploiting the exact local interpolation at INTEGER counts. No tight frame is necessary in the strongest formulation: sum a minimum-cancellation real decomposition across arbitrary verified TU bank subspaces. This is a genuine measured primal progress/terminal certificate, with an exact conformal decomposition special case. No universal small cancellation, acquisition of good banks, or NP inclusion. Credit the earlier B4 TU integer energy iteration and actual recovered Petrank x,s,g energy/physical backfill (C3 and graph audit).

## 1. General actual integer affine chart and exact weighted energy

Let U be an actual rational affine readout chart, tangent V, with actual integer points and a verified integer lattice of transfers in V. For the signed source row-count case use readouts y=k-1=b+D z-1, with z actual integer, so the desired box is [0,1]^m (k=1,2). For the actual Petrank semantic chart use y=(x,s,g), with each selector sum1 and g=ell(x)-s as previously proved; actual integer y precisely integer x and integer s of sum1. Do not identify these two objectives. Let W=diag(w_r) with positive rational weights (integer for polynomial descent count below), and use weighted inner product <a,b>_W=sum w_r a_r b_r, norm ||a||_W^2, and weighted L1 norm ||a||_{1,W}=sum w_r |a_r|.

Let p be the unique W-orthogonal projection of the ambient center (1/2)1 onto actual affine U, calculated exactly rationally by independent tangent basis/Gram. Require p in the actual box [0,1]^R for the concluding clamp bound (verify, and §5 gives a mechanical weighted choice on the actual Petrank chart). For any actual integer point y put v=y-p in V. Then

    <p-.5*1,v>_W=0,
    E(y)=||y-.5*1||_W^2=E0+||v||_W^2,
    E0=||p-.5*1||_W^2.

Each scalar integer readout has baseline squared energy 1/4 at 0,1 and excess y_r(y_r-1), nonnegative even integer. Weighted excess is sum w_r y_r(y_r-1). In signed native source count case choose unit weights (initial Boolean z gives y_r in {-1,0,1,2}, so excess<=2m). In Petrank chart start arbitrary Boolean truth x and onehot selectors, g in {-1,0,1}, so weighted excess<=2 sum_j max occurrence w_g, polynomial for bounded integer weights. Weighted energy step strict decreases are at least2 if all w_r integers; with arbitrary rationals this polynomial step bound need not follow just from bits, so keep bounded numerical integer weights or use measured number of strict steps. The certificate below applies to any verified terminal state regardless of how found.

Given any verified independent integer TU transfer bank B spanning a subspace V_B⊂V with actual integer backfill, minimization of E over its integer coefficients is done by the earlier unit incremental LP: scalar interpolation of w_r (y-.5)^2 between integer breakpoints adds exact w_r frac(y)(1-frac(y)), slopes 2w_r j, unit incremental columns plus B give TU constraints. Use count bounds containing current y plus all infinitesimal comparisons below, and actual signed coefficient bounds. Integral RHS/nonempty bounded polytope yields exact integral optimum. For example choose a polynomial numerical readout range from initial bounded E and minimum weight, and coefficient range via a unit row minor of B. When only infinitesimal comparison used, it suffices to include the present point as an interior count point (enlarge range by 2) and all |t_i|<=1 coefficients around it. Any fixed library of polynomially many such banks, each exact restricted minimization with the previous projection comparison bounds, can be iterated until none strictly reduces true E; at most initial excess/2 strict steps for bounded integer weights. Save actual integer lattice point at every step, not just its Boolean clamp. All actual output words directly checked; if a prior clamp is better, retain it too.

## 2. Exact infinitesimal cancellation inequality at a terminal integer point

Let y be a verified terminal integer point for exact bank minimization. For ANY rational direction u in V_B (arbitrary, not necessarily a projected direction or themselves integer), consider comparison y'=y-kappa u for a sufficiently small positive rational kappa. Choose it so every |kappa u_r|<=1 and the real bank-coefficient vector for this infinitesimal motion lies within the finite LP bounds (scale arbitrarily small using the exact independent bank coordinate representation). The readout bounds above permit this move. For integer y_r the interpolation correction is EXACTLY

    frac(y_r-kappa u_r)(1-frac(y_r-kappa u_r))
      = kappa |u_r| - kappa^2 u_r^2,

when |kappa u_r|<=1. This covers either sign and equality endpoints (frac zero). The weighted quadratic change is

    E(y-kappa u)-E(y)
       = -2 kappa <y-.5*1,u>_W + kappa^2 ||u||_W^2.
 
Adding interpolation correction cancels ALL quadratic terms, leaving precisely

    kappa[ ||u||_{1,W} - 2 <v,u>_W ],

because offset p-.5 is perpendicular to V and u lies there. This is the exact fractional unit-increment LP comparison, not a heuristic gradient or a rounding assumption. Terminal integer optimum cannot be greater than the feasible fractional comparison and is equal to current E. Thus the bracket is nonnegative for EVERY u in V_B:

    2 <v,u>_W <= ||u||_{1,W}.                                (1)

By replacing u with -u this also bounds absolute value. The same holds for real u by rational density in the rational subspace and continuity. Conversely if (1) fails for any explicit rational direction, that bank's fractional interpolation comparison is strictly better, hence its integral optimal vertex has strictly smaller true weighted E. This is a mechanically useful descent/terminal criterion. In fact (1) is precisely directional optimality of the convex piecewise-linear interpolation over the bank; if it holds for all directions, the interpolation has no improving point anywhere in that bank (convexity), including the chosen bounded domain. No missing fractional-versus-integral step.

A particular choice u=P_B v, the W-orthogonal projector to V_B, gives the sharper earlier frame terminal inequality

    2 ||P_B v||_W^2 <= ||P_B v||_{1,W},

without any support-size quarter-error loss. It already improves crude affine E0 frame numerics; the next stronger theorem uses arbitrary decompositions, not projections.

## 3. Minimum-cancellation actual atomic L1 decomposition; no tight frame required

Fix any polynomial-sized library of actual verified TU banks whose subspaces span V. For current actual v compute the following exact rational LP:

    minimize sum_B ||u_B||_{1,W}
    subject to  u_B in span_R B  for each actual bank,
                sum_B u_B = v.

Represent u_B=B t_B with real free coefficients and introduce nonnegative component magnitude slacks for weighted L1; all data rational. Feasible because bank spans cover V, no hidden target or signed-frame assumption. Objective nonnegative, finite optimum attained by ordinary LP (e.g. use bounded coefficient domains from a feasible comparison objective and independent B pivot rows if wanting finite polytope explicitly). Define

    A(v)=optimal sum_B ||u_B||_{1,W},
    C(v)=A(v)-||v||_{1,W} >=0

by triangle inequality. Call C the actual measured cancellation. When C=0, an optimal decomposition is SIGN-CONFORMAL coordinatewise: no coordinate uses nonzero summands of both signs, and a zero coordinate of v has all summands zero. This follows from positive weights and equality in scalar triangle; conversely such a decomposition gives C=0. No arbitrary fractional point called integer; the directions are real comparisons, and TU is what converts each negative directional change into an actual integer bank improvement.

At terminal y sum (1) over an optimal decomposition:

    2 ||v||_W^2 = 2 <v,sum_B u_B>_W <= A(v)
               = ||v||_{1,W}+C(v).                            (2)

This is strictly more general than a weighted tight projector frame: any spanning bank library gives the LP. At a NONterminal candidate compute C(v). If (2) fails, some explicit u_B from the optimal decomposition violates (1) (else summing), and its actual TU integer LP must give a strict energy improvement. Thus a violated numerical bound supplies a concrete bank to update, not only an after-the-fact inequality. If (2) holds, this certificate alone may not imply terminal; one can still test banks exactly. If library doesn't span V, decomposition may infeasible; no guarantee from this LP, though a feasible decomposition at a specific v suffices.

Geometric interpretation (for future research, no general approximation claim): A is the norm on V whose unit ball is the convex hull of the union over banks of V_B intersect the actual weighted L1 unit ball. It is the Minkowski sum decomposition norm above. Terminal condition says the linear functional 2v has dual norm <=1 with respect to A. If a verified constant distortion K satisfies A(v)<=K ||v||1 for all v in V, then C(v)<=(K-1)||v||1; small measured distortion gives global near control. But no proof such good distortion exists for arbitrary source banks. Exact C0 requires conformal representation, a strong structural property.

## 4. Convert the cancellation to actual nonbinary mass, and correct source/native factors

For each coordinate p_r in [0,1], y_r integer, v_r=y_r-p_r, define

    F_r = 2 v_r^2 - |v_r| - (1-2p_r) v_r.

If y_r<=0, v_r<=0 and F_r=2 y_r(y_r-p_r); if y_r>=1, v_r>=0 and F_r=2(y_r-1)(y_r-p_r). At y_r=0 or1 this is zero (even if v=0); for integer y_r outside {0,1} it is at least2, using p_r within [0,1]. These are all cases for integer coordinates. Orthogonality gives sum w_r(1-2p_r)v_r=0. Hence (2) implies

    2 sum_(r:y_r not in {0,1}) w_r
        <= sum_r w_r F_r = 2||v||_W^2 - ||v||_{1,W}
        <= C(v).

Thus the ACTUAL weighted mass of nonbinary readouts is at most C/2, and C=0 gives actual Boolean y exactly on the affine chart. No crude support-frame E0 barrier: the certificate uses cancellation, not upper bounding every interpolation term by a quarter.

Signed count/native OR case (unit weights): y=k-1, p=(.5)1 is exact feasible affine center because z=(.5)1 gives each proper OR3 count1.5. Nonbinary y means k outside1,2. The actual clamp of z and its complement both satisfy each row with k in {1,2}, and no row is false under both. Choose better actual phase. Its physical OR defect is <=(number nonbinary count rows)/2<=C/4. This is not a direct unsigned exact-one packing objective; use only the actual signed source count formulation with its proved clamp.

Actual Petrank OR source: chosen x,s,g chart. Clamp integer truth x to Boolean (then choose actual witnesses). Every false clause under clamp forces some distinct used-garbage readout g<=-1 (because all ell<=0 and some integer selector>=1). Thus with unit weights its source defect h<=number nonbinary g<=C/2. More generally for g weights with per-clause minimum c_j>0, weighted false mass sum_(bad j)c_j<=weighted nonbinary g mass<=C/2, and unweighted h<=C/(2 min_j c_j). No complement extra factor on general OR source. C3's verified product physical backfill applies to this actual Boolean word in the main RAL image (D=12 h L, with genuine actual witnesses), not arbitrary raw native branch.

The stronger state-specific decomposition subsumes exact tight projector weights: if actual nonnegative alpha_B satisfy sum alpha_B P_B=P_V (verified rational linear system), choose u_B=alpha_B P_B v. Even state-specific equality sum alpha P_B v=v suffices; weights can be obtained by actual LP. Measured projector cancellation sum alpha||P_Bv||1-||v||1 gives the same bounds. If instead one has weighted PSD frame >=lambda P_V, lambda>0, the earlier directional inequalities give 2lambda E<=sum alpha||P_Bv||1. Define w=sum alpha P_Bv and cancellation C_proj=sum alpha||P_Bv||1-||w||1>=0. Then

    2E-||v||1 <= (C_proj+||w-lambda v||1)/lambda

by triangle. Actual mass bounds follow with this right side. All projections W-selfadjoint and PSD verified in the actual metric (or standard similarity), exact rational checks. No general frame existence or low-error claim; the decomposition LP avoids needing it.

## 5. Mechanical positive weights guaranteeing actual Petrank projection p in the box

The unweighted projection of .5 onto actual x,s,g affine chart was not guaranteed in box, so cannot assume §4 directly. There is a genuine target-independent weight choice. First perform ordinary pure-literal autarky on the actual recovered source: if a variable occurs with only one sign on the live proper clauses, fix it to satisfy that sign, discharge all touched clauses, repeat. Their original source clauses truly satisfied regardless of residual assignment. Remove unused variables. Any remaining variable has at least one actual positive and one actual negative occurrence. No shortened rows needed: pure literal assignment satisfies entire touched rows, all other rows unchanged proper OR3. This is a standard exact existence/MaxSAT-safe elimination.

For each remaining truth variable v, let P_v,N_v be its actual positive/negative occurrence counts. Assign each used-garbage readout on its POSITIVE occurrence weight w_g=N_v, on each NEGATIVE occurrence weight w_g=P_v. These are positive integers bounded by actual occurrence bound d. Therefore

    sum_(occ v) sigma_occ w_g= P_v N_v - N_v P_v=0.

For corresponding selector set w_s=2w_g, and choose truth readout weights any positive bounded integers, e.g.1. In the actual affine x,s,g chart the natural fractional point

    p_x=1/2,   p_s=1/3,   p_g=1/6

lies strictly within box and satisfies sum s=1,g=ell(.5)-s. It is the W-orthogonal projection of ambient .5 center. For any actual tangent u (with delta g=sigma u_x-u_s), the weighted inner product is

    <p-.5,u>_W
      = -(1/3) sum_occ w_g (u_s+u_g)
      = -(1/3) sum_v u_x(v) sum_(occ v) sigma_occ w_g
      = 0.

Truth term zero. Thus projection verified by construction, no LP statistics or solution used.

Weighted integer energy here represents exactly weighted source MaxSAT with c_j=min occurrence weights w_g in clause j: any integer chart point clamps to bad mass at most half the excess by the distinct g<=-1 witness of each false row. Conversely Boolean truth word, choose true onehot witness whenever satisfied, else cheapest g weight witness. Only that false selected garbage has g=-1 (energy excess 2 w_g), all x,s and other g Boolean. Hence min weighted excess=2 min actual weighted source bad mass. Pure autarky backfill all previously discharged original clauses true. Bounded weights keep the iterative #strict-decrease proof polynomial. This weighted objective does not claim exact unweighted MaxSAT unless uniform clause costs; exact SAT and measured near h conversion remain true. On BALANCED exact-five live source before deletions (both signs counts2/3), all w_g>=2, so actual unweighted h<=C/4, while for general residual after pure-literal elimination min weight>=1 gives h<=C/2. Convert to actual native B2 source backfill only under its verified image conditions.

This mechanical weight choice removes the earlier affine-offset obstacle to applying actual cancellation. It proves no universally small A(v)-||v||1. The remaining global challenge is genuinely geometric: acquire actual bank subspaces whose union convex body gives sufficiently low measured cancellation, or another source mechanism when not. No generic claim of high norm coverage or NP inclusion.
