# Exact local two-ellipse global pressure and least unavoidable singular mass

## Main theorem

Consider the two distinct ellipse groups of the physical fixed-law construction, with sufficiently short retained exact conic arcs near their antipodal-normal anchors on a C∞ strictly positively curved oval (or any physical two-one-preferred-sign group model satisfying the precise local hypotheses in §1). Keep that local geometry but allow ANY fixed positive bounded arclength-comparable origin densities on the two short arcs. There are no other positive-mass conic atoms.

Let the original continuous weak-pressure LP coefficient be L (hence the exact actual full physical leading coefficient). On the first group's lifted scalar variable x and the second group's boundary-comparable variable r, let mu_A,mu_B be their independent ordinary pressure rate measures, with continuous AC cumulative functions A(z),B(z) and total masses C_A,C_B>0. The actual common PSD index region is the one-sided order relation

    r <= x .

Define

    d = max_z (A(z)-B(z))_+,
    m = C_A-d,
    D = { z in R : A(z)-B(z)=d }.

The cumulative functions include their constant tails, so the max exists, d>=max(0,C_A-C_B), and 0<=m<=min(C_A,C_B). Then the original full physical coefficient is EXACTLY

    L = C_A+C_B-m = C_B+d.                                 (1)

Not only does every globally optimal feasible measure have a quantitatively forced rank-one component, but its smallest possible rank-one mass is exactly

    min over all optimal supplies nu of nu({Q rank one}) = mu_A(D).         (2)

There is an optimal measure with precisely this rank-one mass and with its ENTIRE REMAINING part absolutely continuous in physical shape area, concentrated on regular SPD. Consequently

    an area-AC globally optimal supply exists  iff  mu_A(D)=0.              (3)

If mu_A(D)>0, no optimizer concentrated on regular SPD can attain L, even though the AC SPD infimum remains L by the earlier general theorem. Formula (2) recovers the previous analytic low-prefix equality counterexample (d=0, D contains its positive-mass prefix), and gives the full singular-mass classification for this local two-group family, including unequal total coefficients and arbitrary Borel maximal-deficit sets. It is not asserted for general overlapping three-or-more groups or actual other-index domains of different shape compatibility.

We prove it directly for the original continuous shape-measure pressure inequalities, not an assumed scalar-only replacement. Scalar marginal domination is necessary; the local actual compatibility and conditional shape decoration make precisely constructed couplings sufficient. The least-share optimizer need not be the increasing deterministic quantile coupling; we will explicitly replace its strict-order part by an area-AC coupling preserving EXACT marginals.

## 1. Exact physical geometry and demand laws of this local model

Here are the hypotheses, all verified for the fixed two-ellipse oval model of c4_fixed_law_forced_singular_global_optimum_final §§1–3 before its special density profile choices:

* The finite positive-mass conic bank consists of two ellipse atoms C_A and C_B in distinct common-index groups, retained on two short exact conic arcs. The actual Gamma is C∞ positively curved; the rest contains no positive-mass conic. Their preferred rank-one chord-normal endpoints coincide at one regular Q0 for the antipodal tangent anchors, with distinct projective pencil centers not collinear with Q0.
* With consistently chosen small lifted canonical doubled angular-index intervals J_A,J_B of their full retained pair sum supports, the joint index map admits a smooth local inverse Q(s,t) on the WHOLE sufficiently small product neighborhood. The two linear pencil equations on the physical trace-one plane are independent for every pair of supported values. Any compact joint graph point with these two given coordinates, even if singular, MUST use that unique inverse matrix. Thus no other shape or distant graph lifts share these given indices.
* The rank-one boundary curve in these coordinates is t=f(s), real analytic strictly increasing locally with derivative positive (each angle of A_i^T n strictly increases along physical rank-one direction because det A_i>0). Swap labels if necessary so that the actual normalized PSD region near Q0 is EXACTLY t<=f(s), strict inequality SPD and equality rank one. Let x=s-s0, and set r=F^(-1)(t-t0) where F(x)=f(s0+x)-t0. These transformed scalar coordinates are well-defined smooth increasing on the support intervals. Then physical compatibility of a common shape requires r<=x, and for EVERY supported coordinate pair with r<=x its unique real inverse matrix is actually PSD on that local region. The graph lift is regular for both ellipse indices even at rank one; at r<x the shape is SPD.
* For every such common shape matrix and every exactly matched origin pair on the corresponding atom's kept arc, the TRUE full-Gamma limiting double-contact polynomial is weak (indeed geometrically strict for distinct contacts). This is the established local geometry: both arcs and indices sufficiently near the anchors, exact conic plateau near origins, flat outward radial bumps on remaining nearby portions of each conic, positivity away from these regions by the Q0 supporting tangent square and compact continuity. Formula Delta(n·z-d)²+mu(|z|²-1) with mu>=0 gives actual outside positivity on these outward patches; at rank one the chord square excludes all other actual boundary contacts by strict convexity. This universal matched-origin rule is stronger than a few chosen pair feasibility constraints.
* Each individual scalar support also has a nonempty fixed inward shape-fiber subinterval of regular SPD matrices close to its own preferred rank-one branch, uniformly weak-compatible with ALL paired origins on its kept arc at that index. Indeed the same near-anchor compatibility proof uses only the own scalar match and Q sufficiently near common Q0, not the other index lying in its demand support. Along each own fiber choose u in a fixed small positive interior interval toward its round center. On these compact ranges every actual origin in the kept patch has true weak polynomial on full Gamma as above, and the scalar/transverse shape coordinate map is a local diffeomorphism. This gives a way to supply unmatched scalar demand using area-AC own-group mass.

These hypotheses describe a fixed genuine physical family of curves and short support arcs (the construction previously used a special analytically matched pair of densities to make a singular-only optimizer). Densities are now arbitrary subject to each fixed law's positive arclength comparability on the entire Gamma. As before both retained f_i are bounded densities on the whole fixed short canonical arcs, positive a.e. there (arclength coordinate derivative positive and law comparable), zero off their own arc up to null points. There may be nonconic background probability but no additional positive conic atoms.

Each is a one-preferred-sign ellipse group; its homogeneous local unweighted true pressure equals the ordinary unmarked renewal rate

    r_A(s)=c_* (f_A³*f_A³)(s)^(1/5),
    r_B(t)=c_* (f_B³*f_B³)(t)^(1/5).

These are continuous nonnegative, supported on their closed angular sum intervals, and positive on the corresponding open interior intervals by positive densities a.e. on each full retained origin arc. Circular sums are confined to the fixed small lifts. The two independent masses C_A,C_B are their integrals. Transform the first rate measure to x by translation, and the second to r by the strictly increasing smooth diffeomorphism t=t0+F(r). These two measures are our scalar mu_A,mu_B (not the original probability law, but pressure-demand measures). They are finite AC, atomless, compactly supported and positive almost everywhere on the interiors of their respective interval supports. In particular A(z)=mu_A((−infty,z]) and B(z)=mu_B((−infty,z]) are continuous; we will not need A,B differentiable everywhere. Numerical values or shapes of the rate profiles are not restricted by the proof beyond these facts. Their transformed support intervals need not coincide or start at the same coordinate, provided both stay in the stipulated local domain.

The original continuous LP on compact joint shape graph X still has every true shape-price inequality. We will derive (1)–(3) without replacing these by scalar tests unless actual universal geometry warrants sufficiency for the constructed measure.

## 2. Maximum partial order match of the two scalar pressure measures

Consider any nonnegative finite coupling pi on pairs (x,r) with its first marginal <=mu_A, second <=mu_B, and concentrated on r<=x. Write its mass M, its cumulative matched marginals A_m(z),B_m(z), and unmatched scalar measures a_un=mu_A-first(pi), b_un=mu_B-second(pi), with cumulative functions A_un,B_un. The total unmatched first mass is C_A-M; second mass C_B-M. Since r<=x,

    A_m(z) <= B_m(z) for all z,

as every matched x<=z has r<=z. Therefore

    A(z)-B(z)
        = A_m(z)-B_m(z) + A_un(z)-B_un(z)
        <= C_A-M.

Taking the maximum gives M<=C_A-d=m. Also m>=0 and <=min(C_A,C_B) from the definition of d (evaluate at the constant right tail A-B=C_A-C_B, and A-B<=C_A everywhere). The maximum d is attained: on some compact interval containing both supports A-B is continuous, with constant values on the two infinite outside tails, and zero on the left tail. The positive part notation is harmless as the maximum is at least zero.

This upper match bound is sharp. Construct the first matched submeasure mu'_A by removing its LOWEST d units of mass, and the second matched submeasure mu'_B as its LOWEST m units of mass. Their cumulative functions are

    A'(z)=max(A(z)-d,0),       B'(z)=min(B(z),m).            (4)

These are actual AC submeasures of the originals (truncate the continuous cumulative functions, or restrict each to the appropriate lower/upper quantile tail). Their total masses both m. Since B(z)>=A(z)-d and A'(z)<=m everywhere, (4) implies B'(z)>=A'(z) for every z. For m>0 couple them by their generalized increasing quantiles against Lebesgue mass dv on (0,m): x=A'^(-1)(v), r=B'^(-1)(v). The usual cumulative order implies r<=x. Its marginals are EXACTLY mu'_A,mu'_B, also when the cumulative laws have flat parts. Thus a partial match of mass m exists. For m=0 take zero coupling. This proves the exact maximal measurable order-match mass, independently of geometry; the coupling may be singular.

## 3. Lower bound for the full shape LP using marginal trims and their exact measure wedge

Let nu be any feasible finite shape measure of the ORIGINAL full continuous weak-pressure LP. Scalar tests psi(x_graph)=a(s_i(x_graph)), continuous nonnegative a on the corresponding circle, force its scalar index marginal to dominate the full pressure demand measure r_i(s)ds: at fixed macro s every local hit has this very scalar value, so its local pressure under this weight is exactly a(s) times its ordinary count rate. These scalar tests are continuous on the full compact joint GRAPH, including round lifts, and nonnegative. Continuous scalar measure tests characterize domination. Thus in canonical scalar coordinates and equivalently the above relabeled x/r coordinates (on their supports), nu's two projection measures dominate the desired demands. Its projection may have extra mass outside those support intervals.

Trim the two demands EXACTLY from nu: on each original scalar circle let

    a_i(s) = d[ r_i(s) ds ] / d[ (s_i)#nu ] (s).

Radon-Nikodym existence follows from domination, and 0<=a_i<=1 almost everywhere under its projection. Choose a measurable version with these bounds everywhere, zero off the demanded support. Define eta_i by the density a_i(s_i(x_graph)) with respect to nu. Then eta_A,eta_B <=nu, with scalar marginals EXACTLY their demanded measures (a direct pushforward integral); their masses are C_A,C_B. This trim is a scalar extraction ONLY; we do not assert eta_i individually feasible all continuous pressure tests, which is unnecessary for this lower bound.

Their common measure wedge tau and union are explicitly

    d tau = min(a_A(s_A),a_B(s_B)) d nu,
    d eta_union = max(a_A(s_A),a_B(s_B)) d nu.

Here tau is the greatest common submeasure, and eta_union<=nu; pointwise min+max of the two nonnegative densities equals their sum. Consequently

    tau(X) = C_A+C_B - eta_union(X)
           >= C_A+C_B - nu(X).                            (5)

Because tau<=eta_i, its two scalar projections are submeasures of the actual demanded marginals, and tau is concentrated on shapes whose BOTH coordinates belong to the chosen supported scalar intervals. For any such graph point the global unique local pencil inverse of §1 applies, including possible singular lifts; its physical PSD shape therefore has r<=x. Push tau forward to (x,r). It is a genuine partial order coupling of submeasures of mu_A,mu_B of mass tau(X), so §2 implies tau(X)<=m. By (5) every feasible nu has mass >=C_A+C_B-m. This uses actual shape graph geometry to constrain the shared submeasure; no distant graph lift or surplus scalar support point can escape the order bound. It also does not assume that all feasible nu are AC or regular SPD.

## 4. Matching upper bound using true weak compatibility and conditional shape supplies

Take a maximal order coupling pi of mass m from §2. Its marginal measures are submeasures of mu_A,mu_B. Because it pairs only supported x,r with r<=x, map it by the exact local index inverse to the actual PSD shape graph, giving a common measure tau. This is well-defined even when r=x, in which case the chosen physical shape is the regular rank-one boundary. By §1 each matched shape is true weak-compatible for EVERY origin mark of either group's retained atom at its exact scalar index. Its own marginal measures are exactly the matched scalar demand parts.

For the unmatched parts mu_A-mu'_A and mu_B-mu'_B choose actual regular SPD shape-area measures zeta_A,zeta_B with these EXACT scalar marginals, respectively. This uses the own-group uniformly compatible inward fiber subinterval in §1: at each scalar s in the demand support, choose a uniform conditional shape parameter in its fixed small SPD interior subinterval near the preferred rank-one branch, with the actual scalar density of the unmatched demand. The map from (s,inward parameter) to the physical trace shape plane is smooth rank two (own scalar submersion and nonzero fiber tangent), so the resulting measure is area-AC, by local chart change of variables. It lies on genuinely weak-compatible shape fibers for ALL marks of that own group at that s. These measures may happen to use shapes also useful elsewhere; no harm, we do not need to count additional overlap there.

Now eta_A^use=tau+zeta_A and eta_B^use=tau+zeta_B have EXACT own scalar pressure marginals, and all their shapes are actually weak-compatible for every own-origin mark at that scalar. For any continuous nonnegative psi weight, disintegrate eta_i^use under its own exact scalar coordinate. In the homogeneous local mark process at s, choose an ordinary min-count scalar interval cover (valid for one-sign ellipse pressure), and decorate each hit with any independent sample from that group's conditional shape law. Every matched mark is weak-compatible with the chosen shape by the true geometry just proved; all original overlapping temporal coverage remains valid. The count rate is r_i(s), so the weighted local pressure is at most r_i(s) times the conditional expected psi(x_graph). Integrate ds to obtain the original inequality

    ∫ P_(i,s)(psi) ds <= ∫ psi d eta_i^use.

This is valid for EVERY shape weight psi, since the conditional policy did not depend on it. In particular it is not merely scalar marginal sufficiency.

Therefore nu=tau+zeta_A+zeta_B dominates both such true group supplies, and is feasible for the original continuous LP. Its mass equals

    m + (C_A-m)+(C_B-m) = C_A+C_B-m = C_B+d.

Together with §3 this proves formula (1) exactly. This proof includes m=0, when the common measure is zero and both supplies are individually AC. By the general full coefficient theorem the same number is the actual physical full n^(6/5) palette coefficient for the fixed oval and law, not just an abstract order-matching result.

## 5. In any optimum, maximum-deficit cuts force singular mass

Let nu now be ANY optimal feasible measure. Apply the same exact demand trims eta_A,eta_B and wedge tau from §3. Since nu(X)=C_A+C_B-m, (5) yields tau(X)>=m, while every associated partial order coupling is bounded above by m. Thus

    tau(X)=m,    eta_union(X)=nu(X),    eta_union=nu           (6)

(the last follows because eta_union<=nu and equal finite total mass). This also gives the exact decomposition nu=tau+(eta_A-tau)+(eta_B-tau). Its matched projected coupling pi has the correct maximal mass m, and unmatched scalar measures a_un and b_un have respective totals C_A-m=d and C_B-m. Thus this argument identifies the actual wedge's matched mass and the actual remaining unmatched scalar masses of ANY optimizer, not just the specially constructed quantile coupling.

At every z in the closed maximal-deficit set D, use the identity from §2:

    d=A(z)-B(z)
       = A_m(z)-B_m(z)+ A_un(z)-B_un(z).

Here A_m-B_m<=0 by r<=x, A_un(z)<=d (its total), and B_un(z)>=0. Equality forces ALL three equalities:

    A_m(z)=B_m(z),       A_un(z)=d,       B_un(z)=0.           (7)

In particular the unmatched first measure is entirely at or below EACH such z, the unmatched second is entirely strictly above z, and the matched crossing mass is zero at each cut:

    pi { r<=z<x }= B_m(z)-A_m(z)=0
                        for every z∈D.                    (8)

This conclusion holds for arbitrary maximal set points, not only a single saturating interval. It applies also to d=0 (then A_un mass zero) and to unequal total masses.

We give the necessary measure-theoretic steps for arbitrary D, which can have intervals, isolated points, Cantor parts and unbounded constant tails. It is closed by the cumulative continuity, nonempty by the maximum existence. All scalar demand and matched/unmatched submeasures are AC, hence atomless. Choose a countable dense subset D0 of D in its relative topology (D as a real subspace is separable). By (7) the unmatched first demand has zero measure of (z,infinity) for every z∈D0. For any point x∈D other than at most its smallest point, there is some z∈D0 strictly less than x (choose a point of D below x and then use density; if that point is isolated D0 must include it). This remains true if D is unbounded below. Thus the union of these countably many null upper sets covers D apart from at most one point. The unmatched first measure is atomless, so it gives zero measure to all of D. In particular

    first(pi)(D) = mu_A(D).                                (9)

Next the set of LEFT-ISOLATED points of D (there is epsilon>0 with D∩(x-epsilon,x)=empty) is countable. For each such x choose a rational q in that preceding gap; x is the first point of D strictly after q, and one rational q determines at most one such x. This includes a possible smallest point. Since first(pi) is atomless, these points contribute zero. For a non-left-isolated x∈D and any r<x, there exists z∈D0 with r<=z<x (left accumulation gives some point strictly inside (r,x), then density). Hence the set of pairs r<x with x∈D not left-isolated is contained in the union over those countably many zero crossing events (8). It too has zero pi measure. Since all pi pairs have r<=x, we obtain

    pi { r=x, x∈D } = mu_A(D).                            (10)

This conclusion treats arbitrary Borel maximal-deficit sets and possible gaps of the cumulative distributions, not just exact equality on an interval. No uncountable union of probability-zero events was used, and atomlessness of the demand projections accounts for the countable endpoint/isolated-point exceptions.

Under the physical unique inverse, every pair with r=x lies on the rank-one PSD boundary by §1. Thus the common shape wedge tau has rank-one mass at least mu_A(D) by (10). Since tau<=nu, EVERY global optimum satisfies the same lower bound. In particular mu_A(D)>0 excludes any area-AC or regular-SPD-only optimizer. This proves the lower half of (2) and the necessary half of (3).

## 6. Build an optimum with exactly this singular mass and AC remainder

Return to the explicit truncated-quantile maximal coupling of (4). For m>0 write x(v)=A'^(-1)(v), r(v)=B'^(-1)(v) under Lebesgue dv on (0,m). These cumulative laws are continuous (truncations of continuous AC cumulative laws), so for almost every v (indeed at ordinary generalized inverses in the interior mass range)

    A'(x(v))=v,   B'(r(v))=v.

This equality holds even with flat intervals: the continuous cumulative attains v at the inverse point, and any quantile endpoint convention only concerns null mass values at plateaus. If this coupling has an equality pair x=r=z at v∈(0,m), then A'(z)=B'(z)=v. Since v>0 the truncation max in A' is on its positive branch A(z)-d; since v<m the min in B' is B(z). Thus

    A(z)-d = B(z), i.e. z∈D.

Therefore its entire diagonal mass is at most mu_A(D), since its first marginal is <=mu_A. Section 5 applies to every maximal order coupling directly by (7)–(10) and shows in this one it is at least mu_A(D). Hence its diagonal mass is EXACTLY mu_A(D), and no additional diagonal matching elsewhere is necessary. If m=0 then automatically mu_A(D)=0: equality d=C_A occurs only where A=C_A and B=0, and the atomless first measure assigns zero mass to its terminal CDF level set. One can then simply use the two independent AC supplies, as below.

The truncated coupling may still be singular in its strictly ordered part r<x (a deterministic quantile map usually is). We replace ONLY that strict part by a full area-AC coupling preserving both of its exact marginal measures. Split the maximal coupling pi=pi_=+pi_< by the diagonal and strict-order sets, measurable disjoint sets. The two marginals of pi_< are submeasures of the original AC pressure laws and are thus AC. Cover the open strict-order region {r<x} by countably many open rectangles I_n×J_n of the two scalar coordinates, with rational endpoints and strict separation sup J_n<inf I_n. Every strict pair has one such product neighborhood, so they cover its whole support as a measurable full set; the closure of each rectangle still lies in the strict order side. Make a disjoint Borel partition of this union by first membership, i.e. E_1=I_1×J_1, E_n=(I_n×J_n)\setminus earlier rectangles. Restrict pi_< to E_n. Let its two marginal measures be alpha_n,beta_n and total mass m_n (omit zero masses). Both are AC, concentrated respectively on I_n and J_n AND on the original legal scalar support intervals. Replace this subcoupling by

    pi'_n = (alpha_n ⊗ beta_n)/m_n.

This product is absolutely continuous with respect to two-dimensional scalar Lebesgue area, has exactly the same two marginals and mass m_n, and is concentrated in the full valid strict rectangle I_n×J_n (it need not stay inside the irregular partition subset E_n, which is not required). It also remains inside the original two scalar support intervals up to nulls because its marginals do. The countable sum pi'_< = sum_n pi'_n is finite area-AC, remains strictly ordered r<x, and has EXACTLY the original strict-part marginals by countable positivity. Keep pi_= unchanged. The resulting coupling is still maximal mass m, with identical full matched marginal measures mu'_A,mu'_B and exact same diagonal mass mu_A(D). This step is why strict-order coupling feasibility is enough to attain an AC portion exactly, not merely weakly approximate a singular quantile path.

Push the combined coupling to actual shapes by (x,r)->(s0+x,t0+F(r)) followed by the unique local inverse of the two pencil indices. On the strictly ordered region this is a smooth local diffeomorphism (F'>0 and joint inverse nonsingular), with actual SPD image by §1. Hence the pushforward of pi'_< is area-AC physical measure, concentrated on regular SPD in the chosen neighborhood; all its index pairs remain legal and every matched origin is true weak-compatible for every such shape, since §1 covered the ENTIRE legal local region, not merely the original quantile curve. The diagonal pi_= maps to the physical rank-one boundary at precisely its mass mu_A(D) and is the only singular shaped part of this common supply.

The unmatched scalar submeasures mu_A-mu'_A and mu_B-mu'_B remain exactly the original demand deficits from the maximum coupling. Decorate them by the actual compatible interior fiber-interval AC supplies of §4; all scalar mass is accounted for exactly, including any endpoints (which have null measure) and no count/mass increase. The entire resulting common bank measure is tau'_AC+tau_=+zeta_A+zeta_B, with total C_A+C_B-m=L. By the same conditional weak-decoration argument for the two retained group laws in §4, it satisfies EVERY original continuous pressure constraint. Apart from the prescribed diagonal rank-one component, ALL its parts are area-AC regular SPD. Thus its rank-one mass is exactly mu_A(D), attaining the universal lower bound from §5, and its entire remaining mass has no other area-singular portion. This proves (2) and (3).

## 7. Consequences and scope

Equations (1)–(3) are a complete coefficient and singular-optimum characterization for this physically local ordered two-one-sign-group setting, not a mere qualitative overlap test. The two scalar densities need not satisfy exact profile equality globally; any arclength-comparable law on the actual two kept conic arcs gives such continuous demand rates. If D has zero first pressure mass, a true area-AC optimal shared supply exists exactly even if the naive deterministic quantile match is singular along an interior curve. If D has positive first pressure mass, every optimum must spend that much rank-one mass; it is not just an artifact of a poor coupling choice. The previous fixed-law analytic convolution-prefix construction has d=0 with a positive-mass interval in D, hence proves actual physical nonattainment of a global AC optimum. The present theorem additionally characterizes the minimum unavoidable singular mass and shows an optimum with completely AC remainder can always be selected in this family.

The formulas remain local to the one-sided order geometry with universal matched-origin weak compatibility and available own-group interior fibers; they must NOT be extended to arbitrary interacting conic groups, opposite-sign local marked capacity, or support geometries with multiple disjoint inverse branches without proof. For this particular finite family the all-pair physical leading coefficient equality follows from the established general exact weak LP theorem, not from independently assuming every finite-stock real selector is its limiting contact polynomial.

Dependencies: c4_fixed_law_forced_singular_global_optimum_final for actual Gamma/local two-index one-sided physical geometry and universal weak compatibility; c4_continuous_weak_pressure_lower_final and c4_full_physical_weak_pressure_transport_final for exact original continuous pressure LP; exact ordinary renewal law and actual individual conic groups; standard elementary quantile order, Radon-Nikodym submeasure trims and countable-rectangle product coupling argument proved above. The new results are exact maximum order-match coefficient, exact forced rank-one mass via all maximal-deficit cuts, and the AC-optimality iff criterion.

## Exact native control

Standard-library Fraction checker: 850 piecewise-constant AC scalar density banks including unequal masses and exact prefix flats, 14,292 exact affine quantile overlay segments, 850 exact diagonal-mass-vs-maximal-deficit-area equalities, and 2,134 saturated-cut equalities. Also 300 arbitrary finite order-support supplies with RN-style marginal trims (6,266 exact min/max wedge and mass-bound checks) and 300 exact strict-rectangle product replacement marginal preservation controls. Replay python check.py -> MATCH 850 14292 850 2134 6266 300 300. The finite piecewise-AC quantile overlay (not atom-only discrete CDF tests) checks the precise forced mass formula. Arbitrary continuous/Borel deficit sets, countable rectangle AC coupling, and actual shape pressure feasibility are proved analytically above.
