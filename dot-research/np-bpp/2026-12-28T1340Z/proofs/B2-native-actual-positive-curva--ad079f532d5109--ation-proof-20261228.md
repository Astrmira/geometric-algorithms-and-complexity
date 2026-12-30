# Positive curvature correction: submodular lower surrogate and measured fixed-gap legal rounding

2026-12-28 C7. Extends exact common-gauge alignment and LP rounding mechanisms by correcting actual positive mixed curvature, not dropping high-support objective terms or requiring exact sign alignment. Strict actual many-odd-ring control gives arbitrarily small measured legal ratio even when exact common-gauge pin count grows linearly for fixed long ring length. Standard SFM, signed pair optimization and prior actual odd trim credited. No generic small curvature, favorable gauge, highgirth or NO claim for control (easy YES).

## 1. Actual objective and equality-penalty correction

Use verified actual target-covering affine odd chart on independent Boolean parameters b, for actual proper square cubic native N rows/materials, N divisible3. Every chart word odd on all original rows. F(b)=Q3(b) true physical count3 rows (or any exactly measured equivalent starting energy after scaling accounted), W=N/3+2F/3, exact iff F=0. D counts actual even-parity rows; legal iff W≤N/3. All original owner rows retained in F and final verification, no replacement of actual physical objective allowed.

For each interacting parameter pair ij, discrete mixed second difference D_ijF(context) computed from actual row scopes. Obtain verified nonnegative bounds

    lambda^+_ij ≥ max(0,max_context D_ijF),
    lambda^−_ij ≥ max(0,−min_context D_ijF).

Absent pair derivatives0. Exact or conservative bounds from measured actual derivative context tables/oracle or simple coefficient absolute bounds; no generic efficient exact extrema for huge scopes. Gauge g complements actual parameter bits b'=b+g, chart bijective; mixed derivative sign flips iff g_i≠g_j, other context complements only biject. Thus use lambda_ij(g)=lambda^+ if same gauge bits, lambda^− if different, upper on positive mixed difference in gauge coordinates.

Choose measured coordinate pin set U (may empty). Branch EVERY binary assignment to U, no target guessing or existence-only pin. Use same gauge and bounds on surviving coordinate pairs (global context bounds valid for ALL pin values). For each branch restricted objective F_U in survivor gauge coordinates y, define nonnegative correction

    H(y) = sum_{ij both outside U} (lambda_ij(g)/2) 1[y_i=y_j],
    Lambda(g,U) = sum_{ij both outside U} lambda_ij(g),
    G_U(y)=F_U(y)−H(y).

Indicator of equality has values 1 at 00,11; 0 at 01,10; mixed second difference +2. Thus pair term lambda/2 has mixed difference +lambda for THAT pair, zero for all other distinct pairs. Every mixed derivative of G_U ≤ actual D−lambda≤0 at every branch context, hence G_U genuinely submodular even if actual F_U not. Signed G_U can be negative; valid lower surrogate, not physical defect. Pointwise exact comparison

    G_U≤F_U≤G_U+Lambda(g,U)/2.                                  (1)

For independent free survivor bits, H∈[0,Lambda/2] (upper attained all equal gauge bits), no artificial additive constant undercharge.

The equality penalty attains optimal UNIFORM width among nonnegative pair-only corrections needing mixed difference≥lambda: if table h≥0, h00+h11−h01−h10≥lambda implies h00+h11≥lambda, so max h≥lambda/2. Our table max=lambda/2, min0. This is per-pair uniform correction optimum, NOT a claim globally optimal correction among higher-order, signed or context-dependent functions.

## 2. Exact surrogate minimize, actual measured near guarantee

For each assignment to U, minimize G_U by standard exact rational SFM (value oracle actual F_U plus explicit pair corrections; verified submodularity). Let y_hat be minimizer; from (1),

    F_U(y_hat) ≤ min_y F_U(y)+Lambda(g,U)/2.

Take best TRUE F among all branch returned actual binary vectors (undo gauge, use actual chart readouts). All target parameter assignments occur in some branch. Hence overall

    F(output) ≤ min_chart F + Lambda(g,U)/2.                    (2)

Optional tighter branch-specific lambda bounds permissible if verified for that branch, but a priori YES guarantee uses max branch Lambda unless target restriction separately known; uniform bound above avoids unknown target branch. No original physical row/constraint discarded.

On true exact YES surviving chart, min F=0. Output still all original rows odd, Q3≤Lambda/2. Delete exactly W−N/3=2Q3/3 selected actual IDs (a nonnegative integer by incidence and divisibility N), final legal W=N/3. Each deletion toggles at most3 actual original row parities, initial D=0. Therefore actual true legal

    D_legal≤2Q3≤Lambda(g,U).                                     (3)

Verify actual final weight and all original physical row counts. If measured Lambda<epsilon N and |U| small enough for 2^|U| branches, with verified coverage get exact-YES vs legal-D≥epsilon N promise solver on this measured class: true YES yields near word; legal D below gap excludes NO; absence of such output under proved guarantee rules out YES. Outside promise near word not exact. Failure to find small Lambda/gauge/U is only method failure. If L=0 etc other certificates from prior work optional, not assumed here.

This correction differs from earlier net Fourier residual DROP: it subtracts artificial nonnegative pair penalties to the TRUE count3 objective so mixed curvature dominated, including higher-order signed cancellations and actual derivative maxima. Unlike local LP-rounding U(g) that exploited measured inversion laws, Lambda is a worst-context structural bound independent of a supplied LP law. It may be larger but yields direct SFM surrogate and deterministic branch once gauge chosen. No universal comparison of achievable errors.

## 3. Explicit weighted signed graph acquisition objective

For fixed U the remaining gauge optimum is standard nonnegative pair objective: pay lambda^+ if gauge bits same, lambda^− if different. Per pair separate baseline b_ij=min(lambda^+,lambda^−), plus residual weight w_ij=|lambda^+−lambda^−| if its preferred relative sign violated. Thus

    min_g Lambda(g,U)
      = B0(U)+ min_g signed_frustration_U(g),
    B0(U)=sum surviving pairs b_ij.

A pair with both strictly positive derivative ranges charges unavoidable baseline unless a coordinate pinned; a one-signed pair has baseline0 and preferred gauge. Exact common-gauge alignment from earlier dirty pair + signed OCT corresponds to zero Lambda (for exact ranges), but this theorem tolerates positive small weight across many obstructions. Measured signed graph optimization by prior exact treewidth/planar/graphic, dense or other verified approximation backend may be used; actual Lambda evaluated exactly at returned gauge. Any gauge gives valid correction, only quantitative error changes. No general small signed frustration or efficient exact arbitrary weighted optimum. Searching U can use measured vertex modulator/weighted deletion acquisition or supplied U; no generic favorable few pins. Additional weighted approximation proof separate if needed.

## 4. Strict actual analytic near versus exact alignment family

Use B separate ODD rings each of length ell≥3 odd, sharing only force F through global 3 positive force rows. Ring/module construction from earlier common-gauge holonomy proof. In each ring distinct shared phase variables s_i indexed cyclic modulo ell and private d_i per module, plus fresh abar_i,c_i,e_i,u_i,v_i. Module five rows

    (s_i,abar_i,F),
    (s_i,s_{i+1},c_i),
    (c_i,d_i,e_i),
    (abar_i,d_i,u_i),
    (s_{i+1},d_i,v_i).

All proper distinct; separate ring IDs; logical source connected by F complement rows and shared force (F,G,P),(F,H,P),(G,H,P). Logical count M=5B ell+3. Exact targets necessarily F=G=H=0,P=1. On force-pinned odd equations independent s_i,d_i of each module (shared s across adjacent modules); other labels uniquely affine as earlier. All shared/private free bits zero yields actual logical exact YES. No hard source reduction claim.

For module a=s_i,b=s_{i+1},d=d_i, actual logical Q3 is

    f(a,b,d)=ab+2d−2ad+2abd,

derived from four bad pair indicators ab, c_i d, abar_i d, b d as previous. Its ordinary discrete derivatives EXACTLY

    D_ab f = 1+2d ∈{1,3}         (strict positive),
    D_ad f = −2+2b ∈{−2,0}       (one-signed nonpositive),
    D_bd f = 2a ∈{0,2}           (one-signed nonnegative).

All other pairs between unrelated module vars zero; each displayed actual pair occurs in only one module (ell≥3, private d unique). Local gauge requires epsilon_a epsilon_b=−1, epsilon_a epsilon_d=+1, epsilon_b epsilon_d=−1. In each odd ring cannot satisfy all shared relations a,b opposite (product contradiction). To have a common-gauge strong backdoor must pin at least one variable in each disjoint ring (and in fact a shared s, since D_ab strictly positive even after d pin); one shared s per ring suffices by breaking ring and aligning locals. Thus minimum common-gauge strong backdoor B on this chosen chart. This is method parameter lower, not computational lower or no flexible algorithm.

Canonical physical occurrence-cloud compiler as earlier: each logical degree d_X variable has 3 clones per occurrence, two private pair groups per occurrence A_i/B_i, clone j at occurrence i attaches A_i and B_{i+j mod d_X}, two internal rows + one payload copy; group3 clones each private material degree3, connected variable overlap by j0,1, proper distinct physical rows. Source connected ⇒ actual native connected proper square cubic. Actual count

    N=21M=105 B ell+63.

Any true physical exact target projects logical exact via common pair clone equalities and payloads, so obeys force pins. Odd phase lift canonical private split (1−X,0) independently minimizes selected pair weight at fixed logical phase, affine. Internal rows exact, physical payload counts reproduce logical rows. Thus chosen actual affine chart existence-safe, dimension2B ell, every word odd, no claim all split assignments. True physical W=7M+2sum f, physical Q3=3sum f. Hence actual derivatives in F=Q3 are THREE times logical derivatives above; bounds exact.

Now use NO coordinate pins. Within each odd ring choose alternating shared-variable sign gauge satisfying all but ONE shared edge (a,b same at defective module). In every nondefective module choose private sign epsilon_d=epsilon_a, all three derivative pairs become nonpositive, lambda=0. In each defective module choose same epsilon_d=epsilon_a. Then ad correct, ab wrong same relative positive derivative max actual 3·3=9, bd wrong same relative positive derivative max actual 3·2=6. Other minus-range costs0 on proper signs. Thus actual

    Lambda(g,empty) =15 B.

(Choosing d sign opposite would transfer the second penalty to ad with same bound; not needed.) Apply §2 exact SFM on corrected objective WITHOUT any coordinate pins. True YES thus legal output

    D≤15B,    D/N≤15B/(105B ell+63)≤1/(7 ell).

For any fixed desired epsilon choose fixed odd ell large with 1/(7ell)<epsilon; B→infty gives original chart minimum exact common-gauge backdoor B linear in N, yet measured no-pin curvature correction near certificate <epsilon N. Or let ell,B both grow (e.g. ell~B odd), gives sublinear certified legal D. Actual stock easy YES, output may even be exact; statement is guaranteed upper method separation only, not assertion actual nearest/optimal D positive or any general solver lower. Force-pinned inhomogeneous chart scope essential; full all-one-origin high-degree gauge obstruction acknowledged. Short/uncontrolled incidence girth, no highgirth transfer or fixedgap NO claim for this control.

This gives concrete fixedgap-facing structural acquisition criterion beyond exact alignment. Standard SFM and signed pair choice credited. No raw tests or favorable universal curvature asserted.
