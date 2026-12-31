# Physical singular-concentration instability of globally optimal shared palette supplies

## Main theorem

There exists ONE fixed C-infinity strictly positively curved planar oval Gamma, with exactly two genuine positive-arclength conic atoms C_1,C_2 belonging to DISTINCT ellipse pencil groups, and a family of iid probability laws mu_delta on it, each arclength-comparable, for small positive delta, such that the following is true for the exact full physical C4 pressure LP.

Let X be the fixed compact joint shape-index graph of these two conics; it is the same for every law in the family. Let L_delta be the exact full physical leading palette coefficient under mu_delta, and let nu_delta be ANY feasible shape supply measure with

    nu_delta(X) <= L_delta + o(1)       as delta->0.

Then there is a regular rank-one normalized physical shape Q0 and its unique graph point x0 in X such that

    L_delta -> c0 := (5/3) c_* (1/2)^(6/5) >0 ,
    nu_delta -> c0 delta_(x0) weakly.                        (1)

More quantitatively, for some fixed C independent of delta, every such near-optimal supply has mass at least c0-o(1) in the physical trace-plane ball |Q-Q0|<=C delta. Thus almost all its positive leading mass is FORCED into a shrinking O(delta) physical neighborhood of a rank-one matrix. In particular if a near-optimal supply is area-AC, its density has

    ||density||_infinity >= Omega(delta^(-2)),
    ||density||_p >= Omega_p(delta^(-2(1-1/p))) for every p>1,             (2)

where a possibly infinite norm satisfies the same bound.

This is a genuine physical shape concentration instability on one fixed smooth oval. It is not an abstract arbitrary marginal transport example. It also does NOT give a single fixed law whose optimal shared measure MUST be singular, or refute exact AC attainment for a fixed physical law. The laws mu_delta become increasingly concentrated on two tiny conic patches (their arclength-comparability constants are not required to stay uniform). For every fixed delta the previous exact LP theorem still provides arbitrarily near-optimal AC regular-SPD feasible measures. Here we prove there can be no uniform quantitative density regularity or distance-from-PSD-boundary bound across such a family of physical laws, even on this one fixed oval and with only two one-sign ellipse groups.

## 1. Construct one oval with two distinct ellipse atoms at antipodal tangent normals

Take the original ellipse C1 with physical parametrization z=A1(cos theta,sin theta), A1=diag(2,1). Let C2 be its rotation by a small fixed angle omega with sin(2omega) nonzero, A2=R_omega A1. Use their support functions h1(phi)=|A1^T n(phi)| and h2(phi)=|A2^T n(phi)|, where n=(cos phi,sin phi) and t is its positively rotated tangent. Each is positive analytic periodic, and h_i+h_i''>0 uniformly. The latter is the usual positive curvature-radius support representation. Their C² distance can be made arbitrarily small by choosing omega small.

Choose a fixed smooth periodic cutoff chi(phi), equal one on a short normal-angle neighborhood of phi=0, equal zero off a slightly larger neighborhood not containing phi=pi, with its two open transition parts real analytic, strictly between zero and one, and flat to the constant values at endpoints. For example use standard smooth flat exponentials in each transition. Define

    h(phi)=(1-chi(phi)) h1(phi)+chi(phi) h2(phi).

For sufficiently small fixed omega, h+h''>0 uniformly, by the positive lower bound for h1+h1'' and the fixed cutoff's bounded derivatives. It is positive as well. Its support-parameter curve

    Gamma(phi)= h(phi)n(phi)+h'(phi)t(phi)

has derivative (h+h'')t, positive curvature radius everywhere, gives a single smooth embedded closed strictly convex oval with outward support normal n(phi). This follows directly because the support inequality at any phi0 holds: along any forward arc of length <=pi the displacement projected onto n(phi0) is the integral of -(h+h'') sin(phi-phi0), strictly negative away phi0; for backward arcs of length <=pi the same holds with reversed limits. Thus each tangent is a strict supporting line; the positively rotating normal and periodic closed parametrization give the claimed oval. On the cutoff plateau gamma equals the corresponding C2 arc, and off the cutoff support equals C1. In particular it has a C1 patch around normal -x (phi=pi) and a C2 patch around normal +x (phi=0), antipodal normals even though the ellipses themselves are rotated differently. Anchors are their respective support points.

There are exactly two positive-arclength conic atoms. On the analytic interiors of the two transition arcs, the support/curve parametrizations are real analytic and have flat all-order agreement with C1 at the outer transition endpoints. If a nonzero defining quadratic vanished on a positive-arclength subset of such a transition interior, analyticity would make its restriction there identically zero. Its limiting jets at the outer endpoint would then force the same quadratic's restriction to the original analytic C1 parameterization to vanish to all orders, hence identically. A nonzero polynomial of degree at most two vanishing on a nondegenerate ellipse is its defining polynomial up to scale (as shown by the Fourier coefficient comparison of the affine-circle parametrization). Thus the transition arc would have to lie on C1. But on an entire nonempty transition segment where h2-h1 is nonzero (analytic distinct support functions cannot agree on any open interval), h differs from h1 since chi>0; the transition cannot be an arc of C1 with those support normals. More explicitly, every point of a smooth arc contained in C1 has that ellipse's tangent and curvature normal side, so its positive-curvature support normal equals C1's outward normal, forcing its support value to be h1(phi) at its normal parameter. This is impossible where h differs. Hence no transition contributes a new positive-mass conic. On any exact C1 or C2 arc, a different nondegenerate conic cannot have positive arclength intersection (the same polynomial identity argument); isolated endpoints/intersections have zero measure. Because the partition into exact-ellipse and analytic-transition pieces is finite, there are exactly the two positive-arclength conics C1,C2. They are distinct nonhomothetic ellipses since omega chosen nonzero with sin(2omega) nonzero and A1 nonround. Hence they belong to two distinct common-pencil groups.

From now on Gamma and both conics including their parameter charts are fixed. All delta-dependent quantities below affect only origin density laws, not the curve geometry or X.

## 2. Two independent pencil indices at a common rank-one boundary point

Work in the physical trace-one symmetric matrix plane. Let

    Q0 = e1 e1^T = diag(1,0),

a rank-one boundary point of the PSD shape disk. It is regular for both ellipse scalar indices I_i, which use the doubled larger-axis angle of T_i=A_i^T Q A_i in canonical angular turns modulo one. At Q0 each T_i is the nonzero rank-one form on vector A_i^T e1, with simple larger eigenvalue. Thus the index maps extend smoothly in a neighborhood of Q0 in the whole affine trace plane (use local angular lifts; even nearby indefinite Q retains the simple larger eigen-axis). The two ellipse projective pencil centers are the normalized positive definite forms proportional to (A_i A_i^T)^(-1). The first is diagonal, not Q0. The second has nonzero off-diagonal entry because it is its nonround rotation by omega with sin(2omega)≠0. Hence the projective connecting line of the two centers does NOT pass through Q0: both Q0 and the first center lie on the zero-off-diagonal affine line, but the second center does not. The exact projective-pencil transversality theorem therefore shows the two index differentials are independent at Q0, and the joint map

    F(Q)=(I_1(Q),I_2(Q))

in fixed local real angular lifts is a smooth local diffeomorphism around Q0, even at this PSD boundary point. Fix once and for all small coordinate neighborhoods supporting a smooth inverse, with a finite local Lipschitz constant for that inverse on a smaller closed product-neighborhood of F(Q0).

If e_i(p_i0) is the canonical circle-turn parameter of the respective anchor with outward normal ±e1, it maximizes that normal's linear functional over its ellipse. In the canonical unit circle the selected point is therefore ±A_i^T e1/|A_i^T e1|, by direct linear maximization. Squaring the angular direction eliminates the normal sign, so

    s_i0 := I_i(Q0) = 2 p_i0   (mod 1).

Choose the local sum and origin lifts consistently near these anchors (for the minus normal, p_i0 may differ by half a turn but doubling agrees modulo one).

For small delta>0 put

    Q_delta=(1-delta) Q0 + delta I/2
             = diag(1-delta/2,delta/2),

strictly SPD and O(delta) from the boundary point Q0. Let s_i_delta=I_i(Q_delta) in the chosen local lift, and choose p_i_delta near p_i0 with 2 p_i_delta=s_i_delta in that corresponding lift modulo the fixed integer offset. Each p_i_delta stays in its fixed conic anchor patch and tends to p_i0. Fix a sufficiently small constant kappa>0 independent of delta; put t_delta=kappa delta. Let K_i_delta be the open canonical parameter arc of total length t_delta centered at p_i_delta. Its closure is inside the fixed exact conic patch for small delta. Its pair-sum index support J_i_delta is the closed interval of length 2 t_delta centered at s_i_delta in the local scalar lift, interpreted as a proper circular arc.

For every (s1,s2) in J_1_delta×J_2_delta, the fixed local inverse of F gives a shape Q(s1,s2) within C t_delta of Q_delta. Choose kappa so this bound in operator norm is <delta/4; Q_delta has least eigenvalue delta/2, so all these shapes are SPD, with eigenvalue >=delta/4. Their distance to Q0 is at most C' delta. The product rectangle can be used in its entirety, and no scalar matching or approximation of rank-one profile relations is assumed. This is the reason for moving the tiny anchor patch centers by the delta-dependent I_i(Q_delta)/2, instead of forcing an exact reciprocal/profile symmetry directly on the PSD boundary.

We also need a GLOBAL uniqueness statement for any shape whose two graph coordinates fall in these tiny arcs. For any graph point x in X, its matrix Q(x) and angular index s_i satisfy the continuous linear pencil equation

    v_(phi_i)^T A_i^T Q(x) A_i u_(phi_i)=0,
    phi_i is the larger-axis angle corresponding to s_i/2,

where u_phi=(cos phi,sin phi), v_phi its perpendicular. This identity holds for regular SPD by definition and passes to the compact graph closure even at singular lifts/round matrices. At the pair s_i0 the two linear constraints on the physical affine trace plane are independent by the above transverse-pencil differential calculation; their coefficient determinant remains nonzero for all nearby pairs. Thus these two exact equations have ONE affine trace-one matrix solution, which is the local inverse solution Q(s1,s2). Consequently EVERY compact joint graph point with both s_i in J_i_delta must have its physical Q within C' delta of Q0. This excludes hidden distant PSD/round singular lifts with those same two scalar coordinates. In the resulting fixed small neighborhood of Q0 both indices are regular and the graph lift is unique.

## 3. Uniform full-Gamma compatibility for all concentrated origins, even near coalescence

At each anchor, the true limiting double-contact polynomial of shape Q0 with both selected roots coalescing at p_i0 is a positive multiple of the square of the supporting tangent line normal to ±e1. Therefore its value is strictly positive on the actual Gamma except only at that anchor (strict convexity prevents any other supporting-line contact).

Choose for each anchor a fixed open curve neighborhood V_i wholly inside its exact conic plateau and containing a smaller open anchor patch; on the compact Gamma complement of V_i the anchor tangent-square has a fixed positive minimum. The true double-contact coefficient formulas on the exact index graph are continuous IN Q and selected origin angles, including when both contacts coalesce. Specifically in the canonical ellipse chart its restriction is

    4 Delta_i sin²((theta-p)/2) sin²((theta-q)/2),

in angular radians with doubled-index match, where Delta_i is the canonical anisotropy eigenvalue gap; lifted angles only affect signs before squaring. The first and zeroth harmonics uniquely determine its affine adjustment, continuously in all roots. At Q0 and p=q=p_i0 this is exactly the square of the supporting chord's limiting tangent, as above. These formulas were proved in the earlier true conic full-outside selector packets; here Q0 is regular and has strictly positive anisotropy Delta, so all nearby shapes do too. Thus for sufficiently small delta, uniformly for every Q=Q(s1,s2) in the product rectangle of §2 and every exact matched core origin pair p,q∈K_i_delta at s_i, its double-contact polynomial is strictly positive on the full actual Gamma complement of V_i by continuity of coefficients and its fixed positive outside margin.

INSIDE V_i the actual curve is exactly C_i, and the displayed square product is positive except at its selected contacts p,q, irrespective of how close distinct p and q are. At each of two distinct such contacts the arclength second derivative is strictly positive (one squared half-sine has a simple pre-squared zero, the other squared factor nonzero, and the canonical parameter is a smooth regular boundary coordinate). Thus every such matched core origin is geometrically strict on ENTIRE Gamma for every such Q. No uniform strictly positive second-derivative lower bound as p approaches q is claimed or required. At coalescence the polynomial restriction is quartic and still nonnegative; these origin coincidences have zero conditional intensity. The key here is that the actual curve near the anchors is an OPEN exact conic patch, making the square product control arbitrarily close pairs; a general C² fat-Cantor atom would not warrant such a uniform near-coalescent positive margin by a separated-contact argument alone.

This establishes the strong physical weak-compatibility product region needed for the continuous pressure construction below. We do not claim all original physical finite-stock guards lie in the concentrated arcs, or all pairs are core; those issues are already addressed by the exact general full LP theorem and the small omitted-mark pressure supply.

## 4. Concentrating the probability law but retaining fixed comparability for each delta

Let mu_0 be normalized arclength on the fixed oval. Set b_delta=t_delta^4 and m_delta=(1-b_delta)/2. Define a probability law

    mu_delta = m_delta × Uniform_parameter(K_1_delta)
             + m_delta × Uniform_parameter(K_2_delta)
             + b_delta mu_0.

The two uniform component measures are along their exact canonical angular arcs and normalized to one. Each fixed delta gives a law comparable to arclength: the positive background b_delta mu_0 gives a global lower density, and the two fixed smooth parameterizations on these compact arcs give a finite upper arclength density (of order t_delta^-1). No uniform comparability constants as delta->0 are presumed. Since distinct positive conic atoms intersect only in null points, the resulting exact retained atom density f_i in its own canonical angular turns on the whole circle is

    f_i(p)= (m_delta/t_delta) 1_(K_i_delta)(p) + b_delta f_i^0(p),

where f_i^0 is the bounded retained subprobability canonical density of background mu_0 on all of C_i∩Gamma (it may be zero on some angular portions). No extra positive atom outside C1,C2 exists by §1.

Write t=t_delta, b=t^4, m=m_delta. Decompose the CUBED density into positive pieces

    f_i³ = a_i + r_i,
    a_i=(m/t)^3 1_(K_i_delta),
    r_i>=0.

Then ∫a_i=m³/t², and expanding the cube using boundedness of f_i^0 and the core arc length t gives uniformly for i=1,2,

    ∫r_i <= C (b/t + b² + b³).

Indeed the mixed term 3(m/t)² b f0 has integral O(b/t) on core, the term 3(m/t) b²(f0)² integrates O(b²), and the background cube O(b³). Let

    w_i = f_i³ * f_i³,
    w_i^core = (f_i³ 1_K) * (f_i³ 1_K)

be respectively the FULL conditional origin intensity and that of origins with BOTH selected parameters in the concentrated core arc, circular convolutions. The guards underlying this local Poisson intensity are the original full retained atom guard law; the core mark selection only restricts chosen pair origins. We are using the exact conditional mark intensity formula f^3 f^3 of the full LP, not re-sampling guards only on the core. Since a_i*a_i <= w_i^core <= w_i and all functions nonnegative, convolution mass multiplicativity gives

    ∫(w_i - w_i^core) <= ∫(w_i-a_i*a_i)
       =2 ||a_i||_1 ||r_i||_1 + ||r_i||_1²
       = O(b t^-3 + lower terms) = O(t).                  (3)

This explicitly controls the important f³ background-cross terms, which otherwise might grow as t decreases. Simply assigning vanishing background probability would not on its own justify dropping its conditional pair intensities.

For an ordinary ellipse group the unweighted weak-cover pressure is unmarked, so let

    C_i_delta = c_* ∫ w_i(s)^(1/5) ds ,
    C_i_delta^core = c_* ∫ w_i^core(s)^(1/5) ds.

Because |x^(1/5)-y^(1/5)|<=|x-y|^(1/5) for nonnegative x,y and the circle has unit length, (3) and Hölder show that both differ by o(1) from c_*∫(a_i*a_i)^(1/5) ds. Here a_i is uniform cube on a small arc, so in an ordinary local scalar lift its convolution is precisely a rescaled triangular function:

    (a_i*a_i)(s) = m^6 t^-5 T((s-s_min)/t),

where T(v)=v on [0,1], T(v)=2-v on [1,2], zero otherwise, and s_min is the arc sum's left endpoint. Since the arc small enough its sum does not overlap another period (mod one wrap treated by the same lift), integral gives

    ∫(a_i*a_i)^(1/5) ds
       = m^(6/5) ∫_0^2 T(v)^(1/5) dv
       = (5/3) m^(6/5).

Thus both FULL and core independent group coefficients satisfy

    C_i_delta -> c0,
    C_i_delta^core -> c0,
    c0=(5/3)c_* (1/2)^(6/5)>0.                             (4)

The omitted origin classes (at least one endpoint outside core) have independent weak capacity scalar rate
    c_*∫(w_i-w_i^core)^(1/5) ds = O(t^(1/5)) ->0
by exactly (3). A universal preferred rank-one lift at each s covers any origin mark of this ellipse group, so these individual omitted-class scalar rates correspond to REAL feasible weak-pressure shape supplies (sample the universal shape at each ordinary local hit). No assumed origin separation or near-core guard behavior is needed for these omitted mark upper bounds.

## 5. Near-saturation of the shared LP by a genuine physical core product coupling

Let r_i^core(s)=c_* w_i^core(s)^(1/5), supported on J_i_delta. Each is positive in total C_i_delta^core. Set T_delta=max(C_1_delta^core,C_2_delta^core). On the scalar product rectangle define the positive measure

    d pi(s1,s2) = T_delta
          [r_1^core(s1)/C_1_delta^core] ds1
          [r_2^core(s2)/C_2_delta^core] ds2.

It has total mass T_delta and each i marginal is (T_delta/C_i_delta^core) r_i^core(s) ds >= r_i^core(s) ds. Push it through the local inverse Q(s1,s2) of §2 to the actual regular SPD shape graph, giving measure nu_core. That inverse is well-defined on the whole rectangle and every correctly matched core origin of either atom is genuinely strict with respect to every such shape, by §3.

For completeness this product coupling is feasible for the CORE ORIGINAL continuous weak pressure inequalities under any continuous shape weight psi. At a fixed group macro s, take an ordinary scalar minimum-count hit cover of its homogeneous core local intervals, which can be decorated with any conditional sample of nu_core under the i scalar coordinate s. Every such sample is weak-compatible with ALL these core origin marks by the product-region strictness; no hidden color information or restriction to average marks is used. The scalar count pressure is exactly r_i^core(s). Therefore its weighted weak pressure is at most r_i^core(s) times the expected psi of that conditional shape law. The i marginal density of nu_core dominates r_i^core, so integrating ds gives the bound by ∫psi dnu_core for all psi. Conditional probabilities exist explicitly from the product law (choose the other coordinate independently from its normalized core density) and actual inverse map. Thus nu_core is a common actual-shape supply for both restricted continuous pressures, not merely a separate scalar-profile LP.

Add each ellipse's omitted-origin universal preferred shape supply of the preceding section. Local weighted pressure subadditivity in demand classes is valid: for every finite block one can cover the two disjoint origin classes separately, and their pressure limits give the same inequality for the full origin process. This produces a feasible measure for the FULL true weak-pressure LP. Its total mass is at most

    max(C_1_delta^core, C_2_delta^core)
       + sum_i c_* ∫ (w_i-w_i^core)^(1/5) ds
    = c0 + o(1).

The elementary lower L_delta>=max_i C_i_delta follows from constant shape weight in each group's full LP (all pressure constraints exact). By (4) it tends to at least c0. Hence L_delta->c0. This establishes the near-maximal sharing used in the instability, using the actual core origin intensities including background guards. No exact profile transform under a rank-one Möbius map is assumed or solved; the core product is inside SPD at distance of order delta from the boundary. The result therefore does not purport to show an exact boundary-only optimum for any FIXED delta.

## 6. Any near-optimal supply is forced into the shrinking near-boundary shape neighborhood

Let nu_delta be any full LP feasible measure with total mass <=L_delta+o(1). Its total mass tends to c0 by the previous section and lower bound. For each group i and every continuous scalar nonnegative test a(s) on its circle, use the continuous original shape weight psi(x)=a(s_i(x)) on the compact joint graph. In the homogeneous weak pressure at macro s, every hit has that SAME group coordinate s, hence cost a(s) independent of its other shape coordinates. Thus

    P_(i,s)(psi)=a(s) P_(i,s)(1)
               =a(s) c_* w_i(s)^(1/5).

LP feasibility gives

    ∫ a d[(s_i)#nu_delta] >= ∫ a(s) c_* w_i(s)^(1/5) ds

for EVERY such continuous a>=0. Continuous nonnegative tests on a compact circle characterize domination of finite measures (approximate compact sets by support-local continuous functions). Therefore the actual marginal measures dominate these full scalar demands, not just integrated mass or selected indicator approximations. In particular for the closed core sum arcs,

    nu_delta {x:s_i(x) in J_i_delta}
          >= c_* ∫_(J_i_delta) w_i^core(s)^(1/5) ds
          = C_i_delta^core -> c0.

By positivity and the union bound for measures, the mass whose BOTH coordinates fall in the corresponding core arcs is at least

    C_1_delta^core + C_2_delta^core - nu_delta(X)
               = c0 - o(1).                               (5)

Section 2 proved a GLOBAL exact projective uniqueness fact for these two small scalar arcs: any compact graph point satisfying both coordinates has physical Q=Q(s1,s2) within fixed O(delta) of Q0, no other singular lift possible. Hence (5) proves the asserted shape-concentration bound. Total mass outside this shrinking physical neighborhood is o(1), and throughout it both ellipse indices are regular and continuous with unique graph lift. The matrix Q0 is rank one but regular for both angular index maps, so it has one well-defined lift x0. For any continuous function on compact fixed X, uniform continuity on the small physical graph neighborhood gives its value close to that at x0 for its c0-o(1) mass; the remaining o(1) contributes negligibly. Thus nu_delta converges weakly to c0 delta_(x0), proving (1) including its strong "every near-optimal supply" quantifier.

If nu_delta is area-AC, a physical ball of radius C delta in the two-dimensional trace plane has area O(delta²) and contains mass >=c0-o(1). Its density's essential supremum is at least this mass divided by the area, giving the first bound in (2). For p>1, Hölder bounds mass there by ||density||_p |ball|^(1-1/p), proving the second. The conclusion also implies all but o(1) mass lies at least within O(delta) least-eigenvalue distance of rank one, by eigenvalue continuity for symmetric matrices. Existence of near-optimal AC supply for each delta follows from the prior exact full LP approximation theorem, so this is a meaningful blow-up obstruction, not a vacuous bound on nonexistent measures.

## 7. Scope and implications

This is a fixed-oval physical realization of singular concentration under near-maximal sharing for laws that vary. It proves a natural instability: even in two simple one-sign transverse ellipse groups and positive smooth curvature, near-optimal supplies can be forced arbitrarily close to the PSD boundary and any AC mass density to become large. It does not refute the exact individual AC attainment theorem (each individual C_i remains AC-attained; the singular limit occurs only across this varying-law family) and does not decide whether an exact global L optimizer can always be taken AC for any ONE fixed arclength-comparable law. Its construction does not require the marginal rates to be exact nonlinear pushforwards along the rank-one boundary, which is the harder issue for a fixed-law singular-only example.

Dependencies: c4_full_physical_weak_pressure_transport_final (exact physical coefficient under all actual outsiders); c4_continuous_weak_pressure_lower_final (full origin weights, graph, true weak pressure inequalities); c4_projective_pencil_transversality_final (projective center/line classification and scalar submersion); c4_two_atom_exact_max_sharing_final (continuous finite/double-root ellipse coefficients through coalescence); true atom densities and exact unmarked renewal c_*; c4_optimal_supply_support_ac_approximation_final (near-optimal AC feasible measures). The novel parts here are the fixed two-atom antipodal-normal curve construction, transverse index rectangle moving toward the shared rank-one point, controlled concentrated-density cube terms, and the marginal-forced shrinking joint shape neighborhood for every near-optimal common supply.

## Exact native control

Standard-library Fraction checker uses a rational nonzero rotation of A1=diag(2,1) (cos=399/401,sin=40/401) and exact local projective angle-ratio coordinates. It verifies nonsingular pencil intersection, strict SPD and O(delta) localization for every point of 87 shrinking delta-level 5x5 product rectangle banks (2,175 exact two-index pair solves, 2,175 determinant and 2,175 SPD checks); 348 exact cube/background mass controls and 1,000 exact marginal-intersection lower bounds. Replay python check.py -> MATCH 2175 2175 2175 348 1000. The smooth support-function construction, true double-contact selectors and continuous weak-pressure dual marginal reasoning are analytical above, not inferred from finite grids.
