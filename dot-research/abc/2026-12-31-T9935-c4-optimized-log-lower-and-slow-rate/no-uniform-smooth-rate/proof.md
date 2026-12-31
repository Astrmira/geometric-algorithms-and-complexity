# Arbitrarily slow conic-atomless palette saving in a fixed C∞ oval: robust near-hyperbola construction

## Theorem

There is no universal quantitative rate for the little-o part of the conic-atom dichotomy over smooth positive-curvature ovals, even if each curve is fixed once and for all, the sampling law is uniform arclength, and the geometry has bounded positive curvature. Specifically, for EVERY prescribed positive sequence a_n→0, one can construct a fixed C∞ strictly positive-curvature oval Γ with **zero arclength intersection mass with every nondegenerate conic**, and a sequence n_j→∞ such that for actual iid uniform-arclength samples P_(n_j),

    Pr(E(P_(n_j)) ≥ j a_(n_j) n_j^(6/5)) → 1.             (1)

Equivalently E(P_(n_j))/(a_(n_j)n_j^(6/5)) diverges in probability along this fixed curve's subsequence, and the same is true of the normalized first moment. Yet by the conic-atom classification E(P_n)/n^(6/5)→0 in all fixed positive moments for this very curve. No uniform o-rate function tending to zero can bound every such fixed curve even with a curve-dependent finite multiplier.

The mechanism is *not* continuity near a circle or ellipse (which can fail badly when arbitrary SPD shapes approach their round form). Instead the homogeneous hyperbola conic center is indefinite, so its first chord form has a robust scalar shape-index constraint uniformly over every trace-normalized PSD matrix. Tiny near-hyperbola perturbations at infinitely many shrinking scales therefore retain genuine large finite-n physical costs, despite eliminating every positive conic atom in the limiting fixed C∞ curve.

## 1. Robust true index on the hyperbola

Work in fixed affinely transformed coordinates where the target hyperbola is (t,t^-1), t>0 in a compact interval bounded away from 0 and infinity. For two parameters t,u>0 distinct let z=tu. Choose chord frame e=(z,−1)/sqrt(z²+1), n=Je=(1,z)/sqrt(z²+1) (reversing both if needed does not change F_Q). The endpoint raw tangents (1,−1/t²),(1,−1/u²) give the sum of tangent slope ratios

    S=(z+1/t²)/(1−z/t²) + (z+1/u²)/(1−z/u²)
      = z−1/z.

Thus the chord coefficient F_Q=2Q_(e,n)+S Q_(e,e) simplifies EXACTLY to

    F_Q = z Q₁₁ − Q₂₂/z.                                (2)

The cross coefficient Q₁₂ cancels. This is an identity of actual physical chord forms, not an approximation to a fitted ellipse.

Let a fixed pair of separated compact parameter subintervals of this chart be chosen. Consider C² positively curved graph patches (t,t^-1+v(t)) with sufficiently small C² perturbation, and let W be these two parameter windows (same t coordinates). For every trace-one PSD Q the coefficient of the perturbed chord and tangent ratios differs from its hyperbolic value in (2) by at most C_W ||v||_(C¹); this follows by ordinary smooth dependence of the chord frame and tangent quotients on endpoint positions/tangents, with uniform chord length and nonzero tangent normal denominators on the compact separated hyperbola windows. Choose the perturbation C¹-small enough to retain fixed positive denominator margins, and the same constant works uniformly in Q since its entries are bounded by trace normalization.

For an actual sampled pair in these windows with both adjacent guards at parameter (or equivalent arclength on the window) distances O(h), any strict physical SPD selector satisfies the actual necessary |F_Q|≤C_W h. This is the endpoint D_Q expansion and equal-boundary criterion of the base theorem: each selected point has two close outside guards on opposite chord sides, and subtracting their upper/lower D inequalities bounds the baseline difference L_chord F_Q by O_W(h). Constants uniformly depend on positive separation and local C² bounds, and apply to arbitrary trace-one PSD limits with no inverse eigenvalue bound, since the expansion is linear in Q. The actual guards can be the two extra points of a local triple cell; their presence makes the true immediate neighbor gaps no larger, regardless of any additional outsiders. The necessary bound is only strengthened by keeping all actual other sample points. Equivalently the base theorem §5 applies with constants chosen uniformly on these fixed separated windows and a C² neighborhood of the hyperbolic graph.

If ||v||_(C¹)≤h (or a smaller constant multiple thereof), combine these estimates and (2) to get

    |z Q₁₁−Q₂₂/z|≤C'_W h.

Here z is in a fixed compact positive interval. Because Q₁₁+Q₂₂=1, for sufficiently small h (depending W) the diagonal entries must both be bounded away from zero by a constant independent of the shape; solve Q₁₁=(1+O_W(h))/(1+z²). Multiplying by z and dividing by Q₁₁, then taking logarithms on that compact positive interval, yields

    |log t+log u − (1/2)log(Q₂₂/Q₁₁)| ≤ C''_W h.          (3)

This is a robust physical one-dimensional shape-index bound for guarded pairs in a near-hyperbola patch. Crucially the index remains well-conditioned for every possible SPD shape that could serve such a pair, EVEN if the matrix itself is arbitrarily close to singular. No analog using an accessible round circle center is being asserted.

## 2. A uniform local finite-n lower as long as the perturbation is sufficiently small

Fix the above two separated parameter windows and suppose the actual sampling law has density in ξ=log t bounded between uniform positive constants in them (as will hold below). Write M=ceil(n^(6/5)), h=1/M. For all perturbations admitted in §1 with C¹ size≤h, the following holds with constants depending on the fixed windows and the uniform geometry/density bounds, but not on the particular perturbation.

Poissonize the original sample with mean n/2. Partition both windows in ξ coordinate into full common-origin h cells; each side contains Θ_W(M) cells. A cell active if it contains at least three original sample points has independent probability between c M^-1/2 and C M^-1/2 by bounded comparable density. Choose the median of three as its representative and the other two as guards. This actual pair candidate meets the necessary condition (3) because the true nearest gaps in local arclength are bounded by C h; parameter-to-arclength ratios are uniformly controlled in the chosen windows.

There are Θ_W(M) integer-sum bins of the two cell indices with Θ_W(M) deterministic representations each (choose the middle triangular range of the two lengths). For a fixed sum the represented cross cell pairs use disjoint cell indices and hence independently have both cells active with probability ≥c/M. Thus each such sum is hit with probability bounded below by a positive constant depending on W. Let U count hit sums; E U≥c_W M. Replacing one active indicator can affect U only through cross pairs with active cells of the other window. The Efron–Stein bound as in the conic-atom theorem gives Var(U)≤C_W M^(3/2): indicator replacement second moment O(M^-1/2), independent opposite active-count second moment O_W(M), and O_W(M) indicators. This estimate is uniform over the allowed densities. With probability ≥1−C_W M^-1/2, U≥(c_W/2)M by Chebyshev. Keep a constant-W fraction of hit sum bins separated by more than a fixed multiple of C''_W grid steps. By (3) each SPD shape serves at most one of the resulting true cross pairs. Their count is at least c'_W M.

Couple the Poisson count of mean n/2 to the first n iid draws; with exponentially high probability the former count is ≤n. Actual pair repertoire inclusion monotonicity transfers the lower to fixed n (the Poisson actual stock plus later outsiders cannot become easier). Thus for all sufficiently large n and all allowed perturbations of C¹ size≤1/M,

    Pr(E(P_n)≥c_W M) ≥1−o_W(1),                         (4)

where the failure bound is uniform in the admitted density and graph-perturbation neighborhood. This is a finite-n robustness lower, not a claim that a fixed nonconic perturbation retains it at arbitrarily large n.

## 3. Construct a base smooth oval with a hyperbolic patch

Use an ordinary unit circle centered at (0,1), whose bottom graph near x=0 is f₀(x)=1−sqrt(1−x²). Let

    φ(x)=x²/(2(1+x)),       |x|<1/2.

This is an affine hyperbola graph: the invertible affine map (x,y)↦(X,Y)=(1+x,2y−x+1) sends y=φ(x) to Y=1/X. The functions f₀ and φ agree in value, first and second derivatives at 0, and φ has strictly positive second derivative 1/(1+x)^3. For small r>0 graft the hyperbola graph onto the circle bottom using a C∞ cutoff χ(x) equal 1 on |x|≤r and 0 on |x|≥2r, real analytic strictly between each transition's endpoints. For example form the standard analytic-interior step from exp(−1/t)/(exp(−1/t)+exp(−1/(1−t))) on 0<t<1, extended flat as 0/1, then rescale on the transitions. The graft graph

    f_base(x)=f₀(x)+χ(x)(φ(x)−f₀(x))

is C∞ and still has strictly positive second derivative for sufficiently small fixed r: φ−f₀=O(|x|³) and its first two derivatives are O(|x|²),O(|x|), while χ derivatives of orders 1,2 are O(1/r),O(1/r²). Thus ||f_base−f₀||_(C²)=O(r). It stitches to the unchanged outer circle arc with all derivatives matching, is a simple closed positively curved oval, and has exact hyperbola patch on (−r,r). All later perturbations will remain in fixed small C² neighborhoods of this base curve, ensuring positive curvature bounded above and below and perimeter bounded. For example preserve the graft's graph with strictly positive second derivative and make only C²-small normal/radial perturbations of the unchanged circle arc; regular embedding also persists under sufficiently small C¹ perturbations by uniform local injectivity and compact separation of distant parameter pairs.

The two transition intervals (−2r,−r),(r,2r) are real analytic in their interiors and have no open conic subarc. Indeed if a quadratic vanished identically on such an analytic graph, at the outer endpoint its infinitely many matching derivatives with the analytic circle graph imply that same polynomial vanishes identically on the circle (analytic Taylor uniqueness). It must be a scalar multiple of the circle's defining polynomial. But the transition graph differs from f₀ inside its interval (χ>0 and the analytic φ−f₀ is not identically zero), so it cannot be that circle. This also proves each transition has zero arclength intersection mass with every fixed nondegenerate conic, by analytic zero-set uniqueness in one variable.

## 4. Eliminate all conic atoms while preserving independently arbitrarily close hyperbola pieces

Partition the positive half of the hyperbola patch into countably many disjoint open intervals

    I_j=(r 2^(-j), r 2^(-j+1)),  j=1,2,...,

with accumulation at x=0 and countably many endpoints. In each I_j perturb the graph by a positive bump δ_j β_j(x), where β_j is the standard C∞ bump exp(−1/(v(1−v))) on normalized parameter v∈(0,1) of that interval, flat zero at its endpoints and positive real analytic in its interior. Choose the amplitudes δ_j>0 as small as desired, satisfying a fixed uniform C² size bound for positive curvature and, for all derivative orders ≤j, the stronger bounds ||δ_j β_j||_(C^m) ≤2^(−j²). The latter imply the sum of these disjointly supported bumps is C∞ and flat at x=0: for each fixed derivative order the supremum on successive intervals decays faster than every power of their distances from 0; extension by zero at the accumulation point has all derivatives zero there, by successive difference quotient limits. Endpoints outside accumulation already have matching flat jets.

On the negative half (−r,0), similarly add one sufficiently small positive analytic-interior flat-endpoint bump. On the remaining unchanged outer circle arc, parametrize by its original angular coordinate on one open interval between the graft endpoints (traversing the long arc around the rest of the circle). Make a sufficiently small positive radial displacement from the original circle center given by a positive analytic-interior bump flat at its two endpoints. This matches the original circle at the graft transition endpoints with all derivatives. The transition pieces themselves remain unmodified. These finitely or countably many modifications preserve the uniform positive curvature geometry above.

Every open perturbed hyperbola interval is analytic and has no positive-measure conic intersection: otherwise the composed quadratic polynomial would vanish identically throughout that analytic interval; the flat-endpoint matching forces that polynomial to vanish identically on the analytic hyperbola, so it is proportional to its defining polynomial, impossible because the graph has a nonzero vertical displacement and the hyperbola is a graph at each fixed x on the interval. The outer circle perturbation has the same argument using circle Taylor uniqueness at its flat endpoint, but its nonzero radial displacement excludes circle membership. Together with the unchanged analytic transition pieces from §3, all except a countable set of endpoints/accumulation are covered by open analytic nonconic pieces. A fixed nondegenerate conic has zero intersection arclength in each analytic piece and countable endpoints have measure zero. Therefore the final curve, for ANY such positive δ_j, has exactly zero conic atoms. In particular the conic-atom little-o theorem applies to it. It remains to specify the amplitudes to enforce the slow subsequence lower.

## 5. Choose the subsequence and amplitudes noncircularly

For each j choose deterministically two separated closed x-windows strictly inside I_j, for example two subintervals of length |I_j|/6 separated by |I_j|/3. After the fixed affine map from §3, their t=1+x coordinates stay in a common positive compact interval, and their ξ=log t coordinate widths and separation are fixed positive numbers depending on j. The transformed perturbed graph in each window is (t,t^-1+2δ_j β_j(t−1)). The sampling law is normalized uniform ORIGINAL arclength on the final oval. Because every allowed perturbation lies in fixed small C² neighborhoods, its density in ξ on these windows is uniformly bounded above and below by positive constants: local graph speed and dt/dξ=t are bounded and positive, and the entire perimeter is bounded above and below. This is all the density information used in §2. The necessary strip constants of §1 can also be chosen uniformly over all allowed amplitudes sufficiently small in the fixed j window: exact hyperbola chord lengths and tangent-normal denominators have positive window-specific minima, and derivatives to order 2 have uniform bounds. These constants do not depend on other intervals' amplitudes.

Accordingly for each j first fix the constant c'_j>0 and threshold/failure estimates in the uniform lower (4), based on its two windows and those geometry neighborhoods. This is independent of the actual tiny δ_j, and uniform as long as the admitted C¹ perturbation is at most h for the tested n. Choose n_j strictly increasing sufficiently large that:

* h_j=1/ceil(n_j^(6/5)) meets all window-specific small-scale thresholds;
* the uniform probability lower from (4) is at least 1−1/j;
* a_(n_j) ≤ c'_j/j, reducing c'_j by a fixed factor if needed for the M versus n^(6/5) convention.

This is possible since a_n→0 and all window constants fixed at that j. NOW choose δ_j>0 so small that both the C² and all specified C^m flatness bounds from §4 hold, the admitted geometry neighborhood holds, and ||2δ_j β_j||_(C¹)≤h_j. Arbitrarily small positive amplitudes are allowed, so all these independent constraints are compatible. In particular n_j did not depend on a possibly unknown lower constant of the finally perturbed curve.

Once all choices are made, the construction is one fixed curve, not a sequence of input ovals. For that curve at n_j, the j-th local windows satisfy the robust lower, irrespective of what happens at all other scales and pieces. Therefore

    Pr(E(P_(n_j)) ≥ c'_j M_j ≥ j a_(n_j)n_j^(6/5)) ≥1−1/j.

This establishes (1) and the corresponding first-moment divergence by its nonnegative lower event. The same argument gives arbitrary prescribed-rate failure for every fixed positive moment after taking the appropriate power.

Yet every conic has zero mass by §4, so the previous exact leading-order dichotomy gives E[E(P_n)^u]/n^(6u/5)→0 along the full n sequence for every fixed u>0. This proves there can be no universal vanishing rate, even allowing constants depending on the curve: the construction works for any proposed rate and violates it by an unbounded factor on a subsequence. It does not disprove a quantitative rate in a restricted class of analytic ovals with controlled analytic nondegeneracy.

Dependencies: c4_positive_curvature_oval_power_final/proof.md (physical necessary chord strip, exact selector criterion, inclusion monotonicity); c4_conic_atom_dichotomy_final/proof.md (guarded-sum occupancy argument); c4_c3_pencil_graphon_conic_identity_final/proof.md or c4_c2_relative_affine_graphon_final/proof.md (global no-conic-atom little-o). The robust hyperbola identity and fixed C∞ no-rate construction are proved here.
