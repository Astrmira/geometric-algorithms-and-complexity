# Sharp Gevrey regularity phase: arbitrarily slow decay in every G^s, s>1

## Result

The analyticity-versus-smooth distinction for the original physical full free-SPD pair palette is sharp even down to Gevrey order. For **every fixed real s>1** and every specified positive function r(n)→0, there exists ONE fixed Gevrey-G^s strictly positively curved planar oval Gamma, with NO positive-arclength conic atoms and fixed uniform arclength iid law, for which there is an increasing subsequence n_j→infinity such that

    Pr{ E(P_(n_j)) >= j r(n_j) n_j^(6/5) } -> 1.

Its normalized coefficient E(P_n)/n^(6/5) still tends to 0 in probability and all fixed positive moments by the completed zero-conic-atom coefficient theorem. Thus any prescribed common decay rate below n^(6/5), even an arbitrarily slower one than negative log powers, can fail for a fixed oval of any chosen Gevrey order strictly greater than one. In contrast Gevrey G^1 local regularity is real analytic, and the published sharp analytic nonellipse theorem gives exactly n^(6/5)/(log n)^(1/5) mean order (and the derived/all-moment companion if independently audited).

Here Gevrey G^s means a smooth local graph or parametrization whose derivatives on each compact local coordinate interval obey |f^(m)|<=C A^m (m!)^s for all nonnegative integer m. Our oval is constructed by graph charts of this class, analytic elsewhere. We do not claim it is of EXACT minimal Gevrey order s, only belongs to G^s. The law is fixed, not n-dependent. This strengthens the prior C-infinity arbitrary-slow near-hyperbola construction by explicit uniform Gevrey derivative bounds, preserving all its real physical pair/guard lower. It does not require changing any shape normalizer or probabilistic bound.

## 1. Self-contained Gevrey flat analytic bumps of arbitrarily close-to-one order

Choose integer beta>=1 sufficiently large that

    s0 = 1+1/beta < s,

and choose eta=s-s0>0. Define on the real line

    f_beta(x) = exp(-x^(-beta)) for x>0, and 0 for x<=0.

We prove the derivative estimate rather than relying on unspecified smooth-bump regularity. For x>0 this is analytic in a small complex disc centered at x of radius c_beta x (integer beta, no branch ambiguity), with c_beta>0 chosen small enough that for all z in the disc, |arg z|<=pi/(3 beta) and |z|<=(1+c_beta)x. Then

    Re(z^(-beta)) >= cos(pi/3)(1+c_beta)^(-beta) x^(-beta)
                   >= c'_beta x^(-beta).

Cauchy's derivative estimate on that disc gives, for m>=1,

    |f_beta^(m)(x)| <= m! (c_beta x)^(-m)
                              exp(-c'_beta x^(-beta)).       (1)

The same bound without factorial/power is valid for m=0 by decreasing constant. To maximize x^-m exp(-c' x^-beta) write t=x^-beta and maximize t^(m/beta) exp(-c' t), attained at t=m/(beta c') giving supremum (m/(e beta c'))^(m/beta). The elementary factorial lower m! >= (m/e)^m (e.g. integrate log x or standard Stirling bound) yields

    sup_(x>0) |f_beta^(m)(x)| <= C A^m (m!)^(1+1/beta)
                               = C A^m (m!)^s0.             (2)

For m=0 uniform bound 1. For each fixed m, the original right-hand side of (1) tends to zero as x→0+ faster than any fixed power of x. Thus the extension by zero is C-infinity with every derivative zero at x=0: derivative equality at 0 follows inductively by difference quotient and the faster-than-x estimates. Bound (2) consequently holds for the entire real extension. This proves f_beta Gevrey-s0 and exactly flat at zero, positive analytic interior x>0.

Set the standard interval bump

    phi_beta(x)=f_beta(x) f_beta(1-x).

It is strictly positive and analytic on 0<x<1, zero outside, flat at both endpoints, G^s0. The product derivative bound follows directly by Leibniz:

    sum_(l=0..m) choose(m,l) A^l(l!)^s0 A^(m-l)((m-l)!)^s0
       = A^m (m!)^s0 sum_l choose(m,l)^(1-s0)
       <= (2 A)^m (m!)^s0,

after constants and m+1<=2^m for m>=1 (m=0 separately). Thus no closure theorem needed. The same elementary argument shows product of any two local Gevrey-s0 functions is Gevrey-s0, after fixed constants.

For cutoff transition use the normalized primitive

    S(x) = 0 (x<=0),
           integral_0^x phi_beta(t) dt / integral_0^1 phi_beta(t) dt (0<x<1),
           1 (x>=1).

It is analytic in the open transition interval by local primitive of analytic integrand, exactly flat to its respective endpoint constants in all positive derivative orders, and Gevrey-s0 globally: its m-th derivative on interior for m>=1 is fixed constant times phi_beta^(m-1), zero on exterior, with uniform factorial bound no worse than (m!)^s0. The C-infinity endpoint matching follows because all derivatives of phi vanish there with limits, and value continuity. Fixed affine rescalings of phi or S preserve Gevrey order, only changing A constant by inverse length; visible derivative formula chain rule for affine argument. These provide all cutoffs required in previous smooth construction with explicit Gevrey bounds. Analytic base graphs on fixed compact small patches have derivative C A^m m! by local complex analytic derivative estimates/finite compact charts, hence also Gevrey-s0 (s0>1).

## 2. Reuse the original fixed hyperbola-patch construction with Gevrey cutoffs

The previously proved arbitrary-slow smooth atom-free theorem c4_smooth_atomfree_arbitrary_slow_decay_final uses the explicit positively curved analytic nonconic base oval

    (2 cos theta, sin theta + eps sin³ theta), eps=1/100,

and on one small lower graph patch |x|<=2r its analytic lower g0(x). It defines an analytic hyperbola graph

    gH(x)=c0+d0 x+A0/(1+x),    A0=g0''(0)/2>0,

matching g0 to order two at zero. For sufficiently small FIXED r>0, replace lower graph by g0+chi(gH-g0), where chi=1 on |x|<=r and zero outside |x|>=2r, with two smooth flat analytic transition pieces. The old C² closeness proof depends only on bounded fixed first/second derivatives of cutoff profile scaled to radius r (cutoff derivatives O(r^-j) for j<=2 times gH-g0 order r^(3-j)), so remains valid with our G^s0 transition profile S. Choose chi using S (reflected on either transition as appropriate). It is Gevrey-s0 on fixed patch by its affine rescaling and constant-edge joins; products with analytic g0,gH also Gevrey-s0 by Leibniz. It equals exact hyperbola in inner core. All strict positive curvature, embedded convex lower graph and disjoint upper graph margins established earlier hold identically here, shrinking r fixed if necessary for this chosen cutoff profile.

Transition/open outer pieces retain the no-conic atom argument: each transition is analytic in its interior because S analytic; at its outer endpoint full jet equals the original analytic nonconic g0. A nonzero quadratic vanishing on positive arclength in one transition would vanish identically in that analytic interior, hence have all derivatives zero on the original g0-graph at its outer endpoint; analytic g0 forces local conic, then entire original nonconic oval would be conic, contradiction. Unchanged analytic pieces also no atoms. As before only inner core needs nonzero bumps on countably many intervals.

Partition positive inner half (0,r) into I_j=(ell_j,2 ell_j), ell_j=r 2^-j, and replace gH there by

    gH(x)+a_j phi_beta((x-ell_j)/ell_j),                           (3)

with a_j>0 to be chosen. Negative half (-r,0) uses one fixed small positive multiple of rescaled phi_beta, flat at both endpoints, G^s0 (hence G^s) with fixed length. All these analytic open bumps are nonzero interior, and flat to exact gH at each endpoint. Thus previous analytic identity proof excluding conic atoms on every core interval persists unchanged: a quadratic vanishing on a positive subset of one analytic perturbed interval would vanish identically there and its full endpoint jet on analytic gH would make it proportional to that hyperbola polynomial. But nonzero bump changes its value throughout interval. Countable endpoints/accumulation point have zero arclength. This argument does not require globally analytic curve and uses only local analytic interiors and flat endpoint jets; it applies unchanged for every beta.

As before choose the amplitudes all sufficiently small for uniform tiny C² perturbation and for specified near-hyperbola local C¹ tolerances later. The original exact lower compares actual finite-stock selecting SPD shapes via the canonical affine transform t=1+x, y'=(y-c0-d0x)/A0 (same transform for all bumps), so the true unperturbed positive hyperbola branch is (t,1/t). This transform remains fixed and nonsingular, arclength density comparability uniform across allowed tiny C² perturbations. The previous true physical lower near hyperbola is robust under those arbitrary tiny perturbations: its exact coefficient L_H=diag(t_p t_q,-1/(t_p t_q)) has no trace-one PSD round singularity, and four true nearby outsider guards force index interval O(h+eta_j) times fixed ell_j constants when C¹ closeness eta_j<=h. None of that proof depends on shape of bump beyond tiny C²/C¹ bounds; thus Gevrey profile poses no new restriction.

## 3. Uniform scaled bump estimates close Gevrey-s at accumulation point

The only new issue is that I_j shrink to x=0 and their individual affine stretch constants grow with j. We require additionally

    0<a_j <= exp(-ell_j^(-1/eta)),   eta=s-s0>0,                (4)

where amplitudes may be chosen even smaller for the old geometric requirements. On interval I_j the m-th derivative of its bump term in (3) has sup bound

    a_j ell_j^-m C A^m (m!)^s0

by affine chain and (2) product bound. Uniformly over j, (4) implies

    a_j ell_j^-m <= max_(q>=0) q^m exp(-q^(1/eta))
                 = max_(t>=0) t^(eta m) exp(-t)
                 <= C_1^m (m!)^eta,                          (5)

where q=ell_j^-1, t=q^(1/eta), maximum at eta*m for m>=1 and factorial lower as above. For m=0 trivial <=1. Thus EVERY bump on positive core has uniform derivative bound

    C (A C_1)^m (m!)^(s0+eta) = C (A C_1)^m (m!)^s,

with constants independent of j. Since their supports interior are disjoint, this is also the supremum bound of the combined perturbation on positive core, once joins/accumulation matched. At every finite interval endpoint all derivatives match zero flatly; at accumulation x=0, for every fixed derivative order m and every fixed power b, the sharper individual bound a_j ell_j^-m C_m =O(ell_j^b)=O(|x|^b) by (4) faster-than-polynomial decay. Therefore each derivative extends continuously as zero at 0 and is the actual derivative there, by induction via difference quotients (use b>=2 for next derivative continuity); negative-side fixed bump also flat there. So the whole perturbation is C-infinity and the uniform Gevrey-s bounds across intervals/accumulation (5) are genuine derivative bounds, not just away from junctions. This also automatically enforces earlier a_j<=ell_j^(j+3) for sufficiently small further choices; if desired include that explicit constraint too.

Combining analytic gH on core, Gevrey-s0 fixed transitions from §2 and uniform Gevrey-s bump estimates yields a Gevrey G^s lower graph throughout this entire fixed small neighborhood, including all joining endpoints. Elsewhere the original oval analytic; at joins unchanged flat graphs with same G^s derivative bounds. Thus oval admits regular Gevrey-s local graph parametrizations everywhere (at the replacement patch use x graph coordinate; elsewhere analytic charts). This meets stated Gevrey boundary definition. No need to assert stronger global arclength chart estimates; sampling law uniform actual arclength still well-defined on this smooth strictly positively curved curve. If desired Gevrey graph compositions with analytic coordinate charts also follow standard finite chain estimates, but the graph-chart definition already suffices.

## 4. Choose n_j first, then arbitrarily tiny positive Gevrey amplitudes

For each fixed ell_j and its two separated subarcs as in the previous smooth theorem, that theorem's real near-hyperbola comparison and occupancy gives positive constant c_j>0 and uniform failure-tozero bounds, independent of the particular bump amplitude as long as its small C² and canonical C¹ closeness <=h_j hold. All derivatives of fixed profile phi_beta through order two finite, and allowed perturbations uniformly small, so chord-comparability/density constants can be fixed prior to choosing actual amplitudes just as before. Select increasing integers n_j so large that r(n_j)<=c_j/j, h_j=1/ceil(n_j^(6/5)) small enough for near-hyperbola lower on patch j, and failure probability <=1/j (choose summable if wanted). This does not involve a_j yet.

Then choose each a_j strictly positive, satisfying (4) as well as all earlier upper constraints for uniform C² smallness, faster flatness, and canonical C¹ perturbation on I_j <=h_j — e.g. a_j<=C min(ell_j²,ell_j^(j+3), A0 h_j ell_j, exp(-ell_j^(-1/eta))), shrink fixed constants for profile derivatives. Every one of these upper bounds positive for each j; taking a_j even smaller never damages Gevrey estimate (5) or the physical near-hyperbola lower (closer only improves its uniform error), while it preserves nonzero bump/no true conic atom. No lower bound on a_j required. This produces a ONE FIXED Gevrey-s actual oval with all the chosen near-hyperbola patches, not a curve changing with sample size.

At n_j the prior uniform near-hyperbola full-SPD tight-window/occupied-sum argument applies to its j-th actual perturbed patch: genuine four true guards give necessary scalar index width O(h_j) times fixed ell_j factor independent of all eccentric Q; random active separated sum occupancy and disjoint window packing yields E(P_(n_j))>=c_j n_j^(6/5) with probability>=1-1/j. Hence by r condition,

    Pr{E(P_(n_j))>=j r(n_j)n_j^(6/5)} >=1-1/j.

The complete zero-atom theorem applies to this fixed smooth Gevrey-s oval (no atoms by §2), so normalized leading coefficient still tends to zero in its proved senses. This is exact same arbitrary-slow outcome as before, now inside every specified Gevrey class s>1. It does not merely produce one example of some order (e.g. G^2) or require flat geometry at infinitely many varying curves.

## 5. Interpretation: boundary at s=1, and broader quasianalytic conjecture

The Gevrey G^1 local derivative bound C A^m m! implies Taylor analyticity: at each point Taylor remainder for small |x-x0|<1/A is bounded by constant (A|x-x0|)^(m+1) and goes to zero, so actual local function equals convergent series. Conversely analytic local charts are G^1 on compact subintervals. Thus s=1 yields exact log-fifth mean order for nonelliptic fixed ovals by published analytic theorem, whereas EVERY s>1 admits arbitrarily slow no-atom fixed-law decay. A positive Gevrey regularity increment beyond the analytic threshold is not enough to give any prescribed universal rate. This is a genuine sharp regularity distinction, not finer smoothness merely affecting constants.

A deeper natural conjecture, separate from the proved Gevrey result, is that the sharp log-fifth rate is governed by **quasianalytic nonflatness** rather than the particular analyticity of ordinary power series. For example, for any Denjoy-Carleman quasianalytic regularity class with adequate closure under local differentiation, composition, analytic implicit maps, inverse maps and coordinate division, every fixed nonelliptic positively curved oval of that class should have the same global n^(6/5)/log^(1/5) order. The analytic proof only needs finite nonvanishing derivative orders of the geometric invariant s in chord-height/angle factors, plus quantitative smooth Taylor/coordinate comparisons; lack of nonzero flat germs might suffice. At tangency the square-root height substitution may change ultradifferentiable class, so a careful statement should formulate conditions on the even signed-root variable and coordinate division rather than automatically assume the same class in w=r². We leave this as a separate conjecture/discussion here, not part of the Gevrey theorem. Conversely the Gevrey examples demonstrate arbitrarily slow decay within any nonquasianalytic Gevrey class, but not yet within every possible nonquasianalytic Denjoy-Carleman class (which may have tighter shrink/amplitude tradeoffs). Establishing the general regularity-class dichotomy would unify the full geometric/pair-palette complexity with the existence or absence of infinitely flat real germs, a classical analytic regularity phenomenon.

## Dependencies

* c4_smooth_atomfree_arbitrary_slow_decay_final: one fixed analytic-per-piece no-atom hyperbola perturbation construction, uniform true physical all-SPD near-hyperbola strip and guard sum packing, arbitrary slow subsequence amplitude selection; its arguments reused explicitly with new profile.
* c4_full_physical_weak_pressure_transport_final: zero-conic-atom leading coefficient.
* c4_global_analytic_sharp_log_fifth_final: fixed analytic nonellipse exact sharp order (published T11200), comparison s=1.
* New §§1–3: explicit Cauchy Gevrey-s0 flat profile and primitive cutoff; amplitude-scaled uniform Gevrey-s derivative estimates at shrinking interval accumulation. Section 5 broader regularity conjecture clearly unproved here.

No claim of optimal minimal Gevrey order of constructed curve or sharp full-sequence decay rate.
