# Exact cubic-jet strict trace count and leading stochastic specialization for arbitrary perturbation rates

## Results

Let P_n be n distinct angles on the circle, and consider the cubic tangent family with shared shape B=(B1,B2) and arbitrary affine terms,

    U(θ)=2cos3θ+B1cos2θ+B2sin2θ+a1cosθ+a2sinθ+d.              (1)

Here we count the number of distinct strict k-point traces realizable by SOME B and affine terms, not the minimum number of shapes covering them. A cyclic run is a maximal consecutive nonempty selected block in angular stock order, among a nonempty proper selected subset.

1. **Exact finite-stock tangent trace criterion.** Every subset with at most two selected cyclic runs is selectable, none with four or more. For exactly three runs choose six real angular transition-gap intervals in cyclic order, first crossing entering selected run, with consistent lifts over a period; denote lower/upper gap endpoints ξ_j^-, ξ_j^+, j=1,...,6. Selectable iff

       ( Σ_j ξ_j^-, Σ_j ξ_j^+ ) contains an odd multiple of 2π.    (2)

   In particular for three isolated selected points p,q,r, with predecessor/successor angular gaps g_i^-,g_i^+, feasibility iff the circle angle sum p+q+r has an asymmetric interval of radius halves of those true gaps containing π mod2π. This criterion uses full actual labels, not merely existence of a formal contact solution.

2. **Exact rotation-averaged tangent count.** For ANY fixed distinct angular stock rotated by an independent uniform angle, let T_k be number of selectable strict k-subsets (1≤k<n). Its average is EXACTLY

       E_rot T_k = n + (n/2)(k-1)(n-k-1)
                      + binom(k-1,2) binom(n-k-1,2).           (3)

   Binomial zero convention. Thus same exact expectation for uniform iid angles, no assumption on guard-spacing independence. The extra third term is genuinely 3-run traces. For actual physical circle itself (unrestricted SPD), exactly ≤2 runs selectable; its deterministic count has first two terms only.

3. **General analytic germ with first cubic jet, arbitrary rates.** Let x_e(θ) be any jointly real-analytic family of strictly positively curved embedded ovals through unit circle, not identically ellipses, whose first nonconic normal residual class [h] modulo L_2 under analytic five-anchor conic normalization is a nonzero pure cubic Fourier harmonic up to positive scalar and fixed angular rotation (thus arrange h=2cos3). Use genuine unrestricted SPD ellipse selectors on finite stock x_e(θ_i), testing every actual point and strict labels. There is e0>0 independent of n/stock such that for every 0<e≤e0, at most two runs always selectable and four or more never. For any fixed distinct angular stock randomly rotated by uniform phase, the expected selectable 3-run count obeys

       E_rot X_k(e)
          = (1+O(e)) binom(k-1,2) binom(n-k-1,2),              (4)

   with error relative constant uniform n,k,stock (if zero no third-run traces). In particular expected full count for uniform iid angles has (3) with last term multiplied (1+O(e)). This is stronger than exact finite-stock specialization only when e≪n^-D: it controls leading counting statistic at ANY rate, via continuous determinant root shifts rather than identical combinatorial arrangement.

4. **Uniform stochastic concentration and singular leading coefficient.** For fixed integer k≥2, uniform iid angular stock, write X_k(e) for extra selectable 3-run traces (e=0 here can mean tangent model), T_k(e) all selectable strict k-subsets, 0<e≤e0 physical. Then uniformly e,

       Var X_k(e) ≤ C_k n³ (log n)²,
       || (X_k(e)-E X_k(e))/n² ||_v → 0

   for every fixed real v>0 (same for total T_k since ≤2 run count deterministic). Thus for ANY deterministic e_n>0 tending to zero, however slowly,

       T_k(e_n)/n² → k(k-1)/4      in every fixed positive L^v,

   while exactly circular physical count divided by n² tends (k-1)/2. At tangent (1) same limit and exact expectation formula. The gap in leading coefficient for k≥3 is a genuine singular trace-count asymptotic. This gives actual leading-statistic first-cubic-jet universality at arbitrary rates, but NOT the minimum-shape palette leading coefficient (which involves sharing one B over many traces and remains open). We do not assert corresponding exact coefficient for a nonuniform angular law or other leading harmonics.

Comparative known background: all fixed-k conic trace counts are O_k(n²) already by 2-neighborly degree2 Veronese and exact conic k-facets (Algebraic k-Sets and Generally Neighborly Embeddings, Thm3.8, author PDF https://www.math.ucdavis.edu/~lrademac/algebraicksets.pdf; a strict k-set can move to a conic-facet with ≤k on its side and 5 boundary labels). We do not claim novelty of that order bound. Here novel content is exact cyclic trace criterion, explicit leading constant and exact/near-exact rotation average for cubic tangent and its arbitrary analytic germ singular limits under real SPD restrictions, plus concentration. Proof below independent of general neighborly count formula.

## 1. Exact tangent trace structure and cubic root congruence

For a nonempty proper subset of n distinct cyclic angular points, there are exactly 2r transition gaps between selected and unselected labels if r selected cyclic runs. Strict realization by real trigonometric polynomial U of degree≤3 requires a sign-changing root in every one of these disjoint open transition gaps by continuity. Nonzero degree≤3 has at most six real zeros on circle counting multiplicity (multiply by z³ to get polynomial degree≤6). Thus r≥4 impossible. In (1) top Fourier coefficient of exp(3iθ) exactly +1, not free.

For r=1 or2 choose one root in each of its 2r true transition gaps. Choose increasing lifts ρ_1<...<ρ_(2r)<ρ_1+2π, first root entering selected run (positive→negative). Define

    f_(2r)(θ)=∏_(j=1)^(2r) sin((θ−ρ_j)/2).

This is real trig polynomial degree r (even number factors) with precisely those simple zeros, sign positive immediately BEFORE first root, then negative in first selected run, alternating correctly. Before first root but after ρ_(2r)−2π, all arguments sin negative so product positive. Its top coefficient b_r of exp(riθ) = (2i)^(-2r) exp(-iΣρ/2) nonzero. Multiply f_(2r) by positive degree-(3−r) polynomial C+2Re(γ exp(i(3−r)θ)) with γ=1/b_r, C>2|γ|. Product highest Fourier coefficient +1, lower terms degree≤2 exactly adjustable B,a,d in (1), correct signs everywhere since multiplier positive. Hence all ≤2 runs feasible. Empty/all subset trivially by constant shift. For physical circle h absent, any real degree≤2 trig restriction can be scaled by small positive epsilon in B representation and realized by actual trace2 Q=I+epsilon Bhat SPD and corresponding affine terms because constant I restriction is fixed1; thus all ≤2 runs feasible using f4 or f2 directly, no more than two by zero count.

For r=3 need six sign-changing roots, exactly one per transition gap; every root simple and no other real zeros, else total multiplicity>6. Multiplying U by z³ gives degree6 polynomial with these six distinct roots and nonzero leading coefficient, so any U with those six roots is real scalar multiple of

    f6(θ)=∏_(j=1)^6 sin((θ−ρ_j)/2).

Its highest exp(3iθ) coefficient is (2i)^-6 exp(-iS/2)=−exp(-iS/2)/64 for S=Σρ_j. For first entering root ordering, f6 positive just before it and alternating correctly, so real scalar C must be positive. Requiring top coefficient C(−exp(-iS/2)/64)=+1 gives C=64 and exp(-iS/2)=−1, i.e. S an odd multiple of 2π (S≡2π mod4π). Conversely if S satisfies that congruence the function 64 f6 has exactly required top coefficient, all other coefficients available, and correct strict stock signs. The choices ρ_j in six open true transition gaps give possible S exactly the open interval sum of their lower and upper endpoints; each value attained by continuity/connectedness, strict extrema not attained. This is (2). Changing first entering root to next entering root shifts two root lifts by 2π, S by4π, so condition invariant; common lift shift by2π changes S by12π, same condition. For isolated p,q,r with enter roots preceding and exit following, sum possible between 2Σp−Σg^- and 2Σp+Σg^+, divide by2. True cyclic gaps including wrap used.

## 2. Exact rotation average and elementary cycle enumeration

For distinct angles stock fix relative angular configuration and select a three-run subset S by its label positions in cyclic order. Let W(S)=sum of lengths of its six transition gaps (≤2π because distinct gaps, positive). Fix consistent relative lifts ξ_j^-<ξ_j^+ for six gaps in cyclic order (first enter). Under global rotation φ uniform [0,2π), lift each by φ and retain order/first enter convention. Condition (2) now asks whether interval (Σξ^-+6φ, Σξ^++6φ) contains odd multiple2π. Mod4π the shift 6φ is uniform exactly (as φ traverses 2π interval it covers three periods of 4π). The interval length W≤2π<4π, so probability W/(4π). This is exact for each relative stock individually; no stochastic gaps assumptions.

Let N_r(n,k) be number of k-subsets of n-cycle with exactly r selected runs, n−k≥1. By choosing first selected run starting label among n and compositions of k selected and n−k unselected points into r positive lengths, then dividing by r possible first runs, obtain

    N_r(n,k)= (n/r) binom(k-1,r-1) binom(n-k-1,r-1),

zero if r>min(k,n−k). In particular N1=n, N2=n(k−1)(n−k−1)/2. Among all three-run k-subsets, each of n cyclic gaps is a transition in the same number of such subsets by cyclic relabeling symmetry (count independent of actual gap lengths). Total transition incidences 6 N3, so

    Σ_(three-run S) W(S)=(6 N3/n) · (total angular gaps=2π)
                          =12π N3/n.

Thus expected extra selectable count under uniform rotation =3N3/n=binom(k−1,2) binom(n−k−1,2). All ≤2 runs deterministic; higher impossible. This proves exact (3) for fixed stock after random rotation. For uniform iid angles rotation invariance of joint law (or independent global phase) gives same expectation unconditionally. This argument works for arbitrary k within range, not merely fixed k for asymptotics.

## 3. Analytic cubic-germ effective spaces, uniform real zero bounds

Use exact scaled physical model of c4_analytic_germ_fixed_stock_tangent_final: analytic trace2 Q_e→I,b_e,c_e and first residual scale e^m (m≥1 order, distinct from n,k), h_e analytic through zero, with actual Q=Q_e+e^m Bhat and affine terms b_e+e^m a,c_e+e^m d. The first residual class is cubic harmonic modulo L_2; normalize to h=2cos3 by subtracting fixed low Fourier terms using corresponding analytic basis at e (absorbing via Q_e,b_e,c_e change of order e^m), a fixed positive scale factor in residual (replace e^m by its positive constant multiple), and fixed rotation of base angle (uniform law invariant). Concretely if h_0=c·2cos(3θ+φ)+ell(θ) with c>0, subtract ell realized by analytic five low functions evaluated x_e, divide residual by c, and rotate angular coordinate by φ/3 with same circle rotation in plane. Modified Q_e remains trace2 SPD near I because low degree2 coefficients traceless times e^m; affine terms arbitrary; scale δ_e=c e^m>0. Thus assume exact analytic physical restriction divided by δ_e is

    U_e(θ)= h_e(θ)+B1(x_e1²−x_e2²)+B2(2x_e1x_e2)
                                     +a·x_e+d,

with h_0=2cos3θ, x_0=u. Let low space L_e span ordered basis Φ_e=(1,x_e1,x_e2,x_e1²−x_e2²,2x_e1x_e2) and full 6-space V_e=(Φ_e,h_e). All analytic jointly through e=0, linearly independent at zero (low trig degree≤2, full adds 2cos3), hence independent for small e (choose nonsingular finite evaluation points, persists). Actual SPD domain Q_e+δ_e Bhat with δ_e→0 positive. For zero count consider ALL real homogeneous coefficient combinations including variable α multiplying h_e, not only α=1/actual SPD.

**Uniform zero bounds.** There exists fixed e0>0 such that for all |e|≤e0, every nonzero low-space element has at most FOUR zeros on circle counting multiplicity; every nonzero full-space element has at most SIX. Proof by contradiction: if e_j→0 violates bound, normalize coefficient vectors to Euclidean norm1 (zero function only zero vector by independence), subsequence converges to unit vector. Evaluated functions converge holomorphically on fixed complex neighborhood of real angle circle (joint real analytic and compactness give common local complex strips in angle for small real e). Limit nonzero trig polynomial degree≤2 or3 by basis independence. It has respective max4 or6 real-circle zeros counting multiplicity. Choose small disjoint complex coordinate disks around all its real zeros (local lifts avoid seam), containing no others in disk and with no boundary zeros. Uniform convergence away from their real neighborhoods forbids other real zeros; by Rouché in disks, eventually each perturbed function has exactly same number of complex zeros counting multiplicity there as limit. Thus total real zeros cannot exceed limit maximum, contradiction. If limiting function no real zeros, uniform real convergence already forbids any. This standard local analytic compactness uses full coefficient normalization, even B,a,d→∞ or physical anisotropy escapes blowup; no assumption actual core shape bounded for impossibility. Therefore actual 4+ runs impossible uniformly small e and every finite stock.

## 4. Uniform full-outside realization of at most two runs at positive e

One run always physically selectable on any strictly convex stock: choose affine line cutting in its two boundary angular intervals (chord between corresponding distinct oval points); sign separates that arc from complement by strict convexity, no collinear outsider. Add arbitrary fixed positive definite quadratic part and sufficiently large positive multiple of separating affine line, preserving finite strict stock signs. Negative at any selected point ensures genuine ellipse after completing square. Empty/all trivially possible.

For two runs choose four distinct transition roots ρ_j in their true angular gaps, ordered first entering selected run. At e=0 f4=∏sin((θ−ρ_j)/2) low trig degree2 with correct signs. Need actual B witness bounded UNIFORMLY in all four root configs including arbitrarily tiny gaps, since Q_e+δ_e Bhat must SPD without e relative n restriction. We give exact uniform interpolation/division argument analogous previous coalescent contact proof but for arbitrary four distinct roots.

Compact circle^4 configurations allow collisions in limits. In a local chart around any limiting tuple, partition roots into clusters near each distinct limit angle, use consistent local lifts inside each cluster. Replace value-zero constraints at each cluster by successive Newton divided differences within its nodes (up to cluster size−1); these extend analytically through coincident nodes by Taylor-integral/Hermite divided differences, with on exact repeated roots corresponding derivative-zero constraints of multiplicity. For distinct roots this is invertible row operation (same zeros). At e=0 rows applied to five low trig functions rank4 for EVERY such tuple incl multiplicities: nonzero degree≤2 trig with prescribed four zeros counting multiplicity becomes degree≤4 polynomial after multiply by z², so kernel exactly one-dimensional spanned by f4 (product with repeats). No other independent solution because four roots exhaust degree. Thus augment rows by one fixed linear functional on coefficient vector nonzero for f4 at chart base, giving invertible 5×5 matrix and uniform inverse on smaller chart for small e. Normalize that functional to its value on exact limiting f4 coefficients for current root tuple. Obtain analytic low generator K_e vanishing at roots, K_0=f4. Also obtain analytic particular U_e^0=h_e+low satisfying same zero constraints and extra coefficient functional=0. Their coefficients bounded in fixed compact chart; finite charts cover compact root tuple space (allow root lifts differing by 2π in seam, sign convention local).

Crucially ratios K_e/f4 and U_e^0/f4 have joint analytic/continuous extensions through all roots incl simultaneous collisions. Sequentially divide by each simple angular difference θ−ρ_j (or shifted by 2π locally), because function vanishes on that hypersurface; after previous factors divided, remaining quotient still zero on later θ=ρ_i hypersurface whenever previous roots distinct, extends to collisions by continuity/analytic identity, so divide again. This is exact local analytic division via Taylor-integral formula. Multiplicity constraints at collision already supplied by divided difference rows. Near each root cluster, sin((θ−ρ_j)/2) factors differ from lifted linear differences by nowhere-zero analytic factors, other factors bounded away zero; away roots denominator nonzero. Finite compact cover over θ and tuple gives uniform bounds on quotient, K_e/f4→1 uniformly. Hence choose positive fixed C large enough such that U_e^0+C K_e=(positive quotient)*f4 everywhere, exactly same signs, coefficients uniformly bounded for all tuples and small e. Actual corresponding B bounded, so Q_e+δ_e Bhat SPD for sufficiently small uniform e0. All outsider signs tested because function sign globally prescribed between prescribed transition roots (which lie in correct open stock gaps), not just near contacts. This proves every two-run trace physically feasible even arbitrarily tiny root gaps.

One can avoid discussing repeated labels as actual stock all distinct; collisions only compactification to justify uniform coefficient bounds. No need actual selector through coincident transition roots.

## 5. Exact six-root determinant for three runs at positive e, bounded physical witnesses and orientation

Let

    D_e(ρ_1,...,ρ_6)=det[(Φ_e(ρ_i), h_e(ρ_i))]_(i=1)^6.

For a three-run trace with six transition gaps, strict actual selection requires a nonzero physical restriction with exactly one simple root in each gap by uniform max6 zero theorem. Thus determinant D_e=0 for some six distinct roots in those intervals, with correct sign orientation before first entering root.

Conversely for any six distinct roots with D_e=0 there is nonzero homogeneous full-space combination vanishing at them. Low space max4 zeros forbids α coefficient of h_e being zero. Normalize α=1; kernel dimension exactly1 (two independent nonzero solutions could choose linear combination vanishing at a seventh distinct angle, contradiction to max6). All six zeros simple and no additional zeros because max6 counting multiplicity, so signs alternate everywhere; only need check intended orientation. The normalized coefficient vectors (B,a,d) are UNIFORMLY bounded for all such tuples and sufficiently small e. If no such bound at arbitrarily small e, choose e_j→0, root tuples distinct, α=1 normalized solutions with low coefficients diverging. Scale full vector by its norm, subsequential limit α→0, nonzero coefficient vector in low basis at e0; actual restrictions still six distinct zeros. Uniform holomorphic convergence argument of §3 to low trig degree≤2 would force eventually ≤4 real zeros counting multiplicity, contradiction. Thus choose fixed bound and shrink e0 so all these B give actual SPD Q_e+δ_e Bhat. This argument works even if all six roots approach coincidence, and avoids unstable direct matrix inverse. For a FIXED distinct root tuple along any continuous parameter path e, actual coefficients α=1 vary continuously by solving low coefficients at any five roots (low max4 ⇒ invertible 5×5 evaluation, remaining root by D=0). We will use continuity for sign orientation.

Consequently exact physical 3-run feasibility determined solely by D_e equation and correct alternating orientation on roots within six true transition gaps. Other outsiders between roots automatically have correct strict signs globally. This is essential for concentration locality.

## 6. Analytic normalized six-root determinant and common-rotation branches

Normalize determinant by the trigonometric Vandermonde

    V(ρ)=∏_(1≤i<j≤6) sin((ρ_j−ρ_i)/2).

The quotient D_e/V extends jointly real analytically in angle lifts and e through every repeated-root configuration, including cyclic seam. To verify: determinant alternating in rows, vanishes on each local angular equality hyperplane ρ_i=ρ_j+2πm. Analytically divide by that lifted difference (sin factor differs by nonvanishing analytic multiple locally), repeat for all equality factors. After one or more factors divided, quotient still vanishes on any remaining equality hyperplane on its dense subset where previous factors nonzero (distinct pair hyperplanes intersect only in proper lower-dimensional sets); continuity extends vanishing everywhere, so divide again. Nonvanishing sine factors divide directly. This covers simultaneous collisions; finite compact charts over angle lift region give analytic quotient and uniform bounds. Individual lift shifts by 2π flip sign of quotient (5 sine factors change sign) but do not affect zero set; simultaneous all six shifts leaves quotient unchanged. Symmetry in permutations follows because both determinant and Vandermonde alternate. In particular after doubling an angle entry, shifts of that angle yield periodic quotient.

At e=0 basis Φ_0=(1,cosθ,sinθ,cos2θ,sin2θ), h_0=2cos3θ. Put z_i=e^{iρ_i}, S=Σρ_i. Multiply each determinant row by z_i³ and use fixed invertible complex column transformation: columns span z,z²,z³,z⁴,z⁵ and z⁶+1. Determinant of these power columns is

    (∏ z_i−1) · ∏_(i<j)(z_j−z_i),

since for last column z^6 factor z_i from each row giving powers0..5 times product; for last column1 moving to first gives sign (−1)^5=−. Undo row scaling z_i³ and write z_j−z_i=2i e^{i(ρ_i+ρ_j)/2} sin((ρ_j−ρ_i)/2). Product exponent (5/2) S. Thus quotient D_0/V = fixed nonzero constant times e^(-iS/2)(e^{iS}−1)= fixed nonzero real constant times sin(S/2) (D/V real). Let F_e=D_e/V divided by this real constant, so

    F_0(ρ)=sin((Σρ_i)/2).

Uniformly in compact lift ranges needed below, F_e differs from F_0 in C¹ norm by O(e), since joint analytic extension. Higher-order e normalizations or root collisions no uncontrolled factors; determinant quotient is the appropriate analytic discriminant. On distinct roots D_e=0 iff F_e=0. 

Fix relative root tuple ξ in ordered open transition-gap product box of a THREE-run trace (first root enter). Under global rotation φ, roots ρ_i=ξ_i+φ. For e=0,

    F_0(ξ+φ)=sin(Σξ/2+3φ).

There are exactly six simple phase zeros per φ period 2π, lifts φ_j^0=(2π j−Σξ)/6, j∈Z, j mod6. At each root derivative in φ alternately ±3. Uniform C¹ closeness implies for all sufficiently small e and every ξ in compact lift region (including boundary collisions for analytic function), exactly six simple zeros per 2π near these respective phases, unique analytic branches φ_j(e,ξ) with shift O(e) uniformly and φ_(j+6)=φ_j+2π. To justify directly choose fixed small neighborhoods around each φ_j^0 (disjoint in period), derivative of F_0 uniformly magnitude≥c fixed sign therein; F_e preserves lower derivative and opposite endpoint signs, unique zero by intermediate value; away neighborhoods |F_0| bounded below so no others. Implicit function analytic, branches glue over connected ξ box by uniqueness near chosen lift. Their ξ partial derivatives =

    ∂_(ξ_i) φ_j
       = − (∂_(ρ_i) F_e)/(Σ_(l=1)^6 ∂_(ρ_l)F_e)
       = −1/6 + O(e),

uniformly: at branch S/2 near πj, cos near ±1, each ∂F_0=0.5cos and sum=3cos, perturb C¹ O(e), denominator lower. This uses derivative w.r.t each root separately, not only common rotation transversality, and holds even as chosen root windows become infinitesimal or collide in limit (analytic quotient).

For ξ distinct in box, at e=0 desired orientation is exactly odd j from §1 (S=2πj, first root enter). Along branch at positive small e actual roots remain distinct, since relative ξ differences unchanged by common φ shift. There is unique α=1 full-space zero function at each e, coefficients continuous by low five-evaluation inverse. Its sign at midpoint of arc just before first root cannot change along e path: uniform zero count says no other zeros beyond six simple roots, the midpoint moving continuously distinct from all roots. Thus desired orientation still exactly odd j. Conversely even branches wrong sign and cannot realize selected trace at α=1 (negative scalar would flip h coefficient, not allowed at positive e). All bounded physical witness conclusions of §5 apply. This proves for each ξ within true gaps, exactly those three phase branches give correct actual strict trace.

As ξ varies over its open six-gap product box, for each odd j the possible φ_j values form precisely an open interval, because continuous function on connected box with all coordinate derivatives strictly negative. Extrema of extension to closed box at all-lower vs all-upper corners; not attained in open box, both approachable. Its length = decrease along any coordinatewise path joining corners, bounded by

    (1/6−C e) W ≤ length ≤ (1/6+C e) W,

where W=Σ(ξ_i^+−ξ_i^-) sum of six true transition gaps. This gives RELATIVE error O(e) even W extraordinarily tiny, rather than absolute error O(e) overwhelming typical O(1/n) windows. Odd branch intervals disjoint modulo 2π: at e=0 their corresponding endpoints separated by 2π/3 while each interval length W/6≤π/3; gap ≥π/3. Uniform O(e) phase shifts preserve disjointness (including circular wrap) for small e. Total admissible rotation phase measure sum three lengths, divide by2π:

    Pr_rot{physical 3-run trace feasible at e}
        = (1+O(e)) W/(4π).

This is uniform for all finite distinct angular stocks, all k, and any run lengths. Sum over three-run traces and use exact cyclic boundary-gap identity of §2. Gives (4), with no n-dependent threshold for e. Under uniform iid angle law, independent global rotation leaves law same, so unconditional expected count. This proves full expectation statement and singular leading constant for every noise-rate sequence e_n→0 WITHOUT finite-stock arrangement exact specialization; determinant branch window lengths are relatively stable even when arrangements change.

## 7. Uniform concentration of actual extra 3-run traces for fixed k

For completeness we prove variance and all fixed moments, as expected counts alone not enough. Work for tangent e=0 or physical 0<e≤e0; all constants uniform e. Fix k≥3 (k=2 no extra traces). Let g_max(P_n) maximum cyclic angular gap. Standard binomial occupancy gives for any target J>0 constants A,B,C_k such that with probability 1-O(n^-J):
    (i) g_max ≤ A log n/n,
    (ii) every angular interval of length C_k A log n/n contains ≤B log n sample points.
Proof: divide circle into m≈n/(c log n) equal bins, c large; all bins nonempty except union m exp(-n/m)=O(n^-J), implies gaps ≤2 bin lengths. Each bin mean ≍log n, binomial Chernoff upper at large multiple log n and union m gives count ≤B' log n simultaneously; any target length O_k(bin size) interval intersects fixed bounded number bins incl cyclic seam. Constants choose for desired J,k. Good event applies equally to any iid resampled stock.

On such good stock, we bound number of feasible 3-run k-traces containing ANY fixed sample label v by O_k(n log n) uniformly in e. Choose positive run-length composition (k1,k2,k3), finite O_k(1). Choose which run contains fixed v and its offset from that run's first selected point (≤k choices). Thus that run start fixed (cyclic stock order); choose another run start from O(n) labels, then need bound remaining start choices. Let a,b,c angular run starts. For any 3-run feasible trace, actual six roots lie within O(k g_max) of two copies of each respective start (entering root just before start, exiting just after end, end at ≤k consecutive steps). Use local consistent angle lifts. Normalized determinant F_e uniformly bounded first derivatives on compact lifts, hence because F_e at six actual roots zero, necessary

    |Ψ_e(a,b,c)|≤C k g_max,
    Ψ_e(a,b,c)=F_e(a,a,b,b,c,c).

Doubled-angle quotient analytic through collisions, periodic in each doubled angle, permutations symmetric (determinant and sine product both alternate), and in C¹ uniformly within O(e) of Ψ_0=sin(a+b+c). This remains valid even if run starts near each other or cyclic seam; choose lifts nearest each root, sign changes under pairs cancel and absolute bound unaffected. For ANY fixed a,b and small e, sublevel |Ψ_e(a,b,c)|≤Ck g_max as function of c modulo2π lies in at most two angular intervals of length O(k g_max) uniformly: outside small fixed neighborhoods of the two sin zeros value bounded below, inside these derivative magnitude bounded below with fixed sign due C¹ closeness, so each sublevel interval length≤C' k g_max by monotonicity (wrap arcs harmless). This is why simple O(e) shifted sum bound would be inadequate for slow e; here actual zeros can move O(e) but width controlled by true gaps. By good event (ii), ≤O(log n) third start samples. Even if some choices don't form valid distinct runs, overcount safe. Therefore per-label count O_k(n log n). 

Now resample sample identity i independently, producing stock P^(i) with same n and uniform iid law. Cyclic order of all other labels unchanged between stocks. For any subset S not containing i, if i is not an immediate angular neighbor of a selected label in EITHER old or new stock, its deletion and insertion do not alter S's selected-run decomposition or any selected/unselected transition boundary gap: the removed/inserted outside point lies interior to an outside run, not on a boundary. All six gaps unchanged in 3-run case, so exact six-root feasibility criterion (or tangent sum condition) unchanged. Thus any subset whose indicator of being an EXTRA selectable 3-run changes must contain i or one of its at most two nearest neighbor labels in each of old/new cyclic orders. At most five affected labels total. This includes cases where deletion merges two selected runs (outside i adjacent both sides) or insertion splits one (i becomes transition guard); those are safely counted. If an indicator changes, at least one of old/new subset is extra feasible. On simultaneous good stocks, per-label bound above therefore

    |X_k(P_n;e)-X_k(P^(i);e)|≤C_k n log n,

where e same fixed parameter in both stocks. On bad stock use deterministic X≤N3(n,k)=O_k(n³). Efron-Stein variance inequality, summing independent replacement differences, gives uniformly e

    Var X_k ≤ (1/2) Σ_i E[(X-X^(i))²]
             ≤ C_k n³(log n)² + O(n^(7-J)).

Choose J≥5, obtain desired O(n³(log n)²). No independence of individual trace indicators or guard neighborhoods assumed. Total count adds deterministic N1+N2 so same variance. 

Divide by n², L² difference to expectation tends zero uniformly. For any fixed v∈(0,2] Jensen/Lyapunov gives L^v. For v>2, on good stock sum per-label counts to bound X/n² ≤C_k log n (each subset counted k times, overcount fine); mean normalized bounded from expectation result. Hence

    E[ |(X−EX)/n²|^v 1_good ]
       ≤ C (log n)^(v-2) Var(X)/n^4
       = O((log n)^v/n) →0.

On bad stock deterministic X/n²≤C_k n, choose J>v to make contribution negligible. Constants may depend v,k but uniform e. This proves all fixed positive L^v concentration uniform to mean. For k=1 no extra, total n exact; k=2 all pairs deterministic. For fixed k≥2 and any deterministic e_n→0, normalized expectations by (3)–(4) approach

    (k−1)/2 + (1/2) binom(k−1,2)=k(k−1)/4,

so same convergence in all positive L^v. Actual circle exactly e=0 physically only ≤2 runs, coefficient (k−1)/2. At tangent model h=2cos3 (not physical circle) all results hold e=0 including exact finite-n expectation. We do not claim same for nonuniform rotation density, growing k concentration, or leading shared-shape PALETTE optimum.

## Scope and attribution

This theorem actually settles a first-cubic-jet stochastic leading observable under arbitrary analytic perturbation rates, beyond previous polynomial-small exact finite-stock trace-group specialization. It does not settle full pressure coefficient, because counting realizable traces ignores common-B covering correlations. It shows the cubic jet controls total trace abundance at leading scale even when some individual trace identities change under much larger perturbations than n^-D. The key exact normalized determinant and relative rotation-window lengths explain why no rate restriction is needed.

Dependencies: c4_analytic_germ_fixed_stock_tangent_final (analytic conic normalization), c4_uniform_global_analytic_germ_sharp_final (joint Hermite division method, here extended to ordinary four-root tuples), elementary complex trig polynomial factorization, Rouché and Efron-Stein. General conic k-set O_k(n²) is known via cited neighborly Veronese paper; we do not use it for count/concentration and do not claim its novelty. Our sharp coefficient, exact cyclic criterion and random rotation argument are specific to cubic leading residual and actual near-ellipse germ.

Native exact controls: rational circle stocks with tangent six-root sum test using exact phase winding arithmetic, independent full shape-plane tope and signed affine circuit label enumeration; cyclic transition-gap incidence counts for fixed n,k verifying exact mean combinatorics; exact six-node determinant sign formula at rational roots and actual positive-e low four-root selectors. Finite native controls are not proof of uniform analytic zero count or stochastic variance, both established above.
