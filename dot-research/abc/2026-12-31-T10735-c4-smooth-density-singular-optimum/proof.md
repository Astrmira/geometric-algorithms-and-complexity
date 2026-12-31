# Smooth strictly positive sampling-law strengthening of the fixed-law forced-singular-optimum theorem

## Claim

The fixed-law physical C4 example of c4_fixed_law_forced_singular_global_optimum_final can be chosen with a GLOBALLY C-infinity STRICTLY POSITIVE probability density with respect to arclength on its fixed C-infinity positively curved oval Gamma. Every global optimum of its exact continuous weak-pressure LP still places a fixed positive mass on the rank-one PSD boundary, so no area-AC global optimizer exists, despite the same AC infimum and the independent groups' AC exact optima.

This is not a limiting family of densities. The single final law may be taken smooth even across both endpoints of both retained conic arcs. We retain the exact analytic initial pressure equality and exact tail total/dominance identities of the previous proof; smoothing does not approximate these equalities.

## 1. Use smooth cutoff boosts preserving the exact prefix equations

Use the entire geometry/local boundary map and analytic convolution-root germ v of the preceding theorem. Its retained origin arcs are [0,a] and [0,b] in canonical parameter offsets, b chosen strictly smaller than the interval on which v is analytic and positive and v*v equals the required target. Let y0=b/4, x0=F^(-1)(y0), x_b=F^(-1)(b), r_max=F^(-1)(2b), a=2r_max, as before. To avoid density jumps, choose a fixed smooth cutoff chi_2(y) on a neighborhood of the second closed kept origin interval, with 0<=chi_2<=1,

    chi_2=0 for y<=y0,
    chi_2=1 for y>=b/3,

e.g. the standard flat smooth transition. Define its unnormalized cube density on [0,b] by

    g2(y)=v(y)[1+(M-1) chi_2(y)]     with M>=1.

On the entire kept interval it is smooth and positive, extends through both endpoints by the same formula (v analytic on a slightly larger interval; chi constant near each endpoint), and is bounded above/below by finite positive constants for each fixed M. As in the original proof, for convolution SUM 0<=y<=b both input variables lie within [0,b], and g2>=v gives g2*g2>=v*v=h_target(y). For y<=y0 exactly g2=v on all inputs, so equality to the target remains exact. Since chi_2=1 on [b/3,b], for sums y in [3b/4,b] the inputs both in [b/3,b] overlap on an interval of length at least b/12; there the contribution to g2*g2 is at least M² times a fixed positive bound times that length. Thus the integral of its fifth-root pressure up to y=b grows arbitrarily large as M->infinity. All inequalities choosing a finite M with B(x_b)>=A_base(r_max), C2>=C1_base remain unchanged, and the exact initial CDF equality through x0 is retained.

For the first arc choose P strictly between r_max and a and a smooth fixed cutoff chi_1 with 0<=chi_1<=1, chi_1=0 for z<=P, equal one on a nonempty final subinterval of [0,a] and in a neighborhood beyond its right endpoint. Put

    g1(z)=1+(K-1) chi_1(z),       0<=z<=a, K>=1.

It is positive smooth and extends through both endpoints by the same formula, constant near them. Since its boost vanishes at every parameter <=P>r_max, all convolutions at SUM x<=r_max remain exactly those of constant origin cube 1: h1(x)=x. Its fifth-root total pressure is continuous in K, equals the original baseline at K=1, and grows unbounded because of the nonempty final double-boost convolution region. Choose finite K to equal C2 by the intermediate value theorem. Thus the entire cumulative dominance and total matching argument of the preceding theorem applies verbatim: B(x)>=A(x) everywhere, exact equality on [0,x0], totals equal and positive. Neither required density discontinuities nor approximated equality.

## 2. Extend the prescribed positive densities smoothly to the entire fixed actual oval

The final Gamma of the earlier theorem has EXACTLY the two kept conic arcs and is a C-infinity smooth strictly positively curved curve. Each kept arc is wholly inside the originally larger exact conic plateau around its anchor. Immediately to either side of each kept arc, the curve was continued using a positive flat outward radial bump in the SAME canonical angular parameter p of that ellipse. In particular this parameter remains a regular C-infinity curve coordinate in an open neighborhood of each kept closed arc, including both endpoints: on such a neighborhood gamma(p) is the original affine circle parametrization multiplied radially by a smooth positive factor equal to one on the kept arc and flat-matching at its endpoints. Its speed |\partial_p gamma(p)| is smooth strictly positive (small radial C² perturbation preserves nonzero derivative). The two such neighborhoods can be chosen disjoint in the actual curve.

On the kept arc i prescribe its INITIAL (unnormalized) canonical origin density g_i(p)^(1/3) relative to dp as constructed above. Relative to actual arclength this is the positive smooth density

    rho_i(p) = g_i(p)^(1/3) / |\partial_p gamma(p)|.

Because g_i extends smoothly and positively past its endpoints (§1), and the same local p coordinate and nonzero speed extend smoothly across the actual flat radial joins, rho_i is a genuinely C-infinity positive function on an open curve neighborhood of each whole kept closed arc, not merely a one-sided expression. In particular all arclength-density jets at each endpoint can be matched by this SAME local continuation; no interpolation that would alter the retained profile is needed.

Choose two disjoint slightly larger such neighborhoods and smooth nonnegative cutoffs zeta_i on the compact smooth actual closed curve, supported in those neighborhoods, equal to one on an open neighborhood of each entire kept closed arc, and bounded by one. Such cutoffs exist by finite smooth bump charts on the curve. On their supports use the above extended positive rho_i. With any fixed positive constant rho_0 on the whole curve define

    rho = (1-zeta_1-zeta_2) rho_0 + zeta_1 rho_1 + zeta_2 rho_2.

Disjoint cutoffs ensure nonnegative coefficients adding to one everywhere. The result is a globally positive C-infinity arclength density; its initial total integral Z=∫_Gamma rho ds is finite strictly positive. On each kept arc it equals EXACTLY the prescribed rho_i. The complement of kept arcs contains no other positive-arclength conic atom, by the fixed geometric construction, so its values influence neither retained conic origin profile except through the common normalization.

Normalize the whole density by Z. It is continuous positive on compact Gamma, hence arclength-comparable with a finite positive lower bound and finite upper bound. Its actual retained canonical densities on the two arcs are precisely f_i=Z^(-1) g_i^(1/3), and no additional marked atom density occurs outside the two arcs. Their exact conditional convolutions f_i³*f_i³ are Z^(-6) times g_i*g_i; pressure densities and cumulative masses are all multiplied by the SAME Z^(-6/5). This common positive scaling preserves exact prefix equality, cumulative order and total equality. It also leaves the positive forced prefix mass positive. All actual nearest-guard and nonconic residual requirements are covered by the same established full physical LP theorem.

Consequently the original global optimality and rank-one saturation proof applies unchanged: there is a shared feasible measure of the exact common coefficient C by the quantile ordered coupling along the true PSD local inverse, any optimizer has both exact scalar pressure marginals, equality of cumulative laws on a fixed positive interval forces r=x there, and this is the physical rank-one boundary. Thus global AC optimizer nonattainment occurs even with one fixed globally smooth strictly positive sampling law.

## Scope

The strengthening changes ONLY the two density boost profiles and their extension on the nonconic remainder, not the curve geometry, analytic root argument, local physical compatibility, or marginal coupling proof of the previous theorem. It does not claim an analytic density (the smooth cutoffs are flat), nor an AC global measure of mass precisely L.
