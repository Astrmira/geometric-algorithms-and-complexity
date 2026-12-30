# Uniformly few interior-interval scales on fixed-degree noncoplanar clone rows

This quantitative strengthening of the preceding finite-order clone obstruction treats finitely many dyadic prefix scales even when the active polynomial coefficients are tuned arbitrarily small or changed with each new base gadget. Testing balls remain completely unrestricted. For fixed polynomial degree the number of usable scales on a noncoplanar row is bounded uniformly, independently of its bit precision or the number of proposed scales.

## 1. Setup and theorem

Fix four affinely independent base points p_i in R³ (they need not have been chosen as contacts of any given row). Their unique circumsphere has center c0 and radius r0>0. For each i let p_i(s) be a fixed vector polynomial in s of degree at most b≥1, with p_i(0)=p_i. Put D=2b. Let eps_j=eps0·2^(−j), j≥0. We consider two possible common interval masks at scale eps:

    (s0,s1,s2)=(0,eps,2eps)  or  (eps,2eps,3eps).

A successful scale for either specified type means there exists an actual ball B_eps (with arbitrary center and radius) that hits p_i(s1) and misses p_i(s0),p_i(s2) for **all four** contacts. The actual test ball may be different for every eps and type. This covers the first interior prefix pattern whether or not the original base point itself is among the physical clone labels.

Choose eps0 so all paths remain in a sufficiently small physical neighborhood of their base points over 0≤s≤3eps0. The necessary allowed neighborhood depends on the conditioning of the four affine-independent base points and on b, but **not** on ratios of leading polynomial coefficients, on the number of dyadic scales, or on any query radius/center bound. We give an explicit inequality below.

**Theorem.** For either mask type, and indeed for their union, the number of successful dyadic scales is O(b log(2b)), uniformly over all polynomial coefficients (including zeros or arbitrarily tiny leading coefficients). More explicitly it is at most

    4(2b−1) [ceil(2 log₂(20b))+4]

up to harmless endpoint rounding. If every nonzero original sphere-power polynomial is a single monomial, all sufficiently local scales fail. Consequently one cannot realize arbitrarily many internal prefix refinement scales on such a fixed-degree polynomial noncoplanar row simply by tuning its coefficients or using unbounded sphere radii. The result applies to a richer row whenever these four base labels are noncoplanar and every proposed interval must be simultaneously realized on them.

## 2. Uniform error estimate from the four affine-independent bases

Define the true base sphere-power polynomials

    g_i(s)=||p_i(s)−c0||²−r0²,

of degree ≤D with zero constant term. Write the hypothetical testing center c=c0+d and its radius r, and let A_i=||p_i−c||²−r² be the testing powers at the *base* points. For every s,

    f(p_i(s))=A_i+g_i(s)−2d·(p_i(s)−p_i),

and, because the four base points are genuinely cospherical on their circumsphere,

    A_i−A_j=−2d·(p_i−p_j).

Their fixed affine-independence gives a constant C0>0 with ||d||≤C0 max_i |A_i|, whatever c,r. For example this follows by solving three independent difference equations, increasing C0 if needed. It is independent of the varying query and polynomial paths.

Put omega=max_{i,0≤s≤3eps0} ||p_i(s)−p_i||, and at a particular eps set G=max |g_i(s_j)| over the four paths and actual three tested parameters. The middle hit and even just one endpoint miss bound each A_i from above and below:

    |A_i|≤G+2||d|| omega.

Consequently if 2C0 omega≤1/2, then max|A_i|≤2G and ||d||≤2 C0 G. In comparing any two tested points of one clone path, the additive constant A_i cancels and the error from the unknown center shift has magnitude ≤8 C0 omega G. This estimate derives the center conditioning from the comparisons themselves: no prior query bound, no assumption that the base points are hits/misses outside the tested pattern, and no convergence requirement are used. If G=0, it forces A_i=0,d=0, and the middle hit is impossible.

## 3. Dominant monomial windows cannot succeed

At scale eps call a nonzero polynomial g_i well dominated if some one monomial a_i s^(nu_i), 1≤nu_i≤D, dominates throughout [eps,3eps] so strongly that every other nonzero monomial is smaller than its magnitude divided by 10D. In that case

    |g_i(s)−a_i s^(nu_i)|≤(1/10)|a_i| s^(nu_i)

on the whole interval. Zero polynomials need no dominant term.

Suppose all four are well dominated or zero, and at least one is nonzero. Choose i with largest L_i=|a_i| eps^(nu_i), so L_i=L_*. Then all the tested base power magnitudes satisfy G≤(11/10)3^D L_* (including the optional s=0). We may fix the neighborhood requirement, for example,

    omega ≤ 1/[100 C0 3^D],

which also implies the absorption condition in Section 2. The center-shift contribution to any tested power difference is then strictly less than L_*/10.

If a_i is positive, compare the first endpoint miss to the middle hit. For the (0,eps,2eps) mask, the true base-power difference from t=0 to eps is at least 0.9L_*. For (eps,2eps,3eps), it is at least

    [(2^nu_i−1)−(1/10)(2^nu_i+1)]L_* ≥ 0.7L_*.

In both cases the unknown center perturbation cannot change its positive sign. But the actual power must decrease from a miss to a strict hit, contradiction.

If a_i is negative, compare the middle hit to the later endpoint miss. For the first mask its power decreases by at least 0.7L_*. For the second mask the magnitude of the decrease is at least

    [(3^nu_i−2^nu_i)−(1/10)(3^nu_i+2^nu_i)]L_* ≥ 0.5L_*,

using (3^nu−2^nu)/(3^nu+2^nu)≥1/5 for every integer nu≥1. Again the center-shift error is too small, contradicting the required increase from hit to miss. Thus no scale on which all polynomials are well dominated can succeed. One nonzero base power is enough; if all vanish identically or at the three probes, Section 2 directly excludes a strict middle hit.

## 4. Only O(D log D) windows can lack stable monomial dominance

For a fixed nonzero g(s)=Σ_l a_l s^l, write x=log₂ s. The logarithms of its nonzero monomial magnitudes are lines

    L_l(x)=log₂|a_l|+l x,

with distinct integer slopes in {1,…,D}. Their upper envelope is convex, and each line can occupy at most one interval of dominance. Hence it has at most D−1 breakpoints (with simultaneous transitions counted only once). This statement remains true for any real coefficients and huge disparities in their magnitudes.

Set A=log₂(10D). If at some x the two largest monomial log-magnitudes differ by at most A, there is an upper-envelope breakpoint within distance A of x. To see this, take a top line l and another line j with gap≤A. Move x in the direction favoring j relative to l, by at most A/|j−l|≤A, until j catches l. Either l has already lost envelope dominance along that interval, or it ceases being uniquely dominant at the tie; either way a genuine breakpoint lies within that distance. If the top is already tied, the point itself is such a breakpoint.

Thus outside the union of these A-neighborhoods of the breakpoints, one monomial is more than 10D times every other. If an entire interval [log₂ eps,log₂ eps+log₂ 3] avoids these neighborhoods, the dominant monomial is unchanged and all the estimates in Section 3 hold. Each neighborhood of length 2A meets at most ceil(2A)+4 of the dyadic-scale intervals (their starting points are separated by one and their lengths less than two). Summing over at most D−1 breakpoints in each of the four polynomials yields the claimed bound. It counts actual envelope transitions, not every pair of monomial crossings. In particular it is O(b log(2b)) rather than the looser O(b² log b) obtained by counting all coefficient pairs.

Both mask types are forbidden on a *common good scale*, so the same set of potentially bad scales bounds the union. The arbitrary tuning of coefficients can shift envelope breakpoints to arbitrarily late scales, but can create only the displayed number of breakpoint windows.

## 5. Scope and the exact finite controls

The conclusion forbids a natural fixed-degree polynomial clone gadget at many refinement scales when one base row contains four noncoplanar labels and the proposed common interval lies in a sufficiently tiny perturbative neighborhood of each fixed base point. It still allows isolated successful tuned scales, including with noncoplanar bases. It does not constrain preselected masks far along unrelated parts of a path, polynomial degree growing with the number of scales, or constructions with no fixed curve through the four bases. It is not a free-C1 dimensional impossibility. If a rich row lies on one actual contact circle, the earlier tangent-clone construction achieves exact common intervals at arbitrarily many shrinking scales, highlighting the geometric distinction.

The standalone replay uses four genuine noncoplanar unit-sphere points and rational radial polynomial paths (a special case, convenient for exact arithmetic). It checks the actual base-power polynomial at each literal clone point, a uniform coefficient-sum bound ensuring sufficiently small physical displacement, and exact pairwise monomial-ratio crossover bands. At each good scale it verifies the finite signed difference inequality defeating every testing ball, using the explicit affine-difference center bound for this tetrahedron. The cases include single leading powers, mixed orders with extreme coefficients, and polynomials deliberately tuned to produce actual interior intervals at one or five widely separated dyadic scales on the original centered unit sphere. Both probe types, with or without the base point, are covered. There are 8 exact banks, 648 scale tests, 411 good-scale any-testing-sphere exclusion certificates, and 12 actual tuned successful centered-sphere intervals, all lying in the crossover set. The theorem for arbitrary polynomial vector paths uses the upper-envelope argument; the finite replay conservatively flags any pairwise crossover (which can overcount the envelope windows) and checks the inequalities independently.