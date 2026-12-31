# Nonlinear stochastic transverse foliation transport and marginal-preserving inward smoothing

## Theorem (independent Poisson, labeled convex cells, smooth submersion indices)

Let finitely many compact convex full-dimensional bodies Omega_alpha in R^d, d>=2, carry distinct labels. There are finitely many groups i=1,...,k, each with finite color set C_i; label alpha specifies color c_i(alpha). On an open neighborhood of each entire cell fix real-valued C² maps L_(i,alpha), which may be label-dependent, satisfying:

* each scalar L_(i,alpha) is a submersion (nonzero gradient) on that neighborhood, hence its gradient has positive uniform lower bound on the compact cell;
* for every i!=j, the two-map differential (L_(i,alpha),L_(j,alpha)) has rank two outside a Lebesgue-null subset of that cell. Thus joint rank of all maps may be much less than k; only pairwise rank is required.

Let J_i be the closed interval hull of the union of all coordinate images L_(i,alpha)(Omega_alpha). Independently for every group and allowable nonempty color mark S, take the actual Poisson interval process of physical start s and length ell with intensity (4/3)h^(-5) w_(i,S)(s) ell³ ds d ell, where profiles continuous nonnegative on J_i and h->0. Demand intervals wholly in their scalar domains. A selected labeled point (alpha,x) hits a group-i interval iff its coordinate L_(i,alpha)(x) lies strictly within the interval and its label color c_i(alpha) is allowed by the mark. Let C_h be the minimum number of such physical labeled points.

For finite nonnegative measures nu_alpha on the cells, colored marginal measures are mu_(i,c)=sum_(alpha:c_i(alpha)=c) (L_(i,alpha))#nu_alpha. Define the EXACT local pressure transport LP

    T=inf sum_alpha nu_alpha(Omega_alpha)
    subject to for all i and all continuous nonnegative color weights a(s):
       sum_c integral a_c(s) d mu_(i,c)(s)
            >= integral_J_i P_(w_i(s))(a(s)) ds,

where P is the already proved homogeneous local true weighted-mark interval cover pressure. Assume finite feasible T. Then the infimum is attained, C_h is finite a.s., and

    h C_h -> T in probability,
    E[(h C_h)^u] -> T^u for every fixed u>0.                  (1)

This extends the preceding complete affine stochastic marked transport theorem to pairwise a.e. transverse nonlinear submersion maps. The main new mathematical ingredient is a regularization lemma: inward smoothing can preserve the absolutely continuous component of EVERY finite family of smooth scalar pushforwards up to arbitrarily small L¹ deficit, even if the original measure is supported on a singular subset and the maps nonlinear. Simply using contraction/convolution commutation, which works for affine maps, would be false here. We give the precise conditional density proof. Then a smooth cutoff removes the rank-failure loci at arbitrarily small mass cost, and compact regular strip volume replaces the affine determinant argument. All the real colored hit policies, availability and random hypergraph matching steps transfer with these changes.

This theorem is explicitly for INDEPENDENT Poisson scalar-group processes. It is not a claim of independence for actual conic guard-window samples across distinct index maps, nor a general physical all-outside compatibility result for real C4. On compact regular SPD shape regions the conic pencil theorem supplies these geometric submersion/transversality hypotheses; actual finite-stock correlation and full shape feasibility remain additional tasks.

## 1. New general regularization lemma

Let K be a compact convex full-dimensional body in R^d, nu any finite nonnegative Borel measure supported on K, and L a C² real-valued scalar submersion on an open neighborhood of K. (The same argument works for a finite family by one common regularizer.) Write

    L#nu = f(s) ds + sigma_sing,

the Lebesgue decomposition on the real line. Then there exist smooth nonnegative densities p_e with compact support INSIDE int K, same total mass as nu, such that the pushforward L#(p_e dx) has bounded continuous density rho_e and

    integral (f(s)-rho_e(s))_+ ds -> 0 as e->0.              (2)

This is a deficit statement for the absolutely continuous component f; the original singular component may turn into a regular surplus and we do not assert total variation convergence of the entire scalar pushforward. The same common construction achieves (2) simultaneously for every map in a prescribed finite family satisfying the hypotheses.

### 1a. Inward stochastic smoothing in the ambient body

Choose x0 in int K with B(x0,R) contained in K for some R>0. Let a>0 small, say a<R/4. Choose a fixed nonnegative radial C-infinity probability density kappa(z) compactly supported in |z|<1/2, and let Z have that law. For each original site x in K, put its inward smoothing at

    x_e = x + e (x0-x+a Z)
        = (1-e)x+e x0+e a Z, 0<e<1.

As a convex combination of x in K and x0+aZ with a fixed open ball around it inside K, this lies at distance at least e(R-a/2) from K's complement. More generally all perturbed points for |z|<=sqrt(2) used in the estimates below lie in K if a chosen this small. The pushforward joint measure nu(dx) times kappa dz under this map is the convolution of the contracted measure with a smooth compactly supported scaled probability kernel. It is a smooth density p_e supported compactly in int K, same total mass as nu. For fixed e it is bounded. We prove (2) despite L not commuting with this smoothing.

### 1b. Uniform conditional L¹ comparison to an x-dependent linearized scalar kernel

By compactness and the submersion hypothesis, on the fixed cell the gradient norm of L is between positive constants m,M, and its first and second derivative norms are bounded on a neighborhood (or on K and its sufficiently small neighborhood). For fixed x in K define

    b(x)=grad L(x) dot (x0-x),
    sigma(x)=a |grad L(x)| >= a m >0,
    v(x)=grad L(x)/|grad L(x)|.

The conditional scaled residual of the nonlinear coordinate is

    R_e(x,Z)=[L(x+e(x0-x+aZ))-L(x)]/e.

We show its Lebesgue density k_(e,x) differs in L¹, uniformly O(e) in x, from the density k_x of

    b(x)+a grad L(x) dot Z = b(x)+sigma(x) (v(x) dot Z).

Decompose z=t v(x)+u, where u perpendicular to v(x), a linear orthogonal change of Lebesgue coordinates with Jacobian one. For |u|<=1, t in [-1,1], the map

    phi_(e,x,u)(t)=[L(x+e(x0-x+a(t v(x)+u)))-L(x)]/e

satisfies uniformly in x,u,t

    |phi_(e,x,u)(t) - (b(x)+sigma(x)t)| <= C e,
    |partial_t phi_(e,x,u)(t) - sigma(x)| <= C e.

First is the ordinary uniform second-order Taylor bound on the compactly bounded displacement; the gradient dot u vanishes. Second is the chain rule a grad L(x_e) dot v(x) and Lipschitz gradient from bounded second derivatives. Hence for sufficiently small e the derivative is >=a m/2>0, so both conditional scalar maps t->phi_e and t->b+sigma t are strictly monotone, with uniformly bounded inverse derivative on their image intervals.

For each fixed x,u, push the finite unnormalized density kappa(t v(x)+u) dt over [-1,1] through these maps. Both have scalar densities by one-variable change of variables; on their respective image intervals the value at r is

    kappa(t_e(r) v(x)+u) / phi'_e(t_e(r))
    or  kappa(t_0(r) v(x)+u)/sigma(x).

On the overlap of the image intervals the two inverse locations differ by O(e) uniformly, by the map sup difference and lower slope bound. The numerator density is uniformly Lipschitz in its ambient argument, and the two denominators differ by O(e) and are bounded below. Therefore these two scalar densities have uniform pointwise difference O(e) on the overlapping images, a set of uniformly bounded length (b,sigma bounded). The image endpoints differ by O(e), so their symmetric difference has length O(e) and both densities are uniformly bounded there. Outside their images both are zero. This gives conditional L¹ difference O(e) uniformly at fixed u; the condition for u outside |u|<=1 is zero mass due to compact support of kappa. Integrate in u over the fixed bounded (d-1)-dimensional ball (the orientation v(x) changes coordinates orthogonally but volume and bounds unchanged), and use triangle inequality under integral to obtain

    sup_(x in K) || k_(e,x) - k_x ||_1 <= C e.               (3)

There is no need for a density or conditional absolute continuity of ORIGINAL x; only the independent smooth displacement Z is used. The reference k_x is a probability density. Since kappa is radial, the distribution of v(x) dot Z is a fixed smooth compactly supported one-dimensional probability density phi independent of the unit vector. Hence

    k_x(r)=sigma(x)^(-1) phi((r-b(x))/sigma(x)).

The functions b,sigma are continuous on compact K and sigma uniformly bounded away from zero; translation/dilation L¹ continuity makes the family {k_x:x in K} compact in L¹. These two facts are precisely what replaces the affine commutation in the previous proof.

### 1c. Isolate the AC projected part, finite kernel approximation, and actual deficit

Let S be a Borel null set supporting sigma_sing in the original scalar pushforward decomposition. Take the original SUBMEASURE mu=nu restricted to L^(-1)(RS). Then L#mu exactly equals f(s)ds, since the singular mass is removed and the AC measure gives zero mass to S. No assumption of an AC ambient measure or smooth conditional fiber law is made.

Apply the same inward smoothing to this submeasure. Its nonlinear scalar pushforward has density

    g_e(s) = integral_K (1/e) k_(e,x)((s-L(x))/e) dmu(x),

deduced by the conditional law above and Fubini. It is a nonnegative sub-density of rho_e, because smoothing the whole nu is positive-linear and mu<=nu. By (3), replacing k_(e,x) with k_x changes that density by at most C e mu(K) in L¹ (translations and common scaling of kernels preserve L¹ norms; use Minkowski).

Fix arbitrary tiny tau>0 and a finite L¹ tau-net of probability kernels k_1,...,k_N among the compact family k_x. Partition K measurably according to a chosen nearest/first kernel within tau; continuity makes such a finite Borel partition possible. Restrict mu to its pieces mu_j. Each projected measure L#mu_j is absolutely continuous with density f_j because it is dominated by f(s) ds, and sum_j f_j=f. Replacing k_x by the corresponding fixed k_j changes the smoothed density further by at most tau mu(K) in L¹. The resulting scalar density is exactly

    sum_j (f_j * k_(j,e))(s),
    k_(j,e)(r)= (1/e) k_j(r/e).

Each k_j a fixed integrable probability kernel, compactly supported, so its scaled family is an approximate identity in L¹. Thus for this fixed finite partition sum_j f_j*k_(j,e) -> sum_j f_j=f in L¹ as e->0. Combining the two errors gives

    limsup_(e->0) ||g_e-f||_1 <= tau mu(K).

Let tau->0. Then ||g_e-f||_1->0, and because rho_e>=g_e this proves (2). This argument explicitly accommodates highly singular nu and arbitrary correlation between its scalar coordinate and varying ambient gradient/bias. No fiberwise conditional density of nu was presumed; the submeasure partition is made in ambient x, and each projected submeasure is still dominated by the same f(s)ds.

For completeness, rho_e is bounded continuous because p_e is smooth compact support and L a C² submersion around it: cover that compact support by finitely many submersion charts with L as first coordinate, use smooth partition of unity, and change variables. Each chart's pushed density is the integral of a bounded continuous compactly supported transformed density over the other d-1 coordinates, continuous by dominated convergence. Thus all desired regularized marginal profiles have the continuity required for later macro bin approximations. The same p_e works for a finite family of L, because e->0 in each (2) and finitely many deficits sum to zero.

## 2. Labelwise regularization and cutting out pairwise rank failure sets

LP feasibility and attainment, lower from weighted scalar pressure, and the pointwise local capacity condition on colored AC marginal densities x_(i,c)(s) all follow exactly as in §§1-2 of c4_stochastic_affine_marked_transport_full_final: they use only the continuous coordinate maps and compact labeled cells, no affinity. In particular with finite feasible LP the colored capacity condition holds a.e. and implies every positive-intensity mark has an available color in the bin containing its start.

Take an optimizing measure tuple nu_alpha, of total T. Apply the new lemma §1 separately in each labeled convex cell, to all its finitely many maps L_(i,alpha), with sufficiently small common scales per cell. Original colored AC density x_(i,c) is the finite sum of AC densities f_(i,alpha) of the corresponding label pushforwards (finite sum of singular remainders singular). For each label/map the smoothed marginal dominates the smoothed sub-density g_(i,alpha) tending to f_(i,alpha) in L¹. Thus after summing labels one obtains regularized colored marginals rho_(i,c) with

    sum_(i,c) integral (x_(i,c)-rho_(i,c))_+ ->0

as the smoothing parameters shrink. This is exactly the multicolored deficit estimate required for discarded real slots, despite nonlinear maps. It permits original optimal measures singular in each ambient cell and even singular in some scalar projections: smoothing their surplus is not used for the L¹ deficit comparison, only the appropriate submeasure for each map separately. Their pushforwards sum because regularization is positive-linear; it does not have to preserve mutually simultaneous AC conditional structures.

Now in each label cell form the union Z_alpha of all pairwise rank-failure sets of the map pairs restricted to the cell. These are closed relative to the cell (continuous differential ranks), and each has Lebesgue measure zero by hypothesis. Finite union remains null. The smoothed p_alpha is bounded and has compact support inside the cell, so it assigns zero mass to Z_alpha. Remove an arbitrarily small amount of its mass by multiplying by a smooth cutoff chi_alpha in [0,1] having compact support away from Z_alpha and the cell boundary. Such cutoff exists by regularity: take a compact subset of its existing support outside a sufficiently small open neighborhood of the closed null set whose lost p-mass is arbitrarily small, then a smooth function equal to 1 on that compact subset and supported in the complementary regular open region, still inside the interior. This gives nonnegative smooth bounded p_alpha' supported compactly on the pairwise regular region of that label. We can also ensure old support compactness by multiplying by a smooth interior cutoff if needed. Removing mass delta_alpha decreases each pushed marginal measure by a nonnegative measure of exactly that mass (it remains absolutely continuous by the submersion argument). Its L¹ difference is therefore exactly delta_alpha for each map. After labels sum, the total colored deficit increases by at most k sum_alpha delta_alpha. Choose losses arbitrarily small.

Hence for any zeta>0 we have smooth bounded retained label densities p_alpha (rename after cutoff) of total mass T'<=T with T' arbitrarily close to T, whose compact supports avoid every pairwise rank-failure locus and whose continuous colored marginal densities rho_(i,c) satisfy

    sum_(i,c) integral (x_(i,c)-rho_(i,c))_+ < zeta.          (6)

This is the nonlinear replacement of the affine contraction-pushforward step. Its total mass may be slightly below T, which is actually harmless in the upper slot count and matching algebra: use T' for their targets, with loss T-T' arbitrarily small. No assumed feasibility of the smoothed transport measure itself is needed, only (6) plus true cell support and regularity. The original optimizer remains the measure supplying x in the local capacity conditions.

## 3. Exact compact two-strip volume for nonlinear map pairs

Fix a label alpha and its compact support K_alpha of p_alpha away from all pairwise rank failures. For i!=j, the smooth map F=(L_(i,alpha),L_(j,alpha)) has rank 2 throughout a neighborhood of K_alpha (possibly shrink the neighborhood within the open regular locus). At each point choose two independent coordinate derivatives, and augment F with d-2 original coordinate functions complementary to those columns. This gives a local C¹ diffeomorphism to R^d by the inverse function theorem, whose first two coordinates are exactly F. Take finitely many charts covering K_alpha, each shrunk to compact regions within an injectivity neighborhood so the inverse Jacobian determinant is bounded, and the remaining coordinate images range in a fixed bounded box. Change of variables and summing charts gives a finite constant C_(alpha,i,j) with

    volume_d {x in K_alpha: L_(i,alpha)(x) in A,
                             L_(j,alpha)(x) in B}
              <= C_(alpha,i,j) |A| |B|                       (7)

for ANY real scalar intervals A,B, uniformly in endpoints, with no global injectivity requirement. At d=2 the remaining-coordinate factor is one. Cover overlaps only help an upper bound. Multiply by the uniform bound of p_alpha if desired. Integrals in the matching argument contain p_alpha, so only this SUPPORT-restricted volume bound is needed, not a bound on the entire possibly degenerate labeled body. This proves exactly the two-strip hypothesis used by the affine proof.

Each scalar map's image of the connected convex cell is a compact connected interval by continuity, regardless of nonlinearity (the extrema may be on boundary, not relevant). Thus the color availability sets remain finite unions of closed intervals and all their intermediate values are genuinely realized by labeled points. This verifies the availability geometry of the earlier marked theorem with no affine assumption.

## 4. Local capacity, independent phases, and colored slot inventory: all arguments remain exact

We state explicitly how the remaining steps of the earlier proved stochastic marked theorem apply, rather than assuming a nonlinear transport substitution automatically works.

Partition each J_i into macro bins aligned to every endpoint of every label's projection interval L_(i,alpha)(Omega_alpha), and refine as needed. Availability is constant on each open bin and each available color can be physically realized at every point of its CLOSED bin, by the interval image statement above. The a.e. local AC rate capacity of x_i implies no positive-intensity mark disjoint from this available set (otherwise cost 1 on unavailable colors forces positive uncolored pressure while their x densities vanish). By continuity such marks have exactly zero Poisson intensity in the bin interior; starts at finitely many bin endpoints are null. Empty-availability bins can be skipped. Every crossing interval is covered by one genuine allowed-colored point at its first crossed cut in the closure of its start bin. Thus variable nonlinear coordinate images and even projection gaps do not introduce impossible boundary hits. These are exactly the availability arguments of §2 of c4_stochastic_affine_marked_transport_full_final and rely only on real interval images, not affinity.

Removing unavailable colors is also the same: blow up their weights M->infinity, use finite-block conditional exact optimizer and pressure lower, then B->infinity, to get equality with the reduced local pressure. Since x unavailable components vanish, the remaining x(s) satisfies the reduced available-color capacity. Average x in each bin, choose a homogeneous representative local intensity, continuity of pressure on normalized weight simplex gives bar x+small slack in the homogeneous limiting capacity. It hence lies in the exact finite-block randomized expected cover capacity, so choose a finite-state/endpoint-cell policy with expected counts y_c<=bar x_c+slack. This policy is a true colored cover using only available colors.

Use the independent random local superblock phases, width cutoff, per-color thinning and dummy slots from §§4-6 of the full marked affine theorem. They are entirely scalar operations on the marked interval processes, unchanged by the maps on shape space. In each macro bin, activate a color only when its target regularized rho_(i,c) is at least fixed eta throughout the bin. Thin sufficiently wide feasibility slots of that color to the representative rho target and pad by dummy slots; cover discarded actual slots individually using that same available color, which is genuinely realizable throughout the bin. The expected real discard count is bounded by the colored AC deficit (6) plus small cutoff/eta/macro errors. Remnants, partial/noncentral blocks and crossing-cut hits are paid separately, with the already proved O(1/B+B⁵/T0) normalized upper at fixed scaled microblock B and superblock T0, choosing T0 large after B. Independent local Poisson records and their finite second moments give the same normalized count concentration.

The scalar conclusions therefore hold exactly as before: write N for total retained real+dummy slot vertices, E_sep for true separately covered real demands. With arbitrarily small errors by fixed parameter order and h->0,

    h N <= k T' + small + o_P(1),
    h E_sep <= zeta + small + o_P(1).

For each group/color define F_(i,c)(s)=sum h/slotwidth on its open retained slots. Bounds: deterministic F<=K0 at fixed parameters, zeros outside active bins and central block regions, true supported slots of width>=delta h, local independent superblock records, and total vertex count O(1/h). Its normalized mean m_(i,c)=E F/ rho is at most 1+xi EVERYWHERE (interpret zero where rho=0) because central-only full blocks never exist in their edge layers and everywhere else the hypothetical local random phase-averaged count controls the retained field from above. Away from the enlarged edge layers in active bins, the relative mean is >=1-xi. The omitted rho mass across all coordinates/colors can be made small by eta and B/T0 and fine macro approximations, since rho bounded. These facts are the detailed proved §§5-6 of the marked affine theorem, used unchanged. Importantly we do not assume slot independence within one group; only independent local superblock records and independent groups, exactly as in that theorem. All parameters fixed before h->0.

Thus all prerequisites on the scalar slot inventory for matching are established with the nonlinear colored target densities produced in §2. The separate physical hit assurances use each color's true interval projection availability as checked just above, not an imaginary coordinate not realized by a label.

## 5. Weighted hypergraph and stochastic matching on the nonlinear physical cells

Define a k-partite hypergraph of retained slot vertices, each with group and color. For a tuple I_i of colors c_i assign weight

    W(I_1,...,I_k) = h^(-1) sum_(alpha matching all colors)
        integral_(Omega_alpha) p_alpha(x) product_i
         [h 1_{L_(i,alpha)(x) in I_i} /
                       (|I_i| rho_(i,c_i)(L_(i,alpha)(x)))] dx.

This is the same actual-strip-intersection weight as in the affine marked theorem, but with the possibly nonlinear label-specific maps. Positive weight certifies existence of a TRUE labeled point in all strict actual coordinate slots simultaneously (p-supported positive volume). No local linear inverse approximation is used to realize matching edges.

All sums/integrals are finite nonnegative. For a specified slot I in group i/color c, condition on the entire own-group record and sum over other slots. Its weighted degree is

    (1/|I|) sum_(alpha:c_i(alpha)=c)
      integral_(L_(i,alpha)(x) in I) p_alpha(x)/
                 rho_(i,c)(L_(i,alpha)(x))
          product_(j!=i) [F_(j,c_j(alpha))(L_(j,alpha)(x))/
                          rho_(j,c_j(alpha))(L_(j,alpha)(x))] dx.

Independent other groups factor its conditional expected field product, bounded above by (1+xi)^(k-1). The sum of the remaining normalized shape integrals before dividing by |I| is exactly |I|, by the actual NONLINEAR pushforward marginal identity defining rho_(i,c), positive throughout I. Thus this conditional expected degree bound is uniform for every retained vertex, regardless of its own phase/location. No lower bound per individual fiber is needed.

Change one other group's superblock record. It affects its colored F fields only when the relevant scalar L_(j,alpha)(x) is in its block of length<=T0 h. The integrand changes on the simultaneous strips of I and that other block, whose volume within p_alpha support is at most C |I| T0 h by the NEW nonlinear bound (7). All normalized factors bounded (slots only active where rho>=eta), finite label sums, and p_alpha bounded. Divide by |I|: weighted degree changes by <=C T0 h uniformly. O(1/h) independent other records give the same McDiarmid exp(-c/h) conditional bound for degree deviation xi, union over deterministic O(1/h) vertices after own-group conditioning. Hence all weighted degrees <=(1+xi)^(k-1)+xi with probability tending to one. We did not need gradients of three or more maps to be independent.

Total weight multiplied by h is

    sum_alpha integral p_alpha(x) product_i
       F_(i,c_i(alpha))(L_(i,alpha)(x))/
       rho_(i,c_i(alpha))(L_(i,alpha)(x)) dx.

Group independence factors means, and the set whose labeled coordinates all lie in their good mean-field sets has p-mass at least T' minus sum of omitted colored marginal masses, arbitrarily close to T' by the local field estimates. Therefore its expected total normalized weight is at least (1-xi)^k(T'-small). Changing any one superblock record alters the normalized integral only on its one-coordinate strip in each relevant label, whose p-mass is at most C T0 h by the actual bounded colored marginals (nonlinear pushforward identity). Thus bounded differences give concentration and total normalized weight near T' from below whp.

For a pair of vertices in distinct groups, sum over all other possible slots, leaving two explicit h/slotwidth factors and bounded normalized field factors; within each matching label the volume of their physical strip intersection on support is bounded by (7). Both widths cancel, leaving the deterministic weighted pair-codegree O(h). Sum finitely many labels. Individual edges also have that bound for k>=2. Same-part codegrees zero. Therefore equations (13)-(15) of the unmarked proof and §7 of the marked affine proof hold with precisely the same estimates, now justified by nonlinear volume and exact nonlinear pushforward marginals. The possible pairwise rank-failure locus outside density support contributes nothing to these bounds.

Scale all edge weights by the fixed upper degree bound. Obtain a genuine fractional matching t of total normalized weight >=T'-small, max pair-codegree O(h), with N<= (kT'+small)/h whp. T' arbitrarily close to positive T. The explicit dummy-VERTEX weighted regularization from the unmarked theorem now applies verbatim: total deficit D=N-k sum t=O(small/h), add max{k+1,ceil(2(k-1)D),ceil sqrt N} new vertices, spread each old deficit over all (k-1)-dummy extensions and fill remaining uniform all-dummy degree. All weights exactly regular degree1, pair-codegree O(sqrt h), every edge small; sample with Q=h^(-1/4), Chernoff all degrees near Q and codegrees O(log1/h), primary Pippenger yields almost perfect matching, discard at most the number of added vertices' edges. All these are purely combinatorial steps, independent of geometry. Thus number of actual original matched tuples normalized by h is >=T'-small with high probability.

Choose one genuine labeled point for each matched edge, and each unmatched REAL slot separately in its actual available color; unmatched DUMMY slots require none (but count them conservatively). Add the separate covers already paid. Cost <=N-(k-1) times original matching size +E_sep, normalized <=k T'-(k-1)T'+small=T'+small<=T+small. If k=1 no hypergraph needed: directly realize each retained real scalar color slot, and use its upper count N plus E_sep to obtain T'+small. The parameter order is as before, with first smoothing and cutoff to make (6) small and T' near T, then eta/target errors/B/delta/T0 and macro refinement, only then h->0. This proves the upper in (1). It relies on actual strip compatibility and exact nonlinear projection densities, not a linearization used to place shapes (only regularization used conditional first-order density kernels).

The actual finite cover existence and uniform all-order normalized moment bound follow from separate colored covers per group: use fine h-blocks inside availability-aligned bins, one allowed real labeled point per contained interval and one of each available color per cut to cover crossings at the first cut of its start bin. Poisson counts per such block have uniformly bounded moments, total blocks O(1/h), fixed number of colors. Thus h C_h bounded at every higher moment; convergence in probability implies all fixed positive moment powers converge. Lower was §1. This completes (1).

## 6. Optional relation to pencil maps and carefully delimited scope

The nonlinear theorem uses smooth submersions on a neighborhood of each whole compact cell. It directly applies to any finite jointly labeled convex shape regions compact inside the open SPD disk on which chosen conic scalar index maps admit smooth real lifts, avoiding angular round centers (as needed for the map to be defined). Distinct projective pencil centers have pairwise rank failure exactly on their joining lines by c4_projective_pencil_transversality_final, hence these are Lebesgue-null on every full-dimensional shape cell; the cutoff step then handles them. Same-center families should instead be treated as one scalar group with marks/multiple origin processes, not as transverse directions. For circle-valued indices on arbitrary compact cells one would handle circular lifts and wrap cuts explicitly; the theorem above assumes real maps to avoid that global topological detail (on a convex cell separated from its angular pencil center, the angle admits a continuous smooth real lift).

This is still an ideal independent Poisson request model on these nonlinear coordinate cells. Actual C4 requests across different groups are derived from retained finite iid stocks and can be correlated across scalar bins within a group; the exact weighted scalar pressure transfer has been proved, but a global vertex-degree matching proof must address local field covariance without pretending independent superblocks there. True full-outside physical selector constraints may also form continuous rather than finite-cell mark sets, with possible delicate singular or boundary compatibility. The current theorem supplies a rigorous geometry/probability bridge, not those missing physical steps.

## Native controls

Standard-library Fraction checker verifies 1,800 exact multivariate quadratic conditional residual Taylor identities and 5,400 exact derivative residual identities for d=2,3,4; 10,000 exact transverse nonlinear strip fiber width bounds on two explicit smooth maps (x,xy) restricted x>=1/2 and (x+y²,y); and 2,500 exact elementary-kernel translation/dilation L¹ bounds as independent finite kernel sanity controls. Replay python check.py -> MATCH 1800 5400 10000 2500. The uniform conditional density proof, nonlinear pushforward approximation, compact submersion strip lemma, and matching extension above are analytical results, not inferred from these finite arithmetic tests.

Dependencies: c4_stochastic_affine_marked_transport_full_final/proof.md (complete availability/local colored policies and weighted matching), c4_stochastic_affine_foliation_unmarked_full_final/proof.md (explicit weighted dummy regularization and matching), c4_weighted_mark_pressure_capacity_final/proof.md (exact local capacities), c4_projective_pencil_transversality_final/proof.md (actual conic nonlinear scalar geometry). External primary matching theorem as previously verified: Pippenger in Alon--Yuster *On a hypergraph matching problem*, Theorem1.1, https://web.math.princeton.edu/~nalon/PDFS/ayhyper2.pdf.
