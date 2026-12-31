# Marked shape-transport lower principle for the full leading free-SPD palette of multiple conic atoms

## Result

On a fixed C² positively curved oval Gamma with arclength-comparable iid law, let E(P_n) be the unrestricted physical SPD all-pair palette, testing every actual outsider. Let M=n^(6/5). We give a continuum measure LP LOWER bound for its asymptotic normalized cost. Unlike the plain sum-index marginal lower, the new bound retains the entire physical double-contact polynomial of a pair, and hence detects compatibility failures even for atoms with identical scalar shape indices. It allows arbitrary finite groups of the genuine positive-arclength conic atoms; their groups may use calibrated common indices (including opposite-sign common-asymptote hyperbolas, for which a common usable rank-one conversion NEED NOT exist). This is not asserted to be an exact coefficient for general families.

For each selected atom i use a fixed canonical parameter u_i (circle turns, parabola t, or log t on a hyperbola branch), and let f_i be the bounded subprobability density of mu retained on that atom in this parameter. A group g of atoms may instead use any of the common calibrations already proved in c4_common_index_multi_atom_exact_constant_final (including the opposite-sign hyperbola ratio calibration, which uses the same necessary index). Every atom can always be a singleton group. Assume for clarity finitely many groups partition a chosen finite atom collection; any potentially stronger union of several such LPs also remains a valid lower bound.

Let I_g(Q) denote the appropriate common scalar index on trace-one SPD matrices, undefined only at the ellipse group's round transformed matrix if a group is of that type. Form the compact closure X of the joint graph

    (Q, I_1(Q),...,I_G(Q)),

where Q SPD trace one, with all round exceptions omitted, and each index ranges in its circle (period 1) or compactified real line [-infinity,+infinity]. For x in X write Q(x) and s_g(x) for its coordinates. For each atom i in group g, and each pair of parameter centers p,q (on its fixed compact parameter hull), define its limiting double-contact quadratic F_i(Q;p,q) when I_g(Q)=p+q, in the sense of the closed graph; see §1. This is a true quadratic of physical shape Q with possibly singular limiting Q, whose roots on the conic double at p,q. Define its genuine limiting compatibility requirement

    F_i(Q(x);p,q)(z) >= 0 for EVERY z on Gamma.                 (1)

For each group g choose symmetric finite unions D_i of compact parameter rectangles in the atom pair-origin space (p,q), one per member i, allowing empty choices. These can be from any countable dense rational rectangular bank in each fixed compact parameter hull, including the full square, with circle wraps split into ordinary chart cells. Let D denote that collection. Let J be any compact interval in the finite sum support of group g (closed circular arc, or whole circle allowed) from a countable dense endpoint bank. Define the compact set

    V(g,D,J) = {x in X:
         exists i in g, (p,q) in D_i,
         s_g(x)=p+q belongs to J,
         and (1) holds }.

Use ordinary or cyclic sum as appropriate. Define its marked renewal requirement

    w_(g,D)(s)=sum_(i in g) integral f_i(p)^3 f_i(s-p)^3
                                       1_D_i(p,s-p) dp,
    b(g,D,J)=c_* integral_J w_(g,D)(s)^(1/5) ds,
    c_*=(15^(1/5) Gamma(6/5))^(-1).                           (2)

Then consider the nonnegative finite-measure LP on compact X,

    L = inf { nu(X):
            nu(V(g,D,J)) >= b(g,D,J)
            for every group g and every D,J in the above bank }. (3)

The feasible set is nonempty; L is finite, and for every eps>0

    Pr(E(P_n)/M < L-eps) -> 0,
    liminf E[E(P_n)]/M >= L.                                  (4)

Every actual subsequential weak limiting empirical palette law in this compactified graph, whenever its constraints are passed to the limit as described below, must obey (3). Countably many genuine atoms may be handled via the supremum of these finite lower bounds. The physical support restrictions in (3) are necessary, not claimed sufficient. The individual renewal pressure (2) uses the true retained guard law (all retained neighbors, NOT merely points in D_i); marks select pair identities only.

Taking D_i full parameter squares and dropping (1) gives the plain scalar marginal transport lower. Keeping (1) permits lower bounds from disjoint feasible shape subsets even if their scalar indices coincide. It is a genuinely stronger type of obstruction, as seen in the independently established opposite-sign hyperbola example.

## 1. The limiting contact quadratic on the shape graph

We give the construction in canonical coordinates, with the fixed invertible affine congruence returning it to physical coordinates. Thus shape matrices in these formulas are the canonical transform of the actual trace-one Q; their traces need not equal one. All canonical parameter hulls are compact; for a hyperbola the t coordinate is bounded away from zero and on one branch by the previous convexity/atom theorem. Canonical affine maps and the common calibrations are fixed and continuous.

A. **Ellipse.** In unit circle angle theta=2pi u, a nonround transformed canonical shape T has eigenvalue gap Delta>=0 and larger-axis angle phi, with scalar doubled-axis index 2phi/(2pi) modulo 1. For four roots r_j in angle radians (extra roots plus selected endpoints) satisfying (sum r_j)/2 = 2phi modulo 2pi, the exact shape restriction is

    4 Delta product_j sin((theta-r_j)/2).

Its highest Fourier component is (Delta/2) cos(2theta-2phi), so the remaining constant and first harmonics uniquely determine an actual affine adjustment to the canonical quadratic, as proved in c4_two_atom_exact_max_sharing_final. For the limit roots (2pi p,2pi p,2pi q,2pi q) this formula is single-valued, even across circular lifts (a double lift change multiplies two signs, canceling). It defines F_i continuously in Q,p,q subject to s_g=p+q. If T is round, Delta=0, the restriction is zero identically and the same unique affine adjustment gives the multiple of the circle equation. This is allowed as a limit, not a claim that round shapes realize finite guarded requests.

For finite guarded requests the exact retained scalar-window condition and the equal-boundary criterion give such a four-root representation even if roots from separate guard intervals use different lifts. To see there is no ambiguity, use an unwrapped circular lift placing the two disjoint small guard neighborhoods in a period; both roots in each neighborhood are lifted coherently. The finite polynomial has the indicated four roots counting multiplicity and highest component; the product sign is the positive one forced by positivity at retained guards. Equivalently this is the exact previously proved circle doubled-index characterization, with the extra roots obtained from it. When all four nearest retained parameter gaps tend to zero, the polynomial coefficients converge to the displayed double-root form independently of these lift choices.

B. **Parabola.** In (t,t²), a finite guarded request has exact equal-boundary polynomial restriction

    Q22 (t-r1)(t-r2)(t-r3)(t-r4),

where each selected parameter p,q is one of the roots and the extra two are within their respective guard intervals. Its fixed quartic/cubic coefficients match Q if half the four-root sum equals -Q12/Q22. The three lower coefficients uniquely determine the affine adjustment. Limit double roots give Q22 (t-p)^2(t-q)^2; if Q22=0 in a finite-index limiting shape, Q12=0 also, so this polynomial and the adjusted affine coefficients remain well-defined. For parallel-axis common calibration u=a t+b/2 in the shared physical graph y=a t²+b t+c, use the inverse fixed affine parameter and the same coefficient calculation (or the fixed affine map to canonical parabola). All terms depend continuously on closed graph data with finite s_g=p+q.

C. **Hyperbola.** In (t,1/t), t>0 after a fixed affine change, multiply the shape restriction by t², giving

    Q11 (t-r1)(t-r2)(t-r3)(t-r4).

Its leading and constant coefficients must equal Q11 and Q22. The exact window index I=half log(Q22/Q11) equals half the sum of log roots. The remaining three coefficients uniquely determine affine adjustment (including the fixed cross term in the t² coefficient). Limit double log-roots p,q yield Q11(t-exp p)^2(t-exp q)^2. Finite s_g implies the fixed positive bounded root product, so the leading/constant relation holds by continuity (if necessary at a boundary Q). For shared chart (x-a)(y-b)=c, use u=log|x-a|-(1/2)log|c|; sign branches and c are fixed, and continuous inverse parameter maps convert to this same canonical formula. In particular opposite signs of c still have a common diagonal ratio index, even though the underlying true selector sets differ.

These formulas make the map (x,p,q) -> F_i(Q(x);p,q) continuous on its compact admissible graph s_g=p+q. They also show that any equal-boundary selector of a finite guarded retained pair against the whole actual stock, with all four nearest retained gaps tending to zero, has its affine coefficients converging along any subsequence with (x,p,q) converging to such a limiting F_i. This follows from the four roots of the retained restriction, as proved in the earlier exact conic-window theorem: positivity at guard endpoints plus a selected zero forces two roots counting multiplicity inside each disjoint guard interval; all four exhaust the polynomial. The shape alone fixes the leading/cubic or leading/constant coefficients, and affine coefficients are uniquely determined by the remaining ones. For the circle see A. Actual strict interiors can be turned into equal-boundary strict outsider inequalities without changing Q by the earlier exact boundary-separation interpolation: mix the strict selector with the same-shape quadratic centered at the larger-valued selected site until the values of both selected sites agree, while all outsiders still exceed that selected value; subtract it.

Because all actual curves are compact, each condition (1) is closed in the admissible set (the minimum over Gamma of the continuous quadratic is continuous in its finite coefficients). The parameter rectangles and J are compact, so V(g,D,J), as the projection of a compact set, is indeed compact. No strict positivity or nondegeneracy of limiting F_i is assumed.

## 2. Actual finite selectors are forced near this closed set

With probability one iid draws are dense in Gamma in the following useful uniform sense: the Hausdorff distance of P_n from Gamma tends to zero. For every fixed radius take a finite cover of Gamma by balls with positive mu mass; each such ball eventually contains a draw almost surely (or union bound exponentially small miss probabilities and Borel-Cantelli). Intersect the countably many radius events. The law has everywhere positive arclength density in this sense. Also no point lies simultaneously on two distinct conic atoms almost surely, since their intersections are finite.

We formulate a deterministic compactness implication on any sequence of finite stocks whose distance to Gamma tends to zero. Fix g,D,J, and a tolerance eta>0. For all sufficiently large stocks of this sequence, every guarded retained pair of the specified origin D_i with its window wholly in J and all four retained gaps tending uniformly to zero has the following property: every physical SPD selector of that pair against the whole stock has its graph point within eta of V(g,D,J). Here graph points at round exceptions can be avoided by the perturbation below.

If not, take a violating sequence of shapes and endpoint pairs; pass to a convergent subsequence in X and the compact origin rectangles (finitely many member labels). The exact window forces s_g=p+q at the limit, since its width and each gap tend to zero, and s_g lies in J by containment. By §1 the shape-Q equal-boundary physical quadratic coefficients converge to F_i. Each finite polynomial is nonnegative on ALL stock points (zero at its selected endpoints, positive otherwise). Since the sample is uniformly dense in the compact Gamma and convergence of the polynomial coefficients is uniform on Gamma, F_i>=0 on Gamma. Thus its graph point belongs to V(g,D,J), contradiction to eta separation. This argument uses no continuity of the sample-dependent selector family beyond the derived coefficient convergence, and works with singular limiting Q or coalescing selected sites.

A finite actual palette may always be perturbed, shape by shape, avoiding the finitely many round exceptions of selected ellipse groups without increasing its cardinality or losing any assigned finite requests: take each request's strict actual quadratic selector, then sufficiently small change of its same SPD shape preserves the strict selected/outside signs using the same affine terms. Take the minimum of finitely many tolerances, preserve trace normalization and SPD openness, and choose a perturbation outside the finite exceptional matrix set. Unused shapes can be dropped. Thus an optimum admits graph points with all indices defined. No global uniform perturbation margin over n is required.

For later probability use, fix any C>0; the implication holds uniformly for all specified pair windows of width at most C h, h=n^-6/5, because each of its four half-gaps is at most that width and hence tends uniformly to zero. The almost sure density statement then makes the corresponding near-V necessity hold eventually almost surely for each fixed eta,C. If V is empty, it means no such requests can eventually have a valid selector, and their rate in (2) must be zero by existence of real thin ellipse per request; nothing problematic is hidden by an empty support constraint.

## 3. Marked renewal packing of narrow intervals

We adapt the already fully proved real-line/circle bounded-density renewal theorem c4_line_conic_renewal_single_atom_constant_final. Here windows of selected guarded pairs are retained exactly as before, but only pair origins (p,q) lying in D_i are counted; the guard gaps still come from the FULL retained atom process rather than a restricted stock of origin cells. Choose the union across all members of group g in the same index coordinate, using its calibrated parameter and subprobability density. For any fixed L>0, in a block [s0,s0+Lh] of the common scalar index, consider the maximum packing of these marked windows wholly contained in that block.

The local limiting interval process is Poisson with intensity

    (4/3) w_(g,D)(s0) ell³ dv d ell,

where v is scaled start, ell scaled length, and w is (2). The old argument transfers with the following checks.

For a given atom process Poisson intensity n f_i, the leading matching-separated factorial-moment term in that proof contains six factors of f_i (two chosen centers and their four guards) and the eight prefactor per unordered pair, followed by the length-simplex ell³/6. The only new factor is the indicator of origin D_i evaluated at the two chosen centers. A finite union of symmetric compact rectangles can be split along finitely many parameter endpoints into a finite collection of disjoint product cells (boundaries of zero intensity). Thus in the leading integral each chosen center density may be multiplied by its corresponding cell indicator; the guard densities are unchanged. The uniform L¹ translation estimate used in the old factorial proof applies to each such bounded integrable modified center density as well as to f_i. Consequently leading pair intensity is exactly (4/3) integral f_i(p)^3 f_i(s0-p)^3 1_D_i(p,s0-p) dp times ell³ dv d ell, and convergence is uniform in s0 over its compact sum domain. Each such integral is a finite sum of convolutions of bounded integrable densities with cell indicators, hence continuous in s0 by the same L¹ translation bound. Symmetric origin sets are necessary to avoid miscounting unordered pairs; equivalently one randomly oriented endpoint per pair has density integrated over the full p domain with the old factor 1/2 already present.

The nonmatching repeated-endpoint and near-site cluster bounds of that proof remain unchanged, since origin indicators only decrease their contributions. Its required witness guards still refer to the entire retained atom process; never to a smaller origin cell. Distinct atom processes are independent after Poissonizing the original iid trials (their positive mass subsets are disjoint up to null intersections). Therefore the finite union of their local interval processes converges to the sum-intensity Poisson process, exactly as in the common-index union theorem. Within each atom the old selected-site/cluster rank argument is still essential; no independence of windows sharing guard sites is assumed.

The block's maximum contained packing functional has continuous limiting law and mean with uniform bounded second moment, using the old finite Poisson configuration argument (no equal endpoints or boundary hits a.s.). Its limiting expectation is E Z_L(w_(g,D)(s0)), where Z_L(w) is the renewal packing count on a line block of length L with the indicated homogeneous Poisson intensity. As L->infinity, E Z_L(w)/L -> c_* w^(1/5), with uniform domination on bounded w. This is the old exact earliest-finish renewal calculation Pr(T>t)=exp(-w t^5/15). Empty w causes zero count and no issue.

To transfer to fixed-size trials and high probability for the sum of block optima, proceed explicitly. Partition J into disjoint full blocks of length Lh, leaving a bounded number of remainders shorter than Lh (one for an ordinary interval, at most two for a cyclic lift). Fix these deterministic blocks; let Z_(n,L,D,J) be the sum of their maximum contained marked-window packing counts on the actual stock. All those packed windows are wholly in J, width at most Lh, and mutually disjoint open intervals across blocks. This statistic is inclusion-monotone when adding draws: previously guarded nonadjacent pairs remain guarded nonadjacent, their true windows shrink, their origin indicators are unchanged, and every already packed window stays inside its block. Thus Poisson trial counts of means (1±delta)n compare it to fixed n with exponentially small error under the same trial coupling, using deterministic bound N². Here h remains n^-6/5 and the local intensity acquires factor (1±delta)^6 in the old matching prefactor; letting delta->0 gives the same continuous block mean limit. Summing means and Riemann integrating for fixed L gives

    E Z_(n,L,D,J)/M -> (1/L) integral_J E Z_L(w_(g,D)(s)) ds.

For concentration choose one optimal packing in each block and unite them. Deleting any one retained site may affect only packed windows for which it is one of the two endpoints or their four immediate retained neighbors. All other packed requests and windows remain identical, still in their old block and with their old origin markers; the deletion loss of Z is bounded by this affected count. Thus the sum of deletion losses is <=6 Z, and each loss <=3 n (a site can be an endpoint or immediate neighbor of at most its two adjacent retained potential endpoints, each with at most n partners; atom groups are disjoint). For independent replacement of a trial compare the two stocks with the common deletion stock; nonnegative deletion losses give squared replacement difference at most the sum of their squares. Efron-Stein as in the old proof gives

    Var Z <= sum_i E[(deletion loss_i)^2] <= 18 n E Z = O(nM)=o(M²).

This uses monotonicity and a fixed block partition even with D markers; it does not rely on independence of blocks. If a draw is not in any selected atom its loss is zero. Therefore for every fixed eps>0 one can take a sufficiently large fixed L (then n->infinity) to obtain, with probability tending to one, a disjoint marked packing of windows wholly inside J, all with width <=Lh, of cardinality at least

    (b(g,D,J)-eps) M.

This is the necessary marked renewal mass in (2). We do not claim any marked transverse covering upper in this step.

## 4. Empirical measures and the compact LP lower

For each realized stock choose any minimum actual shape palette, perturbing as in §2 if needed to avoid round exceptions. Write nu_n for its empirical measure on X with one mass 1/M per palette shape. No measurable choice of optimal palette is needed: all inequalities below hold simultaneously for every such perturbed optimal palette, and the scalar random event in (4) is well-defined by the finite feasibility criterion. If desired use a countable dense rational SPD palette because feasibility is open; minimal cardinality over this countable bank agrees with the optimum.

Fix one constraint g,D,J, an eta>0, and eps>0. Choose the fixed block L of §3 with packing cardinality lower b-eps whp. On the simultaneous eventual compactness event in §2, every palette shape which serves its associated packed request lies in the closed eta-neighborhood V_eta of V(g,D,J). One shape can serve at most one member of that disjoint packing, because its SINGLE group coordinate must lie in that request's scalar window. Thus

    nu_n(V_eta) >= b(g,D,J)-eps

with probability tending to one. This conclusion is uniform over the whole optimal palette because the exact physical necessity and the block packing are independent of the palette choice. For any finite constraints the simultaneous event also holds whp.

For completeness use compactness to pass this to the countable LP without assuming empirical measures converge in advance. On the compact metric X, nonnegative measures of mass at most C form a weakly compact space. For each closed V the functional nu->nu(V) is upper semicontinuous by Portmanteau, so its lower-bound constraint is closed. Suppose a fixed c<L. If no feasible measure of mass<=c, the finite intersection property gives a finite subset of exact constraints already infeasible there. Moreover for all sufficiently small eta,eps>0 their relaxations nu(V_eta)>=b-eps remain infeasible: otherwise take eta_j,eps_j->0 and weakly converging measures of mass<=c. For any fixed r>0 eventually V_eta_j subset of the closed V_r, so Portmanteau yields limiting nu(V_r)>=b. Letting r down to zero and using continuity from above of finite measure gives nu(V)>=b for every selected finite constraint, contradiction. But whp every empirical optimum measure satisfies exactly these finitely many relaxed constraints; thus Pr(E/M<=c)->0. This proves the probability assertion (4) (trivial if L=0), and the mean lower by nonnegativity.

Nonempty feasible set and finiteness are not assumptions. The previous universal physical all-moment upper bounds imply a uniform finite bound on E[E(P_n)/M], so by Markov there is a fixed C with Pr(E/M<=C)>1/2 for all n. For each finite collection of constraints, choose eta,eps arbitrarily small and n large so the empirical inequalities hold together with positive probability on E/M<=C. Take limiting weak measures and eta,eps->0 in the preceding compactness argument to get a measure of mass<=C satisfying each such finite collection. The finite intersection property inside the weakly compact mass-bound space gives a measure satisfying all constraints. Thus L<=C. The same argument shows the infimum is attained because the feasible set is closed and mass is continuous, restrict to bounded mass.

Any weak empirical limit actually obtained along a sequence where the relaxed constraints hold with eta,eps->0 for the whole countable bank obeys them exactly. Such subsequences with probability-one validity can be extracted from the convergence-in-probability statements by a diagonal Borel-Cantelli subsequence as needed. No claim is made that an arbitrary prechosen full sample path of empirical measures has almost-sure convergence or that this LP is sufficient for realizability.

## 5. Scope and examples

If discard the physical requirement (1), V reduces simply to the index preimage of J whenever there is an origin pair in D with that sum. For full origin squares the inequalities force the usual marginal measures to dominate the individual (or common-index union) renewal density; the density vanishes off their sum support. Indeed rational intervals generate its integral domination over Borel sets by regularity. Keeping the physical requirement gives stronger necessary localized masses. For example, in the fixed symmetric opposite-sign hyperbola oval, choose the cross-arm origin rectangles sufficiently close to the two anchors. Their limiting double-contact polynomials (as computed independently) require opposite, strictly separated signs of Q12 after accounting for the designated midpoint outsider. Hence the V sets for the two cross-arm origins are disjoint even though their scalar index neighborhoods coincide. Both masses must be paid separately. The same group's unrestricted available rank-one common-index union is instead correct in the same-sign family. Thus this theorem incorporates real physical compatibility distinctions absent marginal smoothing alone.

In the constructed transverse two-short-ellipse-arc example we independently proved exact maximal sharing by a deterministic physical compatibility rectangle. The LP lower includes both individual masses, so it is sharp there by that actual upper. These cases do not establish the LP's sufficiency in general: local marked windows may impose coupled cover constraints beyond a single subset packing inequality, and transverse microscopic matching of many families could add restrictions invisible to continuum marginal supports. An exact homogenized marked transport characterization remains a deeper separate question.

## Native controls

The standard-library Fraction checker independently verifies marked convolution superposition and its integrated mass identity on piecewise constant densities (4 exact integrals, 480 sum slices). It checks explicit limiting double-contact restrictions of circle, parabola (including rank-degenerate Q22=0), hyperbola (including rank-one off-diagonal endpoints), and the genuine opposite-sign hyperbola midpoint exclusion. Replay python check.py -> MATCH 4 480 6936 6936 5070 9. The probabilistic and compact LP proofs above establish the theorem, not the finite checker.

Dependencies: c4_line_conic_renewal_single_atom_constant_final/proof.md (complete local factorial/renewal/variance proof); c4_common_index_multi_atom_exact_constant_final/proof.md (common-index calibrations and independent Poisson union); c4_conic_atom_leading_decomposition_final/proof.md (exact retained conic windows); c4_two_atom_exact_max_sharing_final/proof.md (circle root-product continuity); c4_positive_curvature_oval_power_final/proof.md (actual equal-boundary criterion and universal moment upper); c4_opposite_hyperbola_index_obstruction_final/proof.md (independent genuine physical sign obstruction). 
