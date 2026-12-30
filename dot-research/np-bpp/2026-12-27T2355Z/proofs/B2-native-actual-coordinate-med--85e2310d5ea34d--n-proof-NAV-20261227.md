# Coordinatewise median geometry of integer affine charts: exact classification and arithmetic-spread robust nonlinear retraction

NAV, 2026-12-27. In response to the actual common integer-section obstruction, investigate which true affine integer constraints a coordinatewise median can preserve, and a quantitative nonlinear retraction when that is legitimate. This is a precise classification of the median-closed lattice method, not an assumption that arbitrary affine charts are median closed. It gives a measured physical robust bound even when every integral linear section has large norm.

## 1. Exact classification of median-closed integer subgroups

Let K<=Z^n be an arbitrary additive subgroup (possibly nonprimitive). On vectors use the usual coordinatewise median of three real ordered numbers. A translate a+K for integer a is median-closed iff K is, by translation invariance of the operation. We claim:

**Classification.** K is closed under coordinatewise median iff it is a direct sum of rank-one integer groups with pairwise disjoint coordinate supports. Coordinates outside these supports are zero. If K is primitive in Z^n, each generator can be chosen primitive on its support.

Necessity: for u,v in K choose a sufficiently large positive integer t so that t|u_i|>=|v_i| at every coordinate where u_i!=0. Then

    med(tu,-tu,v) = v restricted to supp(u), zero elsewhere.

Indeed v lies between +/-tu on those coordinates, while both first arguments are zero elsewhere. By median closure the coordinate restriction of EVERY group element to the support of ANY group element lies in K. If K!=0, choose a nonzero u in K with inclusion-minimal nonempty support S. Every nonzero vector of K supported in S must have exactly that support. The subgroup K_S of vectors supported in S has rank one: if u and w in K_S were linearly independent over Q, fix any j in S and form the integer vector w_j u-u_j w. It is nonzero by independence and both entries at j nonzero, but has j-coordinate zero, contradicting minimality. A rank-one subgroup of Z^S has an integer generator v_S. For arbitrary v in K the support restriction proved above lies in K_S, and its difference is supported in S^c and also lies in K. Thus K=K_S direct-sum K_(S^c). The latter remains median closed because all its coordinates in S are zero. Induct on the remaining coordinates. If K is primitive, a generator v_S whose entries have common divisor >1 would have its integer proper division in K by saturation; contradiction to generating K_S. Thus generators primitive in that case.

Sufficiency: if disjoint-support rank-one generators v_g exist, each K element has independent integer phase t_g on group g. In every coordinate of g, the three values are v_{g,i} times the three integer phases. For positive multiplier the order is preserved, for negative it reverses, but the median in either case is v_{g,i} times the median of the integer phases. Zero coordinates unaffected. Thus the coordinatewise median is exactly another independent integer-phase vector in K. This proof does not require the multipliers to be unit.

This is an exact scope limitation. For example the primitive subspace x_1+x_2+x_3=0 is NOT median closed: the three integer members (2,-1,-1),(-1,2,-1),(-1,-1,2) have median (-1,-1,-1), outside. Even a single genuine affine equation need not survive naive coordinatewise median. A nonlinear method must either verify this classification's structure, or use different coordinates/geometry with a separate lattice-preserving proof.

## 2. Mechanical recognition on an actual primitive equality chart

Let the actual homogeneous integer kernel K=ker_Z C of an integral equality chart. It is primitive. More generally this method applies in the EXTENDED integer coordinates of an equality-plus-explicit-congruence-quotient chart: its homogeneous kernel is primitive in that ambient space, even if its physical projection is not. Compute an actual integral basis matrix B of rank d by Smith normal form.

The coordinate functionals on the d real basis coordinates are the rows of B. Discard zero row forms, group all nonzero rows up to rational proportionality, and count the distinct projective classes g. Their representatives span the d-dimensional dual coordinate space, so g>=d. If the classified disjoint-support rank-one decomposition exists, the coordinate forms in each support block are proportional and those across blocks independent, giving g=d.

Conversely if g=d, one representative per class is a linearly independent dual basis (there are d spanning vectors). Hence the real kernel is a direct sum of rank-one coordinate spaces on exactly these disjoint classes: the independent values of the d representative linear functionals serve as the real phase coordinates, and every coordinate in a class is a fixed proportional multiple of its representative value. Choose the primitive integral generator v_g of each rational one-dimensional coordinate subspace, mechanically by clearing denominators and dividing their gcd. Since K is primitive, K equals its real span intersect Z^n. This intersection decomposes across the disjoint coordinate supports, with exactly integer multiples of the primitive v_g on each. Thus the integer chart is the median-closed chart of Section 1. The g=d test is therefore complete and polynomial in the actual rational row data and Smith basis.

The equality-only primitiveness matters: for a nonprimitive integer lattice with coupled congruence conditions between independent-looking phase coordinates, this real projective-row test alone may fail to detect the integral phase coupling. One can either retain explicit congruence quotient coordinates to restore a primitive ambient kernel or separately verify the actual integer direct-sum lattice. No assumption of median closure on a physical quotient with arbitrary congruences.

## 3. Nearest integer phase is a genuine nonlinear affine-lattice retraction

Let the acquired exact affine integer chart be

    L = a + direct-sum_g Z v_g,

with integer a, pairwise disjoint supports and primitive v_g as above. Given ANY ambient integer vector X (in particular an actual physical binary word and its explicit auxiliary quotient choices), compute the Euclidean real closest point Y_R in the affine real span of this chart. In each support block it has the form a+v_g t_g, with

    t_g = v_g^T(X-a) / ||v_g||^2.

Coordinates outside all blocks are fixed at the actual integral a_i. Because blocks orthogonal by disjoint supports, the exact integer point minimizing squared Euclidean distance to X is obtained simply by choosing each t_g rounded to a nearest integer k_g and setting

    Y = a + sum_g k_g v_g.

This follows from the block Pythagorean identity

    ||X-Y||^2 = ||X-Y_R||^2 + sum_g ||v_g||^2 dist(t_g,Z)^2.

The construction is exact rational arithmetic, with fixed tie rule, true integer chart membership, and is identity on any integer word already in the chart. It is not an integral linear section: rounding the phases is essential. For an L1 objective on a block, one can similarly choose an integer minimum of the actual weighted absolute-deviation function sum_i |v_{g,i}| |(X_i-a_i)/v_{g,i}-t| by weighted median and checking adjacent integers. Here the squared norm is the metric relevant to C7 energy, so we use the nearest phase. When there are auxiliary quotient coordinates this construction minimizes the ambient Euclidean distance; physical-coordinate distance is bounded by ambient distance, and all explicit extended affine constraints remain satisfied.

## 4. Arithmetic spread of a primitive weighted phase, exact computation and robust bound

For a nonzero primitive generator v supported on its group define its measured arithmetic spread

    kappa(v) = sup_{t notin Z}
       [ ||v||^2 dist(t,Z)^2 / sum_i dist(v_i t,Z)^2 ].

Primitiveness (gcd of its nonzero entries is 1) implies the denominator cannot be zero at a nonintegral phase t: integer Bezout coefficients h_i with sum_i h_i v_i=1 give t integer whenever every v_i t is integral. The ratio is periodic of period1 and even, so restrict t to (0,1/2]. Near t=0 every |v_i t|<1/2 and the denominator is ||v||^2 t^2, so the ratio is 1 there. It is continuous with positive denominator away from zero. Thus kappa(v) is finite and >=1.

A polynomial-bit safe upper is immediately computable from any integer Bezout vector h:

    dist(t,Z) <= | sum_i h_i(v_i t-k_i) |
               <= ||h|| (sum_i dist(v_i t,Z)^2)^(1/2),

where k_i is a nearest integer to v_i t. The sum_i h_i k_i is itself integer, and sum_i h_i v_i=1. Consequently kappa(v)<=||v||^2 ||h||^2. Extended gcd gives a valid integral h with explicit bounded bit size; no generic numerical smallness is implied.

One can also compute the exact rational maximum in time polynomial in the SUM of the absolute entries of v (pseudopolynomial in their binary lengths). Partition (0,1/2] at the actual nearest-integer changes t=(k+1/2)/|v_i|. On each open interval the nearest integers k_i are fixed and the ratio is

    A t^2 / (A t^2 - 2 B t + C0),
    A=||v||^2, B=sum_i v_i k_i, C0=sum_i k_i^2.

The derivative has the sign of t(C0-B t), by direct differentiation. Thus test endpoints and the possible stationary point t=C0/B if B!=0 and it lies in the interval; all rational. If all k_i are zero the ratio is identically 1 on that interval; ties at change points have the same distance values, and the limit at zero is 1. Primitiveness ensures positive denominator on all tested nonzero phases. Sorting breakpoints and evaluating these candidates gives the exact maximum. This is polynomial for genuinely bounded entries, not a claimed bit-polynomial enumeration for arbitrary enormous coefficients. The Bezout upper remains bit-polynomial without such a size premise.

For any ambient integer X, each group real projection residual satisfies

    sum_i (X_i-a_i-v_i t_g)^2 >= sum_i dist(v_i t_g,Z)^2,

because X_i-a_i integer. Therefore the nearest-phase squared rounding cost in Section 3 is at most kappa(v_g) times that group's real projection error. Define kappa_max as the maximum of the measured spreads (or safe certified upper bounds), with trivial rank-zero case just the fixed integral point. Summing groups and the already-fixed coordinates gives

    ||X-Y||^2 <= (1+kappa_max) ||X-Y_R||^2.

If the real affine system is C X=d and r=CX-d, then X-Y_R=C^+ r exactly. Thus a verified measured real squared residual operator bound ||C^+ r||^2<=tau D on arbitrary legal physical words yields the integer chart retraction distance^2 <=(1+kappa_max)tau D (and the same upper for the physical part). Old nonphysical chart residuals are still routed by certified necessary-predicate loads as in the prior robust transport. This is a true exact integer-affine retraction, not a rounding that only approximately enforces the chart.

**Signed unit phase blocks.** If every nonzero entry of v is +/-1, then the denominator is exactly ||v||^2 dist(t,Z)^2, so kappa(v)=1. The nearest phase has squared distance at most TWICE the real projection squared distance, with no dependence on the number of coordinates in that equality/complement block. This can bypass the prior Omega(n) integral LINEAR section squared-norm obstruction for growing equality fibers. The retraction is nonlinear and its metric control depends only on the measured real residual norm (e.g. a positive graph expansion/spectral gap). Factor two can be attained by a phase with half the integer coordinates at each of two adjacent integer values: variance n/4 at t=1/2, nearest integer cost n/2.

**Arithmetic boundary beyond unit phases.** For primitive v=(M,1), M>=2, Bezout h=(0,1) gives kappa<=M^2+1. At t=1/M the distances are (0,1/M), so the ratio is M^2+1, equality. For the integer input X=(1,0), a=0, the closest real phase t=M/(M^2+1) has projection squared residual 1/(M^2+1), while nearest integer phase is zero with squared distance 1. Thus exact integer retraction distance / real residual ratio (in squared norm) is M^2+1. Even a primitive median-closed weighted phase may have arbitrarily bad measured arithmetic spread; no generic bounded-weight phase assumption follows from median closure. This strict two-coordinate control is abstract primitive lattice geometry, not presented as a direct cubic native raw profile.

## 5. Robust physical consequence with true exact lattice constraints retained

For a native legal binary word, use the actual physical energy threshold E_*=2N/9 and true residual e identities of the earlier robust transport. Suppose a verified exact integer chart energy lower L>E_* has been found (e.g. from C7's joint dual frame), and the necessary exact-only pins/congruences have certified robust physical loads as before. The nearest phase construction produces an actual integer chart point Y even though the near word may violate those constraints. If squared real projection error on the ambient chosen integer coordinates is <=tau D and spreads are as above,

    sqrt(L) <= ||Y_phys-c|| <= sqrt(E_*) + sqrt((1+kappa_max) tau D).

Hence D >= (sqrt(L)-sqrt(E_*))^2 / ((1+kappa_max) tau) for positive denominator. Tight frame common nonminimizer/PSD residual budgets similarly follow through the verified transported chart point. The map uses actual phase generators and the current actual integer word, not an unknown target. It is identity on the exact chart, so tight-menu conditions applied to the retracted word are equivalent there; off chart the retraction is genuinely nonlinear and these transported predicates need not be affine equations in the raw word. Do not silently impose such nonlinear outside-chart expressions as new affine constraints without separately verifying their desired form.

This theorem classifies the genuine coordinatewise median-compatible affine lattice class and provides a nonlinear robust recourse within it. Arbitrary affine chart constraints are not median compatible, arbitrary weighted blocks may have enormous arithmetic spread, and old existence-only pins still need actual robust protection or separately justified recourse. No universal graph expansion, real spectral gap, bounded spread, fixed-gap lower, or NP inclusion claim. No new raw run.
