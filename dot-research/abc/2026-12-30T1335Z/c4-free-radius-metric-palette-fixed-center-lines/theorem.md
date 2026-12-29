# Sharp normalized-metric palettes with fixed prescribed center lines (scale remains free)

This separately addresses the original metric-palette convention: a palette sample fixes only a normalized positive definite metric, and afterwards any positive radius and any center on the prescribed set of ≤t lines are available. Let the stock have n sites. In the coaxial case, under a nonzero-width admissible metric interval, the sharp worst number of normalized metric samples is
    Θ(n³ min(t,n)).
For independently rotated metrics in a genuine admissible SPD neighborhood, the order is
    Θ(n⁴ min(t,n)).
The lower chooses a fixed horizontal center-line set; replacement metrics may be arbitrary within their respective coaxial/rotated convention but centers must obey that same prescribed line set. Similarity or an appropriate affine normalization places all witnesses arbitrarily near a reference shape. If at most M normalized metric values are available to the source (worst over such prescribed lists), insert an additional minimum M in each formula. For fixed-heavy traces the same orders hold with α-dependent constants; for symmetric-difference approximation replace n by b=min(n,1/δ).

These are *free-radius* metric palette sizes. They differ from the fixed actual-shape palette joint bounds, which fix the radius as well.

## Upper

For one fixed horizontal center line y=V and a co-axial metric coeff ρ, the score can be normalized as x²+ρ(y−V)²+A x+C, with three free affine parameters ρ,A,C. Thus O(n³) possible strict trace cells; t lines give O(t n³), while the free-center arrangement gives O(n⁴). In the rotated case, one fixed line leaves four free real parameters (normalized h,k, horizontal center H, squared radius M); each site score is a polynomial of degree at most three, so Warren's fixed-degree sign-pattern theorem gives O(n⁴) strict traces per line, capped globally by the five-affine-variable O(n⁵). Vertical lines follow by axis exchange. Non-strict sign conventions can be strictified by changing the radius at fixed center and metric. Selecting one witness metric per trace gives the bounds. For approximation use the hereditary trace growth and constant VC packing argument recorded in earlier palette theorems, and choose representatives of a maximal separated subfamily. If the source has only M normalized metrics, using them all is the additional trivial upper.

## Co-axial lower: triple roots with fixed shared center lines encoded by one anchor catalog

Work near the circle's top (0,1), using U(t)=(2t/(1+t²),(1−t²)/(1+t²)). Normalize the co-axial metric by Q(h)=diag(1−h,1+h), |h|<1. Its affine score can be written
    F(p)=||p||²−1+h(p_y²−p_x²)+l p_x+m p_y+c.
Take scaled variables z,y0,y1,y2 via
    h=μ z, m=−4h−ε y2/(2κ²), l=ε y1/(2κ), c=−h−m+ε y0.
These are an invertible affine map from four variables to the four score coefficients. The reorganized score is
    F(p)=||p||²−1 + h A(p)
             + ε[y0 + y1 p_x/(2κ)+ y2(1−p_y)/(2κ²)],
    A(p)=p_y²−p_x²−4p_y+3.
On the unit circle A=2(p_y−1)² vanishes through the third order near the top; its value at bottom normal (0,−1) is 8. This separates the metric/center-line anchor from the three local root coefficients.

Take the prior polynomial-height m roots x_i with triple sums distinct by gaps ≥g and point gaps ≥g, all x_i≤1/4. Choose
    η=g⁸, θ=τ=ω=g²⁰, κ=g⁴⁰, μ=g²⁰⁰, ε=μ κ⁴/θ.
Thus the residual metric term on the local patch, divided by ε, is bounded by a small O(θ) times the metric-coordinate norm. Put two variable sign sites per root:
    p_i^σ=(1+ε(x_i³+ση)/2) U(κ(x_i+σ τ)).
Choose b0≤min(m,t) target shared lines V_j=μ q_j, q_j=j/(4m), j=0,...,b0−1. At bottom add a sign pair for each desired line level 4q_j, with radial factors 1+μ(−4q_j+ση)/2 and distinct angular arguments in [0,ω] in the bottom's rational chart, spaced at least ω/[4(b0+1)]. Points from either patch may also be given sign clusters with extra tiny angular shifts as in previous constructions. All actual rational stock points are strictly exposed: radial perturbations are O(μ), much smaller than the squared minimum angular gap (κτ)², and equal within clusters.

Uniform model estimates, with e=10⁴g²⁰, are
    |F(p_i^σ)/ε − [x_i³+ση+y0+y1 x_i+y2 x_i²]|
       ≤ e(1+||y||∞+|z|),                                      (1)
    |F(bottom_(j,σ))/μ − [−4q_j+ση+8z]|
       ≤ e(1+||y||∞+|z|).                                      (2)
Indeed the local free features approximate x_i and x_i² with error O(κ²+τ+ε/κ²), while A=O(κ⁴)+O(ε) and μ/ε=θ/κ⁴. At bottom the free-feature contributions after dividing by μ are O(κ²/θ), and the metric coefficient changes by O(ω+μ). Radial errors are O(ε) or O(μ). The large separation of fixed powers gives the bounds for actual points including the tiny cluster shifts.

For a selected triple I use y=y^I coefficients of W_I(x)=Π_{i∈I}(x−x_i). We must impose the actual center line V_j, not merely a linear score coefficient. The exact physical center vertical coordinate is −m/[2(1+h)], so solve the linear equation in h:
    h=(4V_j−ε y2^I/κ²)/(8−4V_j).
This is positive and near zero for the chosen q_j≥0 and negative y2 values. The corresponding z=h/μ obeys 8z=4q_j+O(μ+κ²/θ), with the error tiny compared with η. The horizontal center is H=−l/[2(1−h)], and the actual squared radius after completing squares is
    M=1−c+l²/[4(1−h)]+m²/[4(1+h)]>0.
The estimates show the selected root pairs split minus-in plus-out, every other root pair obeys W_I's sign (≥g³ in magnitude), the bottom pair at level j splits, and other bottom pairs obey sign 4q_j−4q_l. All are strict actual ellipse traces with centers on the shared lines exactly, and the normalized metric values can be made arbitrarily close to the reference metric by the small common scales.

## Global candidate confinement and metric incompatibility

Any candidate satisfying one correctly signed representative from each selected variable sign cluster and selected anchor sign cluster obeys
    ||y−y^I||∞≤J[η+e(1+||y||∞+|z|)], J=6g^(-2)
by the variable Vandermonde inverse, and
    |z−q_j/2|≤[η+e(1+||y||∞+|z|)]/8.
The combined bound gives max of these two deviations ≤4Jη<g/100, because 3e<η and 2Je<1/2. This is global over the candidate's four affine coefficients.

Actual center relation now reads
    V/μ = [4z+ε y2/(2μκ²)]/[2(1+μ z)].
In the localized group this is within O(g/100+κ²/θ+μ) of q_j, strictly smaller than the separation of the stipulated lines. Hence on the prescribed line set the center must be exactly V_j. If two requests have different j, their feasible z (hence normalized metric h) bands are disjoint by q gaps. If they have the same j, then identical metric h and the same physical center height V_j force identical y2 by the exact equation h=(4V_j−ε y2/κ²)/(8−4V_j). But the triple-root y2 centers are pairwise separated by ≥g, and their bands are disjoint. Thus neither changing horizontal center nor changing free radius allows a sampled metric to realize two distinct requests. This conclusion depends on the same prescribed line set for replacement witnesses, as stated.

There are b0 binom(m,3) incompatible normalized metric requests on O(m+b0) actual sites. Choosing m proportional to n and b0≈min(t,m) proves Ω(n³ min(t,n)). An arbitrarily narrow coaxial metric interval is accommodated by a common fixed diagonal coordinate scaling to its reference value; the center lines remain horizontal. A cap M on available normalized metrics is attained by selecting any M of the incompatible witness metrics (or all if fewer) and making that the prescribed source inventory, with arbitrary radius. Their actual target witnesses remain available. This proves the worst-case capped lower, not a per-every-inventory lower.

## Rotated lower obtained directly from the joint actual-shape product construction

Use the rational rotated product-anchor construction in c4-rotated-shape-palette-joint-width-center-lines-theorem.md with a≈m grid levels z_h and b0≈min(t,m) grid center heights z_V, all with the same shared lines V_j=μ z_V,j. Each product target has binom(m,3) chosen local triples. That construction was written for actual-shape palette incompatibility, but the same global localization yields *stronger metric-only incompatibility when centers must remain on the prescribed lines*.

Indeed a candidate's normalized SPD metric is uniquely determined by h,k regardless of radius. Equal h implies equal z_h, hence equal target i. If equal h,k candidates had distinct V targets j, the relation k=u_h h+u_V V+εY2/(B_k κ²), u_V≠0, would force |ΔV|≤constant ε/κ²≪μΔ, contradicting the separated anchor bands. Thus j also agrees. Under the same prescribed line set, the global V target band forces V exactly to that line (band narrower than the gap); then identical h,k,V imply identical Y2 by the same affine relation. Distinct triple sums forbid this. No restriction on the candidate radius was used. Therefore all a b0 binom(m,3)=Ω(n⁴ min(t,n)) requests require different normalized metrics, even though scales may be chosen independently after each sample. As above one may restrict to any M of the actual distinct metrics to attain the capped worst bound. The existing rotated physical replay verifies every actual center height and raw metric score, as well as the underlying global coefficient errors.

## Heavy and approximate versions

In both constructions choose the three root windows used in previous cubic heavy proofs (two near rank m/4 and one near the end): all but O((1−α)m) variable bases are negative. Choose the line and additional metric-level catalog counts a,b0 within a sufficiently small α-dependent constant times m, so even all excluded anchor pairs do not destroy heaviness. This loses only an α-dependent factor in b0≈min(t,m) and a≈m. Balanced cluster multiplicities preserve the bound. For δ-approximation take m a sufficiently small constant times b=min(n,1/δ), distribute n sites evenly among the O(m) clusters, and ensure every sign cluster has >δn sites. Any approximating trace must match one representative per required sign cluster, so the same global localization and same-line metric contradiction hold. This gives the claimed approximate lower b³ min(t,b), or b⁴ min(t,b), including the capped inventory and fixed-heavy variants. Bounded parameter regimes give the constant baseline.

## Exact controls

The companion Fraction coaxial script verifies each actual variable/anchor uniform feature bound, every strictly exposed rational point, exact physical center line, metric and radius, and complete membership via both raw score and actual completed-square ellipse test. It gives 30 incompatible normalized-metric witnesses on 16 actual sites and three shared lines, and 70 on 18 actual sites and two shared lines, with 1,740 exact signs. The independently replayed rotated product construction supplies its separate metric lower geometry. The analytic global localization is what excludes reuse of a fixed normalized metric at another radius.
