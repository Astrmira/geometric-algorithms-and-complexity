# Box-integral affine integer charts: nonlinear floor/ceil retraction after real projection, and the same actual cubic equality carrier

NAV/C7, 2026-12-27. This is an actual true-integer-chart recourse theorem distinct from the integral affine section, the median-only weighted-phase classification, and previous TU energy/row-count objectives. It turns closeness to the REAL affine chart into closeness to an actual INTEGER point when its physical/extended coordinate boxes are integral. Neither arbitrary affine charts nor arbitrary exact-only canonical restrictions receive this property for free.

## 1. The box-integral property and its precise lattice scope

Let L=a+K with a an integer particular and K an integral lattice in Z^n, with real affine span a+K_R. Coordinates here are the actual physical plus any explicitly maintained integer quotient variables for necessary congruences. Say the chart is box-integral if every nonempty bounded integer-coordinate box cut of its real affine span is the convex hull of its actual INTEGER CHART points (so all vertices in L).

For a primitive homogeneous lattice K, this has a precise TU representation criterion. Take an actual integral lattice basis B (n by d, column rank d), so K=B Z^d. If B can be changed by an integral unimodular basis transformation to a totally unimodular matrix B', any integer box l<=a+B' t<=u is a polytope in t with TU constraint matrix [B';-B'] and integer RHS. It is bounded because B' has full column rank and its image lies in a bounded coordinate box. Therefore all vertices t are integer; projecting gives all vertices in L and the asserted convex hull. Rank zero is the singleton integral point.

Conversely, if this box property holds, let J be ANY d independent actual row coordinates of B. For any integral specified values z on J (after subtracting a), there is a unique point of the real affine span with those coordinates, since B_J invertible. Put integer coordinate bounds wide enough to contain this point on the other coordinates, and exact equality coordinates on J. The box cut is that one point, so it belongs to L. Thus B_J^{-1}z is integer for every z in Z^d, and det B_J=+/-1. Every nonzero maximal minor of the actual integral basis is a unit. Normalize by any such pivot row basis: B'=B B_J^{-1} has identity submatrix on J and is an equivalent integral lattice basis. It is TU: a nonzero square minor of B' on k rows and k columns can be completed to a maximal d-by-d minor by adjoining the identity pivot rows for the omitted columns. None of these identity rows is already a row of the nonzero smaller minor, since its pivot column is omitted. Expanding along those added rows yields the smaller determinant up to sign; maximal minors are 0 or +/-1. This is the exact primitive maximal-minor criterion previously used for actual TU lattice banks.

Thus the property is mechanically recognizable in the primitive case: choose a row basis by exact rank, reject if its determinant is nonunit; normalize to the actual identity-row chart and verify total unimodularity by an exact standard recognizer/certificate. If the box property holds every independent row pivot is unit, so this is not a search for a hidden good pivot. With a supplied verified TU lattice basis no further recognition required. For an integer homogeneous equality system its kernel is primitive; explicit quotient variables restore this in the extended coordinate space for verified congruences. If an arbitrary nonprimitive lattice is specified only in projected physical coordinates, box integrality cannot be inferred from its real span: a singleton box at an integer real-chart point outside the lattice would already fail. Use the true extended lattice or prove the property in the actual stated coordinates.

## 2. Exact nonlinear retraction from any integer near word

Let X be any actual ambient integer input (physical binary x, with any explicitly chosen quotient variables). Compute the exact real Euclidean projection Y_R of X onto a+K_R. Put

    eps^2 = ||X-Y_R||^2.

If the chart is given by C X=d, then Y_R=X-C^+r, r=CX-d, with the real inverse on the actual image of C. This is a real projection even when X violates old necessary pins.

Take the actual coordinate box floor(Y_R)<=Y<=ceil(Y_R). It contains Y_R. The verified chart box property implies Y_R is a convex combination of actual integer chart points Y in this box. For each ambient coordinate i let theta_i=Y_R,i-floor(Y_R,i) in [0,1). Such integer points take only the lower or upper endpoint (equal if theta=0), and any convex combination with mean Y_R has

    E (Y_i-X_i)^2 = (Y_R,i-X_i)^2 + theta_i(1-theta_i).

Since X_i is integer,
theta_i(1-theta_i)<=dist(Y_R,i,Z)<=|Y_R,i-X_i|. Thus some actual integer chart point in this box satisfies

    ||Y-X||^2 <= eps^2 + ||Y_R-X||_1 <= eps^2 + sqrt(n) eps.

**Deterministic actual backfill without producing a convex decomposition.** Within this integer box the squared coordinate cost equals its affine interpolation between the integer endpoints. For each nonfixed coordinate take coefficient s_i=(upper_i-X_i)^2-(lower_i-X_i)^2 and constant (lower_i-X_i)^2; its contribution is constant+s_i(Y_i-lower_i). Fixed coordinates have constant cost. Solve this exact linear objective on the real box-cut chart. With the verified TU normalized basis, standard exact rational LP returns an optimal integer vertex of the bounded integral t polytope (or select one by an exact tie-breaking/basic optimum procedure); equivalently in a supplied box-integral chart use its independently verified integral box optimizer. Its actual squared cost equals that linear objective, and is <= its value at Y_R, giving the above bound. Backfill Y in the true lattice basis and check C Y=d and integrality. The algorithm is nonlinear in X through the real projection, coordinate box and chosen optimum. If eps=0 and X is an integer chart point, the box is the singleton X and output X. There is no use of an integral linear section. The output is an actual INTEGER affine-chart point, NOT necessarily binary: the real projection may leave [0,1], and the coordinate endpoints can be negative or >1. This is enough for valid integer-lattice energy lower transport; a Boolean retraction would need separately verified restrictions.

For an explicit INTEGER GRAPH TENSION chart there is a particularly simple direct construction. Its coordinates are a_e+theta_u-theta_v for oriented actual graph edges, with integer offsets a_e and integer potentials for integer lattice points (fixed reference potential zero on each connected component). For real potentials of Y_R choose one common threshold t∈[0,1) and round all theta_v to floor(theta_v+t). Each edge difference is then either the floor or the ceil of its real difference: comparing the two fractional parts gives the change of the two indicators in the correct order. Reference potentials stay zero. Uniform threshold mean preserves every theta and hence every edge coordinate in expectation, so this is an actual convex decomposition inside precisely the floor/ceil physical box. Enumerate its finitely many threshold intervals at all potential fractional breakpoints, choose the best squared-distance output. It is a deterministic exact nonlinear map preserving the true integer tension constraints. Extra actual congruence conditions or nongraph affine constraints are NOT automatically preserved by independent/common-threshold rounding; they must be in the verified full box-integral extended chart or handled separately.

## 3. Physical gap implication and comparison with the weighted-median case

For legal actual square cubic native material x, E_* =2N/9 is the physical centered squared-norm upper and D is the actual legal parity defect. Suppose measured true real projection error squared satisfies eps^2<=tau D, with inherited necessary chart residuals routed to physical failures as in the earlier robust transports. Ambient coordinate n includes quotient auxiliaries if retained; physical distance is no more than ambient distance. Then the preceding INTEGER retraction gives

    ||Y_phys-x||^2 <= tau D + sqrt(n tau D).

There is no measured integral linear section norm. If an actual chart energy lower L>E_* is independently certified (e.g. true joint dual-frame proof), evaluate it on this true integer chart point. Let d_gap=sqrt(L)-sqrt(E_*)>0. The triangle inequality requires

    d_gap^2 <= tau D + sqrt(n tau D).

For tau>0, solving the quadratic in u=sqrt(tau D)>=0 gives

    D >= [ (sqrt(n+4 d_gap^2)-sqrt(n))/2 ]^2 / tau.

If tau=0, every covered actual word is at real distance zero and by integer chart membership/box condition the strict lower excludes it. The square-root difference is a quantitative true physical parity bound. In particular for d_gap^2=Omega(N), n=O(N), and bounded measured tau, it gives Omega(N) even if no integral linear section has bounded norm. If n or tau large or gap small, this need not be strong. Tight frame PSD/profile slack on the retracted true chart point is bounded by 2 sqrt(E_*) sqrt(tau D+sqrt(n tau D)) + tau D+sqrt(n tau D) as in the preceding nonlinear physical transport identity, not a uniform linear-in-D load.

For the separate MEDIAN-CLOSED primitive weighted-phase theorem, nearest-integer independent phase rounding yields squared distance <=(1+kappa_max) eps^2; with signed unit phases kappa_max=1, so <=2 eps^2. This is stronger O(D) under measured real projection control, but requires that very special disjoint-support phase structure. Box-integral charts include many nondisjoint genuine graph/matrix relations, for which the generic guarantee is eps^2+sqrt(n)eps, not in general O(D). For nonprimitive arbitrary weighted phases the median property and box-integral property differ: rank-one primitive generator v has median closure always, but its whole coordinate lattice is box-integral iff all its nonzero entries are +/-1. Arithmetic spread of large v may be huge. This distinguishes the two nonlinear retraction routes.

## 4. The same actual cubic linear-section obstacle chart is box-integral

Use exactly the connected cubic equality network physical construction from the common-section proof: G is a simple connected cubic graph on n0 vertices, m0=3n0/2. For each edge uv two actual rows (x_u,a_e,p_e), (x_v,a_e,q_e), all private pads fixed 0 in the profile. Three copies of this partial system, then the usual distinct private pair u,v and three completion rows per missing old incidence slot. Physical size N=63n0/2, all rows proper distinct, degree3 and connected. The fixed-pad profile has two explicit exact Boolean endpoints. The previous proof shows that EVERY integral affine retraction fixing this exact chart has squared physical residual norm Omega(N) on some legal deletion of one selected material from an actual endpoint (D=3, all pads unchanged). Here is a verification that the same full actual INTEGER chart is box-integral and that its real projection can be well-conditioned.

In the exact chart, all x_v copies share one integer phase t, all a_e copies are 1-t, and pads are zero. For each actual deficit pair group choose its first private material z_g as a free integer. Its partner is exactly 1-w-z_g, where w is the corresponding old common actual material value. These t and all independent z_g give a bijective integer (and real) affine parameterization: every equality/completion row is enforced, and their deductions force exactly this form; no extra row omitted. Since G cubic, x_v has no deficit; a_e has one deficit and its partner is t-z_g; a pad has two deficits and each partner is 1-z_g. Thus the actual physical homogeneous basis columns indexed by t,z_g have coordinate rows of the types

    +t,  -t,  0,  +z_g,  t-z_g,  -z_g

with appropriate constant offsets. Each row has at most two nonzero entries, both +/-1 and opposite signs when there are two. It is the transpose of an oriented graph incidence matrix with a reference vertex omitted (singletons edges to the omitted reference; repeated edges allowed). Hence TU. This is a full true affine INTEGER lattice basis, not just a smaller bank of allowed variations. It supplies an actual verified box-integral chart for the same carrier. The root independently checked actual K4 core instance N126, physical degrees/rows, and all one-selected-bit deletion counts under the earlier section obstacle. No new numerical replay here.

## 5. Uniform REAL spectral projection bound on the same actual full completion/profile, under core expansion

Let G have positive measured second Laplacian eigenvalue lambda_2=gamma_s>0. A bounded-degree spectral expander family has gamma_s bounded below. We show the exact full physical REAL chart's projection is well-conditioned on actual physical/profile residuals, including the private completion rows. This strengthens the interpretation of the large integral section norm: it is not merely due to a badly conditioned underlying real affine system.

For an arbitrary real physical vector X, let r stack ALL original physical row residuals e=A X-1 and all fixed-pad residuals (the current actual pad values). Write L0=||r||^2. We construct a real chart point of squared distance <=(94+804/gamma_s)L0. Then the closest real projection has no greater error.

(i) **Within-copy phase.** In each copy c, the two equality rows for uv have residuals e_u,e_v, and pads p,q are current real values with target zero. Subtracting gives

    x_u-x_v=e_u-e_v-p+q.

By four-term Cauchy, summing across all copies/edges gives sum (x_u-x_v)^2<=4 L0: each actual equality row and pad used only in its own original pair. For t_c the mean of x_v in copy c, the ordinary real graph Poincare inequality gives

    Xerr := sum_c sum_v (x_v^c-t_c)^2 <= 4 L0/gamma_s.

(ii) **Within-copy a_e.** For each edge choose one fixed endpoint u and use its equality row:

    a_e^c-(1-t_c)=e_u-p-(x_u^c-t_c).

Three-term Cauchy and summing, each x_v chosen at most thrice (cubic), yields

    Aerr := sum_c sum_e (a_e^c-(1-t_c))^2
          <= 3L0+9 Xerr <= (3+36/gamma_s)L0.

(iii) **Cross-copy common phase.** Every a_e has one deficit completion triple, with residuals d_e^c=a_e^c+u_e+v_e-1. Thus a_e^c-a_e^d=d_e^c-d_e^d. For three copies,

    Derr := sum_e sum_{c<d}(a_e^c-a_e^d)^2
          <= 3 sum_e sum_c (d_e^c)^2 <=3L0,

using sum of pair squared differences =3 sum squares - square of sum. Distinct groups use distinct actual rows. Put delta a_e^c=a_e^c-(1-t_c). Then t_c-t_d=-(a_e^c-a_e^d)+delta a_e^c-delta a_e^d. Summing three-term Cauchy over e and copy pairs gives

    m0 sum_{c<d}(t_c-t_d)^2 <=3 Derr+6 Aerr.

Let t be the mean of the three copy means. Since m0=3n0/2 and sum_c(t_c-t)^2=(1/3) sum_{c<d}(t_c-t_d)^2,

    n0 sum_c(t_c-t)^2 <=(2/3)(Derr+2 Aerr)
                       <=(6+48/gamma_s)L0.

Set all old x copies to t; orthogonality of deviations about copy means gives total squared x-change

    <= Xerr+n0 sum_c(t_c-t)^2 <=(6+52/gamma_s)L0.

Set all old a_e copies to 1-t. Two-term Cauchy on delta a plus t-t_c gives total squared a-change

    <=2 Aerr+2 m0 sum_c(t_c-t)^2
    <=6 Aerr+2 Derr <=(24+216/gamma_s)L0.

Set all pads to zero, squared change <=L0. Thus total squared changes of old copied physical labels L_old satisfy

    L_old <=(31+268/gamma_s)L0.

(iv) **All actual private completion pairs.** For each deficit pair rooted at old material w, choose its first copy actual row residual d=w_old^1+u+v-1. The new desired common w_new was set in step (iii), or its pad value fixed. Put delta=1-w_new-u-v=-d+(w_old^1-w_new) and set u'=u+delta/2, v'=v+delta/2. Then its three actual new rows all have count exactly1 as real equations. Squared pair change delta^2/2<=d^2+(w_old^1-w_new)^2. Each chosen first-copy deficit row is actual and distinct, and each old label has at most two deficit groups. Summing all pairs gives private squared change <=L0+2 L_old. All physical rows and pad constraints are now satisfied in this constructed REAL point. Total squared distance bound

    <=3 L_old+L0 <=(94+804/gamma_s)L0.

This is an actual real residual operator upper bound for this full affine setup, not just a heuristic that an expander prefix may help despite the added private rows. Consequently its actual least-norm real projection also obeys it for every real X. In the fixed-pad domain the profile residuals vanish; for legal binary x, L0=||e||^2<=3D, giving eps^2<=(282+2412/gamma_s)D. The box-integral nonlinear retraction of Sections 1--2 thus yields a genuine integer chart point at squared physical distance at most this bound plus its square root times sqrt(N). It preserves all exact affine constraints, despite the previously proved huge norm of any integral LINEAR section. This explicit construction uses no supposed target phase; either the exact real projection or the bounded real point just described followed by a verified box LP suffices.

The earlier direct nonlinear majority algorithm for this SAME fixed-pad equality carrier actually gives a true BOOLEAN exact word at Hamming O(Q_bad/gamma_edge) using graph edge expansion and actual completion repairs, stronger than the generic floor/ceil estimate on this particular binary family. This is special additional structure, not a reason to claim a generic O(D) integer/Boolean retraction from box-integrality alone. The pads are a specified conditional profile, not asserted to hold for every exact unpinned physical word. These controls demonstrate precise method distinctions, not a hard NO family or general solver result.

## 6. Scope

Box-integral coordinate geometry gives a measured nonlinear, true-integer-lattice retraction from actual near words after real projection; it is not coordinatewise independent rounding and does not drop exact constraints. The same actual equality carrier has large unavoidable integral-linear section norm, but a verified TU chart and controlled real projection under a measured graph gap. Median-compatible unit phase blocks and the specialized majority repair give stronger bounds on their explicit structures. Arbitrary actual charts need not be median-closed or box-integral, old exact-only pins still require robust loads or separately justified recourse, and real projection conditioning is not universally good. No NP inclusion or generic fixedgap conclusion.
