# Simultaneous polylogarithmic fine-pressure law, global all-SPD annulus and cumulative tail

## Theorem

Use complete unordered strict pair palette on analytic nonconic near-circle oval germs, valid uniform normalized geometry for sufficiently small positive e and effective tangent at e=0 (NOT physical circle). Fixed comparable measurable angular iid density f; no Hölder/continuity assumption. Let e_n be arbitrary in this positive germ range or tangent. Put L=log n, M=n^(6/5)L^(-1/5). For ANY fixed C>0 and deterministic sequence θ_n→0 with L^(-C)≤θ_n≤1, set H=θ_n/M. Fix a∈(0,1) and let E_ann be unrestricted INTEGER real shape palette for all unordered pairs with four true cyclic guard sum in [aH,H]. Let E_tail similarly cover all pairs with guard sum≤H. Then

    E_ann / [M θ_n⁴ log(1/θ_n)] → (25/6)(1−a⁴) d_0,
    E_tail / [M θ_n⁴ log(1/θ_n)] → (25/6) d_0,             (1)

both in probability AND expectation, with d_0=(∫_(S¹) f³)^2/48. These also hold for any alternating deterministic choices among positive e/tangent, uniform in e (for a given θ sequence). Annulus coefficient includes adjacent endpoints (negligible); actual shapes may serve arbitrarily shared requests across whole oval; all true outsiders used. The result strengthens c4_global_uniform_fine_annulus_exact_coefficient_final from iterated θ↓0 after n→∞ to simultaneous vanishing θ at arbitrary inverse-polylog lower bound. Does NOT establish power-small θ_n, central θ fixed leading coefficient, or full all-gap palette.

We additionally derive cumulative tail at iterated limit for any fixed θ then θ↓0, by summing global fine annuli and controlling remaining small gaps. The simultaneous argument handles cumulative along polylog sequences by truncation below a smaller inverse-polylog scale and direct individual payment.

Key new ingredients: (i) exact complex mod-Poisson cluster estimates remain polynomially accurate for tilt parameters O(log log n), chart active scales/inverse margins polynomial in L, and load means potentially inverse-polylog; (ii) use EXACT Poisson means in two-color composition tilt, avoiding any unjustified relative density regularity on shrinking angular cells; deterministic grid offset chosen by integral average, and true reciprocal-width integral over all serving shapes gives coarea in EXPECTATION via actual requests, not limiting f-pointwise formula. (iii) finite n-dependent dyadic patch decomposition of rank-good region down to polylog-small angular side, common chart geometry with polynomial-log inverse margins, bad residual area paid o(finer scale) by universal area palette theorem. Integer rank cap now o(log n) so budget cover asymptotically integral internally. All errors power-small n times polylogs; no fixed-θ result simply reapplied to moving θ.

## 1. Notation and uniform small-parameter bounds

Throughout θ=θ_n≥L^-C, θ→0, H=θ n^-6/5 L^1/5. Thus

    nH=n^-1/5 polylog,  n⁶H⁵=θ⁵ L,  n⁶H⁴=θ⁴ M L.

Let S=M θ⁴ log(1/θ), target fine cost scale. It is n^1.2 times inverse-polylog (up to log factors), and S/M→0 but S≫n^(1.2−c) polylog for every fixed c>0. Therefore any power-saving n^-c relative to M or demands n⁶H⁴, times fixed polylogs, negligible at S. All constants and powers of L may depend C, fixed germ, density bounds, a, entropy parameters, and fixed dyadic cutoff exponents, but not n or chosen e. Statements n^-c·polylog can absorb logs into slightly smaller c. We detail enough bounds to ensure no dependence on shrinking margins worse than polynomial log.

Uniform geometry from c4_uniform_global_analytic_germ_sharp_final: normalized F_e and affine Hermite pzero solve analytic on finite charts through diagonal, raw residual S_e=c_e F_e with c_e≈chord², strong double-contact U/f2 uniformly positive/bounded on chosen strong shape bank, finite supercharts with F_p,F_q,F_u bounds; joint analytic rank sublevel |Δ_e|≤τ area≤C τ^b uniformly e; universal bad angular area palette upper

    C[B^-1+n² B+η n⁶ B⁴]

for arbitrary angular pair set of measure η, via true rank-one direction mesh and true distinct guards for small-gaps (nearby endpoints paid separately). This upper covers all guard lengths and uniform e. Effective tangent inherits any such angular-subset upper via fixed-n full strict trace-group exact specialization; no physical circle use.

## 2. Polynomial-log geometry of local separated cells

For upper later choose accepted dyadic angular rectangles of side ell≥L^-P (fixed P large) whose cyclic endpoint separation≥K ell and normalized rank |Δ_e(center)|≥K ell, K large. Use superchart bank as global fine proof: t range fixed positive bounded length, normal coordinate affine shear around center compatible line, rectangle width Oell. Expanded p/q root/helper arcs length Oell, separated ≳ell, all (p,q) in target and small relative buffer exact compatibility lines interior of bank with margins ≳ell. Δ nonzero throughout enlarged chart by derivative Lipschitz, ≥c ell. Normalized line slope/intercept map lower Lipschitz ≥c ell (least singular value at center and derivative variation small), upper bounded. Root derivatives |φ'_p|, |∂_u φ| bounded above/below constant; strong contact curvatures κ_p,κ_q≈chord² with chord≥c ell, raw |S_u|≈chord² and chord-normal ratio R positive bounded. Thus true strip widths ω_u, ω_q in closed annulus a≤sum≤1 bounded above/below constant, and all needed derivatives at most polynomial in L (indeed normalized chart analytic; any division by separation/curvature/rank ≥L^-O(P)). All shape banks actual SPD for positive e uniformly, tangent valid.

We require the full-stock guard-only event and strip approximation uniformly even as ell shrinks. Verify directly: pzero restriction W_B at any bounded bank shape has C^3 norm bounded by polylog by uniform analytic Hermite affine solve. A free affine chord-normal correction τ l with l vanishing p,q and l' endpoints magnitude comparable separation (unit chord-normal) has bounded C^3 norms; opposite signs. For a true selectable pair with equality at p,q, p guards length≤H and Taylor give |τ|≤H polylog, q guards give |S_e|≤H polylog. Since c_e≈chord²≥L^-2P and F_u nonzero, shape normal displacement from exact pair line O(H polylog), preliminarily. At exact compatible line curvatures κ≈chord², W_B and its derivatives differ from line W by O(H polylog) (uniform affine/shape derivatives times preliminary displacement). Taylor divide each strict true guard inequality by its own gap and by H as in local half-guard proof. Curvature and chord-ratio errors O(H polylog). Eliminating τ gives

    S_u · (u−u_line)/H ∈
      [−κ_q b_q−Rκ_p b_p, κ_q a_q+Rκ_p a_p] + [-O(H polylog),O(H polylog)].

Division by |S_u|≥L^-O(P) retains error O(H polylog) in scaled normal coord. Thus necessary band actual width Hω_u+O(H² polylog), shape displacement O(H) because ω_u bounded. Conversely shrink same interval by C H² polylog (x/H margin O(H polylog)), solve τ for four strict nearest guards. For full outsider sufficiency, at compatible line U≥c f2 so outside radius ρ=L^-Q neighborhoods of p,q it is ≥c ρ⁴ (choose Q large compared P and derivative powers), perturbation O(H polylog) negligible. Near each endpoint within ρ, curvature ≥c chord²≥L^-O(P) and derivative bounds polylog give positive second derivative throughout by choosing Q sufficiently large; off-line/τ perturbation C² small. Hence strict guard positivity extends to farther true outsiders by convex secant slopes. H≪ρ by polynomial n, so guards lie in these neighborhoods. Equal-zero selector then small negative constant yields strict inside. This proves real exact event up to an O(H² polylog) border, with nearest guards determining full physical feasibility for any candidate in bank near root, and necessary displacement or q band O(H). At fixed shape B, q-root derivative lower gives q displacement band similarly Hω_q+O(H² polylog) with ω_q=ω_u|∂_u φ|. All operations smooth with at worst polynomial-log inverse factors; no hidden dependence exponential in 1/ell. Guard intervals length≤H, separated arcs; local block events as earlier fully determined by nearest local guards. Root reciprocal width h_B(p,m)=1/ω_u at exact root φ_B(p), bounded positive and smooth with derivative polylog; at any actual target band shape differs from target line reciprocal by O(H polylog). For all polylog cells these errors uniform (fixed P).

## 3. Extend fixed-order marked mod-Poisson to loglog-sized tilts

Consider one or any fixed m bank shapes in such a cell separated in homogeneous sphere by≥d_n=H^γ times suitable constant, fixed γ<1. Color load counts finitely many colors (we need 2), each qualifying pair's colors independent conditional locations per shape-pair, with probabilities bounded and deterministic functions of local p/guard marks. Exact means μ_(B,c) at Poisson intensity n f. Allow some means inverse-polylog, no positive-order L lower required in MGF. The complex transform relative approximation from prior proof extends uniformly for all complex parameters |t_(B,c)|≤C_t log L (fixed C_t):

    E exp(∑ t Z)= exp(∑ μ(e^t−1))(1+O(n^-c_1)),            (2)

for Poisson and fixed n. Also holds for one global gate combined over any fixed finite regular patches as in global lower, and conditional residual processes with void; we verify extension carefully.

Use same block length w_0=H L², support Poisson mass≤C n w_0=a_n·C with a_n=n^-1/5 polylog. Root coordinate derivative bounds constant, each support union of two intervals of size O(w_0), dependency graph degree uniform for fixed m (or fixed finite patch family), O(1/w_0) variables. Tiny cell ell≫w_0 ensures many blocks, endpoint mergers as earlier. At most one guarded pair on six points and zero below six; actual fixed-shape total count linear in support N (Delaunay/tangent lower lifting), isolated necessary gate linear by spaced active centers. With colors, local Y=e^(∑t_c Z_c)−1 still |Y|≤2 L^{C' N}. For union of k supports of mass≤C k a_n, each point in ≤D+1 supports, product |Y|≤2^k L^{C'' N_union}, requiring all active. Exponential Poisson tilt changes mean by polynomial L factor to ≤k a_n L^Q. Hence bounds on truncated exponential moments with union N≥r are (C^k (a_n L^Q)^r) for fixed k, and for growing k with r≥c k by usual Poisson Chernoff (factor exp(C k a_n L^Q) harmless). Thus every previous connected-weight estimate with constant t becomes same power of n times polylog; large connected cluster cutoff fixed depending graph degree, choose >=7 power as before. Singleton error O((a_n L^Q)^7) and |singleton weight|≤O((a_n L^Q)^6); number supports O(1/w_0), so summed errors n^-1/5 polylog.

Duplicate six-point exception for distinct shapes: normalized row unit great circle along root has speed bounded below by c·ell (rank ≥c ell, other derivative upper), nonzero continuous sign, total variation bounded. If same demand counted by two shapes v,w separated≥d_n away antipodal, then |φ_v−φ_w|≤CH, so dot of row with w ≤CH, projected amplitude≈d_n. Thus candidate p region total length O(H/(d_n ell)), union O(1) intervals per fixed pair. Marked exceptional block count O_m(1+H/(d_n ell w_0)). With ell≥L^-P, contribution times six-point weight (a_n L^Q)^6 = O((H/d_n) polylog)+n^-6/5 polylog power-small. For a single global gate across disjoint demand patches no duplicate exception as proved previously. All sums of nontrivial connected weights, including factor exp(C maxsingleton·k), polynomially small. Complex independent-edge inclusion-exclusion relative expansion identical; negative/complex t no positivity assumption. This proves (2) for Poisson including complex rescaled intensity α near1 (additional mass factor e^{O(k a_n)} harmless). Marks on disjoint support independent, one color at each six-point occurrence as before.

De-Poissonization with t growing: exact mean Lipschitz under complex α, |μ(α)−μ(1)|≤C μ(1)|α−1| for α near1, not absolute lower bound. Follows from exact six-point positive integral (local guard event/color weight/geometry independent of intensity), factor α^6 exp(−α n m_guard), n m_guard=O(nH)→0. Isolation if gate adds window O(H), fine. μ(1)≤C L uniformly. Thus exponent variation in (2) at α=e^{iu} relative to α=1 ≤polylog·|u|. Choose Fourier central range |u|≤L^Q/√n (Q fixed sufficiently large). On central interval ratio G_α(t)/G_1(t)=1+O(n^-c), by mean variation and cluster error. Outside positive-mass complement of all supports independent: local cells' p/q support arcs small fixed separated (uniform even shrinking), global lower reserve arc fixed positive; conditional target void removes only tiny neighborhoods so complement persists. Then

    |E e^{t·Z+iu N}|≤ E e^{Re t·Z} exp(−c n(1−cos u)).
    E e^{Re t·Z}≤exp(L^Q0), |G_1(t)|≥exp(−L^Q0)

for some fixed Q0 since μ≤C L and e^{|t|} polylog. Choose 2Q>Q0+2; tail outside central superpolynomially small relative G_1. Integrate complex Poisson kernel as previous proof; error O(n^-c) times n^-1/2, divide by Pr(N=n)≈n^-1/2. Gives uniform relative (2), also for fixed residual count n−6 and normalized outside-void density.

Point-mass comparison consequence: for any desired integer color counts k_i≥c L/log L and ≤C L, with tilt ratio k_i/μ_i between 1+η and L^Q1, use τ_i=log(k_i/μ_i)=O(log L). Tilt characteristic function by τ vector using (2), then uniform Fourier difference in local mass ≤O(n^-c)∏ k_i^-1/2 from independent Pois(k_i) char absolute integral. At x=k vector independent mass ≥c∏ k_i^-1/2 by Stirling, relative O(n^-c). Undo tilt => exact reference product masses at k_i multiplicative. Same k−1 in one category and finitely many shapes. No lower μ≈L needed. Conditional residual mean perturbation poly n^-c in absolute with μ ratio polylog gives relative mass shift O(n^-c') (log Poisson mass derivative k/μ−1 polylog). This will be used with extra void.

## 4. Global lower at simultaneous scale

Use finite regular strong-tritangent rectangle families K and global all-SPD mesh union gate lower from c4_global_uniform_fine_annulus_exact_coefficient_final §2 and uniform e compactness §7. Given ε, finite parameter cover allows for every e_n a fixed angular rectangle union K_j from finite list with isolated annulus demand density d_K≥(1−a⁴)d_0−ε, reserve arc fixed separated ensures Fourier, bank margins uniform. Actual max gap g=O(log n/n) gives g²=o(H) despite θ≥L^-C, so all-SPD positive-ray necessary localization uniform. Global deterministic H mesh O(H^-2), one gate sum per shape across K_j (unique unordered assignment), mean≤C θ⁵ L common constant C independent n,e. Isolated three-point mark empirical variance O(n) by bounded differences; mean≈n³H² times mark Lebesgue and ∫f³ by global L¹ translation continuity fixed arcs. n³H²=n^.6 polylog ≫√n, so convergence relative uniform finite family; D_K=(d_K+o_p(1))θ⁴ M L as before.

For fixed δ>0 let z_n>λ_n=Cθ⁵ solve I_λ_n(z_n)=6/5+δ. As θ→0,
    z_n~[(6/5+δ)/5]/log(1/θ),   t_n=log(z_n/λ_n)=O(log L).
By (2) and Chernoff, high center probability Z≥z_n L ≤(1+O(n^-c)) n^-(6/5+δ) (exact exponent upper using μ≤λ_n L). Thus expected number high centers n^(6/5−δ) polylog=o(M θ⁴), since θ inverse-polylog. Markov o_p(Mθ⁴); global max center load O(L) with arbitrary high probability by same Chernoff choosing e.g. rate>12/5+J threshold (also t polylog). Consequently high centers collectively cover o_p(Mθ⁴ L) true demands. Remaining each physical shape serves ≤z_n L across K by nearest net center. Lower

    E_ann ≥ (d_K+o_p(1)) θ⁴ M/z_n,

hence liminf normalized in probability and mean ≥(5/(6/5+δ))[(1−a⁴)d_0−ε]. Let δ,ε→0. This is uniform e_n, all sharing allowed, lower expected follows nonnegative.

## 5. Finite dyadic cells at n-dependent log cutoff and cheap rank-bad tail

For upper construct dyadic accepted cells as c4_global_uniform_fine_annulus_exact_coefficient_final §3, now using actual e_n and stopping at depth J_n so minimum accepted side ell≥L^-P for fixed large P. Acceptance thresholds center distance from cyclic diagonal/seams≥K ell, |Δ_e(center)|≥K ell, expanded chart fits uniform superchart. Uniform analytic sublevel gives unaccepted canonical triangle area η_n≤C L^-P b' (b'>0 fixed), and accepted cells disjoint, count O(L^(2P)), uniform summability

    ∑ accepted ell_i² log(1/ell_i) ≤ C

by dyadic tail-area layer cake even for varying e_n. Enlarge each by fixed ε ell_i relative buffer P_i^+, maintaining accepted chart margins. All structural geometry meets §2 with polynomial-log inverse scales. Pay ALL actual pairs in unaccepted angular set by universal bad-area upper from §1 (includes neighboring endpoints) choosing large P so η_n≤L^-P' for P'>5(4C+1), e.g. (increase strict margin). Take coarse B=n^-6/5 L^(P'/5)>H. Then expected cost ≤C(n^1.2 L^-P'/5+n^.8 L^(P'/5))=o(S) since S≥n^1.2 L^(-1/5−4C) log1/θ and strict exponent gap. This works uniform e/tangent via earlier result. No infinite-cover exchange necessary, finite polylog cells at each n.

## 6. Exact-means composition tilt avoids density regularity on shrinking cells

Fix rates 0<r<r'<6/5. For each accepted cell of width ell, use its actual strong rectangular bank in affine (t,u) shear, load rectangle P^+ and mark annulus a≤sum≤1. Define reciprocal h_B(p,m)=1/ω_u(root) as §2, choose global constants 0<h0<inf h≤sup h<h1 and independent incidence colors with π1=(h−h0)/(h1−h0) as local composition proof. Uniform bounded positive probabilities. Choose cutoff χ_B supported on shapes whose root graph meets P^+ in p-length ≥c ε ell, identically1 on all original target compatible lines and nearby O(H) band. This can be defined solely geometrically by root intersection length (continuous with uniform derivative, threshold ramp): target root through P => p-length≥c ε ell within P^+, so choose support half threshold with margin. No f smoothness needed. 
Let μ_(B,c) exact Poisson color-load means at this n,e,H, active shape. Uniform

    μ_(B,c) ≍ n⁶ H⁵ ell = θ⁵ L ell

with constants depend ε,a: upper bounded six-point integral p range ell, q admissible band O(H), four marks∼H⁴, densities comparable; lower on active choose p values whose root inside J^+ away boundary by C H (loss O(H)≪ell by root derivative), positive mark region in annulus, true sufficient q band width cH, no additional intervening guard points probability 1−O(nH)≥1/2, colors positive. Define exact quantities

    Atilde_B = (∑ h_c μ_(B,c))/(n⁶H⁵) ≍ ell,
    Ktilde_B = (∑ μ_(B,c))/(n⁶H⁵) ≍ ell.

We do NOT approximate these by limiting color integrals relative on shrinking arcs (measurable f may not have sufficient modulus). Instead choose s_B>1/h0 solving EXACT means entropy

    ∑_c (μ_(B,c)/L) I_1(s_B h_c)=r,

possible unique for n large since total µ/L≤C θ⁵ell→0. Set z_B=s_B θ⁵ Atilde_B=s_B ∑ h_c μ_c/L. With D_i=5log1/θ+log1/ell, where 5log1/θ→∞ and D_i≤O(log L), algebra as before

    r=z_B[D_i+log z_B+O(1)] +θ⁵ Ktilde_B,

uniform active since Atilde_B/ell bounded, weighted log h constant. Bracket z at (1±η)r/D_i to obtain z_B=(1+o(1))r/D_i uniformly ALL cells n. Thus desired category counts k_c=ceil(s_B h_c μ_c) satisfy k_c≍ z_B L (split ratios µ_c h_c relative sum bounded positive), each ≥c L/log L→∞, ≤C L; tilt ratios k/μ_c positive huge but ≤polylog because θ,ell inverse-polylog and z bounded, indeed >1+η. Reference joint Poisson point mass log=−r L+O(log L) uniformly: exact entropy at unrounded counts, rounding ±1 increases rate by O(log(k/μ))=O(log L), Stirling error O(log k). Thus ≥p_n=n^-r' eventually. Thin with probability p_n/reference mass and select shape iff actual two color counts exactly these k integers. By §3 marked fixed-order point probabilities, unconditional selection probability p_n(1+O(n^-c)), joint fixed-m separated p_n^m(1+O(n^-c_m)). Deterministic selected total rank cap ≤(1+o)r L/D_i, uniformly sublog and ≥c L/log L (active). Counts may involve P^+ outside target, okay.

## 7. True conditional coverage and integral weight without relative mean approximation

Use each active shape's area weight density

    g_B = χ_B/(|T|s_B)

(measurable, no continuity required), multiply by fixed 1+ε slack if desired, and grid mesh δH fixed small δ, in sheared coordinates. We now may choose an arbitrary offset of this rectangular lattice in [0,δH]^2; choose deterministic offset with

    δ² H² ∑_{grid∩bank} g_B ≤ (1+o(1)) ∫_bank g_B dB.

Exists by average identity for Lebesgue integral over uniform random offset (g measurable through exact reference expectations, finite bounded; can take ≤(1+small slack)). Depends only deterministic reference parameters n,e, not realized stock. All subsequent per-target counting and geometry bounds hold uniformly ANY lattice offset. Grid shape bank only χ>0 matters. Assign fractional weight a_B=δ² H g_B/p_n if selected.

For actual target d in P, sufficient strip at each t width Hω_u+O(H² polylog) contained in χ=1 region because target lines root overlap buffer margin c ε ell and O(H) root shifts. Condition six pins and extra void radius Cw_0=C H L². Uniform probability 1−O(nw_0)=1−n^-c polylog. Exact full colored loads on void equal residual vector + target color e_C by prior proof (root derivatives lower, p' outside void implies q' far from pins, outer guards not active). Works for shrinking patches ell≫w_0. Residual exact means perturbation ≤C n⁶H⁵[w_0+ell(w_0+1/n)]=n^-c polylog absolute, and ratio derivative log mass k/μ−1 polylog. All support graph/polylog tilt estimates §3 valid conditional residual laws, same marked colors. Thus marginal lower success event probability given six

    p_n(1+O(n^-c)) ∑ π_c(B;p,m) k_c/μ_c
         = p_n s_B h_B(p,m) (1+o(1))

uniform (rounding relative O(1/min k)→0), far (H^γ-separated) pair covariance relative polynomial as before exact actual target-color average (common void only poly-small). Near only marginal ≤p_n polylog. Importantly multiplication by g_B CANCELS s_B at EVERY usable grid shape, no need Riemann continuity of g or exact μ:

    E[received lower weight | six]
       =(1+o) δ² H/|T| ∑_(usable grid) h_B(p,m).

At each fixed t-grid row, usable u strip width Hω_u(t;p,q,m)+O(H² polylog), h_B(p,m)=1/ω_u(t;p,q,m)+O(H polylog) across strip because root/shape displacement O(H). Grid count width/(δH)+O(1). Therefore each row's weighted contribution δ²H∑ h_B equals δH[1+O(δ)+o(1)] uniformly; sum t rows gives |T|[1+O(δ)+o(1)], endpoint rounding O(H). This proves conditional mean≥1+slack/2 with small δ, independent shrinking ell and arbitrary comparable f. 
Variance same geometry: usable strip count O(H^-1) (T uniform), near H^γ-separated balls contain O(H^γ/H) usable grid points; far relative covariance polynomial, conditional mean bounded by cancellation, weights ≤polylog·H/p_n (g bounded by polylog), near marginal ≤polylog p_n. Choose fixed γ>5r'/6. Variance ≤n^-c +polylog·(H^γ+H)/p_n=n^-c' uniformly. Thus undercovered target failure prob polynomially small, true expected failed demands ≤n^-c'·n⁶H⁴ ell² per cell (six-point factorial upper). Sum O(polylog cells) or total ell² bounded => o(S), pay individually.

Total selected weight W_i has expected ≤(1+o)δ²H∑ g_B ≤(1+o)H^-1∫ g_B by chosen offset and unconditional exact selection probability p_n. We need only mean upper for global convergence (later lower whp), not concentration of W_i at this moving scale. 

## 8. Coarea in expectation with exact means, arbitrary measurable f

For shape B, by per-incidence color interpolation,

    ∑ h_c μ_(B,c) = E_Pois ∑_(actual load pairs d in P^+) h_B(p,m).

Integrate B over bank (bounded nonnegative measurable), Fubini = expected sum over actual guarded demands d in P_i^+ annulus, of ∫_{B serves d} h_B(p,m) dB. This is simply integrating conditional expected color weight; no need simultaneous continuum random colors.

For EACH such real demand d, all p,q separated ≳ell and exact compatibility line for t∈T inside bank by buffered chart. Necessary true shape band in u width ≤H ω_u(t;p,q,m)+O(H² polylog) from §2 (actual feasible set subset, converse sufficient but not needed here). Inside band h_B(p,m)=1/ω_u(t;p,q,m)+O(H polylog), uniformly because root shift O(H). Thus ∫_{u:B serves d}h_B du≤H(1+O(H polylog)), all t. Integrate fixed T:

    (1/|T|) ∫_bank Atilde_B dB
      ≤ (1+o(1)) E_Pois D(P_i^+) / (n⁶H⁴),                 (3)

uniform all accepted cells. This exact expectation-based coarea cancels physical width without relative limiting μ approximation on small rectangles. Conditional guard event true outside stock; even if a demand has other shapes outside bank, only inside counted and same necessary bound. Good.

Since g_B=χ θ⁵ Atilde_B/(|T| z_B) and z_B=(1+o)r/D_i uniformly, chosen offset gives

    E W_i ≤ (1+o) M θ⁴/r · D_i · E_Pois D(P_i^+)/(n⁶H⁴)

times initial slack. This is a direct uniform finite-n reference upper, not limsup per fixed cell.

## 9. Integer rounding uniformly over n-dependent cells

Same actual selected-bank codegree proof as previous exact-load integer theorem, with polylog margins:
- Remove nonisolated demands near guard clusters, expected total global O(n^7 H^5)=o(S). All retained center triples disjoint.
- Near-duplicate line distance <d0=H^γ0 fixed γ0>1/2: line map inverse Lipschitz≤C/ell=polylog, so distinct four-center closeness implies endpoints within C d0/ell, twelve-point integral O(n^12 H^8 d0² polylog), shared endpoint nine-point O(n^9 H^6 d0 polylog). Across O(polylog) accepted cells, these are n-power smaller than M (γ0>1/2), hence o(S). Pay all involved. 
- Intersection of two retained necessary/sufficient strips contained in thin window width O(H), t length O(H/d0), because slope/intercept separated≥d0 and bounded t. Deterministic catalog O(H^-(3−γ0)) (uniform constants/polylog) per cell, each K_n=O(H^-γ0) grid candidates. For fixed m pairwise H^γ-separated selected shapes exact joint probability p_n^m(1+O(n^-c)) via §3+6. Separated packing tuple moment implies with arbitrarily high probability every window max separated packing≤n^η max(1,K_n p_n)+1 (choose fixed m large, union catalog and polylog cells; as prior). Balls radius H^γ each contain O(H^γ/H) thin-window grid points. Max selected weight per shape ≤polylog H/p_n, so pair codegree ≤polylog n^η[H^γ/p_n+H^(γ−γ0)]≤n^-a0 for fixed positive a0<min((6/5)γ−r',(6/5)(γ−γ0))−η, choose γ>max(γ0,5r'/6). Window failure probability n^-J, pay ≤n² per cell, sum negligible. All polylog constants absorbed in strict exponents.
- After failed coverage/near lines/nonisolated deletions, real degrees≥1, edges actual selected shape subsets of deterministic cardinal≤k_max,i=(1+o)r L/D_i=o(L) uniformly, and k_max≥c L/log L→∞ on nonempty active bank. If real count≤M^.9 pay individually, sum polylog negligible S. Otherwise per-vertex exact subset trimming to degree1, uniform dummy padding rank R_i=ceil((1+σ) k_max,i) > all real cardinal. Dummy N_D≥c V≫M^.9, N_tot=R_i W_i+O(1), polynomial bound, dummy/mixed pair codegree≤R_i/N_D, all degrees/codegrees within n^-a0 with fixed a0<.6. 
- Apply sublog-rank part of explicit budget cover theorem: for any such uniform hypergraphs with R_i=o(L) (max across cells/L→0), R_i→∞ min, weighted nearunit and n^-a0 codegree, integer cover ≤(1+o(1)) N_tot/R_i, uniformly. This uniformity follows directly from schedule budget proof (β<a0/2 fixed, budget/rank→∞ uniformly, all min ranks→∞) or sequential contradiction using any sequence of such hypergraphs. Translate derived edges to genuine shape ancestors, ignore dummy, singles actual. Hence actual cell integer cost ≤(1+o)W_i+o(S) total repairs after summing, with all o terms uniform/power-small as shown. No logarithmic integer factor remains because rank cap sublog when θ→0 (even for largest ell).

## 10. Sum exact expectation reference densities at whole oval

Sum resulting upper from §§8–9 over finite accepted cells. Uniform errors/repairs o(S); initial slack fixed ε later →0. For each cell

    E_Pois D(P_i^+)/(n⁶H⁴) ≤ C ell_i²

by six distinct guard factorial upper (endpoints separated ≫H). Thus weighted log part ∑ log(1/ell_i) E D(...) / n⁶H⁴ ≤C by dyadic log-integrability. For unweighted total, buffer enlargement area O(ε ell_i²), density upper yields ∑ E D(P_i^+)−E D(P_i)≤C ε n⁶H⁴. Original accepted cells disjoint canonical triangle, so ∑ E D(P_i)≤E total true annulus demands with distinct guards.

This total expected abundance /(n⁶H⁴)→(1−a⁴)d_0 for Poisson intensity n f (and fixed n similarly): for endpoints cyclic separated> C H use direct global six-point factorial integral over p,q canonical triangle and four scaled positive guards in Γ_a, no intervening additional points factor exp(−O(nH))→1, disjoint guard intervals, density products tend in GLOBAL L¹ to f³(p) f³(q) by boundedness and translation continuity, no relative issue on shrinking cells. Excluding close endpoints separation≤C H changes angular integral O(H); their actual count upper O(n²H) negligible relative n⁶H⁴. Total mark volume (1−a⁴)/24 and triangle half yields density. Hence ∑ E D(P_i^+)/n⁶H⁴ ≤(1−a⁴)d_0+C ε+o(1), uniform. 

Consequently with D_i=5log1/θ+log1/ell_i from previous sections, total expected actual integer upper

    E E_ann ≤ (1+o)(1+slack) M θ⁴/r
               [ 5 log(1/θ)((1−a⁴)d_0+C ε+o(1)) + C_ε ]
               + o(S),

including unaccepted angular area palette paid o(S) in §5. Divide S=M θ⁴ log, n→∞, then r↑6/5 (choose r' between), relative buffer ε→0 and slack↓0. Gives limsup normalized expectation≤(25/6)(1−a⁴)d_0. Lower in probability and mean §4 matches, so expectation convergence. Probability upper follows already from nonnegativity plus lower convergence in probability and matching mean upper: for each δ>0 and small ε>0, mass above target c+δ while other nonnegligible mass ≥c−ε would raise mean by δ times its probability beyond c+o; let ε→0. Thus normalized variable converges in probability. This avoids requiring joint selected-weight concentration for polylog number changing cells. All bound constants joint analytic geometry uniform e, finite regular lower family covers parameter range as prior; hence arbitrary deterministic e_n incl tangent and uniform probability/mean over e by sequence contradiction. Measurable f handled exactly by reference means + expected coarea + GLOBAL density L¹, not unjustified shrinking-cell modulus.

## 11. Cumulative fine tail, simultaneous and iterated

For simultaneous θ_n≥L^-C, decompose guard sums≤H into geometric annuli with upper factors θ_j=θ_n 2^-j and a=1/2. Stop when θ_j falls below e.g. L^(-C') with fixed C'>C+1 (choose final annulus cutoff within factor2); number O(log L). For all used annuli parameters ≥constant L^-C' (enlarge exponent slightly), θ_j≤θ_n→0. The just-proved simultaneous annulus convergence bounds are uniform across this varying j for expectation upper: otherwise choose violating sequence j_n, θ_(n,j_n) still in allowed inverse-polylog range and→0, contradiction. Same for e variation. Therefore each annulus cost expected ≤(25/6)(1−1/16)d_0 · M θ_j⁴ log(1/θ_j)(1+o(1)) with common o(1). Union palettes (all true outsiders). Geometric sum

    (1−1/16) ∑_{j≥0} θ_n⁴ 16^-j [log(1/θ_n)+j log2]
      = θ_n⁴ log(1/θ_n)+O(θ_n⁴).

Tail below H_tail≈L^-C'/M: for separated endpoints true four distinct guards witness expected count≤C n⁶ H_tail⁴=C M L·L^-4C'; close endpoints≤C n² H_tail; both o(M θ_n⁴ log1/θ_n) by C'>C+1 and power gap. Pay individually (every pair individually selectable). Thus cumulative expectation upper ≤(25/6)d_0 normalized. Lower use any fixed annulus a∈(0,1) inside cumulative, theorem lower gives ≥(25/6)(1−a⁴)d_0, then a↓0. Mean+prob convergence as above. 
For iterated n→∞ then θ↓0 (no simultaneous condition necessary), use previous global uniform annulus iterated coefficient at each fixed θ_j=θ 2^-j. Its upper errors uniformly small across j as θ↓0 by same supremum over smaller fixed θ values from limit. Need exchange finite sum and tail j→∞ at fixed θ: old uniform sharp patch upper summed over actual guard scales s≤θ_j/M gives expected cost/M ≤C_{a0} θ_j^(3/2)+C a0⁴+o(1) for any fixed fine cutoff factor a0>0 (not mark annulus). Indeed intermediate local main C ell^(3/2)n³s^(3/2)/√L summed chord patches and s≤θ_j/M, yields O(θ_j^1.5 M); tiny s<a0 h0 L^-1/20 pay factorial O(a0^4 M), and rank-small/very-short chord universal bad area o(M), extra outsider o(M). Coarse large gaps unnecessary; constants uniform e and θ_j≤1 with a0 fixed. Let j→∞ then a0↓0, omitted cumulative tail negligible at scale M for fixed θ. Thus finite annulus sum upper extended countably with arbitrary tail error, then geometric identity yields (25/6)d_0 in iterated limit. Lower any a and let↓0, probability via same finite union/Markov or lower+mean. This completes both versions of cumulative fine-pressure exact coefficient, not entire all-gap palette.
