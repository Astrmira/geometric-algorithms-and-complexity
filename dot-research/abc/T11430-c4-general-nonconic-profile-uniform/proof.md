# Uniform nonconic tangent-profile phase: arbitrary deformation rate, sharp local and global normalized disappearance

## Results and scope

Let a family x_ν:S¹→R² of C⁵ regular embedded positively curved ovals tend to u(θ)=(cosθ,sinθ) in C⁵ as ν→0. Suppose there exist trace-2 SPD matrices Q_ν→I, affine terms b_ν,c_ν, and positive scales δ_ν→0 (NO relation required between δ_ν and ν) such that the normalized conic residual

    h_ν(θ)=[x_ν(θ)^T Q_ν x_ν(θ)+b_ν·x_ν(θ)+c_ν]/δ_ν

converges in C⁵ to a real C⁵ periodic function h not in the low Fourier space

    L_2=span_R{1,cosθ,sinθ,cos2θ,sin2θ}.

Sample iid from a fixed angular density bounded above and below by positive constants. Then:

1. **Uniform local log-fifth theorem.** There are two fixed separated positive-length small angular arcs I,J and ν0>0, constants independent of ν∈(0,ν0] and n, such that K_ν^local, the minimum actual common SPD repertoire serving EVERY cross-arc pair against ALL true full-stock outsiders, satisfies

       sup_(0<ν≤ν0) E K_ν^local ≤ C n^(6/5)/(log n)^(1/5),
       inf_(0<ν≤ν0) Pr{K_ν^local≥c n^(6/5)/(log n)^(1/5)}→1.

   In particular exact Θ expectation and lower whp/upper O_p uniformly, as opposed to exactly circular local Θ(n^6/5). The family need not be analytic in ν or θ; a genuinely nonconic scaled C⁵ profile suffices. This includes every nonelliptic analytic germ via first nonconic jet from c4_analytic_germ_fixed_stock_tangent_final §6, and many infinitely flat C⁵ deformations where δ_ν decays faster than any power (e.g. x_ν=(1+exp(-1/ν²)g)u with any C⁵ g∉L_2). It generalizes the concrete earlier third harmonic theorem without assuming its explicit trigonometric factor exists for h.

2. **Global normalized vanishing for arbitrary varying family, analytic limiting profile.** If h is real analytic, for any ν_n→0 with ν_n>0 the COMPLETE physical repertoire E(P_(ν_n,n)) (all pair requests of full stock) obeys for every fixed real v>0

       E[(E(P_(ν_n,n))/n^(6/5))^v]→0,

   hence also convergence to zero in probability. The uniform local lower remains a lower bound for global. This is a genuinely global, varying-curve singular-limit result, but NOT uniform global sharp log-fifth. No quantitative rate for the global convergence is asserted. It holds even if ν_n tends to zero arbitrarily slowly or arbitrarily rapidly, with no relation to n.

3. **Uniform global normalized vanishing throughout a small analytic germ.** If x_ν is itself jointly analytic in ν,θ, through the circle and not identically ellipses, the conclusion in (2) strengthens to sup over ALL 0<ν≤ν0 for sufficiently small fixed ν0. This uniform global statement is still o(n^6/5) only, not the sharp log-fifth order. Each individual fixed nonellipse analytic oval has the earlier exact sharp global rate, but that fixed-shape theorem does not imply this uniform statement without the new blowup/general compactness argument.

All statements concern unrestricted real SPD shapes and strict actual full-outsider selection. Shape precision can go to zero with δ_ν. We explicitly exclude any conclusion of numerical robustness or any uniform global sharp logarithmic exponent.

## 1. Uniform effective shape equation and affine compatibility

Write Bhat=[[B1,B2],[B2,-B1]]. For the upper choose bounded effective B and actual Q=Q_ν+δ_ν Bhat, SPD for all sufficiently small ν by Q_ν→I. Take affine terms b=b_ν+δ_ν a,c=c_ν+δ_ν d. The original quadratic restriction divided by positive δ_ν is EXACTLY

    U_(ν,α,B,a,d)(θ)= α h_ν(θ)+x_ν(θ)^T Bhat x_ν(θ)
                                     +a·x_ν(θ)+d,             (1)

with α=1 for upper. We introduce α homogeneous coefficient to cover all physical shapes for lower in §4. The limit as ν→0 is

    U_(0,α,B,a,d)=α h(θ)+B1cos2θ+B2sin2θ
                                 +a1cosθ+a2sinθ+d.           (2)

All terms and θ derivatives through order5 converge uniformly on bounded effective parameter sets. No differentiability in ν required, no Taylor truncation in actual signs.

At any fixed separated p,q rectangle, impose both selected values zero and derivative zero at p, solving uniquely the three affine unknowns a1,a2,d. The 3×3 matrix of affine evaluations at p,q and first derivative at p is uniformly invertible: at ν=0 strict circle support tangent cannot pass through distinct q; compact separation and C⁵ convergence preserve lower determinant. Define F_(ν,α,B)(p,q)=∂_θ U(q) after this solution. It is homogeneous linear in (B1,B2,α) with coefficient row L_ν(p,q), converging in C² (indeed C³ suffices where used) to the limiting row L_0 on separated rectangles, via explicit finite affine inverse and derivative bounds. F=0 exactly the double-contact compatibility. Every other affine solution with selected values zero differs by τ ell_(ν,p,q)(θ), a nonzero chord-normal affine function vanishing at p,q. Its endpoint derivatives of opposite signs, bounded away from zero on separated rectangle uniformly in small ν, and all θ derivatives bounded; strict convexity plus compact separation. Thus choose derivative-zero at q instead by adding -F ell/ell'(q), giving p derivative -F ell'(p)/ell'(q). These are the same exact affine relations as concrete near-round theorem, now for arbitrary profile.

## 2. A universal limiting compatibility formula and all three projective ranks

Write m=(p+q)/2, d=(p-q)/2 in local angular lifts with 0<|d|<π. Set local variable t=θ-m. The degree2 terms rotate to A cos2t+D sin2t with

    D=-B1 sin(2m)+B2 cos(2m).

The affine terms span 1,cos t,sin t. Let A_h(m,d)=[h(m+d)-h(m-d)]/2, odd in d. For both double contacts at θ=m±d, the odd part value and its derivative must vanish at d. For α=1 they give

    A_h(m,d)+D sin2d+a_odd sin d=0,
    ∂_d A_h(m,d)+2D cos2d+a_odd cos d=0.

Eliminate a_odd using sin d≠0, noting 2cos2d−sin2d cot d=−2sin²d. This gives D=H(m,d), where

    H(m,d)=[∂_d A_h(m,d)-A_h(m,d)cot d]/(2sin²d).              (3)

Even component never obstructs: for any A and h even-part value/derivative at d, the two equations can be solved in constant and cos t coefficients since derivative of cos t is -sin d≠0. Therefore (3) is precisely the entire compatibility condition. With general homogeneous α replace H by α H, so the limiting F_0 coefficient row is nonzero smooth scalar multiple on any compact separated rectangle of

    L^*(p,q)=(sin(p+q), -cos(p+q), H(m,d)).                   (4)

It is nonzero (first two entries unit), and same kernel as exact residual row by affine uniqueness. Scalar multiplier smooth and nonzero using whichever coefficient nonvanishing locally, so all three rank determinants have identical nonzero status; derivative lower estimates use actual row on fixed separated neighborhoods.

We need actual ranks for arbitrary nonconic h. Equation (3) extends as C² even function in d through d=0. To justify differentiation without assuming analyticity, put A_h(m,d)=d Z(m,d) where

    Z(m,d)=(1/2)∫_(-1)^1 h'(m+s d) ds

is C⁴ and even. Then numerator in (3) equals d ∂_d Z + Z(1-d cot d); since Z_d(m,0)=0,

    Z_d(m,d)/d=∫_0^1 Z_dd(m,t d) dt

is C² jointly, with Z_dd involving h''' times s² under integral. Also (1-d cot d)/d² and d²/sin²d extend smoothly even near zero. This proves C² extension of H. Taylor expansion through its second d derivative at diagonal yields

    H(m,d) = H_0(m) + d² H_2(m) + o(d²),
    H_0=(h'''+h')/6,
    H_2=(h^(5)+5h'''+4h')/60.

For direct computation, A_h = h'd+h'''d³/6+h^(5)d⁵/120+o(d⁵);
A_h' = h'+h'''d²/2+h^(5)d⁴/24+o(d⁴);
cot d=d^-1−d/3−d³/45+O(d⁵);
sin²d=d²−d⁴/3+O(d⁶).
Substitution gives H coefficients above. All derivatives of h evaluated at m. C² extension ensures H_d=2dH_2+o(d) at fixed m (not differentiating a mere o(d²) without justification).

Define differential operator

    D_h = h^(5)+5h'''+4h' = ∂(∂²+1)(∂²+4)h.

If D_h identically zero, then h solves a linear constant coefficient homogeneous ODE order5, whose independent solutions are precisely 1,sinθ,cosθ,sin2θ,cos2θ (characteristic roots 0,±i,±2i and uniqueness of five initial data for C⁵ solutions). This would put h in L_2. Thus choose m0 with D_h(m0)≠0. The first two coordinates of (4) depend on S=p+q=2m with determinant of (value, S derivative) equal1. It follows algebraically

    det(L^*,L^*_p,L^*_q)=H_q-H_p=-H_d,
    det(L^*,L^*_p,L^*_(pp))=H_pp+H,
    det(L^*,L^*_q,L^*_(qq))=H_qq+H.

At fixed m=m0 and d→0, first determinant = -d D_h(m0)/30 + o(d), nonzero for sufficiently small d≠0. For second/third, using ∂p=(∂m+∂d)/2, ∂q=(∂m−∂d)/2, H even ⇒ mixed derivative H_md=0 at diagonal, we have at d=0

    H_pp+H=H_qq+H=(H_0''+2H_2)/4+H_0=D_h/20.

Hence all three ranks simultaneously nonzero at a sufficiently small but FIXED positive d (two distinct separated points p0,q0). This gives a particularly direct differential certificate of generic tangent-plane transversality for ANY nonconic C⁵ h, not requiring actual ovals have a uniform unscaled rank (which vanishes near circle).

## 3. Uniform strong contact shape bank and exact signed physical strips

For any distinct p,q on circle, the five-dimensional low-Fourier space L_2 maps by four Hermite evaluations (values and first derivatives at p,q) onto R⁴. Indeed its kernel dimension exactly1: multiply a trig polynomial with those double zeros by z²; degree≤4 polynomial has two distinct double roots, so proportional to

    f2(θ)=|exp(iθ)-exp(ip)|² |exp(iθ)-exp(iq)|²,

a real nonnegative degree2 trig polynomial with exactly those two double zeros. No nonzero polynomial of smaller degree, and real proportions because f2 nonzero elsewhere. Thus for any h choose low-Fourier correction giving U=h+low with the four exact double zeros. The ratio U/f2 extends continuously at p,q via second Taylor terms, because f2 has strictly positive second derivative at each and U C²; bounded over entire circle by compactness. By adding C f2 with C sufficiently positive, ensure U/f2≥1 everywhere, yielding strict positivity except both chosen contacts and positive second derivatives there. This is actual full angular outsider positivity for limiting effective restriction, not only formal Hermite feasibility. At p0,q0 from §2 the compatible B vectors form an affine line, with direction the degree2 part of f2 (nonzero). The above gives a positive-length interval of C values with uniform strict margins. Since first rank nonzero, contractions F_p,F_q with homogeneous vectors (B,1) not identically zero along this line: that set spans L_0^perp, otherwise L_p or L_q proportional to L. Each excludes at most one B point. Choose interior strong B_* with both partials nonzero.

On a sufficiently small fixed shape plane rectangle around B_*, separated p,q rectangles around p0,q0, and ν sufficiently small, all properties required by the earlier near-round macro proof are uniform:
* F_ν,u (transverse shape partial), F_ν,p,F_ν,q bounded away zero with fixed signs, all three shape-row rank determinants uniformly nonzero. These follow from C² convergence and the base ranks/strong B_*.
* For ν=0 and nearby p,q, B on compatible line in slightly enlarged rectangle, the unique affine double-contact solution retains uniform far positivity and positive second θ derivative near both contacts by continuity from initial strong solution, exact zeros and first derivatives maintained.
* For ν>0, any F_ν=0 B in rectangle is uniformly o(1) close to F_0=0 B for SAME p,q, by solving along transverse shape coordinate with persistent lower derivative. Thus actual normalized U_ν remains C² close to strong U_0 and exactly double-zero, so retains strict margins uniformly. This does not require prescribed rate for x_ν,h_ν convergence relative to n or δ_ν.
* For |F_ν|≤C h_gap, project to exact compatible line by O(h_gap) shape displacement, both alternate affine derivative-zero solutions of §1 C² close, hence retain positive second derivatives near endpoints and positive far complement. Here h_gap is angular guard scale, not limiting profile h.
* If true four angular neighboring gaps sum in [h_gap,2h_gap), choose one gap≥h_gap/4. For a designated marked endpoint and side put derivative zero at the other endpoint; derivative at marked equals F or fixed nonzero signed multiplier through ell'(p)/ell'(q) of §1. Choose sign of F so its first-order contribution potentially negative ONLY on designated large-gap side. Take small fixed w>0 so |F|≤4w h_gap forces marked derivative magnitude ≤c h_gap/16 where c uniform lower second derivative. Every actual outsider on that adverse side at distance ≥h_gap/4 has positive Taylor lower quadratic term dominating linear; every other near point positive by derivative favorable/zero; all far outsiders positive by margin. Thus entire signed strip [w h_gap,4w h_gap] or reflected guarantees full actual equal-boundary strict outside selector; tiny constant decrease puts both chosen points inside. Sign margin in *original* quadratic scales δ_ν, but positivity exact, unrestricted real shapes.
* Center incidence |F_ν(B;p_i,q_j)-σ(5w/2)h_gap|≤(w/2)h_gap with representative center displacement ≤κ h_gap at each endpoint implies actual signed safe strip by uniform bounded first derivatives, fixed tiny κ.

For actual Q=Q_ν+δ_ν Bhat, the chosen bounded shape rectangle SPD uniformly for ν small; same B means one fixed physical shape for all covered requests, no hidden per-pair shape transformation. This supplies exactly physical sufficient strips and determinant hypotheses of c4_uniform_near_round_third_harmonic_final §§3–5. Its geometric helper transversality proof is purely effective coefficient L and homogeneous shape vector H=(B,1): nonzero det(L,L_p,L_q) gives H,V spanning L^perp at anchor, derivative of helper A=V·L(p,g_H(p)) nonzero at anchor; uniform continuity on smaller arcs/helpers/shape rectangle, shifted level O(h_gap), establishes shape root sweep, bounded deterministic degrees, same-strip shared-edge O(1+1/Δt), and transverse distinct-anchor overlap O(h_gap M^-1/4) after close-cell discard. All these constants now uniform by C² convergence of L and fixed compact rectangles, independently of rate δ_ν. No use of differentiability in ν is required.

Therefore invoke exactly the marked/free exact-three cell and logarithmic-rank epoch cover proof from c4_uniform_near_round_third_harmonic_final §§4–5 (ultimately c4_log_rank_epoch_sharp_all_scale_local_final). Its hypotheses just verified, with angular density bounds and uniform actual near-normal rank-one interval for coarse pairs from curves C²-close circle. In detail, fine-scale h_min=n^-6/5 (log n)^-1/20 gives O(n^6 h_min^4) expected true four-guard pairs; coarse h_max=n^-6/5 (log n)^1/5 gives O(1/h_max) deterministic directions and common SPD perturbation. Intermediate dyadic h_gap, actual large-gap witness + exact-three local cells with fixed shifts except extra outsiders whose expected total O(n^7 h_max^5)=O(n log n). Independent reference Poisson cell probabilities ≍(n h_gap)^3, actual fixed-sample multinomial correction uniform for O(log n) cells because same angular law, all strip graph assumptions as above. Set M=1/h_gap, λ=n^6 h_gap^5, rank r∼c sqrt(λ log M). Prior refined bounded-degree factorial and logarithmic-rank weighted cover give mean per level O(M λ/r)+O(M^(1-η) polylog M) with uniform constants η>0; all constructed hyperedges are actual signed physical shape subsets with true full-stock outside constraints by our proof. Sum main terms O(n³ h_max^1.5/sqrt(log n))=O(n^6/5/(log n)^1/5); errors lower order over O(loglog n) levels. This yields uniform actual local mean upper. This invocation is the same deterministic+probabilistic theorem already independently reviewed for concrete cos3; only physical profile geometry and rank verification generalized here.

## 4. Uniform all-SPD necessary strip and local lower

Take ANY actual trace2 SPD shape Q, write Q=Q_ν+Rhat for traceless symmetric difference represented by R∈R². Let κ=max(δ_ν,||R||_2)>0; α=δ_ν/κ, B=R/κ. Compact effective parameter set V={(B,α):0≤α≤1,||B||≤1,max(α,||B||)=1}, with α=0 added for net only. The original shape can be arbitrarily near singular or approach Q_ν faster than δ_ν; both included. Exact selected-boundary equalization of actual same-Q quadratic gives two chosen values zero and all other stock values strictly positive. Write its affine terms b=b_ν+κ a,c=c_ν+κ d. Divide by positive κ: actual restriction exactly (1) with these general α,B. No error depending on h_gap/δ_ν or ν relative n.

For selected separated p,q with four actual adjacent angular outsider gaps≤h_gap, construct unique derivative-zero-at-p affine solution Ubase at same effective coefficients, uniformly bounded C² by compact V and affine inverse. Actual selected-zero restriction =Ubase+τ ell (τ initially unbounded). Positivity on two true p neighbors at distances s±≤h_gap, Ubase=O(s²) and ell of opposite signs magnitude≥c s, gives |τ|≤C h_gap exactly by dividing these strict inequalities. Now Uactual C² uniformly bounded, positivity at two true q guards implies |Uactual'(q)|≤C h_gap by its Taylor expansion, hence |F_(ν,α,B)(p,q)|≤C' h_gap. This is genuinely uniform ALL-SPD necessary strip; no restriction to near-round core shape plane for lower.

The three projective ranks uniform at base bound the derivative alternatives for ALL compact V: either |F| away zero (empty small strip), or one first derivative magnitude bounded below, and for each coordinate independently either first or second derivative magnitude bounded below. Shrink rectangle using joint C² continuity uniformly, signs fixed. Then use deterministic degree-tail lemma of c4_nonellipse_oval_loglog_lower_final: for sublevel graph at tolerance C h_gap, center spacing h_gap, M=1/h_gap, one side constant degree, other max O(√M) with tail #degree≥D≤C M/D² (implicit-root small derivative band, fixed-sign curvature on weak coordinate). All inputs verified uniformly, including effective derivatives and enlarged arc margins. O(M³) compact coefficient h_gap-net covers all actual shapes by Lipschitz perturbation of centers and normalized coefficients. Poisson n/2 at coarser h_gap=n^-6/5 (log n)^1/5; independent cells active if ≥3 points, median representative with both true neighbors≤h_gap; each side active Θ(√(M log n)) whp. Demand Ω(M log n). Two-stage high/low exposure as exact previous near-round §6: degrees>M^1/3 have O(M^1/3) candidates, O_J(1) active except M^-J; remaining bounded weight mgf gives active high-side degree O(√(M log n)), then low-side active edge count O_J(log n) except M^-J. Union O(M³) nets with J>4 yields uniform all-shape cap O(log n), minimum Ω(M) whp. Inclusion-monotone Poisson count coupling to fixed n. Constants/failure bounds independent of ν. This proves full uniform local theorem. At circle itself earlier same-arc sum-index lower and rank-one upper give Θ(n^6/5), valid for ANY fixed separated arcs, including these near but positive fixed separation.

## 5. From generic analytic profile to global normalized disappearance, with no δ_ν-versus-n restriction

Assume h is real analytic. On the full ordered distinct angular pair domain (torus minus diagonal), compatibility row (4) is real analytic locally (global d lifts), and its three determinant nonzero statuses analytic zeros invariant under local nonzero scalar. We can also use formula (4) directly on connected lift domain m modulo2π, 0<d<π (pairs p=m+d,q=m-d, a finite cover of ordered distinct pairs). All three determinant functions analytic there, not identically zero by §2, so their zero sets have two-dimensional angular Lebesgue measure zero. This is the ONLY extra analytic assumption for this global conclusion; x_ν may itself be just C⁵. At EVERY pair in their common nonzero set, §3 strong-contact construction works with that pair as base: choose large C f2, avoid finitely many exceptional C where Fp/Fq zero, then identical uniform local upper proof applies on some small separated rectangle. This is local in pair positions, not a claim that constants are uniform over whole good set.

Let η>0 arbitrary small. Select compact subset G of distinct pair domain, all ranks nonzero, with two-dimensional angular complement measure≤η (include diagonal in bad set; it is null). Such G exists by removing small neighborhoods of zero sets and diagonal, or inner regularity of Lebesgue measure on the torus. Cover this G by finitely many of the local pair rectangles just described, with local target arcs their inner open neighborhoods (may overlap). Each has a threshold ν_i>0 and constants depending on patch; take minimum ν(η) and sum constants. For any 0<ν≤ν(η), all genuine requests with ordered pair in G can be served by union of those finite local palettes, expected cost O_η(n^6/5/(log n)^1/5). No claims of uniform rank bound over shrinking bad sets; η fixed before n. All those palettes test complete original stock, so their union valid.

For all remaining true pairs coordinate in bad set of angular measure≤η, use a uniform universal physical estimate below. On x_ν, with true arclength adjacent gap sum Gpair, chord length Lpair, define Rpair=min(Lpair,Gpair). Rank-one physical interval theorem gives actual open direction interval length≥c Rpair uniformly in ν (C² compact near circle, speed and curvature lower, chord and Menger comparability, exactly earlier near-round proof). For any chosen threshold H>0 small, every such bad pair with Rpair≥H can be hit by a common direction mesh O(1/H), each hit direction realized by ONE same SPD shape for its finite assigned true requests via positive common perturbation margin. Remaining bad pairs Rpair<H are paid individually:
* Those with angular shorter separation≤C0 H (in particular if chord≤H by chord comparability) have expected number O(n²H) by angular density upper, regardless bad set membership.
* For the other pairs, Gpair<H, so four actual neighboring gaps imply true neighbors in their angular radius-C1 H neighborhoods by uniform speed lower. Choose C0>2C1 so these two neighborhoods disjoint, selected other endpoint not in it; four distinct outsider sample identities. Conditional on chosen pair identities and angular values, union-bound these four witnesses among n−2 other iid points, each assigned window mass O(H), giving probability≤C n⁴ H⁴. Conditional pair location in bad set has probability at most C η by density upper on angular pair product law. Therefore expected such bad requests O(η n⁶ H⁴). This uses true full stock and distinct witnesses, including arbitrarily asymmetric gaps; no independence across requests or across bad regions.

Thus for ANY bad angular set of area≤η, same uniform upper

    E K_bad ≤ C[1/H+n²H+η n⁶ H⁴].

Choose fixed η>0 then H=η^-1/5 n^-6/5, small for large n. Divide by M0=n^6/5: first and last terms O(η^1/5), middle O(η^-1/5 n^-2/5)=o(1) at fixed η. Adding finite good palette gives

    limsup_(n→∞) sup_(0<ν≤ν(η)) E E(P_(ν,n))/M0
       ≤ C η^1/5,

C independent of η. For ANY ν_n→0 (positive), eventually ν_n≤ν(η) for each fixed η; let η→0 to prove global normalized mean disappearance. This argument is intentionally nonquantitative, sidestepping whether rank-degenerate regions move on a scale comparable to n or δ_ν. It establishes no uniform global log-fifth sharp rate.

Uniform universal positive-curvature upper from c4_positive_curvature_oval_power_final §§1–4 gives E[(E/M0)^r]≤C_r for EVERY fixed r>0 uniformly in ν, because all its constants depend only on uniform chord/Menger, C² geometry and density comparisons (true rank-one intervals, Poisson nearby block counts). For target v≤1 apply Jensen; v>1 use interpolation between L¹ and L^{v+1}, e.g. Hölder with strictly positive L¹ exponent, to infer normalized v-th moment→0 from mean disappearance and these uniform bounds. Markov gives convergence to zero in probability. The local whp lower from §4 still applies to global repertoire, so no contradiction to n^6/5 power or log-fifth lower. At exactly circle its complete palette is at least fixed separated-arc Ω(n^6/5) whp and at most O(n^6/5) in every moment, by earlier circle case. Thus this is a strong global noncommuting limit in normalized stochastic repertoire, despite arbitrarily flat ν dependence if profile analytic.

## 6. Uniform over the whole small positive analytic-germ interval (not sharper log rate)

Suppose x_ν is jointly analytic and curves not all ellipses near zero. Use five-anchor analytic conic normalization and first nonconic order k from c4_analytic_germ_fixed_stock_tangent_final §6, δ_ν=ν^k, h analytic not L_2. All assumptions above hold. Also every small positive ν is itself nonellipse: evaluate R(ν,θ) at some fixed θ where h(θ)≠0, giving nonzero for sufficiently small ν; if curve were ellipse, its unique trace2 quadratic through those five anchors must coincide with fitted Q_ν,b_ν,c_ν since fitted linear solve invertible, contradiction. Choose ν0 fixed small with this property and uniform convexity.

For fixed η, split interval (0,ν0] into (0,ν(η)] handled by §5 and compact [ν(η),ν0] if nonempty. On the latter normalized blowup need not be used. For each fixed reference ν_*, curve analytic nonellipse, so its original true physical shape linear form (the moving-chord form of c4_positive_curvature_oval_power_final §6) has three projective rank determinants simultaneously nonzero somewhere and individually nonzero analytic functions of separated pair coordinates. Their common rank-positive set has full angular measure (analytic identity, connected pair domain). Choose compact good pair set G_* with complement area≤η, cover by finitely many standard generic local patches of the original all-gap-scale log-fifth theorem. The conclusions of those patch constructions are OPEN at ν_* and uniform for ν in a sufficiently small neighborhood of ν_*:
- Actual curve C⁵ varies continuously on compact parameter range, positive curvature and chord/Menger bounds uniformly.
- Original local shape bank uses trace-normalized SPD interior shapes around true near-normal contact lines with strictly positive moving-chord tangential coefficient small fixed; physical sufficient strips and strict margins follow by uniform positive-curvature inequalities of c4_physical_interior_strips_and_conic_patch_final. Same bounds persist for nearby ν, since patch separation fixed, matrices remain SPD and chosen chord-coordinate interval has interior margins. The true compatibility coefficient F depends continuously in C² on curves.
- Choose contacts/shape B_* with all first partials nonzero and rank conditions, all lower bounds persist; identical helper root, shifted-level overlap, marked cell and abstract log-rank cover proof uses only these uniform local constants. Angular density unchanged. The same compact G_* (defined in parameter angular coordinates at reference ν_*) remains covered by those same fixed patch rectangles; no need to track nearby rank zeros.

Thus expected cost for demands with pair coordinates in G_* ≤C_(η,ν_*) M0/(log n)^1/5 for all ν in this neighborhood. Bad complement fixed area≤η, use uniform coarse/fine estimate of §5 for all those ν, since geometry bounds uniform across compact family. Finite cover of compact positive parameter interval by these neighborhoods yields constants uniform there for fixed η (take maximum patch cost constants and threshold n); uniform limsup normalized mean ≤C η^1/5. Same C independent η from universal bad bound. Combine small ν range and let η→0. This proves sup_(0<ν≤ν0) normalized mean→0; all fixed moments similarly by uniform universal upper, and uniform local lower remains valid. This parameter compactness proof is necessary; pointwise global sharp log-fifth for each fixed ν would not alone imply any uniform conclusion.

## Status

This companion proves uniform sharp LOCAL rate for every nonconic C⁵ limiting scaled residual and GLOBAL o(n^6/5) for analytic limiting residual, including uniform analytic germ range. The previous concrete near-round third harmonic theorem is its special case. It does NOT establish uniform global sharp log-fifth, where quantitative control of coalescent and moving analytic rank-degenerate loci after blowup is still needed. Nor does generic fixed-stock exact tangent specialization (previous independent theorem) imply these stochastic varying-curve conclusions without this geometry.

Dependencies: exact affine/null and rank-one physical selection c4_positive_curvature_oval_power_final; true physical interior strips c4_physical_interior_strips_and_conic_patch_final; full uniform macro proof c4_uniform_near_round_third_harmonic_final (abstract cover, marked cells and active degree-tail), c4_log_rank_epoch_sharp_all_scale_local_final; analytic-germ conic normalization from c4_analytic_germ_fixed_stock_tangent_final. All new profiles and rank formula, uniform derivative certificate, strong contact correction, compact bad-pair global estimate, and uniform parameter argument proved here.
