# Universal cubic-jet trace leading coefficient under every comparable law and fixed positive perturbations

## Theorem (strict strengthening of cubic-jet trace count)

Consider the same real-analytic oval germs with first nonconic residual a nonzero pure cubic Fourier harmonic as in c4_cubic_jet_trace_count_uniform_final. In angular coordinates of the normalized initial circle, let θ_i be iid from ANY fixed measurable density f on circle with 0<c≤f≤C<∞ a.e., integral1 (no continuity or uniform rotation assumption). For fixed integer k≥2 let T_k(e,n) count distinct strict k-point subsets realizable by some actual unrestricted SPD ellipse on x_e(θ_i), with every real outsider tested. For sufficiently small fixed e0>0,

    sup_(0<e≤e0) E | T_k(e,n)/n² − k(k−1)/4 |^u →0

for every fixed real u>0. The same leading count for tangent (1) at effective e=0. In particular this leading coefficient holds for EVERY fixed small positive analytic deformation e, not just e_n→0, and uniformly across arbitrary deterministic e_n∈(0,e0] even with no limit. Exactly physical circle instead has deterministic ≤2-run count giving coefficient (k−1)/2 for any law with a.s. distinct stock. For k=1 count n.

For uniform angular law, previous theorem gave finite-n rotation expectation of extra 3-run traces with relative O(e) correction; here asymptotic leading coefficient has NO such correction (even e held fixed), and arbitrary comparable density gives same coefficient. The reason is a degree-one change-of-variable cancellation on a regular triple-contact surface: desired tritangency equation has a unique branch r=g_e(p,q) on circle, each p↦g_e(p,q) and q↦g_e(p,q) degree −1 diffeomorphisms. Real local guard spacings carry inverse density factors which cancel exactly with surface projection Jacobians. This is genuinely geometric/topological stochastic universality for trace COUNT, not shared-shape covering optimum/pressure. No claim of exact finite-n expectation for nonuniform law or actual fixed e>0, nor arbitrary leading harmonic, nor growing k.

We use already established exact physical trace structure at small e: ≤2 cyclic selected runs always realizable, ≥4 never; exactly3 requires six transition roots satisfying normalized analytic discriminant F_e and correct odd-orientation branch. Uniform max-zero and bounded-SPD-witness geometry, including arbitrarily tiny gaps and collisions, are from prior cubic-jet theorem. This addendum proves general contact-surface expectation and all moment concentration. 

## 1. Analytic doubled-root graph and its three projection degrees

Recall from c4_cubic_jet_trace_count_uniform_final that after analytic conic blowup (scale δ_e>0 and h_0=2cos3), full effective space V_e is span of five analytic low functions Φ_e=(1,x_e1,x_e2,x_e1²−x_e2²,2x_e1x_e2) and h_e. Uniformly small e (including effective tangent zero), max real zeros counting multiplicity of nonzero low/full functions 4/6. Strict 3-run feasible iff one chooses six distinct roots in its true open transition gaps with normalized discriminant F_e(ρ)=0 and correct orientation. F_e is determinant evaluations divided by trig Vandermonde and a fixed constant, jointly analytic through all root coincidences and seam (individual 2π shifts sign, double shifts periodic). It is symmetric in root variables (both numerator and denominator alternating), with

    F_0(ρ)=sin(Σρ_i/2),       ||F_e−F_0||_(C^j)=O_j(e)

on compact lift domains for each fixed j. All α=1 six-root solutions have bounded B uniformly and actual SPD for e>0 small, desired sign branch deforms from Σρ_i/2 odd multiple π (first entering root order). These properties were rigorously proved prior, not assumptions of genericity of a particular stock.

Define doubled-start analytic scalar on circle^3

    G_e(a,b,c)=F_e(a,a,b,b,c,c).

It is genuinely periodic in each of a,b,c and symmetric; at zero G_0=sin(a+b+c). Uniform C² closeness O(e). For all sufficiently small e and each a,b, exactly two simple c-roots near c≈−a−b and c≈π−a−b, respectively. Proof as in previous rotation branch: fixed small neighborhoods of sin zeros, derivative magnitude lower and fixed sign there, signs at endpoints opposite, outside |G_0| bounded away zero, all preserved for e small. Denote desired branch

    c=r_e(a,b) near π−a−b mod2π.

Well-defined analytic map on circle^2 (local lifts), symmetric in a,b; unique branch near reference, implicit G_c≠0. At this branch all G_a,G_b,G_c are negative and bounded away zero in consistent lifts (near cos(π)=−1), magnitude uniformly bounded above. Define A_i=|G_i(a,b,r_e)|, i=1,2,3. Then

    ∂_a r_e =−G_a/G_c<0,    ∂_b r_e =−G_b/G_c<0,

each magnitude bounded uniformly above/below. Since r_e is uniformly close as circle map to π−a−b, each map a↦r_e(a,b) for fixed b and b↦r_e(a,b) for fixed a has topological degree −1 (homotopic by lifting small angular difference). Together with nonzero negative derivative everywhere, a degree −1 local diffeomorphism of circle is one-to-one and onto, smooth circle diffeomorphism. Thus along this graph ALL three projections onto two coordinates are one-to-one covering degree1 in absolute value; specifically both change-of-variable identities

    ∫ f(r_e(a,b)) |∂_a r_e| da = 1  for each b,
    ∫ f(r_e(a,b)) |∂_b r_e| db = 1  for each a              (5)

hold for any integrable angular density f normalized, no continuity needed.

Uniform real-root neighborhoods: |G_e(a,b,c)| ≥ c0 times circular distance from either of its two c-roots, by monotonic lower derivatives in neighborhoods and bounded-away value elsewhere. By symmetry same statement when varying any one coordinate with other two fixed. On desired branch Σ doubled root angles/2 near an odd π, so for six distinct roots sufficiently close to copies of a,b,c near that branch the orientation of α=1 full restriction is correct on F_e=0. On even branch neighborhoods it is wrong, by prior continuation of simple zeros from cubic sign. This parity assertion is invariant under moving first entering run to another (two root lift shifts, sum/2 changes integer2π) or permuting blocks. It does not require fixed sample angular order beyond valid distinct transition roots.

## 2. Represent all extra traces by ordered start labels and fixed block lengths

Fix k≥3; k=2 already trivial all pairs, no extra 3-run. A strict subset with exactly3 selected cyclic runs has uniquely determined three run starts and positive run lengths k_1+k_2+k_3=k. Conversely take ordered distinct sample identities i1,i2,i3 as candidate starts and any ordered positive composition of k, build each selected block by its start plus next k_i−1 consecutive sample labels in angular order. If blocks are disjoint and separated by at least one unselected label cyclically, union is a valid 3-run candidate; otherwise discard. Each actual 3-run subset has exactly 6 representations by permutations of its three start labels and corresponding lengths; no other representations because each start is unique boundary of its run. Thus expected extra count is

    E X_k(e,n) = (n)_3/6 ·
         Σ_(k1+k2+k3=k, ki≥1)
           ∫ f(a) f(b) f(c) · P_(e,n; composition)(a,b,c)
                              da db dc,                    (6)

where P conditional probability over remaining n−3 independent samples that constructed blocks valid and strict actual feasible. This regular conditional distribution is explicit iid and formula valid a.e. distinct start angles (no conditioning difficulty). Ordered triples need not initially in cyclic label order; blocks align by actual angular order, and permutation changes only order of root pairs; discriminant symmetric, desired odd parity invariant under entire root-pair lift shifts.

We show for each composition, uniformly 0≤e≤e0 (effective tangent included),

    n ∫ f(a)f(b)f(c) P(a,b,c) da db dc → 3.

Then (6) yields E X/n²→(1/2) binom(k−1,2). Main analysis is local near desired contact graph with true guard gaps; other contributions lower order by uniform tails.

## 3. Uniform conditional spacing tails, transverse decay, and removal of near-coalescent starts

Given any three conditioned starts a,b,c (distinct) and composition, define R_i maximal of backward distance to immediate predecessor of start_i and forward distance to its k_i-th next sample point (which would be first outsider after run, if valid). These distances can be bounded by considering only n−3 other iid sample points: conditioned other starts can only REDUCE distances to given kth neighbor (lower number needed among random points). Thus for each i and 0<t≤small fixed t0, by lower density c along angular intervals of length t,

    Pr(R_i>t | starts) ≤ C_k(1+n t)^k exp(-c' n t).

For backward just require ≥1 sample; forward require ≥k_i≤k samples, Bin(n−3,p≥c t) lower tail sum of ≤k−1 counts giving above polynomial times exponential for n large. For larger t use monotonic tail at t0, exponentially small. All constants uniform conditioned positions, even starts arbitrarily close or near seam; arcs measured cyclic neighboring directions. This is not conditioning on being a feasible run, only broad geometric neighbor distances.

If actual candidate is valid 3 runs and selectable, its six transition roots lie within distance ≤R_i of corresponding starts (two per run: enter before start; exit after its end, before k_i-th next). Lipschitz of F_e on consistent angle lifts, and F_e=0 at actual roots, imply

    |G_e(a,b,c)| ≤ C Σ R_i ≤ C' max_i R_i,

even for large spans (root lifts can differ across period, but use lifts along run and double-start corresponding; |G| periodic, F_e uniform bounded derivatives on finite compact lifts). Thus

    P(a,b,c) ≤ C_k (1+n|G_e(a,b,c)|)^k exp(-c'' n |G_e(a,b,c)|)

after adjusting constants, since |G| bounded uniformly and for values requiring t≥t0 the exponentially small event still bounds RHS with smaller exponent. The uniform transverse lower |G|≥c dist(c, two roots) then gives, for fixed a,b,

    ∫ P(a,b,c) dc ≤ C/n,                                  (7)

and similarly varying either coordinate by symmetry. No independence of local neighborhoods needed.

Remove all triples with some angular pair separation<η>0 (fixed small η before n). For such pair coordinates e.g. a,b, integrate over |a-b|<η (area O(η)), remaining c gives O(1/n) by (7); product density ≤C³. Other pairs likewise choose transverse remaining coordinate. Thus their contribution to n times integral in (6) O(η), uniform e,n. This accounts even overlapping neighboring blocks where different run windows merge, no independence assumptions. We may restrict to pairwise separation≥η and ultimately send η→0.

Also branch near wrong zero c≈−a−b produces negligible contribution: choose fixed small disjoint angular neighborhoods of desired and undesired roots uniform e. Away either |G| lower ⇒ P exp-small via tail. In wrong-root neighborhood, if all R_i sufficiently small fixed (choose t0 smaller with k constants), any six root positions near doubled starts have sum/2 near the even cubic zero, not desired odd orientation, because e sufficiently small and even branch cubic angle distance from odd bounded. Exact physical criterion from previous theorem then forbids feasibility. So wrong-root contribution requires some R_i≥fixed t0, exp-small. More formally at any F_e=0 roots, common-rotation branch parity class determined by which multiple of π sum/2 is O(e)-close to, and correct first-enter orientation odd. If actual roots differ from doubled starts by at most 6t0 in total, they cannot change parity neighborhood. For any ordering of the three runs, root pair permutations/lift shifts preserve parity, as noted. Thus only desired c neighborhood matters.

On desired neighborhood write c=r_e(a,b)+w/n using local lifts, restrict |w|≤δ0 n for some fixed δ0. Derivative lower |G|≥c |w|/n there, hence conditional probability dominated by C(1+|w|)^k exp(-c|w|), integrable in w independent n,e. This controls tails outside any fixed |w|≤W, and all excluded branches negligible uniformly. We can use dominated truncation in w and preserve separation.

## 4. Local six-root feasibility linearization at separated desired contact graph

It suffices to prove convergence along ANY deterministic e_n∈[0,e0]. By compactness pass arbitrary subsequence e_n→e_*∈[0,e0]; we show same limit independent e_*. Write r_n=r_(e_n)(a,b), c_n=r_n+w/n, r_*=r_(e_*)(a,b). Implicit branches analytic, so r_n→r_* uniformly in a,b and C^1. For fixed separated (a,b,r_*), all three start positions pairwise separated≥η (perhaps restrict slightly by indicator); local intervals of radius K/n eventually disjoint for fixed K.

Let the following scaled true spacings at each start (when in local window):
- L_i=n times gap from predecessor to start (backward first).
- S_i=n times span from start to kth_i selected point, i.e. sum of k_i−1 forward gaps, S_i=0 if k_i=1.
- R_i^+=n times gap from that last selected point to next point (exit gap).
Use different notation from broad tail R_i of §3. Constructed blocks with all these ≤K in total per side automatically valid separated three runs for n large (starts separated η, entire blocks lie near respective starts, and predecessor/exit outsider distinct from other chosen blocks; need at least one unselected between, the immediate exterior guards themselves supply it since blocks local disjoint). Transition root shifts relative each start, scaled by n, vary over independent coordinate windows

    u_i^- ∈(-L_i,0),   u_i^+ ∈(S_i,S_i+R_i^+).

No independence assumption of gaps yet; this just exact actual angular intervals. 

At doubled-root tuple, by symmetry of normalized analytic quotient F_e, derivatives w.r.t two copies of each angle equal, and their sum equals corresponding derivative G_i. Hence each equals G_i/2. At desired contact branch all G_i=−A_i<0 by §1, A_i uniformly positive. For bounded w,K, all root tuples in these transition windows lie in a fixed small neighborhood of doubled desired branch for large n, so each root partial of F_e negative and bounded away zero (uniform C² continuity). Therefore F_e equation has root in open product box iff value at ALL-lower corner positive and at ALL-upper corner negative: monotone all coordinates, continuous connected box image open between extremes, exactly analogous rotation interval. If zero only at extreme corner, no strict root placement; correct orientation throughout desired branch. Low/full zero count and actual bounded SPD witness then exactly equivalent to physical feasibility (§5 previous theorem). 

Taylor expansion uniform for bounded w and K, e_n along compact family:

    n F_(e_n)({rho_i^-,rho_i^+})
       = G_(e_n,c)(a,b,r_n) w
          + (1/2) Σ_i G_(e_n,i)(a,b,r_n) (u_i^-+u_i^+)
          + O((|w|+K)²/n).

Here both shifts of third root relative to r_n include w/n; their summed derivative contribution exactly G_c w. Derivatives evaluated at (a,b,r_n); converge uniformly to corresponding A_i of e_* as n→∞. At lower corner u_i^-=-L_i, u_i^+=S_i; upper corner u_i^-=0,u_i^+=S_i+R_i^+. Since G_c=−A_3, G_i=−A_i, limiting acceptance condition is precisely

    − Σ_i A_i(S_i+R_i^+) /(2 A_3)
           < w <
      Σ_i A_i(L_i−S_i)/(2 A_3).                           (8)

The interval center involves inside-run spans, but its length

    ℓ = Σ_i A_i(L_i+R_i^+) /(2 A_3)

does NOT depend on S_i. This independence of internal run lengths is the mechanism behind universal composition factor. At endpoints finite-n strict inequalities matter; limiting endpoint events probability zero under continuous local exponential spacings. We justify full stochastic convergence below, including merely measurable f and moving r_n.

## 5. Integrated binomial-to-local-Poisson limit with measurable density and moving contact branch

Fix finite W,K. Restrict |w|≤W, starts pairwise separation≥η (or use a cutoff defined below); three windows around starts of angular radius K/n disjoint for large n. Conditional on starts, the n−3 remaining iid points restricted to union of windows form binomial point process: total count Bin(n−3,p_tot), p_tot=O(K/n) uniform by density upper; conditional locations iid with same normalized density restricted. Compare to Poisson process of intensity (n−3) f on that union: its total count Poisson((n−3)p_tot), conditional locations exactly same. Total variation distance between these processes ≤ classical binomial–Poisson TV bound O(n p_tot²)=O(K²/n) (can prove by coupling each Bernoulli(p) with Poisson(p), per variable mismatch O(p²), then sums). Thus uniformly replace local sample configurations by independent Poisson processes in three disjoint windows. In scaled local coordinates u=n(θ−start_i)∈[-K,K], each intensity density

    (1−3/n) f(start_i+u/n).

We claim integrated total variation convergence of these three Poisson window laws to independent homogeneous window processes with rates f(a), f(b), f(r_*(a,b)) as n→∞, despite merely measurable density and moving r_n. 

For first two intensities, by translation continuity in L¹(circle) for f∈L¹,

    ∫_{a,b,w,u} |f(a+u/n)−f(a)| da db dw du →0

over bounded w,u intervals (uniform translation sup |u|≤K). Same for b. For third start c_n=r_n(a,b)+w/n, each map a↦r_n(a,b) for fixed b is circle diffeo with |derivative|≥c>0 uniformly by §1. Therefore

    ∫_a |f(r_n(a,b)+(w+u)/n)−f(r_n(a,b))| da
            ≤ C ||f(·+(w+u)/n)−f||_L1 →0

uniform bounded w,u and b. Also f(r_n(a,b))→f(r_*(a,b)) in L¹(da db): approximate f by continuous g in L¹, pullback errors ≤C ||f−g||_1 by uniform Jacobian bounds of both maps, and g compositions converge uniformly by r_n→r_* uniform. The same argument proves f(c_n)→f(r_*) in integrated L¹ for outer product density in (6). These statements valid on full a,b,w domain, hence on any separation cutoff. Factor (1−3/n) negligible uniformly bounded density. Thus sum intensity L¹ differences integrated tends zero. Coupling Poisson processes by common minimum intensity plus independent excesses gives TV distance ≤ total integral of absolute intensity difference on windows, so integrated TV replacement valid. This proves the claim without assuming f pointwise continuous at the moving sequence of contact angles. All limiting rate functions bounded above/below a.e.

For fixed a,b at separated branch and w in bounded interval, homogeneous process model at three starts: conditioned selected start at coordinate0, left and right processes independent Poisson, L_i has Exp(rate f_i) law from left, successive right gaps independent Exp(f_i); S_i sum of k_i−1 such, R_i^+ next independent Exp(f_i). This independence is for limiting homogeneous model only. Rates f_i=f(a),f(b),f(r_*). On windows [-K,K], if needed guards/spans not present within window, discard this truncated event; actual probability of missing kth neighbor or predecessor bounded by same uniform tail C(1+K)^k e^-cK from binomial (and Poisson limiting likewise). For truncated configurations (all needed gaps interior), acceptance indicator uses strict lower/upper determinant signs. Uniform Taylor convergence §4, and boundary probability zero under independent continuous exponentials for fixed w, imply convergence to indicator w∈random interval (8) in expectation for each a,b,w under limiting local process where necessary gaps present. Can see by coupling finite window Poisson laws via integrated TV above then dominated convergence under fixed limiting law (rates measurably depend on a,b). If cutoff of gap≤K exactly, boundary probability also zero. For any fixed w, interval endpoints distributions continuous because L_i or R_i^+ with positive coefficient independent of other spacings; no convention issues.

Separation indicators as n-dependent c_n vary converge a.e. to those at r_*: sets where pairwise angular separation equals exactly η have measure zero on (a,b), since a-b=±η is null, a-r_*(a,b)=±η is for fixed a at most finitely many b using degree−1 diffeo b↦r_*, similarly b-r_*. Thus include cutoff in dominated argument. Or use continuous cutoff and remove near separation via §3; either yields same eventual η→0. Outer product density f(a)f(b)f(c_n) integrated difference tends zero by previous L¹ and bounded factors, so weighted integrals valid.

Finally let K→∞ after n for fixed W (truncation tails uniform); then W→∞ using integrable transverse tail bound §3 (for limiting interval also integrable since finite expected length, or exponential endpoints). This proves limit of n times integral over separated desired branch neighborhood equals integral in a,b,r_* of f factors times expected length (8). We removed other branches exponentially and near-separation region O(η) uniformly; now compute and send η→0.

## 6. Surface-degree cancellation gives universal exact leading coefficient

For full homogeneous local model, E L_i=E R_i^+=1/f_i. Thus

    E[length of interval (8)] = Σ_i A_i/(A_3 f_i).

By Fubini ∫_R Pr(w belongs to interval) dw equals this expectation (nonnegative and finite). Combining change c=r_n+w/n (Jacobian dc=dw/n), all convergence above, and removing η→0 by uniform near-diagonal bound, obtain for each fixed run composition:

    lim n ∫ f(a)f(b)f(c) P(a,b,c) da db dc
        = ∫ f(a) f(b) f(r_*) Σ_(i=1)^3 A_i/(A_3 f_i) da db.

The contact graph surface has near-diagonal set negligible under integral as η→0: exact coincidence curves measure0 by projection diffeos, integrand bounded since f comparable and all A_i/A_3 bounded. (The actual finite n omitted near pairs contribution uniformly O(η) §3.)

Now three terms of integral:
* i=3 (c-coordinate): integrand f(a)f(b) since A_3/A_3=1; integral1.
* i=1 (a-coordinate): integrand f(b) f(r_*) A_1/A_3 = f(b) f(r_*) |∂_a r_*|; by degree−1 diffeo change of variables (5), inner a integral1, then b gives1.
* i=2 analogous with |∂_b r_*|; integral1.

Hence limit is EXACTLY 3, independent e_*, density f, run composition. This is the natural geometric degree cancellation: the guard probability thickness in each coordinate contributes one full normalized surface projection degree, not merely a convenient symmetry of uniform circle. Sign of derivative matters only through absolute Jacobian; all projections degree one in magnitude. The inside selected block span cancels from interval length; this explains constant across compositions.

In (6), (n)_3/n³→1 and number compositions binom(k−1,2), so

    E X_k(e_n,n)/n² → (1/2) binom(k−1,2)

along arbitrary subsequence e_n→e_*; limit independent accumulation point. By compactness contradiction this is uniform over 0≤e≤e0 (effective tangent included): if supremum deviation persists choose e_n violating, convergent subsequence yields same limit. No dependence of density on n is asserted; f fixed bounded comparable. For k=2 no extra count. Add deterministic ≤2-run count n+n(k−1)(n−k−1)/2; normalized mean limit k(k−1)/4. This strengthens earlier rotation-window relative expectation; for fixed small positive e the asymptotic correction actually disappears, even nonuniform density.

## 7. Uniform moments/concentration for comparable measurable density

Prior cubic-jet trace theorem §7 variance Efron-Stein proof transfers unchanged with density bounds rather than uniform: equal angular bins of width c log n/n have probability mass bounded above/below comparably, so same high-prob max gap and local occupancy bounds by binomial exponent and union. For each fixed selected label, number of feasible 3-run k-traces containing it O_k(n log n) on good event from doubled-start discriminator sublevel: choose composition, offset within one run, second start O(n), third start lies in ≤2 intervals length O(k g_max) around roots of G_e by uniform derivative bounds, each with O(log n) samples. Replacement changes feasible indicator only if replaced label or its prior/next cyclic neighbors in old/new stock are selected; otherwise true transition gaps unchanged, criterion same. Hence difference O_k(n log n) good old/new stocks, trivial O_k(n³) otherwise. Var X≤C n³log² uniformly as before. All fixed L^u concentration around E after divide n² via L² and on-good normalized count O(log n), bad probability n^-J arbitrary: higher fixed moments O((log n)^u/n) on good, negligible bad. Therefore combine uniform mean limit to get claimed ℓ^u convergence uniformly positive e (tangent too), for arbitrary fixed measurable comparable law. 

This is full actual strict trace count, not shared-shape palette minimum. Same parameter family, same physical SPD selector discipline; exact constant reflects the desired triple-contact graph and simple root transitions, not generic all conic count. Higher-run impossible by uniform six-zero bound. For other analytic leading harmonics or large nonlinear residuals, multiple/singular tritangency branches may contribute different projection degrees or lose regularity; this degree formula suggests general mechanism but we assert none without proof.

## Dependencies

c4_cubic_jet_trace_count_uniform_final: exact tangent/run structure, analytic normalized determinant F_e, uniform max-zero and bounded actual SPD witnesses, orientation, determinant-based count concentration. c4_analytic_germ_fixed_stock_tangent_final: analytic conic blowup. New here: explicit ordered start count, conditional spacing tail, integrated local Poisson limit for measurable density and moving branch, interval linearization and projection-degree cancellation. Local binomial–Poisson coupling, change of variables, L¹ translation continuity, Efron-Stein standard. No independence assumption on actual gap variables globally. No leading palette coefficient, no arbitrary profile theorem.
