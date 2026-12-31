# Uniform sharp all fixed positive moments for nonelliptic analytic germs

## Result

Under precisely the full analytic-germ setting of c4_uniform_global_analytic_germ_sharp_final (any non-identically-elliptic jointly real-analytic family through circle or fixed affine image ellipse, comparable fixed iid angular law, complete actual free-SPD pair repertoire), strengthen uniform expected sharp order to EVERY fixed real u>0:

    c_u [n^(6/5)/(log n)^(1/5)]^u
       ≤ inf_(0<e≤e0) E[E_e(P_n)^u]
       ≤ sup_(0<e≤e0) E[E_e(P_n)^u]
       ≤ C_u [n^(6/5)/(log n)^(1/5)]^u.

The small interval e0 can be kept from the germ geometry theorem (reduce once to satisfy the same fixed chart compact margins if needed); rank multipliers and constants may depend on u, not e,n. Lower is earlier uniform all-SPD high-probability lower, upper u≤1 Jensen. For u>1 prove full L^u sharp upper. This is full-stock/all-pairs, all positive perturbation rates. It does not assert an asymptotic leading constant or relative concentration; the first-nonconic jet pressure conjecture remains open. No global sharp moments claim for merely C⁵ nonanalytic variation.

Use the new uniform global mean proof as geometry and basic probability. Need two additional ingredients: deterministic mask on EVERY helper edge ensuring arbitrary far-shape common-edge fraction small (rather than merely shapes on same anchor strip); all-moment control on the global rank-bad angular set at leading log order, not merely its expectation. The abstract fixed-m factorial product and area-moment method from c4_global_analytic_sharp_all_moments_final transfers under verified uniform inputs.

## 1. Rank mask for every potential incidence, preserving anchor strip mass

Retain parameters of uniform global mean proof: L=log n, M0=n^6/5, s intermediate guard scale h0 L^-1/20/2≤s≤h0 L^1/5 with h0=M0^-1, dyadic chord scale ell≥c/L, patch M=ell/s, λ=ell n⁶ s⁵, Ω shape area ≍ell, true signed strip width O(s). Designated target centers satisfy |Δ_e(p_i,q_j)|≥τ=L^-K, with Δ_e=det(L_e,L_p,L_q) normalized through coalescence. Shape line map and all derivatives bounded uniformly; determinant of shifted line slope/intercept map comparable Δ_e up to O(s). All potential edge graphs bounded deterministic degree, O(M) edges, actual signed physical selection.

Introduce extra mask on EVERY potential edge (including all helper edges) requiring

    |Δ_e(p_i,q_j)|≥ζ_2=L^-K2

for sufficiently large fixed K2>K. This does NOT alter any designated target anchor (their rank≥τ), and deletion keeps physical sufficiency, bounded degrees, all reference load uppers and all previous close-line discard/overlap estimates. Need rigorously check lower anchor-strip load persists, since moment proof needs masked graph bank not just designated vertices.

On center shape line H_a(t) of good anchor a with shifted level d_s, let g_H(p) root as in mean proof, analytic on fixed superchart product incl diagonal. Besides previous helper A(P,p)=V_a·L_e(p,g_H(p)), consider new analytic scalar

    B(P,p)=Δ_e(p,g_H(p)),

where P=(e,p_a,q_a,t,d_s). At anchor p_a, root q_a exactly for all t, so |B(P,p_a)|=|Δ_e(a)|≥τ. Apply the SAME analytic relative derivative-ideal/Gronwall lemma from uniform global proof §5 to this B on fixed compact product neighborhoods; it applies with derivative order0 at p_a as well as positive order. Thus for each t the set of p with |B|<2ζ_2 has length ≤C τ^-1(2ζ_2/τ)^(1/N') and at most O(τ^-1) components after partition, for fixed N'. Choose K2 sufficiently large that length=o(1/L), so its s-grid count o(M) since ell≥c/L. Prior helper A with derivative lower τ likewise has bad grid count o(M) for threshold ζ_1=L^-P sufficiently tiny. Choose ζ_1≤ζ_2 and sufficiently smaller as needed below. Therefore for each t a fixed positive fraction of helper p centers simultaneously have |A|≥ζ_1 and |B|≥2ζ_2.

To turn this into positive average graph load, repeat prior relative root sweep argument partitioning t interval into full subintervals of length c ζ_1 (remainder O(ζ_1)). If one t in such subinterval has both good magnitudes, uniform second t derivative of root implies its derivative throughout has same sign and within factor2 of good-point derivative ≥c'ζ_1, for small fixed c. Uniform first t derivative of B and ζ_1≤ζ_2 ensure |B|≥(3/2)ζ_2 throughout after shrinking c. Root traverses q length≥c ζ_1²≫s, inside larger J with margin ≳ell. It visits q centers within small c_0 s over fixed positive fraction of time, via uniform grid period and relative derivative factor2. For all those t, and throughout narrow anchor-strip cross-section of width O(s), nearby q center is within O(s) of root. Uniform Δ derivatives then imply |Δ_e(center p_i,q_j)|≥ζ_2 (s≪ζ_2), so this very incidence is retained by mask. Sum helper t-measures using for-each-t simultaneous good count, ignoring negligible remainder; as before

    ∫_(S_a)|G_H^mask| dH≥c M s,

with fixed c independent ell,e,n, and hence subset S_a area≥c's has masked deterministic graph size≥c''M. Shape-degree and physical signed-strip conditions unchanged. Thus old normalizer lower λ_H≈λ on cutoff Ω' meeting every anchor S_a persists, as do old conditional factorial and near/far SAME-anchor strip overlap (mask can only reduce overlap, and new λ_H comparable on cutoff). In particular previous mean proof works without any loss on this masked bank. The earlier two-stage exceptional anchor count and near-line discard among active good anchors are unchanged, or use exactly same argument with masked deterministic graphs. This mask handles moving reflection loci uniformly without requiring fixed exact reflection lines.

## 2. Common edges of arbitrary far shapes now polynomially sparse

Take any two distinct shapes H,H' in Ω in affine (t,u) coords, distance d=||H-H'||. Their common masked incidence anchor lines l_a(t)=intercept+slope*t have uniformly bounded slopes, and each shape within O(s) of every such line. If d≫s and any common line, it follows |t-t'|≥c d: because |u-u'|≤C|t-t'|+C s by being near same bounded-slope line. Any two common anchor lines l_a,l_b both nearly pass through H,H', so evaluating their difference at t,t' gives

    |slope_a-slope_b|≤C s/d,  |intercept_a-intercept_b|≤C' s/d.

Thus all common potential edge centers have shifted line map Ψ within radius ρ=C s/d of any one common line (empty intersection trivial). This is a direct affine calculation; no global injectivity. EVERY such anchor candidate satisfies mask rank |Δ|≥ζ_2. Shifted map determinant≥cζ_2 for large n since perturbation O(s)≪ζ_2, derivatives bounded. Apply inverse-box preimage count exactly new mean proof §7, now to entire enlarged I×J bank and threshold ζ_2: cover by O((1+ell/ζ_2)^2)=polylog boxes of side small cζ_2; in any box containing rank-good point derivative close to its fixed invertible matrix, lower Lipschitz cζ_2. Within each box preimage of line ball radius ρ thus at most C(1+ρ/(ζ_2 s))² center pairs. Total polylog times that. For any fixed small far exponent γ0>0, say 1/8, if d≥M^-γ0 then ρ/s≤C M^γ0, so

    |G_H^mask ∩ G_H'^mask| ≤ polylog · C M^(2γ0)
                              ≤ M^(1-β)

for fixed β>0 all sufficiently large n, uniformly e,ell,s. This strong arbitrary-shape bound (not just same anchor) supplies all high-factorial moment controls. Near shape pair area for distance <M^-γ0 is ≤C M^-2γ0 per first shape, hence relative to Ω area ≳ell is ≤C ell^-1 M^-2γ0, small fixed power after polylog ell inverse.

## 3. High moments of integrated factorial weights at shrinking shape-area scale

Fix u>1 and integer m≥u. Use previous c4_global_analytic_sharp_all_moments_final proof §§3–4, with |Ω|≈ell (instead of older fixed-oval short-chord ell³). Verify inputs: for any far tuple (all m shapes pairwise distance≥M^-γ0), all pair common edge counts ≤M^(1-β) by §2, deterministic each graph degree constant, union of m graphs degree bounded by m times it, count O(M); exact cell reference actives p≈sqrt(λ/M), λ and reciprocal polylog; r=floor(c_*sqrt(λ log M))=O(log M), same locally; fixed-n exact three-count correction 1+O(M^-1/2) uniformly for O_m(log M) cells. Thus its fixed-m-group factorial product upper holds unchanged. Briefly: expand ordered lists of r distinct edges per group, partition by shared actual vertices; singleton components normalized mass1; identical-edge components repeated across groups bounded by pair intersections power-small (at most m repetitions), and connected components with v≥3 bounded by M^{1-v/2} times polylog factors per occurrence from bounded-degree exploration, yielding M^-c per affected label; choose/partition defective labels polylog per label. Sum positive weights gives far normalized product≤1+O(M^-c_m), uniform constants. No assumptions of fixed analytic geometry in these finite combinatorics; all hypotheses explicitly met.

For r≥2 let w_H=(D_H)_r/λ_H^r on masked Ω' cutoff and W=∫_Ω w. As prior proof, maximum trace event Max_good={all D_H≤C_J log M} fails with probability O(M^-J) arbitrary J, unchanged by mask. On this event w≤M^(C_J' c_*) by bounded sqrt(x)log(C/x), x=λ/log M, and choose c_* small also depending on m,J,γ0. Fubini on W^m 1_Max_good, integrate far tuples with above expectation ≤C_m |Ω|^m. Near tuples (any pair distance<M^-γ0) have volume ≤C_m |Ω|^(m-1) M^-2γ0. On Max_good product ≤M^(C_J' m c_*); choose exponent ≤γ0. Near contribution ≤C_m |Ω|^m ell^-1 M^-γ0=O(|Ω|^m). Hence

    ||W 1_Max_good||_m ≤ C_m |Ω| ≤ C_m ell.

This is essential area factor for dyadic chord summation. Prior exact weighted cover (real degrees, pair codegree via surviving line overlap, dummy normalization and rank-halving epoch) bounds actual designated cost pathwise by O(W'+1/r) with W'=(const λ/(s r))W, plus real singleton fallout; unchanged by mask and smaller c_*. Thus L^u main cost ≤C ell λ/(s r)=C Mλ/r≤C M sqrt(λ/log M) as before. Max-bad fallback O(M²) gives L^u≤C M^(2-J/u) negligible choosing J large. No dependence of rank c_* on e permitted; it depends only on fixed u and fixed family constants.

Factorial-bad and active-near-line discard counts have first moments O(M^(1-η) polylog), same proof after mask anchor mass restored. They are dominated by N_I N_J where each side actual active cell count N_I has every fixed L^v norm ≤C_v sqrt(M λ): expand fixed integer label moments, exact fixed-n correction for finitely many distinct cells, reference p≈sqrt(λ/M), mean diverges. Hölder gives ||N_I N_J||_v≤C Mλ. Interpolating each sparse count between L¹ and L^{2u}, positive L¹ exponent 1/(2u-1), yields lower-power O(M^(1-η') polylog), still negligible after polylog patch/level counts. No independence among discard events assumed. Small actual-family deterministic fallback M^.9 trivial. If r<2 pay all targets, L^u≤C Mλ≤C' M sqrt(λ/log M) since λ log M bounded, by same broad cell totals. Hence for every fixed local patch, earlier mean estimate now true as L^u with same main order and uniform constants including ell. 

## 4. Global rank-bad angular set at leading log rate in L^u

The only new global fallback relative to fixed-oval moment proof is moving bad rank set. Need not extrapolate a first moment of leading order to high moment. Use monotone real guard counts from c4_global_analytic_sharp_all_moments_final §6. For angular interval I of length a≫H and actual stock, denote A_(H,j)(I) = # selected sample points in I having at least j distinct other sample points in angular radius CH, j=2,3. Poisson(2n) enlarged local blocks of scale H, color bounded overlap, local variable N_B 1{N_B≥j+1}; every fixed moment ≤C(nH)^(j+1) for nH≤1; expand independent block sum moments, Minkowski color classes; coupling fixed n gives

    ||A_(H,j)(I)||_v ≤ C_(j,v) a n^(j+1) H^j

whenever main scale a n^(j+1)H^j≫1. All constants uniform angular density bounds. Similarly B_H close pair count L^v≤C n²H for diverging scale. No curve shape dependence, use angular not arclength, equivalent uniformly by speed. Reference proof includes the small-mean term and Poisson tail, neither needed at our polylog a,H scales because main means diverge by powers.

Bad true pair set from mean proof |Δ_e(p,q)|<2τ or shorter angular separation<C0/L has uniform area≤C/L. At H=h_max=h0 L^1/5, cover every bad pair with R_pair≥cH by coarse direction mesh O(1/H), actual physical uniform rank-one intervals; all angular close endpoint pair sep≤C H cost norm O(n² H) negligible. Other bad pairs with Rpair<cH necessarily both endpoints have two real outsiders in angular radius C'H (chord comparability as before). For ANY bad coordinate set of the stated form, tile angular circle into deterministic macro intervals length a comparable to small c τ (τ=L^-K, choose K≥1), cyclic partition integer adjust. Number O(1/a). If product of two such intervals intersects bad set, whole product lies in thickened bad set {|Δ_e|≤3τ} or sep≤C'_0/L: uniform derivative bound of Δ gives O(a) increment ≤τ for small c, cyclic distance Lipschitz gives O(a)≤C/L. This thickened set has area≤C/L by same uniform analytic sublevel power (K chosen large) plus short chord. Since macro cells disjoint equal comparable areas a², at most C/(L a²) distinct ordered products intersect bad set (endpoints harmless choose closed closures). This is uniform even if bad set highly disconnected or moving with e.

For each such interval pair I,J, all corresponding narrow-guard demands dominated by A_(H,2)(I) A_(H,2)(J). Their L^u norm ≤C (a n³ H²)² by Hölder and monotone count, since a polylog^-K and H critical => a n³H² diverges by power. This also valid I=J (overcounts, can allow selected pair itself among nearby other points; true subset). Sum Minkowski over ≤C/(L a²) macro products yields L^u cost

    C n⁶ H⁴/L = C M0 L^-1/5.

Thus bad-rank/short-chord angular fallback at leading order has sharp all-moment bound, not just expectation. Coarse direction and very-close pair pieces included already. No independence of macro count products needed. This new simple macro thickening avoids special fixed reflection angle treatment.

## 5. Remaining global assembly

Fine guards (<h_min) count ≤A_(h_min,2)(whole circle)², L^u≤C n⁶ h_min⁴= C M0 L^-1/5. Extra outsider exceptions over intermediate scales all bounded by A_(h_max,3)*A_(h_max,2), L^u≤C n⁷ h_max⁵=C n L lower order. Close/coarse counts as §4 or mean proof. All actual full stock guard conditions justified; monotone broad counts overcount safely, no independence required.

Per good patch ell, s, type/shift the L^u bound of §3 is

    C M sqrt(λ/log M)+O(M^(1-η') polylog)
     = C ell^(3/2) n³ s^(3/2)/sqrt L + lower power.

Sum Minkowski over O(1/ell) chord patches, finite types/shifts, dyadic ell≥c/L and s≤h_max. Geometric ell^1/2 and s^1.5 sums yield C n³ h_max^1.5/sqrt L=C M0 L^-1/5. Every error lower-power negligible because polylog many patches and levels and M=M0 polylog. Union of all actual palettes covers entire stock true requests; optimum never exceeds this valid pathwise sum. Hence L^u norm upper uniform over 0<e≤e0. Lower from uniform local all-SPD theorem extends every positive moment. This completes claimed all-fixed-moment order.

Dependencies: c4_uniform_global_analytic_germ_sharp_final (all new analytic physical and shape-cover geometry, relative finite-type lemma, bad-rank area/patch decomposition); c4_global_analytic_sharp_all_moments_final (fixed-m factorial component, area moments and real guard block norms); c4_log_rank_epoch_sharp_all_scale_local_final (rank-adapting factorial and weighted cover); c4_general_nonconic_profile_uniform_final (uniform all-SPD local lower). No leading deterministic coefficient, no conjecture asserted closed, no claim of numerical finite precision.
