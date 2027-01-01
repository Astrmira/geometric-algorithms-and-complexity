# Leading-scale concentration of the optimal physical pair repertoire for arbitrary analytic near-ellipse germs

## Theorem and relation to leading-pressure problem

In the same setting of c4_uniform_global_analytic_germ_sharp_final and its all-moment strengthening (any jointly real-analytic nonelliptic oval germ x_e through circle or fixed affinely equivalent ellipse; fixed iid angular law with comparable measurable density), let E_e(P_n) be minimum unrestricted SPD shape repertoire serving every true selected pair against all other actual points. Put

    M_n = n^(6/5)/(log n)^(1/5).

For sufficiently small fixed e0>0 and EVERY fixed real u>0,

    sup_(0<e≤e0) E | (E_e(P_n)− E[E_e(P_n)])/M_n |^u →0.

Same statement for effective tangent pair repertoire T_h at limiting first nonconic residual h (by fixed-n exact specialization and dominated convergence). Thus the OPTIMAL palette cost itself, not merely our constructive upper or trace COUNT, has vanishing random fluctuations at its sharp leading scale uniformly over small analytic germs, including arbitrary perturbation-rate sequences. Previous exact order and all-moment bounds alone did not imply this. Any subsequential limit of normalized expected cost is a deterministic subsequential limit of the normalized random cost in all fixed moments. The remaining leading pressure conjecture now reduces to convergence of normalized expectations and same-jet equality in coupled limits. We do NOT prove those limits or their values here, nor an explicit fluctuation rate for full optimum.

Main mechanism: restrict optimal cover to near-guard pairs in a fixed compact regular strong-tritangent region; any actual SPD selector for one of these pairs remains valid under inserting an outsider unless it lies within O(√guard-scale) of one of the THREE contact sites (including uniquely determined third strong contact). A replacement affects only O(n^.6 polylog n) relevant rare demands with high probability, so restricted optimum satisfies Efron–Stein concentration. Omitted bad-pair geometry has Hausdorff dimension≤1 and a cover by finitely many tiny squares with sum side^(3/2) arbitrarily small; uniform global weighted patch theorem bounds their repertoire cost by that sum times leading scale (not merely an area bound with lost logarithm). Together with adjustable guard cutoffs, this approximates full optimum by concentrated restricted optimum in normalized mean.

## 1. Analytic effective shape model, strong third contact geometry, and closed bad-pair set

Use fixed analytic germ normalization: trace2 Q_e→I, affine b_e,c_e, δ_e=e^m>0, h_e=[x_e^TQ_ex_e+b_e·x_e+c_e]/δ_e extending analytic to non-low h_0. Actual positive trace2 shape Q=Q_e+δ_e Bhat, arbitrary B subject SPD, and after affine terms scaled, restriction U=h_e+L_e, where L_e span five low real analytic functions Φ_e=(1,x_e1,x_e2,x_e1²−x_e2²,2x_e1x_e2). All uniform compact estimates valid for e∈[0,e0] including effective zero, actual physical e>0.

From c4_general_steiner_tritangency_triple_count_final:
- Low nonzero functions have ≤4 circle zeros counting multiplicity uniformly by analytic Rouché compactness.
- For every distinct pair a=(p,q), exact double contacts constrain an affine line of normalized functions in h_e+L_e, with positive low kernel K_(e,p,q)≥0, zeros exactly p,q both double. Uniform analytic compactified Hermite charts yield particular U^0 and K with K/f2 uniformly positive, U^0/f2 uniformly bounded where f2=D_p²D_q², even p,q→coincidence.
- Minimal nonnegative pair-pinned support S_(e,p,q)=U^0+C_min K, C_min=max_θ(−U^0/K) (quotient analytic through contacts), continuous in e,p,q on separated compact domains (uniform continuous quotient and max). Effective coefficients uniformly bounded.
- For a.e. pair (p,q) at each fixed e, this S has exactly THREE distinct nondegenerate double zeros p,q,r, strictly positive elsewhere. The corresponding strong triple surface has each pair projection local analytic diffeo (Hermite determinant derivative nonzero in every angle via U'' and low 5-row cofactor). Thus r=r_e(p,q) analytic locally, unique third contact on strong pairs.
- Bad patterns ≥4 contacts or degenerate (one or more multiplicity≥4) among2/3 have local solution manifold dimension≤1 in coefficient/contact variables by exact-multiplicity Jacobian rank r+min(5,M-r), and projected pair bad set is countable union of images of 0/1-dimensional smooth charts. In particular **Hausdorff dimension≤1**, stronger than area zero (locally Lipschitz projections, countable union). This consequence is needed here.

Fix reference e_*∈[0,e0]. Define Bad_{e_*} as pairs of distinct angles for which minimal support not strong (diagonal separate). It is CLOSED relative to distinct-pair domain. To see, for sequence of bad pairs with distinct limiting p,q, coefficients of minimal support converge by continuous quotient/C_min on separated compact charts. Functions converge with all fixed derivatives (joint analytic basis), limit minimal nonnegative support. If infinitely many bad supports have some degenerate contact (multiplicity≥4), choose such zero sequence convergent on compact circle; value and first3 derivatives pass to zero, giving degenerate zero in limit nonzero function. If at least4 distinct contacts in each, choose four incl p,q; after subsequence converge. If four limits distinct, bad ≥4 contacts. If two or more collide, each had even multiplicity≥2, so limit has multiplicity≥4 at collision (e.g. holomorphic local convergence and Rouché root multiplicity, or repeated Rolle for real derivatives). At least p,q remain distinct. Thus limit bad. Add full diagonal (itself smooth 1D); combined bad set ℬ_* is compact in ordered pair torus and Hausdorff dim≤1 by above dimension theorem. This uses closedness; measure-zero alone would not ensure a finite tiny-box cover of its closure.

Given any compact subset K of the complement (all pairs regular strong, separated), all strong support geometry persists uniformly for e near e_*: local analytic branch r_e(p,q) and strong function S via implicit determinant projection, unique and equals minimal support as triple with nonnegative full circle. On finite compact graph neighborhoods covering K, pair separation and third contact separation positive, S'' at all three lower>0, strict far positivity margins uniform; all effective coefficient/chart derivative bounds uniform. In particular

    S_(e,p,q)(θ) ≥ c dist_ang(θ,{p,q,r_e})²,
    K_(e,p,q)(θ) ≥ c dist_ang(θ,{p,q})²,                    (1)

for all θ (angular smaller distance on circle, bounded ≤π, adjust c). For S, use strict positive second derivative near each double zero and compact positive lower away; for K analogous double zeros and separation. Constants depend K,e_* but uniform e sufficiently near and all (p,q)∈K. Also derivative of r_e(p,q) in EITHER coordinate nonzero uniformly on finite local chart product neighborhoods, by inverse projection from strong surface. We may take K symmetric in ordered p,q.

## 2. Actual all-SPD selector locality relative to a regular strong triple

Here is deterministic key bound. Fix such compact K and e near e_* positive. Consider ANY finite distinct stock P, pair (p,q)∈K, both real previous/next angular neighbor gaps at p and q≤H (H→0), and P has maximum angular gap g with g²≤H (up to fixed constant, sufficient). Every outsider distinct, p,q separated fixed so these four neighbors are actual outsiders for H small. Let an arbitrary actual SPD shape Q strictly select exactly p,q against P, with its own affine terms. We claim this SAME Q, perhaps new affine/constant terms, continues to select p,q when inserting any new outsider angle x with

    dist_ang(x,{p,q,r_e(p,q)}) ≥ C√H.                        (2)

Only need positivity at new x; no shape bound restricting Q near round core.

Normalize actual Q to trace2 and effective B=(Q−Q_e)/δ_e traceless (possibly enormous). Use exact selected-boundary equalization (c4_positive_curvature_oval_power_final §1): keep Q and choose affine terms such that U(p)=U(q)=0, U(other stock)>0; subtract tiny constant later to put both inside. Recall proof via interpolate initial strict selector with same-Q quadratic centered at currently larger selected value endpoint, all outsider differences relative to it stay positive, then subtract common selected value. After effective division positive δ_e, U belongs h_e+L_e with same B, selected values equal0.

On compact K, define exact affine pzero solution for given B imposing value p,q zero and derivative p zero by uniformly invertible 3×3 affine evaluation (p,q separated). Raw derivative at q is a nonzero scalar factor times normalized compatibility F_e(B;p,q), where F_e affine in B and its B normal unit from uniform global germ theorem §1; factor uniformly bounded above/below on separated K. Strong support S has F=0. Pair kernel K_e also compatible degree2 direction B_K nonzero uniformly (K_e/f2 and low coefficients compact close limiting f2 degree2). Choose effective transverse B_J along B normal for F unit variation, bounded, and corresponding low function J via same pzero affine solve (values p,q and derivative p zero, derivative q unit factor). All fixed functions J,K,S uniformly C² bounded. For any B, decompose uniquely B=B_S+t B_K+F B_J, where F=F_e(B), t real, and pzero affine solution then exactly

    S + t K_e + F J.

Any other affine correction preserving both selected zeros differs by τ ell, where ell is one nonzero chord-normal affine restriction vanishing at p,q. Its derivatives at endpoints opposite signs and magnitudes uniformly bounded below on K, all C² bounded. Thus actual selected-zero U exactly

    U = S + tK_e + FJ + τ ell.                             (3)

No normalized approximation or coefficient-small assumption.

Two actual neighbor guards at p±s_± with 0<s≤H and U>0 constrain τ. The pzero part C² norm≤C(1+|t|+|F|) and value/derivative p zero, hence its magnitudes at guards ≤C(1+|t|+|F|)s². ell signs opposite with |ell|≥c s for small H. Dividing strict inequalities gives |τ|≤C H(1+|t|+|F|). Then full U C² bounded by C'(1+|t|+|F|). At q's two actual neighbor guards positivity + value zero yield |U'(q)|≤C H(1+|t|+|F|) by Taylor in both directions. Since U'(q)=c_e F+τ ell'(q), |c_e| lower uniform, we infer |F|≤C H(1+|t|+|F|). Absorb for H small to get

    |F|+|τ|≤C H(1+|t|).                                    (4)

This proves all-SPD necessary perturbation control even as effective B escapes. It uses four true guards, no fictitious contacts.

Now use real outsider near the strong third contact r. Max angular gap g ensures some stock point r* within g of r, distinct from p,q for g small due regular separation (even if r coincides with a stock point fine, that point is outsider). S(r*)≤C g² by double zero at r, K_e(r*)≥c>0 by positive distance from p,q. If t<0, actual U(r*)>0 from (3)–(4) implies

    c |t| ≤ C g² + C H(1+|t|),

absorb small H to get |t|≤C'(g²+H)≤C''H under g²≤H. If t≥0 no restriction needed. Writing t_+=max(t,0), t_-≤C H and (4), obtain

    U = S+t_+ K_e + E,   ||E||_∞≤C H(1+t_+).

By (1), (S+t_+K_e)/(1+t_+) ≥ c dist_ang(θ,{p,q,r})² uniformly; note distance to pair ≥distance to triple and K positive outside pair. Thus

    U(θ)/(1+t_+) ≥ c dist_ang(θ,{p,q,r})²− C H.

At x satisfying (2) with C sufficiently large strict positivity follows. Retain equal-boundary selector for unchanged points, add x positive, subtract tiny constant to strict selected inside, Q unchanged. This proves insertion-locality. It says all potentially disrupting new outsiders cluster near three geometrically determined contacts; even if optimum uses shapes not from our constructive near-round patch bank, argument applies exactly.

## 3. Restricted optimum and high-probability local rare-guard counting

Let L=log n, h0=n^-6/5, H=A h0 L^1/5 where A>0 fixed large (chosen later), and M_n= n^6/5 L^-1/5. Thus H≈A/M_n, and for usual max gap g=O(log n/n), g²=o(H). Define restricted demand family D_K(P,e) of all unordered pairs whose angle coordinates in symmetric K and total of four true angular adjacent gaps ≤H. Since K separated and H small, selected points not adjacent, all four guards outsiders. Let E_K(P,e) minimum number of actual common SPD shapes serving D_K against FULL stock P. Same physical definition as E but fewer demands, so E_K≤E and trivial bound ≤binom(n,2) (every pair individually actual ellipse by universal near-normal construction). This quantity need not be monotone under adding points because demand set changes; we use resampling rather than monotonicity of restricted optimum.

For fixed H, define broad active endpoint set A_H(P) = stock points with at least two OTHER points in angular radius C_0 H (fixed C_0≥1), overcounting both-adjacent-small condition. Every endpoint of any D_K belongs to it. Need uniform high-prob bounds:
    total |A_H| ≤ C n³ H² = O_A(n^.6 L^.4),
    for ANY angular interval of length ≤C_1 √H, at most C_J log n active endpoints,
    max angular gap g≤C_J log n/n,
all with failure O(n^-J) for arbitrary fixed J, constants depend A,C_0,C_1,J and density bounds.

Gap bound standard partition bins size C logn/n, density lower gives all nonempty except n^-J. For active counts use same local Poisson block overcounting as earlier moment proof. Poissonize total count mean2n. Partition angle circle into cells of mesh comparable H, each enlarged by fixed neighbors to block B containing every radius-C_0 H window of its own cell points. Number of broad active endpoints in interval I ≤sum_{cells meeting I} Y_B where Y_B=N_B 1_{N_B≥3}; if point has two others nearby, enlarged block has at least three. Overcount okay. Enlarged overlap uniformly bounded, color into finite fixed classes disjoint within class. Individual Poisson mean μ_B≤C n H≤1 at large n; elementary series gives exponential moment

    E exp(Y_B) ≤ 1+C' μ_B³,

since Y=0 below count3, and sum from j≥3 of (e^j−1) e^-μ μ^j/j! bounded C μ³. Thus independent color block sum mgf ≤exp(C (#blocks)(nH)^3). For whole circle #blocks O(1/H), exponent O(n³H²). Chernoff threshold large C n³H² gives failure exponentially small in that diverging mean. For interval length w=C_1√H, #blocks O(1+w/H), exponent O(w n³ H²+(nH)^3)=O_A(n³ H^(5/2))=O_A(√L), because H=A n^-6/5 L^.2. Threshold C_J log n yields failure n^-J-2 by exponential Markov, then union over fixed grid of O(1/w)=polylog·n^.6 base intervals and finite colors. Every interval of length≤w lies in union bounded number of neighboring grid intervals, so maximum local count O(log n) uniformly (wrap handled cyclically). All broad counts monotone under adding points. Couple fixed n to first N points of iid sequence where N independent Poisson(2n); event N≥n except exp(-cn), so upper bounds transfer. This proves high-prob claimed good event with uniform constants. The key scale √H corresponds precisely to expected only O(√log n) rare active endpoints per interval; using ordinary all-point counts there would be too costly.

## 4. Restricted optimum bounded differences under independent resampling

Resample one sample identity i to new angle x, old angle x', yielding P and P' both iid size n (coupled by replacement). Work on event both stocks satisfy §3 good bounds. If target pair demanded in P but not P', it must contain resampled label or selected endpoint whose actual adjacent gaps changed (one of immediate neighbors of old or new resampled locations, at most four additional labels). Because otherwise pair labels/angles unchanged, pair in same fixed K, four true angular gaps unchanged ≤H, hence in both. Number such target demands at most O(|A_H(P)|) (fixed labels and active partners). Similarly reverse.

For a pair demanded in both and not containing resampled label, take actual shape Q from optimal restricted palette of P' serving it. Remove old outsider (the one in P' not in P) harmless, insert new outsider x' (angle in P not P'). By lemma §2 on P' good stock and its tight true guards≤H, same shape still serves pair in P unless inserted x' lies within C√H angular distance of p,q or regular third contact r_e(p,q). We can pay each potentially affected demand individually with suitable actual ellipse; other demands reused same shapes from P' (per-pair affine terms may change, legitimate). So

    E_K(P,e) ≤ E_K(P',e) + (# affected demanded pairs in P),

where affected count includes changed membership and contact-near inserted cases. No need modify optimal shape chosen for other pairs; one shape reused for all unaffected assigned demands, still cost≤old palette. Reverse same.

Bound affected count uniformly for arbitrary inserted angle x. Cases near p or q have one active endpoint in length O(√H) interval, at most C log n on good stock, and other any active endpoint, at most C n³H². For near third r_e(p,q), cover compact K by finitely many analytic product chart neighborhoods (persist for e near e_*), each with |∂_q r_e|≥c>0 and fixed sign on local angular lift by strong projection. For fixed active p and x, within each chart the q coordinates satisfying circular dist(r_e(p,q),x)≤C√H lie in at most constant number intervals of total length O(√H) (monotone derivative lower, wrap can split); finite chart count. Thus at most O(log n) active q in them. Sum over all active p gives O(n³H² log n). This is uniform x, including adversarial position or dependence on stock. Pair membership changes accounted earlier smaller O(n³H²). Therefore on both good stocks

    |E_K(P,e)−E_K(P',e)| ≤ C n³ H² log n
                          = O_A(n^.6 L^1.4).

Constants depend chosen K and e_* but uniform e near e_*. On bad event use deterministic O(n²) bound. Efron–Stein for independent sample labels yields

    Var E_K ≤ C n (n³H² log n)² + O(n^5 n^-J)
             = O_A,K(n^2.2 L^2.8) + negligible with J large.

Since M_n²=n^2.4 L^-0.4, ratio→0 (n^-0.2 L^3.2). Thus E_K centered by its own mean is o(M_n) in L² and L¹, for fixed A,K and any e_n→e_* satisfying persistence. This is concentration of the actual optimum over all SPD shapes for restricted demand family, NOT just our constructive estimate, because selector reuse worked on any optimal shapes including those far outside bounded effective B core.

## 5. Omitted pair region has arbitrarily small normalized expected cover cost

We approximate full E by this restricted optimum with controllably small expected difference. We will use uniform global weighted cover theorem, specifically its **local main scaling by angular patch width ell^(3/2)**, not crude angular area upper alone (that would lose a log factor for fixed omitted neighborhoods).

Recall c4_uniform_global_analytic_germ_sharp_final geometry: in any fixed superchart of normalized F_e, can build patch of target angular rectangles width small ell and disjoint enlarged helper arcs length Oell, shape region Ω area Oell around central contact line over fixed transverse parameter interval. Needed properties: all score partials Fp,Fq,Fu uniformly bounded lower, strong physical sign band holds throughout; valid across diagonal after normalization, and rank-good target anchor det≥τ=L^-K. For patch M=ell/s (s actual guard scale), λ=ell n⁶ s⁵, uniform expected cost

    C M sqrt(λ/L)+O(M^(1−η) polylog M)
        = C ell^(3/2) n³ s^(3/2)/sqrt L + lower-power        (5)

over all true rank-good intermediate-scale target demands in patch. It applies to any smaller separated angular square inside fixed superchart, not only chord-scale square ell≈chord separation: construction §4 of uniform theorem centers patch at pair a, fixed t interval, normal shape displacement Oell, root displacement Oell by Fq lower; choose helper widths proportional ell and disjoint if pair separation greater large fixed multiple of ell. If chord≫ell this easier. The remaining proof uses only bounded chart derivatives/margins, ell≥polylog^-constant, and disjoint cells. Thus (5) valid uniformly for finitely many arbitrary smaller separated boxes with helper enlargements inside chart, as well as chord dyadic patches. We specify cutoffs variations below to preserve all hypotheses rather than assuming patch constant independence.

Given target small ε>0, choose A large so coarse large-guard cost O(M_n/A)≤ε M_n/constant. Let H=A hmax with hmax=h0 L^.2. Pairs of angular endpoint separation ≤C H paid individually, expected O(n² H)=o(M_n) by bounded density. For all other pairs with guard sum>H, chord length also≥cH by uniform chord-angle comparability, so true rank-one guaranteed direction interval length≥cH from universal geometry. Deterministic direction mesh O(1/H)=O(M_n/A) hits them all, each chosen direction perturbed commonly to one actual SPD shape preserving finite assigned pair inequalities. This covers OMITTED large-guard demands regardless K.

Choose fine cutoff s_min=a h0 L^-1/20 with small fixed a>0. Any remaining pair with guard sum <s_min has separated endpoints (except close already paid), four true distinct outsider guards within O(s_min), conditional witness count expected O(n⁶ s_min⁴)=O(a⁴ M_n). Choose a small for ≤ε M_n/constant. Extra-third-outsider exceptions at intermediate scales s∈[s_min/2,H] similarly expected total O(n⁷ H⁵)=O_A(n L)=o(M_n), by actual distinct five witnesses. These can be paid globally (even if some would belong to E_K, overcount harmless). Thus only intermediate scales s and appropriate large-gap marked/free exact-three cells need patch proof.

To avoid losing leading mass on rank-small and extremely short chords, choose fixed P>1 (e.g. 2) and cutoff angular separation below L^-P, and τ=L^-K with K sufficiently large so uniform analytic rank-small sublevel area |Δ_e|<2τ is O(L^-P) (finite-type derivative lemma of uniform global proof §3). Their union bad angular area η_n=O(L^-P) can be covered globally by original universal bad-area estimate C(h_b^-1+n² h_b+η_n n⁶ h_b⁴) (true rank-one coarse and fine guard counts) with h_b=h0 L^(P/5). This is O(M0 L^-P/5)+O(n^.8 L^(P/5))=o(M_n) because P>1. This removes rank-bad/tiny chord pairs wherever located, regardless K. Good actual rank≥2τ centers rank≥τ by O(s) displacements s≪τ.

For all remaining patch geometry with ell≥L^-P and s∈[s_min/2,H], prior proof continues to apply: M=ell/s=M0 polylog factor, log M comparable L; λ=ell n⁶ s⁵ between polylog reciprocal (depending fixed P,a) and C_A L; shape helper thresholds ζ=L^-K' can be chosen sufficiently small relative to ell≥L^-P and τ to give o(M) bad p counts (Noetherian relative lemma §5–6); far overlap and near-line inverses still power savings with polylog losses, exact fixed-n cell corrections unchanged; small rank r<2 singleton bound etc. Choose rank c_* fixed sufficiently small depending A,a,P and existing finite family charts so factorial/cover arguments hold. Thus (5) with main constants depending A,a,P but NOT ell (in this range) or which smaller subpatch chart. At fixed patch ell, sum over dyadic s≤H:

    main ≤ C_{A,a,P} ell^(3/2) n³ H^(3/2)/sqrt L
           ≤ C_A' ell^(3/2) M_n.

Errors lower-power and negligible over polylog many chord/guard patches (or finitely many extra arbitrary rectangles). This spells out why changing coarse/fine and tiny-chord cutoffs does not alter sharp main exponent.

Now choose compact K of regular strong pairs at e_* such that omitted angular region cover has small sum ell^(3/2).
- Remove full diagonal band with shorter angular separation<δ for small fixed δ. Cover pairs in it at remaining chord scales dyadic L^-P≲ell≲δ with O(1/ell) square patches as uniform global proof (ell chord scale, disjoint helper arcs). Aggregate cost main ≤C_A' Σ_(ell≤Cδ) ell^1/2 M_n≤C_A''√δ M_n. Tiny chords already globally paid o(M_n). All errors negligible over O(L^P) patches and O(loglog n) levels.
- Away that diagonal band, bad pair set ℬ_* compact, Hausdorff dimension≤1 (§1). For any κ>0 it has Hausdorff 3/2-measure zero, so cover its compact portion separation≥δ by finitely many OPEN angular product boxes of side lengths ell_j as small as desired (≪δ and finite fixed superchart Lebesgue margin) with Σ ell_j^(3/2) ≤κ. To be explicit: choose countable small-ball open cover with sum diam^1.5 tiny using Hausdorff nullity, replace balls by comparable squares, take finite subcover by compactness. Enlarge by fixed factors for guard/helper margins or make them symmetric by swapping p,q, still bound up to fixed factors. These are fixed in n, eventually ell_j≫L^-P. Each fits one superchart after enlarging, with pair separation≫ell_j, so root/guard I,J disjoint and (5) applies. Target pairs inside each box may be covered by its enlarged local palette; overlaps harmless, center displacement O(s) included. Aggregate main cost ≤C_A' κ M_n. Errors lower-power over these finitely many boxes.
- Define U open union of diagonal band and these boxes (symmetric under swap); K its closed complement, a compact regular strong pair set at e_* (contains no bad or diagonal). For e near e_*, strong branch persists on K as §1. Omitted coordinates exactly U for all those e: bad geometry moving with e does not break regularity on fixed compact good K; patch upper applies all small e regardless of actual strong triple locations there.

Choose δ,κ sufficiently small after A,a,P fixed so their main costs ≤ε M_n/constant. Then for all e near e_* (and in fact patch cover constants uniform all e small) and n large,

    E[ legitimate cost to cover all demands outside D_K ] ≤ C ε M_n + o(M_n),

absorbing prior coarse/fine/rank/extra/close counts, and adjusting allocation so ≤desired ε if needed. We may pay a few demands inside D_K too in these upper covers, harmless. Because union of palette for D_K and omitted palette is valid on full P, we have pathwise 0≤E_e−E_K≤R_omit(P,e), expectation small as above. This approximation relies on bad set Hausdorff dim≤1 + **ell^(3/2) local cover cost**, not mere area zero (which would only give o(n^6/5), insufficient relative M_n). Closedness of bad away diagonal ensures compact finite cover, not just countable dense null images.

## 6. Full optimal repertoire concentration and effective tangent consequence

For arbitrary deterministic e_n∈(0,e0], pass a subsequence converging to reference e_*∈[0,e0]. Given ε choose fixed A,a,P,δ,κ and compact K at this e_* as in §5. For n large along subsequence, K remains strong, all estimates §§1–4 uniform on e_n. Thus

    E|E_(e_n)−E E_(e_n)|/M_n
       ≤ E|E_K−E E_K|/M_n + 2 E(E_(e_n)−E_K)/M_n
       ≤ o(1)+Cε.

First term restricted variance concentration §4, second patch omission mean §5. Let ε→0. Hence normalized full optimum centered by own expectation tends0 in L¹ for every such sequence, and compactness contradiction implies sup over 0<e≤e0 tends0. This is concentration of actual optimum, no assumptions about good choices of optimal shapes.

For u≤1 use Jensen; for u>1 use uniform global all-fixed-moments upper from c4_uniform_global_analytic_germ_all_moments_final: normalized E/M_n has every fixed L^v norm uniformly bounded, likewise centered variable by triangle. Interpolate L¹ tending zero with bounded L^{2u} to conclude L^u tends0 (positive L¹ exponent 1/(2u−1)). No explicit full convergence rate since bad-set compact cover chosen after ε, but restricted variance polynomial gap n^-.2 polylog is explicit. Uniform mean remains between positive constants times M_n by previous theorem; any normalized mean subsequence limit yields deterministic random cost limit in all moments.

Effective tangent T_h concentration follows from generic fixed-n exact specialization: for every n, E_e(P_n) eventually equals T_h(P_n) a.s. as e→0. Both bounded by binom(n,2), so their expectations and centered fixed moments converge by dominated convergence at fixed n. Uniform positive-e concentration bounds transfer to tangent as e→0 (choose arbitrary small e or take limit). This avoids redefining coarse physical direction argument at tangent e=0.

Thus leading pressure conjecture no longer has a random fluctuation obstacle in these analytic germs (if theorem accepted), but we have NOT shown normalized expectation converges as n→∞ or equals between same-jet germs at arbitrary slow rates. Polynomial-small same-jet exact specialization is separate earlier theorem. No numerical precision/efficient palette computation claim.

## Dependencies and native control

* c4_general_steiner_tritangency_triple_count_final: a.e. unique strong pair support and bad-contact dimension; local projection regularity; here derive closed bad set and Hausdorff small-cover consequence explicitly.
* c4_uniform_global_analytic_germ_sharp_final: normalized physical pair geometry and patch cost (5); here extend its log cutoffs by fixed constants/powers and use arbitrary small separated boxes, verifying same hypotheses.
* c4_uniform_global_analytic_germ_all_moments_final: uniform normalized high moments for interpolation at final step.
* c4_positive_curvature_oval_power_final: exact equal-boundary adjustment, universal near-normal direction intervals, local monotone Poisson block bounds.
* c4_analytic_germ_fixed_stock_tangent_final: fixed-n exact specialization.

New here: all-SPD deletion/insertion locality relative to unique strong third contact, rare endpoint √H-interval mgf, Efron–Stein on actual optimum, Hausdorff-dimension cover scaled ell^1.5 to approximate full optimum. Native checker exact tangent cubic strong triple with rational points, many effective B magnitudes incl huge anisotropy, affine interval feasibility against real guards and near-third outsider, far-new-outsider positivity; exact cyclic third map counting on synthetic sparse active banks. These controls support deterministic core; stochastic inequalities proved above.
