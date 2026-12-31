# C1: One-soft-direction localization improves the Gevrey flat-ridge theorem to order σ<2

This strengthens packet 128 (order σ<3/2). The improvement is a genuinely query-dependent geometric localization, reducing the number of needed physical proxies from a two-dimensional square grid to a one-dimensional strip count. It does not increase the shatter growth of the small mismatch family. The latter is controlled using a different, fixed auxiliary map before any sample or query.

## 1. Theorem

Under the original hypotheses of 128 section 1, replace (1) there by the same Gevrey bounds on both genuine homogeneous principal curvature-sphere maps, but allow
\[
                               1<\sigma<2.                         \tag{1}
\]
Every fixed area-AC probability in this compact nonumbilic curvature-line chart again has \(h=h_{\rm iid}=0\) for unrestricted true balls, with the exact measure and directed eventual-prefix definitions of 128. Countable mixtures of such charts are permitted as before. This includes genuinely non-atomic flat-ridge mass (the example in 128 section 8 works for every order in (1), with the same Gevrey bump argument). No conclusion is drawn for umbilic parts, σ=2, arbitrary C∞ charts, or unrestricted critical finite stocks.

Use θ=σ−1∈(0,1), the dyadic q≤R<2q and h=c_0(\ln q)^{-θ}. The Gevrey Taylor estimate and density-flat ridge sets E_x,E_y from 128 are unchanged. We will now use only O(h^{-1}) actual proxy pieces per query, including the fixed-macro multiplicative constant.

## 2. A fixed smooth channel map for every horizontal strip

Work in direction x. Use a fixed finite rectangular macro grid of the original parameter chart, with small diameter chosen so that whenever an original normalized power has a certain positive transverse pure Hessian at a hit, it stays positive by a fixed amount throughout that macro. Such a choice is possible from the uniform C³ bound; this is the same near-stationary localization as 113. Later refine this finite grid to meet the fixed density-core diameter tolerance; its count can depend on that tolerance, never on q. Exclude a thin outer chart strip from good points; all relevant macros can be taken with their closures inside the larger chart.

Subdivide the horizontal interval of each macro into equal strips of widths between h/2 and h (using ceil(width/h), for q sufficiently large); their vertical interval J is the original fixed macro's entire vertical interval. For each strip choose the midpoint ξ of its horizontal interval, and, independently of the law/query/sample, set
\[
                           \phi_\xi(y)=\Phi_x(\xi,y).
\]
Let \(S_\xi(y,Z)=a_\xi(y)|Z|^2-2u_\xi(y)\cdot Z+v_\xi(y)\) be its genuine sphere/plane power. Construct the actual channel map \(W_\xi(x,y)\) by the two-equation IFT of 128 section 3, solving
\[
 S_\xi(y,Z)=\partial_y S_\xi(y,Z)=0,\qquad
 Z=X(x,y)+\alpha n(x,y)+\beta X_y(x,y).                              \tag{2}
\]
Here we use this construction on the **whole strip**, even away from the ridge. We do not assert exponentially small corrections on the whole strip.

Indeed at x=ξ the correction is exactly zero for every y, by the original curvature-sphere identities (6) of 128 at that slice. The (α,β) Jacobian has the same uniformly invertible diagonal entries as in that proof. The functions in (2), and all the required finite derivatives with respect to x,y,ξ, are bounded on a fixed compact neighborhood of these incidence slices. A quantitative IFT on a small fixed correction disk gives the smooth unique small branch for |x−ξ| less than one fixed positive constant, all relevant y including a fixed neighborhood of the macro vertical interval. To see the uniformity directly, the residual at zero tends uniformly to zero as |x−ξ|→0 by bounded first derivatives. On the disk and this neighborhood the inverse-base-Jacobian contraction has Lipschitz constant ≤1/2 by uniform continuity; then implicit differentiation gives all fixed-order derivative bounds uniformly. We therefore obtain uniform smoothness of \(W_\xi\) in all parameters, in particular C³ in x,y, on each full strip and a margin of several h horizontally. This does not rely on any flatness away from E_x.

The map at the central slice has exactly the original first derivatives, tangent plane and both principal curvatures. To verify the first derivatives, \(W_\xi(\xi,y)=X(\xi,y)\) gives the y derivative. At x=ξ, differentiate (2) at zero correction with respect to x. The two original residual x derivatives vanish: the first ambient gradient is −2n, the second is \(2(K_y-K_x)X_y\), both orthogonal to the original \(X_x\) at the slice. Hence the invertible Jacobian forces \(\alpha_x=\beta_x=0\), giving \(W_{\xi,x}=X_x\). The model normal is \(u_\xi-a_\xi W_\xi\), unit by the homogeneous discriminant. At the slice it equals n, its x derivative is −K_xX_x, and its y derivative is \(\partial_yu_\xi-(\partial_ya_\xi)X-a_\xi X_y=-K_yX_y\). Thus both principal curvatures and their corresponding directions agree exactly there, including the nonzero shape gap.

Uniform derivative bounds now show that on the thin strip the first derivatives of W_\xi approach those of X uniformly as h→0 (use matching at x=ξ and bounded second derivatives). Regularity and local injectivity hold there and nonumbilicity persists uniformly (shape gap at the slice and bounded third derivatives/positive metric). On a sufficiently small macro the original chart has a fixed tangent-plane projection with lower Lipschitz bound, so the C¹ perturbation also gives injectivity on this convex strip if needed. The model is an exact channel along x, as seen by differentiating its unit normal along the constant-y characteristic leaf. It is not necessarily an orthogonal parametrization on the whole strip. We will orthogonalize only in a small, query-selected neighborhood, not change this fixed map globally.

Define the fixed piecewise map \(W_x^q\) by these maps on the finitely many macros and their disjointly assigned strips, and similarly \(W_y^q\). Both are Borel, chosen before the sample/query; half-open assignment of macro/strip boundaries is sufficient. There are
\[
                          O(h^{-1})=O((\ln q)^\theta)               \tag{3}
\]
maps per direction, since macro count and dimensions are fixed. For every strip, every normalized actual power F restricted to \(W_\xi\) has at each point either a first coordinate derivative or a pure second coordinate derivative of absolute value≥c>0 uniformly for h small. At x=ξ this follows from the exact principal tangent/shape match and nonumbilicity by the normalized near-stationary algebra of 128 section 4; the second derivative formula includes bounded tangential acceleration terms multiplied by the gradient, so equality of all second chart derivatives is not required. Bounded derivatives and thin horizontal width preserve a reduced bound. More explicitly, partition the fixed vertical macro interval into a bounded number of short segments (length below a fixed small constant based on the derivative Lipschitz bounds). At the point (ξ,midpoint) of each segment select a first or pure second derivative of magnitude≥c. It has fixed sign and magnitude≥c/2 on the corresponding entire substrip for all sufficiently small h. Therefore the one-variable derivative argument of 128 bounds its true normalized power slab area by C√ε on each strip for a slab of half-width ε. The constants are independent of q, even if the derivative is selected differently per query.

For a fixed bounded-density good core G, the sets
\[
             \{p\in G:\ |F(W_i^q(p))|\le C_1 q^{-B}\},\quad i=x,y,   \tag{4}
\]
restricted to the chosen strip domains, have mass ≤q^{-8} for q large and B=24, say, by (3) and the slab bound. Choose C_1 large fixed as needed below. Their trace growth is at most \((m+1)^v\) for an absolute v, as they are intersections of two affine halfspaces on the same four-dimensional lift of the fixed maps, with fixed Borel masks. Thus the many-ghost argument (11) of 128 applies verbatim to (4), uniformly almost surely on the original sample for all q dyadic, k≥κ ln N, R≥a sufficiently large constant. With any fixed η>0 they contain at most η k actual good labels per direction. For measure their mass is o(1/R). This argument does not apply a shatter bound to query-selected channel charts.

## 3. The entire missed ball trace in an active strip lives in a short transverse band

Choose the original isotropic grid anchors and good density core exactly as in 128 section 5. The latter includes only points whose chosen horizontal derivative, in either direction, is either bounded away from zero by a fixed small constant or is in the corresponding all-order flat E_i; only arbitrarily small mass is discarded. At any good nonexceptional hit p of a ball missed by these purchases, the original normalized chart power \(f(x,y)=F(X(x,y))\) satisfies
\[
 |\nabla f(p)|\le C h_0,\quad f(p)\ge-C h_0^2,\quad
           h_0=e R^{-1/2},                                          \tag{5}
\]
and one of the two pure Hessian entries is bounded positively away from zero. The depth part of (5) is 128 equation (12), justified by the original occupied grid cell. Suppose y is the selected positive transverse direction, so in the assigned original macro \(f_{yy}\ge\lambda>0\) uniformly. If the horizontal self derivative of K_x at p is nonzero, use the fixed ridge-free macro proxy of 113 as in 128. Otherwise p lies in E_x, and its assigned horizontal strip I of width between h/2 and h is declared active in the flat-x case.

Fix any one such good p in a given active strip/macro (query-dependent). We claim **every actual original hit in that entire strip/macro** lies in
\[
                   I\times J_p,\qquad
          J_p=J\cap[p_y-Ah,p_y+Ah],                                \tag{6}
\]
with a fixed A large enough, independent of R,q or the query. For any x∈I, Taylor in x at p and (5) give
\[
 f(x,p_y)\ge-C(h_0^2+h_0h+h^2)\ge-C' h^2,\quad
 |f_y(x,p_y)|\le C(h_0+h)\le C' h
\]
for sufficiently large q, since h_0≪h. Along y within J the positive Hessian gives
\[
           f(x,y)\ge -C'h^2-C'h|y-p_y|+(\lambda/2)|y-p_y|^2.
\]
This is strictly positive for |y-p_y|≥Ah with fixed sufficiently large A, proving (6) including closed ball traces. Since J has fixed positive height, on large q the clipped band J_p has height between Ah and 2Ah; even when p lies near the macro top/bottom one full side remains. All original hits in that strip are therefore covered by a single small rectangular neighborhood. This is the decisive reduction to a one-dimensional strip count. It uses a positive transverse second derivative and the actual depth anchor, not a heuristic near-focal width or stationarity of an arbitrary strip.

## 4. Query-selected local channel coordinates, true inner traces, and fixed-map error control

On the rectangle in (6) use the **same** section φ_\xi(y) and fixed model W_\xi from section 2. Because the selected p∈E_x and |x−ξ|≤h, every point of (6) and a fixed-factor enlarged neighborhood of it lies at distance at most C_A h from p. At p all positive x derivatives of Φ_x vanish. The Taylor comparison of 128 section 2, now with the same fixed slice ξ rather than p_x, gives
\[
        \|\Phi_x(x,y)-\Phi_x(\xi,y)\|_{C^{m_0}}\le q^{-B}             \tag{7}
\]
on this neighborhood, choosing c_0 in h sufficiently small in terms of A as well. Both evaluations have the same y; the pure-y Taylor terms about p cancel and the mixed x terms vanish. This does not assert (7) outside this local band on the whole strip.

By implicit uniqueness, the small correction branch of (2) under (7) is the very same W_\xi as constructed globally on the strip. The fixed-order implicit differentiation induction of 128 gives C^m correction O(q^{-B}) here. In particular its metric cross-entry and fixed-order derivatives are that small in this neighborhood. Orthogonalize this model **only on the local band** via (7) of 128, with initial y=p_y and enough margin in both axes. Since |y−p_y|≤Ah, the x drift is O(h q^{-B}) and higher fixed-order derivatives of the coordinate perturbation are O(q^{-B}). Denote the resulting exact curvature-line channel chart, evaluated at the unaltered original parameter axes, by \(Y_{p,\xi}(x,y)\). It satisfies
\[
                \|Y_{p,\xi}-X\|_{C^3(I\times J_p)}
                  +\|Y_{p,\xi}-W_\xi\|_{C^0(I\times J_p)}
                      \le C q^{-B}.                                \tag{8}
\]
Both terms are uniform, the second directly from the small coordinate drift and the fixed map's bounded derivative. The first includes the curvature-line reorientation effect, not merely closeness of embedded sets. Constants depend on the original chart, fixed macro/density selections and A, not q,p or F.

Choose ε_q=C_2q^{-B} with C_2 large so the normalized true power error in (8), both relative to X and to W_\xi, is at most ε_q/4. The true shifted reference trace
\[
                   F(Y_{p,\xi}(x,y))+\epsilon_q<0                  \tag{9}
\]
on (6) is genuinely inside the actual original ball at every original parameter point. If an actual hit there is not in (9), \(F(X)\le0\) and the two comparison inequalities imply \(|F(W_\xi)|\le 2\epsilon_q\), lying in the **fixed-map** slab (4) with a larger constant C_1. Thus for every original good hit assigned to this strip, it either lies in an actual reference trace or its loss is charged to a fixed-q, fixed-map physical slab. There is no need to union bound any query-selected model family. Boundary assignment can be made half-open for the classification; each actual hit uses its own assigned macro/strip. The auxiliary charts extend past the chosen closed rectangles, so inner/outer proxies and degenerate rows remain legitimate at their endpoints.

The shifted power (9) has uniformly positive transverse Hessian throughout (6) by (8) and the original macro's positive Hessian. Its depth throughout (6) is ≤C h², by (5), Taylor about p over a rectangle of diameter O_A(h), and its positive safety shift relative to the original power. The chart is a genuine channel in direction x, with uniformly bounded geometry and metric lower bound. Apply the exact channel proxy 114 as in 128 section 5. Its clipping count, relative Markov and piece area ratio are uniform over this family. The endpoint TV bound C D_*/P_* relative to width \(W\asymp\min(|J_p|,D_*/P_*)\) is also uniform: if D_*/P_*≤|J_p| use the width directly; otherwise \(D_*/P_*\le\sqrt{D_*}\le C h\le C'|J_p|\), by (6). This is exactly the shrinking-rectangle depth mechanism of 128, now with fixed-factor band height. Hence each active strip/macro contributes only a uniformly bounded number (depending on the fixed accuracy ζ) of true inner axis rectangles and outer error rectangles, covering the actual model trace, including degenerate boundary rows.

Together with the bounded number of fixed ridge-free proxies, (3) shows that at most
\[
                           L_q=O_{\zeta,\epsilon}(1+h^{-1})         \tag{10}
\]
such rectangles occur for any query. Each direction's active bands lie in their assigned original strips/macros, so the piece multiplicity is bounded independently of q. The rectangles are evaluated on the common original parameter axes, and all inner pieces are actual subsets of the original ball. The local channel maps may be chosen separately after seeing p in each strip, allowed by the geometric proxy transfer 73.

## 5. Transfer and improved exponent

The rest of 128 section 6 applies with J_q replaced by the smaller count (10). We spell out the quantities that could change with q.

Use the fixed original-coordinate density differentiation good core and the same original anchors, bad-core net and occupancy exception net. The relative area lower bound of each actual reference piece inside its bounding rectangle is uniform (section 4), so shrink the fixed macros only after these constants and the good-density tolerance are selected, exactly as in 73. If such a piece has a good point, its original parameter area is bounded by a fixed multiple of its original ball mass. Sum over all pieces by bounded overlap, independently of L_q. All lost good labels at the mismatch stage, in both directions, are ≤2η k almost surely eventually for k≥κ ln N and R sufficiently large by the fixed-map (4) and the many-ghost argument of 128; deterministic mass loss is o(1/R).

The outer error count using actual rectangle occupancy 73 is therefore bounded by
\[
              C u\zeta N\mu(B)+C_{\zeta,\epsilon} L_q\ln\ln(4+N).
\]
Choose fixed ζ small using the usual original-ball \(\mu(B)\le A_\kappa n_B/N\). The second term is o(k) uniformly for k≥κ ln N since L_q=O((\ln q)^\theta), q≤N and θ<1. After bad purchases, anchors, mismatch and these errors, a fixed positive fraction of the heavy count lies in at most L_q actual inner rectangles. A single original-coordinate rectangle strong net at the corresponding ceiling threshold k/(C L_q) costs
\[
             O(R L_q[1+\ln\ln(4+R L_q)])
                         =o(R\ln(2+R)),                            \tag{11}
\]
again because θ<1. For measure the same density-differentiation bound on outer error mass and actual rectangle net give (11). The bad mass term is O(ε Rln(2+R)); send ε↓0. In iid small k<κ ln N use τ_k≤N as in 128, send countable κ↓0, and use the probability-one uniform prefix events for the two fixed slab maps and original rectangle occupancy. This yields the directed h=h_iid=0 assertion with no hidden fixed relation between R and N.

The novelty over 128 is exactly the all-trace transverse localization (6) and the separation of **globally fixed strip maps for mismatch counting** from **locally query-selected orthogonal model charts for actual proxies**. The improvement does not result from declaring a query-dependent family to have fixed VC dimension. Since a whole narrow strip may have widely differing ridge data along y, it would be false to infer the globally exponentially tiny approximation (7); only its bounded-height band around a flat unhit point enjoys this estimate. The fixed strip map is used globally only for physical slab mass nonflatness and the small mismatch trace complexity.

The theorem leaves σ≥2 open by this argument. In particular the numerical threshold is a proxy counting limit, not a proposed scientific phase transition in Gevrey classes. Fixed area laws below that order with non-atomic flat focal parameters provide strong new zero-log cases, independent of the conditional-atomic mass bound, and are compatible with the two-soft-direction conjecture.

## 6. Independent physical controls

The native replay checks a true parabolic cylinder and an independently rationally parametrized genuine osculating circular cylinder at its central slice: the two exact sphere/derivative equations, normal/shape match and nonflat normalized powers. This explicit rational coordinate control is of the osculating carrier and does not purport to implement the general implicit normal-projection chart. The model differs from the original away from the central slice. The all-trace transverse localization inequality is checked with actual positive-Hessian powers on physical parabolic and circular cylinder charts, in both transverse directions, including actual hits and bands clipped by macro boundaries. The fixed-map-to-local orthogonal-model shift and original hit implications are also checked in rational near-circular strips, using tiny constant angular reparametrizations of the exact cylinder and actual flat finite-jet radial perturbations. These support the exact physical formulas but do not replace the analytic Gevrey, IFT, and measure-net proof above.
