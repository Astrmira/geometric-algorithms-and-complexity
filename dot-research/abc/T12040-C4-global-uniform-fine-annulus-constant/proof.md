# Global exact fine-guard annulus coefficient for analytic near-round nonconic ovals

## Theorem (global all-pair unrestricted integer, iterated limits)

Fix an analytic nonconic near-circle germ, any sufficiently small positive parameter e, or its effective tangent model at e=0. All actual unrestricted SPD shape palette model for true strict pair selection against every full-stock outsider, angular iid fixed density f bounded above/below by positive constants on circle S¹. Let n→∞, L=log n, M=n^(6/5)L^(-1/5), H=θ/M for fixed θ>0. Fix a∈(0,1). Consider the COMPLETE unordered pair demand family on the whole oval with sum of their four cyclic immediate neighbor angular gaps between aH and H. (Adjacent selected endpoints may have each other as neighbors; we allow them and can pay separately, negligible at this scale.) Let E_global(n,θ) be minimum INTEGER physical shape palette serving these pairs. Define

    d_global = (1−a⁴)/48 · (∫_(S¹) f(θ)^3 dθ)^2.

Then

    lim_(θ↓0) liminf_(n→∞) E[E_global]/[M θ⁴ log(1/θ)]
      = lim_(θ↓0) limsup_(n→∞) E[E_global]/[M θ⁴ log(1/θ)]
      = (25/6) d_global.                                    (1)

Also convergence in iterated probability to this constant (same sense as local composition coefficient). This extends c4_fine_annulus_exact_composition_coefficient_final from fixed generic patch to FULL oval, including near-diagonal and rank-degenerate angular neighborhoods, and allows arbitrary sharing of one actual shape across different patches in lower bound. The factor 1/48 accounts for unordered pair count. In fact the iterated fine limit is uniform in 0<e≤e0 and the effective tangent, as proved in §7 (e may vary arbitrarily with n for each fixed θ). It is NOT the physical exactly-elliptic circle at e=0, not simultaneous θ_n→0, nor leading coefficient for fixed ordinary θ, nor complete palette across all gap scales (one fine annulus family).

The two principal new steps:
(i) Lower: finite union of separated regular strong-tritangent patches, one GLOBAL all-SPD homogeneous mesh and load count per shape taking necessary gates across patches. Despite shared sample points and shape sharing, local block graph degree bounded (finite patch family), isolated six-point duplication impossible for distinct unordered requests (unique patch assignment), so one-shape total gate is mod-Poisson with mean O(θ⁵ L), entropy threshold still 6/5. Approximate full regular domain by such patch unions, retaining a positive-mass reserve angular arc for fixed-n Fourier smoothing.
(ii) Upper: fixed countable dyadic decomposition of all regular off-diagonal rank regions with ∑ angular area × log(1/side) finite (uniform analytic sublevel). Strong-contact normalized geometry yields reciprocal physical widths and derivative ratios uniformly bounded even on tiny separated cells near diagonal; on width-ell cell A_B≈ell on active buffered bank. Composition rate therefore has z_B~r/[5log(1/θ)+log(1/ell)] uniformly ALL cells. Integer rounding factor→1 uniformly; coarea cost weighted by cell demand abundance times this log. Sum, extra log(1/ell) integrable. For each fixed θ, exchange countable sum via old Hausdorff-null-set omission theorem at scale M; no unjustified swapping infinite limsup.

## 1. Global demand density and regular sets

Use ordered local angular coordinates [0,2π) and canonical unordered orientation p<q, so integration region is the open triangle. Its diagonal and boundary seam negligible Lebesgue. For separated arcs and isolated endpoints, actual four guards distinct; normalized density of tight-annulus demands in any angular rectangle P=I×J inside triangle is

    d(P)=(1−a⁴)/24 · (∫_I f³)(∫_J f³),

with actual count/(θ⁴ M L)→d(P) in probability, by exact three-point isolated mark empirical convergence and product (c4_physical_log_load_ld_shared_lower_final §5). For any finite disjoint rectangle family (boundaries null) counts sum; no independence between families needed for convergence. The full canonical triangle density is d_global, since f³(p)f³(q) symmetric and diagonal null. Adjacent endpoints with guard sum≤H have angular separation≤H (their mutual gap contributes), expected O(n²H)=o(M) for each fixed θ; can pay individually. Even other close endpoint pairs cost O(n²H) if needed.

At fixed e the normalized compatibility rank determinant Δ_e on pair torus is analytic on finite charts including diagonal, not identically zero for sufficiently small e (non-low first jet D_h as prior uniform analytic germ theorem), with |Δ| chart-consistent up to nonzero bounded factor; analytic rank sublevel area≤C τ^b for some b>0 by earlier uniform finite-order derivative lemma (fixed-e version enough). Its zero set has Hausdorff dimension≤1: at each zero finite vanishing order m by real analyticity and nontriviality; choose a derivative of order m−1 whose gradient nonzero there (some order-m derivative nonzero). Points of that exact-order stratum satisfy the selected derivative=0 and encountered nonzero gradient, so covered locally by smooth curves via implicit theorem. Countable chart/stratum cover proves dimension≤1. On torus determinant may be local oriented but zero set compact, dimension statement chartwise. Diagonal and seam boundaries also 1-dimensional.

For lower we additionally need regular minimal strong triple pair set: previous c4_general_steiner_tritangency_triple_count_final establishes a.e. strong minimal nonnegative pair support exactly three distinct nondegenerate double zeros, and bad pair set dimension≤1 closed away diagonal, as verified in concentration proof. Exclude it for lower finite patches; upper only uses existence of robust strong TWO-contact support (positive low kernel added), which is uniform everywhere including near diagonal, no minimal triple regularity required. We also exclude Δ=0 for generic line-map rank in upper.

## 2. Global lower on any finite regular rectangle union, shape sharing allowed

Choose arbitrarily small open reserve angular arc R, exclude a slightly larger arc around it and seam boundary from target coordinates. Choose any finite family P_j=I_j×J_j of disjoint rectangles (up to boundaries half-open assignment to be exact) contained canonical triangle, all separated from diagonal, root rank degenerate and bad minimal triple regions, and endpoints away from reserve arc by fixed margins. Make each small enough to permit its compact regular all-SPD positive-ray bank as in c4_physical_log_load_ld_shared_lower_final §4, with enlarged angular chart entrances also disjoint from reserve R. This is possible since regular set open. Finite union K; d_K=∑ d(P_j). Isolated annulus demand count D_K=(d_K+o_p(1)) θ⁴ M L.

Normalize any actual SPD shape globally by trace2 and effective analytic blowup v=(1,B_eff)/||(1,B_eff)|| (tangent same homogeneous representation), so all lie in unit sphere hemisphere. For each patch j, from actual four guard inequalities with compact strong minimal triple S and kernel K, and maximum sample gap g=O(log n/n) good event, any shape serving a target pair within H must lie O(H) from that pair's compact positive ray (t_-≤C(H+g²), F,τ≤CH(1+t_+)), hence in compact bank B_j interior fixed margin. Constants finite for this fixed union, e. Each B_j (actual necessary envelope may include nonphysical v) has unique root q=φ_(j,v)(p) on its p arc, derivative bounded above/below nonzero, compatible contact curvatures positive. This is all-SPD localization already proved, no restriction to constructed bounded B.

Take ONE deterministic δH-net of full sphere (δ fixed small), O_δ(H^-2) centers. For each mesh center v, define gate load Z_v^K as sum over all patches j for which v∈B_j of their enlarged necessary gates (guard half-width interval enlarged ±C_j δ; require isolated centers, mark annulus or all ≤1 as convenient, but use exact unique patch membership). For any actual physical shape v*, its nearest single net center v covers in these gates ALL actual isolated target demands across K simultaneously: if it serves pair in patch j, v* near actual ray and v∈B_j by fixed margin, previous Taylor and root Lipschitz transfer gives necessary gate inflation. Thus we do not pay separately for patch choices in lower bound; one shape may share arbitrary loads across patches.

Claim uniformly every such center v has Poisson/fixed-n scalar transform for bounded real t,

    log E exp(t Z_v^K) ≤ C_K θ⁵ L (e^t−1)+o(L)   for t≥0,   (2)

with constant independent θ (each θ fixed as n→∞). More precisely relative complex mod-Poisson with exact mean O(θ⁵ L). We justify extension from one patch rather than assuming gates independent:
- For each included patch use block+cut partition length w_0=H L² with root images, as earlier mod-Poisson proof. Local gate variables determined by real guard and isolation windows inside union of one p-block (or cut) and corresponding q-image support, disjoint within each patch coordinate groups. Every variable requires six distinct points, at exactly six ≤1, and linear load≤C N_i because isolated centers spacing> C_iso H, q candidates in O(H) root band. Means from bounded six-point factorial integrals O(n⁶ H⁵)=O(θ⁵ L) per patch.
- Across finite patches supports may overlap, including p of one with q of another. Nevertheless each patch's p intervals and q-image intervals have sizes comparable w_0, cut centers spacing≳w_0; each support two intervals length≤Cw_0 intersects only O(1) blocks per other patch in either coordinate. Thus intersection dependency graph degree bounded D_K (finite #patches), independent n and v. Disjoint supports Poisson independent. Outside R independent positive mass.
- Any connected cluster ≥2 local variables all nonzero cannot have only SIX union stock points. First counted demand uses exactly its two isolated endpoints and four true guards. Another demand in six points can only use same two retained centers: other four are within H of one center, cannot themselves be isolated active centers (would need additional outer guard within H, contradiction to isolation, or with exactly three points in cluster one middle unique). All guard windows/exclusions really contained in local supports. Hence six-stock simultaneous count would be same unordered demand, impossible by unique patch assignment and p-region partition. This argument works even if p/q roles differ in other patches, because canonical orientation. No identical-pair duplicate exception within same v.
- Now exact connected-component complex MGF proof of c4_physical_two_shape_modpoisson_high_load_final §§3–4: singleton expansion (e^t−1)E Z_i+O((n w_0)^7); connected nontrivial clusters require≥7 union points, large clusters ≥6 ceil(k/(D_K+1)), linear count bound, total cluster exceptional weight O(B (n w_0)^7)=poly-small, B=O(1/w_0) times fixed patches. Relative complex transform exp(μ_v(e^t−1))(1+O(n^-c)), exact μ_v≤C_K θ⁵ L, uniformly subset of patches and v. Same complex intensity α extension and μ(α) Lipschitz O(L|α−1|) via six-point integrals. All supports avoid reserve R, so positive-mass outside Poisson smoothing yields same relative fixed-size transform (previous §5); no bare n^-1/2 conditioning penalty. This proves (2). Constants may depend K and widths, δ, θ for error, but mean upper coefficient C_K independent θ because n⁶H⁵=θ⁵L and bounded gate geometry across fixed patches.

Thus Chernoff for any z>λ=C_K θ⁵ yields uniform Pr{Z_v^K≥zL}≤n^(−I_λ(z)+o(1)), I_λ(z)=z log(z/λ)−z+λ. For threshold rate>6/5, expected #high mesh centers = O(H^-2) n^(−rate+o)=o(M); for much higher rate>12/5 all mesh loads ≤C L whp by union. Hence union of ALL high centers' target demand gates covers only o_p(M L) of K demands simultaneously. Any physical shape palette for global target, after discarding these exceptional demands, each shape covers ≤z L of remaining K by its nearest global mesh center (max-gap good event). Thus

    liminf_n E[E_global]/M ≥ d_K θ⁴/z_θ,

and high-prob counterpart, z_θ unique root I_(C_K θ⁵)(z)=6/5 beyond mean. Let θ↓0, z_θ~(6/25)/log1/θ, yielding coefficient (25/6)d_K. Finite disjoint rectangles can approximate measurable density of full regular canonical triangle away reserve by arbitrary accuracy: regular set open with complement area zero except reserve, choose dyadic rectangles compactly within it, finite subunion covering as much area as desired. Then reserve arc size→0 (choose charts after), seam negligible, d_K↑d_global. Limits K, reserve fixed before n,θ as needed. Therefore global lower coefficient ≥(25/6)d_global, including probability lower. Sharing across patches did not weaken entropy 6/5; using separate per-patch high-cell lower would not prove this additive statement.

## 3. Dyadic regular patch decomposition with summable log scales

We construct countably disjoint accepted angular squares P_i of side ell_i≤1 inside canonical triangle, covering it except diagonal/seams/Δ=0 area-null. Use dyadic subdivision of [0,2π]^2; boundary half-open convention, discard points outside triangle. For sufficiently small uniform starting scale, accept a cell if center in triangle, distances to its boundary including cyclic diagonal and coordinate seams exceed K ell (large fixed K), and |Δ_e(center)|≥K ell. Also require expanded angular cell needed for helper p/q and root margins fits in one normalized superchart of prior uniform germ. For sufficiently small ell the latter automatically by finite compact Lebesgue number, since centers cover full torus. Constants K large relative uniform derivative bounds, chart expansions, pair transverse and signed geometry (described §4). If not accepted, subdivide; triangle-crossing cells remain unaccepted.

Every good point off boundaries with Δ≠0 eventually accepted: distances positive, |Δ|>0, analytic/Lipschitz chart local so for sufficiently small ell threshold holds. At any sufficiently large dyadic level j side ell_j≈2^-j, the remaining unaccepted area in triangle lies in O(ell_j) boundary/diagonal strip or sublevel |Δ|≤C ell_j, by failure of center thresholds and Lipschitz. Thus residual area≤C ell_j^b' for some b'>0 (include boundary O(ell)). In particular if P_i accepted at depth j_i, layer-cake over prior unaccepted regions yields

    ∑_i |P_i| log(1/ell_i) < ∞,                             (3)

since each depth j contributes tail area O(2^-b' j). All cells' total area triangle full, and ∑ d(P_i)=d_global by bounded density and disjoint assignment. This is stronger than mere area-null rank bad, and needed to sum fine entropy costs.

For fixed relative buffer ε>0 small, enlarge each P_i in both angular coordinates by ε ell_i per side, P_i^+ still in same regular chart and canonical separated domain by K margin. Their abundance densities d_i^+ satisfy

    d_i^+ ≤ C ell_i²,
    ∑_i d_i^+ ≤ d_global + C ε,

because f bounded and area enlargement O(ε ell_i²) (total triangle finite), overlap between buffered cells harmless (used only for helper loads). Also ∑ d_i^+ log(1/ell_i)<∞ from (3). No density continuity required. We will cover original P_i separately, using only P_i^+ for composition reference.

## 4. Uniform physical contact geometry on shrinking separated cells

We explain why local composition theorem's upper constants can be controlled by ell_i only through log scale, not some unbounded curvature/rank factor near diagonal. From c4_uniform_global_analytic_germ_sharp_final §§1–4:
- Normalize pzero compatibility F_e with unit homogeneous B-normal, analytic to diagonal via Hermite divided differences. Raw residual S_e=W'(q)=c_e(p,q) F_e with c_e positive comparable to D_p(q)^2, D_p(q)=chord base angular distance. Uniform chart derivative bounds, F_p,F_q,F_u away from zero in a finite collection of suitable strong support supercharts.
- In each superchart, compatible shape B in a prescribed bounded rectangle on a positive-kernel support interval has true normalized restriction U uniformly comparable to f2(θ)=D_p(θ)^2 D_q(θ)^2, by analytic joint division at p,q; lower holds strictly away contacts. Thus half curvatures κ_p,κ_q each comparable to D_p(q)^2 uniformly even when chord small. Chord-normal derivative ratio R=−l'(q)/l'(p) bounded above/below positive uniformly: chord/tangent angular slopes proportional to chord length under bounded positive curvature/tangent speed (away collision compact), or original raw q normalization proof. Consequently
    ω_u=[κ_q(a_q+b_q)+Rκ_p(a_p+b_p)]/|S_u|
uniformly comparable to total mark, since S_u=c_e F_u with F_u lower/upper and same chord² scale. On a≤mark sum≤1, ω_u bounded positive independent ell_i. Similarly ω_q, |φ_p'|, |∂_u φ| = |S_u|/(2κ_q) have uniform bounds (the root derivative identity exact as before). This chord-square cancellation is essential; using unnormalized derivative with lower bound depending chord would weaken final entropy. Colors h0,h1 can be chosen globally from these bounds.

For accepted cell center a_i, choose t interval T_i of fixed positive length inside its superchart strong bank; compatibility graph central line u=l_(a_i)(t). Define local affine shear u'=u−l_(a_i)(t); determinant 1, u derivative unchanged, bounded slope. Choose rectangle T_i×[-C ell_i,C ell_i] in these sheared coordinates (constants uniform with helper margins). As in uniform chart proof, for p∈I_i^+ and any shape B in rectangle, root φ_B(p) exists inside enlarged q helper arc of size O(ell_i) around central q, with derivative bounds; for any target (p,q)∈P_i^+, compatible line u'(t) lies strictly interior normal range for all t∈T_i. Ensure disjoint larger p/q arcs: cell center cyclic separation≫ell_i by acceptance; choose K large relative expansions. Strong positivity U≥c f2 for root pairs persists across bank inside superchart. Rank Δ nonzero throughout enlarged pair rectangle: center |Δ|≥K ell_i, derivative bounded and helper area O(ell_i), K dominates changes. The slope/intercept map bi-Lipschitz on convex enlarged pair rectangle by choosing K even larger: derivative least singular value≥c|Δ(center)| (projective chart denominator F_u uniformly lower and derivative upper), derivative variation O(ell_i), so integrate against center derivative to get lower Lipschitz. Constants of inverse may grow as ell shrinks, permissible for each fixed patch; entropy exponent proof only needs strictly nonzero. No uniform finite-n convergence as ell→0 asserted. Root/cell margin construction is exactly the chord-scale patch construction in previous uniform all-pair proof, and easier when chord≫ell; small accepted ell ensures fit.

Thus physical bank meets hypotheses local composition upper for every fixed cell, with uniform ω_u/h/ω_q/root derivative bounds and buffer relative ε. Load patch P_i^+ mark annulus. Its reciprocal-width measure A_B defined in (3) local composition packet now satisfies uniformly
    A_B≤C ell_i
on full bank (p arc length Oell and bounded ∂uφ, f, mark volume). For B on a target compatibility line, buffer gives root p interval length ≥c ε ell_i inside P_i^+ by φ derivative upper, thus A_B≥c ε ell_i. Cutoff χ_i=1 on target lines, support active bank A_B≥c' ε ell_i. Therefore active A_B/ell_i in fixed compact positive range depending ε only; all color λ_(B,c) similarly comparable to ell_i since h and both probabilities bounded. Exact coarea ∫bank A_B dB=|T_i| d_i^+ as local theorem (affine shear determinant1 and ∂u root identity). These controls are enough for uniform-in-cell entropy coefficient even though native probability error exponents depend cell.

## 5. Cellwise composition integer upper with uniform extra-log bound

Fix 0<r<r'<6/5 and relative buffer ε>0. Apply local two-color composition construction independently on each fixed cell P_i as in c4_fine_annulus_exact_composition_coefficient_final, using its strong rectangle, buffered load P_i^+, and cutoff. F_i(n,θ)=minimum integer physical palette needed for that cell's annulus target. For every fixed cell and sufficiently small fixed θ, upper

    limsup_n E F_i/M ≤ A(Z_{*,i},β_*) θ^-1 ∫ g_(θ,i)(B)dB,

and high-prob counterpart, β_*=(1/2)min(6/5−r',3/5)>0, g=χ/(|T_i|s_B), Z_{*,i}=max z_B on active bank. All complete true outsiders included. The probability proof constants can depend fixed ell_i, θ, rank; no assumption uniform over infinitely many cells is needed for this separate limsup.

Now derive a **uniform numeric bound on these limsup coefficients** as θ↓0. Let

    D_i = 5 log(1/θ)+log(1/ell_i).

Composition rate equation (from local theorem §7):

    r = z_B [5log(1/θ)+log z_B−log A_B+C_B−1]+θ⁵ K_B
      = z_B [D_i+log z_B+O_ε(1)] + θ⁵ K_B,

because A_B/ell_i bounded positive on active bank, color constants C_B bounded, K_B=ν_B(total)≤C ell_i. For all i, D_i≥5log1/θ (ell_i≤1); as θ→0 grows uniformly. Evaluate rate at z_±=(1±η)r/D_i for any fixed η∈(0,1): correction z log z=O(log D_i/D_i) uniformly small, bounded z terms and θ⁵ K_B vanish. In corresponding s=z/(θ⁵ A_B), both tilt ratios s h_c≫1 uniformly since θ⁵ A_B≈e^-D_i, so rate strictly increasing and candidate valid. Thus bracket z_B between z_±, yielding

    z_B=(1+o_θ(1)) r/D_i

uniform ALL active shapes, ALL cells i. In particular Z_{*,i}≤C/log1/θ uniformly, so A(Z_{*,i},β_*)→1 uniformly, by explicit formula (β_*>0 fixed). Also

    θ^-1 ∫ g_(θ,i) dB
      = θ⁴ / |T_i| ∫ χ A_B/z_B dB
      ≤ (1+o_θ(1)) θ⁴ D_i/r · d_i^+,

using exact coarea and χ≤1. Therefore every cell coefficient upper

    limsup_n E F_i/M ≤ C_i(θ)
        := (1+o_θ(1)) θ⁴/r [5log(1/θ)+log(1/ell_i)] d_i^+, (4)

with common o_θ(1), and analogous high-prob bound with arbitrarily small additive margin for any finite family. This is not a claim joint n θ/ell uniform; only numerical asymptotic of their separately proven limsup upper expressions. Sum ∑ C_i finite for each θ small by (3), and

    limsup_(θ↓0) ∑ C_i(θ)/[θ⁴ log(1/θ)]
       ≤ (5/r) ∑ d_i^+ ≤ (5/r)(d_global+C ε).               (5)

The log(1/ell_i) integrability from rank sublevel geometry kills fine subdivision penalty even arbitrarily high-order rank zeros. No assumption rank lower polynomial uniformly over all cells beyond that.

## 6. Exchange countable cell sum using actual cheap omission of rank-null neighborhoods

We must not infer full cost by swapping countable sum and n-limsup without controlling leftover pairs. Use previous **Hausdorff-null-set omission** consequence of actual sharp patch upper, verified in c4_optimal_palette_pressure_concentration_final §5. We restate applicable form: for any compact angular bad set of Hdim≤1 (possibly with diagonal/seams), and η>0, exists fixed open neighborhood U_bad such that limsup_n expected cost/M of covering every true pair in U_bad (all guard lengths, not just annulus) ≤η. Reason from uniform patch bound:
- choose large coarse guard cutoff A hmax, cost O(M/A) small; tiny gaps below a hmin pay true factorial count O(a⁴ M) small; very short chords /rank-|Δ|<log^-K area O(log^-P) using analytic sublevel and universal bad-area palette estimate o(M); extra outsiders O(n L) lower.
- for remaining actual good intermediate s and separated angular square width ell (ell fixed or ≥log^-P), patch upper C ell^(3/2) n³ s^(3/2)/sqrt L + lower-power, sum s≤A hmax yields ≤C_A ell^(3/2) M; valid for arbitrary smaller separated squares in fixed supercharts and diagonal chord patches. Cover compact off-diagonal Hdim≤1 set by finitely many tiny open squares with sum ell^1.5 arbitrarily small (Hausdorff nullity), enlarged by constant for helper margin still small, each square tiny relative to separation. Diagonal band width δ at remaining chord scales ell≤δ has O(1/ell) patches, summed main C_A√δ M. Coordinate seams are just additional 1-dimensional compact bad set; same square cover away diagonal. Choose cutoffs and covers to get η. The derivation in concentration proof used this geometry for bad strong triple sets, but actual omitted cost uses only Hdim cover, rank/guard cutoffs and physical patch theorem, not tritangent condition on U. Thus applies to Δ-zero set + diagonal/seams here. Tangent e=0 inherits omitted bounds by fixed-n exact all strict trace group specialization from analytic germ and dominated convergence for any angular demand subset; upper cutoffs uniform for positive e, U fixed. For fixed positive e no tangent transfer required.

Let bad set be diagonal/seams and Δ_e zeros (compact, Hdim≤1 by §1). After processing all accepted cells up to sufficiently large dyadic depth J, remaining triangle coordinates lie entirely in U_bad: outside U_bad compact distance from boundary/diagonal and min|Δ| positive, so all sufficiently small cells accepted by thresholds. This also follows residual condition center rank/distance. Therefore full target palette cost ≤ sum of palettes for finitely many accepted cells up to J (each covering its true pairs against full stock) + omitted pair palette covering U_bad. Adjacent selected pairs near diagonal included in omitted or paid O(n²H)=o(M). Union valid, shape reuse across cells only lowers cost. For fixed θ and arbitrary η, choose U_bad and sufficiently large finite J (may depend θ/η), then

    limsup_n E[E_global]/M ≤ ∑_(i: depth≤J) C_i(θ)+η
                           ≤ ∑_i C_i(θ)+η.

Let η→0 for each fixed θ. This rigorously exchanges countable cover upper using actual omission, no uniform n convergence over cells claimed. For probability: finite sum of cell palettes satisfies corresponding high-prob sum upper + arbitrary margin; omitted nonnegative cost expectation≤η M in limsup, so violation by a fixed positive margin δ M has probability≤η/δ by Markov. Let η→0 with θ,δ fixed. Thus same upper leading bound high probability for fixed θ, then normalize fine coefficient using θ-dependent chosen margins (θ fixed before n). 
Finally apply (5), take θ↓0, r↑6/5 with r' between r and6/5 selected fixed during limits, and relative buffer ε↓0. Gives upper (25/6)d_global, matching lower §2. This establishes (1) and iterated probability. Degenerate angular coordinates not discarded by assumption; their entire neighborhoods paid through actual full-stock omission controls, and analytic rank sublevel governs countable subdivision. All-SPD sharing across arbitrary patches accounted in lower.

Sections 1–6 establish this first at fixed e or tangent. We now strengthen to the uniform-in-germ parameter iterated limit; still no simultaneous θ_n shrinking or fixed ordinary θ coefficient. Nor does summing annulus fine coefficients determine full palette at ordinary critical scale, where θ is not small and integer budget factor nontrivial.


## 7. Uniform positive near-germ parameter in the iterated fine limit

Shrink fixed e0>0 if necessary as in earlier uniform analytic germ sharp theorem. Interpret e=0 as normalized effective tangent model (not physical circle). Then we also have

    lim_(θ↓0) limsup_(n→∞) sup_(0≤e≤e0)
         | E[E_(e,global)(n,θ)]/[M θ⁴ log(1/θ)] − (25/6)d_global | = 0,  (6)

and same with sup_e probability of deviation >any fixed ξ>0 tending to zero. The following compactness details matter for arbitrary e_n close to zero.

Uniform structural inputs are already established in c4_uniform_global_analytic_germ_sharp_final: normalized analytic charts through e=0 including diagonal, uniform joint strong f2 support ratio, raw S=c_e F with c_e≈chord², finite supercharts with uniform derivative/margin bounds, analytic rank sublevel area {|Δ_e|≤τ} ≤C τ^b for all e∈[0,e0] (same exponent/constants from nontrivial limit and finite derivative cover), uniform known sharp patch upper and omissions. Strong minimal triple support persists locally in e on compact regular pair sets at any reference e_* by analytic contact system (previous concentration proof §1). All angular demand density d(P) independent e.

**Uniform lower.** Given ε>0, choose one small reserve arc R (and angular margins) so target abundance lost by excluding either endpoint there <ε. For each reference e_*∈[0,e0], choose finite disjoint regular strong-tritangent patch family K(e_*) as in §2 with d_K≥d_global−2ε. These compact patch banks and their positive ray, contact separation and curvature margins, root derivative bounds persist throughout some parameter neighborhood of e_*. Can choose same homogeneous compact bank B_j enlarged slightly so all actual positive rays for near e fit, all roots regular; chart definitions depend analytically on e but uniform bounds. Max sample gap event independent e. Thus global gate MGF (2) and high-cell exclusion hold uniformly for e in such neighborhood (all finite support graph constants uniform; reserve arc still avoids supports). Compact interval covered by finitely many neighborhoods after shrinking closures within valid charts, yielding finitely many fixed angular patch families K and a finite maximum constant C_K for gate mean. Their actual isolated demand abundance events converging in probability simultaneous (finite family, same iid angular law). Therefore lower bound for any e uses λ=C_max θ⁵, threshold z_θ solving I_λ(z)=6/5, and demand coefficient ≥d_global−2ε, with uniform probability; mean lower from nonnegativity. For θ fixed let n→∞ then θ↓0, z_θ∼(6/25)/log1/θ independent e, then ε→0. This proves uniform lower half of (6).

**Uniform upper via parameter subsequences.** For any fixed sufficiently small θ, consider arbitrary sequence e_n∈[0,e0] with subsequence converging to e_* (to bound sup limsup, any extremizing sequence has such subsequence). Construct fixed dyadic decomposition based on Δ_{e_*} in §3. The residual-area bound and log integral (3) have constants uniform in e_* by the joint analytic sublevel and finite uniform superchart geometry, not merely some finite number depending reference. Thus ∑ d_i^+≤d_global+C ε, ∑ d_i^+ log1/ell_i≤C_ε with uniform constants.

For every finite set of accepted cells at e_*, their angular rectangles are fixed and rank positive throughout expanded charts by acceptance margin. For all e sufficiently close to e_*, these rectangles and associated strong two-contact chart banks persist with uniform contact/shape/root/line-map margins. The affine shear by central line l_(a_i,e)(t) may depend on e continuously (determinant1; grid chosen deterministically per e). Uniform chord-square ratio and width estimates from §4 hold all e, so A_B/ell_i bounded above/below with same uniform ε constants on active bank for every nearby e (cutoff can be defined using A_B at that e, continuous by joint root/density argument). For each fixed finite cell family, all probabilistic proofs of local composition upper remain valid uniformly as e_n→e_*:
- bounded chart derivatives, incidence support lengths, rank/duplicate great-circle sublevel constant, and contact separation are uniformly valid on neighborhood;
- six-point exact mean integrals uniform by root diffeomorphism composition and density translation continuity; colors continuous joint contact parameters and bounded probabilities; complex MGF cluster estimates rely only these uniform constants;
- fixed θ gives uniform positive λ_c and threshold ratio compact range on active bank of each fixed cell, exact composition rate/point-mass Stirling uniform;
- conditional void, coverage variance, fixed-order thin-window packing and codegree discard all depend on uniform chart bounds, e deterministic per n. Rank cap may vary e but uniformly bounded by the cell's rate estimate (4) for z_B, so apply abstract budget lemma with fixed rank cap tending to any common upper (can pad to slightly above this; integer factor→1 uniformly as θ↓0). All individual repairs upper o(M) uniform on this neighborhood.
Hence each fixed accepted cell obeys along e_n the same coefficient bound C_i(θ) of (4) with common o_θ(1) independent i,e_* (coming from width/A_B bounds). Coarea d_i^+ remains exact at each e. We do not require infinitely many cell margins persist for one common e-neighborhood.

Bad set for decomposition at e_* may differ from actual Δ_(e_n) zero set. But leftover fixed angular neighborhood U_bad of reference bad set can be paid by uniform omission theorem (Section6), which applies to any Hdim≤1 reference subset with its fixed finite open covers and uses actual rank-small Δ_e cutoff uniformly. Therefore for each θ and chosen η, choose U_bad and sufficiently many finite accepted cells at e_*; for n large e_n close enough for ALL these finite cells, their local upper uniform, and U_bad cost limsup ≤η M uniform. Sum then η→0 for fixed θ; coefficients log sum bound uniform in reference. Thus any e_n subsequence yields same common upper as (5). By contradiction choose sequence n_k,e_k violating sup expected upper (or sup probability upper) and extract e_*; impossible by this argument. We conclude (uniform e) limsup_n normalized mean upper bounded by

    (1+o_θ(1)) θ⁴/r [ 5log(1/θ)(d_global+C ε) + C_ε ],

and probability analogue with any positive margin at fixed θ. Let θ↓0, r↑6/5, ε↓0. Together uniform lower proves (6). This compactness is only over e at fixed θ; all local rates and finite cover choices may depend θ and desired margins. It does not prove uniform simultaneous vanishing θ_n or ordinary fixed-θ normalized expectation convergence. The normalized tangent at e=0 is valid by same geometry and earlier fixed-n exact specialization for omission, while physical circle remains its distinct regime.
