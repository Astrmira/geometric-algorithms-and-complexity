# A5 unequal-axis near-largest assimilation: second-order universal lower and exact finite exclusions

## 1. Statement and scope

Use the original physical critical complete multipartite problem: m≥3, r≥2 largest equal-radius parts of size m, one further part of t=m−1 distinct unit vectors. The exact maximal angular margin is γ*=1/(4m−2), H=m/(2m−1), L=(m−1)/(2m−1), so pair products across parts are at least H, within each part at most L. The largest parts force their common axis h=√H and r orthogonal regular (m−1)-simplex deviation spaces E_j, whose combined actual dimension is 1+r(m−1). Consider assimilating the new part entirely inside that existing span, with completely arbitrary and potentially unequal new axial coordinates z_a. Let r_*(m) be its least feasible integer r. This is the original unrestricted-axes zero-extra-dimension question; it is not the earlier common-axis restriction.

The earlier bound was
    R(m)=m(m−1)(1+√(1+1/[m(m−1)]))² ≤ r_*(m) ≤ 4m²+1.
Its lower bound is 4m²−4m+O(1), whereas the upper comes from the actual common-axis residual construction. We prove a stronger universal asymptotic lower:
    **r_*(m) ≥ 4m² − (12−8√2+o(1)) m.**             (1)
Equivalently limsup_{m→∞}(4m²−r_*(m))/m ≤12−8√2≈0.6862915. This reduces the earlier possible linear-order gap by about 83%. It does not assert the exact unrestricted threshold: the earlier m=3,t=2 unrestricted 29 example explicitly differs from the common-axis 37. In addition to (1), we derive a completely algebraic finite scalar certificate excluding arbitrary unequal-axis configurations at any proposed integer r, and independently replay it on 137 sizes through m=16384. Every one of these certificate bounds improves the former general lower ceil R=4m(m−1)+2 (the pair-specific 29 for m=3 remains stronger than our new generic finite 27).

The proof uses the exact arbitrary-row transport inequality from A5-unequal-row-transportation-sharp-support.md, a special case of A5-arbitrary-rectangular-transportation-balanced-capacity.md. For t=m−1, every nonnegative t×m matrix of total t with A=ΣP_ai²,C=Σ_i(Σ_aP_ai)²,W=Σ_a(Σ_iP_ai)² obeys, for every real τ≥3,
    A−τC≤F_τ+κ(W−t),
    F_τ=t[(1−τ)+(τ−1)²/(τm−2)], κ=(τ−1)/(τ−2).
It holds for unequal and even zero row weights. The geometry below requires actual strictly positive row weights and uses no rank proxy or artificial extra coordinate.

## 2. Exact physical normalization

As in the preceding rigidity proof, every new vector is z_a e₀+Σ_j x_{ja}, z_a>h. Equality z_a=h would force every old-deviation inner product zero by its sign and sum-zero, contradictory to unit norm. Write α_a=z_a−h>0, A_t=L+H/t, α_*=√A_t−h, p=α_*/h=√(1+1/(mt))−1. Because the new centroid has norm²≤A_t, the mean z̄ is ≤√A_t. Define x_a=α_a/α_*, μ=Σx_a/t≤1, ā=α_* μ, w_a=x_a/μ, v=Σ(w_a−1)²/t≥0.

The exact old-new comparisons constrain each deviation to a scaled polar simplex:
    x_{ja}=√(tm) α_a Σ_i β_{jai} v_{ji},
where v_{ji}=q_{ji}/√L are the actual regular unit simplex directions and β are probability rows. Let P_{jai}=w_a β_{jai}; its row weights w_a, total t. For each old block take A_j,C_j as above and average over r blocks to Ā,C̄. Using the actual simplex Gram (distinct directions dot −1/t), set
    X=(m Ā/t−1−v)/t,      Y=(m C̄/t²−1)/t.
The new unit norms and actual centroid constraint imply exactly
    rtm ā² X = 1−z̄²−ā²v,     rtm ā² Y ≤ A_t−z̄².      (2)
In particular Y≥0 (squared centroid/column Cauchy). These are the necessary averaged conditions, not the assertion that they alone suffice.

Two further individual physical inequalities are essential. Each row's per-block deviation norm is bounded by its polar simplex circumradius, so
    (h+α_a)² + rtm α_a² ≥1.                            (3)
For a pair of distinct new labels, their per-block polar product is at least −M_a M_b/t with M_a=√(tm) α_a, so their total product is ≥z_a z_b−rmα_aα_b. The within-part upper L gives
    (rm−1)p² x_a x_b ≥1/m+p(x_a+x_b).                  (4)
No assumption of equal axes, shared row patterns or disjoint supports is used.

## 3. Uniform asymptotic control of axes and their variance

For any feasible r at or below the known upper 4m²+1, write c_m=(4m²−r)/m. The old pair lower R and the upper yield −1/m≤c_m≤4+O(1/m). In fact
    R=mt(1+√(1+1/(mt)))²=4mt+2+O(m⁻²),    Rmt α_*²=H,
and
    r/R=1+(1−c_m/4)/m+O(m⁻²),              p=O(m⁻²).
All O bounds in this section and §4 are uniform for the indicated bounded c_m. These expansions follow directly from the positive radical identity 2p+p²=1/(mt) or Taylor expansion with bounded remainder. We restrict to a sequence of feasible r in this range since it contains the optimum r_*(m).

Divide (3) by H to obtain
    2p x_a+(p²+r/R)x_a²≥1−1/m.
The left side is strictly increasing at x_a≥0. Its positive equality root is
    1−(1−c_m/8)/m+O(m⁻²);
for example this follows by substituting the preceding expansion and using that the derivative stays bounded below near x=1. Consequently every x_a≥1−O(1/m). The mean constraint μ≤1 now also makes x_a≤1+O(1) uniformly, by bounding the other t−1 axes below. Let e_m=m(1−μ)≥0; this is bounded.

Next (4) and the lower row bound give a strictly stronger lower on every pair product. Its right side is at least 1/m+2p(1−O(1/m)). By 2p+p²=1/(mt), this equals 1/t+O(m⁻³) as a lower bound. Also
    (rm−1)p²=(r/R)/t−p².
Since r/R stays near 1 and p²=O(m⁻⁴), division gives
    x_a x_b ≥ 1−(1−c_m/4)/m+O(m⁻²),                (5)
where as usual the error in an inequality is a uniform allowed negative error. Sort the x's nondecreasing, and put d_m=1/2−c_m/8. Since x_2²≥x_1x_2, all except the first x_a satisfy
    x_a≥1−d_m/m+O(m⁻²),  (a≥2);
the first one already has x_1≥1−(d_m+1/2)/m+O(m⁻²).

For a uniform constant K choose common level ℓ_m=1−d_m/m−K/m² low enough that x_a≥ℓ_m for a≥2. Set s_a=x_a−ℓ_m. Then all but the first are nonnegative, the first is at least −O(1/m), and
    Σ_a s_a=t(μ−ℓ_m)=d_m−e_m+O(1/m).
It follows e_m≤d_m+O(1/m). The sum of the positive s_a is at most d_m−e_m+O(1/m). Since centering at the mean minimizes squared deviations,
    t v = μ⁻² Σ(x_a−μ)²
        ≤ μ⁻² Σ s_a²
        ≤ (d_m−e_m)²+o(1).                            (6)
Indeed the sum of squares of nonnegative s_a is at most their sum squared, and the sole potential negative s_1 contributes O(m⁻²); also μ=1−e_m/m tends to 1 uniformly. In particular v=O(1/m). This step is where the pairwise physical constraints, not just the unit or centroid averages, force the stronger second-order result.

## 4. The transport penalty forces the improved coefficient

From the exact (2),
    rtm ā²=H(r/R) μ²
              =H[1+(1−c_m/4−2e_m)/m+O(m⁻²)].
The mean-axis loss A_t−z̄² is O(m⁻³), since α*=O(m⁻²) and 1−μ=e_m/m. Also ā²v=O(m⁻⁵). Because 1−A_t=H(1−1/t), (2) yields
    X=1−(2−c_m/4−2e_m)/m+O(m⁻²),
    Ā=(t/m)(tX+1+v)=t−2+c_m/4+2e_m+O(1/m).
The centroid part of (2) gives Y=O(m⁻³), hence
    C̄−t²/m=(t³/m)Y=O(1/m),   C̄≥t²/m.

Apply the proved sharp transportation inequality to each old block and average, with τ=√m (for sufficiently large m). It gives
    Ā≤ F_τ+τ C̄+κ t v.
Here κ→1, τ(C̄−t²/m)=o(1) uniformly, and
    F_τ+τ t²/m
      = t − t(2mτ−m−2τ)/[m(τm−2)]
      = t−2+o(1).
Combining Ā's expansion and (6),
    c_m/4+2e_m ≤ t v+o(1) ≤ (d_m−e_m)²+o(1).       (7)
For any convergent subsequence c_m→c, pass if necessary to a further subsequence e_m→e, with 0≤c≤4 and 0≤e≤d=1/2−c/8 (the lower c bound tends to 0). Inequality (7) implies
    c/4≤(1/2−c/8)².
Equivalently c²−24c+16≥0; on [0,4] this is precisely c≤12−8√2. Since c_m is bounded and every convergent subsequence has such limit, its limsup is at most this value. Applied to the least feasible r=r_*(m), this proves (1). The argument does not assert that the coefficient is sharp, or that the exact integer gap persists.

## 5. Exact finite scalar exclusion for arbitrary unequal axes

The asymptotic proof is supplemented by the following exact finite inequality, with no asymptotic errors or irrational optimization. Use relative axes y_a=α_a/h>0, s=Σ y_a/t (this s is now the actual mean relative slack, not the s_a auxiliary deviations in §3). Then s≤p=√(1+1/(mt))−1. Let u be the positive root of
    (1+rmt)u²+2u−t/m=0,
so by (3) every y_a≥u. Let ℓ=max(u,√[(1/m+2u)/(rm−1)]). Inequality (4) after relative scaling shows, by sorting, all y_a except perhaps the smallest are ≥ℓ. We may safely use rational lower bounds u₀≤u, ℓ₀≤ℓ valid for those rows (computed using any u₀ lower in the displayed radical), with ℓ₀≥u₀, and a rational upper p₁≥p. In the following formulas write u₀,ℓ₀ as u,ℓ for brevity. Then
    S=u+(t−1)ℓ,        A₀=u²+(t−1)ℓ²,
    E=ts−S≥0,          S/t ≤ s ≤ p₁.
If that last interval is empty, r is impossible. Otherwise the variance v=Σ(y_a/s−1)²/t has the exact relaxed upper
    s²v ≤ V(s)=[A₀+2ℓE+E²−t s²]/t
              =(t−1)s²+2(ℓ−S)s+(A₀−2ℓS+S²)/t.       (8)
To see this, write y as the vector of actual lower baselines (u for first, ℓ for all others) plus t nonnegative excesses of total E. The baseline cross term with excess is at most 2ℓE; sum of squared excesses at most E². This remains valid when the rational baselines are loose. Thus (8) applies to absolutely every true axis choice.

For any real τ≥3 (we use rational integers in replay), set κ,F as above and define the following rational quantities:
    K=κt−(t/m)(1−1/(rm))>0,       f=t/(rm²),
    R₀=t/m−τt²/m−F_τ,           C₀=τt−1.
Using (2) with ā=hs exactly gives
    Ā = t/m [ (1/H−(1+s)²)/(rm s²) +1 +(1−1/(rm))v ],
    C̄ ≤ t²/m [1+(A_t/H−(1+s)²)/(rm s²)].
Substitute into Ā−τ C̄≤F_τ+κt v, multiply by s²>0, and use A_t/H−1=1/(mt), 1/H−1=t/m. The following quadratic must be NONPOSITIVE at the actual s:
    P(s) = (f C₀+R₀)s² +2 f C₀ s+ f (t−τ)/m − K V(s).     (9)
All its coefficients are rational when τ and chosen root enclosures are rational. Consequently if min P(s)>0 on the extended closed interval [S/t,p₁], r is mathematically excluded, with no search over the high-dimensional axis vector or any presumed shape. The minimum is exactly the lesser endpoint value, with the interior vertex also considered if its quadratic leading coefficient is positive and the vertex is inside. The interval can include unattainable bounds, which only makes exclusion conservative.

The replay computes all positive square-root enclosures by exact integer floor square root on a fixed denominator 2¹²⁰, checks the two rational bounds by squaring, and checks the exact polynomial expression (9) against its unexpanded unit/centroid formula and the independently expanded variance (8) at every candidate endpoint and vertex. To improve a threshold, it finds a certified excluded integer r within the old general lower and known upper. Monotonicity of actual assimilation with r (append an unused old orthogonal block) proves every smaller r excluded as well, regardless of whether this particular sufficient exclusion predicate is monotone. Failure of (9) to exclude a proposed r is not evidence of physical feasibility.

## 6. Independent finite results

The exact replay covers every m=3,…,128 and 11 selected larger sizes through 16,384 (137 total), all with a strictly better generic integer lower than the earlier ceil R. For reference, ceil R=4m(m−1)+2 since R=mt(1+√(1+1/(mt)))² lies strictly between 4mt+1 and 4mt+2. Some representative integer lower/upper bounds (the right column is the existing true common-axis construction upper, not a claim of an unrestricted optimum):

    m       old lower     new certified lower   true upper
    4              50                    57            65
    5              82                    94           101
    8             226                   248           257
    16            962                  1011          1025
    32           3970                  4072          4097
    64          16130                 16338         16385
    128         65026                 65446         65537
    256        261122                261967        262145
    512       1046530               1048223       1048577
    1024      4190210               4193600       4194305
    4096     67092482              67106051      67108865
    16384  1073676290            1073730578    1073741825

Native exact controls: 2,423,610 assertions; 1,497 finite r certification calls, 4,492 root enclosures, 14,276 full quadratic tests with 28,552 independently expanded endpoint evaluations (no tested interior minimizing vertex), 723 successful exclusion calls (not distinct m), 3,100 independent sorted rational actual-axis variance checks, and exact positive square-root enclosure of 12−8√2. Every finite m has a positive certificate at its new lower minus one; no known genuine upper is mistakenly excluded. The data preserve the exact rational positive minima and coefficients for each reported exclusion, not just decimal threshold approximations. The code performs only these ordinary geometric certificate calculations and does not assert sufficiency for unrestricted physical realization. The asymptotic result is separately proved universally in §§2–4, not inferred from these finite controls.
