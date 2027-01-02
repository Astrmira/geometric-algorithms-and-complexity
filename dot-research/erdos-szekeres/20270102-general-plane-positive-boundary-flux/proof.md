# An exact positive boundary-flux formula for arbitrary actual plane bodies

## The theorem

Let S be ANY finite actual planar stock, with stage scores (a,c,d) satisfying a+c+d=0 identically and no coincidences within an individual stage. Let r=0,1,2 index the stages cyclically. A role-r chain is strictly increasing in the stage scores r and r+1. Assign arbitrary nonnegative real weights w_r(x) to each root and role.

For thresholds s,t define L_r(s,t) as the maximum weight of a role-r chain whose first stage-r score is at least s and whose last stage-(r+1) score is at most t (empty chain has weight zero). The weighted plane body D_Π is the union, over all a+c+d=0, of the closed origin-anchored boxes with corners

    (L_0(a,c), L_1(c,d), L_2(d,a)).

This is the actual compatible three-chain plane body, not the unrestricted independent-threshold body. Write s+ for the strict right limit and t- for the strict left limit, and define its nonnegative boundary jumps

    P_r(s,t)=L_r(s,t)-L_r(s+,t),
    Q_r(s,t)=L_r(s,t)-L_r(s,t-).

At a non-score on the jump axis the jump is zero. Strict limits on the *other* coordinate have the indicated meaning as well. Let A,C,D be the sets of actual stage-a, stage-c, stage-d scores. For a,d let c*=-a-d, for c,d let a*=-c-d, and for a,c let d*=-a-c.

**Exact positive flux theorem.** For all such stocks, all weight choices, and all mixed zero-score-sum degeneracies,

    Vol D_Π =
      Σ_{a∈A,d∈D} L_0(a,c*) Q_1(c*+,d) Q_2(d,a)
      + Σ_{c∈C,d∈D} L_0(a*,c) P_1(c,d) P_2(d,a*-)
      + Σ_{a∈A,c∈C} L_0(a,c) P_1(c,d*) Q_2(d*,a).

All quantities are exact weighted chain maxima or their nonnegative differences. No limiting approximation is required to evaluate the formula. In particular, the three sums contain at most 3|S|² terms even in the presence of zero sums among distinct roots. The two indicated strict limits in the first and second sums are essential; the third sum uses inclusive values on every coordinate.

In the unit case the jumps P_r,Q_r lie in {0,1}, since only one root becomes ineligible or eligible at each stage threshold, and deleting it from a chain loses at most one. Thus the right side is a count of positive mixed boundary-pivot pairs with multiplicity L_0. This converts the global direct plane-count conjecture to a nonnegative boundary-charge inequality. It does NOT yet prove that conjecture.

## 1. Smooth theorem: exact upper surface and full pair projection

First let the three L_r be smooth functions, strictly decreasing in their first argument and strictly increasing in their second, with positive finite total maxima g_r, and the following limit properties inherited by the explicit smoothing below:

- L_r(+∞,t)=L_r(s,-∞)=0;
- L_r(-∞,t) increases smoothly and strictly from 0 to g_r;
- L_r(s,+∞) decreases smoothly and strictly from g_r to 0;
- finite-to-infinite limits hold also when the other variable converges finitely; both doubly extreme limits hold jointly (in particular L_r(-∞,+∞)=g_r).

Denote p_r=-∂_s L_r and q_r=∂_t L_r, positive. Put F(a,c)=(X,Y,Z)=(L_0(a,c),L_1(c,-a-c),L_2(-a-c,a)). All derivative evaluations below are at these respective cut arguments. Let D_Π be the compact closure of F's anchored box union.

The surface is a strict antichain. If both a,c weakly increase and one increases strictly, then d decreases strictly, Y strictly decreases and Z strictly increases. If a increases and c decreases, X strictly decreases; either d weakly increases, in which case Y strictly increases, or d weakly decreases, in which case Z strictly increases. Reverse comparisons cover the complementary cases. Hence F is injective, and its yz projection is also injective (equality in y,z would make the full values comparable).

The derivative columns and x projection Jacobian are

    F_a=(-p_0,-q_1,p_2+q_2),
    F_c=(q_0,-p_1-q_1,p_2),
    J_x = det ∂(Y,Z)/∂(a,c)
        = q_1 q_2 + p_1 p_2 + p_1 q_2 > 0.

The continuous inverse on the open yz image follows from injectivity and the inverse function theorem.

We show that this image covers the interior of the entire yz projection of D_Π. Define U(d)=L_1(-∞,d), V(d)=L_2(d,+∞). Fix 0<y<g_1. The equation y=L_1(c,d) has a unique finite d when c<c_max, where c_max is the unique solution L_1(c_max,+∞)=y. This uses zero lower d limit and strict monotonicity. On the interval c∈(-∞,c_max), d(c) is continuous and strictly increasing as c increases. Hence a=-c-d strictly decreases and z=L_2(d,a) strictly decreases continuously. At the lower end c→−∞, d→U^{-1}(y) and a→+∞. To justify the finite inverse limit, the increasing d(c) has a limit as c→−∞, bounded above by any finite d(c_0), and bounded below by U^{-1}(y) since L_1(c,d)≤U(d); the joint finite-to-infinite limit property implies equality. At c→c_max from below, d tends +∞ (a finite limit would contradict the strict upper d limit at c_max), and a tends −∞. Thus z ranges exactly over (0,V(U^{-1}(y))). For any generating point with Y≥y, d satisfies U(d)≥y, and Z≤V(d)≤V(U^{-1}(y)); this also bounds all closure points, by continuity. Therefore the open image is precisely

    Ω = { (y,z): 0<y<g_1, 0<z<V(U^{-1}(y)) }.

Its complement inside the bounded projection lies in zero-area boundary graphs and axes; there is no missing prism.

At every (y,z) in Ω, the maximal x-coordinate of the downset equals F_x at the unique inverse. For any other finite generator with y'≥y,z'≥z, the antichain property implies x'≤F_x(y,z). The same for a limit generator follows by comparison at (y-η,z-η) in the open Ω, then continuity of F_x as η decreases to zero. The converse follows from F itself. Thus F is indeed the relevant upper surface and Fubini gives the exact nonnegative flux integral

    Vol D_Π = ∫_{R²} L_0(a,c) ( q_1(c,d)q_2(d,a)
                + p_1(c,d)p_2(d,a) + p_1(c,d)q_2(d,a) ) da dc,

where d=-a-c. The integral is finite because the body is bounded; individual integrands are nonnegative. When the original L comes from step maxima, the smoothing below also gives direct product bounds on their derivatives.

## 2. Inclusive step-body convergence under explicit smoothing

The actual L_r is a bounded nonnegative finite step function on an axis-parallel score grid, nonincreasing in its first cut, nondecreasing in its second. It takes the inclusive *larger* value on each coordinate's boundary. In particular, at an intersection of two score lines it takes the value in which both thresholds include equality.

Let σ(t)=1/(1+exp(-t)). Put δ=sqrt(ε), take independent standard logistic variables U,V, and set

    L_r^ε(s,t) = E L_r(s-δ+εU, t+δ+εV)
                + ε σ(-s) σ(t).

The first-cut drop is delayed by δ and the second-cut rise is advanced by δ. The extra term of total range ε supplies strict positive partial derivatives even for an identically zero axis. These smooth functions satisfy all the hypotheses of Section 1. In fact the expectation is a finite linear combination of products of logistic step probabilities, and its monotonicity follows pointwise from the original L. The finite-to-infinite and joint extreme limit properties follow from the finite score grid (the extra σ product has exactly the same boundary behavior). The total maximum is max L_r+ε.

At any fixed finite (s,t), L_r^ε tends to the inclusive original value: both shifted cuts include the tied roots with probability tending to one, since δ/ε→∞. More generally if s_ε,t_ε have finite limits, limsup L_r^ε(s_ε,t_ε)≤L_r(s,t). Indeed, for each bounded realization of the logistic variables, cuts eventually remain inside the interval between neighboring scores unless they converge to a score; the inclusive boundary value dominates every such nearby step rectangle. Bounded convergence for upper limits gives the assertion. When either limit is infinite, the corresponding plateau behavior follows in the same way from the finite grid, including mixed finite/infinite coordinates.

The original D_Π is a finite union of boxes and hence compact. Choose one actual finite cut triple with sum zero for each distinct corner that actually occurs. The smooth boxes at those same triples converge to the finite union, proving that the smooth volumes have liminf at least the original volume.

For the reverse bound, take any sequence of smooth-body points for ε decreasing to zero, and replace any closure points by arbitrarily close actual boxes. All points and corners are uniformly bounded. Pass to convergent subsequences of points and to extended-real limits of each of the three generating cuts. If all cuts have finite limits, their sum is zero and the upper-limit property shows the limiting point is dominated by the original box at those cuts. If one or more cuts diverge, at least two diverge with opposite signs. With one finite limit, fix it and choose the other two sufficiently far in their indicated directions while preserving exact sum zero. With all three infinite, choose compatible sufficiently large signed magnitudes (two +M and one -2M, or the reverse). The infinite cuts are then outside all finite stage scores and give their exact plateau effects on every L; any finite cut uses the inclusive value. This again provides an original feasible corner dominating the smooth limit. This compactness argument proves all smooth bodies eventually lie in any fixed-radius neighborhood of the original body. Shrinking bounded neighborhoods of a compact finite union have volume tending to its volume. Thus the smooth volumes converge exactly to the original one.

## 3. Derivative expansions and rigor of the three boundary limits

Let k_ε(x)=σ'(x/ε)/ε be the probability density of a logistic variable scaled by ε. Derivatives of the smoothed finite step functions can be computed term-by-term. The nonnegative drop/rise derivatives p_r^ε=-∂_s L_r^ε and q_r^ε=∂_t L_r^ε are

    p_r^ε(s,t) =
      Σ_{s_i} k_ε(s-s_i-δ) E[P_r(s_i,t+δ+εV)]
        + ε σ'(-s) σ(t),

    q_r^ε(s,t) =
      Σ_{t_j} k_ε(t-t_j+δ) E[Q_r(s-δ+εU,t_j)]
        + ε σ(-s) σ'(t).

This follows by writing the conditional step function as its finite threshold jumps, convolving in the activated cut, and averaging independently in the other. All P,Q functions in the expectations are bounded by the corresponding total weight.

In each Jacobian product the two main density factors use different stage-cut variables. Every pair of stage-cut variables among a,c,d is a linear coordinate chart on the sum-zero plane, with absolute determinant one relative to (a,c). Consequently each term using an extra ε derivative factor has integral O(ε): bound its σ spectator factor by one, use the independent coordinate variables for the two density factors, and bound all chain maxima and jumps by constants for the fixed stock. The extra derivative's density σ' integrates to one; each main kernel also integrates to one. Similarly the all-extra terms are O(ε²). Thus vanish all extra derivative terms. The remaining finite sums each consist of an integral with two independent shifted logistic densities; evaluating their bounded factors reduces to taking limits at the associated intersecting cuts. To make the convergence rigorous we may sample all logistic variables from a fixed finite product probability space, using independent auxiliary samples for each expectation factor. For every finite sample the noise εV is o(δ), and each fixed score not part of an exact tie is separated by a positive gap. The limits below therefore hold pointwise almost surely, with bounded convergence. This avoids any product of undefined step derivatives at coincident cuts.

**First product q_1 q_2.** Integrate in (d,a), and take the q_1 output rise at stage-d score d_k and the q_2 output rise at stage-a score a_i. Their density centers are d=d_k−δ, a=a_i−δ, each up to O(ε) noise from the sampled variables. Hence c=c*+2δ+O(ε) for c*=-a_i-d_k. In q_1 the other argument is evaluated at c−δ+εU=c*+δ+O(ε), strictly on the right of a tied c-score; in q_2 the other argument is d−δ+εU=d_k−2δ+O(ε), on the inclusive lower side. The L_0 spectator has first argument a−δ+εU=a_i−2δ+O(ε), second c+δ+εV=c*+3δ+O(ε); both inclusive. The limit is exactly

    L_0(a_i,c*) Q_1(c*+,d_k) Q_2(d_k,a_i).

**Second product p_1 p_2.** Integrate in (c,d), at the two input-drop score pairs c=c_j+δ+O(ε), d=d_k+δ+O(ε). Here a=a*−2δ+O(ε), a*=-c_j-d_k. The p_1 other argument d+δ+εV=d_k+2δ+O(ε) includes equality, whereas the p_2 other argument a+δ+εV=a*−δ+O(ε) excludes a tied a-score. The L_0 first/second cut evaluations are a*−3δ+O(ε), c_j+2δ+O(ε), hence inclusive. The limit is

    L_0(a*,c_j) P_1(c_j,d_k) P_2(d_k,a*-).

**Third product p_1 q_2.** Integrate in (c,a), at c=c_j+δ+O(ε), a=a_i−δ+O(ε). Now d=d*+O(ε), d*=-a_i-c_j. The p_1 other cutoff d+δ+εV is on the inclusive upper side, and the q_2 other cutoff d−δ+εU is on the inclusive lower side. The L_0 spectator also includes both equalities. The limit is

    L_0(a_i,c_j) P_1(c_j,d*) Q_2(d*,a_i).

These are the exact three finite sums in the theorem. Taking the limit of the smooth exact flux identity using Section 2's volume convergence completes the proof.

## 4. Consequences, computation, and honest limits

The formula uses only two-score intersections and a constant number of weighted chain-max table entries at each intersection. For each role, a table indexed by its two stage ranks can be filled by running a weighted increasing-subsequence dynamic program with Fenwick prefix maxima once for every possible lower start rank; this takes O(n² log n) real-arithmetic comparisons and O(n²) table entries. The two other-cut ranks at each intersection can be determined by binary searches (strict or inclusive as required), or by monotone sweeps along a sorted stage row. Hence the exact volume formula evaluates the original plane body in O(n² log n) time and O(n²) space in the exact real comparison/arithmetic model, without constructing or enumerating all cubic many cut triples or their parametrized upper surface. This is not a claim of bit complexity independent of coordinate precision.

The formula is asymmetric only in the chosen x-flux; rotating roles gives two additional exact formulas for the same volume. Unit jumps are zero or one, so the three sums are literally nonnegative boundary charge counts. Coincident zero-score-sum events require the two explicit one-sided exclusions; they are not resolved by a generic perturbation assumption. The theorem works even when the global adjacent-rank structure has no useful macro decomposition.

The conjectured direct inequality Vol D_Π ≥ Σ_x w0(x)w1(x)w2(x) is NOT shown by the positivity of the sums alone. In particular, counting only self-root terms in the third sum cannot prove it: the jumps at a root's own two-stage thresholds need not both be positive. The independent controls record self-root contributions separately, including banks with positive own weight total and zero self contribution. The true remaining mathematical task is to charge omitted root products to the positive mixed boundary terms (or find a valid counterexample).

## 5. Independent replay

The checker builds the three exact stage rank orders of random actual integer planar stocks, computes weighted chain maxima by independently constrained longest-increasing-chain DP, and evaluates the exact three sums with their specified strict/inclusive inequalities. It constructs the reference full actual plane body independently by enumerating all singleton and open intervals between scores, accepting exactly those cut triples whose sum range contains zero with its endpoint inclusivity, and unioning their integer capacity boxes. All 5,000 stock banks (34,957 roots; up to 13 roots each; 1,667 all-unit and 1,667 zero-allowed arbitrary integer-weight banks) match exactly. There are 15,502 mixed zero-score-sum triples. Total exact volume 1,041,596 cells. The unit/integer controls verify the formula, including degeneracies, but the proof concerns arbitrary real weights and actual scores.
