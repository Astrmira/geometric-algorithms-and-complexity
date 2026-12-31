## 4. Build one fixed C^M no-atom hyperbola-core oval

Reuse the original fixed geometric skeleton of c4_smooth_atomfree_arbitrary_slow_decay_final. Start from the analytic strictly positively curved nonconic oval

    gamma_0(theta)=(2 cos theta, sin theta+eps sin³ theta), eps=1/100.

On its lower graph near x=0, use analytic g0(x) and exact hyperbola graph

    gH(x)=c0+d0 x+A0/(1+x), A0=g0''(0)/2>0,

matching the value, first and second derivatives at 0. For sufficiently small fixed radius r>0, perturb lower graph on |x|<=2r to a smooth transition from g0 outside to gH on |x|<=r. Use cutoff chi consisting of fixed affine rescalings of tilde S from §2 (or its reflection) on (-2r,-r),(r,2r), equal 1 on |x|<=r and 0 outside |x|>=2r. It is C^N (hence C^M) on fixed small patch, with all derivatives flat to respective constant levels at joins. Products with analytic g0,gH also class M (contains analytic and log-convex ring). The smooth base replacement g_* = g0+chi(gH-g0) stays uniformly small C² difference by gH-g0 matching through order2 and cutoff fixed-profile scaling: derivative bounds O(r^(3-j)) for difference and O(r^-j) cutoff derivatives, so total C² O(r). With r fixed sufficiently small lower graph remains positively curved and below unchanged upper graph. The whole body is still convex (strict lower/upper graph curvature), unchanged near side tips and elsewhere, original smooth positive-curvature embedding maintained. These are exactly earlier physical/geometric arguments, independent of whether cutoff analytic interior.

Because this general C^M cutoff need not be analytic inside transitions, do NOT invoke earlier analytic identity argument there to rule out conic atoms. Instead on EACH of the two transition intervals use §3 with baseline g_* and its own positive-interior scaled phi from §2, and choose a sufficiently small fixed scalar amplitude plus coefficient box |c_l|<1. Perturb by that amplitude times phi_I P_c scaled coordinate polynomial, with one generic c giving Wronskian nonzero a.e. inside transition. These perturbations are C^N with fixed scale factors (hence class M) and can be arbitrarily C² small uniformly for coefficients in box; choose amplitude before generic coefficients. At transition endpoints all bump derivatives flat, so join exactly g0/gH as already, and the inner exact hyperbola core remains untouched by transitions. Outside these two fixed open transitions and inner core, the curve is still the original analytic nonconic oval. That analytic base has no positive-measure quadratic intersections (by earlier real analytic nonconic argument; its axis symmetries and intercepts rule out ellipse, other conics cannot contain closed loop). Transition graphs now have no conic atoms by Wronskian a.e. instead, including any nonanalytic pieces or positive-measure zeros.

In inner core split positive half (0,r) into I_j=(ell_j,2ell_j), ell_j=r 2^-j (j=1,2,...), and negative half into one fixed interval (-r,0). On each of these intervals replace baseline gH by

    gH(x)+ a_j phi((x-ell_j)/ell_j)
                          P_(c_j)((x-ell_j)/ell_j),          (5)

with for negative interval its own affine scale/translation. Here all coefficient vectors c_j in |c_l|<1, a_j positive arbitrary small (one fixed negative-side amplitude). For EACH interval choose generic c_j as in §3 so Wronskian nonzero a.e. there. This choice is possible for any positive amplitude, no matter how tiny. The unified profile family has fixed derivative constants in class N as established §2; coefficients restricted bounded box, so all C²/C¹ norms controlled independent of generic choice. Flat endpoint profile means each joins EXACT gH to all orders. Negative interval fixed-length class N and can be arbitrarily small C², positive intervals require additional uniform class control addressed next. We use countable choices of good c_j one per piece; no need a simultaneous infinite-dimensional Baire/generic theorem, each exists via finite-dimensional Fubini and may choose sequentially.

Once combined graph is smooth (proved §5), absence of ANY positive-arclength conic atom follows across the entire oval: on each transition or core open interval Wronskian nonzero a.e., so no such atom there; exterior original analytic portions no atom; the only omitted junctions and accumulation point are countably many points (zero arclength). A fixed nonzero quadratic with positive measure intersection would have positive measure intersection on at least one of these countably many open pieces, impossible. This explicitly uses §3 on ALL intervals including general nonanalytic transition cutoff, so no unsupported assumption that these pieces are analytic or automatically nonconic. The perturbation need not be pointwise nonzero everywhere interior; Wronskian a.e. is the required uniform-in-conic property and generic choice guarantees it even in this nonanalytic class.

## 5. Uniform C^M seminorm bounds through infinitely shrinking intervals

Let C,A fixed derivative constants of the family phi(t)P_c(t) from §2 for coefficients in bounded box, so for each interval I_j=(ell_j,2ell_j) its scaled perturbation derivative order m has sup bound

    a_j ell_j^-m C A^m m! N_m.

We choose amplitude with the extra upper constraint

    0<a_j <= 1/B(ell_j),                                     (6)

where B defined by (2), finite positive for each ell_j. It follows every m and EVERY j simultaneously satisfy

    sup_{I_j} | d^m/dx^m [a_j phi((x-ell_j)/ell_j) P_cj(...)]|
             <= C A^m m! M_m.                                (7)

This is the key uniform class-seminorm bound; we do not choose separate constants A_j tending to infinity on shrinking intervals. B(ell_j) may grow arbitrarily fast but amplitudes can be correspondingly arbitrarily tiny, as supported by true near-hyperbola lower below. Uniform in all coefficient choices (unit box).

Require also e.g. a_j<=ell_j^(j+3) and a_j<=c ell_j² for uniformly tiny C² perturbation with profile fixed C_0,C_1,C_2; choose c appropriately small. These are additional positive upper bounds compatible with (6). At finite interval endpoints all derivatives flat by phi. At x→0+ through I_j, for every fixed derivative order m and every fixed integer b the individual scaled bound using actual finite order profile constant C_m is

    O(a_j ell_j^-m) <= C_m ell_j^(j+3-m) = O(|x|^b)

for j sufficiently large, since x∼ell_j. Thus all derivatives extend continuously by zero at accumulation x=0 and are actual derivatives there, via successive difference quotient (take b≥2 for each next derivative argument). Negative fixed interval profile likewise flat at 0. Hence the combined perturbation on inner core is **genuinely C-infinity** at all joins and accumulation; uniform derivative bounds (7) extend there with zero values, not only on open components. Since disjoint interior supports, supremum over whole core for each derivative is the maximum/supremum of per-interval bounds, no infinite sum of constants. Add analytic gH whose derivatives on compact small core obey C A^m m!<=C A^m m!M_m, so total core graph class M with uniform constants.

The two fixed transition graphs from §4 consist of class N cutoff/bump/polynomial products with analytic g0,gH, all scale factors fixed independent of m,j. Their Gevrey-like class M estimates on fixed compact intervals follow elementary product closure (N,M log convex normalized, N<=M) and affine rescaling; choose maximum fixed derivative constants among these finitely many transitions and core. Matching all derivatives at joins ensures actual global lower-graph C^M seminorm on entire fixed patch. Exterior analytic charts on original oval have class M derivative bounds locally. This verifies regular class M graph-coordinate parametrization globally, including transition intervals, accumulation and exterior joins. We do not rely on ultradifferentiable category gluing infinite many pieces without uniform seminorm bound; (6)–(7) explicitly provide it. No closure under arclength antiderivative needed for curve definition; actual smooth arclength sampling law is ordinary geometric probability.

All true geometric properties remain: lower graph sufficiently small C² perturbation by amplitude constraints and fixed transition perturbations, strict positive second derivative and upper separation; outside original analytic oval unchanged; full resulting compact body strictly convex/positive curvature. Uniform density and chord comparisons of the lower small patch family independent of the chosen coefficients because C²/C¹ perturbations bounded uniformly.

## 6. n_j first, then positive amplitudes and generic coefficients; real near-hyperbola lower survives

For positive core interval I_j of length ell_j, choose the same two deterministic separated subarcs parameterized by u=log(1+x) of comparable lengths and separation ell_j as in earlier arbitrary-slow theorem. The single fixed nonsingular canonical affine transform

    t=1+x, y'=(y-c0-d0 x)/A0

takes gH to exact positive hyperbola (t,1/t); actual perturbation from (5) has canonical C¹ norm bounded by C a_j/ell_j uniformly in coefficients, with constants depending only on fixed profile,A0. The perturbation's higher C² smallness already bounded. The previous uniform true physical lower in a near-hyperbola patch is independent of cutoff regularity: against four genuine near guards its all-SPD shape necessary coefficient close to diag(t_p t_q,-1/(t_p t_q)) forcing scalar log-ratio index window O_ell_j(h+eta_j), where eta_j=C¹ perturbation size. With eta_j<=h at sample guard scale h, entire trace-one SPD closure controlled (no near-round singularity). Occupied cell-index sums with genuine active middle points and disjoint scalar windows yield c_j n^(6/5) lower with high probability at h=1/ceil(n^6/5), uniformly over these allowed perturbations. This was fully proved in c4_smooth_atomfree_arbitrary_slow_decay_final and uses only uniform tiny C²/C¹ graph closeness and arclength density comparisons, no analytic-per-interval identity theorem in lower. Our changed no-atom argument in §3 therefore does not affect it. 

For each fixed ell_j obtain c_j>0 prior to any actual coefficient/amplitude choice, based on all allowed uniform geometry/density constants. Choose increasing integers n_j so large that r(n_j)<=c_j/j, h_j=1/ceil(n_j^(6/5)) sufficiently fine for this uniform lower at patch j, and failure probability <=1/j (or summable if wanted). This is the same independent-scale selection as previous proof: for each fixed ell_j count concentration thresholds eventually hold, and r(n) arbitrary tending zero makes inequality possible. Then choose a_j positive satisfying all (6), smoothness/C² smallness and canonical C¹ tolerance <=h_j, e.g. sufficiently small fixed multiple of

    min( 1/B(ell_j), ell_j^(j+3), ell_j², A0 h_j ell_j ).

Every upper constraint positive for each j, so choose any smaller positive value. Subsequently choose generic coefficient c_j in bounded open box giving Wronskian nonzero a.e. for graph (5), possible for EVERY positive a_j by §3. This order resolves both potential circular issues: near-hyperbola lower constants chosen before n_j, n_j chosen before amplitude, and generic coefficient chosen after amplitude without violating any class or geometric uniform bounds. The resulting single fixed M-class curve is independent of subsequent n. It is not permitted to make a_j zero, but arbitrarily tiny nonzero values preserve generic transversality because jet coefficient map determinant stays nonzero (however small).

Apply earlier physical lower on its actual patch j at n_j, using uniform true arclength law on final entire curve. It gives probability>=1-1/j of E(P_(n_j))>=c_j n_j^(6/5). This implies the claimed j r(n_j) normalized lower. Taking mean shows no prescribed common O(r(n)) rate across fixed no-atom ovals in that class. The complete zero-atom coefficient theorem ensures E(P_n)/n^(6/5) tends to zero in probability and all fixed positive normalized moments on this one fixed smooth strictly positively curved no-atom curve, by actual physical atom reduction as before. Thus arbitrary slow approach to zero is entirely compatible with absence of any true conic atoms.

## 7. Standard Denjoy–Carleman regularity-class dichotomy and remaining questions

For the standard normalized log-convex class with derivative/inverse/composition/coordinate-division closure, the quasianalytic criterion is divergent reciprocal sum (see Bierstone–Milman class axioms and Denjoy-Carleman example references in c4_quasianalytic_sharp_log_fifth_final). The proved QA sharp theorem of that packet gives the exact global nonellipse log-fifth order. For convergent reciprocal sum our construction above works for every prescribed rate, even without needing full derivative closure (but fits standard classes when present). Thus the two class-level statements now meet exactly at quasianalyticity under their stated hypotheses; no Gevrey-specific gap remains. This is a strong cross-domain regularity threshold: algebra of flat germs predicts whether one can prove a universal prescribed mean-decay exponent for all no-conic-atom fixed convex ovals in that class (sharp fixed QA order vs arbitrarily slow examples in nonQA).

We emphasize level of quantifiers: on QA side every fixed nonellipse oval in class sharp, constants may depend on actual curve; on nonQA side for every positive rate tending to zero we construct a fixed COUNTEREXAMPLE curve, not every nonQA curve slow or even one universal curve defeating all possible rates simultaneously. Some nonQA curves are analytic and still sharp. No full-sequence prescribed asymptotic or exact leading coefficient proved.

An independent broader conjecture is an individual-curve quantitative profile determined by the concentration spectrum of its **geometric chord-midpoint coefficient map** and true metric-medial-axis compatibility, not solely regularity class. Nonflat QA mechanism gives one universal regime; conic atoms give positive leading coefficient; arbitrarily near-hyperbolic flat patches produce arbitrarily slow zero coefficient. A natural class-invariant rate formula would need actual full physical shape compatibility (near-round ellipse singularities can behave differently from near-hyperbola) rather than just scalar small-ball mass of projective coefficient map. We do not assert such formula here.

## Dependencies and contribution

* c4_smooth_atomfree_arbitrary_slow_decay_final: fixed hyperbola-core geometric skeleton, actual all-SPD robust near-hyperbola lower and occupancy packing, uniform amplitude/sample-size selection. Here generalized profile C^M and no-atom proof, retaining exact same physical lower.
* c4_full_physical_weak_pressure_transport_final: complete zero-conic-atom leading coefficient.
* c4_quasianalytic_sharp_log_fifth_final: contrasting proved closed-QA sharp theorem and standard Denjoy-Carleman class criteria (primary Bierstone–Milman cited there).
* c4_gevrey_arbitrary_slow_regularity_phase_final: Gevrey special case, now broader nonQA construction.
* New: smaller nonQA weight with root ratio zero via monotone slow ramps (§1), self-contained infinite convolution class N compact bump (§2), generic six-jet Wronskian exclusion of all conics simultaneously (§3), explicit uniform class M seminorm across dyadic scaled intervals and arbitrary tiny amplitudes (§§4–6). No analytically interior flat-function theorem, no moderate growth/strong nonQA extension theorem invoked, no external generic-transversality theorem beyond elementary polynomial zero measure and Fubini.
