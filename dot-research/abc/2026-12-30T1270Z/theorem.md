# Sharp co-axial actual-shape palette with both width and fixed center-line budgets

Fix a finite set of at most t horizontal or vertical center lines. Query ellipses are co-axial (axis-parallel) and may be translated with center on those lines. A shape sample fixes both actual semiaxes; its allowed translations use the same prescribed line set. The source shape family has Minkowski-summand width ≤w. On n sites the sharp worst complete actual-shape spectrum size is
    Θ(n² min{w,n} min{t,n}).
For fixed α-heavy traces the same order holds depending on α; for δ symmetric-difference approximation write b=min(n,1/δ), then the order is Θ(b² min{w,b} min{t,b}). Infinite w or t may be removed from the minima. The lower chooses a fixed horizontal line set and uses at most w fixed normalized metrics, each with its homothetic-scale chain. Replacement palette shapes may be arbitrary co-axial shapes but their centers still obey that same allowed line set. This is distinct from allowing the replacement to freely redesign the entire center-line set or remove the center restriction.

## New upper: only quadratic total traces on a single center line of a Minkowski ellipse chain

Fix a horizontal line at height h. For site (x_i,y_i), at shape axes (a,b), inclusion as center x varies is the interval with endpoints
    x_i ± W(a,b,d_i),       d_i=|y_i−h|,
    W(a,b,d)=a sqrt(1−d²/b²)
when b≥d; otherwise the interval is empty. Ignore zero-width intervals in strict tests.

For two comparable co-axial centered ellipses K≼L, the relative axes ratios a'/a and b'/b obey both (a'/a)²≥b'/b and (b'/b)²≥a'/a (the exact unit-disc-relative curvature criterion). In particular both axes nondecrease. Connect them by log-axis interpolation along rates A=log(a'/a)≥0, B=log(b'/b)≥0 with 2A≥B, 2B≥A. At any d<b set z=d²/b². Along that interpolation,
    ∂W/∂s = a[A+(B−A)z]/sqrt(1−z),
    ∂(∂W/∂s)/∂z = a[B−A/2−(B−A)z/2]/(1−z)^(3/2) ≥0,
since the numerator endpoints are B−A/2≥0 and B/2≥0. Thus for any pair of distances with d_i≤d_j, whenever both intervals exist, W_j−W_i is nondecreasing along the shape progression (integrate the derivative or take the endpoint limit at birth). Each halfwidth itself also nondecreases. Consequently same-side endpoint differences of any two site intervals are monotone while both intervals exist, and opposite-side differences are monotone by the width sum. There can be at most one order swap of each pair of labeled endpoints from the time both are born.

For any finite list of sampled shapes along a chain, all sites have at most one birth in this line's interval collection. Choose witnesses for all relevant traces (finite), and make them strict if necessary by a common tiny dilation or shrinkage of every shape about its own center for closed/open conventions respectively; this preserves summand comparisons and the center lines. Tiny generic point perturbations preserve the finite strict signs and eliminate ties of endpoint positions and exact zero-width births at the sampled shapes (with finitely many constraints). In a stable active-set segment, the endpoint permutations between successive sampled shapes can be transformed by adjacent swaps counted by their inversions; the preceding pair monotonicity gives O(n²) such swaps over the entire chain. Each adjacent swap can change at most one of the center-sweep prefix traces, namely the interval between the swapped endpoints. A birth step may create at most 2n+1 new traces, and there are at most n such steps. Starting with at most 2n+1 traces at the first shape, the entire line therefore realizes O(n²) distinct traces. The bound applies to arbitrary chains by the finite witness reduction. Vertical lines follow by exchanging a,b.

For t lines each chain has O(t n²) traces; independently the general planar chain VC≤3 theorem gives O(n³). Sum over ≤w chains. Without a width bound, ellipses with centers on a fixed line are governed by three affine score coefficients, e.g. for horizontal y=h the score x²+ρ(y−h)²+A x+C; hence O(n³) traces on one line, O(t n³) in total, and the general coaxial bound is O(n⁴). Combining:
    π(n) = O(min{w t n²,w n³,t n³,n⁴})
         = O(n² min(w,n) min(t,n)).
This hereditary trace bound and VC≤4 yield the approximate bound via standard unit-distance packing (see c4-affine-law-cubic-palette-theorem.md). Restricting to heavy traces does not change either upper. Selecting one actual allowed shape per chosen trace completes the palette upper.

## Product lower: distinct metric values and shared center lines, with two free-root variables

Use normalized score
    F(p)=||p||²−1+h(p_y²−p_x²)+l p_x+m p_y+c,
with Q=diag(1−h,1+h). Work on a small rational unit-circle patch near the top (0,1), with U(t)=(2t/(1+t²),(1−t²)/(1+t²)). The three-variable score after fixing vertical center consists of h and the two remaining free local coefficients; to combine several center lines we keep four global unknowns z,v,Y=(Y0,Y1) via
    h=μ z, m=μ v, l=ε Y1/(2κ), c=−μ(z+v)+ε Y0,
    μ=ε/κ².
This is an affine invertible map. Then
    F(p)=||p||²−1+μ z(p_y²−p_x²−1)+μ v(p_y−1)
                           + ε[Y0+Y1 p_x/(2κ)].
At top-patch t=κ x the first two metric/vertical-linear features divided by κ² tend to −8x² and −2x². Thus a monic quadratic radial height leads to a two-root local score
    L(z,v) x²+Y1 x+Y0,     L(z,v)=1−8z−2v.
At the bottom normal (0,−1) the μ-scaled metric features are (0,−2), and at the right normal (1,0) they are (−2,−1).

Take integer m sufficiently large, A=m²+1,L0=4(A+m), x_i=(A+i)/L0 for i=1,...,m, g=1/L0². Then x_i≤1/4, all pair products x_i x_j of distinct roots are separated by ≥g: if (A+i)(A+j)=(A+k)(A+l), the sum difference times A equals a product difference of magnitude <A, forcing equal sums and products and hence identical unordered pairs. Point gaps are ≥1/L0≥g.

Use
    η=g⁸, τ=ω=g²⁰, κ=g⁴⁰, μ=g²⁰⁰, ε=μκ²=g²⁸⁰.
Variable root copies:
    p_i^σ=(1+ε(x_i²+ση)/2) U(κ(x_i+σ τ)), σ=−1,+1.

Choose integers a≤m, b≤m to be the number of desired distinct metrics and distinct horizontal center lines. Let Δ=1/(100m), z_i=iΔ (i=0,...,a−1), q_j=jΔ (j=0,...,b−1). The actual prescribed horizontal center lines are y_center=μ q_j, common to all metrics. For the metric z_i and line q_j the exact vertical linear parameter is
    v_(i,j)=−2(1+μ z_i)q_j,
because y_center=−m/[2(1+h)]. It lies very close to v0_j=−2q_j, and all leading L(z_i,v_(i,j)) are between 0.9 and 2.

Use two distant anchor patches near bottom and right normals. At the bottom encode the b levels ZA_j=4q_j, j=0,...,b−1. At right encode the a+b−1 levels ZB_d=2dΔ, d=−(a−1),...,b−1. At each level Z place a sign pair on rational unit-circle directions within angle-chart arguments [0,ω], separated by at least ω/[4(a+b+1)], with radial factor
    1+μ(−Z+ση)/2.
For a chosen metric i and line j, the selected bottom anchor level is ZA_j and the right level is ZB_(j−i)=2(q_j−z_i). The small exact center normalization correction v_(i,j)+2q_j=−2μ z_i q_j contributes O(μ), negligible. The shared difference grid matters: the right anchor catalog has O(a+b) entries rather than ab.

All these sites are actual rational and strictly exposed. For distinct angular clusters the minimum gap is on the order of κτ, whose squared angular support loss dominates the maximum radial perturbation μ; same-cluster equal radial factor is strictly exposed. Extra distinct sites may be clustered at the same radial factor within one quarter of each pair's angular gap. The three patches are separated by constant angles. Every number uses O(log m+log cluster count) bits by the polynomial powers.

## Global score and localization estimates

Let e=10⁴ g²⁰. At variable p_i^σ the exact uniform score model, over arbitrary real candidate z,v,Y, has error
    |F(p_i^σ)/ε − [L(z,v)x_i²+Y1 x_i+Y0+ση]|
                ≤ e(1+|z|+|v|+||Y||∞).
Indeed on the tiny patch p_x/(2κ)=x_i+O(τ+κ²+ε), and the two metric features divided by κ² are −8x_i² and −2x_i² up to O(τ+κ²+ε/κ²), by direct substitution of U and radial factors. The radial score error is O(ε). At anchor types, after division by μ, the analogous uniform errors from
    −Z+ση−2v      (bottom),
    −Z+ση−2z−v   (right)
are bounded by the same e times the same coefficient norm: perturbing the anchor direction and radius incurs O(ω+μ), and the free coefficients after scaling by ε/μ have feature magnitudes O(κ). These estimates include small cluster offsets.

For any chosen two distinct variable bases I={u,v} (here x_u,x_v denote their root coordinates, not the center parameter v), chosen metric i and center line j, set the physical metric and vertical parameter exactly to z_i,v_(i,j), and choose
    Y0=L(z_i,v_(i,j)) x_u x_v,
    Y1=−L(z_i,v_(i,j))(x_u+x_v).
The selected variable pairs give strict minus-in plus-out; all other variable pairs follow the sign of L(t−x_u)(t−x_v), whose magnitude at an unselected base exceeds 0.9g by the point gaps. The selected two anchor pairs split similarly, other anchor levels have uniform sign (their gaps ≥2Δ dominate all errors and the O(μ) correction). Thus the actual ellipse with positive radius realizes a full requested trace, at precisely the prescribed common center line y_center=μ q_j. All sign margins are strictly inverse-polynomial.

For an arbitrary candidate fulfilling one matching sign in each selected variable/anchor sign cluster, the two anchor bands imply
    |v+2q_j|≤E/2, |z−z_i|≤3E/4,
where E=η+e(1+|z|+|v|+||Y||∞). Hence L(z,v) differs from the intended L(z_i,−2q_j) by at most 7E. At the two variable roots the score bands bound the two affine residual equations for (Y0,Y1) relative to coefficients Y^* using that intended L by at most 2E. The inverse two-by-two Vandermonde infinity norm is ≤3/g. Combining the block bounds with J=20/g shows
    D=max{|z−z_i|,|v+2q_j|,||Y−Y^*||∞}
       ≤J[η+e(4+3D)]≤4Jη<g/100.
This is global over all candidate scores. The intended values have magnitudes below one. No candidate was assumed to stay near the original patch's metric.

## Actual shape incompatibility under the fixed line set

An actual shape is determined by h=μ z and the squared radius M in normalized metric,
    M=1+μ(z+v)−εY0 + l²/[4(1−h)]+m²/[4(1+h)].
If a sampled shape realizes two requests, identical h forces identical z, and the disjoint metric-target bands then force the same target i.

If the requests have distinct target line j, their allowed actual v values lie in separated bands centered at −2q_j, with gap at least Δ. In the radius formula the μΔ separation dominates 4ε and the O(μ²+ε²/κ²) linear-center correction, because ε/μ=κ² and μ≪Δ. Their squared radii cannot agree even before fixing exact candidate lines.

If they have the same target j, any allowed candidate center is on one of the prescribed common horizontal lines μ q_l. Its vertical coefficient therefore has exactly v=−2(1+μ z) q_l. The global band of radius <g/100 at −2q_j separates all those possibilities, forcing l=j. Thus for the same metric and target line the candidate v is identical exactly. Distinct target root pairs within that (i,j) now have intended Y0 values separated by at least 0.9g (distinct products and leading L>0.9), and their candidate Y0 bands differ by more than g/2. With z,v identical, the radius difference leading term ε|ΔY0|>εg/2 dominates the only variable squared-center correction from l, of size O(ε²/κ²)=O(με)≪εg. Again same shape is impossible. This last use of the prescribed center lines is essential; if replacement centers were unconstrained on arbitrary extra lines, this is not a proof of the same lower order.

Thus all a b binom(m,2) requested traces require different actual shapes. The source shapes are the witnesses (or all positive radii at the a metrics), partitioned into a homothetic chains. There are exactly b shared horizontal center lines, not a×b. On O(m+a+b) sites, choose m proportional to n and a≤min(w,m), b≤min(t,m), proving the joint lower.

For fixed α-heavy traces choose the two root windows near the low and high ends respectively, each of width floor((1−α)m/100). Then the monic quadratic is negative between the roots, including nearly all variable base pairs; choose anchor budgets a,b≤(1−α)m/100 (at least one for large m) so even all excluded anchor pairs cannot spoil heaviness. This retains Ω_α(m² min(w,m) min(t,m)) requests, including balanced cluster multiplicities. For δ-approximation take m a sufficiently small constant times min(n,1/δ), distribute n sites equally among ≤8m clusters, and each cluster has more than δn sites. A candidate approximating a target must agree with one representative of each selected sign cluster, so the same global localization and exact conditional-radius disjointness apply. This gives the asserted approximate lower including heavy traces. Bounded parameter regimes use the constant baseline.

## Exact independent replay

The Fraction script constructs the real top-patch variable sites and both bottom/right anchor catalogs, checks strict exposure and coefficientwise global score errors, computes all actual metric, center and radius witnesses, verifies that their center heights lie on exactly the shared prescribed lines, and compares every physical quadratic score against its completed-square ellipse trace. The first stock has 26 actual sites, 3 fixed metric chains, 3 shared lines and 90 distinct trace/shape witnesses; the second has 30 sites, 2 chains, 4 shared lines and 120 witnesses. All 5,940 actual strict physical signs pass. The proof above, not mere observed witness uniqueness, establishes global target incompatibility.

Scope: co-axial ellipses and a fixed prescribed center-line set. The rotated case's single-line trace complexity and replacement palettes allowed to redesign their own line set remain distinct questions.
