# C1: all triaxial ellipsoids, uniformly through both degenerations

Let N labelled sites of Cartesian rational bit budget ≤N^C lie on a **single arbitrary ellipsoid in R³**. Its center, orthogonal frame and three positive semiaxes may depend on the sample. They need not be algebraic, bounded, bounded away from zero, or separated. For the minimum number τ_k of sample labels hitting every ball containing at least k labels,

    Σ_{k=1}^N τ_k = O_C(N L²/J^(1/64)),   L=ceil(log₂(2N)), J=log₂(2L).

Hence on every fixed polynomial band [N^a,N^b], 0<a<b<1, some integer k satisfies τ_k=O_{a,b,C}((N/k)L/J^(1/64)). The same conclusion holds on a fixed bounded number of sample-dependent ellipsoids, with a constant also depending on that number. This strengthens the [fixed-quadric theorem](../c1-umbilic-and-regular-quadrics/README.md) on ellipsoids. It is not a proof for arbitrary unbounded quadrics or unrestricted free 3D samples.

## 1. Confocal chamber and precision

Assume distinct squared semiaxes a>b>c>0. Repeated axes, including spheres, are already covered uniformly by [algebraic separation](../c1-uniform-algebraic-separation/README.md), or the [rational meridian theorem](../c1-uniform-rational-meridians/README.md) using a rational parametrization of the ellipse. Use principal Cartesian coordinates p_i and write d₁=a,d₂=b,d₃=c. The polynomial

    Π_i(λ−d_i) + Σ_i p_i² Π_{j≠i}(λ−d_j) = λ(λ−u)(λ−v)

has zero constant term by the ellipsoid equation and u∈[c,b], v∈[b,a]. For nonzero p_i the values at c,b,a have signs +,−,+, respectively; continuity gives the closed intervals on coordinate planes, even for u=v=b. Evaluation at each d_i and coefficient comparison give

    p_i²=d_i(d_i−u)(d_i−v)/Π_{j≠i}(d_i−d_j),  ||p||²=a+b+c−u−v.

Thus in a fixed octant, with U=b−u, V=v−b, A=a−b, B=b−c, the three coordinates are nonzero constant multiples (with assigned signs) of

    √((A+U)(A−V)),   √(UV),   √((B−U)(B+V)).

If B≤A set x=U/B, y=V/B and δ²=B/A. Otherwise set x=V/A, y=U/A and δ²=A/B. In the second case the first and last radicals exchange roles and the sign on U−V reverses. After absorbing scale factors in the test coefficients, every ball trace therefore has the form F<0 with

    0≤x≤1,   0≤y≤δ^(−2),   0<δ≤1,
    F=A₀+A₁(x−y)+A₂√(xy)+A₃ φ_{δ²}+A₄ φ_{−1},
    φ_h=√((1+h x)(1−h y)).                                           (1)

The A_i are unrestricted. This reduction handles either gap shrinking, as well as unbounded ratios of the semiaxes themselves. At zero coordinates choose either sign consistently per label. A finite closed-ball trace can be made strict.

We may choose one realizing triaxial frame, center, squared semiaxes and local coordinates with bounded algebraic degrees and polynomial bit heights by [rational §4](../c1-uniform-rational-meridians/README.md): membership, ordering, orthogonality and the displayed root equations are fixed-format semialgebraic, with separate local witnesses over a common global parameter cell. This preserves the given sites, not necessarily the original ellipse parameters. All subsequent square roots, ratios and affine changes of a bounded number of such numbers have the same degree/height property. In particular any positive scale formed below is ≥exp(−N^O_C(1)), and each occupied dyadic exponent has magnitude N^O_C(1). The chosen chart coordinates, not the coefficients A_i, require this precision control.

## 2. Two charging rules

On interior points of (1) direct differentiation gives for each basis element and hence F

    F_xy=(F_x+F_y)/(2(x+y)).                                          (2)

If x=x(s), y=y(t) are independent axis substitutions, this gives

    F_st=[y'(t) F_s + x'(s) F_t]/[2(x+y)].                            (3)

Use (3) by continuity in analytic coordinates at square-root endpoints, including one-sided coordinates. Multiplying F by a positive **parameter-only** factor preserves (3).

**Box rule.** A fixed finite list of analytic families of rectangular charts suffices, even if different occupied boxes use different parameter choices. More precisely the basis extends jointly analytically in the chart coordinates and parameters to neighborhoods of compact boxes, and (3) has uniformly bounded coefficients and first derivatives there. Parameter-only rescaling of the basis is allowed. Then on each sufficiently small box apply [principal §§2–4](../c1-principal-curvature-missing-scale/README.md): uniform finite-order axial Taylor control follows using the chart parameters as additional germ variables, the mixed equation gives the strip and corner estimates, and every resulting monotone piece has uniform positive-power estimates in both orientations. An identically zero specialization has no negative region. Artificial edges and exceptional vertical lines use interval pieces. At a square-root edge a radical equals the nonnegative coordinate itself; extend by that coordinate, not its absolute value. All integrations stay on the actual side. Whenever we use compact parameter domains described by inequalities, finitely many smaller product boxes in the analytic neighborhoods cover them. Assign each label to one such box. Clipped sample subsets do not require cutting the test by the clipping inequalities: extend the analytic formula to the full box and keep only the assigned sample.

Normalize each fixed box type affinely and translate each occupied group g by (3g,3g), with rational box endpoints chosen once. The lists have polynomial log spread by §1. Exactly as in [umbilic §3](../c1-umbilic-and-regular-quadrics/README.md), the [127](../../../notes/127_axis_ellipse_scales.md)–[128](../../../notes/128_separated_polynomial_scales.md) transfer applies **once** to the disjoint translated pieces, costing O_C(N L²/J^(1/64)) integrated, not that amount per annulus. The point is that only a bounded number of boxes may be charged per query. We ensure this next.

**Dominance rule.** Suppose on a radial region F, possibly divided by a positive factor, is a sum of at most four blocks of sizes c_j r^j with c_j≥0 and distinct integer exponents. Zero blocks are discarded. If the largest size dominates every other by a sufficiently large fixed factor, suppose the normalized sum is either uniformly of constant sign or uniformly C¹-close in angle to a unit sinusoid of frequency 1 or 2. In the second case take the error small enough that on each of finitely many fixed short sectors, a zero forces strict angular monotonicity throughout the sector (the sinusoid and its derivative cannot both be small). In both cases at each dominant radius the negative slices are initial or terminal intervals, possibly empty or full. Join all dominant radii per sector and orientation. At a common radius the corresponding slices for two queries are nested. The two directions of strict containment switch boundedly often by uniform definability of the sign, dominance and slice tests; one may use restricted sine and cosine on [0,π/2] with all parameters free. Hence in radial order there is bounded exclusive alternation, including ties. [120 §4](../../../notes/120_all_balls_on_digit_samples.md) gives O(NJ/k) labels at threshold k for these global subtraces. If the required factor is M>1, nondominant radii lie in at most six pair-ratio intervals of log₂ length ≤2 log₂ M each. Thus at most 6(3+⌈2 log₂ M⌉) preassigned dyadic annuli need the box rule per query, independent of δ. A query with no nonzero blocks is empty.

Fix a sufficiently small **absolute dyadic** η>0. We distinguish a corner x+y≤η² and a long region y≥η^(−2); the complement is compact in the normalized coordinates. Boundary ties are assigned once. All oscillation errors below are uniform, so η and M can be fixed independently of every shape.

## 3. The common corner, including the umbilic

Put D=x−y, W=x+y, and for h=δ² or −1 rationalize

    K_h=(φ_h−1−h D/2)/h² = −W²/[4(φ_h+1+h D/2)].

The right side extends to h=0. Uniformly at the corner it is −W²/8+h D W²/16+O(W⁴). With x=r² cos²θ, y=r² sin²θ, 0≤θ≤π/2, the remainder has the same order after one angular derivative by analyticity of the denominator near 2. Consequently (1) is spanned by the following blocks, with arbitrary coefficients:

    1,
    D and 2√(xy)  (a single block r² times a frequency-two sinusoid),
    −8 K_{−1} = r⁴(1+O(r²)),
    16 (K_{δ²}−K_{−1})/(1+δ²) = r⁶(cos 2θ+O(r²)).

The changes of basis are invertible for each δ>0, with no uniform coefficient bound required. The angular errors are C¹. For r>0 this is the dominance rule with orders 0,2,4,6, using the Euclidean norm of the two coefficients at order 2. For r=0 the whole octant contributes at most one distinct site.

For the exceptional annulus ρ/2<r≤ρ use x=ρ² s², y=ρ² t² with 0≤s,t≤1 and s²+t²≥1/4. Equation (3) has coefficients t/(s²+t²),s/(s²+t²). In (1), √(xy)=ρ² st and all other radicals are regular in these coordinates up to ρ=0, δ=0. Thus the box rule applies with uniform constants. There is no requirement of a regular surface parametrization at the central point itself.

## 4. The long region: remove two radial cancellations

Set Y=1/√y∈[δ,η] and x=sin²θ. Multiply F by Y. A convenient basis for the resulting span is

    Y,    Y^(−1)−xY,    sin θ,    cos θ √(1+Y²),
    R=−8 [ √((1+δ² x)(Y²−δ²)) − Y + (δ²/2)(Y^(−1)−xY) ]/δ⁴.

The last block keeps what remains after **both** lower radial orders of the moving radical have been subtracted. Exactly,

    R=Y^(−3) · 2(1+xY²)² /
      [ √((1+δ² x)(1−δ²/Y²)) + 1 − (δ²/2)(Y^(−2)−x) ].

The denominator is between 1/2 and 4 uniformly even at Y=δ. In particular the last multiplier is positive and bounded above and away from zero, with bounded angular derivative: the square root factors as √(1+δ² x)√(1−δ²/Y²), and the second factor is independent of θ. The normalized Y^(−1) term has multiplier 1−xY²≥1−η². The two angular terms together give, after coefficient normalization, a unit frequency-one sinusoid plus O(η²) in C¹. Thus the dominance rule applies with exponents 1,−1,0,−3: if a radial term wins it has uniform sign despite the others, and if the angular term wins the required error is O(η²+1/M). In particular there is no divergent cost from the increasing number of available annuli.

Here are uniform charts for the exceptional annuli. For x always use s=√x when x≤1/2, or s=√(1−x) otherwise. The coordinate x(s), both its radicals and its first derivatives in s are regular on the respective closed ranges.

* The whole end δ≤Y≤2δ, intersected with this region, can be charged as one additional box family. Use t=√(1−δ² y)∈[0,√3/2], so y=(1−t²)/δ². Multiply the **original** (1) by δ². Its basis now contains δ² x−(1−t²), δ√x√(1−t²), δ²√(1+δ²x)t and δ√(1−x)√(δ²+1−t²), along with the constant δ². All extend analytically to δ=0. The coefficients in (3) are −t/(δ²x+1−t²) and δ²x'(s)/(2(δ²x+1−t²)).
* On Y>2δ use a dyadic annulus ρ/2<Y≤ρ and t=Y/ρ, λ=δ/ρ. Then 1/2≤t≤1 and 0≤λ≤t/2. Set y=ρ^(−2)t^(−2) and multiply (1) by ρ². The nonconstant basis becomes

      ρ²x−t^(−2),  ρ√x/t,  ρ²√(1+ρ²λ²x)√(1−λ²/t²),
      ρ√(1−x)√(ρ²+t^(−2)).

  These are jointly analytic on neighborhoods of the specified compact parameter domain. Equation (3) has coefficients −t^(−3)/(ρ²x+t^(−2)) and ρ²x'(s)/(2(ρ²x+t^(−2))). They are uniformly regular as well.

This verifies the box rule at both kinds of endpoint without differentiating a square root at its branch value in the original coordinate.

## 5. Compact remainder and assembly

On 0≤x≤1, 0≤y≤η^(−2), x+y≥η², δ²y≤1, use the same two x choices. If δ²y≤1/2 use t=√y; otherwise δ≥η/√2 and t=√(1−δ²y). Each basis in (1) and both coefficients of (3) extend analytically in these variables on neighborhoods of the resulting compact domains, with nonnegative radicals interpreted as above. In particular x=0, x=1, y=0 and δ² y=1 need only the stated signed local substitutions. There are boundedly many boxes globally here.

For every query its hits are covered by the global angular pieces, the corner point, and true test hits on the constant number of charged boxes. Every piece contains only actual hits. Each octant uses its own fixed label assignment; coincident labels may be retained. Thus a constant rescaling of k suffices to combine the nets. The angular cost integrates to O(NLJ), and the box cost has the displayed order. All changes of shape have entered as parameters in compact analytic families, as coefficients of the unrestricted test, or as algebraic sample coordinates with controlled log spread. No bound deteriorates as either original squared-axis gap becomes arbitrarily small relative to the other.
