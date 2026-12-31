# Complete nonquasianalytic Denjoy–Carleman class side: arbitrary slow atom-free decay

## Result

Let M=(M_k)_{k>=0} be a standard normalized increasing logarithmically convex positive weight sequence, M_0=1, with nonquasianalytic Denjoy–Carleman condition

    sum_(k>=1) M_(k-1)/(k M_k) < infinity.

Use the Roumieu C^M convention: on each compact graph-coordinate interval derivatives bounded by C A^m m! M_m for all integers m>=0. For EVERY such nonquasianalytic class and EVERY specified positive rate r(n)→0 there exists ONE fixed regular C^M strictly positively curved compact planar oval, with no conic atom of positive arclength and with fixed uniform arclength iid law, such that on increasing n_j→infinity

    Pr{ E(P_(n_j)) >= j r(n_j) n_j^(6/5) } >= 1-1/j.

Its normalized n^(6/5) coefficient still tends to zero by the completed actual atom decomposition coefficient theorem. This proves the general nonquasianalytic Denjoy–Carleman side of the regularity-class dichotomy discussed earlier, not just for Gevrey. Combined with the sharp global quasianalytic upper theorem for standard differentiation/implicit-map/coordinate-division closed quasianalytic classes, the dichotomy is:

* every fixed positive-curvature nonelliptic oval in a quasianalytic standard closed class has sharp n^(6/5)/(log n)^(1/5) mean order (and all moments per its audited companion);
* in any corresponding nonquasianalytic normalized increasing log-convex weight class there is no prescribed common normalized decay rate even among no-conic-atom fixed ovals (arbitrary slow subsequence as above).

The construction below does not need a preexisting analytically interior flat bump in the given class. Instead it proves a smaller nonquasianalytic weight sequence with enough scale room, builds a compactly supported positive-interior smooth bump by infinite convolution, and **removes all conic atoms simultaneously by a finite-dimensional generic jet determinant argument on each interval**. This last ingredient replaces the previous Gevrey analytic-per-interval endpoint identity technique, which would not justify general nonquasianalytic classes. All true near-hyperbola pair-selection lower bounds and fixed-law sample-size/amplitude choices of the earlier smooth theorem survive unchanged.

For the nonquasianalytic construction itself we only need increasing log-convex weights and convergent sum above; if M also derivative-closed (standard class framework), the smaller sequence inherits that property. No assumption of strong nonquasianalyticity, moderate growth, existence of analytically interior optimal flat function, or extension theorem is made. The result concerns graph-coordinate class regularity, with all geometric curvature and sampling ordinary smooth as before. No claim each individual nonquasianalytic fixed curve has arbitrarily slow decay, or a full-sequence asymptotic prescribed profile.

## 1. A slower nonquasianalytic weight with superexponential scale headroom

Write successive ratios

    mu_k=M_k/M_(k-1), k>=1.

They are nondecreasing >=1 by increasing log-convex M. Let w_k=1/(k mu_k), summable by hypothesis. Then mu_k→infinity: if ratios bounded, harmonic lower bound contradicts sum. We construct increasing log-convex N with N_0=1, N_k<=M_k, still nonquasianalytic, but

    (N_k/M_k)^(1/k) ->0.                                      (1)

This provides class room to stretch a fixed N bump onto arbitrarily small intervals while preserving one uniform M bound after lowering amplitudes.

Choose thresholds R_j>1 tending to infinity, with log R_(j+1)-log R_j>=2 (so the ramps below do not overlap), and

    sum_{k: mu_k>=R_j} w_k <=2^-j.

Possible since mu_k→∞ and total sum tails tend zero; choose thresholds large recursively. Define for real r>=1

    A(r)=1+sum_(j>=1) clip(log(r/R_j), 0, 1),

where clip zero below 0, identity on [0,1], one beyond. For finite r only finitely nonzero terms. A is continuous, nondecreasing, unbounded as r→∞. As a function of log r it has at most one active slope-one ramp at any point (threshold logs separated by >=2), so derivative almost everywhere between 0 and 1. Thus

    derivative_logr log(r/A(r)) = 1 - A'_logr/A(r) >=0

almost everywhere, and by local absolute continuity r/A(r) nondecreasing. At r=1, A=1, so r/A(r)>=1 for all r>=1. Define

    nu_k = mu_k/A(mu_k),       N_k=product_(i=1..k) nu_i.

Ratios nu_k nondecreasing >=1, hence N normalized increasing log-convex and <=M. Moreover

    sum 1/(k nu_k) = sum A(mu_k) w_k
       <= sum w_k + sum_j sum_{k:mu_k>=R_j}w_k
       < infinity.

Thus N remains nonquasianalytic. If original derivative ratio growth condition sup mu_(k+1)^(1/k)<∞, then same for nu by nu<=mu, so standard derivative closure inherited. Finally

    log (N_k/M_k)^(1/k)
       = -(1/k) sum_(i=1..k) log A(mu_i) -> -infinity,

because A(mu_i)→∞ and Cesaro averages of a sequence tending to +∞ do too. This proves (1). As a consequence for EACH fixed ell>0,

    B(ell):=sup_(m>=0) [ell^(-m) N_m/M_m] < infinity.           (2)

Indeed kth root tends to zero times 1/ell, so tail tends zero and finite prefix bounded; B>=1 from m=0. We do not need any uniform formula for B as ell→0, as amplitudes may be arbitrarily smaller. One can alternatively use the rational ramp clip((r-R_j)/(2R_j),0,1), with R_(j+1)>3R_j; on its active interval A(r)=j+(r-R_j)/(2R_j), so r/A(r) increases directly, and the same summability proof applies. This version gives the same slow-ratio construction and convenient exact arithmetic controls. The construction is elementary and avoids presupposing a smaller nonquasianalytic class from an external theorem.

## 2. Self-contained compactly supported N-flat cutoff and positive interior bump

For the smaller sequence N above, set a_k=1/(k nu_k)>0 for k>=1, sum finite by its nonquasianalytic condition, and fix a_0=1. Let u_a denote the normalized uniform density on interval [-a/2,a/2]. Consider an independent sequence of real random variables each with density u_(a_k), k>=0. Their sum converges absolutely for every realization (sum of supports' radii finite), so its law is compactly supported probability measure. It has a continuous density f: convolve u_a0*u_a1 (continuous compactly supported since two interval uniforms; explicit triangular/trapezoid convolution) with independent remaining probability law. Convolving a bounded uniformly continuous function with a probability preserves continuity and sup bound; ||f||∞<=1/a0. It is nonnegative and integral one, support contained in fixed compact interval. No probability is used later except deterministic construction of this smooth bump.

For any m>=1, the mth distribution derivative of this full convolution can be obtained by differentiating each of its factors u_a1,...,u_am once, keeping a0 and all other factors undifferentiated. This holds for convolution of compactly supported distributions (or directly by testing against smooth compact function and successively integrating by parts in these m coordinates, each interval boundary yields signed difference). The derivative of one interval density is a difference of two endpoint point masses divided by its length, signed total variation 2/a_k. The tail after differentiating those factors still contains both u_a0 and u_a_(m+1), whose convolution is continuous and bounded by 1/a0, then further convolved with a probability. Thus the distribution derivative is represented by a continuous function with sup bound

    || f^(m) ||∞ <= (1/a0) product_(k=1..m) (2/a_k)
                  = (1/a0) 2^m m! N_m.                        (3)

To see this gives actual smooth derivatives, a continuous function with continuous distribution derivative equals an antiderivative of the latter up to a constant (their difference distribution derivative zero, hence constant); thus it is C¹. Apply inductively to all continuous derivatives just obtained. Hence f real C-infinity with (3), belongs to C^N globally, compact support. This is a direct infinite-convolution flat-function construction from the nonquasianalytic reciprocal-sum condition. Keeping the independent a0 density in every differentiated tail avoids an extra k+1 weight factor/derivative-closure condition.

Let [a,b] be the smallest closed interval containing support of f. It has b>a (density integral1). Define S(x)= integral_{-infinity}^x f(t) dt. It is zero on x<=a, one on x>=b, and strictly between 0 and1 for EVERY x∈(a,b): any such x has a point of support below and above x by extremal support definition, hence positive f-integral in respective neighborhoods. Smooth, all positive derivatives vanish at endpoints since f smoothly compactly supported. S belongs C^N: for m>=1 derivative S^(m)=f^(m-1), bounded by (3) and N increasing gives <=C A^m m! N_m; m=0 bounded1. Its affine rescaling (widetilde S(t)=S(a+(b-a)t)) is a fixed C^N cutoff from 0 to1 on [0,1], flat to respective constants at endpoints. The product

    phi(t)=tilde S(t)(1-tilde S(t))

belongs to C^N, is strictly positive at every interior 0<t<1, zero outside [0,1], and flat at both endpoints. Product closure here elementary from log convex N_0=1: N_j N_(m-j)<=N_m; Leibniz factorial bounds and binomial cancel to m!, sums of exponential constants absorb into A^m. Fixed affine composition changes A but not class. We need no analytic property on those interiors; §3 below guarantees no-conic even for arbitrary C-infinity bump shape.

We will also multiply phi by any polynomial in t of degree<=5 with coefficient magnitudes<=1. The resulting functions have uniform C^N derivative constants independent of polynomial choice: fixed finite-degree family has all derivatives bounded by C A^m m! on [0,1] (zero above degree), combine Leibniz and N increasing/logconvex. Since phi compactly supported, the product is globally smooth flat at its endpoints. Thus a fixed C^N compact profile family with uniform estimates and six free jet parameters is available.

## 3. Generic six-jet perturbation excludes ALL conic atoms, even with nonanalytic bumps

Let I=(a,b) be any fixed open interval, g any smooth graph on its closure, and phi_I(x)=phi((x-a)/(b-a)) positive for every x∈I and flat at endpoints. Fix a scalar amplitude B>0, no matter how tiny. Consider perturbed graphs

    g_c(x)=g(x)+B phi_I(x) P_c((x-a)/(b-a)),
    P_c(t)=sum_(l=0..5) c_l t^l,

where coefficient vector c∈R^6 runs over any open box centered at zero (e.g. |c_l|<1). We prove there is a choice in every such box with no quadratic-polynomial zero set of positive arclength on this graph. In fact almost every choice has this property. This is a single finite-dimensional generic perturbation excluding all uncountably many conics simultaneously.

For any C-infinity graph h(x) define six composite functions

    1, x, x², h(x), x h(x), h(x)².

Their derivative rows of orders 0,1,...,5 form a 6x6 matrix; let W_h(x) be its determinant (a Wronskian jet determinant). At fixed x0, W is a polynomial in the six jet variables h^(j)(x0), j=0..5, with fixed x0 coefficients, because derivatives of x h, h² obtained by Leibniz. This polynomial is NOT identically zero. To check, replace x by X=x-x0 (invertible change of basis on degree<=2 plane polynomials), and take a jet h=X²+X^5 at x0. Through order five, the six columns span independent monomial jets:

    1, X, X², 
    h-X² = X^5,
    X h = X³ + X^6 (jet X³),
    h² = X⁴ + higher (jet X⁴).

Thus determinant nonzero (permuted factorial diagonal). The jet h also has positive second derivative at x0, although nonidentity of the jet polynomial is enough. Translation of x simply an invertible basis transformation, so this argument works for every fixed x0.

For our family g_c at fixed x0∈I, the map from coefficients c to the six jet variables of P_c((x-a)/(b-a)) at x0 is an invertible linear map (polynomial of degree≤5 uniquely determined by its five derivatives and value at any point; affine coordinate scaling nonsingular). Multiplication by B phi_I has an invertible linear action on jets through order5 at x0: by Leibniz its matrix triangular with diagonal B phi_I(x0)>0. Therefore c->J^5(g_c)(x0) is an affine BIJECTION of R^6. The polynomial W_(g_c)(x0) in c is consequently nonzero. Its zero set has Lebesgue measure zero in any parameter box; elementary multivariate polynomial zero-set property follows by inducting on dimension, treating one variable polynomial and exceptional coefficient common-zero sets in others, Fubini. Thus for each fixed interior x0, almost every random c in box gives W nonzero there. Joint W smooth/measurable in x,c, so Fubini over I and coefficient box yields that almost EVERY c has

    W_(g_c)(x) !=0 for Lebesgue-a.e. x∈I.                      (4)

No independence across x needed.

Why (4) excludes ANY conic atom on that interval: Let Q(x,y) be any fixed nonzero real polynomial of total degree<=2, not necessarily ellipse and even degenerate. Its graph restriction Q(x,g_c(x)) is a nonzero coefficient linear combination of our six functions (nonzero plane polynomial coefficients, even if composite function might vanish identically). If it vanished on a subset of positive graph arclength measure, that corresponds to positive x-Lebesgue measure (regular bounded-slope graph on compact interval, density sqrt(1+g'^2) comparable). There is an accumulation/density point x0 in its zero set inside I with W_(g_c)(x0)!=0 by (4); zeros closed in I by continuity. At such accumulating distinct zeros of a smooth real function, all derivatives at x0 through order5 must be zero: if any first nonzero derivative among these, Taylor's leading finite power term would make function nonzero in punctured sufficiently small neighborhood, contradiction (also function value itself zero). Thus all six jet rows annihilate that nonzero polynomial coefficient vector, impossible at nonzero W determinant. This works for each arbitrary Q using SAME a.e. determinant statement, so does not union exceptional sets over uncountably many polynomial choices. It excludes all positive-measure quadratic/conic intersections on this interval once parameters selected.

The coefficients can be chosen in bounded box as tiny as desired; all C^N profile derivative constants through fixed orders and all m factorial bounds remain uniform in that box. Amplitude B can be independently arbitrarily tiny prior to choosing c, without damaging the affine jet map invertibility (every B>0). This will allow us to enforce absence of conic atoms while preserving any required near-hyperbola C¹ error, unlike requiring an analytic interior flat function in the same general class.

This Wronskian method is independent of stochastic covering and applies to any smooth graph/positive-interior flat perturbation family with enough local polynomial jet freedom. It replaces the earlier analytic-per-open-interval identity proof in nonquasianalytic constructions.
