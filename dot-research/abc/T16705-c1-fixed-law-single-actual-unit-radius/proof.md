# C1: one fixed zero-dimensional data law, one exact ball radius, simultaneous sharp critical-window and high-threshold lower profiles

New geometric constraint relative to T11910 and T11980: every witness ball at every recursion level, and every isolating/exposure ball used to define the support, has the **same radius 1**. Earlier fixed-law proofs allowed variable radii (and arbitrary slowly growing finite palettes). The three-dimensional allowed center neighborhood is fixed, not a fixed 2D center carrier, so this is consistent with 365's two-parameter fixed-law obstruction. The result also gives a sharper exact-radius example at the already known dim2/dim3 parameter threshold. No new combinatorial switch estimate is claimed.

## 1. Statement

Fix any physical point o and a unit vector n, and any small positive eps. There is one fixed compactly supported nonatomic Borel probability law mu of Hausdorff dimension zero, supported in B(o,eps), and a fixed compact three-dimensional center box C contained in B(o+n,eps), such that all of the following hold using **only ordinary radius-1 balls with centers in C**:

1. Along deterministic R_j tending to infinity the population strong-net size is (1+o(1)) R_j ln R_j.
2. For one iid sequence from mu, almost surely along deterministic increasing sample prefixes N_j there is a widening critical window (indexed by j) on which the full sharp b=1 profile holds:
       tau(P_Nj,k)=(1+o(1)) N_j [1-exp(-ln(N_j/k)/k)]
   simultaneously for integer k/ln N_j in [1/j,j], with the near-total lower below the window as in T11910. Here j may index the sparse recursion stages rather than all stages.
3. Along another sequence of deterministic iid prefixes with thresholds k/ln R tending to infinity, tau=(1+o(1))R ln R. Both kinds of empirical prefixes and the population statement use the same fixed law; all witness balls are fixed before sampling.

A compact 3D box as small as requested can contain the centers, because at each construction step the new centers can be arbitrarily close to the previous exposure center, with summable movements. There is no statement of all intermediate sample sizes, the whole original polynomial threshold window in a single stock, or a precision C2 bound.

## 2. Parabolic horn: every site has a real strict congruent exposing ball

Use orthonormal coordinates with data apex 0, horizontal axis first coordinate, and reference normal e_0 a unit vector in the transverse two-dimensional plane. Let

    p(w,e)=(w,a(w)e),     a(w)=w²/2,    w!=0, ||e||=1.

All sites lie on the parabolic horn (both nonzero branches allowed), and we use e in an arbitrarily small angle arc about e_0. For any one site p(w,e), put

    h(w,e)=(-w,e)/sqrt(1+w²),
    C(w,e)=p(w,e)+h(w,e).

The ball B(C(w,e),1) is exactly tangent at p, since ||h||=1. It excludes **every other distinct horn site strictly**. To prove it, first compare q=(x,a(x)e) with the same transverse angle. Its power relative to C is

    ||q-C||²-1
      = ||q-p||²-2 h·(q-p)
      = (x-w)² [1 - 1/sqrt(1+w²) + (x+w)²/4].              (2)

Indeed h·(q-p)= (x-w)²/(2 sqrt(1+w²)) and ||q-p||²=(x-w)²[1+(x+w)²/4]. The bracket is strictly positive for w!=0, so the power is positive for x!=w. If q=(x,a(x)e') has a different angle, its power increases by

    2 a(x) (a(w)+1/sqrt(1+w²)) (1-e·e') >=0,

strictly positive for x!=0 and e'!=e. Thus for x=w!=0 the angle difference also yields strict exclusion. This proof uses actual radius 1 and works for all w,x signs; the apex itself, though not a label, also has positive power relative to every nonzero site. Distinct nonzero horn sites have distinct exposing balls in this strict sense.

As w tends to zero and e tends to e_0, both p tends to 0 and its actual exposing center C tends to (0,e_0) at unit distance from the apex. All centers and sites can therefore be simultaneously localized to arbitrarily small neighborhoods. This strict unit-ball exposure is the new ingredient making the old recursive fixed-law construction possible at one fixed congruent radius.

## 3. Localize any finite source switch bank, all witnesses unit and all sites individually exposed

This is the exact unit-cylinder specialization of T356 (full tangent-axis switch-bank profile), restated in minimal form to make the recursion transparent. Take actual query centers c(u,v)=(u,e_v), where e_v is a unit transverse vector in a small angle arc about e_0. The radius is exactly 1 and the ball is tangent to the horizontal axis. Label data p=(w,(w²/2)e_y). The exact true power becomes

    (||p-c||²-1)/w²
       = x²-2x + (1-e_y·e_v) + w²/4,     x=u/w.             (3)

In a fixed small angular arc, 1-e_y·e_v is comparable to (y-v)² with positive absolute constants, zero exactly when angles agree. For a finite main Chapter9 switch table use its codes H_h,T as in 09-switch.tex sec:intervalgeom, but reverse the horizontal back-to-front convention as in T356:

    w_h=q C0^(4H_h),   u_a=8 q C0^(4H_a),
    y=angle_offset+T(v(h)),  v=angle_offset+T(t).

Choose all angular offsets first (a positive separation for any different finite groups), the base C0 sufficiently large for the same exact leading exponent comparisons from the source, then horizontal contraction q arbitrarily small. For clarity those comparisons are: h<=a implies x>=8, so positive power. If h>a, at its highest differing digit i with z=h_i, Delta=H_h-H_a obeys .6 A_z B_i<Delta<1.1 A_z B_i, x=8 C0^(-4Delta)<1; the negative part 2x-x² is in [8 C0^(-4Delta),16 C0^(-4Delta)]. For unequal outputs their first differing digit gives |y-v| within fixed factors of C0^(-3E), so (3)'s angular term is comparable to C0^(-6E). The strict integer exponent rule 3E>2Delta is precisely the source collection rule (source interval geometry), with a strict gap in all possibilities. Equal outputs have angular term zero. Foreign angular groups are strictly absent for sufficiently large C0 after the fixed offset separation. After these finitely many leading comparisons have positive strict margins, choose q so small that w²/4 does not alter any sign. Thus all real incidences are exact, not only in a limiting or approximate sphere model.

For every finite table all sites then lie arbitrarily near the apex with nonzero w, angle near e_0, and all actual witness centers arbitrarily near (0,e_0), while the additional exposing centers of §2 are also near that same point. A finite slot replication, when needed by the dense profile source, may be performed by distinct tiny perturbations in (w,e) on the same horn, preserving every strict witness comparison; thus replicas too have strict unit exposure. Leftover filler sites use w<0 arbitrarily small, a fixed angular arc, and distinct w; since all u_a>0, x<0 in (3) proves strict exclusion from every witness. Their horn exposure also holds. Every local label can therefore be made distinct and individually strictly exposed by an actual unit ball, with no need for varying radius between labels or between generations.

Consequently either a complete full sparse switch table before retention, or any finite dense sharp source profile bank (including all replicas/fillers), can be realized under these simultaneous local requirements. This follows exactly from main paper/geometric-transversals/chapters/09-switch.tex thm:profile, b=1, and its dense/sparse witness constructions; T356 gave this unit cylindrical realization and horn choice. We do not claim a new switch table or pointwise sharp finite profile.

## 4. Recursive isolated construction with one radius

Start with parent apex o and exposing center o+n. At any stage take the finite current parent sites p_i, plus their chosen unit exposing centers d_i. Maintain disjoint closed parent neighborhoods contained in the preceding parent interiors. For each i, its exposing sphere is tangent at p_i and every other parent's entire closed neighborhood is strictly exterior to that same unit ball. Maintain every recorded earlier witness's strict sign on every descendant neighborhood. For the root these requirements are trivial.

The finite compact exterior margins let us perturb each d_i slightly while retaining its strict exclusion of all other closed parent neighborhoods. Put a rotated and translated horn from §3 with apex p_i and normal reference d_i-p_i (unit). Its actual child labels lie strictly inside the parent neighborhood, and all new actual witness centers and all child exposing centers can be made arbitrarily close to d_i. Choose that closeness to preserve all foreign-parent exclusions. Every local witness has the exact source relation on all this parent's child labels. Every child exposing ball is tangent at its own child and strictly excludes all sibling child labels by (2); it also excludes all other parents' neighborhoods by its closeness to d_i. Across parents there are finitely many such comparisons. Shrink each child closed neighborhood sufficiently to stay in its parent interior, disjoint from its siblings, preserving all earlier and new strict witness/foreign exposure signs on the *entire* child neighborhood. This is possible by continuity and the finitely many strict margins. The child's own exposing sphere need not contain its closed neighborhood; the inductive requirement is its tangency at the center label and its strict exclusion of all other child neighborhoods. No own-neighborhood containment assumption is needed.

At level j choose the same number n_j of children in every parent, one full bank, dense or sparse as wanted below. Let P_j be the number of all depth-j cells, P_0=1 and P_j=P_{j-1} n_j. Shrink their diameters at most P_j^{-j}; ensure all children and centers stay in the initial prescribed neighborhoods by cumulative summable movements (at level j, centers within eps*2^{-j-3} of their parent exposing center, and initial data neighborhood much smaller than eps). For every infinite branch the nested compact neighborhoods have a unique point; their closed unions' intersection is a compact support. Assign uniform branching, giving each depth-j cell mass exactly 1/P_j. Distinct branches have disjoint neighborhoods and every point has mass zero since P_j tends to infinity. For any positive exponent s, the depth-j cover has P_j diameters <=P_j^{-j}, so its total s-content <=P_j^{1-js}->0. Thus the support has Hausdorff dimension zero. All actual finite witness traces are constant on *all* points of each descendant cell, including future recursion levels, with foreign-parent exclusions exact. Every recorded sphere still has the same radius 1. By choosing the sum of center movements below eps/4 obtain a fixed compact box around o+n lying in B(o+n,eps) containing every actual center used.

## 5. Dense stages: population and high-threshold iid sharp profiles

At infinitely many stages choose a dense finite-profile source bank with n_j=k_j r_j distinct local labels and integer local ratio r_j tending to infinity, k_j≫ln r_j; e.g. k_j=r_j. Choose r_j so large relative to the already fixed P_{j-1} that ln P_{j-1}=o(ln r_j), and take source parameters giving tau_local >=(1-o(1)) r_j ln r_j at threshold k_j. This is the known b=1 sharp high-threshold finite theorem, realized by §3's horn. Its witnesses strictly preserve these trace sizes. Every local heavy witness contains at least k_j full depth-j child cells, so its final measure is at least k_j/P_j. A strong support net at threshold 1/R_j=k_j/P_j must choose a point in at least tau_local distinct child cells in every parent, else the corresponding missed local witness excludes all chosen support points including other parents. Therefore

    tau_mu(1/R_j) >= P_{j-1} (1-o(1)) r_j ln r_j
                  = (1-o(1)) R_j ln R_j,
    R_j=P_{j-1} r_j.

The last equality uses ln P_{j-1}=o(ln r_j). The matching unrestricted measure upper is the existing main thm:profile b=1, so the exact-radius center restriction also has that leading coefficient.

For iid sample prefixes at dense stages choose deterministic N_j large enough (and increasing beyond previous dense/sparse prefix sizes) that all P_j equal-mass depth-j cells have counts >=(1-epsilon_j) N_j/P_j simultaneously, except with summable failure probability, for epsilon_j->0. Binomial Chernoff union bound gives this by taking N_j/P_j sufficiently large relative to epsilon_j^-2(ln P_j+j). Take K_j=floor((1-epsilon_j) k_j N_j/P_j), choosing N_j sufficiently large also to make K_j/ln R_j tend to infinity. Every local source witness with >=k_j child cells is K_j-heavy on this prefix, and selecting repeated points in one cell cannot hit other cells. Thus the same lower Pprev tau_local holds almost surely eventually by Borel–Cantelli, with sample ratio N_j/K_j=(1+o(1))R_j. Match the unrestricted finite sharp upper in this high-threshold regime. These prefix choices can be interleaved with sparse stages by making each next table and observation size sufficiently large.

## 6. Sparse stages: the exact T11910 critical-window argument transfers

At infinitely many intervening stages use the complete full sparse switch tables of T11910 §2–7 (the high-probability retained-set quantifier extracted there directly from main Chapter9), not a retained subset chosen at construction. §3 realizes every full table and every possible query trace with unit witnesses, and §4 exactly replaces T11910's previous variable-radius exposure tree. Its proof only uses three geometric properties thereafter: equal child cell masses, constant strict incidences on the full descendant support, and strict exclusion of every other parent. All hold above at the same fixed unit radius.

We state the quantitative choices to make the transfer explicit. Index the sparse stages by j>=2, regardless of interleaved dense stages, and let P be their already fixed previous parent count. Choose zeta_j<=j^-3 and the finite mesh c in [1/(2j),2j], tangent s_c=exp(-1/(c+2zeta_j)); source error xi_j small enough that 2xi_j/min s_c<=zeta_j/2. Take its deterministic full n_j=m_j^{d_j} table from T11910 §2 with Bernoulli retention rho_j=(ln m_j)^3/m_j<=j^-4, count accuracy <=j^-4 and failure <=2^-j/(jP). The source proof allows d_j arbitrarily large after m_j and the fixed parameters, so enforce the old logarithmic separations ln P+|ln lambda_j| negligible relative to ln n_j at the required rate, lambda_j=-ln(1-rho_j), and deterministic N_j=floor((1-j^-4)lambda_j P n_j) above all preceding dense or sparse prefix sizes, with
    |ln N_j/ln n_j-1|<=zeta_j/(8j), 1/ln n_j<=zeta_j/2.
Also take its mean huge for summable Poisson deviations. Realize this same full table in every parent, with actual center movements/child sizes as tiny as the recursive construction prescribes, after all finite choices.

In a Poissonized prefix of mean lambda_j P n_j, independent per-cell Poisson counts of mean lambda_j give exact independent Bernoulli-rho_j occupancy. The T11910 sparse estimate then succeeds in every parent except summable failure by a union bound. If a candidate k(c)=ceil(c ln N_j)-net omits at least fraction s_c of an occupied parent table, its sparse estimate finds a true witness hitting >=(c+3zeta_j/2)ln n_j >= k(c) occupied cells, avoiding selected occupied labels. This is a genuine missed physical heavy ball; foreign parent cells are strictly absent. Thus every parent contributes >(1-s_c) of its occupied cells, and the total Poisson prefix net lower is (1-s_c)(1-O(j^-4))rho_j P n_j. Uniformity over all mesh c follows from simultaneous sparse estimate. The Poisson prefix size lies between N_j and ceil((1+j^-4)lambda_j P n_j) almost surely eventually by the old summable deviation estimate. Adding the O(j^-4 N_j) extra labels to any deterministic-prefix k(c)-net gives a net for the bigger prefix at the **same absolute threshold**, hence the lower on N_j is
    tau/N_j>=1-s_c-O(j^-4).
As in T11910 the joint iid/auxiliary almost-sure statement implies its marginal iid assertion. Lipschitzness of 1-exp(-1/c) and monotonicity of tau in k interpolate mesh c to all k/ln N_j in [1/j,j], with relative o(1) because the minimum fraction there is Theta(1/j); ln R versus ln N_j is negligible by the selected sample sizes. The existing unrestricted b=1 profile is the matching upper. Below the window monotonicity gives near-total net fraction. Intersect the sparse and dense sample probability-one events (both have summable failures on their own deterministic index lists). This verifies both regimes on one fixed law. There is no assertion that the dense and sparse observation sizes coincide or that all integer N between them have the same lower.

The entire critical occupancy/mesh argument is T11910's established probabilistic method, not a new source lemma. Here its radius palette has cardinality **one at every stage and simultaneously across every stage**, because the new horn exposure recursion is congruent throughout.

## 7. Scope and provenance

Main finite sharp profile: paper/geometric-transversals/chapters/09-switch.tex thm:profile and lem:switch (source blob previously pinned 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f). Local exact unit-cylinder horn implementation: packet 356, which specifically made no fixed-law claim. Earlier fixed-law variable-radius critical theorem T11910-C1-fixed-law-critical-window and arbitrary growing palette extension T11980-C1-fixed-law-arbitrary-palette-exponents were read; their radius field/palettes may change across parents/stages, not the one fixed radius conclusion asserted here. The present new mechanism is the strict radius-1 exposing property (2) for every nonzero horn site and the resulting recursive congruent isolation. We do not claim invention of the critical-window, dense source, or product-tree arguments.

Combined with 365, this highlights a true distinction: every fixed tame two-parameter ball family loses the full leading coefficient for any fixed law, whereas the radius-1 family with centers in an arbitrarily small 3D box admits a fixed zero-dimensional law attaining the full sharp coefficient. The earlier T11910 already made parameter dimension 3 sufficient using variable radii on center patches; the novelty here is the stronger globally single-radius constraint. No inference to the original single-stock polynomial window or logarithmic bit complexity C2. Native controls verify the exact horn exposure identity, unit radii, and two-level strict foreign/sibling exposure with purely rational actual positions.
